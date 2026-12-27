/* The last desk: a little glue, the same loudness for every piece, and no peak above the ceiling. */
import { db, limit, loudness, peak } from "./engine.mjs";

export function finish(piece, { target = -18, ceiling = -2, say = () => {} } = {}) {
  const { song, score, tilt = [] } = piece;
  const out = song.mix(score);
  out.eq(["high", 34, 0.7], ...tilt);
  // The hand on the whole: [bar, decibels], a straight line from one to the next.
  const ride = piece.ride ?? [[0, 0]];
  let k = 0;
  let hand = ride[0][1];
  out.gain((t) => {
    const bar = t / song.bar(1);
    while (k + 1 < ride.length && ride[k + 1][0] <= bar) k += 1;
    const [[from, a], [to, b]] = [ride[k], ride[k + 1] ?? [Infinity, ride[k][1]]];
    const now = to === Infinity ? a : a + ((b - a) * (bar - from)) / (to - from);
    hand += (now - hand) * 0.002;
    return db(hand);
  });
  out.gain(db(target - loudness(out)));
  out.squeeze({ over: -15, ratio: 1.8, attack: 0.02, release: 0.18 });
  out.warm(0.55);
  let deepest = 0;
  for (let n = 0; n < 3; n += 1) {
    const now = loudness(out);
    if (Math.abs(now - target) < 0.05 && n) break;
    out.gain(db(target - now));
    deepest = Math.min(deepest, limit(out, ceiling));
  }
  // The very end.
  const end = Math.round(0.25 * 48000);
  for (let n = 0; n < end; n += 1) for (const side of out.sides) side[out.length - 1 - n] *= n / end;
  say(`${loudness(out).toFixed(2)} LUFS, true peak ${peak(out).toFixed(2)} dBTP, limiter at most ${deepest.toFixed(1)} dB`);
  return out;
}
