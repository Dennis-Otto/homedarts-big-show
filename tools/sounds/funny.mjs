/* The sounds of the small surprises: toys, animals, and people who laugh with you. */
import { bell, boom, brass, glide, pluck, reed, roll, snare, tom } from "./music.mjs";
import { cheer, claps, laugh, sigh, voice } from "./crowd.mjs";
import { drums } from "./great.mjs";
import { clamp, dice, fade, filter, make, noise, note, RATE, reverb, swell, TAU, Track } from "./dsp.mjs";

const small = (level, seconds, build, room = {}) => ({
  level,
  make() {
    const track = new Track(seconds);
    build(track, dice(Math.round(seconds * 1000) + 7));
    reverb(track, { wet: 0.22, long: 1.1, dark: 6000, ...room });
    return fade(track, seconds * 0.7);
  },
});
const burst = (chance, seconds, fall) => make(seconds, (t) => (chance() * 2 - 1) * Math.exp(-t * fall));
const hump =
  (power = 1) =>
  (u) =>
    Math.sin(u * Math.PI) ** power;
const say = (chance, vowels, pitch, seconds, more) =>
  voice(chance, { seconds, vowels, pitch, rough: 0.3, breath: 0.2, press: 1, loud: (t) => swell(t, 0.012, seconds * 0.45, seconds * 0.45, 1), ...more });

