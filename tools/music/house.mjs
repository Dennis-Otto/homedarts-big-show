/*
 * The music under the game: House, 122 beats a minute, in three pieces, one for each leg. The first is in F minor with the piano of
 * the clubs, the second in A minor with an organ and horns, the third in G minor with strings and a whistle. Each has parts of eight
 * bars, from a small beat to everybody, and melodies of four bars that go over any of them: so in the first four bars of a piece, the
 * chords are always the same. HomeDarts puts it together, bar by bar, as the leg goes.
 */
import { midi, tone } from "./engine.mjs";
import { piano, snare, tom, vibes } from "./players.mjs";
import { Band, BPM } from "./band.mjs";

const times = (count, text) => Array(count).fill(text).join(" ");

// How loud each track is beside the others, in LUFS where it plays: as everybody plays, and what is another for a part.
const LEVELS = {
  kick: -21.5,
  bass: -21.5,
  clap: -24.5,
  hats: -33,
  shaker: -36,
  wood: -33,
  conga: -30,
  cymbals: -31,
  piano: -22.5,
  rhodes: -25,
  organ: -23.5,
  stab: -24,
  horns: -24,
  strings: -25.5,
  vibes: -24,
  pad: -27,
  hook: -23.5,
  voice: -24.5,
  way: -28,
};
const SMALL = {
  kick: -25,
  bass: -24,
  clap: -31,
  hats: -35,
  shaker: -34.5,
  wood: -31,
  conga: -30,
  pad: -25,
  rhodes: -24,
  organ: -26,
  stab: -26,
  voice: -27.5,
  vibes: -26,
  strings: -28,
};
const MORE = { piano: -24, pad: -26.5, conga: -29.5, voice: -26, organ: -24.5, stab: -25 };

/* One part: so many bars, how loud its file is, and who plays what. `alone` is a melody without its band. */
const part = (bars, target, levels, play, { alone = false, tail, ceiling } = {}) => ({
  bars,
  make: (seed) => {
    const band = new Band(bars, { seed, tail });
    play(band);
    band.desk(alone ? Array.from({ length: bars * 4 }, (_, n) => band.song.at(0, n)) : undefined);
    const score = Object.fromEntries([...band.song.buses.keys()].map((name) => [name, { ...LEVELS, ...levels }[name]]));
    return {
      song: band.song,
      score,
      target,
      ceiling,
      tilt: [
        ["bell", 58, 0.8, -2],
        ["highshelf", 9500, 0.7, -1],
      ],
    };
  },
});
const calm = (play) => part(8, -19, SMALL, play);
const grow = (play) => part(8, -18, MORE, play);
const full = (play) => part(8, -17, {}, play);
const melody = (play) => part(4, -21.5, {}, play, { alone: true, tail: 1 });
// Somebody plays bar after bar: `list` has what each of them needs.
const each = (list, play) => list.forEach((one, bar) => play(bar, ...one));

/* ---- What all pieces share: the way into a 180, the dark end, the end of a leg, and the winner ---- */
const FILLS = [
  part(
    1,
    -19,
    { clap: -21, way: -22 },
    (b) => {
      b.kick(0, "x...x...x.......");
      b.snare(0, ",,oo,,ooooxxxxxx");
      b.clap(0, "....x.......x.xx", 0.8);
      b.rise(0, 4, 0.8, { from: 500 });
    },
    { tail: 0.9 },
  ),
  part(
    1,
    -19,
    { clap: -22, conga: -21, way: -22 },
    (b) => {
      b.kick(0, "x..x..x...x.....");
      b.clap(0, "x...x...x.x.xxxx");
      const toms = [
        ["Bb2", 1.5],
        ["Bb2", 1.75],
        ["F2", 2.25],
        ["F2", 2.5],
        ["C2", 3],
        ["C2", 3.25],
        ["C2", 3.5],
      ];
      for (const [name, beat] of toms) b.put("conga", tom(616 * 2 ** ((midi(name) - 69) / 12)), 0, beat, 1, (beat - 2.4) * 0.35);
      b.rise(0, 4, 0.8, { from: 700, seed: 31 });
    },
    { tail: 0.9 },
  ),
];
// It goes round as long as nobody dares, so it never gets anywhere: a clock, a pulse, and a chord that doesn't fit.
const dark = (shift, clock) =>
  part(4, -20, { kick: -23, bass: -22, pad: -23.5, wood: -29, hats: -34, clap: -27, way: -28 }, (b) => {
    b.kick(0, times(2, "x......x........ x.......x......."));
    b.clap(0, times(2, "........x....... ........x......o"));
    if (clock === "rim") b.rim(0, times(2, "x...o...x...o... x...o...x...o.oo"));
    else b.wood(0, times(2, "x..x..x...x..x.. x..x..x...x.x.x."));
    b.hat(0, ",.,.,.,.,.,.,.,. ,.,.,.,.,.,.,.,. o,o,o,o,o,o,o,o, o,o,o,o,oooooooo", 0.8);
    b.bass(
      0,
      `F1! - . F1, . F1, . F1 . F1, . F1, F1 . Gb1! - | F1! - . F1, . F1, . F1 . F1, . F1, Ab1 . Gb1 -
      F1! - . F1, . F1, . F1 . F1, . F1, F1 . Gb1! - | F1! - . F1, . F1, . F1 . Bb1, . Ab1, C2! . Gb1! .`,
      { open: 0.9, shift },
    );
    b.pad(0, "F3 Ab3 C4 Gb4", 1, { from: 420, to: 700, g: 1.1, shift });
    b.pad(1, "F3 Ab3 B3 Gb4", 1, { from: 700, to: 900, g: 1.1, shift });
    b.pad(2, "F3 Ab3 C4 Gb4", 1, { from: 900, to: 1300, g: 1.1, shift });
    b.pad(3, "E3 Bb3 Db4 Gb4", 0.9, { from: 1300, to: 2200, g: 1.1, shift });
    b.fall(0, 0.5);
  });
// Two bars that end on the major chord: somebody has won a leg. `lead` plays the tune.
const LEADS = {
  hook: (b, bar, line, shift) => b.pluck(bar, line, { shift }),
  horns: (b, bar, line, shift) => b.horns(bar, line, { shift: shift - 12 }),
  strings: (b, bar, line, shift) => b.strings(bar, line, { shift }),
};
const end = (shift, lead) =>
  part(
    2,
    -17.5,
    { [lead]: -21 },
    (b) => {
      b.kick(0, "x..x..x...x.x... x...............");
      b.clap(0, "x..x..x...x.xxxx x...............");
      b.tambourine(0, "x.xxx.xxx.xxxxxx x...............");
      b.bass(0, "Db2! - . Db2! - . Eb2! - - . E2! - F2! . G2 . | Ab1! - - - - - - - - - . . . . . .", { shift });
      b.piano(0, "Ab3 C4 Eb4 F4", "x-.x-...........", { root: "Db2", top: "C5", shift });
      b.piano(0, "G3 Bb3 Eb4 F4", "......x--.......", { root: "Eb2", top: "Bb4", shift });
      b.piano(0, "Bb3 Db4 E4 G4", "..........x-....", { root: "E2", top: "C5", shift });
      b.piano(0, "Ab3 C4 Eb4 F4", "............x-..", { root: "F2", top: "Eb5", shift });
      b.piano(1, "Eb3 Ab3 Bb3 C4", "x---------......", { root: "Ab1", top: "C5", g: 1.1, shift });
      LEADS[lead](b, 0, "F5! - . F5! - . Eb5! - - . G5! - F5! . Eb5 . | Eb5+Ab5! - - - - - - - - - . . . . . .", shift);
      b.pad(1, "Eb3 Ab3 C4 Eb4", 0.62, { from: 3000, to: 900, shift });
      b.crash(1, 0.9);
      b.hit(1, 0.7);
    },
    { tail: 1 },
  );
