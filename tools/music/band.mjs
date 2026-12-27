/*
 * The band of the house music: everybody who plays in it, each with a line to read from, and the desk that they all go through.
 * A part of a piece is a Band that has played its bars.
 */
import { answer, midi, notes, Song, tone } from "./engine.mjs";
import * as p from "./players.mjs";

export const BPM = 122;
const up = (chord, shift = 0) => (Array.isArray(chord) ? chord : notes(chord)).map((name) => midi(name) + shift);

export class Band {
  constructor(bars, { tail = 1, seed = 1 } = {}) {
    const song = new Song({ bpm: BPM, bars, swing: 0.56, tail: tail * 4 * (60 / BPM), seed });
    Object.assign(this, { song, beat: song.beat, seed, kicks: [] });
    const strokes = (bus, name, count, make, more) => song.strokes(bus, p.takes(`house ${name}`, count, make), more);
    const kick = (n) => p.kick({ low: 49, punch: 150, fast: 38, long: 0.27, click: 0.34, body: 0.42, drive: 1.9, seed: n });
    this.kick = strokes("kick", "kick", 2, kick, { times: this.kicks, ms: 0 });
    this.clap = strokes("clap", "clap", 4, (n) => p.clap({ people: 5, spread: 0.009, long: 0.16, hz: 1350, seed: n }), { gain: 1.4 });
    this.snare = strokes("clap", "snare", 4, (n) => p.snare({ hz: 210, long: 0.1, seed: n }), { gain: 0.8 });
    this.snap = strokes("clap", "snap", 4, (n) => p.snap({ seed: n }), { gain: 1.1, pan: 0.15 });
    this.hat = strokes("hats", "hat", 6, (n) => p.hat({ long: 0.03, hz: 460, seed: n }), { pan: 0.35 });
    this.open = strokes("hats", "open", 4, (n) => p.hat({ long: 0.15, hz: 440, seed: n, noise: 0.75 }), { pan: -0.1 });
    this.ride = strokes("hats", "ride", 3, (n) => p.ride({ seed: n, long: 0.5 }), { pan: 0.3, gain: 0.9 });
    this.shaker = strokes("shaker", "shaker", 6, (n) => p.shaker({ seed: n, long: 0.06 }), { pan: -0.55 });
    this.tambourine = strokes("shaker", "tambourine", 4, (n) => p.tambourine({ seed: n, long: 0.12 }), { pan: 0.5, gain: 0.7 });
    this.rim = song.strokes("wood", (n) => p.keep(`rim ${n.seed % 3}`, () => p.block(1650 + (n.seed % 3) * 25)), { pan: 0.5 });
    this.wood = song.strokes("wood", (n) => p.keep(`wood ${n.step % 3}`, () => p.block([720, 880, 640][n.step % 3], { long: 0.09 })), { pan: -0.5, gain: 0.8 });
    // Two congas: the high one on "x" and "o", the low one on ",".
    const conga = (low, step) => p.conga(low ? 196 : 262, { kind: step === 2 ? "slap" : "open", seed: step + 1 });
    this.conga = song.strokes("conga", (n) => p.keep(`conga ${n.vel < 0.5} ${n.step % 4}`, () => conga(n.vel < 0.5, n.step % 4)), { pan: 0.3 });
  }

  put(bus, sound, bar, beat = 0, gain = 1, pan = 0) {
    this.song.bus(bus).put(sound, this.song.at(bar, beat), gain, pan);
  }
  crash(bar, gain = 1) {
    this.put("cymbals", p.crash(2.6, { seed: this.seed + bar }), bar, 0, gain, bar % 3 ? 0.25 : -0.25);
  }
  rise(bar, beats, gain = 0.6, more = {}) {
    this.put("way", p.riser(this.beat * beats, { seed: this.seed + 12, ...more }), bar, 0, gain);
  }
  fall(bar, gain = 0.6, seconds = 1.8) {
    this.put("way", p.faller(seconds, { seed: this.seed + 14 }), bar, 0, gain);
  }
  hit(bar, gain = 0.9, hz = 58) {
    this.put("way", p.impact(2.2, { hz, seed: this.seed + 13 }), bar, 0, gain);
  }