export const FUNNY = {
  tada: small(
    -18,
    1.9,
    (track) => {
      for (const [at, long, names] of [
        [0, 0.1, ["A4", "F#4", "D4"]],
        [0.16, 0.7, ["D5", "A4", "F#4"]],
      ])
        names.forEach((name, n) => track.add(brass(name, long, { attack: 0.015, seed: n + 2, bright: 1.1 }), at, 0.34, n - 1));
      drums(track, [
        [0.16, "snare", 0.5],
        [0.16, "crash", 0.3],
      ]);
      cheer(track, { at: 0.12, seconds: 1.5, count: 60, seed: 59, gain: 0.6 });
      claps(track, { at: 0.15, seconds: 1.6, rate: 200, rise: 0.15, gain: 0.4 });
    },
    { long: 1.4 },
  ),
  laugh: small(-21, 2.4, (track) => laugh(track, { seconds: 2.1 }), { wet: 0.34, long: 1.5 }),
  aww: small(-21, 2, (track) => sigh(track, { seconds: 1.5, count: 110, vowels: ["a", "o"], from: 0.92, to: 1, seed: 19, high: 1.35 }), {
    wet: 0.35,
    long: 1.7,
  }),
  ding: small(-21, 1.1, (track) => {
    track.add(bell(note("D6"), 1, { hard: 1.4 }), 0, 0.7);
    track.add(bell(note("D7"), 0.6), 0, 0.2);
  }),
  ding2: small(-21, 1.1, (track) => track.add(bell(note("F#6"), 1, { hard: 1.4 }), 0, 0.7)),
  ding3: small(-21, 1.2, (track) => track.add(bell(note("A6"), 1.1, { hard: 1.4 }), 0, 0.7)),
  bell: small(-21, 1, (track) => {
    for (const at of [0, 0.09, 0.18, 0.27]) track.add(bell(1950, 0.45, { hard: 1.8 }), at, 0.5, 0.2);
  }),
  ring: small(-20, 1, (track) => {
    track.add(bell(note("E5"), 0.6, { hard: 0.5 }), 0, 0.8);
    track.add(bell(note("C5"), 0.8, { hard: 0.5 }), 0.3, 0.8);
  }),
  pop: small(-21, 0.35, (track) =>
    track.add(
      glide(0.09, (u) => 320 + 900 * u, hump(0.6)),
      0,
      0.9,
    ),
  ),
  splat: small(
    -19,
    0.8,
    (track, chance) => {
      const wet = make(0.32, (t) => (chance() * 2 - 1) * Math.exp(-t * 16) * (0.5 + 0.5 * Math.sin(TAU * 37 * t)));
      track.add(
        filter(wet, "low", (t) => 2600 * Math.exp(-t * 9) + 260, 1.4),
        0,
        1.6,
      );
      track.add(
        glide(
          0.24,
          (u) => 240 - 150 * u,
          (u) => (1 - u) * 0.8,
        ),
        0,
      );
      for (let n = 0; n < 6; n += 1)
        track.add(
          glide(0.05, (u) => 500 + n * 90 - 200 * u, hump()),
          0.18 + n * 0.055,
          0.3,
          chance.span(-0.7, 0.7),
        );
    },
    { wet: 0.15 },
  ),
  thud: small(-20, 0.6, (track, chance) => {
    track.add(boom(0.4, { from: 150, to: 58 }), 0, 0.9);
    track.add(filter(burst(chance, 0.12, 48), "band", 520, 1), 0, 1.1);
  }),
  boing: small(-20, 1, (track) =>
    track.add(
      glide(
        0.85,
        (u, t) => 150 + 240 * u + 70 * Math.sin(TAU * (19 - 9 * u) * t),
        (u) => (1 - u) ** 1.3,
        { over: 0.35 },
      ),
      0,
      0.8,
    ),
  ),
  squeak: small(-23, 0.45, (track) => {
    track.add(
      glide(0.13, (u) => 900 + 700 * Math.sin(u * Math.PI), hump(), { over: 0.3 }),
      0,
      0.6,
    );
    track.add(
      glide(0.15, (u) => 1050 + 500 * Math.sin(u * Math.PI), hump(), { over: 0.3 }),
      0.17,
      0.6,
    );
  }),
  // The whistle of a referee, with its pea: short, and then long.
  whistle: small(
    -21,
    1.1,
    (track, chance) => {
      for (const [from, long] of [
        [0, 0.13],
        [0.2, 0.52],
      ]) {
        const loud = (t) => swell(t, 0.01, long * 0.75, long * 0.25, 1);
        const pea = (t) => 0.62 + 0.38 * Math.sin(TAU * 34 * t);
        for (const [pitch, share] of [
          [2840, 0.5],
          [3010, 0.42],
          [5700, 0.1],
        ]) {
          let at = 0;
          const tone = make(long, (t) => {
            at += (TAU * (pitch + 90 * Math.sin(TAU * 34 * t))) / RATE;
            return Math.sin(at) * loud(t) * pea(t) * share;
          });
          track.add(tone, from, 0.6);
        }
        track.add(
          filter(
            make(long, (t) => (chance() * 2 - 1) * loud(t)),
            "band",
            3000,
            2,
          ),
          from,
          0.35,
        );
      }
    },
    { wet: 0.3, long: 1.3 },
  ),
  // A gull that has seen something: it laughs, and the cries get shorter.
  gull: small(-22, 1.3, (track) => {
    for (const [from, long, high] of [
      [0, 0.34, 1],
      [0.36, 0.2, 0.96],
      [0.58, 0.17, 0.93],
      [0.78, 0.15, 0.9],
    ]) {
      let at = 0;
      const cry = make(long, (t) => {
        const u = t / long;
        at += (TAU * high * (980 + 620 * Math.sin(Math.min(1, u * 1.7) * Math.PI * 0.62) - 240 * u)) / RATE;
        return (Math.sin(at) + 0.75 * Math.sin(2 * at) + 0.5 * Math.sin(3 * at) + 0.2 * Math.sin(5 * at)) * 0.4 * swell(t, 0.02, long * 0.5, long * 0.45, 1);
      });
      track.add(filter(cry, "band", 2100, 0.8), from, 0.9);
    }
  }),
  down: small(-21, 1.3, (track) =>
    track.add(
      glide(
        1.1,
        (u, t) => 1450 * (1 - 0.72 * u ** 1.1) * (1 + 0.012 * Math.sin(TAU * 6 * t)),
        (u) => Math.min(1, u * 20) * (1 - u) ** 0.4,
        { over: 0.12 },
      ),
      0,
      0.6,
    ),
  ),
  up: small(-22, 1, (track) =>
    track.add(
      glide(
        0.8,
        (u, t) => 420 * (1 + 2.4 * u ** 1.2) * (1 + 0.012 * Math.sin(TAU * 6 * t)),
        (u) => Math.min(1, u * 14) * (1 - u ** 6),
        { over: 0.12 },
      ),
      0,
      0.6,
    ),
  ),
  honk: small(-20, 0.7, (track) => {
    for (const at of [0, 0.22])
      for (const hz of [349, 440])
        track.add(
          glide(
            0.15,
            () => hz,
            (u) => Math.min(1, u * 14) * Math.min(1, (1 - u) * 14) * 0.45,
            { shape: reed },
          ),
          at,
        );
  }),
  // An old engine: a shot for each stroke, faster and faster.
  motor: small(-22, 2.1, (track, chance) => {
    let stroke = 0;
    const engine = make(2, (t) => {
      stroke = (stroke + (34 + 26 * Math.sin(Math.min(1, t / 1.1) * Math.PI * 0.5) - 14 * clamp((t - 1.1) * 1.2)) / 48000) % 1;
      return (Math.exp(-stroke * 7) * Math.sin(TAU * 4.2 * stroke) * 1.6 + (chance() - 0.5) * Math.exp(-stroke * 5) * 0.8) * swell(t, 0.1, 1, 0.9, 1.2);
    });
    track.add(filter(engine, "low", 2200));
  }),
  moo: small(
    -18,
    1.4,
    (track, chance) =>
      track.add(
        say(chance, ["u", "o", "a", "u"], 92, 1.15, {
          throat: 0.72,
          press: 1.1,
          bend: (t) => 0.85 + 0.4 * Math.sin(Math.min(1, t / 1.1) * Math.PI),
          loud: (t) => swell(t, 0.12, 0.5, 0.5, 1.2),
        }),
        0,
        0.5,
      ),
    { long: 1.6, wet: 0.3 },
  ),
  quack: small(-20, 0.6, (track, chance) => {
    for (const [at, pitch] of [
      [0, 300],
      [0.2, 270],
    ])
      track.add(say(chance, ["ae", "a"], pitch, 0.15, { throat: 1.5, press: 1.25, rough: 0.85, breath: 0.3, bend: (t) => 1.1 - t * 1.6 }), at, 0.6);
  }),
  bark: small(-20, 0.5, (track, chance) =>
    track.add(
      say(chance, ["o", "a", "u"], 330, 0.17, {
        throat: 1.25,
        press: 1.2,
        rough: 0.6,
        breath: 0.6,
        bend: (t) => 0.75 + 1.1 * Math.sin(Math.min(1, t / 0.16) * Math.PI),
      }),
      0,
      0.7,
    ),
  ),
  yodel: small(
    -19,
    1.6,
    (track, chance) => {
      let at = 0;
      for (const [ratio, long, vowel] of [
        [1, 0.16, "o"],
        [1.5, 0.14, "o"],
        [2.5, 0.13, "i"],
        [2, 0.45, "u"],
      ]) {
        track.add(
          say(chance, [vowel], 220 * ratio, long + 0.05, { throat: 1.05, press: 0.8, rough: 0.1, loud: (t) => swell(t, 0.02, long - 0.02, 0.05, 1) }),
          at,
          0.6,
        );
        at += long;
      }
    },
    { long: 2.4, wet: 0.5, before: 0.16 },
  ),
  cuckoo: small(-20, 0.9, (track) => {
    for (const [at, name] of [
      [0, "G5"],
      [0.2, "Eb5"],
    ])
      track.add(
        glide(0.2, () => note(name), hump(0.5), { over: 0.14 }),
        at,
        0.7,
      );
  }),
  tick: small(
    -24,
    1.5,
    (track) => {
      for (let n = 0; n < 5; n += 1) track.add(bell(n % 2 ? 1500 : 2000, 0.07, { hard: 2 }), n * 0.28, 0.6);
    },
    { wet: 0.12 },
  ),
  knock: small(-20, 0.9, (track, chance) => {
    for (const at of [0, 0.2, 0.4]) {
      track.add(
        make(0.12, (t) => Math.sin(TAU * 420 * t * (1 + 0.3 * Math.exp(-t * 90))) * Math.exp(-t * 48)),
        at,
        0.8,
      );
      track.add(filter(burst(chance, 0.05, 120), "band", 1300, 1.4), at, 1.4);
    }
  }),
  rattle: small(-22, 0.7, (track, chance) => {
    for (let n = 0; n < 11; n += 1)
      track.add(bell(chance.span(1500, 3400), 0.12, { hard: 1.6 }), n * 0.042 + chance() * 0.012, chance.span(0.25, 0.55), chance.span(-0.3, 0.3));
  }),
  clink: small(-20, 1.4, (track) => {
    track.add(bell(2093, 1.2, { hard: 1.2 }), 0, 0.5, -0.4);
    track.add(bell(2489, 1.1, { hard: 1.2 }), 0.008, 0.5, 0.4);
    track.add(bell(5200, 0.4), 0, 0.2);
  }),
  // Glass that gets a crack: dry, and with a little ring.
  crack: small(-19, 0.7, (track, chance) => {
    for (let n = 0; n < 16; n += 1)
      track.add(filter(burst(chance, 0.05, 90), "band", chance.span(1600, 6200), 1.6), 0.24 * chance() ** 2.2, chance.span(0.7, 1.9), chance.span(-0.5, 0.5));
    for (let n = 0; n < 7; n += 1)
      track.add(bell(chance.span(2400, 7000), 0.3, { hard: 1.7 }), 0.02 + chance() * 0.14, chance.span(0.08, 0.24), chance.span(-0.6, 0.6));
  }),
  // And glass that comes down, all of it.
  shatter: small(
    -17,
    2.2,
    (track, chance) => {
      track.add(filter(burst(chance, 0.5, 9), "high", 1400), 0, 0.8);
      for (let n = 0; n < 90; n += 1)
        track.add(
          bell(1900 + 6800 * chance() ** 1.4, chance.span(0.12, 0.5), { hard: 1.6 }),
          1.45 * chance() ** 1.7,
          chance.span(0.06, 0.26),
          chance.span(-0.9, 0.9),
        );
      for (let n = 0; n < 34; n += 1)
        track.add(filter(burst(chance, 0.04, 100), "band", chance.span(1500, 6500), 1.5), 1.2 * chance() ** 1.5, chance.span(0.4, 1.4), chance.span(-0.8, 0.8));
    },
    { long: 1.2 },
  ),
  coin: small(-21, 1, (track) => {
    track.add(bell(note("B5"), 0.12, { hard: 0.6 }), 0, 0.7);
    track.add(bell(note("E6"), 0.8, { hard: 0.6 }), 0.08, 0.7);
  }),
  coin2: small(-20, 1.4, (track) =>
    ["B5", "E6", "G#6", "B6", "E7"].forEach((name, n) => track.add(bell(note(name), 0.7, { hard: 0.7 }), n * 0.07, 0.5, (n - 2) * 0.3)),
  ),
  gallop: small(-20, 1.9, (track) => {
    for (let n = 0; n < 5; n += 1)
      for (const [k, off] of [0, 0.1, 0.19].entries()) track.add(tom(k === 2 ? 74 : 98, { long: 0.22 }), n * 0.36 + off, 0.35 + n * 0.13, k - 1);
  }),
  siren: small(-20, 2.6, (track) => {
    track.add(
      glide(
        2.4,
        (_, t) => 640 + 260 * Math.sin(TAU * 1.34 * t - 1.5),
        (u) => Math.min(1, u * 20) * Math.min(1, (1 - u) * 5) * 0.34,
        { shape: reed },
      ),
      0,
      1,
      -0.2,
    );
    for (let n = 0; n < 4; n += 1) track.add(brass("D4", 0.12, { attack: 0.012 }), 0.1 + n * 0.55, 0.25, 0.4);
  }),
  shutter: small(-20, 0.8, (track, chance) => {
    for (let n = 0; n < 16; n += 1)
      track.add(filter(burst(chance, 0.06, 70), "band", chance.span(700, 1900), 2), 0.42 * (n / 16) ** 0.75, 0.9 + n * 0.06, chance.span(-0.4, 0.4));
  }),
  snore: small(-23, 1.7, (track, chance) => {
    track.add(
      filter(
        make(0.8, (t) => (chance() * 2 - 1) * (0.5 + 0.5 * Math.sin(TAU * 26 * t)) * swell(t, 0.3, 0.2, 0.3, 1)),
        "band",
        420,
        1.2,
      ),
      0,
      1.6,
    );
    track.add(
      glide(0.6, (u) => 900 - 260 * u, hump()),
      0.9,
      0.3,
    );
  }),
  // Somebody who liked the food.
  burp: small(
    -19,
    0.62,
    (track, chance) => {
      let turn = 0;
      const lips = make(0.5, (t) => {
        turn += (TAU * (112 - 70 * t + 9 * Math.sin(TAU * 13 * t))) / 48000;
        const beat = Math.max(0, Math.sin(turn)) ** 3;
        return (beat * 2 - 0.6 + 0.3 * beat * (chance() * 2 - 1)) * (0.65 + 0.35 * Math.sin(TAU * 21 * t)) * swell(t, 0.02, 0.28, 0.2, 1);
      });
      track.add(filter(lips, "band", 430, 1.1), 0, 1.5);
      track.add(filter(lips, "band", 1050, 1.6), 0, 0.7);
    },
    { long: 0.5 },
  ),
  // A balloon that lets go: lips of rubber, and what is left of the air.
  pfff: small(-20, 2.1, (track, chance) => {
    let phase = 0;
    track.add(
      make(1.8, (t) => {
        const u = t / 1.8;
        phase += (TAU * (170 + 330 * (0.5 + 0.5 * Math.sin(t * 13)) * (0.6 + u))) / 48000;
        const lips = Math.tanh(Math.sin(phase) * 4) * 0.5 + (chance() - 0.5) * 0.7;
        return lips * (0.6 + 0.4 * Math.sin(TAU * 31 * t)) * Math.min(1, u * 30) * (1 - u) ** 0.35 * 0.5;
      }),
    );
  }),
  // The one cricket that is still there when nobody claps.
  cricket: small(
    -27,
    0.8,
    (track) => {
      for (const at of [0.01, 0.36])
        for (let n = 0; n < 3; n += 1)
          track.add(
            make(0.05, (t) => Math.sin(TAU * 4300 * t) * Math.sin((t / 0.05) * Math.PI) ** 2),
            at + n * 0.062,
            0.4,
            0.3,
          );
    },
    { long: 0.5 },
  ),
  water: small(-22, 2.4, (track, chance) => {
    track.add(
      filter(filter(noise(2.2, chance), "band", 1500, 0.6), "low", 4200).map((x, n) => x * swell(n / 48000, 0.05, 1.7, 0.4, 1)),
      0,
      0.4,
    );
    for (let n = 0; n < 34; n += 1) {
      const hz = chance.span(420, 1500);
      track.add(
        glide(0.06, (u) => hz * (1 + 0.7 * u), hump()),
        chance() * 2,
        0.3,
        chance.span(-0.8, 0.8),
      );
    }
  }),
  // The plug is out: it gulps, slower and deeper, and slurps the last of it.
  gurgle: small(-20, 1.9, (track, chance) => {
    let at = 0;
    for (let n = 0; at < 1.15; n += 1) {
      const hz = chance.span(150, 330) * (1 - at * 0.3);
      track.add(
        glide(0.13, (u) => hz * (0.7 + 1.1 * u * u), hump(0.8)),
        at,
        chance.span(0.5, 0.9),
        chance.span(-0.4, 0.4),
      );
      at += 0.045 + at * 0.06 + chance() * 0.03;
    }
    const slurp = make(0.75, (t) => (chance() * 2 - 1) * (0.5 + 0.5 * Math.sin(TAU * (24 + 22 * t) * t)) * swell(t, 0.2, 0.3, 0.2, 1));
    track.add(
      filter(slurp, "band", (t) => 480 + 1500 * t, 2.4),
      0.95,
      1.5,
    );
  }),
  drum: small(-21, 1.1, (track) => {
    track.add(roll(0.6, { pace: 28, from: 0.3 }), 0, 0.8);
    drums(track, [
      [0.62, "boom", 0.8],
      [0.62, "crash", 0.4],
    ]);
  }),
  // The signature in the year 1925: a banjo, a tuba, and everybody claps on two.
  charleston: small(-18, 2.7, (track) => {
    const beat = 0.302;
    const tune = [
      ["D5", 0],
      ["D5", 0.75],
      ["A5", 1.5],
      ["G5", 2.25],
      ["D6", 3],
      ["A5", 4],
      ["B5", 4.5],
      ["A5", 5],
      ["G5", 5.75],
      ["D5", 6.5],
    ];
    tune.forEach(([name, at], n) => {
      const hz = note(name);
      track.add(pluck(hz), at * beat, 0.42, 0.3);
      track.add(pluck(hz * 0.7492), at * beat + 0.006, 0.26, 0.4);
      track.add(brass(hz / 2, beat * 0.5, { count: 1, attack: 0.012, bright: 1.3, seed: n + 30 }), at * beat, 0.16, -0.4);
    });
    for (let n = 0; n < 8; n += 1) {
      if (n % 2) {
        claps(track, { at: n * beat - 0.02, seconds: 0.06, rate: 900, rise: 0.001, gain: 0.8, seed: n });
        track.add(snare({ long: 0.1 }), n * beat, 0.3);
      } else track.add(brass(n % 4 === 2 ? "A2" : "D2", beat * 0.5, { count: 1, attack: 0.02, bright: 0.45 }), n * beat, 0.5);
    }
  }),
};
