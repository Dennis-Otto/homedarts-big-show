// In the browser: packs a WAV as AAC in an MP4.
import { ArrayBufferTarget, Muxer } from "../../node_modules/mp4-muxer/build/mp4-muxer.mjs";

const text = (bytes) => {
  let out = "";
  for (let n = 0; n < bytes.length; n += 32768) out += String.fromCharCode(...bytes.subarray(n, n + 32768));
  return btoa(out);
};
const SHAPE = { sampleRate: 48000, numberOfChannels: 2 };
const FRAME = 1024; // samples of a piece of AAC
const file = (chunks) => {
  const muxer = new Muxer({ target: new ArrayBufferTarget(), audio: { codec: "aac", ...SHAPE }, fastStart: "in-memory" });
  for (const [chunk, meta] of chunks) muxer.addAudioChunk(chunk, meta);
  muxer.finalize();
  return muxer.target.buffer;
};

// How many pieces it takes until nobody hears it any more: from there on, every hundredth of a second is below -60 dB, and 45 dB
// below the loudest one.
async function heard(chunks) {
  const sound = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(file(chunks));
  const sides = [sound.getChannelData(0), sound.getChannelData(1)];
  const loud = Array.from({ length: Math.floor(sound.length / 480) }, (_, n) => {
    const power = sides.reduce((sum, side) => sum + side.subarray(n * 480, n * 480 + 480).reduce((all, x) => all + x * x, 0), 0);
    return 10 * Math.log10(power / 960 + 1e-12);
  });
  const floor = Math.min(-60, Math.max(...loud) - 45);
  return Math.ceil(((loud.findLastIndex((level) => level > floor) + 1) * 480) / FRAME) + 1;
}

// `loop` is a sound that goes round, or one that has to keep its length: it stays whole.
window.pack = async (address, bitrate, { loop = false } = {}) => {
  const samples = new Int16Array(await (await fetch(address)).arrayBuffer(), 44);
  const length = samples.length / 2;
  const chunks = [];
  let broken = null;
  const encoder = new AudioEncoder({
    output: (chunk, meta) => chunks.push([chunk, meta]),
    error: (error) => {
      broken = error;
    },
  });
  encoder.configure({ codec: "mp4a.40.2", ...SHAPE, bitrate });
  for (let at = 0; at < length; at += 4800) {
    const size = Math.min(4800, length - at);
    const data = new Float32Array(size * 2);
    for (let n = 0; n < size; n += 1) {
      data[n] = samples[(at + n) * 2] / 32768;
      data[size + n] = samples[(at + n) * 2 + 1] / 32768;
    }
    encoder.encode(
      new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: size, numberOfChannels: 2, timestamp: Math.round((at / 48000) * 1e6), data }),
    );
  }
  await encoder.flush();
  if (broken) throw broken;
  return text(new Uint8Array(file(loop ? chunks : chunks.slice(0, await heard(chunks)))));
};
window.ready = true;