  // A line of a synthesizer: `sound` says for each note what it is made of.
  synth(bus, bar, text, sound, { shift = 0, g = 1, ms = 2 } = {}) {
    this.song.line(
      bar,
      16,
      text,
      (n) =>
        n.all.forEach((note, i) => {
          const [hold, how] = sound(n);
          this.song.bus(bus).put(tone(note, hold, { vel: n.vel, seed: n.seed + i, ...how }), n.at, g);
        }),
      { ms, shift },
    );
  }
  // Three basses: beside the beat, short, with a bite; round, as an organ; and one that slides from tone to tone.
  bass(bar, text, { open = 1.5, shift = 0 } = {}) {
    const osc = [
      ["saw", 1, 0.7],
      ["pulse", 1, 0.5, 5],
      ["sine", 1, 1],
    ];
    this.synth(
      "bass",
      bar,
      text,
      (n) => [
        Math.min(n.hold * 0.85, 0.4),
        { osc, cut: 330, env: open, fd: 0.13, fs: 0.12, q: 1.5, track: 0.5, a: 0.003, d: 0.25, s: 0.7, r: 0.05, drive: 0.35 },
      ],
      { shift, ms: 1 },
    );
  }
  donk(bar, text, { shift = 0 } = {}) {
    const osc = [
      ["sine", 1, 1],
      ["sine", 2, 0.55],
      ["sine", 3, 0.3],
      ["pulse", 1, 0.22],
    ];
    this.synth(
      "bass",
      bar,
      text,
      (n) => [
        Math.min(n.hold * 0.8, 0.34),
        { osc, cut: 700, env: 1.6, fd: 0.09, fs: 0.1, q: 0.9, track: 0.4, a: 0.002, d: 0.16, s: 0.55, r: 0.04, drive: 0.5 },
      ],
      { shift, ms: 1 },
    );
  }
  sub(bar, text, { shift = 0 } = {}) {
    const osc = [
      ["sine", 1, 1],
      ["tri", 1, 0.55],
      ["saw", 1, 0.28],
    ];
    this.synth(
      "bass",
      bar,
      text,
      (n) => [
        n.hold * 0.94,
        { osc, from: near(n), slide: 0.07, cut: 420, env: 1.1, fd: 0.2, fs: 0.3, q: 1, track: 0.4, a: 0.006, d: 0.4, s: 0.8, r: 0.06, drive: 0.4 },
      ],
      { shift, ms: 1 },
    );
  }
  // The bright pluck, and the whistle that glides.
  pluck(bar, text, { g = 1, shift = 0 } = {}) {
    const osc = [
      ["saw", 1, 1],
      ["saw", 1, 0.8, 9],
      ["pulse", 2, 0.35],
    ];
    this.synth(
      "hook",
      bar,
      text,
      (n) => [
        Math.min(n.hold, 0.42),
        { osc, voices: 3, detune: 14, wide: 0.7, cut: 1100, env: 2.3, fd: 0.2, fs: 0.2, q: 1.3, a: 0.003, d: 0.35, s: 0.4, r: 0.14 },
      ],
      { g, shift },
    );
  }
  whistle(bar, text, { g = 1, shift = 0 } = {}) {
    const osc = [
      ["sine", 1, 1],
      ["tri", 1, 0.6],
      ["saw", 1, 0.22],
      ["sine", 2, 0.16],
    ];
    this.synth(
      "hook",
      bar,
      text,
      (n) => [
        n.hold * 0.97,
        {
          osc,
          voices: 2,
          detune: 7,
          wide: 0.4,
          from: near(n),
          slide: 0.09,
          cut: 3200,
          env: 0.5,
          fd: 0.4,
          fs: 0.5,
          q: 0.7,
          a: 0.02,
          d: 0.5,
          s: 0.85,
          r: 0.16,
          vib: 16,
          vibRate: 5.2,
          vibAfter: 0.25,
          noise: 0.012,
        },
      ],
      { g, shift, ms: 3 },
    );
  }

