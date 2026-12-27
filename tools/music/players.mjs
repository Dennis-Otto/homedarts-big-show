/*
 * The players of the band: drums, percussion, basses, guitars, pianos, organ, strings, brass, bars and voices. Each gives a sound
 * to lay on a bus. What is struck again and again is kept, a few takes of each, so that no two strokes are the same.
 */
import { brass as horn, crash as cymbal, glide, tom as kettle } from "../sounds/music.mjs";
import { voice } from "../sounds/crowd.mjs";
import { biquad, clamp, dice, hertz, midi, SR, string, struck, sweep, TAU, tone } from "./engine.mjs";

export { voice };
const wave = (seconds, make) => {
  const out = new Float32Array(Math.round(seconds * SR));
  for (let n = 0; n < out.length; n += 1) out[n] = make(n / SR, n);
  return out;
};
const air = (seconds, seed) => {
  const chance = dice(seed * 6151 + 17);
  return wave(seconds, () => chance() * 2 - 1);
};
const colored = (data, ...bands) => bands.reduce((sound, [kind, hz, q, gain]) => biquad(sound, kind, hz, q, gain), data);
const kept = new Map();
export const keep = (key, make) => {
  if (!kept.has(key)) kept.set(key, make());
  return kept.get(key);
};
// A few takes of a stroke, in turn.
export const takes = (name, count, make) => {
  let n = 0;
  return () => {
    n += 1;
    return keep(`${name} ${n % count}`, () => make((n % count) + 1));
  };
};
const join = (l, r) => ({ l, r });
const sum = (...parts) => {
  const out = new Float32Array(Math.max(...parts.map((part) => part.length)));
  for (const part of parts) for (let n = 0; n < part.length; n += 1) out[n] += part[n];
  return out;
};
const times = (data, gain) => data.map((x, n) => x * (typeof gain === "function" ? gain(n / SR) : gain));

