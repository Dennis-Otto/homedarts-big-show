/*
 * The game and the great moments. The five notes run through all of them: whole in the great ones, two of them in the small
 * ones, upside down where something goes wrong. `level` is how loud a sound is (LUFS of its loudest 400 ms): small ones stay
 * well below the great ones, and all of them leave room for the caller.
 */
import { bell, boom, brass, choir, climb, crash, draw, glide, MOTIF, reed, roll, snare, strings, timpani, tom, whoosh } from "./music.mjs";
import { cheer, claps, murmur, roar, sigh, whistle } from "./crowd.mjs";
import { clamp, dice, fade, filter, make, noise, note, RATE, reverb, swell, TAU, Track, warm } from "./dsp.mjs";

export const drums = (track, list) => {
  for (const [at, what, loud = 1, pan = 0] of list) {
    const made =
      {
        boom: () => boom(1.8),
        kick: () => boom(0.42, { from: 125, to: 48 }),
        tom: () => tom(92, { long: 0.6 }),
        high: () => tom(150, { long: 0.45 }),
        snare: () => snare(),
        crash: () => crash(3),
      }[what] ?? (() => timpani(what));
    track.add(made(), at, loud, pan);
  }
};
// The people, with a hand on their volume: loud at the hit, below the music while it plays, and then all of them. Without a tune in
// `from`, nothing holds them back.
function people(track, build, from, until, { under = 0.42, after = 1.25 } = {}) {
  const crowd = new Track(track.seconds);
  build(crowd);
  const ride = (t) => (t < from ? 1 : t < until ? under + (1 - under) * Math.exp(-(t - from) * 9) : after + (under - after) * Math.exp(-(t - until) * 3.5));
  track.add(crowd.each((x, t) => x * ride(t)));
}

// A chord, its notes from left to right.
const chord = (track, names, at, seconds, play, gain) =>
  names.forEach((name, n) => track.add(play(name, seconds, { seed: n + 1 }), at, gain, (n / (names.length - 1) - 0.5) * 1.4));
const UNDER = [["D3"], ["D3"], ["D3", "F#4"], ["C3", "E4"], ["D3", "F#4", "A4"]];

// The signature on brass, with its harmonies: open fifths, then the bright chord at the end.
function signature(track, at, beat, { gain = 1, last = null, players = 3, high = false } = {}) {
  const up = high ? 2 : 1;
  MOTIF.forEach(([name, from, beats], n) => {
    const long = (n === 4 ? (last ?? beats * beat) : beats * beat) * (beats < 1 ? 0.8 : 0.95);
    const t = at + from * beat;
    const how = { count: players, attack: 0.022, bright: n === 4 ? 1.25 : 1.05 };
    track.add(brass(note(name) * up, long, { ...how, seed: n + 3 }), t, 0.34 * gain, -0.25);
    track.add(brass((note(name) * up) / 2, long, { ...how, seed: n + 9 }), t, 0.3 * gain, 0.3);
    UNDER[n].forEach((one, k) => track.add(brass(one, long, { ...how, bright: 0.8, seed: n + k + 20 }), t, 0.2 * gain, k - 0.5));
  });
}
const held = (more) => (name, seconds, seed) => brass(name, seconds, { ...seed, ...more });
const bowed = (more) => (name, seconds, seed) => strings(name, seconds, { ...seed, ...more });

// A dart in sisal: the point ticks, the board answers, the flight hums.
function thud(seed) {
  const track = new Track(0.42);
  const chance = dice(seed);
  const [low, body] = [chance.span(128, 158), chance.span(560, 720)];
  const burst = (seconds, fall) => make(seconds, (t) => (chance() * 2 - 1) * Math.exp(-t * fall));
  track.add(
    make(0.3, (t) => Math.sin(TAU * low * t * (1 + 0.5 * Math.exp(-t * 55))) * Math.exp(-t * 26) * Math.min(1, t * 4000)),
    0,
    0.95,
  );
  track.add(filter(burst(0.12, 62), "band", body, 1.6), 0, 1.7);
  track.add(filter(burst(0.03, 330), "high", 3400), 0, 0.5);
  track.add(
    make(0.26, (t) => Math.sin(TAU * 61 * t) * Math.sin(TAU * 480 * t) * Math.exp(-t * 17)),
    0.004,
    0.05,
  );
  return reverb(track, { wet: 0.16, long: 0.7, dark: 4200 });
}