  // Chords, each stroke with all of its tones: the piano with both hands, always beside the beat; the electric one; the organ; and
  // short, dull chords with an echo behind them, played by the same formulas and taken from no record.
  piano(bar, chord, text, { root = null, top = null, g = 1, shift = 0 } = {}) {
    this.song.stabs(bar, 16, text, (n) => {
      const bus = this.song.bus("piano");
      const hold = Math.min(n.hold, 0.9);
      up(chord, shift).forEach((name, i) => bus.put(p.piano(name, hold, { vel: n.vel * 0.9 }), n.at + i * 0.003, g, i * 0.16 - 0.25));
      if (top) bus.put(p.piano(midi(top) + shift, hold, { vel: n.vel }), n.at + 0.012, g * 0.8, 0.35);
      if (root) bus.put(p.piano(midi(root) + shift, hold, { vel: n.vel * 0.8 }), n.at, g * 0.7, -0.3);
    });
  }
  rhodes(bar, chord, text, { g = 1, shift = 0 } = {}) {
    const key = (n, name) => p.rhodes(name, Math.min(n.hold, 1.6), { vel: n.vel * 0.72 });
    this.song.stabs(bar, 16, text, (n) =>
      up(chord, shift).forEach((name, i) => this.song.bus("rhodes").put(key(n, name), n.at + i * 0.004, g, i * 0.22 - 0.33)),
    );
  }
  organ(bar, chord, text, { g = 1, shift = 0, top = null } = {}) {
    const bars = [0.8, 0.5, 1, 0.55, 0.4, 0.2, 0, 0, 0.12];
    const all = [...up(chord, shift), ...(top ? [midi(top) + shift] : [])];
    const key = (n, name, i) => p.organ(name, Math.min(n.hold * 0.8, 0.5), { vel: n.vel * 0.8, seed: n.seed + i, bars });
    this.song.stabs(bar, 16, text, (n) => all.forEach((name, i) => this.song.bus("organ").put(key(n, name, i), n.at, g, i * 0.1 - 0.15)));
  }
  stab(bar, chord, text, { g = 1, shift = 0, open = 2.1 } = {}) {
    const how = {
      osc: [
        ["saw", 1, 1],
        ["pulse", 1, 0.6, 7],
      ],
      voices: 3,
      detune: 16,
      wide: 0.6,
      cut: 620,
      env: open,
      fd: 0.16,
      fs: 0.12,
      q: 1.1,
      track: 0.15,
      a: 0.003,
      d: 0.3,
      s: 0.4,
      r: 0.12,
    };
    const key = (n, name, i) => tone(name, Math.min(n.hold * 0.8, 0.34), { ...how, vel: n.vel, seed: n.seed + i });
    this.song.stabs(bar, 16, text, (n) => up(chord, shift).forEach((name, i) => this.song.bus("stab").put(key(n, name, i), n.at, g)));
  }
  // A warm chord below it all, which opens.
  pad(bar, chord, long, { from = 500, to = 900, g = 1, shift = 0 } = {}) {
    const seconds = long * this.beat * 4;
    const how = {
      osc: [
        ["saw", 1, 1],
        ["pulse", 0.5, 0.4],
      ],
      voices: 6,
      detune: 24,
      wide: 1,
      a: 0.35,
      d: 1,
      s: 0.9,
      r: 0.5,
      cut: from,
      env: Math.log2(to / from),
      fa: seconds,
      fd: 9,
      fs: 1,
      q: 0.8,
      track: 0.1,
      vel: 0.8,
    };
    up(chord, shift).forEach((name, i) => this.put("pad", tone(name, seconds - 0.05, { ...how, seed: i + bar * 3 + this.seed }), bar, 0, g));
  }

  // Lines of everybody else; `each` makes the sound of one tone.
  line(bus, bar, text, each, { g = 1, shift = 0, wide = 0.3 } = {}) {
    this.song.line(bar, 16, text, (n) => n.all.forEach((note, i) => this.song.bus(bus).put(each(n, note, i), n.at + i * 0.003, g, i * wide - wide / 2)), {
      shift,
    });
  }
  horns(bar, text, more) {
    this.line(
      "horns",
      bar,
      text,
      (n, note, i) => p.brass(note, Math.min(n.hold * 0.85, 1.2), { vel: Math.min(1, n.vel), seed: i + 1, bright: 1.05, attack: 0.016, fall: 0.07 }),
      more,
    );
  }
  strings(bar, text, { cut = 4200, ...more } = {}) {
    this.line(
      "strings",
      bar,
      text,
      (n, note, i) => p.strings(note, n.hold * 0.96, { vel: n.vel, a: n.hold > 0.5 ? 0.08 : 0.022, r: n.hold > 0.5 ? 0.3 : 0.1, cut, seed: n.seed + i }),
      { wide: 0, ...more },
    );
  }
  vibes(bar, text, more) {
    this.line("vibes", bar, text, (n, note) => p.vibes(note, Math.min(n.hold + 0.2, 1.4), { vel: n.vel }), more);
  }
  keys(bar, text, more) {
    this.line("piano", bar, text, (n, note) => p.piano(note, Math.min(n.hold, 0.8), { vel: n.vel }), more);
  }
  pipes(bar, text, more) {
    const bars = [0.6, 0.4, 1, 0.8, 0.5, 0.5, 0, 0, 0.25];
    this.line("organ", bar, text, (n, note, i) => p.organ(note, Math.min(n.hold * 0.85, 0.6), { vel: n.vel * (i ? 0.5 : 0.9), seed: n.seed + i, bars }), more);
  }
  // A voice, cut into syllables.
  sing(bar, text, vowels = ["a"], more = {}) {
    const chop = (n, note) => p.people(note, Math.min(n.hold * 0.8, 1.6), { count: 4, vowels, press: 0.62, scoop: 0.09, r: 0.08, vel: n.vel, seed: note });
    this.line("voice", bar, text, (n, note) => p.keep(`chop ${note} ${Math.round(n.hold * 20)} ${vowels} ${n.vel > 0.9}`, () => chop(n, note)), more);
  }

