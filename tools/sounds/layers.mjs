/*
 * The music of the game, in three layers that lie on each other: bass, drums, and the tune with the five notes of the show.
 * All of them are four bars long to the sample, so whichever of them plays, they are together. Quiet on purpose: it is there to
 * be felt, below the people who talk.
 */
import { brass, choir, pluck, strings, tom } from "./music.mjs";
import { dice, filter, make, note, RATE, reverb, swell, TAU, Track } from "./dsp.mjs";

export const BEAT = 60 / 112;
const LONG = BEAT * 16;
const ROOTS = ["D2", "D2", "Bb1", "C2"];

function bass() {
  const track = new Track(LONG, { loop: true });
  // Eighths, the octave jumps in between.
  const steps = [0, 0, 12, 0, 0, 12, 7, 12];
  ROOTS.forEach((root, bar) =>
    steps.forEach((step, n) => {
      const hz = note(root) * 2 ** (step / 12);
      const long = BEAT * 0.42;
      let phase = 0;
      const saw = make(long + 0.08, (t) => {
        phase = (phase + hz / RATE) % 1;
        return (2 * phase - 1 + 0.6 * Math.sin(TAU * hz * t)) * swell(t, 0.006, long * 0.55, long * 0.45 + 0.05, 1.4);
      });
      track.add(
        filter(
          filter(saw, "low", (t) => 240 + 1500 * Math.exp(-t * 16), 1.6),
          "low",
          2600,
        ),
        (bar * 4 + n / 2) * BEAT,
        n % 4 === 0 ? 0.9 : 0.66,
        n % 2 ? 0.12 : -0.12,
      );
    }),
  );
  return reverb(track, { wet: 0.12, long: 1.1, dark: 2500 });
}

function beat() {
  const track = new Track(LONG, { loop: true });
  const chance = dice(61);
  const hat = (long) =>
    filter(
      make(long, (t) => (chance() * 2 - 1) * Math.exp(-t * (4.5 / long))),
      "high",
      6200,
    );
  const snap = () =>
    filter(
      make(0.14, (t) => (chance() * 2 - 1) * (Math.exp(-t * 60) + 0.6 * Math.exp(-Math.max(0, t - 0.012) * 45) * (t > 0.012 ? 1 : 0))),
      "band",
      1700,
      1.1,
    );
  for (let bar = 0; bar < 4; bar += 1) {
    const at = (b) => (bar * 4 + b) * BEAT;
    for (const [b, loud] of [
      [0, 1],
      [1.75, 0.55],
      [2.5, 0.85],
    ])
      track.add(tom(62, { long: 0.34, seed: bar + 2 }), at(b), loud * 1.1);
    for (const b of [1, 3]) track.add(snap(), at(b), 1.3, 0.15);
    for (let n = 0; n < 16; n += 1) track.add(hat(n % 4 === 2 ? 0.11 : 0.045), at(n / 4), n % 4 === 2 ? 0.34 : n % 2 ? 0.14 : 0.2, n % 2 ? 0.35 : -0.35);
  }
  for (const [n, hz] of [210, 170, 140, 112].entries()) track.add(tom(hz, { long: 0.3, seed: n + 7 }), (15 + n / 4) * BEAT, 0.5 + n * 0.1, n * 0.3 - 0.45);
  return reverb(track, { wet: 0.16, long: 1.2, dark: 5000 });
}

const TUNE = [
  [
    ["D4", 0],
    ["D4", 0.5],
    ["A4", 1, 1.4],
    ["G4", 2.5],
    ["D5", 3, 1],
  ],
  [
    ["C5", 0.5, 0.4],
    ["A4", 1.5, 0.4],
    ["F4", 2.5, 0.4],
    ["G4", 3, 0.8],
  ],
  [
    ["D4", 0],
    ["D4", 0.5],
    ["A4", 1, 1.4],
    ["G4", 2.5],
    ["F5", 3, 1],
  ],
  [
    ["E5", 0.5, 0.4],
    ["C5", 1.5, 0.4],
    ["G4", 2.5, 0.4],
    ["A4", 3, 0.8],
  ],
];
const CHORDS = [
  ["D3", "A3", "F4"],
  ["D3", "A3", "F4"],
  ["Bb2", "F3", "D4"],
  ["C3", "G3", "E4"],
];
function tune() {
  const track = new Track(LONG, { loop: true });
  TUNE.forEach((bar, n) => {
    for (const [name, b, beats = 0.42] of bar) {
      const at = (n * 4 + b) * BEAT;
      // A muted trumpet, and a harp an octave above it.
      if (n % 2 === 0) track.add(filter(brass(name, beats * BEAT, { count: 2, attack: 0.02, bright: 0.7, seed: n + 41 }), "band", 1300, 0.5), at, 0.8, -0.3);
      track.add(pluck(note(name) * 2, 0.5), at, n % 2 ? 0.3 : 0.14, 0.4);
      track.add(pluck(note(name), 0.6), at + 0.012, n % 2 ? 0.34 : 0.12, 0.2);
    }
    CHORDS[n].forEach((name, k) =>
      track.add(strings(name, BEAT * 3.7, { count: 5, attack: 0.25, fall: 0.5, dark: 2100, tremble: 112 / 15, seed: k + n * 3 }), n * 4 * BEAT, 0.13, k - 1),
    );
    track.add(choir(CHORDS[n][2], BEAT * 3.6, { count: 5, attack: 0.5, fall: 0.6, seed: n + 5 }), n * 4 * BEAT, 0.07);
  });
  return reverb(track, { wet: 0.3, long: 2, dark: 4500 });
}

export const LAYERS = {
  layer1: { level: -27, loop: true, make: bass },
  layer2: { level: -27.5, loop: true, make: beat },
  layer3: { level: -26, loop: true, make: tune },
};