// The 180, three ways: straight on, over drums that run, and with a choir and the signature once more on top.
// The great ones have a second version without a `tune`, of the hit and the people alone: the tune of the band is enough, see src/band.js.
const max = (kind, tune) => () => {
  const track = new Track(7.6);
  const beat = [0.3, 0.27, 0.33][kind];
  // Everything at once: that is the picture in which the number lands.
  drums(track, [[0, "boom", 1.05], ...(tune ? [[0, "D2", 0.7]] : []), [0, "crash", 1, -0.3], [0.004, "tom", 0.7, 0.4], [0, "snare", 0.8]]);
  track.add(
    make(1.4, (t) => Math.sin(TAU * 41 * t) * Math.exp(-t * 2.4) * Math.min(1, t * 200)),
    0,
    0.4,
  );
  const end = beat * 4;
  if (tune) {
    if (kind === 1)
      for (let n = 0; n < 22; n += 1)
        drums(track, [[beat + n * beat * 0.5, n % 4 === 2 ? "snare" : n % 2 ? "high" : "tom", n % 4 === 2 ? 0.75 : 0.55, n % 2 ? 0.4 : -0.4]]);
    else
      for (let n = 0; n < 12; n += 1)
        drums(track, [
          [beat + n * beat, n % 2 ? "snare" : "kick", n % 2 ? 0.6 : 0.36],
          [beat * (n + 1.5), "high", 0.34, n % 2 ? 0.5 : -0.5],
        ]);
    signature(track, beat, beat, { players: 4, last: 2.6 });
    drums(track, [
      [end, "boom", 0.9],
      [end, "crash", 0.6, 0.35],
      [end, "D2", 0.7],
    ]);
    chord(track, ["D3", "A3", "D4", "F#4", "A4"], end, 2.5, bowed({ attack: 0.03, fall: 1.1 }), 0.13);
    if (kind !== 0) chord(track, ["D4", "F#4", "A4", "D5"], end, 2.4, choir, 0.11);
    if (kind === 2) signature(track, end + beat * 3.4, beat * 0.92, { players: 3, high: true, gain: 0.55, last: 1.3 });
  }
  people(
    track,
    (crowd) => {
      roar(crowd, { at: 0.02, seconds: 7.2, rise: 0.12, hold: 2.6, gain: 0.62, seed: 40 + kind, bright: 1.15 });
      cheer(crowd, { seconds: 5.6, count: 230, seed: 50 + kind, late: 0.5, waves: 2, gain: 0.72 });
      claps(crowd, { at: 0.5, seconds: 6.8, rate: 520, rise: 0.9, seed: 60 + kind, gain: 0.5 });
      whistle(crowd, { at: 1.35 + kind * 0.2, seed: 70 + kind, gain: 0.9, pan: 0.6 });
      whistle(crowd, { at: 2.5, seed: 74 + kind, gain: 0.7, pan: -0.5 });
    },
    tune ? 0.3 : Infinity,
    end + 0.7,
  );
  reverb(track, { wet: 0.3, long: 2.3 });
  return fade(warm(track, 1.25), 5.6);
};