  // What each track goes through. A melody that comes alone breathes with a kick that somebody else plays.
  desk(kicks = this.kicks) {
    const { beat, song } = this;
    const plate = answer({ long: 1.2, dark: 7000, seed: 13 });
    const hall = answer({ long: 2.8, dark: 5600, before: 0.024, seed: 14 });
    const room = answer({ long: 0.4, dark: 6000, before: 0.004, seed: 15 });
    const lead = { time: beat * 0.75, back: 0.38, mix: 0.26 };
    const low = ["high", 34, 0.7];
    const tracks = {
      kick: (bus) => bus.eq(["high", 36, 0.7], ["bell", 280, 1, -3], ["bell", 3600, 0.9, 2]),
      clap: (bus) => bus.room(plate, 0.2).eq(["high", 220, 0.7]),
      hats: (bus) => bus.eq(["high", 3500, 0.7], ["highshelf", 10000, 0.7, -2]).duck(kicks, 0.25, 0.16).room(room, 0.1),
      shaker: (bus) => bus.duck(kicks, 0.3, 0.16).room(room, 0.1),
      wood: (bus) => bus.echo({ time: beat * 0.75, back: 0.35, mix: 0.3 }).room(room, 0.2),
      conga: (bus) => bus.eq(["high", 130, 0.7], ["bell", 2800, 0.9, 2]).duck(kicks, 0.25, 0.14).room(room, 0.25),
      cymbals: (bus) => bus.eq(["high", 600, 0.7], ["highshelf", 9000, 0.7, -3]).duck(kicks, 0.3, 0.2),
      bass: (bus) => bus.squeeze({ over: -14, ratio: 4 }).eq(low, ["bell", 240, 1, -2], ["bell", 800, 0.8, 2]).duck(kicks, 0.62, 0.2),
      piano: (bus) =>
        bus
          .squeeze({ over: -18, ratio: 3, attack: 0.01 })
          .eq(["high", 140, 0.7], ["bell", 330, 0.9, -3], ["bell", 2600, 0.8, 2.5])
          .duck(kicks, 0.28, 0.2)
          .room(plate, 0.16),
      rhodes: (bus) =>
        bus.chorus({ rate: 0.7, mix: 0.3 }).eq(["high", 160, 0.7], ["bell", 380, 0.9, -2], ["bell", 2200, 0.8, 3]).duck(kicks, 0.35, 0.22).room(plate, 0.18),
      organ: (bus) => bus.squeeze({ over: -18, ratio: 3 }).eq(["high", 170, 0.7], ["bell", 1500, 0.8, 1.5]).duck(kicks, 0.3, 0.18).room(plate, 0.14),
      stab: (bus) =>
        bus
          .eq(["high", 210, 0.7], ["bell", 1800, 0.8, 1.5])
          .echo({ time: beat * 0.75, back: 0.45, mix: 0.32, low: 2600 })
          .duck(kicks, 0.4, 0.22)
          .room(hall, 0.2),
      horns: (bus) => bus.squeeze({ over: -16, ratio: 3 }).eq(["high", 220, 0.7], ["bell", 3000, 0.9, 1.5]).duck(kicks, 0.2, 0.16).room(plate, 0.2),
      strings: (bus) => bus.eq(["high", 260, 0.7], ["bell", 3200, 0.8, 1]).duck(kicks, 0.35, 0.24).room(hall, 0.3),
      vibes: (bus) => bus.eq(["high", 260, 0.7], ["bell", 2800, 0.8, 1.5]).echo(lead).duck(kicks, 0.3, 0.2).room(hall, 0.22),
      pad: (bus) => bus.chorus({ rate: 0.4, mix: 0.4 }).eq(["high", 170, 0.7]).duck(kicks, 0.7, 0.3).room(hall, 0.3),
      hook: (bus) => bus.eq(["high", 250, 0.7], ["bell", 3000, 0.9, -1.5]).echo(lead).duck(kicks, 0.3, 0.2).room(hall, 0.2),
      voice: (bus) =>
        bus
          .eq(["high", 280, 0.7], ["bell", 2600, 0.8, 2])
          .echo({ ...lead, back: 0.42, mix: 0.34 })
          .duck(kicks, 0.3, 0.2)
          .room(hall, 0.3),
      way: (bus) => bus.eq(["high", 42, 0.7]).room(hall, 0.25),
    };
    for (const [name, bus] of song.buses) tracks[name](bus);
  }
}

// A tone slides from the last one, unless that was far away.
const near = ({ last, note }) => (last !== null && Math.abs(last - note) < 13 ? last : null);
