/*
 * The studio of the band: time with swing, buses with effects, a voice of oscillators and filters, plucked strings, struck
 * bars, and a master that measures as a television station does. Everything is computed; nothing is recorded or loaded.
 */
import { dice, TAU, clamp, db } from "../sounds/dsp.mjs";

export { dice, TAU, clamp, db };
export const SR = 48000;
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = (name) => {
  if (typeof name === "number") return name;
  const [, letter, sharp, octave] = /^([A-G])([#b]?)(-?\d)$/.exec(name) ?? [];
  if (!letter) throw new Error(`no note: ${name}`);
  return STEP[letter] + { "#": 1, b: -1, "": 0 }[sharp] + (Number(octave) + 1) * 12;
};
export const hertz = (name) => 440 * 2 ** ((midi(name) - 69) / 12);
export const notes = (text) => text.trim().split(/\s+/);

/* A fast Fourier transform that remembers its angles. */
const angles = new Map();
export function fft(re, im, back = false) {
  const n = re.length;
  if (!angles.has(n)) {
    const [cos, sin] = [new Float64Array(n / 2), new Float64Array(n / 2)];
    for (let k = 0; k < n / 2; k += 1) [cos[k], sin[k]] = [Math.cos((TAU * k) / n), Math.sin((TAU * k) / n)];
    const turned = new Uint32Array(n);
    for (let i = 1, j = 0; i < n; i += 1) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      turned[i] = j;
    }
    angles.set(n, [cos, sin, turned]);
  }
  const [cos, sin, turned] = angles.get(n);
  for (let i = 1; i < n; i += 1) {
    const j = turned[i];
    if (i < j) {
      let t = re[i];
      re[i] = re[j];
      re[j] = t;
      t = im[i];
      im[i] = im[j];
      im[j] = t;
    }
  }
  const sign = back ? 1 : -1;
  for (let size = 2; size <= n; size *= 2) {
    const half = size / 2;
    const jump = n / size;
    for (let i = 0; i < n; i += size)
      for (let k = 0, w = 0; k < half; k += 1, w += jump) {
        const [c, s] = [cos[w], sign * sin[w]];
        const [a, b] = [i + k, i + k + half];
        const r = re[b] * c - im[b] * s;
        const m = re[b] * s + im[b] * c;
        re[b] = re[a] - r;
        im[b] = im[a] - m;
        re[a] += r;
        im[a] += m;
      }
  }
  if (back)
    for (let i = 0; i < n; i += 1) {
      re[i] /= n;
      im[i] /= n;
    }
}

/* Filters. `biquad` for the desk, `Svf` for a voice whose filter moves with every sample. */
export function coefficients(kind, hz, q = 0.707, gain = 0) {
  const w = TAU * clamp(hz / SR, 0.0002, 0.49);
  const [cos, alpha] = [Math.cos(w), Math.sin(w) / (2 * q)];
  const a = 10 ** (gain / 40);
  const root = 2 * Math.sqrt(a) * alpha;
  const c = {
    low: [(1 - cos) / 2, 1 - cos, (1 - cos) / 2, 1 + alpha, -2 * cos, 1 - alpha],
    high: [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2, 1 + alpha, -2 * cos, 1 - alpha],
    band: [alpha, 0, -alpha, 1 + alpha, -2 * cos, 1 - alpha],
    bell: [1 + alpha * a, -2 * cos, 1 - alpha * a, 1 + alpha / a, -2 * cos, 1 - alpha / a],
    highshelf: [
      a * (a + 1 + (a - 1) * cos + root),
      -2 * a * (a - 1 + (a + 1) * cos),
      a * (a + 1 + (a - 1) * cos - root),
      a + 1 - (a - 1) * cos + root,
      2 * (a - 1 - (a + 1) * cos),
      a + 1 - (a - 1) * cos - root,
    ],
    lowshelf: [
      a * (a + 1 - (a - 1) * cos + root),
      2 * a * (a - 1 - (a + 1) * cos),
      a * (a + 1 - (a - 1) * cos - root),
      a + 1 + (a - 1) * cos + root,
      -2 * (a - 1 + (a + 1) * cos),
      a + 1 + (a - 1) * cos - root,
    ],
  }[kind];
  return [c[0] / c[3], c[1] / c[3], c[2] / c[3], c[4] / c[3], c[5] / c[3]];
}
export function biquad(data, kind, hz, q, gain) {
  const [b0, b1, b2, a1, a2] = coefficients(kind, hz, q, gain);
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  for (let n = 0; n < data.length; n += 1) {
    const x = data[n];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2 + 1e-24;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    data[n] = y;
  }
  return data;
}
class Svf {
  constructor() {
    this.a = 0;
    this.b = 0;
    this.set(1000, 0.7);
  }
  set(hz, q) {
    const g = Math.tan(Math.PI * clamp(hz / SR, 0.0003, 0.46));
    this.k = 1 / q;
    this.a1 = 1 / (1 + g * (g + this.k));
    this.a2 = g * this.a1;
    this.a3 = g * this.a2;
  }
  run(x) {
    const v3 = x - this.b;
    const v1 = this.a1 * this.a + this.a2 * v3;
    const v2 = this.b + this.a2 * this.a + this.a3 * v3;
    this.a = 2 * v1 - this.a;
    this.b = 2 * v2 - this.b;
    this.mid = v1;
    return v2;
  }
  low(x) {
    return this.run(x);
  }
  band(x) {
    this.run(x);
    return this.mid * this.k;
  }
  high(x) {
    const low = this.run(x);
    return x - this.k * this.mid - low;
  }
}
// A filter over a sound, `hz` a number or a function of the time.
export function sweep(data, kind, hz, q = 0.8) {
  const one = new Svf();
  const moves = typeof hz === "function";
  if (!moves) one.set(hz, q);
  const out = new Float32Array(data.length);
  for (let n = 0; n < data.length; n += 1) {
    if (moves && n % 16 === 0) one.set(hz(n / SR), q);
    out[n] = one[kind](data[n]);
  }
  return out;
}

// The edge of a saw or a pulse, rounded so that nothing folds back.
const blep = (t, dt) => {
  if (t < dt) {
    const x = t / dt;
    return x + x - x * x - 1;
  }
  if (t > 1 - dt) {
    const x = (t - 1) / dt;
    return x * x + x + x + 1;
  }
  return 0;
};

/*
 * One note of a synthesizer. `osc`: [shape, ratio, level, cents] each; `voices` players, `detune` cents apart from the first to
 * the last, `wide` from 0 to 1 across the room. The filter opens by `env` octaves and falls with `fd`, the amplitude has
 * attack, decay, sustain and release. Gives { l, r }.
 */
export function tone(
  name,
  hold,
  {
    osc = [["saw", 1, 1, 0]],
    voices = 1,
    detune = 0,
    wide = 0,
    a = 0.004,
    d = 0.25,
    s = 0.7,
    r = 0.12,
    cut = 2400,
    q = 0.8,
    env = 0,
    fa = 0.002,
    fd = 0.18,
    fs = 0,
    poles = 2,
    track = 0.3,
    width = 0.5,
    pwm = 0,
    pwmRate = 0.6,
    from = null,
    slide = 0.05,
    vib = 0,
    vibRate = 5.4,
    vibAfter = 0.22,
    drive = 0,
    noise = 0,
    vel = 1,
    seed = 1,
    high = 0,
  } = {},
) {
  const base = hertz(name);
  const start = from === null ? base : hertz(from);
  const length = Math.round((hold + r) * SR);
  const [l, rr] = [new Float32Array(length), new Float32Array(length)];
  const chance = dice(seed * 7919 + Math.round(base * 7));
  const all = [];
  for (let v = 0; v < voices; v += 1) {
    const place = voices === 1 ? 0 : (v / (voices - 1)) * 2 - 1;
    const cents = (place * detune) / 2 + chance.bell() * detune * 0.06;
    const pan = voices === 1 ? 0 : (v % 2 ? 1 : -1) * Math.abs(place) * wide;
    for (const [shape, ratio, level, off = 0] of osc)
      all.push({
        shape,
        phase: chance(),
        step: (ratio * 2 ** ((cents + off) / 1200)) / SR,
        l: level * Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2,
        r: level * Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2,
        turn: chance() * TAU,
        last: 0,
      });
  }
  const stereo = voices > 1 && wide > 0;
  const size = 1 / Math.sqrt(voices) / Math.sqrt(osc.reduce((sum, one) => sum + one[2] ** 2, 0));
  const filters = Array.from({ length: stereo ? 2 : 1 }, () => Array.from({ length: poles / 2 }, () => new Svf()));
  const highs = high ? Array.from({ length: 2 }, () => new Svf()) : null;
  highs?.forEach((one) => one.set(high, 0.7));
  const keyed = cut * (base / 261.6) ** track;
  const push = 1 + drive * 3;
  let hz = base;
  for (let n = 0; n < length; n += 1) {
    const t = n / SR;
    if (n % 8 === 0) {
      hz = from === null ? base : base * (start / base) ** Math.exp(-t / (slide / 3));
      if (vib) hz *= 2 ** ((vib / 1200) * Math.sin(TAU * vibRate * t) * clamp((t - vibAfter) * 4));
      const rise = t < fa ? t / fa : fs + (1 - fs) * Math.exp(-(t - fa) / (fd / 3));
      const open = Math.min(19000, keyed * 2 ** (env * rise * (0.55 + 0.45 * vel)));
      for (const side of filters) side.forEach((one, k) => one.set(open, k ? 0.6 : q));
    }
    const amp =
      (t < a ? Math.sin((t / a) * (Math.PI / 2)) : s + (1 - s) * Math.exp(-(t - a) / (d / 3))) * (t > hold ? Math.max(0, 1 - (t - hold) / r) ** 2 : 1);
    let [x, y] = [0, 0];
    for (const one of all) {
      const dt = one.step * hz;
      one.phase += dt;
      if (one.phase >= 1) one.phase -= 1;
      const p = one.phase;
      let value;
      if (one.shape === "saw") value = (2 * p - 1 - blep(p, dt)) * 0.9;
      else if (one.shape === "pulse") {
        const w = pwm ? clamp(width + pwm * Math.sin(TAU * pwmRate * t + one.turn), 0.06, 0.94) : width;
        value = (p < w ? 1 : -1) + blep(p, dt) - blep((p + 1 - w) % 1, dt) - (2 * w - 1);
        value *= 0.8;
      } else if (one.shape === "tri") value = (p < 0.5 ? 4 * p - 1 : 3 - 4 * p) * 1.3;
      else value = Math.sin(TAU * p) * 1.3;
      x += value * one.l;
      if (stereo) y += value * one.r;
    }
    if (noise) {
      const air = (chance() * 2 - 1) * noise;
      x += air;
      y += air;
    }
    x *= size;
    y *= size;
    if (drive) x = Math.tanh(x * push) / Math.tanh(push) ** 0.5;
    for (const one of filters[0]) x = one.run(x);
    if (highs) x = highs[0].high(x);
    if (stereo) {
      if (drive) y = Math.tanh(y * push) / Math.tanh(push) ** 0.5;
      for (const one of filters[1]) y = one.run(y);
      if (highs) y = highs[1].high(y);
    } else y = x;
    l[n] = x * amp * vel;
    rr[n] = y * amp * vel;
  }
  return { l, r: rr };
}

/*
 * A string that is plucked (Karplus and Strong): a burst of noise runs round in it and loses its high tones. `pick` is where the
 * finger is, `last` how many seconds the note takes to die, `bright` how hard the nail is, `mute` lays the hand on it.
 */
export function string(name, hold, { bright = 0.6, pick = 0.14, last = 3, body = 0.35, mute = false, release = 0.06, vel = 1, seed = 1, bend = 0 } = {}) {
  const hz = hertz(name);
  const chance = dice(seed * 104729 + Math.round(hz * 3));
  const length = Math.round((hold + release * 1.4) * SR);
  const out = new Float32Array(length);
  const loss = clamp(mute ? 0.42 : body * 0.5, 0.02, 0.5);
  const period = SR / (hz * 2 ** (bend / 1200)) - loss;
  const size = Math.floor(period - 0.3);
  const part = period - size;
  const allpass = (1 - part) / (1 + part);
  const line = new Float64Array(size);
  let soft = 0;
  const open = clamp(bright * (0.4 + 0.6 * vel), 0.03, 1);
  for (let n = 0; n < size; n += 1) {
    soft += (chance() * 2 - 1 - soft) * open;
    line[n] = soft;
  }
  const back = Math.max(1, Math.round(pick * size));
  const plucked = line.map((x, n) => x - 0.9 * line[(n - back + size) % size]);
  let most = 0;
  let mean = 0;
  for (const x of plucked) mean += x / size;
  for (let n = 0; n < size; n += 1) most = Math.max(most, Math.abs((plucked[n] -= mean)));
  for (let n = 0; n < size; n += 1) line[n] = plucked[n] / most;
  const decay = (seconds) => 10 ** (-3 / (hz * seconds));
  let gain = decay(mute ? Math.min(last, 0.22) : last);
  const off = decay(release);
  let [at, before, ax, ay] = [0, 0, 0, 0];
  const stop = Math.round(hold * SR);
  for (let n = 0; n < length; n += 1) {
    if (n === stop) gain = off;
    const x = line[at];
    const lost = (1 - loss) * x + loss * before;
    before = x;
    const y = allpass * lost + ax - allpass * ay;
    ax = lost;
    ay = y;
    line[at] = y * gain;
    at = at + 1 === size ? 0 : at + 1;
    out[n] = x * vel * Math.min(1, n / 40) * Math.min(1, (length - n) / 200);
  }
  return out;
}

// Struck things: every partial is [hz, level, seconds until it is gone, phase], each computed by a turn of the last two samples.
export function struck(partials, seconds, { attack = 0.001, release = 0.03 } = {}) {
  const length = Math.round(seconds * SR);
  const out = new Float32Array(length);
  for (const [hz, level, long, phase = 0] of partials) {
    if (hz > 18500 || !level) continue;
    const w = (TAU * hz) / SR;
    const fall = Math.exp(-6.9 / (long * SR));
    const [c1, c2] = [2 * fall * Math.cos(w), fall * fall];
    let [y1, y2] = [(Math.sin(phase - w) / fall) * level, (Math.sin(phase - 2 * w) / fall / fall) * level];
    for (let n = 0; n < length; n += 1) {
      const y = c1 * y1 - c2 * y2;
      y2 = y1;
      y1 = y;
      out[n] += y;
    }
  }
  const [rise, end] = [Math.max(1, attack * SR), release * SR];
  for (let n = 0; n < length; n += 1) out[n] *= Math.min(1, n / rise) * Math.min(1, (length - n) / end);
  return out;
}

/* A bus of the desk: a stereo track with what one does to it. */
export class Bus {
  constructor(seconds) {
    this.length = Math.round(seconds * SR);
    this.l = new Float32Array(this.length);
    this.r = new Float32Array(this.length);
  }
  get sides() {
    return [this.l, this.r];
  }
  put(sound, at, gain = 1, pan = 0) {
    const [one, two] = sound.l ? [sound.l, sound.r] : [sound, sound];
    const from = Math.round(at * SR);
    const [gl, gr] = [Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2 * gain, Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2 * gain];
    const end = Math.min(one.length, this.length - from);
    // The last two milliseconds fade, so that nothing ends with a click.
    const last = one.length - 96;
    for (let n = Math.max(0, -from); n < end; n += 1) {
      const g = n < last ? 1 : (one.length - n) / 96;
      this.l[from + n] += one[n] * gl * g;
      this.r[from + n] += two[n] * gr * g;
    }
    return this;
  }
  add(bus, gain = 1) {
    for (let n = 0; n < Math.min(this.length, bus.length); n += 1) {
      this.l[n] += bus.l[n] * gain;
      this.r[n] += bus.r[n] * gain;
    }
    return this;
  }
  copy() {
    const next = new Bus(0);
    Object.assign(next, { length: this.length, l: this.l.slice(), r: this.r.slice() });
    return next;
  }
  eq(...bands) {
    for (const [kind, hz, q, gain] of bands) for (const side of this.sides) biquad(side, kind, hz, q, gain);
    return this;
  }
  gain(value) {
    if (typeof value === "number") for (const side of this.sides) for (let n = 0; n < side.length; n += 1) side[n] *= value;
    else
      for (let n = 0; n < this.length; n += 1) {
        const g = value(n / SR);
        this.l[n] *= g;
        this.r[n] *= g;
      }
    return this;
  }
  // The filter of a disc jockey: closes and opens over the whole bus.
  sweep(kind, hz, q = 0.9) {
    this.l = sweep(this.l, kind, hz, q);
    this.r = sweep(this.r, kind, hz, q);
    return this;
  }
  warm(drive = 1) {
    const top = Math.tanh(drive);
    for (const side of this.sides) for (let n = 0; n < side.length; n += 1) side[n] = Math.tanh(side[n] * drive) / top;
    return this;
  }
  // Hard distortion, at four times the rate so that nothing folds back.
  fuzz(drive, bias = 0.1) {
    for (const side of this.sides) shape(side, (x) => Math.tanh(x * drive + bias) - Math.tanh(bias));
    return this;
  }
  width(value) {
    for (let n = 0; n < this.length; n += 1) {
      const [m, s] = [(this.l[n] + this.r[n]) / 2, ((this.l[n] - this.r[n]) / 2) * value];
      this.l[n] = m + s;
      this.r[n] = m - s;
    }
    return this;
  }
  chorus({ rate = 0.6, depth = 0.0025, base = 0.012, mix = 0.5 } = {}) {
    const size = 4096;
    this.sides.forEach((side, k) => {
      const line = new Float32Array(size);
      for (let n = 0; n < side.length; n += 1) {
        line[n % size] = side[n];
        const back = (base + depth * Math.sin((TAU * rate * n) / SR + (k * Math.PI) / 2)) * SR;
        const at = n - back + size;
        const i = Math.floor(at);
        const f = at - i;
        const wet = line[i % size] * (1 - f) + line[(i + 1) % size] * f;
        side[n] = side[n] * (1 - mix * 0.4) + wet * mix;
      }
    });
    return this;
  }
  // An echo that goes from side to side.
  echo({ time, back = 0.4, mix = 0.3, low = 3800, high = 350 }) {
    const size = Math.round(time * SR);
    const [one, two] = [new Float32Array(size), new Float32Array(size)];
    const cut = [new Svf(), new Svf()];
    const rumble = [new Svf(), new Svf()];
    cut.forEach((f) => f.set(low, 0.7));
    rumble.forEach((f) => f.set(high, 0.7));
    for (let n = 0; n < this.length; n += 1) {
      const at = n % size;
      const [a, b] = [one[at], two[at]];
      const into = (this.l[n] + this.r[n]) * 0.5;
      one[at] = rumble[0].high(cut[0].run(into + b * back));
      two[at] = rumble[1].high(cut[1].run(a));
      this.l[n] += a * mix;
      this.r[n] += b * mix;
    }
    return this;
  }
  // Makes room at the times of the kick (or of anything else): down at once, back over `back` seconds.
  duck(times, depth = 0.6, back = 0.26, down = 0.008) {
    const g = new Float32Array(this.length).fill(1);
    for (const at of times) {
      const from = Math.round((at - down) * SR);
      for (let n = Math.max(0, from); n < Math.min(this.length, from + Math.round((back + down) * SR)); n += 1) {
        const t = (n - from) / SR;
        const shut = t < down ? t / down : Math.cos((((t - down) / back) * Math.PI) / 2) ** 1.5;
        g[n] = Math.min(g[n], 1 - depth * shut);
      }
    }
    for (let n = 0; n < this.length; n += 1) {
      this.l[n] *= g[n];
      this.r[n] *= g[n];
    }
    return this;
  }
  squeeze({ over = -18, ratio = 3, attack = 0.008, release = 0.12, make = 0 } = {}) {
    const [up, down] = [Math.exp(-1 / (attack * SR)), Math.exp(-1 / (release * SR))];
    let level = 0;
    let g = 1;
    const more = db(make);
    for (let n = 0; n < this.length; n += 1) {
      const x = (this.l[n] ** 2 + this.r[n] ** 2) / 2;
      level = x > level ? x + (level - x) * up : x + (level - x) * down;
      if (n % 8 === 0) {
        const loud = 10 * Math.log10(level + 1e-12) - over;
        // A soft knee of six decibels.
        const above = loud < -3 ? 0 : loud > 3 ? loud : (loud + 3) ** 2 / 12;
        g = db(-above * (1 - 1 / ratio)) * more;
      }
      this.l[n] *= g;
      this.r[n] *= g;
    }
    return this;
  }
  room(answer, wet, { dry = 1, before = 0, high = 180 } = {}) {
    const damp = convolve(this, answer);
    for (const side of [damp.l, damp.r]) biquad(side, "high", high, 0.7);
    const late = Math.round(before * SR);
    for (const key of ["l", "r"]) for (let n = 0; n < this.length; n += 1) this[key][n] = this[key][n] * dry + (n >= late ? damp[key][n - late] * wet : 0);
    return this;
  }
}

// Works on a side at four times its rate: up with a filter of 48 taps, `change`, and down with the same one.
const TAPS = (() => {
  const taps = Float64Array.from({ length: 48 }, (_, n) => {
    const x = n - 23.5;
    const y = (Math.PI * x * 0.92) / 4;
    return ((Math.sin(y) / y) * 0.92 * (0.5 - 0.5 * Math.cos((TAU * (n + 0.5)) / 48))) / 1;
  });
  const sum = taps.reduce((a, b) => a + b, 0) / 4;
  return taps.map((x) => x / sum);
})();
function shape(side, change) {
  const past = new Float64Array(12);
  const high = new Float64Array(48);
  let [p, h] = [0, 0];
  for (let n = 0; n < side.length; n += 1) {
    p = (p + 11) % 12;
    past[p] = side[n];
    for (let k = 0; k < 4; k += 1) {
      let x = 0;
      for (let i = 0; i < 12; i += 1) x += past[(p + i) % 12] * TAPS[i * 4 + k];
      h = (h + 47) % 48;
      high[h] = change(x);
    }
    let y = 0;
    for (let i = 0; i < 48; i += 1) y += high[(h + i) % 48] * TAPS[i];
    side[n] = y / 4;
  }
}

/* Rooms. The answer of one: a cloud of noise in three colors that die at their own pace, and a few walls before it. */
const rooms = new Map();
export function answer({ long = 1.8, dark = 5000, before = 0.012, soft = 0.02, walls = 10, seed = 1, bass = 1.15 } = {}) {
  const key = JSON.stringify([long, dark, before, soft, walls, seed, bass]);
  if (!rooms.has(key)) {
    const make = (side) => {
      const chance = dice(seed * 977 + side);
      const size = Math.round((long * 1.15 + before) * SR);
      const out = new Float32Array(size);
      for (const [lo, hi, share, level] of [
        [60, 450, bass, 1],
        [450, 2600, 1, 1],
        [2600, dark, 0.55, 0.9],
      ]) {
        const part = new Float32Array(size);
        for (let n = 0; n < size; n += 1) part[n] = chance() * 2 - 1;
        biquad(part, "high", lo, 0.7);
        biquad(part, "low", hi, 0.7);
        const skip = Math.round(before * SR);
        for (let n = skip; n < size; n += 1) {
          const t = (n - skip) / SR;
          out[n] += part[n] * level * Math.exp((-6.9 * t) / (long * share)) * Math.min(1, t / soft);
        }
      }
      for (let k = 0; k < walls; k += 1) {
        const at = Math.round((before * 0.5 + chance() ** 1.4 * 0.07) * SR);
        const level = (chance() - 0.5) * 9 * Math.exp(-k * 0.16);
        for (let n = 0; n < 60; n += 1) out[at + n] += level * (chance() - 0.5) * Math.exp(-n / 14);
      }
      const end = Math.round(0.05 * SR);
      for (let n = 0; n < end; n += 1) out[size - 1 - n] *= n / end;
      let power = 0;
      for (const x of out) power += x * x;
      const g = 1 / Math.sqrt(power);
      return out.map((x) => x * g);
    };
    rooms.set(key, { l: make(1), r: make(2) });
  }
  return rooms.get(key);
}
// Left with left and right with right, in one transform, block by block.
export function convolve(bus, room) {
  const long = room.l.length;
  let size = 1024;
  while (size < long * 2) size *= 2;
  const block = size - long;
  const [hr, hi, kr, ki] = Array.from({ length: 4 }, () => new Float64Array(size));
  hr.set(room.l);
  kr.set(room.r);
  fft(hr, hi);
  fft(kr, ki);
  const out = { l: new Float32Array(bus.length), r: new Float32Array(bus.length) };
  const [re, im, yr, yi] = Array.from({ length: 4 }, () => new Float64Array(size));
  for (let from = 0; from < bus.length; from += block) {
    re.fill(0);
    im.fill(0);
    let loud = false;
    for (let n = 0; n < block && from + n < bus.length; n += 1) {
      re[n] = bus.l[from + n];
      im[n] = bus.r[from + n];
      loud ||= re[n] !== 0 || im[n] !== 0;
    }
    if (!loud) continue;
    fft(re, im);
    for (let k = 0; k < size; k += 1) {
      const m = (size - k) % size;
      const [lr, li] = [(re[k] + re[m]) / 2, (im[k] - im[m]) / 2];
      const [rr, ri] = [(im[k] + im[m]) / 2, (re[m] - re[k]) / 2];
      const [ar, ai] = [lr * hr[k] - li * hi[k], lr * hi[k] + li * hr[k]];
      const [br, bi] = [rr * kr[k] - ri * ki[k], rr * ki[k] + ri * kr[k]];
      yr[k] = ar - bi;
      yi[k] = ai + br;
    }
    fft(yr, yi, true);
    for (let n = 0; n < size && from + n < bus.length; n += 1) {
      out.l[from + n] += yr[n];
      out.r[from + n] += yi[n];
    }
  }
  return out;
}

/* Loudness after ITU-R BS.1770-4, whole and of a part, and the true peak between the samples. */
const K1 = [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, 0.73248077421585];
const K2 = [1, -2, 1, -1.99004745483398, 0.99007225036621];
const pass = (data, [b0, b1, b2, a1, a2]) => {
  const out = new Float32Array(data.length);
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  for (let n = 0; n < data.length; n += 1) {
    const x = data[n];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    out[n] = y;
  }
  return out;
};
// The power of every tenth of a second, weighed.
export function powers(bus) {
  const hop = SR / 10;
  const [l, r] = bus.sides.map((side) => pass(pass(side, K1), K2));
  const out = new Float64Array(Math.floor(bus.length / hop));
  for (let k = 0; k < out.length; k += 1) {
    let sum = 0;
    for (let n = k * hop; n < (k + 1) * hop; n += 1) sum += l[n] * l[n] + r[n] * r[n];
    out[k] = sum / hop;
  }
  return out;
}
const lufs = (power) => -0.691 + 10 * Math.log10(power + 1e-15);
export function loudness(bus, from = 0, to = Infinity, given = null) {
  const all = given ?? powers(bus);
  const blocks = [];
  for (let k = Math.max(0, Math.round(from * 10)); k + 4 <= Math.min(all.length, Math.round(to * 10)); k += 1)
    blocks.push((all[k] + all[k + 1] + all[k + 2] + all[k + 3]) / 4);
  const mean = (list) => list.reduce((a, b) => a + b, 0) / Math.max(1, list.length);
  const heard = blocks.filter((x) => lufs(x) > -70);
  if (!heard.length) return -99;
  const gate = lufs(mean(heard)) - 10;
  return lufs(mean(heard.filter((x) => lufs(x) > gate)));
}
export function peaks(bus) {
  const out = new Float32Array(bus.length);
  for (const side of bus.sides)
    for (let n = 0; n < side.length; n += 1) {
      let most = Math.abs(side[n]);
      if (most > 0.25)
        for (let k = 0; k < 4; k += 1) {
          let x = 0;
          for (let i = 0; i < 12; i += 1) x += (side[n + 6 - i] ?? 0) * TAPS[i * 4 + k];
          most = Math.max(most, Math.abs(x));
        }
      out[n] = Math.max(out[n], most);
    }
  return out;
}
export const peak = (bus) => 20 * Math.log10(peaks(bus).reduce((a, b) => Math.max(a, b), 1e-9));

// Nothing goes above the ceiling: the gain falls before the peak comes, and comes back slowly.
export function limit(bus, ceiling = -1.5, { ahead = 0.004, release = 0.09 } = {}) {
  const top = db(ceiling);
  const need = peaks(bus);
  for (let n = 0; n < need.length; n += 1) need[n] = need[n] > top ? top / need[n] : 1;
  const w = Math.round(ahead * SR);
  // The least of what is needed within the window, by a queue.
  const least = new Float32Array(need.length);
  const queue = new Int32Array(need.length);
  let [head, tail] = [0, 0];
  for (let n = 0; n < need.length + w; n += 1) {
    if (n < need.length) {
      while (tail > head && need[queue[tail - 1]] >= need[n]) tail -= 1;
      queue[tail] = n;
      tail += 1;
    }
    const at = n - w;
    if (at < 0) continue;
    while (queue[head] < at - w) head += 1;
    least[at] = need[queue[head]];
  }
  const back = 1 - Math.exp(-1 / (release * SR));
  let g = 1;
  for (let n = 0; n < least.length; n += 1) {
    g = least[n] < g ? least[n] : g + (least[n] - g) * back;
    least[n] = g;
  }
  let sum = w;
  let deepest = 1;
  for (let n = 0; n < bus.length; n += 1) {
    sum += least[n] - (n >= w ? least[n - w] : 1);
    const now = sum / w;
    deepest = Math.min(deepest, now);
    bus.l[n] *= now;
    bus.r[n] *= now;
  }
  return 20 * Math.log10(deepest);
}

/*
 * A song: its pace, its bars, its swing. `at(bar, beat)` is the time of a beat, swung; `line` reads a line of notes on a grid,
 * `hits` one of strokes; `bus` gives a track, and `mix` lays the tracks on each other, each as loud as the score says.
 */
export class Song {
  constructor({ bpm, bars, swing = 0.5, unit = 0.25, tail = 1.6, beats = 4, seed = 1 }) {
    Object.assign(this, { bpm, bars, swing, unit, beats, beat: 60 / bpm, tail });
    this.seconds = bars * beats * this.beat + tail;
    // DRY=1 reads the score only, to find a bar that is too short.
    if (process.env.DRY) this.seconds = 0.05;
    this.chance = dice(seed);
    this.buses = new Map();
    this.count = 0;
  }
  at(bar, beat = 0) {
    const place = bar * this.beats + beat;
    const pair = this.unit * 2;
    const whole = Math.floor(place / pair + 1e-9);
    const part = Math.max(0, place / pair - whole);
    const s = this.swing;
    const bent = part < 0.5 ? part * 2 * s : s + (part - 0.5) * 2 * (1 - s);
    return (whole + bent) * pair * this.beat;
  }
  bar(n) {
    return n * this.beats * this.beat;
  }
  bus(name) {
    if (!this.buses.has(name)) this.buses.set(name, new Bus(this.seconds));
    return this.buses.get(name);
  }
  // A person plays: a little early or late, in milliseconds.
  human(ms = 4) {
    return this.chance.bell() * ms * 0.001;
  }
  /*
   * "A4 - - . C5! D5, |": a note, held by "-", a rest ".", "!" loud, "," soft, "+" between the notes of a chord; "|" only for the
   * eye. `grid` steps to a bar. Calls play({ at, hold, note, all, vel, step, bar, last }).
   */
  line(bar, grid, text, play, { ms = 3, shift = 0 } = {}) {
    for (const part of text.split(/[|\n]/)) {
      const count = part.trim() ? part.trim().split(/\s+/).length : 0;
      if (count % grid && count !== grid / 2) throw new Error(`bar ${bar}: ${count} steps of ${grid} in "${part.trim()}"`);
    }
    const steps = text.replaceAll("|", " ").trim().split(/\s+/);
    const beat = this.beats / grid;
    let last = null;
    steps.forEach((step, n) => {
      if (step === "." || step === "-") return;
      let long = 1;
      while (steps[n + long] === "-") long += 1;
      const vel = step.endsWith("!") ? 1 : step.endsWith(",") ? 0.45 : 0.76;
      const all = step
        .replace(/[!,]$/, "")
        .split("+")
        .map((one) => midi(one) + shift);
      const [from, to] = [this.at(bar, n * beat), this.at(bar, (n + long) * beat)];
      const at = Math.max(0, from + this.human(ms));
      this.count += 1;
      if (process.env.DRY) return;
      play({
        at,
        hold: to - from,
        note: all[0],
        all,
        vel: vel * (1 + this.chance.bell() * 0.12),
        step: n % grid,
        bar: bar + Math.floor(n / grid),
        last,
        seed: this.count,
      });
      last = all[0];
    });
    return this;
  }
  // "x..o..x,": strokes, "x" loud, "o" normal, "," soft, "." none; blanks only for the eye.
  hits(bar, grid, text, play, { ms = 3 } = {}) {
    const steps = [...text.replace(/[\s|]/g, "")];
    if (steps.length % (grid / 2)) throw new Error(`bar ${bar}: ${steps.length} strokes of ${grid} in "${text}"`);
    const beat = this.beats / grid;
    steps.forEach((step, n) => {
      const vel = { x: 1, o: 0.72, ",": 0.4, "'": 0.22 }[step];
      if (!vel && step !== ".") throw new Error(`bar ${bar}: "${step}" in "${text}"`);
      if (!vel || process.env.DRY) return;
      this.count += 1;
      play({
        at: Math.max(0, this.at(bar, n * beat) + this.human(ms)),
        vel: vel * (1 + this.chance.bell() * 0.12),
        step: n % grid,
        bar: bar + Math.floor(n / grid),
        seed: this.count,
      });
    });
    return this;
  }
  // "x--o..x-": chords, held by "-"; calls play({ at, hold, vel, … }).
  stabs(bar, grid, text, play, { ms = 4 } = {}) {
    const steps = [...text.replace(/[\s|]/g, "")];
    const beat = this.beats / grid;
    return this.hits(
      bar,
      grid,
      steps.join("").replaceAll("-", "."),
      (n) => {
        const from = (n.bar - bar) * grid + n.step;
        let long = 1;
        while (steps[from + long] === "-") long += 1;
        play({ ...n, hold: this.at(bar, (from + long) * beat) - this.at(bar, from * beat) });
      },
      { ms },
    );
  }
  // A stroke for each sign of a line: `make` gives the sound, `times` remembers when.
  strokes(bus, make, { grid = 16, gain = 1, pan = 0, ms = 3, times = null } = {}) {
    return (bar, text, g = 1) =>
      this.hits(
        bar,
        grid,
        text,
        (n) => {
          times?.push(n.at);
          this.bus(bus).put(make(n), n.at, n.vel * gain * g, pan);
        },
        { ms },
      );
  }
  // `score`: how loud each track is where it plays, in LUFS beside the others.
  mix(score) {
    const out = new Bus(this.seconds);
    for (const [name, level] of Object.entries(score)) {
      const bus = this.buses.get(name);
      if (!bus) throw new Error(`no track ${name}`);
      const now = loudness(bus);
      if (now < -98) throw new Error(`${name} is silent`);
      out.add(bus, db(level - now));
      this.buses.delete(name);
    }
    if (this.buses.size) throw new Error(`not in the mix: ${[...this.buses.keys()]}`);
    return out;
  }
}
