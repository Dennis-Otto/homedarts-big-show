/*
 * The sounds by their names; tools/sounds makes them all. A loop is asked for as a function: an AAC has a little silence at its
 * ends, so the loop is cut out of the middle, where its length is exact, and goes round without a seam.
 */
const NAMES = `dart1 dart2 dart3 wall ping chime sting ohh rise walk max max2 max3 win leg fire boom whoosh bust1 bust2
  cheer-max cheer-win cheer-leg cheer-fire cheer-sting
  tada laugh aww ding ding2 ding3 bell ring pop splat thud boing squeak down up honk motor moo quack bark yodel cuckoo tick
  knock rattle clink coin coin2 gallop siren shutter snore pfff water drum charleston crack shatter gurgle cricket burp whistle gull`.split(/\s+/);

const RATE = 48000;
const BARS = (60 / 112) * 16; // four bars of the music of the game
// A file as a WAV: `seconds` of it, `from` where it begins on, or all of it, and slowed down to `rate`, for one that plays faster than
// it should so that it needs less room, see band.js.
export async function cut(name, { seconds = Infinity, from = 0, rate = RATE } = {}) {
  const address = new URL(`${name}.m4a`, import.meta.url);
  address.search = new URL(import.meta.url).search;
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${name}.m4a didn't load`);
  const buffer = await new OfflineAudioContext(2, 1, RATE).decodeAudioData(await answer.arrayBuffer());
  const first = Math.round(from * RATE);
  const long = Math.min(buffer.length - first, Math.round(seconds * RATE));
  const bytes = new DataView(new ArrayBuffer(44 + long * 4));
  const word = (at, text) => [...text].forEach((sign, n) => bytes.setUint8(at + n, sign.charCodeAt(0)));
  word(0, "RIFF");
  bytes.setUint32(4, 36 + long * 4, true);
  word(8, "WAVEfmt ");
  bytes.setUint32(16, 16, true);
  bytes.setUint16(20, 1, true);
  bytes.setUint16(22, 2, true);
  bytes.setUint32(24, rate, true);
  bytes.setUint32(28, rate * 4, true);
  bytes.setUint16(32, 4, true);
  bytes.setUint16(34, 16, true);
  word(36, "data");
  bytes.setUint32(40, long * 4, true);
  // Every computer that has a browser stores the numbers as a WAV does, so they go in as they are, which is much quicker than one by one.
  const all = new Int16Array(bytes.buffer, 44);
  for (const k of [0, 1]) {
    const side = buffer.getChannelData(Math.min(k, buffer.numberOfChannels - 1));
    for (let n = 0; n < long; n += 1) all[n * 2 + k] = Math.max(-1, Math.min(1, side[first + n])) * 32767;
  }
  return bytes.buffer;
}
// Each one is cut once for the page: a leg begins and ends its music many times. One that didn't load is asked for again.
const loop = (name, seconds) => {
  let made = null;
  return () => {
    made ??= cut(name, { seconds, from: 0.08 }).catch((error) => {
      made = null;
      throw error;
    });
    return made;
  };
};

export const sounds = {
  ...Object.fromEntries(NAMES.map((name) => [name, `${name}.m4a`])),
  crowd: loop("crowd", 12),
  heart: loop("heart", 4.4),
  layer1: loop("layer1", BARS),
  layer2: loop("layer2", BARS),
  layer3: loop("layer3", BARS),
};
