/*
 * The orchestra of the show: brass, strings, a choir, drums and metal, out of sines and noise. And its signature, five
 * notes that say the name of the show: "Big Show, the Big Show" - 1 1 5 4 8 of the scale of D.
 */
import { clamp, dice, filter, make, noise, note, RATE, swell, TAU } from "./dsp.mjs";

// Note, beat, beats.
export const MOTIF = [
  ["D4", 0, 0.5],
  ["D4", 0.5, 0.5],
  ["A4", 1, 1.5],
  ["G4", 2.5, 0.5],
  ["D5", 3, 3],
];
const pitch = (name) => (typeof name === "number" ? name : note(name));

/* Brass: many overtones, which open with the breath. `count` players, none of them exactly in tune or in time. */
export function brass(name, seconds, { loud = 1, count = 3, seed = 1, attack = 0.035, bright = 1, fall = 0.18 } = {}) {
  const hz = pitch(name);
  const out = new Float64Array(Math.round((seconds + fall) * RATE));
  const chance = dice(seed * 131 + Math.round(hz));
  const top = Math.min(34, Math.floor(11000 / hz));
  for (let player = 0; player < count; player += 1) {
    const [off, late, shake, turn] = [1 + chance.bell() * 0.0045, chance() * 0.012, chance.span(4.8, 5.8), chance() * TAU];
    const phases = Array.from({ length: top }, () => chance() * TAU);
    const levels = new Float64Array(top);
    let phase = 0;
    let growl = 0;
    for (let n = 0; n < out.length; n += 1) {
      const t = n / RATE - late;
      if (n % 16 === 0) {
        const breath = swell(t, attack, seconds - attack, fall, 1.6) * (0.82 + 0.18 * Math.exp(-t * 7));
        const open = (420 + 2900 * bright * breath ** 1.35) * (1 + 0.35 * Math.exp(-t * 16));
        for (let h = 1; h <= top; h += 1) {
          const f = h * hz;
          const body = 1 + 0.7 / (1 + ((f - 620) / 260) ** 2) + 0.55 / (1 + ((f - 1350) / 420) ** 2);
          levels[h - 1] = (breath * body) / h ** 0.82 / Math.sqrt(1 + (f / open) ** 5);
        }
      }
      if (t < 0) continue;
      growl += (chance() * 2 - 1 - growl) * 0.02;
      const shaken = 0.0035 * Math.sin(TAU * shake * t + turn) * clamp((t - 0.25) * 3);
      phase += (TAU * hz * off * (1 + shaken - 0.012 * Math.exp(-t * 34) + growl * 0.004)) / RATE;
      let sum = 0;
      for (let h = 0; h < top; h += 1) sum += levels[h] * Math.sin((h + 1) * phase + phases[h] * 0.15);
      out[n] += sum;
    }
  }
  return out.map((x) => Math.tanh((x / count) * 0.55) * loud);
}

/* Strings: saws with a rounded edge, soft on top, many of them a little apart. */
export function strings(name, seconds, { loud = 1, count = 6, seed = 2, attack = 0.09, fall = 0.3, dark = 3200, tremble = 0 } = {}) {
  const hz = pitch(name);
  const chance = dice(seed * 57 + Math.round(hz));
  const out = new Float64Array(Math.round((seconds + fall) * RATE));
  for (let player = 0; player < count; player += 1) {
    const [off, shake, turn] = [1 + chance.bell() * 0.007, chance.span(5, 6.2), chance() * TAU];
    let phase = chance();
    let last = 0;
    for (let n = 0; n < out.length; n += 1) {
      const t = n / RATE;
      const step = (hz * off * (1 + 0.004 * Math.sin(TAU * shake * t + turn))) / RATE;
      phase = (phase + step) % 1;
      let saw = 2 * phase - 1;
      if (phase < step) saw -= 2 * (phase / step) - (phase / step) ** 2 - 1;
      else if (phase > 1 - step) saw += ((phase - 1) / step) ** 2 + (2 * (phase - 1)) / step + 1;
      last += (saw - last) * 0.6;
      const bow = tremble ? 0.6 + 0.4 * Math.abs(Math.sin(Math.PI * tremble * t + turn * 0.1)) : 1;
      out[n] += last * swell(t, attack, seconds - attack, fall, 2) * bow;
    }
  }
  return filter(filter(out, "low", dark), "high", 90).map((x) => (x / count) * 0.9 * loud);
}