// The hymn of the winner: D, B flat, C, D, with the signature on top once more, an octave higher.
const HYMN = [
  ["D3", "A3", "D4", "F#4"],
  ["Bb2", "F3", "D4", "Bb4"],
  ["C3", "G3", "E4", "C5"],
  ["D3", "A3", "F#4", "D5"],
];
const win = (tune) => () => {
  const track = new Track(15);
  const beat = 0.36;
  drums(track, [[0, "boom", 1.2], ...(tune ? [[0, "D2", 0.8]] : []), [0, "crash", 0.75, -0.3]]);
  const hymn = 0.2 + beat * 6;
  if (tune) {
    signature(track, 0.2, beat, { players: 4, last: beat * 2.6 });
    HYMN.forEach((names, n) => {
      const last = n === 3;
      const [at, long] = [hymn + n * beat * 4, last ? 4.2 : beat * 4];
      chord(track, names, at, long * 0.97, held({ attack: 0.05, bright: 0.85, fall: last ? 1 : 0.15 }), 0.2);
      chord(track, names, at, long, bowed({ attack: 0.05, fall: last ? 1.6 : 0.3 }), 0.13);
      chord(track, names.slice(1), at, long, choir, 0.13);
      drums(track, [
        [at, "boom", 0.85],
        [at, ["D2", "Bb2", "C3", "D2"][n], 0.8],
        [at, "crash", last ? 0.7 : 0.35, n % 2 ? 0.4 : -0.4],
      ]);
      for (let k = 0; k < 8; k += 1) drums(track, [[at + k * beat * 0.5, k % 4 === 2 ? "snare" : "high", k % 4 === 2 ? 0.5 : 0.24, k % 2 ? 0.5 : -0.5]]);
    });
    signature(track, hymn + beat * 8, beat * 0.98, { high: true, gain: 0.7, last: 2.8 });
  }
  people(
    track,
    (crowd) => {
      roar(crowd, { seconds: 14.5, rise: 0.15, hold: 6.5, gain: 0.55, seed: 45, bright: 1.1 });
      cheer(crowd, { seconds: 6.4, count: 240, seed: 55, late: 0.5, waves: 3, gain: 0.66 });
      cheer(crowd, { at: 4.6, seconds: 5, count: 130, seed: 56, late: 1.2, waves: 2, gain: 0.5 });
      claps(crowd, { at: 0.8, seconds: 13.6, rate: 480, rise: 1.4, seed: 65, gain: 0.48 });
      for (const [n, at] of [1.3, 2.9, 4.4, 6.6, 8.7].entries()) whistle(crowd, { at, seed: 80 + n, gain: 0.8, pan: n % 2 ? 0.6 : -0.6 });
    },
    tune ? 0.35 : Infinity,
    hymn + beat * 13,
  );
  reverb(track, { wet: 0.3, long: 2.5 });
  return fade(warm(track, 1.25), 11);
};

const leg = (tune) => () => {
  const track = new Track(4.6);
  drums(track, [
    [0, "boom", 1],
    [0, "crash", 0.5, 0.3],
  ]);
  if (tune) {
    drums(track, [
      [0, "D2", 0.7],
      [0.2, "snare", 0.5],
      [0.4, "snare", 0.4],
      [0.6, "boom", 0.8],
      [0.6, "D2", 0.6],
    ]);
    signature(track, 0, 0.2, { last: 1.5 });
    chord(track, ["D3", "A3", "D4", "F#4"], 0.6, 1.5, bowed({ attack: 0.03, fall: 0.8 }), 0.13);
  }
  people(
    track,
    (crowd) => {
      roar(crowd, { seconds: 4.4, rise: 0.12, hold: 1.2, gain: 0.5, seed: 47 });
      cheer(crowd, { seconds: 3, count: 150, seed: 57, gain: 0.62 });
      claps(crowd, { at: 0.3, seconds: 4.2, rate: 380, rise: 0.5, gain: 0.45, seed: 67 });
      whistle(crowd, { at: 1.1, seed: 90, gain: 0.7 });
    },
    tune ? 0.2 : Infinity,
    1.3,
  );
  reverb(track, { wet: 0.28, long: 2 });
  return fade(warm(track, 1.2), 2.8);
};