/* ---- Drums ---- */
// `low` where the skin ends, `punch` how far it falls, `long` how long it rings, `click` the beater.
export function kick({ low = 48, punch = 130, fast = 34, long = 0.3, click = 0.3, drive = 1.6, body = 0.35, seed = 1 } = {}) {
  let [phase, more] = [0, 0];
  const beater = colored(air(0.012, seed), ["high", 1400, 0.7], ["low", 6500, 0.7]);
  return wave(long + 0.12, (t, n) => {
    phase += (TAU * (low + punch * Math.exp(-t * fast) + 700 * Math.exp(-t * 320))) / SR;
    more += (TAU * (low * 2.6 + punch * 0.9 * Math.exp(-t * fast * 1.3))) / SR;
    const ring = Math.exp(-Math.max(0, t - 0.03) * (4.6 / long));
    const x = Math.sin(phase) * ring + body * Math.sin(more) * Math.exp(-t * 26) + click * (beater[n] ?? 0) * Math.exp(-t * 420);
    return (Math.tanh(x * drive) / Math.tanh(drive)) * Math.min(1, t * 2500) * Math.min(1, (long + 0.12 - t) * 30);
  });
}
export function snare({ hz = 188, long = 0.17, wires = 1, tone: ring = 0.55, dark = 9000, snap = 0.7, seed = 1 } = {}) {
  const noise = colored(air(long * 2.2, seed), ["high", 1200, 0.7], ["low", dark, 0.7], ["bell", 3300, 0.9, 3]);
  const wood = struck(
    [
      [hz, 1, 0.13],
      [hz * 1.62, 0.6, 0.09],
      [hz * 2.35, 0.25, 0.06],
    ],
    long * 2.2,
    { attack: 0.0006 },
  );
  let phase = 0;
  return noise.map((x, n) => {
    const t = n / SR;
    phase += (TAU * (hz * 0.98 + 120 * Math.exp(-t * 90))) / SR;
    const y = x * wires * (snap * Math.exp(-t * 95) + 0.62 * Math.exp((-t * 5.2) / long)) + ring * (wood[n] * 0.7 + Math.sin(phase) * Math.exp(-t * 30) * 0.7);
    return Math.tanh(y * 1.3) * 0.85 * Math.min(1, t * 4000);
  });
}
// Several people clap at once, none exactly with the others: for a studio three, for a hall forty.
export function clap({ people = 4, spread = 0.011, long = 0.13, hz = 1250, seed = 1 } = {}) {
  const chance = dice(seed * 401);
  const length = Math.round((long * 2.4 + spread * 4) * SR);
  const [l, r] = [new Float32Array(length), new Float32Array(length)];
  for (let one = 0; one < people; one += 1) {
    const at = Math.round(Math.abs(chance.bell()) * spread * 2 * SR);
    const mid = hz * chance.span(0.75, 1.55);
    const hand = colored(air(0.05, seed * 31 + one), ["band", mid, 1.4], ["high", 500, 0.7]);
    const [pan, level] = [chance.span(-0.85, 0.85), chance.span(0.6, 1)];
    for (let n = 0; n < hand.length && at + n < length; n += 1) {
      const x = hand[n] * Math.exp((-n / SR) * 135) * level * Math.min(1, n / 12);
      l[at + n] += x * (1 - pan * 0.7);
      r[at + n] += x * (1 + pan * 0.7);
    }
  }
  const tail = [1, 2].map((side) => colored(air(long * 2.4, seed * 57 + side), ["band", hz * 1.1, 0.9], ["high", 600, 0.7]));
  for (let n = 0; n < tail[0].length; n += 1) {
    const g = Math.exp((-n / SR) * (4.2 / long)) * 0.22 * Math.min(1, n / 300) * Math.sqrt(people);
    l[n] += tail[0][n] * g;
    r[n] += tail[1][n] * g;
  }
  const g = 1.5 / Math.sqrt(people);
  return join(times(l, g), times(r, g));
}
const METAL = [1, 1.483, 1.8, 2.546, 2.63, 3.897];
// Six squares that don't fit each other, as in the drum machines, and a little air.
export function hat({ long = 0.05, hz = 420, seed = 1, bright = 7200, noise = 0.6 } = {}) {
  const chance = dice(seed * 211);
  const steps = METAL.map((ratio) => (hz * ratio * chance.span(0.99, 1.01)) / SR);
  const phases = steps.map(() => chance());
  const wash = air(long * 1.5 + 0.02, seed);
  const data = wave(long * 1.5 + 0.02, (t, n) => {
    let x = 0;
    for (let k = 0; k < 6; k += 1) {
      phases[k] = (phases[k] + steps[k]) % 1;
      x += phases[k] < 0.5 ? 1 : -1;
    }
    return x * 0.16 + wash[n] * noise;
  });
  colored(data, ["high", bright, 0.8], ["high", bright * 0.8, 0.7], ["low", 14500, 0.7]);
  return data.map((x, n) => x * Math.exp((-n / SR) * (4.8 / long)) * Math.min(1, n / 25) * Math.min(1, (data.length - n) / 200));
}
export const shaker = ({ seed = 1, long = 0.07 } = {}) =>
  times(
    colored(air(long, seed), ["high", 4800, 0.7], ["bell", 7500, 1.2, 5], ["low", 12500, 0.7]),
    (t) => Math.sin(Math.min(1, t / (long * 0.45)) * (Math.PI / 2)) ** 2 * clamp((long - t) / (long * 0.55)) ** 1.5,
  );