/* A choir: "aaah". */
const AAH = [
  [760, 1],
  [1180, 0.6],
  [2700, 0.3],
  [3400, 0.16],
];
export function choir(name, seconds, { loud = 1, count = 8, seed = 3, attack = 0.25, fall = 0.6 } = {}) {
  const hz = pitch(name);
  const chance = dice(seed * 91 + Math.round(hz));
  const out = new Float64Array(Math.round((seconds + fall) * RATE));
  const top = Math.min(40, Math.floor(5200 / hz));
  for (let singer = 0; singer < count; singer += 1) {
    const [off, shake, turn, late, throat] = [1 + chance.bell() * 0.006, chance.span(4.9, 6), chance() * TAU, chance() * 0.05, chance.span(0.95, 1.12)];
    const levels = Array.from({ length: top }, (_, h) => {
      const color = AAH.reduce((sum, [middle, share]) => sum + share / (1 + (((h + 1) * hz - middle * throat) / 150) ** 2), 0.02);
      return color / (h + 1) ** 0.45;
    });
    let phase = 0;
    for (let n = 0; n < out.length; n += 1) {
      const t = n / RATE - late;
      if (t < 0) continue;
      phase += (TAU * hz * off * (1 + 0.007 * Math.sin(TAU * shake * t + turn) * clamp(t * 2))) / RATE;
      let sum = 0;
      for (let h = 0; h < top; h += 1) sum += levels[h] * Math.sin((h + 1) * phase + h * h);
      out[n] += sum * swell(t, attack, seconds - attack, fall, 1.6);
    }
  }
  return out.map((x) => (x / count) * 0.75 * loud);
}

/* Drums. */
export function boom(seconds = 1.6, { from = 105, to = 36, loud = 1, seed = 5 } = {}) {
  // A phone has no low tones: what one hears there is the slap of the skin and the overtones of the drum.
  const slap = filter(filter(noise(0.16, dice(seed)), "high", 260), "low", 3400);
  let phase = 0;
  let body = 0;
  return make(seconds, (t, n) => {
    phase += (TAU * (to + (from - to) * Math.exp(-t * 26))) / RATE;
    body += (TAU * (118 + 210 * Math.exp(-t * 38))) / RATE;
    const tone = Math.sin(phase) * Math.exp(-t * (4.2 / seconds)) * 1.35 + Math.sin(body) * Math.exp(-t * 13) * 1.1 + (slap[n] ?? 0) * Math.exp(-t * 34) * 2.6;
    return Math.tanh(tone * 1.7) * 0.82 * loud * Math.min(1, t * 900) * Math.min(1, (seconds - t) * 20);
  });
}
const SKIN = [
  [1, 1, 2.2],
  [1.504, 0.62, 2.9],
  [1.742, 0.3, 4],
  [2, 0.4, 3.6],
  [2.44, 0.2, 5],
];
export function timpani(name, seconds = 1.8, { loud = 1, seed = 6 } = {}) {
  const hz = pitch(name);
  const stick = filter(noise(0.05, dice(seed)), "band", 500, 0.8);
  return make(seconds, (t, n) => {
    const tone = SKIN.reduce(
      (sum, [ratio, share, fall]) => sum + share * Math.sin(TAU * hz * ratio * t * (1 + 0.012 * Math.exp(-t * 30))) * Math.exp(-t * fall),
      0,
    );
    return (tone * 0.55 * Math.min(1, t * 700) + (stick[n] ?? 0) * Math.exp(-t * 90)) * loud;
  });
}
export function tom(hz, { loud = 1, seed = 7, long = 0.5 } = {}) {
  const skin = filter(noise(0.09, dice(seed)), "band", hz * 5, 0.7);
  let phase = 0;
  return make(long, (t, n) => {
    phase += (TAU * hz * (1 + 0.6 * Math.exp(-t * 32))) / RATE;
    const tone = Math.sin(phase) * Math.exp(-t * (3.2 / long)) + (skin[n] ?? 0) * Math.exp(-t * 55) * 1.5;
    return tone * loud * Math.min(1, t * 1200) * Math.min(1, (long - t) * 40);
  });
}
export function snare({ loud = 1, seed = 8, long = 0.16 } = {}) {
  const wires = filter(filter(noise(long, dice(seed)), "high", 1500), "low", 9500);
  return make(long, (t, n) => (wires[n] * Math.exp(-t * (6 / long)) * 0.9 + Math.sin(TAU * 190 * t) * Math.exp(-t * 34) * 0.5) * loud * Math.min(1, t * 3000));
}
// A roll that grows.
export function roll(seconds, { loud = 1, seed = 9, from = 0.15, pace = 26 } = {}) {
  const out = new Float64Array(Math.round((seconds + 0.2) * RATE));
  const chance = dice(seed);
  for (let t = 0, n = 0; t < seconds; t += chance.span(0.92, 1.08) / pace, n += 1) {
    const stroke = snare({ seed: seed + (n % 7), long: 0.12 });
    const level = (from + (1 - from) * (t / seconds) ** 2) * chance.span(0.85, 1) * loud * 0.6;
    const at = Math.round(t * RATE);
    for (let k = 0; k < stroke.length && at + k < out.length; k += 1) out[at + k] += stroke[k] * level;
  }
  return out;
}