// The players walk on: two beats of drums in the dark, then the signature lands on the entry of the second player and once more on the
// light that goes up. moments/walkon.js counts in the same beats, and people clap along.
function walk() {
  const b = 60 / 112;
  const track = new Track(7.4);
  for (const [n, at] of [0, 0.5, 1, 1.25, 1.5, 1.75].entries()) drums(track, [[at * b, n % 2 ? "high" : "tom", 0.5 + n * 0.1, n % 2 ? 0.45 : -0.45]]);
  track.add(draw(2 * b, { seed: 7 }), 0, 0.6);
  for (const [at, loud] of [
    [2, 1],
    [5, 0.85],
    [8, 1],
  ])
    drums(track, [
      [at * b, "boom", loud],
      [at * b, "D2", 0.7 * loud],
      [at * b, "crash", 0.55 * loud, at === 5 ? 0.35 : -0.35],
    ]);
  for (let n = 2; n < 8; n += 1)
    drums(track, [
      [n * b, n % 2 ? "snare" : "kick", n % 2 ? 0.55 : 0.6],
      [(n + 0.5) * b, "high", 0.26, n % 2 ? 0.5 : -0.5],
      [(n + 0.75) * b, "tom", 0.2, n % 2 ? -0.4 : 0.4],
    ]);
  // Below it the brass walks: low, short and proud.
  for (let n = 0; n < 12; n += 1)
    track.add(
      brass(["D2", "D3", "D2", "A2", "D2", "C3"][n % 6], b * 0.36, { count: 3, attack: 0.015, bright: 1, seed: n + 50 }),
      (2 + n / 2) * b,
      n % 2 ? 0.2 : 0.3,
      n % 2 ? 0.25 : -0.2,
    );
  signature(track, 2 * b, b, { players: 4, last: 2.6 * b });
  signature(track, 5 * b, b, { players: 3, high: true, gain: 0.75, last: 2.2 });
  chord(track, ["D3", "A3", "D4", "F#4"], 5 * b, 2.8 * b, bowed({ attack: 0.08, fall: 0.3 }), 0.1);
  chord(track, ["D3", "A3", "D4", "F#4", "A4"], 8 * b, 2.2, bowed({ attack: 0.03, fall: 1.1 }), 0.13);
  chord(track, ["D4", "F#4", "A4"], 8 * b, 2.1, choir, 0.1);
  people(
    track,
    (crowd) => {
      roar(crowd, { seconds: 7, rise: 1, hold: 3.4, gain: 0.5, seed: 49, bright: 1 });
      claps(crowd, { at: 2 * b, seconds: 6 * b, rate: 420, rise: 0.4, seed: 69, gain: 0.7, together: b });
      cheer(crowd, { at: 2 * b, seconds: 3, count: 110, seed: 59, gain: 0.5 });
      cheer(crowd, { at: 5 * b, seconds: 3, count: 110, seed: 60, gain: 0.5 });
      whistle(crowd, { at: 2.6 * b, seed: 91, gain: 0.7, pan: -0.5 });
      whistle(crowd, { at: 6.1 * b, seed: 92, gain: 0.7, pan: 0.5 });
    },
    2.2 * b,
    8.4 * b,
    { under: 0.6, after: 1.1 },
  );
  reverb(track, { wet: 0.3, long: 2.2 });
  return fade(warm(track, 1.2), 5.6);
}

// Until the third dart: everything climbs, the people as well, then silence for a blink.
function rise() {
  const track = new Track(0.98);
  track.add(climb(0.86, { from: note("D3"), to: note("D5") }), 0, 0.5);
  track.add(roll(0.84, { pace: 30 }), 0, 0.5, 0.1);
  track.add(draw(0.86, { seed: 3 }), 0, 0.7);
  sigh(track, { seconds: 0.95, count: 120, vowels: ["o", "a"], from: 0.86, to: 1.32, rise: 0.4, high: 1.2, gain: 0.8, seed: 17 });
  return track.each((x, t) => x * clamp((0.9 - t) / 0.03));
}

// One dart can win: a heart, low strings on one note, and high ones that tremble.
function heart() {
  const track = new Track(4.4, { loop: true });
  const beat = (x) => Math.exp(-x * 11) * Math.min(1, x * 300);
  for (let n = 0; n < 4; n += 1)
    for (const [t, loud] of [
      [0, 1],
      [0.264, 0.66],
    ])
      track.add(
        glide(
          0.34,
          (_, x) => 44 + 34 * Math.exp(-x * 30),
          (_, x) => beat(x),
          { shape: (p) => Math.tanh(Math.sin(p) * 4.5) },
        ),
        n * 1.1 + t,
        loud,
      );
  // The chest, for speakers that have no low tones.
  for (let n = 0; n < 4; n += 1)
    for (const [t, loud] of [
      [0, 1],
      [0.264, 0.66],
    ])
      track.add(tom(155, { long: 0.16, seed: n + 3 }), n * 1.1 + t, loud * 0.42);
  for (const [name, pan] of [
    ["D2", 0],
    ["D3", -0.5],
    ["A2", 0.5],
  ])
    track.add(strings(name, 5, { count: 7, attack: 0.6, fall: 0.6, dark: 1500, tremble: 7.27 }), 0, 0.24, pan);
  track.add(strings("A4", 4.9, { count: 5, attack: 0.5, fall: 0.5, dark: 3000, tremble: 10 }), 0, 0.075, 0.3);
  return reverb(track, { wet: 0.3, long: 2, dark: 3000 });
}