export function tambourine({ seed = 1, long = 0.16 } = {}) {
  const chance = dice(seed * 733);
  const jingles = Array.from({ length: 14 }, () => [chance.span(4800, 11800), chance.span(0.2, 0.6), chance.span(0.06, long * 1.6), chance() * TAU]);
  return sum(
    times(struck(jingles, long * 1.6), 0.22),
    times(colored(air(long, seed), ["high", 6500, 0.8]), (t) => Math.exp(-t * 32) * 0.4),
  );
}
// A conga: open, muted, or a slap.
export function conga(hz, { kind = "open", seed = 1 } = {}) {
  const long = { open: 0.42, mute: 0.09, slap: 0.12 }[kind];
  const skin = colored(air(0.03, seed), ["band", kind === "slap" ? 2600 : 1100, 0.9]);
  let phase = 0;
  return wave(long, (t, n) => {
    phase += (TAU * hz * (1 + 0.09 * Math.exp(-t * 60))) / SR;
    const ring = Math.sin(phase) + 0.34 * Math.sin(phase * 1.52 + 1) * Math.exp(-t * 18) + 0.2 * Math.sin(phase * 2.31) * Math.exp(-t * 30);
    return (
      (ring * Math.exp(-t * (5.2 / long)) * (kind === "slap" ? 0.45 : 0.9) + (skin[n] ?? 0) * Math.exp(-t * 190) * (kind === "slap" ? 1.9 : 0.8)) *
      Math.min(1, t * 2000) *
      Math.min(1, (long - t) * 60)
    );
  });
}
export const block = (hz, { long = 0.07 } = {}) =>
  struck(
    [
      [hz, 0.8, long],
      [hz * 1.51, 0.4, long * 0.7],
      [hz * 2.6, 0.2, long * 0.4],
    ],
    long * 1.3,
    { attack: 0.0005 },
  );
export const tom = (hz, more = {}) => Float32Array.from(kettle(hz, { long: 0.42, ...more }));
export const crash = (seconds = 2.4, more = {}) => Float32Array.from(cymbal(seconds, more));
export function ride({ seed = 1, bell = 0, long = 1.1 } = {}) {
  const chance = dice(seed * 389);
  const partials = Array.from({ length: 26 }, (_, n) => [
    chance.span(620, 1100) * (1 + n * chance.span(0.24, 0.36)),
    chance.span(0.2, 1) / (1 + n * 0.05),
    chance.span(0.4, 1) * long,
    chance() * TAU,
  ]);
  const stick = times(colored(air(0.02, seed), ["high", 3500, 0.7]), (t) => Math.exp(-t * 300) * 1.1);
  // The stick: a small cluster, never twice the same tone, or the ear would hear a whistle.
  const ping = bell
    ? struck(
        [
          [870, bell, 0.22],
          [1390, bell, 0.12],
        ],
        0.3,
      )
    : struck(
        Array.from({ length: 7 }, () => [chance.span(2100, 5200), chance.span(0.06, 0.16), chance.span(0.05, 0.14), chance() * TAU]),
        0.2,
      );
  const wash = times(colored(air(long, seed + 5), ["high", 5200, 0.7], ["low", 11000, 0.7]), (t) => 0.16 * Math.exp(-t * 5));
  return colored(sum(times(struck(partials, long, { attack: 0.002 }), 0.085), stick, ping, wash), ["high", 480, 0.7]);
}
export function snap({ seed = 1 } = {}) {
  const chance = dice(seed * 293);
  const hz = chance.span(1750, 2250);
  return sum(
    times(colored(air(0.06, seed), ["band", hz, 3.2]), (t) => Math.exp(-t * 85) * 2.4 * Math.min(1, t * 4000)),
    times(
      struck(
        [
          [hz * 0.98, 0.35, 0.035],
          [hz * 1.9, 0.12, 0.02],
        ],
        0.06,
      ),
      1,
    ),
  );
}

/* ---- For what comes next ---- */
export function riser(seconds, { from = 300, to = 9000, seed = 1, power = 2 } = {}) {
  return [1, 2]
    .map((side) => {
      const data = sweep(air(seconds, seed * 7 + side), "band", (t) => from * (to / from) ** (t / seconds), 1.3);
      return times(data, (t) => (t / seconds) ** power * Math.min(1, (seconds - t) * 90));
    })
    .reduce((l, r) => join(l, r));
}
export const faller = (seconds, { from = 7000, to = 180, seed = 1 } = {}) =>
  [1, 2]
    .map((side) =>
      times(
        sweep(air(seconds, seed * 11 + side), "low", (t) => to + (from - to) * Math.exp((-4 * t) / seconds), 1.1),
        (t) => Math.exp((-3.6 * t) / seconds) * Math.min(1, (seconds - t) * 10),
      ),
    )
    .reduce((l, r) => join(l, r));
