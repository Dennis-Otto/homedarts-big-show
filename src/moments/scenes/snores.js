/*
 * A whole round, and hardly anything has hit the board: it has fallen asleep. A dart tiptoes past, a plank creaks, and one eye opens.
 * The second time the board lies in bed, and what the alarm clock has to say gets a mallet for an answer. The third time the dart
 * yawns as well, lies down beside it, and puts out the light.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const BREATH = 1.7;
// An eye that is shut, as its lid turns.
const SHUT = 1.12;
// How far it has breathed in, from 0 to 1.
const breath = (t) => 0.5 - 0.5 * Math.cos((t * 2 * PI) / BREATH);

// The face of the board, with a nightcap: its parts lie on the board itself.
function sleeper({ toys, on, board }) {
  const lid = toys.paint("#d9b98a", { rough: 0.5 });
  const eyes = toys.eyes(0.25, 0.68, { lid });
  eyes.position.set(0, 0.2, 0.2);
  for (const one of eyes.lids) one.add(toys.ring(1, 0.09, toys.paint("#2a1c14", { rough: 0.6 }), [0, 0, 0], [PI / 2, 0, 0]));
  const mouth = new Group();
  mouth.position.set(0, -0.42, 0.2);
  mouth.add(
    toys.ball(0.2, toys.paint("#c22b36", { rough: 0.4 }), [0, 0, 0], [1.25, 1.1, 0.4]),
    toys.ball(0.16, toys.paint("#2a070b", { rough: 0.6 }), [0, 0, 0.05], [1.2, 1.1, 0.4]),
  );
  const [blue, white] = [toys.paint("#3f63d8", { rough: 0.75, light: 0.7 }), toys.paint("#ffffff", { rough: 0.8 })];
  const cap = new Group();
  cap.position.set(0.08, 1.52, 0.1);
  cap.rotation.z = -0.16;
  // Its end hangs down at the side, and goes with every breath.
  const end = new Group();
  end.position.set(0.5, 0.72, 0);
  end.add(toys.rod(0.36, 0.95, blue, [0.32, -0.2, 0], [0, 0, 0.98 + PI], 0.1), toys.ball(0.19, white, [0.78, -0.5, 0]));
  cap.add(toys.ball(0.86, blue, [0, 0, 0], [1, 0.98, 0.42]), toys.pill(0.2, 1.45, white, [0, -0.12, 0.3], [0, 0, PI / 2]), end);
  on(board, eyes, mouth, cap);
  return {
    eyes,
    at(t, awake = 0) {
      const k = breath(t) * (1 - awake);
      mouth.scale.set(1 - 0.3 * k, mix(0.35, 1.15, k), 1);
      end.rotation.z = 0.22 * k;
      for (const one of eyes.lids) one.rotation.x = SHUT;
      eyes.look(0, 0);
      return k;
    },
  };
}

// What rises from somebody who sleeps.
function zzz(toys, all, count = 3) {
  const paint = toys.paint("#ffffff", { rough: 0.4, glow: 0.5 });
  const list = Array.from({ length: count }, (_, n) => toys.sign("Z", 0.42 + n * 0.02, paint, { deep: 0.08 }));
  all.add(...list);
  return {
    list,
    at(t, [x, y, z], loud = 1) {
      list.forEach((one, n) => {
        const k = (t / (BREATH * 1.5) + n / count) % 1;
        const size = loud * (0.25 + 0.65 * k) * Math.min(1, (1 - k) * 5);
        one.visible = size > 0.05;
        one.position.set(x + k * 1.25 + Math.sin(k * 7) * 0.12, y + k * 1.5, z);
        one.rotation.z = Math.sin(k * 6 + n) * 0.25;
        one.scale.setScalar(Math.max(0.01, size));
      });
    },
  };
}

// A room for the night, and the moon at the window.
function roomOf(toys, up) {
  const room = new Group();
  const [wall, wood, white] = [
    toys.paint("#34406e", { rough: 0.9, light: 0.5 }),
    toys.paint("#6d4a33", { rough: 0.7, light: 0.6 }),
    toys.paint("#e9e4d6", { rough: 0.6 }),
  ];
  const wide = up ? 5.4 : 13;
  const [wx, wy] = up ? [-0.95, 4.75] : [-3.9, 1.7];
  room.add(
    ...toys.pack(
      [
        toys.box(wide, 9, 0.2, wall, [0, 2.2, -1.75]),
        toys.box(wide, 0.35, 0.12, white, [0, FLOOR + 0.18, -1.6]),
        ...Array.from({ length: 9 }, (_, n) => toys.box(wide, 0.06, 0.62, wood, [0, FLOOR + 0.02, -1.4 + n * 0.66])),
        toys.box(1.7, 1.9, 0.1, white, [wx, wy, -1.62]),
        toys.box(1.5, 1.7, 0.1, toys.paint("#0d1636", { rough: 0.3 }), [wx, wy, -1.58]),
        toys.box(0.08, 1.7, 0.1, white, [wx, wy, -1.52]),
        toys.box(1.5, 0.08, 0.1, white, [wx, wy, -1.52]),
      ],
      false,
    ),
    toys.ball(0.3, toys.paint("#fff2b8", { glow: 1.3 }), [wx + 0.36, wy + 0.38, -1.52], [1, 1, 0.15]),
  );
  return room;
}

// A bed that stands with its foot to us: its blanket goes up to the chin of whoever lies in it.
function bedOf(toys, w) {
  const bed = new Group();
  const [wood, white, dark] = [toys.paint("#8a5a34", { rough: 0.5 }), toys.paint("#ffffff", { rough: 0.7 }), toys.paint("#5b3a22", { rough: 0.6 })];
  const blanket = toys.paint("#d8453b", { rough: 0.8, light: 0.7 });
  const cover = new Group();
  cover.add(
    toys.brick(w - 0.1, 1.25, 1.9, 0.45, blanket, [0, 0.95, 0.35]),
    ...toys.pack([
      toys.brick(w - 0.05, 0.34, 1.96, 0.16, white, [0, 1.5, 0.35]),
      ...Array.from({ length: Math.round(w * 1.6) }, (_, n) =>
        toys.ball(
          0.13,
          toys.paint("#ffd23f", { rough: 0.7 }),
          [-w / 2 + 0.4 + (n * (w - 0.8)) / (Math.round(w * 1.6) - 1), 0.72 + (n % 2) * 0.32, 1.3],
          [1, 1, 0.3],
        ),
      ),
    ]),
  );
  bed.add(
    cover,
    ...toys.pack([
      toys.brick(w + 0.5, 3.3, 0.24, 0.3, wood, [0, 1.65, -1.05]),
      toys.brick(w + 0.5, 0.95, 0.22, 0.2, wood, [0, 0.42, 1.5]),
      ...[-1, 1].flatMap((side) => [toys.ball(0.22, dark, [(side * (w + 0.3)) / 2, 0.98, 1.5]), toys.ball(0.24, dark, [(side * (w + 0.3)) / 2, 3.36, -1.05])]),
      ...(w > 4 ? [-1, 1] : [0]).map((side) => toys.brick(w > 4 ? 2.3 : 2.7, 1.5, 0.5, 0.35, white, [(side * w) / 4, 2.1, -0.75])),
    ]),
  );
  bed.cover = cover;
  return bed;
}

export function snores({ d, toys, all, on, board, up, own, round, say }) {
  const face = sleeper({ toys, on, board });
  const room = roomOf(toys, up);
  const hero = pfeil(toys, own);
  hero.scale.setScalar(up ? 1.05 : 1.3);
  const air = zzz(toys, all);
  all.add(room, hero);
  const { at, seen = [], sounds, ...made } = [tiptoes, stays, joins][round - 1]({ d, toys, all, board, up, own, say, face, hero, air });
  return {
    colors: ["#3f63d8", "#ffd23f"],
    low: 0,
    camera: { from: [-0.4, 0.4, 12.2], to: [0, 0.35, 0], fov: 28 },
    high: { from: [0.3, 1.3, 14], to: [0, 1.3, 0], fov: 28 },
    light: { cool: 0.7, key: 2.4, keyWide: 0.8, words: 0, wall: 0.1, burst: 0, beams: 0, tubes: 0.12, people: 0.2, wild: 0 },
    ...made,
    sounds,
    seen: [[room], ...air.list.map((one) => [one]), ...seen],
    at(t) {
      hero.rotation.set(0, 0, 0);
      hero.press(0);
      hero.sulk(false);
      hero.mouth(0);
      hero.eyes.shut(0);
      hero.eyes.look(0, 0);
      hero.both(0.1);
      return at(t);
    },
  };
}

// One creak, and everybody holds their breath.
function tiptoes({ toys, all, board, up, say, face, hero, air }) {
  const [CREAKS, WAKES, SHOWS, SLEEPS] = [2.05, 2.45, 3.25, 4.9];
  const note = placard(toys, say("snores_1"), up ? { w: 2.4, h: 1 } : { w: 3.1, h: 1.3 });
  all.add(note);
  const [bx, by] = up ? [0, 2.05] : [-0.5, 1.15];
  const stops = up ? 0.5 : 1.75;
  return {
    long: SLEEPS + 1.6,
    sounds: [
      [0.1, "snore", { until: CREAKS }],
      ...[0.3, 0.75, 1.2, 1.65].map((time) => [time, "tick", { volume: 0.35 }]),
      [CREAKS, "squeak"],
      [SHOWS, "ding", { volume: 0.5 }],
      [SHOWS + 0.45, "laugh", { volume: 0.6 }],
      [SLEEPS, "snore"],
    ],
    seen: [
      [note, SHOWS],
      [hero, 0.6],
    ],
    at(t) {
      // Four long steps on its tip, and a fifth that it would like to take back.
      const [from, steps] = [up ? -2.6 : -5.6, 4];
      const k = clamp(t / 1.8) * steps;
      const [whole, part] = [Math.floor(k), smooth(k % 1, 0.25, 1)];
      const x = mix(from, stops - 0.35, Math.min(1, (whole + part) / steps)) + 0.35 * smooth(t, 1.85, CREAKS);
      const awake = smooth(t, CREAKS, CREAKS + 0.15) * (1 - smooth(t, SLEEPS - 0.3, SLEEPS));
      hero.position.set(x, FLOOR + (t < 1.8 ? Math.sin(part * PI) * 0.4 : 0), 2);
      const stiff = smooth(t, CREAKS, CREAKS + 0.06);
      hero.rotation.set(0, mix(0.7, 0, stiff), t < 1.8 ? -0.12 * Math.sin(part * PI) : 0);
      hero.arm(0, mix(0.35, 0.3, stiff), mix(1.3, 0.2, stiff));
      hero.arm(1, mix(0.35, 0.3, stiff), mix(1.3, 0.2, stiff));
      hero.press(-0.14 * stiff * (1 - smooth(t, SLEEPS, SLEEPS + 0.2)) + 0.1 * hit(t, SLEEPS + 0.25, 4));
      hero.eyes.look(t < CREAKS ? 0.4 : t < WAKES + 0.2 ? 0 : -0.75, t < WAKES + 0.2 ? 0 : 0.8);
      hero.eyes.shut(0.95 * hit(t, WAKES + 0.75, 11));
      board.position.set(bx, by, -0.9);
      const deep = face.at(t, awake);
      board.scale.setScalar((up ? 1.1 : 1.2) * (1 + 0.035 * deep));
      board.rotation.z = 0.04 * Math.sin((t * PI) / BREATH) * (1 - awake);
      // One eye is enough.
      const opens = out(t, WAKES, WAKES + 0.12) * (1 - into(t, SLEEPS - 0.35, SLEEPS - 0.05));
      face.eyes.lids[1].rotation.x = SHUT - 2.1 * opens;
      face.eyes.look(0.75, -0.7);
      air.at(t, [bx + 0.75, by + 0.6, 0.4], 1 - awake);
      const drops = land(t, SHOWS - 0.2, SHOWS + 0.12, 0.12);
      note.visible = t > SHOWS - 0.2;
      note.position.set(up ? 0 : -3.6, mix(up ? 8 : 6, up ? 4.55 : -0.1, drops), up ? 2.6 : 0.7);
      note.rotation.z = 0.07 * Math.sin((t - SHOWS) * 6) * Math.exp(-Math.max(0, t - SHOWS) * 1.6) - 0.03;
      const quiet = smooth(t, CREAKS, CREAKS + 0.2) * (1 - smooth(t, SHOWS - 0.1, SHOWS + 0.1));
      return {
        light: { key: mix(2.6, 1.5, quiet), exposure: mix(1.05, 0.85, quiet) },
        ...(up ? {} : { from: [mix(-0.4, 0.2, quiet), 0.4, mix(12.2, 10.6, quiet)], to: [mix(-0.3, 0.4, quiet), 0.35, 0] }),
      };
    },
  };
}

// An alarm clock with two bells on top, and what is left of it.
function clockOf(toys) {
  const one = new Group();
  const [red, white, dark, gold] = [
    toys.paint("#e5383b", { rough: 0.25 }),
    toys.paint("#ffffff", { rough: 0.4 }),
    toys.paint("#17181d", { rough: 0.4 }),
    toys.paint("#ffc94d", { metal: 1, rough: 0.2 }),
  ];
  one.add(
    toys.rod(0.5, 0.3, red, [0, 0.62, 0], [PI / 2, 0, 0]),
    toys.rod(0.41, 0.04, white, [0, 0.62, 0.16], [PI / 2, 0, 0]),
    toys.box(0.05, 0.3, 0.03, dark, [0, 0.75, 0.2]),
    toys.box(0.22, 0.05, 0.03, dark, [0.1, 0.62, 0.2]),
    ...[-1, 1].flatMap((side) => [
      toys.ball(0.2, gold, [side * 0.32, 1.12, 0], [1, 0.75, 1]),
      toys.pill(0.05, 0.16, dark, [side * 0.28, 0.1, 0], [0, 0, side * 0.4]),
    ]),
  );
  return one;
}

function stays({ d, toys, all, board, up, say, face, hero, air }) {
  const [RINGS, SMASH, SAYS] = [1.5, 2.95, 3.75];
  const bed = bedOf(toys, 3.4);
  const [bx, tx] = up ? [-0.1, 1.2] : [-1.15, 1.75];
  const by = up ? FLOOR + 1.6 : FLOOR;
  bed.position.set(bx, by, -0.2);
  const table = new Group();
  const wood = toys.paint("#8a5a34", { rough: 0.5 });
  const high = up ? 0.75 : 1.25;
  table.add(
    ...toys.pack([
      toys.brick(1.35, 0.14, 1, 0.06, wood, [0, high, 0]),
      toys.box(1.1, high, 0.8, toys.paint("#6d4a33", { rough: 0.7, light: 0.6 }), [0, high / 2, 0]),
    ]),
  );
  const tz = up ? 2.3 : 1.2;
  table.position.set(tx - (up ? 0.25 : 0), FLOOR, tz);
  const clock = clockOf(toys);
  const mallet = new Group();
  const [grip, head] = [toys.paint("#d9a566", { rough: 0.5 }), toys.paint("#a3673a", { rough: 0.45 })];
  mallet.add(
    toys.rod(0.08, 2.3, grip, [0, 1.15, 0]),
    toys.rod(0.46, 1.1, head, [0, 2.4, 0], [0, 0, PI / 2]),
    ...[-1, 1].map((side) => toys.rod(0.48, 0.12, toys.paint("#c9ced8", { metal: 1, rough: 0.3 }), [side * 0.42, 2.4, 0], [0, 0, PI / 2])),
    toys.ball(0.17, toys.paint("#ffffff"), [0, 0.1, 0]),
  );
  const word = bubble(toys, say("snores_2"), up ? { w: 2.6, h: 1.1, lean: 0.1 } : { w: 2.9, h: 1.2, lean: 0.55 });
  const bits = d.set.more.burst(tx, FLOOR + high + 0.4, tz + 0.2, { fast: 6, wide: 3, fall: 7, life: 0.9, way: [0, 0.8, 0.5], power: 0.9, size: 0.8 });
  all.add(bed, table, clock, mallet, word);
  // It is asleep again before the bubble is gone.
  const rings = (t) => t > RINGS && t < SMASH;
  return {
    long: SAYS + 3,
    sounds: [
      [0.1, "snore", { until: RINGS }],
      [RINGS, "bell"],
      [RINGS + 0.5, "bell"],
      [RINGS + 1, "bell", { until: SMASH }],
      [SMASH, "boom", { volume: 0.7 }],
      [SMASH, "crack"],
      [SMASH + 0.25, "clink"],
      [SMASH + 0.5, "coin", { volume: 0.5 }],
      [SAYS + 0.4, "laugh"],
      [SAYS + 1.3, "snore", { volume: 0.8 }],
    ],
    seen: [[word, SAYS], [mallet], [hero, 0.9]],
    at(t) {
      const awake = smooth(t, RINGS + 0.35, RINGS + 0.5) * (1 - smooth(t, SAYS + 0.9, SAYS + 1.3));
      board.position.set(bx, by + 2.3, -0.35);
      const deep = face.at(t, awake);
      board.scale.setScalar(0.98 * (1 + 0.03 * deep));
      board.rotation.set(-0.12, 0, rings(t) ? 0.02 * Math.sin(t * 60) : 0.03 * Math.sin((t * PI) / BREATH));
      bed.cover.scale.y = 1 + 0.045 * deep;
      face.eyes.lids.forEach((one, n) => (one.rotation.x = SHUT - (n ? 1.6 : 1.45) * awake));
      face.eyes.look(0.6, -0.5);
      air.at(t, [bx + 0.7, by + 3, 0.5], 1 - awake);
      // It rings with all its might, as long as it can.
      const shakes = rings(t) ? 1 : 0;
      const flat = out(t, SMASH, SMASH + 0.06);
      clock.position.set(table.position.x, FLOOR + high + 0.07 + shakes * Math.abs(Math.sin(t * 38)) * 0.13, tz + 0.1);
      clock.rotation.z = shakes * Math.sin(t * 52) * 0.14;
      clock.scale.set(1 + 0.75 * flat, 1 - 0.84 * flat, 1 + 0.5 * flat);
      bits.at(t - SMASH);
      // The mallet comes from under the blanket.
      const rises = out(t, RINGS + 0.75, RINGS + 1.1);
      const falls = into(t, SMASH - 0.16, SMASH);
      const goes = smooth(t, SMASH + 0.5, SMASH + 0.8);
      mallet.visible = rises > 0 && goes < 1;
      if (up) mallet.position.set(-0.35, by + mix(-0.4, 0.95, rises) - 1.6 * goes, 2);
      else mallet.position.set(table.position.x - 2.2, FLOOR + high + mix(-1.2, 0.35, rises) - 2.4 * goes, tz - 0.1);
      mallet.rotation.z = mix(up ? 0.1 : 0.35, up ? -2.3 : -1.35, falls) - 0.08 * Math.sin(Math.min(1, (t - SMASH) * 6) * PI) * (t > SMASH ? 1 : 0);
      mallet.scale.setScalar(up ? 0.78 : 1);
      const k = land(t, SAYS, SAYS + 0.25, 0.2);
      word.visible = k > 0.01;
      word.scale.setScalar(Math.max(0.01, k));
      word.position.set(bx + (up ? 0 : 0.5), by + (up ? 4.35 : 3.9), 0.6);
      // The dart has only come to play.
      const comes = clamp((t - 0.2) / 0.8);
      hero.position.set(
        (up ? -1.05 : 4) + (1 - comes) * (up ? -2.5 : 3.5),
        FLOOR + Math.abs(Math.sin(comes * PI * 4)) * 0.35 + 0.35 * hit(t, SMASH, 5),
        up ? 2.7 : 1.3,
      );
      hero.rotation.y = up ? 0.5 : -0.6;
      hero.eyes.look(up ? 0.6 : -0.7, t > SMASH ? 0.4 : 0.1);
      hero.mouth(t > SMASH && t < SAYS + 1 ? 1 : 0);
      hero.both(rings(t) ? 0.85 : 0.15, rings(t) ? -0.2 : 0.1);
      hero.eyes.shut(rings(t) ? 0.55 : 0.9 * hit(t, SAYS + 0.8, 10));
      return { shake: 1 * hit(t, SMASH, 6) + shakes * 0.12, shock: SMASH, light: { key: 2.6 } };
    },
  };
}

// If you can't wake it, join it.
function joins({ toys, all, board, up, say, face, hero, air }) {
  const [YAWNS, JUMPS, LIES, DARK] = [0.95, 2.15, 2.7, 3.7];
  const w = up ? 3.3 : 5.2;
  const bed = bedOf(toys, w);
  const scale = up ? 0.92 : 1;
  bed.scale.setScalar(scale);
  bed.position.set(up ? 0 : -0.3, FLOOR, -0.2);
  const [bx, hx] = up ? [-0.62, 1.02] : [-1.5, 1.1];
  const word = bubble(toys, say("snores_3"), up ? { w: 2.7, h: 0.85, lean: -0.5 } : { w: 3, h: 0.9, lean: 0.5 });
  // The lamp of the room, with a string to pull.
  const lamp = new Group();
  const [lit, off] = [toys.ball(0.24, toys.paint("#ffe7a0", { glow: 1.5 })), toys.ball(0.24, toys.paint("#4b5060", { rough: 0.3 }))];
  const cord = toys.rod(0.02, 1.2, toys.paint("#ffffff"), [0.3, -0.5, 0]);
  lamp.add(
    lit,
    off,
    toys.rod(0.62, 0.42, toys.paint("#e9b23c", { rough: 0.6, double: true }), [0, 0.18, 0], [0, 0, 0], 0.2),
    toys.rod(0.03, 4, toys.paint("#17181d"), [0, 2.3, 0]),
    cord,
    toys.ball(0.07, toys.paint("#d8453b"), [0.3, -1.12, 0]),
  );
  const [lx, ly] = up ? [0.75, 3.15] : [3.5, 2.55];
  all.add(bed, word, lamp);
  const cap = new Group();
  const green = toys.paint("#2fa866", { rough: 0.75, light: 0.7 });
  cap.position.set(0, 1.22, 0);
  cap.add(
    toys.rod(0.32, 0.62, green, [0.06, 0.3, 0], [0, 0, -0.25], 0.05),
    toys.ring(0.31, 0.07, toys.paint("#ffffff", { rough: 0.8 }), [0, 0.02, 0], [PI / 2, 0, 0]),
    toys.ball(0.1, toys.paint("#ffffff"), [0.15, 0.62, 0]),
  );
  hero.body.add(cap);
  return {
    long: DARK + 3,
    sounds: [
      [0.1, "snore", { until: YAWNS }],
      [YAWNS, "yodel", { volume: 0.25, until: YAWNS + 0.7 }],
      [JUMPS, "whoosh", { volume: 0.6 }],
      [LIES, "boing", { volume: 0.7 }],
      [DARK, "tick"],
      [DARK + 0.35, "aww", { volume: 0.7 }],
      [DARK + 0.7, "cricket", { volume: 0.5 }],
      [DARK + 1.1, "snore"],
    ],
    seen: [[word, DARK + 0.35], [lamp]],
    at(t) {
      const inBed = t > LIES;
      board.position.set(bx, FLOOR + 2.35 * scale, -0.35);
      const deep = face.at(t);
      board.scale.setScalar((up ? 0.8 : 0.94) * (1 + 0.03 * deep));
      board.rotation.set(-0.12, 0, 0.05 + 0.03 * Math.sin((t * PI) / BREATH) + 0.06 * hit(t, LIES, 5) * Math.sin(t * 20));
      bed.cover.scale.y = 1 + 0.045 * deep + 0.12 * hit(t, LIES, 6) * Math.sin((t - LIES) * 22);
      air.at(t, [bx + 0.6, FLOOR + 3, 0.5]);
      const yawn = smooth(t, YAWNS, YAWNS + 0.25) * (1 - smooth(t, YAWNS + 0.75, YAWNS + 0.95));
      cap.visible = t > JUMPS + 0.25;
      hero.crest.visible = !cap.visible;
      if (!inBed) {
        const comes = clamp(t / 0.75);
        const jump = clamp((t - JUMPS) / (LIES - JUMPS));
        const stand = [up ? 1.0 : 3.7, FLOOR, up ? 2.6 : 1.9];
        hero.position.set(
          mix(stand[0] + (1 - comes) * 3.5, hx, jump),
          mix(stand[1] + Math.abs(Math.sin(comes * PI * 4)) * 0.35, FLOOR + 1.35 * scale, jump) + Math.sin(jump * PI) * 1.5,
          mix(stand[2], -0.35, jump),
        );
        hero.rotation.set(0, mix(-0.6, 0, jump), -2 * PI * smooth(jump));
        // It would like to throw, and then it can't help yawning.
        hero.mouth(yawn > 0.3 ? 1 + yawn : 0);
        hero.both(0.12 + yawn * 0.85, 0.1);
        hero.press(-0.16 * yawn + 0.25 * smooth(t, JUMPS - 0.2, JUMPS) * (t < JUMPS ? 1 : 0));
        hero.eyes.shut(Math.max(yawn * 0.95, 0.55 * smooth(t, YAWNS + 0.7, YAWNS + 1)));
        hero.eyes.look(-0.6, 0.2);
      } else {
        const pulls = smooth(t, DARK - 0.4, DARK - 0.15) * (1 - smooth(t, DARK, DARK + 0.3));
        hero.position.set(hx, FLOOR + (1.05 + 0.02 * breath(t + 0.6)) * scale + 0.14 * hit(t, LIES, 5) * Math.sin((t - LIES) * 20), -0.35);
        hero.rotation.set(-0.1, 0, -0.06);
        hero.arm(1, pulls * 0.95, 0.4);
        hero.eyes.shut(t > DARK ? 1.65 : 0.55);
      }
      lamp.position.set(lx, ly + 0.02 * Math.sin(t * 40) * hit(t, DARK, 6), up ? 0.4 : 0.2);
      cord.scale.y = 1.2 + 0.12 * hit(t, DARK, 8);
      const night = t > DARK;
      lit.visible = !night;
      off.visible = night;
      const k = land(t, DARK + 0.35, DARK + 0.6, 0.15);
      word.visible = k > 0.01;
      word.scale.setScalar(Math.max(0.01, k));
      word.position.set(hx - (up ? 0 : 0.1), FLOOR + (up ? 3.55 : 3.7), 0.8);
      return {
        light: night ? { key: 0.75, keyWide: 0.9, exposure: 0.62, tint: [0.78, 0.9, 1.3], tubes: 0.03, people: 0.05 } : { key: 3 },
        shake: 0.35 * hit(t, LIES, 7),
      };
    },
  };
}