// The winner. Its first five tones are those with which Big Show has always said who has won.
const win = (shift, lead) =>
  part(
    5,
    -16.5,
    { [lead]: -21.5 },
    (b) => {
      b.kick(0, "x...x...x...x... x...x...x...x..o x...x...x...x... x...x...x...x... x...............");
      b.clap(0, "....x.......x..o ....x.......x... ....x.......x..o ....x.......o.xx x...............");
      b.open(0, times(4, "..x...x...x...x."));
      b.hat(0, "o,.,o,.,o,.o,.,o ,o.,o,.,o,.,o,.o o,.,o,.,o,.o,.,o ,o.,o,.,o,.,oo.o", 0.9);
      b.shaker(0, times(4, "o,x,o,x,o,x,o,x,"));
      b.tambourine(0, times(4, "....x.......x..."), 1.2);
      b.crash(0);
      b.crash(4, 0.8);
      b.hit(0);
      b.bass(
        0,
        `Db2! . . Db2 . . Db3 . . Db2 . Ab1, C2 . Db2 D2, | . . Eb2! . . Eb2, . Eb2 . . Bb1 . Eb2 . E2 Eb2,
      C2! . . C2 . . C3 . . F1 . . F2 . F1 A1, | Bb1! . . Bb1 . . Bb2 . . Eb1 . . Eb2 . G1 G1, | Ab1! - - - - - - - - - - - . . . .`,
        { open: 1.6, shift },
      );
      const chords = [
        [0, "Ab3 C4 Eb4 F4", "x--x-.x-..x-.x--", "Db2", "Eb5"],
        [1, "Ab3 Bb3 Db4 F4", "x--x-.x-", "Eb2", "F5"],
        [1, "G3 Bb3 Eb4 F4", "........ ..x-.x-o", "Eb2", "Bb5"],
        [2, "Bb3 D4 Eb4 G4", "x--x-.x-", "C2", "G5"],
        [2, "Ab3 C4 Eb4 G4", "........ ..x-.x--", "F2", "C5"],
        [3, "Ab3 C4 Db4 F4", "x--x-.x-", "Bb2", "F5"],
        [3, "G3 Db4 F4 C5", "........ ..x-.x-x", "Eb2", "Db5"],
        [4, "Ab3 C4 Eb4 G4 Bb4", "x-----------....", "Ab2", "C6"],
      ];
      for (const [bar, chord, text, root, top] of chords) b.piano(bar, chord, text, { root, top, shift });
      each([["F3 Ab3 C4 Eb4"], ["G3 Bb3 Db4 F4"], ["Eb3 G3 Bb3 D4"], ["F3 Ab3 Db4 F4"]], (bar, chord) =>
        b.pad(bar, chord, 1, { from: 2600, to: 3400, g: 0.85, shift }),
      );
      b.pad(4, "Eb3 Ab3 C4 Eb4", 0.75, { from: 3000, to: 900, g: 0.9, shift });
      const line = `Ab4+Ab5! - Ab4+Ab5 - Eb5+Eb6! - - - - - Db5+Db6 - Ab5+Ab6! - - - | - - - . F5 - F5 - Eb5+Eb6 - - Bb4 - - Db5 -
      Eb5+Eb6! - - D5 - - Bb4 - C5+C6 - - Eb5 - - G5 - | F5+F6! - - Db5 - - F5 - G5+G6! - - F5 - Eb5 Db5 - | C5+C6! - - - - - - - - - - - . . . .`;
      LEADS.hook(b, 0, line, shift);
      if (lead !== "hook") LEADS[lead](b, 0, line, shift);
      b.sing(1, "Bb4+Bb5! - - - . . . . . . . . . . . .", ["a"], { shift });
      b.sing(4, "Eb4+Ab4+C5! - - - - - - - - - - - . . . .", ["a"], { shift });
    },
    { tail: 1 },
  );