export function impact(seconds = 2.2, { hz = 62, seed = 1 } = {}) {
  let phase = 0;
  const dirt = colored(air(seconds, seed), ["low", 900, 0.7], ["high", 90, 0.7]);
  return wave(seconds, (t, n) => {
    phase += (TAU * hz * (0.6 + 0.9 * Math.exp(-t * 12))) / SR;
    return (
      Math.tanh((Math.sin(phase) * Math.exp(-t * (4.6 / seconds)) + dirt[n] * Math.exp(-t * 16) * 1.4) * 1.5) *
      0.85 *
      Math.min(1, t * 1200) *
      Math.min(1, (seconds - t) * 10)
    );
  });
}

/* ---- Strings that are plucked, bars that are struck ---- */
// A bass guitar: the string, what the pickup hears of its lowest tone, and an amplifier. `slap` for the thumb.
export function bass(name, hold, { vel = 0.8, seed = 1, slap = 0, dark = 1900, last = 3.5 } = {}) {
  const hz = hertz(name);
  const wire = string(name, hold, { bright: 0.32 + slap * 0.55, pick: slap ? 0.06 : 0.17, last, body: 0.42 - slap * 0.2, release: 0.045, vel, seed });
  colored(wire, ["low", dark * (1 + slap * 1.6), 0.8], ["bell", 720, 0.9, 3.5]);
  let phase = 0;
  return wire.map((x, n) => {
    const t = n / SR;
    phase += (TAU * hz) / SR;
    const round =
      (Math.sin(phase) * 0.62 + Math.sin(phase * 2 + 0.4) * 0.2) *
      vel *
      Math.min(1, t * 260) *
      Math.exp(-t * 1.6) *
      (t > hold ? Math.max(0, 1 - (t - hold) / 0.05) : 1);
    return Math.tanh((x * 0.95 + round) * 1.5) * 0.8;
  });
}

// An electric piano: a fork that sings, and a tine that rings only at first.
export function rhodes(name, hold, { vel = 0.75, seed = 1, bark = 1 } = {}) {
  const hz = hertz(name);
  const key = `rhodes ${midi(name)} ${Math.round(hold * 12)} ${Math.round(vel * 6)} ${bark}`;
  void seed;
  return keep(key, () => {
    const release = 0.16;
    const long = 3.2 * (220 / hz) ** 0.35;
    return wave(hold + release, (t) => {
      const w = TAU * hz * t;
      const fork = (0.35 + 1.25 * vel ** 1.6 * bark) * Math.exp((-t * 3.4) / long) * Math.min(1.2, (330 / hz) ** 0.4);
      const tine = 0.32 * vel * Math.exp(-t * 16) * Math.min(1, 700 / hz);
      const x = Math.sin(w + fork * Math.sin(w) + tine * Math.sin(w * 14)) + 0.18 * Math.sin(w * 2 + 0.3) * Math.exp(-t * 5);
      return x * vel * Math.exp((-t * 3.1) / long) * Math.min(1, t * 700) * (t > hold ? Math.max(0, 1 - (t - hold) / release) ** 2 : 1) * 0.6;
    });
  });
}
// A grand piano as house records have it: bright, short, every key three strings.
export function piano(name, hold, { vel = 0.8, bright = 1, release = 0.12 } = {}) {
  const hz = hertz(name);
  return keep(`piano ${midi(name)} ${Math.round(hold * 14)} ${Math.round(vel * 6)} ${bright} ${release}`, () => {
    const chance = dice(midi(name) * 37);
    const stiff = 0.00022 * (hz / 220) ** 1.1;
    const partials = [];
    for (let h = 1; h <= 26 && hz * h < 11500; h += 1) {
      const pitch = hz * h * Math.sqrt(1 + stiff * h * h);
      const hammer = Math.abs(Math.sin(Math.PI * h * 0.121)) + 0.12;
      const level = ((hammer * 0.9) / h ** 0.92) * Math.exp((-h * hz) / (1500 + 5200 * vel * bright)) * 1.6;
      const long = (5.5 * (220 / hz) ** 0.55) / (1 + 0.16 * h);
      for (const off of [-0.7, 0.55])
        partials.push([pitch * 2 ** ((off * (1 + chance() * 0.5)) / 1200), level * 0.6, long * chance.span(0.85, 1.1), chance() * 0.6]);
    }
    const sound = struck(partials, hold + release, { attack: 0.0012, release: 0.02 });
    const felt = colored(air(0.03, midi(name)), ["band", 1100, 0.7]);
    return sound.map((x, n) => {
      const t = n / SR;
      const y = (x + (felt[n] ?? 0) * Math.exp(-t * 200) * 0.25) * vel;
      return y * (t > hold ? Math.max(0, 1 - (t - hold) / release) ** 2 : 1);
    });
  });
}
export const vibes = (name, hold, { vel = 0.8 } = {}) =>
  keep(`vibes ${midi(name)} ${Math.round(hold * 10)} ${Math.round(vel * 6)}`, () => {
    const hz = hertz(name);
    const long = 3.4 * (440 / hz) ** 0.5;
    const mallet = times(colored(air(0.02, midi(name)), ["band", 1500, 0.8]), (t) => Math.exp(-t * 260) * 0.3 * vel);
    return sum(
      times(
        struck(
          [
            [hz, 0.75, long],
            [hz * 4, 0.17 * vel, long * 0.3, 0.5],
            [hz * 10.1, 0.05 * vel, 0.1, 1],
          ],
          hold + 0.35,
          { attack: 0.0015, release: 0.3 },
        ),
        vel,
      ),
      mallet,
    );
  });
