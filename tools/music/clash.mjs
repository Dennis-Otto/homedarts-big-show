/*
 * node tools/music/clash.mjs: which tones rub against each other, half a tone or a ninth of a minor key apart, for longer than a
 * short moment: within each part, and between each melody and the first bars of every part that it may lie over.
 */
import { midi, notes, Song } from "./engine.mjs";
import { Band } from "./band.mjs";
import { PARTS } from "./house.mjs";

const NAMES = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
const called = (note) => `${NAMES[note % 12]}${Math.floor(note / 12) - 1}`;
let heard = [];
const hear = (who, at, hold, all) => heard.push(...all.map((note) => ({ who, at, to: at + hold, note })));
const chords = ["piano", "rhodes", "organ", "stab"];
for (const name of chords)
  Band.prototype[name] = function (bar, chord, text, { root, top, shift = 0 } = {}) {
    const all = [...(Array.isArray(chord) ? chord : notes(chord)), root, top].filter(Boolean).map((one) => midi(one) + shift);
    this.song.stabs(bar, 16, text, (n) => hear(name, n.at, Math.min(n.hold, 0.9), all));
  };
Band.prototype.pad = function (bar, chord, long, { shift = 0 } = {}) {
  hear(
    "pad",
    this.song.at(bar, 0),
    long * this.beat * 4,
    notes(chord).map((one) => midi(one) + shift),
  );
};
for (const [name, most] of Object.entries({
  bass: 0.4,
  donk: 0.34,
  sub: 9,
  pluck: 0.42,
  whistle: 9,
  horns: 1.2,
  strings: 9,
  vibes: 1.4,
  keys: 0.8,
  pipes: 0.6,
  sing: 1.6,
}))
  Band.prototype[name] = function (bar, text, more, last) {
    const { shift = 0 } = (name === "sing" ? last : more) ?? {};
    this.song.line(
      bar,
      16,
      text,
      (n) =>
        hear(
          name,
          n.at,
          Math.min(n.hold, most),
          n.all.map((note) => note),
        ),
      { shift },
    );
  };
for (const name of [
  "kick",
  "clap",
  "snare",
  "snap",
  "hat",
  "open",
  "ride",
  "shaker",
  "tambourine",
  "rim",
  "wood",
  "conga",
  "put",
  "crash",
  "rise",
  "fall",
  "hit",
  "desk",
])
  Band.prototype[name] = () => {};
const quiet = Song.prototype.strokes;
Song.prototype.strokes = function (...all) {
  quiet.call(this, ...all);
  return () => {};
};

const played = {};
for (const [name, part] of Object.entries(PARTS)) {
  heard = [];
  part.make(1);
  played[name] = heard;
}
const bar = 240 / 122;
function clashes(one, two, end = Infinity) {
  const found = new Map();
  for (const a of one)
    for (const b of two) {
      const apart = a.note - b.note;
      const together = Math.min(a.to, b.to, end) - Math.max(a.at, b.at);
      if (![1, 13, 25].includes(apart) || together < 0.13) continue;
      const key = `bar ${Math.floor(Math.max(a.at, b.at) / bar) + 1}: ${a.who} ${called(a.note)} over ${b.who} ${called(b.note)}`;
      found.set(key, Math.max(found.get(key) ?? 0, together));
    }
  return [...found].map(([text, long]) => `${text} ${long.toFixed(2)} s`);
}
for (const [name, all] of Object.entries(played)) {
  for (const text of clashes(all, all)) console.log(name, text);
  if (!name.includes("hook")) continue;
  const piece = name.split("-")[0];
  for (const other of Object.keys(played).filter((one) => new RegExp(`^${piece}-(calm|grow|full)`).test(one)))
    for (const text of [...clashes(all, played[other], 4 * bar), ...clashes(played[other], all, 4 * bar)]) console.log(`${name} with ${other}`, text);
}