function ohh() {
  const track = new Track(2.4);
  sigh(track, { seconds: 1.7 });
  roar(track, { seconds: 1.6, rise: 0.1, hold: 0.2, gain: 0.16, bright: 0.5 });
  reverb(track, { wet: 0.4, long: 2 });
  return fade(track, 1.6);
}

function impact() {
  const track = new Track(1.9);
  const chance = dice(3);
  track.add(boom(1.6, { from: 130 }), 0, 1);
  track.add(crash(1.4, { dark: 0.6 }), 0, 0.8);
  track.add(timpani("D3", 1.4), 0, 0.5);
  track.add(
    filter(
      make(0.5, (t) => (chance() * 2 - 1) * Math.exp(-t * 14)),
      "low",
      420,
    ),
    0,
    1.2,
  );
  reverb(track, { wet: 0.32, long: 1.9, dark: 3000 });
  return fade(track, 1.2);
}

// Gas that burns: a deep roar that flutters, under the open chord.
const fire = (tune) => () => {
  const track = new Track(3);
  const chance = dice(12);
  drums(track, [[0, "boom", 0.9], ...(tune ? [[0, "D2", 0.6]] : [])]);
  for (const [name, gain, pan] of tune
    ? [
        ["D5", 0.34, 0.2],
        ["A4", 0.3, -0.3],
        ["D4", 0.3, 0],
      ]
    : [])
    track.add(brass(name, 0.7, { attack: 0.02, bright: 1.1 }), 0, gain, pan);
  for (const side of [-1, 1]) {
    let gust = 0;
    const raw = filter(
      filter(noise(1.8, dice(20 + side)), "low", (t) => 900 + 1500 * Math.exp(-t * 4)),
      "high",
      60,
    );
    const burning = raw.map((x, n) => {
      if (n % 480 === 0) gust = 0.6 + chance() * 0.8;
      return x * gust * swell(n / RATE, 0.04, 0.35, 1.3, 1.7);
    });
    track.add(burning, 0.03, 1.1, side * 0.6);
  }
  roar(track, { at: 0.05, seconds: 2.8, rise: 0.12, hold: 0.7, gain: 0.5, seed: 48 });
  cheer(track, { at: 0.03, seconds: 2.2, count: 120, seed: 58, gain: 0.55 });
  claps(track, { at: 0.3, seconds: 2.6, rate: 300, rise: 0.4, gain: 0.4, seed: 68 });
  reverb(track, { wet: 0.28, long: 1.8 });
  return fade(warm(track, 1.2), 1.8);
};