export const bell = (name, long = 1.4, { vel = 0.8, hard = 1 } = {}) => {
  const hz = hertz(name);
  return times(
    struck(
      [
        [hz, 0.7, long],
        [hz * 2.01, 0.3 * hard, long * 0.7],
        [hz * 3.02, 0.22 * hard, long * 0.45],
        [hz * 5.4, 0.12 * hard, long * 0.2],
      ],
      long,
      { attack: 0.001, release: 0.1 },
    ),
    vel,
  );
};

/* ---- Keys that stay ---- */
const DRAWN = [
  [0.5, 0.75],
  [1.4983, 0.6],
  [1, 1],
  [2, 0.62],
  [2.9966, 0.36],
  [4, 0.3],
  [5.04, 0.1],
  [5.993, 0.12],
  [8, 0.16],
];
export function organ(name, hold, { vel = 0.8, seed = 1, bars = [1, 0.7, 1, 0.6, 0.35, 0.3, 0, 0, 0.2] } = {}) {
  const hz = hertz(name);
  const chance = dice(seed * 71 + midi(name));
  const list = DRAWN.map(([ratio, level], n) => [TAU * hz * ratio, level * bars[n], chance() * TAU]).filter(([w, level]) => level > 0 && w < TAU * 9000);
  const click = colored(air(0.012, seed), ["high", 900, 0.7], ["low", 5000, 0.7]);
  return wave(hold + 0.03, (t, n) => {
    let x = 0;
    for (const [w, level, phase] of list) x += level * Math.sin(w * t + phase);
    return (x * 0.36 * Math.min(1, t * 280) * Math.min(1, (hold + 0.03 - t) * 40) + (click[n] ?? 0) * Math.exp(-t * 300) * 0.25) * vel;
  });
}
// The box that turns: one speaker for the high tones, and it goes round.
export function turn(bus, fast = 6.6) {
  const slow = typeof fast === "function" ? fast : () => fast;
  const size = 2048;
  const line = new Float32Array(size);
  let phase = 0;
  for (let n = 0; n < bus.length; n += 1) {
    phase += (TAU * slow(n / SR)) / SR;
    line[n % size] = (bus.l[n] + bus.r[n]) / 2;
    for (const [side, off] of [
      [bus.l, 0],
      [bus.r, 2.1],
    ]) {
      const back = (0.004 + 0.00042 * Math.sin(phase + off)) * SR;
      const at = n - back + size;
      const i = Math.floor(at);
      const f = at - i;
      side[n] = (line[i % size] * (1 - f) + line[(i + 1) % size] * f) * (0.78 + 0.22 * Math.sin(phase + off + 1.3));
    }
  }
  return bus;
}