/* ---- The first piece: F minor, D flat, A flat, E flat over G. The piano ---- */
const F = {
  Fm: "Ab3 C4 Eb4 G4",
  Db: "Ab3 C4 Eb4 F4",
  Ab: "G3 Bb3 C4 Eb4",
  EG: "G3 Bb3 Eb4 F4",
  Es: "Ab3 Bb3 Db4 F4",
  Bbm: "Ab3 C4 Db4 F4",
  C: "Bb3 E4 Ab4 C5",
};
const PIANO = {
  calm: [
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.shaker(0, times(2, "o,,o,,o,o,,o,,o, ,,o,,o,,o,,o,,o, o,,o,,o,o,,o,,o, o,o,,o,,o,,o,oo,"));
      b.rim(0, "...o......o..... ......o....o.... ...o......o..o.. ......o....o.... ...o......o..... ......o....o..o. ...o......o..o.. ......o..o....o.");
      b.snap(0, times(4, "....o.......o... ....o.......o..,"));
      b.bass(
        0,
        `. . F1 - . . F1 . . . F1 - . Eb1, . . | . . Db2 - . . Db2 . . . Db2 - . Ab1, . . | . . Ab1 - . . Ab1 . . . Ab1 - . Bb1, . . | . . G1 - . . G1 . . . G1 - . Ab1, . .
        . . F1 - . . F1 . . . F1 - . Eb1, . . | . . Db2 - . . Db2 . . . Db2 - . Ab1, . . | . . Bb1 - . . Bb1 . . . Bb1 - . Bb1, . . | . . C2 - . . C2 . . . C2 - . E2, . .`,
        { open: 1.1 },
      );
      each(
        [
          ["F3 Ab3 C4 G4", 420, 700],
          ["F3 Ab3 C4 Eb4", 700, 850],
          ["Eb3 G3 C4 Bb4", 850, 1000],
          ["Eb3 G3 Bb3 F4", 1000, 850],
          ["F3 Ab3 C4 G4", 700, 900],
          ["F3 Ab3 C4 Eb4", 900, 1050],
          ["F3 Ab3 Db4 C5", 1050, 1250],
          ["E3 Bb3 C4 G4", 1250, 800],
        ],
        (bar, chord, from, to) => b.pad(bar, chord, 1, { from, to }),
      );
      b.sing(5, ". . . C4 - . . . . . . . . . . . | . . . . . . Eb4 - . C4 - - . . . . | . . . . . . Eb4 - . G4 - Eb4 - C4 - .", ["o", "a"]);
    }),
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.hat(0, times(4, "..o...o...o...o. ..o...o...o..,o,"));
      b.shaker(0, times(8, ",.o,,.o,,.o,,.o,"), 0.8);
      b.wood(0, times(2, ".....o..o....... ...o....o..o.... .....o..o.....o. ...o....o..o...."));
      each(
        [
          [F.Fm, "..x-..o-...x-..."],
          [F.Db, "..x-..o-..x--..."],
          [F.Ab, "..x-..o-...x-..."],
          [F.EG, "..x-..o-..x-..o-"],
          [F.Fm, "..x-..o-...x-..."],
          [F.Db, "..x-..o-..x--..."],
          [F.Bbm, "..x-..o-...x-.o-"],
          ["Bb3 E4 Ab4", "..x-..x-..x-...."],
        ],
        (bar, chord, text) => b.rhodes(bar, chord, text),
      );
      b.bass(
        0,
        `F1 - - . . . F1, . C2 - . . Eb2 - F2, . | Db2 - - . . . Db2, . Ab1 - . . C2 - Db2, . | Ab1 - - . . . Ab1, . Eb2 - . . G2 - Ab2, . | G1 - - . . . G1, . Bb1 - . . Eb2 - . .
        F1 - - . . . F1, . C2 - . . Eb2 - F2, . | Db2 - - . . . Db2, . Ab1 - . . C2 - Db2, . | Bb1 - - . . . Bb1, . F2 - . . Ab2 - Bb2, . | C2 - - . . . C2, . G1 - . . E1 - . .`,
        { open: 1 },
      );
    }),
  ],
  grow: [
    grow((b) => {
      b.kick(0, times(7, "x...x...x...x...") + " x...x...x...x.o.");
      b.clap(0, times(3, "....x.......x... ....x.......x..o") + " ....x.......x... ....x..o....x.x.");
      b.open(0, times(8, "..o...o...o...o."));
      b.hat(0, times(8, "o,.,o,.,o,.,o,.,"), 0.8);
      b.shaker(0, times(8, "o,o,o,o,o,o,o,o,"), 0.8);
      b.wood(0, times(2, ".....o..o....... ...o....o..o.... .....o..o.....o. ...o....o..o.o.."), 0.8);
      b.bass(
        0,
        `. . F1! - . . F1 . . F2, F1 - . . Ab1 . | . . Db2! - . . Db2 . . Ab1, Db2 - . . C2 . | . . Ab1! - . . Ab1 . . Ab2, Ab1 - . . G1 . | . . G1! - . . G1 . . Bb1, Eb2 - . . D2 .
        . . Db2! - . . Db2 . . Ab1, Db2 - . . D2 . | . . Eb2! - . . Eb2 . . Bb1, Eb2 - . . E2 . | . . F1! - . . F1 . . F2, F1 - . . A1 . | . . Bb1! - . . Bb1 . . C2! - . C2 . Db2 .`,
        { open: 1.4 },
      );
      each(
        [["F3 Ab3 C4 Eb4"], ["F3 Ab3 C4 Eb4"], ["Eb3 G3 C4 Eb4"], ["Eb3 G3 Bb3 F4"], ["F3 Ab3 C4 Eb4"], ["F3 Ab3 Bb3 Db4"], ["F3 Ab3 C4 Eb4"], ["Ab3 Bb3 C4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 900 + bar * 150, to: 1200 + bar * 260, g: 0.9 }),
      );
      b.piano(2, F.Ab, "x--o-.o-..o-.o--", { g: 0.8 });
      b.piano(3, F.EG, "x--o-.o-..o-o-o-", { g: 0.85 });
      b.piano(4, F.Db, "x--x-.o-..x-.o--", { g: 0.9 });
      b.piano(5, F.Es, "x--x-.o-..x-.o-o", { g: 0.9 });
      b.piano(6, F.Fm, "x--x-.x-..x-.x--", { root: "F2" });
      b.piano(7, F.Bbm, "x--x-.x-", { root: "Bb2" });
      b.piano(7, F.C, "........ .x-x-.x-", { root: "C3" });
      b.sing(4, ". . . . . . C5 . . C5 . Bb4 - . . . | . . . . . . Bb4 . . Ab4 - F4 - . . . | . . . . . . C5 . . Bb4 . G4 - . . .", ["a"]);
      b.rise(6, 8, 0.45);
    }),
    grow((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.clap(0, times(8, "....x.......x..."));
      b.hat(0, times(4, "o.o,o.o,o.o,o.oo o.o,o.o,oo.oo.o."), 0.9);
      b.open(0, times(4, "..o...o...o...o. ..o...o...o...x."));
      b.tambourine(0, times(8, "....o..,....o..."));
      b.conga(0, times(2, "..o..,o...o..,., ..o..,o..o.o..,. ..o..,o...o..,., .o.o..,,..o.oo,,"));
      each(
        [[F.Fm], [F.Db], [F.Ab], [F.EG, "x..x..x...x..x.."], [F.Fm], [F.Db], [F.Bbm], ["Bb3 E4 Ab4", "x..x..x...x.x.x."]],
        (bar, chord, text = "x..x..x....x..o.") => b.stab(bar, chord, text, { open: 2.1 + Math.max(0, bar - 3) * 0.22 }),
      );
      b.bass(
        0,
        `F1! . F2, . F1 . F2, . F1 . F2, . F1 Ab1 C2 Eb2 | Db2! . Db3, . Db2 . Db3, . Db2 . Db3, . Db2 C2 Bb1 Ab1 | Ab1! . Ab2, . Ab1 . Ab2, . Ab1 . Ab2, . Ab1 Bb1 C2 Db2 | G1! . G2, . G1 . G2, . G1 . Bb1, . Eb2 . D2 .
        F1! . F2, . F1 . F2, . F1 . F2, . F1 Ab1 C2 Eb2 | Db2! . Db3, . Db2 . Db3, . Db2 . Db3, . Db2 C2 Bb1 Ab1 | Bb1! . Bb2, . Bb1 . Bb2, . Bb1 . Bb2, . Bb1 . B1 . | C2! . C3, . C2 . C3, . C2 . Bb1 . G1 . E1 .`,
        { open: 1.5 },
      );
      b.sing(
        4,
        "C4+C5! - . . . . . . . . . . . . . . | . . . . . . . . Ab4 - . Bb4 - . C5 - | - - . . . . . . . . . . . . . . | . . . . . . . . Bb4! - - Ab4 - E4 - .",
        ["a", "e"],
      );
      b.rise(7, 4, 0.4, { from: 600 });
    }),
  ],
  full: [
    full((b) => {
      b.kick(0, times(2, "x...x...x...x... x...x...x...x..o x...x...x...x... x...x...x...x..."));
      b.clap(0, "....x.......x... ....x.......x..o ....x.......x... ....x..o....x... ....x.......x... ....x.......x..o ....x.......x... ....x.......x.xx");
      b.open(0, times(8, "..x...x...x...x."));
      b.hat(0, times(4, "o,.,o,.,o,.o,.,o ,o.,o,.,o,.,o,.o"), 0.9);
      b.shaker(0, times(8, "o,x,o,x,o,x,o,x,"));
      b.rim(0, times(4, "...o..o....o.... ......o..o....o."), 0.9);
      b.wood(0, times(2, ".....o..o......o ...o....o..o.... .....o..o.....o. ...o....o..o.o.."));
      b.snare(7, "........,,oooxxx", 0.9);
      b.crash(0);
      b.fall(0, 0.5, 1.6);
      b.hit(0, 0.8);
      b.bass(
        0,
        `F1! . . F1 . . F2 . . F1 . C2, Eb2 . F2 E2, | . . Db2! . . Db2, . Db2 . . Ab1 . Db2 . C2 Bb1, | Ab1! . . Ab1 . . Ab2 . . Ab1 . Eb2, G2 . Ab2 G2, | . . G1! . . G1, . G1 . . Bb1 . Eb2 . D2 Db2,
        Db2! . . Db2 . . Db3 . . Db2 . Ab1, C2 . Db2 D2, | . . Eb2! . . Eb2, . Eb2 . . Bb1 . Eb2 . E2 Eb2, | F1! . . F1 . . F2 . . F1 . C2, Eb2 . F2 A1, | Bb1! . . Bb1 . . Bb2 . C2! . . C2 . . E2 .`,
        { open: 1.6 },
      );
      each(
        [
          [F.Fm, "x--x-.x-..x-.x--", "F2", "C5"],
          [F.Db, "..x-.x-.x--x-.o-", "Db2", "C5"],
          [F.Ab, "x--x-.x-..x-.x-o", "Ab2", "Eb5"],
          [F.EG, "..x-.x-.x--x-.xo", "G2", "Bb4"],
          [F.Db, "x--x-.x-..x-.x--", "Db2", "F5"],
          [F.Es, "..x-.x-.x--x-.x-", "Eb2", "Bb4"],
          [F.Fm, "x--x-.x-..x-.x--", "F2", "Eb5"],
          [F.Bbm, "x--x-.x-", "Bb2", "F5"],
        ],
        (bar, chord, text, root, top) => b.piano(bar, chord, text, { root, top }),
      );
      b.piano(7, F.C, "........ x-x-.x-x", { root: "C3", top: "Eb5" });
      each(
        [["F3 C4 Eb4 G4"], ["F3 Ab3 C4 Eb4"], ["Eb3 G3 C4 Eb4"], ["Eb3 G3 Bb3 F4"], ["F3 Ab3 C4 Eb4"], ["F3 Bb3 Db4 F4"], ["F3 Ab3 C4 Eb4"], ["Ab3 Bb3 C4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 2200, to: 2800, g: 0.8 }),
      );
      b.pluck(4, "Ab5+Ab4! - - G5+G4 - - F5+F4 - - - Eb5+Eb4 - F5+F4 - - - | - . . Eb5+Eb4 - - Bb4 - C5! - - . . . . .");
      b.sing(6, "C5! - . Bb4 - . C5 . . Eb5! - - . . . . | F5! - . C5 - . C5 . Bb4 - . Ab4 - - . .", ["a", "o"]);
    }),
    // Here the band holds its breath for two bars.
    full((b) => {
      b.kick(0, times(4, "x...x...x...x...") + " x............... ............x.x. x...x...x...x... x...x...x...x.x.");
      b.clap(0, times(2, "....x.......x... ....x.......x.o.") + " x...x...x...x... x...x...x.x.xxxx ....x.......x... ....x.......x.xx");
      b.open(0, times(4, "..x...x...x...x."));
      b.open(6, times(2, "..x...x...x...x."));
      b.ride(0, times(4, "x.o.x.o.x.o.x.o."), 0.7);
      b.ride(6, times(2, "x.o.x.o.x.o.x.o."), 0.7);
      b.shaker(0, times(8, "o,x,o,x,o,x,o,x,"));
      b.tambourine(0, times(4, "....x.......x...") + " x...x...x...x... x...x...x...x... " + times(2, "....x.......x..."), 1.2);
      b.snare(5, ",,,,,,,,oooooxxx");
      b.crash(0, 0.9);
      b.crash(6);
      b.hit(6, 0.9);
      b.rise(4, 8, 0.7);
      b.bass(
        0,
        `F1! . F1 F2 . F1 . F2 . F1 . F2 Eb2 . C2 . | Db2! . Db2 Db3 . Db2 . Db3 . Db2 . Db3 C3 . Ab2 . | Ab1! . Ab1 Ab2 . Ab1 . Ab2 . Ab1 . Ab2 G2 . Eb2 . | G1! . G1 G2 . G1 . G2 . Eb2 . Eb3 D3 . Bb2 .
        Db2! - - - - - - - - - - - - - . . | Eb2! - - - - - - - . . . . E2! . E2 . | F1! . F1 F2 . F1 . F2 . F1 . F2 Eb2 . C2 . | Bb1! . Bb1 Bb2 . Bb1 . Bb2 C2! . C2 C3 . C2 . E2`,
        { open: 1.7 },
      );
      each(
        [
          [F.Fm, "x.xx.x.xx.xx.x.x", "F2", "Eb5"],
          [F.Db, "x.xx.x.xx.xx.x.x", "Db2", "F5"],
          [F.Ab, "x.xx.x.xx.xx.x.x", "Ab2", "Eb5"],
          [F.EG, "x.xx.x.xx.x.x.x.", "G2", "Bb4"],
          [F.Db, "x-.x-.x-.x-.x-x-", "Db2", "C5"],
          [F.Es, "x-.x-.x-.x-.x-x-", "Eb2", "Db5"],
          [F.Fm, "x.xx.x.xx.xx.x.x", "F2", "Ab5"],
          [F.Bbm, "x.xx.x.x", "Bb2", "F5"],
        ],
        (bar, chord, text, root, top) => b.piano(bar, chord, text, { root, top }),
      );
      b.piano(7, F.C, "........ x.xx.x.x", { root: "C3", top: "E5" });
      each(
        [["F3 C4 Eb4 G4"], ["F3 Ab3 C4 Eb4"], ["Eb3 G3 C4 Eb4"], ["Eb3 G3 Bb3 F4"], ["F3 Ab3 C4 Eb4"], ["F3 Bb3 Db4 F4"], ["F3 Ab3 C4 Eb4"], ["Ab3 Bb3 C4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 2000, to: 3000, g: 0.8 }),
      );
      b.sing(
        4,
        "C5! - - - - - . . Eb5 - - - . . . . | F5! - - - - - . . Db5 - - - Bb4 - . . | C5! - . . . . . . . . . . . . . . | . . . . . . . . C4+C5! - - . . . . .",
        ["a"],
      );
    }),
  ],
  hooks: [
    melody((b) =>
      b.pluck(
        0,
        `C5+C4! - - C5+C4 - - Eb5+Eb4 - - - F5+F4! - Eb5+Eb4 - C5+C4 - | . . . C5+C4 - - Ab4+Ab3 - - - C5+C4 - Bb4+Bb3 - Ab4+Ab3 -
      C5+C4! - - C5+C4 - - Eb5+Eb4 - - - G5+G4! - F5+F4 - Eb5+Eb4 - | . . . F5+F4 - - Eb5+Eb4 - - - Bb4+Bb3 - - - C5+C4 -`,
      ),
    ),
    melody((b) =>
      b.sing(
        0,
        `C5! - . Bb4 - . C5 . . Eb5! - - . . . . | C5! - . Ab4 - . F4 . . Ab4 - C5 - Eb5 - . | Eb5! - . C5 - . Bb4 . . C5! - - . . . . | Bb4! - . G4 - . Bb4 . . Eb5 - F5 - Eb5 - .`,
        ["a", "o"],
      ),
    ),
    melody((b) =>
      b.keys(
        0,
        `. . C5+C6 . C5+C6 - . Bb4+Bb5 - . G4+G5 . C5+C6! - . . | . . Ab4+Ab5 . Ab4+Ab5 - . F4+F5 - . Eb4+Eb5 . F4+F5! - . . | . . C5+C6 . C5+C6 - . Eb5+Eb6 - . C5+C6 . G5+G6! - F5+F6 - |
      Eb5+Eb6! - . F5+F6 - . Eb5+Eb6 - . Bb4+Bb5 - . C5+C6 - . .`,
      ),
    ),
  ],
  dark: dark(0, "rim"),
  break: end(0, "hook"),
  win: win(0, "hook"),
};

/* ---- The second piece: A minor, D, F, G. An organ, a round bass, congas and horns ---- */
const A = { Am: "G3 B3 C4 E4", D: "F#3 A3 C4 E4", F: "A3 C4 E4 G4", G: "B3 D4 E4 A4", CE: "G3 C4 D4 E4", E: "G#3 B3 D4 E4" };
const ORGAN = {
  calm: [
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.shaker(0, times(4, "o.,oo.,oo.,oo.,o o.,oo.,oo.,o,o,o"));
      b.conga(0, times(2, "......o..,....o. ......o..,..o... ......o..,....o. ..o...o..,.oo.,."));
      b.snap(0, times(8, "....o.......o..."));
      each(
        [
          [A.Am, "...x..x........."],
          [A.D, "...x..x.......o."],
          [A.F, "...x..x........."],
          [A.G, "...x..x...x....."],
          [A.Am, "...x..x........."],
          [A.CE, "...x..x.......o."],
          [A.F, "...x..x........."],
          [A.E, "...x..x...x..o.."],
        ],
        (bar, chord, text) => b.organ(bar, chord, text),
      );
      b.donk(
        0,
        `A1 . . . . . A1, . . . G1 . A1 . . . | D2 . . . . . D2, . . . C2 . D2 . . . | F1 . . . . . F1, . . . E1 . F1 . . . | G1 . . . . . G1, . . . B1 . D2 . . .
        A1 . . . . . A1, . . . G1 . A1 . . . | C2 . . . . . C2, . . . D2 . E2 . . . | F1 . . . . . F1, . . . G1 . A1 . . . | E1 . . . . . E1, . . . G#1 . B1 . . .`,
      );
      each(
        [["E3 A3 C4 E4"], ["D3 A3 C4 F#4"], ["E3 A3 C4 G4"], ["D3 G3 B3 E4"], ["E3 A3 C4 E4"], ["E3 G3 C4 D4"], ["E3 A3 C4 G4"], ["D3 G#3 B3 E4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 500 + bar * 40, to: 700 + bar * 60, g: 0.8 }),
      );
    }),
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.hat(0, times(8, "..o...o...o...o."));
      b.rim(0, times(2, "o..o..o...o.o... o..o..o....o.... o..o..o...o.o... ...o..o..o..o..."), 0.8);
      b.shaker(0, times(8, ",.o.,.o.,.o.,.o,"), 0.7);
      b.donk(
        0,
        `A1 . A2, . . A1 . . C2 . . A1 . G1 . E1, | D2 . D3, . . D2 . . F#2 . . D2 . C2 . A1, | F1 . F2, . . F1 . . A1 . . F1 . E1 . C2, | G1 . G2, . . G1 . . B1 . . G1 . B1 . D2,
        A1 . A2, . . A1 . . C2 . . A1 . G1 . E1, | C2 . C3, . . C2 . . E2 . . C2 . D2 . E2, | F1 . F2, . . F1 . . A1 . . F1 . E1 . C2, | E1 . E2, . . E1 . . G#1 . . E1 . B1 . D2,`,
      );
      each([[A.Am], [A.D], [A.F], [A.G], [A.Am], [A.CE], [A.F], [A.E]], (bar, chord) =>
        b.rhodes(bar, chord, bar % 2 ? "x---..o-.....x--" : "x---..o---......"),
      );
      b.vibes(
        4,
        ". . . . . . . . . . E5 - A5 - - - | . . . . . . . . . . G5 - E5 - - - | . . . . . . . . . . C5 - E5 - G5 - | . . . . . . . . D5 - - - B4 - - -",
      );
    }),
  ],
  grow: [
    grow((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.clap(0, times(4, "....x.......x... ....x.......x.o."));
      b.open(0, times(8, "..o...o...o...o."));
      b.hat(0, times(8, "o,o.o,o.o,o.o,oo"), 0.7);
      b.shaker(0, times(8, "o,o,o,o,o,o,o,o,"), 0.8);
      b.conga(0, times(2, "o..,..o.o..,..o. o..,..o.o.,.oo,, o..,..o.o..,..o. ..o,..o.o,o.oo,,"));
      each(
        [
          [A.Am, "x..x..x.x.....x."],
          [A.D, "x..x..x.x...x..."],
          [A.F, "x..x..x.x.....x."],
          [A.G, "x..x..x.x.x..x.."],
          [A.Am, "x..x..x.x.....x."],
          [A.CE, "x..x..x.x...x..."],
          [A.F, "x..x..x.x.....x."],
          [A.E, "x..x..x.x.x.x.x."],
        ],
        (bar, chord, text) => b.organ(bar, chord, text),
      );
      b.donk(
        0,
        `A1! . . A1 . . A2 . A1 . G1 . A1 . C2 . | D2! . . D2 . . D3 . D2 . C2 . D2 . E2, . | F1! . . F1 . . F2 . F1 . E1 . F1 . A1 . | G1! . . G1 . . G2 . G1 . A1 . B1 . D2 .
        A1! . . A1 . . A2 . A1 . G1 . A1 . C2 . | C2! . . C2 . . C3 . C2 . B1 . C2 . E2 . | F1! . . F1 . . F2 . F1 . E1 . F1 . A1 . | E1! . . E1 . . E2 . E1 . G#1 . B1 . D2 .`,
      );
      each(
        [["E3 A3 C4 E4"], ["D3 A3 C4 F#4"], ["E3 A3 C4 G4"], ["D3 G3 B3 E4"], ["E3 A3 C4 E4"], ["E3 G3 C4 D4"], ["E3 A3 C4 G4"], ["D3 G#3 B3 E4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 900 + bar * 120, to: 1200 + bar * 200, g: 0.8 }),
      );
      b.horns(
        4,
        ". . . . . . . . . . . . E4+C5! . . . | . . . . . . . . . . . . E4+C5! . D4+B4 . | . . . . . . . . . . . . E4+C5! . . . | . . . . . . . . E4+B4! . . E4+B4 - G#4+D5! - .",
        { g: 0.8 },
      );
      b.rise(7, 4, 0.4);
    }),
    grow((b) => {
      b.kick(0, times(7, "x...x...x...x...") + " x...x...x...x.x.");
      b.clap(0, times(8, "....x.......x..."));
      b.hat(0, times(4, "o.oo,.o.o.oo,.o. o.oo,.o.o.oo.oo."), 0.9);
      b.tambourine(0, times(8, "..o...o...o...o."));
      b.wood(0, times(2, "o..o..o...o.o... o..o..o...o..... o..o..o...o.o... ...o..o..o.o.o.."));
      each(
        [
          [A.Am, "....x-..x-......"],
          [A.D, "....x-..x-....x-"],
          [A.F, "....x-..x-......"],
          [A.G, "....x-..x-..x-..", "D5"],
          [A.Am, "....x-..x-......"],
          [A.CE, "....x-..x-....x-"],
          [A.F, "....x-..x-......"],
          [A.E, "x-..x-..x-.x-.x-"],
        ],
        (bar, chord, text, top = null) => b.piano(bar, chord, text, { top, g: 0.9 }),
      );
      b.organ(4, "E4 A4", "..o...o...o...o.", { g: 0.7 });
      b.organ(5, "E4 G4", "..o...o...o...o.", { g: 0.7 });
      b.organ(6, "E4 A4", "..o...o...o...o.", { g: 0.8 });
      b.organ(7, "D4 G#4", "..o...o...o.o.oo", { g: 0.9 });
      b.bass(
        0,
        `A1! . A1 . . G1 A1 . . . A1 . C2 . D2 . | D2! . D2 . . C2 D2 . . . D2 . F#2 . A2, . | F1! . F1 . . E1 F1 . . . F1 . A1 . C2 . | G1! . G1 . . F1 G1 . . . G1 . B1 . D2 .
        A1! . A1 . . G1 A1 . . . A1 . C2 . D2 . | C2! . C2 . . B1 C2 . . . C2 . E2 . G2, . | F1! . F1 . . E1 F1 . . . F1 . A1 . C2 . | E1! . E1 . . E1 E2 . . . E1 . G#1 . B1 .`,
        { open: 1.5 },
      );
      b.sing(
        4,
        ". . . . . . . . . . E5! - . D5 . . | C5 - . . . . . . . . . . . . . . | . . . . . . . . . . E5! - . G5 . . | E5 - . . . . . . D5 - B4 - G#4 - . .",
        ["o", "a"],
      );
    }),
  ],
  full: [
    full((b) => {
      b.kick(0, times(7, "x...x...x...x...") + " x...x...x...x.x.");
      b.clap(0, times(3, "....x.......x... ....x.......x..o") + " ....x.......x... ....x.......xoxx");
      b.open(0, times(8, "..x...x...x...x."));
      b.hat(0, times(8, "o,.,o,.,o,.,o,.,"), 0.9);
      b.shaker(0, times(8, "o,x,o,x,o,x,o,x,"));
      b.conga(0, times(2, "o..,..o.o..,..o. o..,..o.o.,.oo,, o..,..o.o..,..o. ..o,..o.o,o.oo,,"));
      b.tambourine(0, times(8, "....x.......x..."));
      b.crash(0);
      b.fall(0, 0.5, 1.6);
      b.hit(0, 0.8);
      b.donk(
        0,
        `A1! . A2 . A1 . A2 . A1 . A2 . A1 G1 A1 C2 | D2! . D3 . D2 . D3 . D2 . D3 . D2 C2 D2 E2 | F1! . F2 . F1 . F2 . F1 . F2 . F1 E1 F1 A1 | G1! . G2 . G1 . G2 . G1 . G2 . G1 A1 B1 D2
        A1! . A2 . A1 . A2 . A1 . A2 . A1 G1 A1 B1 | C2! . C3 . C2 . C3 . C2 . C3 . C2 D2 E2 G2 | F1! . F2 . F1 . F2 . F1 . F2 . F1 G1 A1 C2 | E1! . E2 . E1 . E2 . E1 . E2 . G#1 . B1 .`,
      );
      each(
        [
          [A.Am, "x..x..x...x..x..", "C5", "A2"],
          [A.D, "x..x..x...x..x..", "C5", "D2"],
          [A.F, "x..x..x...x..x..", "C5", "F2"],
          [A.G, "x..x..x...x.x.x.", "D5", "G2"],
          [A.Am, "x..x..x...x..x..", "E5", "A2"],
          [A.CE, "x..x..x...x..x..", "E5", "E2"],
          [A.F, "x..x..x...x..x..", "C5", "F2"],
          [A.E, "x..x..x...x.x.x.", "D5", "E2"],
        ],
        (bar, chord, text, top, root) => {
          b.organ(bar, chord, text, { top });
          b.piano(bar, chord, "..x-..x-..x-..x-", { root, g: 0.8 });
        },
      );
      b.strings(
        0,
        "E5 - - - - - - - - - - - - - - - | F#5 - - - - - - - - - - - E5 - - - | E5 - - - - - - - - - - - - - - - | D5 - - - - - - - - - - - G5 - - -",
        { g: 0.7 },
      );
      b.horns(
        4,
        `A4+C5+E5! . . A4+C5+E5 . . . . . . . . G4+B4+D5 . A4+C5+E5! . | . . . . . . . . . . . . . . . . | A4+C5+E5! . . A4+C5+E5 . . . . . . . . G4+B4+D5 . A4+C5+G5! . | . . . . B4+E5 . D5+G5 . . B4+E5! - - - - . .`,
      );
      b.strings(5, ". . E5 - G5 - C6 - B5 - G5 - E5 - D5 - | C5 - - - - - . . . . . . . . . .");
    }),
    full((b) => {
      b.kick(0, times(6, "x...x...x...x...") + " x............... ........x...x.x.");
      b.clap(0, times(3, "....x.......x... ....x.......x.xo") + " x...x...x...x... x.x.x.x.xxxxxxxx");
      b.open(0, times(6, "..x...x...x...x."));
      b.ride(0, times(6, "o.x.o.x.o.x.o.x."), 0.6);
      b.hat(0, times(8, "o,o,o,o,o,o,o,o,"), 0.7);
      b.shaker(0, times(8, "x,o,x,o,x,o,x,o,"));
      b.wood(0, times(2, "x..x..x...x.x... x..x..x...x..... x..x..x...x.x... ...x..x..x.x.x.."));
      b.snare(7, ",,,,ooooxxxxxxxx", 0.9);
      b.crash(0, 0.9);
      b.hit(0, 0.7);
      b.rise(6, 8, 0.7);
      b.donk(
        0,
        `A1! . . A1 A2 . A1 . . A1 A2 . G1 . E1 . | D2! . . D2 D3 . D2 . . D2 D3 . C2 . A1 . | F1! . . F1 F2 . F1 . . F1 F2 . E1 . C2 . | G1! . . G1 G2 . G1 . . G1 G2 . B1 . D2 .
        A1! . . A1 A2 . A1 . . A1 A2 . G1 . E1 . | C2! . . C2 C3 . C2 . . C2 C3 . E2 . G2 . | F1! - - - - - - - - - - - - - . . | E1! - - - - - - - E2 . E2 . E2 . E2 .`,
      );
      each(
        [
          [A.Am, "x--x-.x-..x-.x--", "A2", "E5"],
          [A.D, "x--x-.x-..x-.x--", "D2", "F#5"],
          [A.F, "x--x-.x-..x-.x--", "F2", "G5"],
          [A.G, "x--x-.x-..x-x-x-", "G2", "G5"],
          [A.Am, "x--x-.x-..x-.x--", "A2", "A5"],
          [A.CE, "x--x-.x-..x-.x--", "E2", "G5"],
          [A.F, "x-x-x-x-x-x-x-x-", "F2", "C5"],
          [A.E, "x-x-x-x-x-x-x-x-", "E2", "D5"],
        ],
        (bar, chord, text, root, top) => b.piano(bar, chord, text, { root, top }),
      );
      b.organ(0, "A4 C5", times(4, "..x...x...x...x."), { g: 0.6 });
      b.horns(4, ". . . . . . . . A4+E5! - . G4+D5 . . A4+E5 - | . . . . . . . . C5+G5! - . B4+E5 . . G4+D5 - | A4+C5+E5! - - - - - - - . . . . . . . .");
      b.sing(6, "E5! - - - - - . . G5 - - - . . . . | B4+B5! - - - - - . . G#4+G#5 - - - . . . .", ["a"]);
    }),
  ],
  hooks: [
    melody((b) =>
      b.pipes(
        0,
        `A4+A5! - . C5+C6 - . D5+D6 . E5+E6! - - . D5+D6 - C5+C6 . | A4+A5! - . C5+C6 - . D5+D6 . C5+C6 - A4+A5 - F#4+F#5 - . . | A4+A5! - . C5+C6 - . D5+D6 . E5+E6! - - . G5+G6 - E5+E6 . |
      D5+D6! - . E5+E6 - . D5+D6 . B4+B5 - D5+D6 - . . . .`,
      ),
    ),
    melody((b) =>
      b.vibes(
        0,
        `E5! - . A5 - . G5 - . E5 - . D5 - E5 - | . . C5 - . A4 - . C5 - D5 - F#5 - - - | E5! - . A5 - . G5 - . C6 - . B5 - G5 - | . . D5 - . E5 - . G5! - - - - - . .`,
      ),
    ),
    melody((b) =>
      b.horns(
        0,
        `A4+C5+E5! . . A4+C5+E5 . . . . G4+B4+D5 . A4+C5+E5! - - . . . | . . . . . . F#4+A4+C5 . . . F#4+A4+C5 . A4+C5+E5! - . . | A4+C5+E5! . . A4+C5+E5 . . . . G4+B4+D5 . A4+C5+G5! - - . . . |
      . . . . . . G4+B4+D5 . G4+B4+D5 . B4+D5+G5! - - - . .`,
      ),
    ),
  ],
  dark: dark(4, "wood"),
  break: end(4, "horns"),
  win: win(4, "horns"),
};

/* ---- The third piece: E flat, F, G minor, B flat over D. Strings, a whistle, and a chord from an old record ---- */
const G = { Es: "G3 Bb3 D4 F4", F: "A3 C4 D4 G4", Gm: "F3 Bb3 C4 D4", BbD: "F3 Bb3 C4 F4", Cm: "Bb3 C4 Eb4 G4", D: "A3 C4 D4 F#4" };
const STRINGS = {
  calm: [
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.shaker(0, times(4, ",,o,,,o,,,o,,,o, ,,o,,,o,,o,,o,o,"));
      b.snap(0, times(4, "....x.......x... ....x.......x.,."));
      b.rim(0, times(2, "......o......o.. ................ ......o......o.. ..o...o...o....."), 0.8);
      each(
        [
          [G.Es, "..x....x........"],
          [G.F, "..x....x......o."],
          [G.Gm, "..x....x........"],
          [G.BbD, "..x....x...x...."],
          [G.Es, "..x....x........"],
          [G.F, "..x....x......o."],
          [G.Cm, "..x....x........"],
          [G.D, "..x....x...x..o."],
        ],
        (bar, chord, text) => b.stab(bar, chord, text, { open: 1.5 + bar * 0.08 }),
      );
      b.sub(
        0,
        `Eb2 - - - - - . . . . Eb2 - . . D2, . | F1 - - - - - . . . . F1 - . . F#1, . | G1 - - - - - . . . . G1 - . . F1, . | D2 - - - - - . . . . D2 - . . D2, .
        Eb2 - - - - - . . . . Eb2 - . . D2, . | F1 - - - - - . . . . F1 - . . G1, . | C2 - - - - - . . . . C2 - . . C2, . | D2 - - - - - . . . . F#1 - . . A1, .`,
      );
      each(
        [["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["D3 G3 Bb3 F4"], ["D3 F3 Bb3 F4"], ["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["Eb3 G3 C4 Bb4"], ["D3 A3 C4 F#4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 480, to: 800, g: 0.7 }),
      );
    }),
    calm((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.hat(0, times(4, "..o...o...o..,o. ..o..,o...o...o,"));
      b.shaker(0, times(8, "o.,.o.,.o.,.o.,."), 0.8);
      b.conga(0, times(2, "...,..o....,..o. ...,..o.....oo.. ...,..o....,..o. ...,..o..o..o.,."));
      b.sub(
        0,
        `Eb2 - - . Bb1, - . Eb2 - . . . Eb2 - F2 - | F1 - - . C2, - . F1 - . . . F1 - F#1 - | G1 - - . D2, - . G1 - . . . G1 - F1 - | D2 - - . A1, - . D2 - . . . D2 - . .
        Eb2 - - . Bb1, - . Eb2 - . . . Eb2 - F2 - | F1 - - . C2, - . F1 - . . . F1 - G1 - | C2 - - . G1, - . C2 - . . . C2 - C#2 - | D2 - - . A1, - . D2 - . . . F#1 - A1 -`,
      );
      each([[G.Es], [G.F], [G.Gm], [G.BbD], [G.Es], [G.F], [G.Cm], ["A3 C4 F#4"]], (bar, chord) =>
        b.rhodes(bar, chord, bar % 2 ? "..x--...o-....x-" : "..x--...o-......"),
      );
      b.strings(
        4,
        "Bb4 - - - - - - - - - - - - - - - | C5 - - - - - - - - - - - - - - - | D5 - - - - - - - - - - - Eb5 - - - | D5 - - - - - - - C5 - - - A4 - - -",
        { g: 0.6, cut: 2400 },
      );
    }),
  ],
  grow: [
    grow((b) => {
      b.kick(0, times(7, "x...x...x...x...") + " x...x...x...x..o");
      b.clap(0, times(4, "....x.......x... ....x.......x..,"));
      b.open(0, times(8, "..o...o...o...o."));
      b.hat(0, times(4, "o,.o,o.,o,.o,o., o,.o,o.,o,.o,oo,"), 0.8);
      b.shaker(0, times(8, "o,o,o,o,o,o,o,o,"), 0.8);
      b.rim(0, times(4, "...o..o....o.... ......o..o....o."), 0.8);
      each(
        [
          [G.Es, "x..x..x....x...."],
          [G.F, "x..x..x....x..x."],
          [G.Gm, "x..x..x....x...."],
          [G.BbD, "x..x..x...x..x.."],
          [G.Es, "x..x..x....x...."],
          [G.F, "x..x..x....x..x."],
          [G.Cm, "x..x..x....x...."],
          [G.D, "x..x..x...x.x.x."],
        ],
        (bar, chord, text) => b.stab(bar, chord, text, { open: 1.9 + bar * 0.13 }),
      );
      b.bass(
        0,
        `Eb2! - . Eb2 - . Eb2 . . Eb2 . . Bb1 . D2 . | F1! - . F1 - . F1 . . F2 . . C2 . F#1 . | G1! - . G1 - . G1 . . G2 . . D2 . F2 . | D2! - . D2 - . D2 . . D2 . . F2 . D2 .
        Eb2! - . Eb2 - . Eb2 . . Eb2 . . Bb1 . D2 . | F1! - . F1 - . F1 . . F2 . . C2 . F1 . | C2! - . C2 - . C2 . . C3 . . G2 . C2 . | D2! - . D2 - . D2 . . D2 . A1 . F#1 . .`,
        { open: 1.4 },
      );
      b.strings(
        4,
        "D5 - - - - - - - - - - - F5 - - - | C5 - - - - - - - - - - - D5 - Eb5 - | D5 - - - - - - - Eb5 - - - G5 - - - | F#5 - - - - - - - A5 - - - - - . .",
        { g: 0.9 },
      );
      b.rise(6, 8, 0.4);
    }),
    grow((b) => {
      b.kick(0, times(8, "x...x...x...x..."));
      b.clap(0, times(7, "....x.......x...") + " ....x.......x.xx");
      b.hat(0, times(8, "..o,..o,..o,..oo"), 0.9);
      b.tambourine(0, times(8, "o.,.x.,.o.,.x.,."));
      b.conga(0, times(2, "o..o..o,..o.o.,. o..o..o,..o..oo, o..o..o,..o.o.,. ..o,o.o,.oo.oo,,"));
      each(
        [
          [G.Es, "x-...x-...x-....", "D5"],
          [G.F, "x-...x-...x-..o-", "C5"],
          [G.Gm, "x-...x-...x-....", "D5"],
          [G.BbD, "x-...x-...x-.x-.", "F5"],
          [G.Es, "x-...x-...x-....", "Bb4"],
          [G.F, "x-...x-...x-..o-", "C5"],
          [G.Cm, "x-...x-...x-....", "Eb5"],
          [G.D, "x-...x-...x-x-x-", "D5"],
        ],
        (bar, chord, text, top) => b.piano(bar, chord, text, { top, g: 0.9 }),
      );
      b.bass(
        0,
        `Eb2! . Eb2, Eb3 . . Eb2 . Eb2, . Eb3 . Eb2 . D2 . | F1! . F1, F2 . . F1 . F1, . F2 . F1 . F#1 . | G1! . G1, G2 . . G1 . G1, . G2 . G1 . F1 . | D2! . D2, D3 . . D2 . D2, . D3 . D2 . C2 .
        Eb2! . Eb2, Eb3 . . Eb2 . Eb2, . Eb3 . Eb2 . D2 . | F1! . F1, F2 . . F1 . F1, . F2 . F1 . G1 . | C2! . C2, C3 . . C2 . C2, . C3 . C2 . C#2 . | D2! . D2, D3 . . D2 . F#1 . F#2 . A1 . C2 .`,
        { open: 1.6 },
      );
      each(
        [["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["D3 G3 Bb3 F4"], ["D3 F3 Bb3 F4"], ["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["Eb3 G3 C4 Bb4"], ["D3 A3 C4 F#4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 1000, to: 1700, g: 0.8 }),
      );
      b.sing(
        4,
        "D5! - . D5 . . Bb4 - . . . . . . . . | C5! - . C5 . . A4 - . . . . . . . . | Eb5! - . Eb5 . . D5 - . . . . C5 - . . | D5! - . . . . . . F#5 - - - . . . .",
        ["o", "a"],
      );
    }),
  ],
  full: [
    full((b) => {
      b.kick(0, times(3, "x...x...x...x... x...x...x...x..o") + " x...x...x...x... x...x...x...x.x.");
      b.clap(0, times(3, "....x.......x... ....x.......x..o") + " ....x.......x... ....x.......x.xx");
      b.open(0, times(8, "..x...x...x...x."));
      b.hat(0, times(4, "o,.,o,.,o,.o,.,o ,o.,o,.,o,.,o,.o"), 0.9);
      b.shaker(0, times(8, "o,x,o,x,o,x,o,x,"));
      b.tambourine(0, times(8, "....x.......x..."));
      b.rim(0, times(4, "...o..o....o.... ......o..o....o."), 0.9);
      b.snare(7, "........,,ooxxxx", 0.9);
      b.crash(0);
      b.fall(0, 0.5, 1.6);
      b.hit(0, 0.8);
      b.bass(
        0,
        `Eb2! . . Eb2 . . Eb3 . . Eb2 . Bb1, D2 . Eb2 E2, | F1! . . F1 . . F2 . . F1 . C2, Eb2 . F2 F#2, | G1! . . G1 . . G2 . . G1 . D2, F2 . G2 F2, | D2! . . D2 . . D3 . . D2 . A1, C2 . D2 D2,
        Eb2! . . Eb2 . . Eb3 . . Eb2 . Bb1, D2 . Eb2 E2, | F1! . . F1 . . F2 . . F1 . C2, Eb2 . F2 G2, | C2! . . C2 . . C3 . . C2 . G1, Bb1 . C2 C#2, | D2! . . D2 . . D3 . . F#1 . . A1 . C2 .`,
        { open: 1.6 },
      );
      each(
        [
          [G.Es, "x--x-.x-..x-.x--", "Eb2", "D5"],
          [G.F, "x--x-.x-..x-.x-o", "F2", "C5"],
          [G.Gm, "x--x-.x-..x-.x--", "G2", "D5"],
          [G.BbD, "x--x-.x-..x-x-x-", "D2", "F5"],
          [G.Es, "x--x-.x-..x-.x--", "Eb2", "G5"],
          [G.F, "x--x-.x-..x-.x-o", "F2", "F5"],
          [G.Cm, "x--x-.x-..x-.x--", "C2", "Eb5"],
          [G.D, "x--x-.x-..x-x-x-", "D2", "F#5"],
        ],
        (bar, chord, text, root, top) => b.piano(bar, chord, text, { root, top }),
      );
      b.strings(
        0,
        "D5 - - - - - - - - - - - - - - - | C5 - - - - - - - - - - - - - - - | Bb4 - - - - - - - D5 - - - - - - - | F5 - - - - - - - - - - - - - - -",
        { g: 0.7 },
      );
      b.strings(
        4,
        "G5! - . F5 . . G5 - . Bb5! - - A5 - G5 - | F5! - . D5 . . F5 - . A5! - - G5 - F5 - | Eb5! - . D5 . . Eb5 - . G5! - - F5 - Eb5 - | D5! - - - F#5 - - - A5 - - - C6 - . .",
      );
      each(
        [["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["D3 G3 Bb3 F4"], ["D3 F3 Bb3 F4"], ["Eb3 G3 D4 F4"], ["F3 A3 C4 G4"], ["Eb3 G3 C4 Bb4"], ["D3 A3 C4 F#4"]],
        (bar, chord) => b.pad(bar, chord, 1, { from: 2200, to: 2800, g: 0.7 }),
      );
    }),
    full((b) => {
      b.kick(0, times(2, "x...x...x...x... x...x...x.x.x...") + " x...x...x...x... ................ x...x...x...x... x...x...x...x.xx");
      b.clap(0, times(4, "....x.......x...") + " ....x.......x... x...x...x.x.xxxx ....x.......x... ....x.......x.xx");
      b.open(0, times(5, "..x...x...x...x."));
      b.open(6, times(2, "..x...x...x...x."));
      b.ride(0, times(5, "x.o.x.o.x.o.x.o."), 0.7);
      b.ride(6, times(2, "x.o.x.o.x.o.x.o."), 0.7);
      b.shaker(0, times(8, "o,x,o,x,o,x,o,x,"));
      b.conga(0, times(2, "o..o..o,..o.o.,. o..o..o,..o..oo, o..o..o,..o.o.,. ..o,o.o,.oo.oo,,"));
      b.snare(5, ",,,,,,ooooooxxxx");
      b.crash(0, 0.9);
      b.crash(6);
      b.hit(6, 0.8);
      b.rise(5, 4, 0.6);
      b.bass(
        0,
        `Eb2! . Eb3 Eb2 . Eb3 . Eb2 . Eb3 . Eb2 D3 . Bb2 . | F1! . F2 F1 . F2 . F1 . F2 . F1 Eb2 . C2 . | G1! . G2 G1 . G2 . G1 . G2 . G1 F2 . D2 . | D2! . D3 D2 . D3 . D2 . D3 . D2 C3 . A2 .
        Eb2! . Eb3 Eb2 . Eb3 . Eb2 . Eb3 . Eb2 D3 . Bb2 . | F1! - - - - - - - . . . . F#1! . F#1 . | G1! . G2 G1 . G2 . G1 . F2 . F1 Eb2 . Eb1 . | D2! . D3 D2 . D3 . D2 . F#2 . F#1 A1 . C2 .`,
        { open: 1.7 },
      );
      each(
        [
          [G.Es, "Eb2", "D5"],
          [G.F, "F2", "C5"],
          [G.Gm, "G2", "Bb4"],
          [G.BbD, "D2", "F5", "x..x..x...x..x.."],
          [G.Es, "Eb2", "G5"],
          [G.F, "F2", "A5", "x..............."],
          [G.Gm, "G2", "Bb5"],
          [G.D, "D2", "A5", "x..x..x...x.x.x."],
        ],
        (bar, chord, root, top, text = "x..x..x....x..x.") => {
          b.stab(bar, chord, text, { open: 3 });
          b.piano(bar, chord, bar === 5 ? "x-x-x-x-x-x-x-x-" : "..x-..x-..x-.xx-", { root, top, g: 0.9 });
        },
      );
      b.strings(
        4,
        "Bb4+Bb5! - - - - - - - A4+A5 - - - Bb4+Bb5 - - - | C5+C6! - - - - - - - - - - - - - - - | D5+D6! - . . . . Bb4+Bb5 - . . . . G4+G5 - . . | A4+A5! - . . . . F#4+F#5 - - - - - . . . .",
      );
    }),
  ],
  hooks: [
    melody((b) =>
      b.whistle(
        0,
        "D5! - - - - - F5 - D5 - C5 - Bb4 - - - | C5! - - - - - D5 - C5 - A4 - - - . . | Bb4! - - - - - D5 - G5! - - - F5 - D5 - | F5! - - - D5 - - - C5 - Bb4 - - - . .",
      ),
    ),
    melody((b) =>
      b.strings(
        0,
        "G5! . G5 . F5 . G5 - - . Bb5! - . G5 . . | . . F5 . G5 . F5 - D5 - C5 - - - . . | G5! . G5 . F5 . G5 - - . D6! - . Bb5 . . | . . F5 . G5 . Bb5 - F5 - D5 - - - . .",
      ),
    ),
    melody((b) =>
      b.pluck(
        0,
        "G4 . Bb4 . D5! . Bb4 F5 . D5 . Bb4 D5 . G5! . | A4 . C5 . D5! . C5 G5 . D5 . C5 D5 . F5! . | Bb4 . D5 . G5! . D5 Bb5 . G5 . D5 F5 . G5! . | Bb4 . D5 . F5! . D5 Bb5 . F5 . D5 C5 . D5! .",
      ),
    ),
  ],
  dark: dark(2, "rim"),
  break: end(2, "strings"),
  win: win(2, "strings"),
};

// The files, by their names.
/*
 * ---- What answers a dart ----
 * One note for each piece, a G5, which HomeDarts plays higher and lower: src/band.js says which tones fit which bar. And a roll on a
 * snare, eight strokes a beat: of its three bars, the middle one goes into the file, with what still rings from the bar before, so it
 * goes round without a seam. Both begin LEAD seconds after their file does, and src/band.js leaves that out: an AAC loses the first
 * hundredth of a second, and with it the hammer of a piano.
 */
const LEAD = 0.12;
const BEAT = 60 / BPM;
const NOTE = midi("G5");
const single = (play) => ({
  ...part(0.25, -23, {}, (b) => play((sound, gain) => b.song.bus("piano").put(sound, LEAD, gain)), { alone: true, tail: 0.4, ceiling: -6 }),
  rings: 0.7,
});
const NOTES = {
  piano: single((put) => {
    put(piano(NOTE, 0.5, { vel: 0.7 }), 1);
    put(piano(NOTE + 12, 0.3, { vel: 0.5 }), 0.3);
  }),
  organ: single((put) => {
    put(vibes(NOTE, 0.6, { vel: 0.9 }), 1);
    put(piano(NOTE, 0.3, { vel: 0.8 }), 0.35);
  }),
  strings: single((put) =>
    put(
      tone(NOTE, 0.3, {
        osc: [
          ["saw", 1, 1],
          ["saw", 1, 0.8, 9],
          ["pulse", 2, 0.3],
        ],
        voices: 3,
        detune: 12,
        wide: 0.6,
        cut: 1300,
        env: 2.2,
        fd: 0.18,
        fs: 0.15,
        q: 1.2,
        a: 0.003,
        d: 0.3,
        s: 0.35,
        r: 0.16,
        vel: 0.95,
        seed: 5,
      }),
      1,
    ),
  ),
};
const STROKES = 32;
const ROLL = {
  ...part(3, -17, { clap: -20 }, (b) => {
    for (let n = 0; n < 3 * STROKES; n += 1) {
      const place = n % STROKES;
      const loud = place % 8 === 0 ? 1 : place % 4 === 0 ? 0.74 : [0.5, 0.62, 0.54, 0.66][place % 4];
      b.song.bus("clap").put(snare({ hz: 200 + (place % 2) * 8, long: 0.09, seed: (place % 7) + 1 }), (n / 8) * BEAT, loud, place % 2 ? 0.12 : -0.12);
    }
  }),
  // In seconds: where it is cut.
  from: 4 * BEAT - LEAD,
  long: 4 * BEAT + 2 * LEAD,
};

const named = (name, one) => (Array.isArray(one) ? one.map((part, n) => [`${name}${n + 1}`, part]) : [[name, one]]);
export const PARTS = Object.fromEntries([
  ...Object.entries({ piano: PIANO, organ: ORGAN, strings: STRINGS }).flatMap(([piece, parts]) =>
    Object.entries(parts).flatMap(([name, one]) => named(`${piece}-${name.replace("hooks", "hook")}`, one)),
  ),
  ...named("fill", FILLS),
  ...Object.entries(NOTES).map(([piece, one]) => [`${piece}-note`, one]),
  ["roll", ROLL],
]);