// The signature falls down the stairs, and the power goes off.
function bust() {
  const track = new Track(2.2);
  drums(track, [[0.16, "boom", 0.9]]);
  for (const [n, [name, at]] of [
    ["Ab4", 0],
    ["G4", 0.12],
    ["Eb4", 0.24],
    ["C4", 0.36],
  ].entries())
    track.add(brass(name, n === 3 ? 0.55 : 0.1, { attack: 0.015, seed: n + 4, bright: 0.9 }), at, 0.36, n % 2 ? 0.3 : -0.3);
  track.add(
    glide(
      1.1,
      (u) => 190 * (1 - u * 0.82),
      (u) => (1 - u) ** 1.4 * 0.3,
      { shape: reed },
    ),
    0.1,
  );
  sigh(track, { at: 0.2, seconds: 1.4, count: 90, gain: 0.7, seed: 13 });
  reverb(track, { wet: 0.28, long: 1.6, dark: 4000 });
  return fade(track, 1.4);
}
// Letters of metal fall over.
function topple() {
  const track = new Track(1.5);
  const chance = dice(33);
  for (let n = 0; n < 7; n += 1) {
    track.add(bell(chance.span(190, 420), 0.5, { hard: 1.6, loud: 0.6 }), n * 0.085 + chance() * 0.03, 0.6, chance.span(-0.7, 0.7));
    track.add(boom(0.4, { from: 160, to: 60, loud: 0.6 }), n * 0.085, 0.5);
  }
  reverb(track, { wet: 0.3, long: 1.5 });
  return fade(track, 0.9);
}
const sting = (tune) => () => {
  const track = new Track(2.2);
  drums(track, [[0, "boom", 0.6]]);
  if (tune) {
    drums(track, [[0, "D3", 0.6]]);
    track.add(brass("G4", 0.14, { attack: 0.02 }), 0, 0.4, -0.3);
    for (const [name, gain, pan] of [
      ["D5", 0.46, 0.2],
      ["A4", 0.3, -0.3],
      ["F#4", 0.26, 0.4],
    ])
      track.add(brass(name, 0.8, { attack: 0.02, bright: 1.1 }), 0.16, gain, pan);
  }
  roar(track, { at: 0.1, seconds: 2, gain: 0.35, rise: 0.15, hold: 0.4 });
  claps(track, { at: 0.2, seconds: 1.8, rate: 220, rise: 0.2, gain: 0.35 });
  reverb(track, { wet: 0.28, long: 1.8, dark: 6000 });
  return fade(track, 1.5);
};
function wall() {
  const track = new Track(0.5);
  const chance = dice(4);
  track.add(
    make(0.2, (t) => Math.sin(TAU * 210 * t) * Math.exp(-t * 42)),
    0,
    0.7,
  );
  track.add(
    filter(
      make(0.1, (t) => (chance() * 2 - 1) * Math.exp(-t * 80)),
      "band",
      1500,
      1.2,
    ),
    0,
    1.5,
  );
  track.add(bell(2300, 0.3, { loud: 0.25 }), 0.05);
  return fade(reverb(track, { wet: 0.2, long: 0.9 }), 0.35);
}
const ping = (low, high) => () => {
  const track = new Track(1);
  track.add(bell(note(low), 0.7), 0, 0.5, -0.2);
  track.add(bell(note(high), 0.9), 0.09, 0.6, 0.2);
  return fade(reverb(track, { wet: 0.25, long: 1.2 }), 0.7);
};
function air() {
  const track = new Track(0.75);
  track.add(whoosh(0.6, { peak: 0.62 }), 0, 1, -0.6);
  track.add(whoosh(0.6, { peak: 0.66, seed: 14 }), 0.02, 1, 0.6);
  return reverb(track, { wet: 0.2, long: 1 });
}

export const GREAT = {
  dart1: { level: -20, make: () => thud(3) },
  dart2: { level: -20, make: () => thud(5) },
  dart3: { level: -20, make: () => thud(9) },
  wall: { level: -20, make: wall },
  ping: { level: -24, make: ping("A5", "D6") },
  chime: { level: -24, make: ping("G5", "C6") }, // the same where the band plays: in each of its three keys
  sting: { level: -20, make: sting(true) },
  crowd: { level: -31.5, loop: true, make: () => murmur(12) },
  heart: { level: -23, loop: true, make: heart },
  ohh: { level: -20, make: ohh },
  rise: { level: -18, make: rise },
  walk: { level: -15.5, make: walk },
  max: { level: -12.5, make: max(0, true) },
  max2: { level: -12.5, make: max(1, true) },
  max3: { level: -12.5, make: max(2, true) },
  win: { level: -12.5, make: win(true) },
  leg: { level: -15, make: leg(true) },
  fire: { level: -15, make: fire(true) },
  // Over the band, which has to be heard through them.
  "cheer-max": { level: -17, make: max(0) },
  "cheer-max2": { level: -17, make: max(1) },
  "cheer-max3": { level: -17, make: max(2) },
  "cheer-win": { level: -18, make: win() },
  "cheer-leg": { level: -19, make: leg() },
  "cheer-fire": { level: -19.5, make: fire() },
  "cheer-sting": { level: -23, make: sting() },
  boom: { level: -15, make: impact },
  whoosh: { level: -22, make: air },
  bust1: { level: -18, make: bust },
  bust2: { level: -19, make: topple },
};
