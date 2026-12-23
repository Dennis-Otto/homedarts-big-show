// In the browser: packs a WAV as AAC in an MP4.
import { ArrayBufferTarget, Muxer } from "../../node_modules/mp4-muxer/build/mp4-muxer.mjs";

const text = (bytes) => {
  let out = "";
  for (let n = 0; n < bytes.length; n += 32768) out += String.fromCharCode(...bytes.subarray(n, n + 32768));
  return btoa(out);
};
window.pack = async (address, bitrate) => {
  const samples = new Int16Array(await (await fetch(address)).arrayBuffer(), 44);
  const length = samples.length / 2;
  const shape = { sampleRate: 48000, numberOfChannels: 2 };
  const muxer = new Muxer({ target: new ArrayBufferTarget(), audio: { codec: "aac", ...shape }, fastStart: "in-memory" });
  let broken = null;
  const encoder = new AudioEncoder({
    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
    error: (error) => {
      broken = error;
    },
  });
  encoder.configure({ codec: "mp4a.40.2", ...shape, bitrate });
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
  muxer.finalize();
  return text(new Uint8Array(muxer.target.buffer));
};
window.ready = true;