/* ---- Strings, brass, voices ---- */
// Violins and violas: every desk its own bow, from the left to the right.
export const strings = (name, hold, { vel = 0.8, seed = 1, a = 0.07, r = 0.28, cut = 3600, from = null } = {}) =>
  tone(name, hold, {
    osc: [["saw", 1, 1, 0]],
    voices: 7,
    detune: 26,
    wide: 0.9,
    a,
    d: 0.6,
    s: 0.86,
    r,
    cut,
    q: 0.6,
    env: 0.7,
    fa: 0.09,
    fd: 0.8,
    fs: 0.6,
    track: 0.25,
    vib: 9,
    vibRate: 5.6,
    vibAfter: 0.12,
    vel,
    seed,
    high: 190,
    from,
    slide: 0.07,
  });
export const brass = (name, hold, { vel = 0.8, seed = 1, bright = 1.1, count = 3, attack = 0.022, fall = 0.09 } = {}) =>
  keep(`brass ${midi(name)} ${Math.round(hold * 16)} ${Math.round(vel * 5)} ${seed % 3} ${bright} ${count}`, () =>
    Float32Array.from(horn(hertz(name), hold, { loud: vel * 1.2, count, seed: (seed % 3) + 1, bright: bright * (0.5 + 0.6 * vel), attack, fall })),
  );
// Many people sing one tone together, on "oh" or "ah": a scoop into it, and nobody exactly there.
export function people(name, hold, { count = 14, vowels = ["o"], seed = 1, vel = 0.8, press = 0.5, scoop = 0.05, r = 0.16 } = {}) {
  const hz = hertz(name);
  const chance = dice(seed * 613 + midi(name));
  const length = Math.round((hold + r + 0.12) * SR);
  const [l, rr] = [new Float32Array(length), new Float32Array(length)];
  for (let one = 0; one < count; one += 1) {
    const octave = one % 5 === 4 ? 2 : one % 5 === 3 ? 0.5 : 1;
    const pitch = hz * octave * 2 ** ((chance.bell() * 22) / 1200);
    const [late, pan, level] = [chance() * 0.045, chance.span(-0.9, 0.9), chance.span(0.6, 1) * (octave === 2 ? 0.55 : 1)];
    const seconds = hold + r;
    const sings = voice(chance, {
      seconds,
      vowels,
      pitch,
      throat: pitch > 250 ? 1.17 : 1,
      press,
      rough: 0.16,
      breath: 0.08,
      bend: (t) => 1 - scoop * Math.exp(-t * 26),
      loud: (t) => Math.min(1, t * 22) * (t > hold ? Math.max(0, 1 - (t - hold) / r) ** 1.5 : 1),
    });
    const at = Math.round(late * SR);
    for (let n = 0; n < sings.length && at + n < length; n += 1) {
      l[at + n] += sings[n] * level * (1 - pan * 0.7);
      rr[at + n] += sings[n] * level * (1 + pan * 0.7);
    }
  }
  const g = (0.35 * vel) / Math.sqrt(count);
  return join(times(l, g), times(rr, g));
}

/* The heart before a match dart: the chest, and for small speakers the knock of it. */
export const heart = (vel = 1) =>
  keep(`heart ${vel}`, () => {
    const beat = Float32Array.from(
      glide(
        0.36,
        (_, t) => 46 + 36 * Math.exp(-t * 30),
        (_, t) => Math.exp(-t * 11) * Math.min(1, t * 300),
        { shape: (p) => Math.tanh(Math.sin(p) * 4) },
      ),
    );
    const knock = times(tom(150, { long: 0.17, seed: 3 }), 0.5);
    return times(sum(beat, knock), vel);
  });
