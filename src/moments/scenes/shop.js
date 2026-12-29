/*
 * Three darts at one number, and it stays shut: at night a dart knocks at the door with that number, a light goes on, a hatch opens,
 * and somebody inside says what they think of it. The second time it brings a pizza, which is let in. The third time it takes a run
 * at the door, just as somebody opens it, and finds the way out by itself.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const hops = (t, count) => Math.abs(Math.sin(clamp(t) * count * PI));
const COMES = 0.85;
const KNOCKS = [1.05, 1.5, 1.95];
const [WAKES, OPENS] = [2.45, 3.2];
const [W, H, HATCH] = [1.9, 3.2, 2.36];

// The door with its hatch: 0 in the middle of its threshold.
function doorOf(toys, number) {
  const one = new Group();
  const frame = toys.paint("#f2ead9", { rough: 0.5 });
  const gold = toys.paint("#ffc94d", { metal: 1, rough: 0.2 });
  const green = toys.paint("#2e7d5b", { rough: 0.32 });
  const deep = toys.paint("#08060d", { rough: 0.9, light: 0.1 });
  one.add(
    toys.box(W, H, 0.04, deep, [0, H / 2, 0.02]),
    ...toys.pack([
      toys.box(0.2, H + 0.2, 0.34, frame, [-W / 2 - 0.1, H / 2, 0.1]),
      toys.box(0.2, H + 0.2, 0.34, frame, [W / 2 + 0.1, H / 2, 0.1]),
      toys.box(W + 0.4, 0.2, 0.34, frame, [0, H + 0.1, 0.1]),
      toys.box(W + 1.1, 0.16, 1, toys.paint("#a7adb8", { rough: 0.7 }), [0, 0.02, 0.6]),
    ]),
  );
  const leaf = new Group();
  leaf.position.set(-W / 2, 0.08, 0.16);
  const inner = new Group();
  inner.position.set(W / 2, 0, 0);
  leaf.add(inner);
  const lid = toys.paint("#7d5ba6", { rough: 0.4 });
  const eyes = toys.eyes(0.19, 0.46, { lid });
  eyes.position.set(0, HATCH, 0.1);
  const shutter = toys.brick(1.16, 0.62, 0.08, 0.05, toys.paint("#225f45", { rough: 0.35 }), [0, HATCH, 0.24]);
  inner.add(
    toys.brick(W - 0.05, H - 0.1, 0.14, 0.04, green, [0, H / 2 - 0.04, 0]),
    toys.box(1.06, 0.5, 0.02, deep, [0, HATCH, 0.08]),
    eyes,
    shutter,
    toys.ball(0.1, gold, [W / 2 - 0.24, 1.35, 0.16]),
    toys.brick(0.62, 0.12, 0.05, 0.05, gold, [0, 1.72, 0.09]),
    ...toys.pack([0.5, 1.2].map((y) => toys.brick(1.3, 0.55, 0.05, 0.05, toys.paint("#276b4e", { rough: 0.32 }), [0, y, 0.07]))),
  );
  one.add(leaf);
  // Its number hangs beside it, blue and white, as at every house.
  const plaque = new Group();
  const sign = toys.sign(String(number), 0.5, toys.paint("#ffffff", { rough: 0.4, glow: 0.3 }));
  sign.position.z = 0.07;
  plaque.add(toys.brick(0.96, 0.74, 0.1, 0.1, toys.paint("#2f55b5", { rough: 0.25 }), [0, 0, 0]), sign);
  one.add(plaque);
  one.plaque = plaque;
  one.eyes = eyes;
  one.open = (wide) => (leaf.rotation.y = -wide * 1.9);
  one.hatch = (wide) => {
    shutter.position.x = wide * 0.62;
    shutter.scale.x = 1 - wide * 0.86;
    eyes.visible = wide > 0.1;
  };
  return one;
}

// A window, dark or lit, that somebody can fall through.
function windowOf(toys) {
  const one = new Group();
  const white = toys.paint("#f7f4ec", { rough: 0.5 });
  const pane = (color, glow) => toys.box(1.9, 1.7, 0.04, toys.paint(color, { rough: 0.15, light: 0.8, glow }), [0, 0, 0.03]);
  const [dark, lit, hole] = [pane("#26344f", 0), pane("#ffcf70", 0.95), pane("#050308", 0)];
  const cross = new Group();
  cross.add(toys.box(0.1, 1.7, 0.08, white, [0, 0, 0.08]), toys.box(1.9, 0.1, 0.08, white, [0, 0, 0.08]));
  one.add(
    ...[dark, lit, hole, cross],
    ...toys.pack([
      ...[-1, 1].flatMap((side) => [toys.box(0.14, 1.98, 0.24, white, [side * 1.02, 0, 0.06]), toys.box(2.18, 0.14, 0.24, white, [0, side * 0.92, 0.06])]),
      toys.box(2.5, 0.12, 0.5, white, [0, -1.02, 0.16]),
    ]),
  );
  one.light = (on, broken) => {
    [dark.visible, lit.visible, hole.visible, cross.visible] = [!on && !broken, on && !broken, broken, !broken];
  };
  return one;
}

export function shop({ d, toys, all, board, darts, value, up, own, round, say }) {
  const number = value ?? (Number(darts.at(-1)?.bed?.replace(/\D/g, "")) || 25);
  const [size, high] = up ? [1.05, 2.05] : [1.3, 1.62];
  const wall = toys.paint("#6f83ad", { rough: 0.85, light: 0.45 });
  const door = doorOf(toys, number);
  const [dx, wx, wy] = up ? [-0.42, 0.1, FLOOR + 5] : [-0.7, 2.75, FLOOR + 2.15];
  door.position.set(dx, FLOOR, 0);
  door.plaque.position.set(up ? 1.62 : -1.75, high + 0.6, 0.12);
  const window = windowOf(toys);
  window.position.set(wx, wy, 0);
  const lamp = toys.ball(0.2, toys.paint("#ffdf8a", { glow: 1.4 }), [dx, FLOOR + H + 0.62, 0.42]);
  const unlit = toys.ball(0.2, toys.paint("#5c6275", { rough: 0.2 }), [dx, FLOOR + H + 0.62, 0.42]);
  const [left, right, top] = up ? [-2.3, 2.3, 6.7] : [-3.9, 4.6, 4.5];
  const bush = toys.paint("#2f7a3c", { rough: 0.8, light: 0.6 });
  const eaves = toys.box(right - left + 0.9, 0.3, 1.3, toys.paint("#8e3329", { rough: 0.6 }), [(left + right) / 2, FLOOR + top, 0.2], [0.35, 0, 0]);
  const house = new Group();
  house.add(
    window,
    lamp,
    unlit,
    eaves,
    toys.box(right - left, top, 0.3, wall, [(left + right) / 2, FLOOR + top / 2, -0.16]),
    ...toys.pack(
      (up ? [[1.5, 0.5], [2, 0.42]] : [[1.5, 0.42], [2.1, 0.55], [2.8, 0.5], [3.5, 0.58], [4.2, 0.46], [-3, 0.5], [-3.6, 0.6]]).map(([x, r]) => toys.ball(r, bush, [x, FLOOR + r * 0.7, 0.5], [1.15, 1, 0.8])), // prettier-ignore
    ),
  );
  all.add(door, house);
  board.position.y = -14;
  const hero = pfeil(toys, own);
  hero.scale.setScalar(size);
  all.add(hero);
  const stage = { d, toys, all, up, say, door, window, hero, size, dx, wx, wy };
  const { at, seen = [], sounds, ...made } = [refuses, takes, runs][round - 1](stage);
  return {
    colors: ["#ffcf70", "#2f55b5"],
    low: 0,
    camera: { from: [-0.4, 0.35, 12.4], to: [0.1, 0.35, 0], fov: 28 },
    high: { from: [0.3, 1.5, 13.4], to: [0, 1.45, 0], fov: 28 },
    light: { cool: 0.4, key: 2.1, keyWide: 0.7, words: 0, wall: 0.2, burst: 0, beams: 0.12, tubes: 0.35, people: 0.35, wild: 0.1 },
    ...made,
    sounds: [[0.05, "walk", { volume: 0.35 }], ...sounds],
    // From close by, only the door counts, and who stands before it.
    seen: [[board], [house, 0, made.close ?? Infinity], ...seen],
    at(t) {
      const lit = t > WAKES;
      window.light(lit, false);
      lamp.visible = lit;
      unlit.visible = !lit;
      door.open(0);
      door.hatch(0);
      return { ...at(t), light: { key: lit ? 3.3 : 1.5, exposure: lit ? 1.05 : 0.72 } };
    },
  };
}

// It comes to the door and knocks, with `busy` hands or without.
function knocks({ hero, up, dx }, t, busy = false) {
  const k = clamp(t / COMES);
  hero.position.set(dx + (up ? 1.05 : 1.75) + (1 - k) * (up ? 3 : 6), FLOOR + hops(k, 4) * 0.4, 1.35);
  hero.rotation.set(0, -0.85, 0);
  const raps = KNOCKS.reduce((sum, one) => sum + hit(t, one, 11) * (t < one + 0.4 ? 1 : 0), 0);
  hero.arm(0, 0.42, busy ? 1.2 : 0.5 + raps * 0.8);
  hero.arm(1, 0.1, busy ? 1.2 : 0);
  hero.body.rotation.z = raps * 0.07;
  hero.press(0.14 * hit(t, COMES, 8));
  hero.eyes.look(-0.6, 0.35);
  hero.eyes.shut(0);
  hero.mouth(0);
}
const raps = [...KNOCKS.map((one) => [one, "knock"]), [WAKES, "tick"]];
// The picture from close by, once the hatch is open.
const closer = ({ up, dx }, t, since) => {
  if (t < since) return { shot: 0 };
  const near = (t - since) * 0.09;
  return up
    ? { shot: 1, from: [dx + 0.9, 0.75, 10 - near], to: [dx + 0.42, 0.85, 0] }
    : { shot: 1, from: [dx + 1.5, 0.45, 8.4 - near], to: [dx + 0.85, 0.52, 0] };
};
const words = (toys, up, text, lean) => bubble(toys, text, { ...(up ? { w: 2.5, h: 1.05 } : { w: 2.9, h: 1.15 }), lean });

// Nobody here wants any darts.
function refuses(stage) {
  const { toys, all, up, say, door, hero, dx } = stage;
  const talk = words(toys, up, say("shop_1"), up ? 0.12 : 0.5);
  talk.position.set(dx + 0.15, FLOOR + HATCH + 0.44, 1.3);
  all.add(talk);
  const SHUTS = OPENS + 2.15;
  return {
    long: SHUTS + 0.9,
    close: OPENS - 0.12,
    sounds: [...raps, [OPENS, "squeak"], [OPENS + 0.55, "laugh", { volume: 0.6 }], [SHUTS, "thud"], [SHUTS + 0.2, "aww", { volume: 0.6 }]],
    seen: [[talk, OPENS + 0.4, SHUTS]],
    at(t) {
      knocks(stage, t);
      const wide = out(t, OPENS, OPENS + 0.14) * (1 - into(t, SHUTS - 0.1, SHUTS));
      door.hatch(wide);
      // Eyes that have been asleep.
      door.eyes.shut(mix(0.95, 0.42, smooth(t, OPENS + 0.1, OPENS + 0.3)) + 0.5 * hit(t, OPENS + 1.3, 10), 0.35);
      door.eyes.look(0.5, -0.3);
      const k = land(t, OPENS + 0.3, OPENS + 0.55, 0.2) * (1 - smooth(t, SHUTS - 0.08, SHUTS));
      talk.visible = k > 0.01;
      talk.scale.setScalar(Math.max(0.01, k));
      const said = smooth(t, OPENS + 0.6, OPENS + 0.9);
      hero.mouth(t > OPENS && t < OPENS + 1.2 ? 1 : 0);
      hero.sulk(t > SHUTS);
      hero.eyes.shut(0.45 * said * smooth(t, SHUTS, SHUTS + 0.2), 0.4);
      hero.press(0.12 * smooth(t, SHUTS, SHUTS + 0.3));
      hero.crest.rotation.z = -0.3 * hit(t, SHUTS, 5) * Math.cos(t * 22);
      return { ...closer(stage, t, OPENS - 0.12), shake: 0.5 * hit(t, SHUTS, 8) };
    },
  };
}

// A pizza is another matter.
function takes(stage) {
  const { toys, all, up, say, door, hero, size, dx } = stage;
  const [GRABS, SHUTS, PEEKS] = [OPENS + 0.35, OPENS + 0.75, OPENS + 1.25];
  const talk = words(toys, up, say("shop_2"), up ? 0.12 : 0.5);
  talk.position.set(dx + 0.15, FLOOR + HATCH + 0.44, 1.3);
  const pizza = new Group();
  const card = toys.paint("#ecd9b0", { rough: 0.8 });
  const smell = [0, 1, 2].map((n) => toys.pill(0.035, 0.24, toys.paint("#ffffff", { rough: 0.9, glow: 0.2, clear: 0.6 }), [(n - 1) * 0.26, 0.3, 0]));
  pizza.add(
    toys.brick(1.15, 1.15, 0.2, 0.06, card, [0, 0, 0], [PI / 2, 0, 0]),
    toys.rod(0.36, 0.02, toys.paint("#d93a2b", { rough: 0.5 }), [0, 0.11, 0]),
    ...smell,
  );
  const red = toys.paint("#d93a2b", { rough: 0.35 });
  hero.body.add(toys.ball(0.35, red, [0, 1.2, 0], [1, 0.72, 1]), toys.brick(0.44, 0.5, 0.05, 0.18, red, [0, 1.2, 0.38], [PI / 2 - 0.12, 0, 0]));
  hero.crest.visible = false;
  // Whoever lives there has long arms.
  const arm = new Group();
  const hand = toys.paint("#ffffff", { rough: 0.35 });
  arm.add(
    toys.rod(0.12, 2, toys.paint("#7d5ba6", { rough: 0.5 }), [-1, 0, 0], [0, 0, PI / 2]),
    toys.ball(0.2, hand),
    ...[-1, 0, 1].map((n) => toys.pill(0.06, 0.2, hand, [0.2, n * 0.11, 0], [0, 0, PI / 2])),
  );
  all.add(talk, pizza, arm);
  return {
    long: PEEKS + 2.6,
    close: PEEKS - 0.12,
    sounds: [
      ...raps,
      [OPENS, "squeak"],
      [GRABS, "whoosh", { volume: 0.7 }],
      [SHUTS, "thud"],
      [PEEKS, "squeak"],
      ...[0.75, 1.05, 1.35].map((after) => [PEEKS + after, "knock", { volume: 0.45 }]),
      [PEEKS + 0.6, "laugh"],
      [PEEKS + 1.8, "burp"],
    ],
    seen: [[talk, PEEKS + 0.4], [pizza, 0.6, SHUTS], [arm]],
    at(t) {
      knocks(stage, t, true);
      // The hand comes out, takes the box, and is gone.
      const reach = out(t, OPENS + 0.12, GRABS) * (1 - into(t, GRABS + 0.08, SHUTS - 0.08));
      door.open(0.62 * out(t, OPENS, OPENS + 0.18) * (1 - into(t, SHUTS - 0.12, SHUTS)));
      const held = [hero.position.x - 0.42 * size, FLOOR + 0.62 * size + (hero.position.y - FLOOR), hero.position.z + 0.72 * size];
      const home = [dx + 0.1, FLOOR + 1.25, 0.1];
      const goes = into(t, GRABS + 0.08, SHUTS - 0.08);
      pizza.visible = t < SHUTS - 0.08;
      pizza.position.set(...held.map((one, axis) => mix(one, home[axis], goes)));
      pizza.rotation.set(0.12, -0.5, goes * 0.5);
      pizza.scale.setScalar(size * 0.82);
      smell.forEach((one, n) => (one.position.y = 0.32 + 0.09 * Math.sin(t * 5 + n * 2)));
      arm.visible = reach > 0.02 && t < SHUTS - 0.05;
      arm.position.set(...home.map((one, axis) => mix(one, held[axis] + [-0.45, 0.05, 0.1][axis], reach)));
      arm.rotation.set(0, up ? -1.15 : -0.8, 0);
      const wide = out(t, PEEKS, PEEKS + 0.14);
      door.hatch(wide);
      // It says so with its mouth full.
      door.eyes.shut(0.3 + 0.25 * Math.max(0, Math.sin((t - PEEKS) * 10.5)), -0.25);
      door.eyes.look(0.5, -0.3);
      const k = land(t, PEEKS + 0.3, PEEKS + 0.55, 0.2);
      talk.visible = k > 0.01;
      talk.scale.setScalar(Math.max(0.01, k));
      const empty = smooth(t, GRABS + 0.1, SHUTS);
      hero.both(mix(0.1, 0.3, empty), 1.2 * (1 - empty * 0.65));
      hero.mouth(t > GRABS ? 1 : 0);
      hero.eyes.look(-0.6, mix(0.35, t < PEEKS ? -0.4 : 0.5, empty));
      hero.eyes.shut(0.35 * smooth(t, PEEKS + 0.8, PEEKS + 1.1), 0.4);
      hero.crest.rotation.z = 0;
      return { ...closer(stage, t, PEEKS - 0.12), shake: 0.4 * hit(t, SHUTS, 8) };
    },
  };
}

// The door gives way, though not as it thought.
function runs(stage) {
  const { d, toys, all, up, say, door, window, hero, size, dx, wx, wy } = stage;
  const [STARTS, IN, CRASH, OUT] = [1.45, 2.65, 3.15, 4.15];
  const note = placard(toys, say("shop_3"), up ? { w: 2.7, h: 1.1 } : { w: 3, h: 1.2 });
  const helmet = toys.paint("#ffc22e", { rough: 0.2 });
  hero.body.add(toys.ball(0.36, helmet, [0, 1.16, 0], [1, 0.8, 1]), toys.ring(0.35, 0.05, helmet, [0, 1.12, 0], [PI / 2, 0, 0]));
  hero.crest.visible = false;
  const glass = toys.paint("#bfe6ff", { rough: 0.05, light: 1.6, glow: 0.2 });
  const shards = Array.from({ length: 16 }, (_, n) => {
    const one = toys.slab(`shard${n % 3}`, 0.03, 0.004, (s) => [[-0.16, -0.12], [0.2, -0.05], [0.02 + (n % 3) * 0.05, 0.22]].forEach(([x, y], k) => (k ? s.lineTo(x, y) : s.moveTo(x, y))), glass); // prettier-ignore
    one.way = [((n * 0.618) % 1) * 2 - 1, ((n * 0.367) % 1) * 1.5 - 0.3, 0.5 + ((n * 0.271) % 1)];
    return one;
  });
  // The one who opens is as helpful as can be, for once.
  const eyes = toys.eyes(0.2, 0.48, { lid: toys.paint("#7d5ba6", { rough: 0.4 }) });
  all.add(note, eyes, ...shards);
  const from = up ? [1.1, 6.6] : [1.6, 7.4];
  const dust = d.set.more.burst(wx, wy, 0.3, { fast: 5, wide: 2, fall: 6, life: 0.8, way: [0, 0.4, 1], heat: 0.2, power: 0.9, size: 0.7 });
  return {
    long: OUT + 2.7,
    sounds: [
      [0.75, "motor", { volume: 0.35, until: STARTS }],
      [STARTS, "gallop", { until: IN }],
      [IN - 0.35, "squeak"],
      [CRASH, "crack"],
      [CRASH + 0.25, "clink"],
      [CRASH + 0.45, "thud"],
      [CRASH + 0.7, "moo", { volume: 0.5 }],
      [OUT, "crack"],
      [OUT, "boom", { volume: 0.7 }],
      [OUT + 0.85, "boing"],
      [OUT + 1.1, "laugh"],
    ],
    seen: [[note, OUT + 0.9], [eyes], ...shards.map((one) => [one]), [hero, OUT + 0.4]],
    at(t) {
      const lit = t > 0.9;
      const broken = t > OUT;
      // It paws the ground, and off it goes, past us and into the dark.
      const run = into(t, STARTS, IN, 1.6);
      const flies = clamp((t - OUT) / 0.75);
      if (t < OUT) {
        hero.visible = t < IN + 0.06;
        hero.position.set(
          mix(from[0], dx, run),
          FLOOR + (t > STARTS ? hops((t - STARTS) / (IN - STARTS), 5) * 0.28 : hops(t / 0.5, 1) * 0.3),
          mix(from[1], -0.2, run),
        );
        hero.rotation.set(0.35 * smooth(t, STARTS - 0.1, STARTS + 0.1), PI - 0.35 * (1 - run) + (t < 0.7 ? -1.2 * (1 - smooth(t, 0.45, 0.7)) : 0), 0);
        hero.body.rotation.x = 0;
        hero.press(t < STARTS ? 0.22 * smooth(t, 0.8, STARTS - 0.1) : 0);
        hero.both(0.2, t > STARTS ? Math.sin(t * 26) : 0.3);
        hero.mouth(0);
      } else {
        // And out again, where nobody waited for it.
        const lands = up ? [0.55, FLOOR, 2.9] : [wx - 1.4, FLOOR, 2.6];
        hero.visible = true;
        hero.position.set(mix(wx, lands[0], flies), mix(wy - 0.6, FLOOR, flies ** 2) + Math.sin(flies * PI) * 0.7, mix(0, lands[2], flies));
        hero.rotation.set(-0.2 + flies * 0.2, -0.15, -2 * PI * out(flies, 0, 1, 1.4));
        hero.press(0.4 * hit(t, OUT + 0.75, 7) - (flies < 1 ? 0.15 : 0));
        hero.both(flies < 1 ? 1 : 0.15, 0.2);
        hero.mouth(1);
        hero.eyes.look(flies < 1 ? 0 : 0.4, flies < 1 ? 0.3 : 0.7);
        hero.eyes.shut(flies < 1 ? 0 : 0.5, 0.3);
        hero.rotation.z += flies < 1 ? 0 : 0.1 * Math.sin((t - OUT) * 7) * hit(t, OUT + 0.75, 1.4);
      }
      window.light(lit, broken);
      door.open(out(t, IN - 0.38, IN - 0.1) * 0.95);
      const looks = smooth(t, IN + 0.1, IN + 0.35);
      eyes.visible = looks > 0.02;
      eyes.position.set(dx + mix(0.3, -0.1, looks), FLOOR + 2.1, 0.2);
      eyes.look(t > OUT ? (up ? 0 : 1) : 0.6, t > OUT && up ? 1 : 0);
      eyes.shut(0.12 + 0.5 * hit(t, CRASH, 8) + 0.5 * hit(t, OUT, 8));
      const gone = t - OUT;
      shards.forEach((one, n) => {
        const [x, y, z] = one.way;
        one.visible = gone > 0 && gone < 1.7;
        one.position.set(wx + x * (0.7 + gone * 1.7), Math.max(FLOOR + 0.05, wy + y * (0.5 + gone * 2.2) - 4.4 * gone * gone), 0.2 + z * gone * 3.4);
        one.rotation.set(gone * (4 + n), n, gone * (3 + (n % 5)));
      });
      dust.at(gone);
      const swings = 1 - Math.exp(-Math.max(0, gone - 0.85) * 6) * Math.cos(Math.max(0, gone - 0.85) * 13);
      note.visible = gone > 0.85;
      note.position.set(wx - (up ? 0.1 : 0.05), wy + (up ? 0 : 0.35), 0.55);
      note.rotation.z = -0.5 * (1 - swings) - 0.05;
      note.scale.setScalar(Math.max(0.01, Math.min(1, swings * 1.02)));
      const inside = t > CRASH && t < OUT ? hit(t, CRASH, 6) + hit(t, CRASH + 0.45, 6) + hit(t, CRASH + 0.75, 6) : 0;
      door.position.y = FLOOR + 0.03 * inside * Math.sin(t * 60);
      const near = smooth(t, IN, OUT - 0.1);
      return {
        ...(up
          ? { from: [0.3, mix(1.1, 1.7, near), 13.4], to: [0, mix(1.1, 1.6, near), 0] }
          : { from: [mix(-0.4, 1.4, near), 0.35, mix(12.8, 11.2, near)], to: [mix(0.4, 1.5, near), 0.35, 0] }),
        shake: 0.6 * inside + 0.9 * hit(t, OUT, 5),
        shock: OUT,
      };
    },
  };
}