/* Metal. */
export function crash(seconds = 2.6, { loud = 1, seed = 10, dark = 1 } = {}) {
  const chance = dice(seed);
  const parts = Array.from({ length: 46 }, () => [chance.span(380, 7600) * dark, chance.span(0.3, 1), chance.span(1.3, 5), chance() * TAU]);
  const wash = filter(filter(noise(seconds, chance), "high", 2800 * dark), "low", 11000);
  return make(seconds, (t, n) => {
    const metal = parts.reduce(
      (sum, [hz, share, fall, phase]) =>
        sum + share * Math.sin(TAU * hz * t + phase + 1.6 * Math.sin(TAU * hz * 1.41 * t)) * Math.exp((-t * fall * 2.4) / seconds),
      0,
    );
    const air = wash[n] * (Math.exp(-t * (5 / seconds)) * 0.5 + Math.exp(-t * 26) * 0.5);
    return (metal * 0.028 + air) * loud * Math.min(1, t * 600) * Math.min(1, (seconds - t) * 8);
  });
}
// The same from its end to its start: it draws everything to one point.
export const draw = (seconds, more) =>
  crash(seconds, more)
    .reverse()
    .map((x, n, all) => x * Math.min(1, n / (all.length * 0.3)));
const RING = [
  [1, 1, 3, 0],
  [2, 0.5, 4.4, 0],
  [3.01, 0.32, 6, 1],
  [4.2, 0.2, 8.5, 1],
  [5.43, 0.12, 12, 1],
];
export const bell = (hz, seconds = 1.2, { loud = 1, hard = 1 } = {}) =>
  make(seconds, (t) => {
    const tone = RING.reduce(
      (sum, [ratio, share, fall, high]) => sum + share * (high ? hard : 1) * Math.sin(TAU * hz * ratio * t) * Math.exp((-t * fall) / seconds),
      0,
    );
    return tone * 0.42 * loud * Math.min(1, t * 2500) * Math.min(1, (seconds - t) * 12);
  });

// Air that is cut by something fast.
export function whoosh(seconds, { loud = 1, seed = 12, low = 260, high = 3200, peak = 0.6, q = 1.1 } = {}) {
  const hz = (t) => low * (high / low) ** Math.sin(clamp(t / seconds / (2 * peak)) * Math.PI);
  const air = filter(noise(seconds, dice(seed)), "band", hz, q);
  const top = seconds * peak;
  return make(seconds, (t, n) => air[n] * (t < top ? (t / top) ** 2 : ((seconds - t) / (seconds - top)) ** 1.6) * 2 * loud);
}
// A tone that climbs, for what comes next.
export function climb(seconds, { from = 110, to = 660, loud = 1, count = 5, seed = 13 } = {}) {
  const chance = dice(seed);
  const out = new Float64Array(Math.round(seconds * RATE));
  for (let k = 0; k < count; k += 1) {
    const off = 1 + chance.bell() * 0.012;
    let phase = chance();
    for (let n = 0; n < out.length; n += 1) {
      const u = n / out.length;
      phase = (phase + (from * (to / from) ** (u * u * 0.6 + u * 0.4) * off) / RATE) % 1;
      out[n] += ((2 * phase - 1) * (0.1 + 0.9 * u ** 2)) / count;
    }
  }
  return filter(out, "low", (t) => 300 + 5200 * (t / seconds) ** 2, 1.2).map((x) => x * loud * 0.7);
}
// A string that is plucked.
export const pluck = (hz, long = 0.3) =>
  make(long, (t) => [1, 2, 3, 4, 5, 6].reduce((sum, h) => sum + (Math.sin(TAU * hz * h * t) / h) * Math.exp(-t * (7 + h * 5)), 0) * Math.min(1, t * 1500));
// A tone that slides: whistles, springs, and everything that is funny.
export function glide(seconds, hz, loud, { shape = Math.sin, over = 0 } = {}) {
  let phase = 0;
  return make(seconds, (t) => {
    phase += (TAU * hz(t / seconds, t)) / RATE;
    return (shape(phase) + over * Math.sin(phase * 2) + over * 0.6 * Math.sin(phase * 3)) * loud(t / seconds, t);
  });
}
export const reed = (phase) => Math.tanh(Math.sin(phase) * 3) * 0.7;
