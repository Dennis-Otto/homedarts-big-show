/*
 * The lead, after three visits behind: a race. The cars of the others break down right before the line, and past them creeps the
 * player, on a snail. The second time the snail has a rocket, and the third time it wins from far behind, by an eye.
 *
 * The race goes to the right; on an upright screen it comes towards us. `road` has the way as its x, so both are one race.
 */
import { Group } from "three";
import { cloud, pfeil, plate, snail as snailOf, wheel } from "../../engine/cast.js";
import { clamp, FLOOR, hit, mix, out, smooth, span } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const PAINTS = ["#3b82ff", "#2fb344", "#b04bff"];
const BREAKS = 1.3; // when the cars break down
const short = (name) => ([...name].length > 11 ? `${[...name].slice(0, 10).join("")}…` : name);

// A racing car of the others, with its name where one reads it.
function racer(toys, name, color, up) {
  const one = new Group();
  const paint = toys.paint(color, { rough: 0.16, light: 1.1 });
  const wheels = [
    [-1.05, 0.66],
    [1.15, 0.66],
    [-1.05, -0.66],
    [1.15, -0.66],
  ].map(([x, z]) => {
    const made = wheel(toys, 0.4, [x, 0.4, z]);
    const [tyre, ...inner] = made.children;
    made.clear().add(tyre, ...toys.pack(inner, false));
    return made;
  });
  const hood = new Group();
  hood.position.set(0.5, 0.98, 0);
  hood.add(toys.brick(1.2, 0.1, 1.1, 0.04, paint, [0.6, 0, 0], undefined, 0.03));
  const driver = pfeil(toys, { hair: color, hat: "cap" });
  driver.traverse((part) => (part.castShadow = false));
  driver.position.set(-0.3, 0.55, 0);
  driver.rotation.y = up ? 1.35 : 0.5;
  const sign = plate(toys, name, { w: 1.7, h: 0.56, color: "#ffffff", size: Math.min(0.6, 4.6 / [...name].length / 1.05) });
  if (up) {
    sign.position.set(1.78, 0.4, 0);
    sign.rotation.y = Math.PI / 2;
  } else sign.position.set(0, 0.5, 0.74);
  const puffs = [0, 1, 2].map(() => {
    const puff = new Group();
    puff.add(...toys.pack(cloud(toys).children, false));
    one.add(puff);
    return puff;
  });
  one.add(
    ...wheels,
    toys.brick(3.5, 0.62, 1.4, 0.28, paint, [0, 0.66, 0], undefined, 0.16),
    toys.brick(0.3, 0.12, 1.6, 0.05, paint, [-1.7, 1.3, 0]),
    hood,
    driver,
    sign,
  );
  for (const z of [-0.5, 0.5]) one.add(toys.box(0.08, 0.4, 0.08, toys.paint("#17181d"), [-1.66, 1.1, z]));
  one.move = (t, x, looks) => {
    const gone = t - BREAKS;
    one.position.x = x;
    one.position.y = Math.abs(wave(t, 31)) * 0.03 * (gone < 0 ? 1 : 0);
    // A last jolt, and then it lies there.
    one.rotation.z = gone < 0 ? 0.03 : -0.07 * hit(gone, 0, 5) * Math.cos(gone * 22);
    for (const each of wheels) each.rotation.z = -x * 2.4;
    hood.rotation.z = gone < 0 ? 0 : (up ? 0.5 : 0.95) * clamp(gone / 0.12) * (1 - 0.25 * hit(gone, 0.12, 5) * Math.cos((gone - 0.12) * 18));
    puffs.forEach((puff, n) => {
      const k = gone < 0 ? 0 : (gone * 0.75 + n / 3) % 1;
      puff.visible = gone > 0.05 && k > 0.02 && gone * 0.75 + n / 3 > n / 3;
      puff.position.set(1 - k * 0.5, 1.15 + k * 1.5, 0);
      puff.scale.setScalar((0.1 + 0.36 * k) * (k > 0.8 ? (1 - k) * 5 : 1) + 0.001);
    });
    driver.arm(0, gone < 0 ? 0.35 : 0.9, gone < 0 ? 1.1 : 0.2);
    driver.arm(1, gone < 0 ? 0.35 : 0.9, gone < 0 ? 1.1 : 0.2);
    driver.mouth(gone < 0 ? 0 : 1);
    driver.eyes.look(looks, gone < 0 ? 0.1 : -0.25);
    driver.eyes.shut(0.9 * hit(t, BREAKS + 0.7, 9));
  };
  return one;
}

const flame = (s) => {
  s.moveTo(0, 0);
  s.bezierCurveTo(-0.3, 0.02, -0.34, 0.3, -0.2, 0.52);
  s.quadraticCurveTo(-0.17, 0.4, -0.08, 0.36);
  s.quadraticCurveTo(-0.16, 0.7, 0.04, 1);
  s.quadraticCurveTo(0.06, 0.72, 0.16, 0.56);
  s.quadraticCurveTo(0.2, 0.62, 0.24, 0.7);
  s.bezierCurveTo(0.38, 0.36, 0.3, 0.02, 0, 0);
};
// A rocket behind the house of the snail; `burns` from 0 to 1.
function rocketOf(toys) {
  const one = new Group();
  const red = toys.paint("#e8332a", { rough: 0.2 });
  const white = toys.paint("#f1f4f9", { rough: 0.2 });
  const side = [0, 0, Math.PI / 2];
  const fire = new Group();
  const [orange, yellow] = [toys.paint("#f4500a", { rough: 0.4, glow: 0.6 }), toys.paint("#ffb91f", { rough: 0.4, glow: 0.6 })];
  for (const turn of [0, Math.PI / 2]) {
    const outer = toys.slab("blast", 0.1, 0.03, flame, orange, [0, 0, 0], [turn, 0, Math.PI / 2, "ZXY"]);
    const inner = toys.slab("blast", 0.16, 0.03, flame, yellow, [0, 0, 0], [turn, 0, Math.PI / 2, "ZXY"]);
    inner.scale.set(0.55, 0.6, 1.4);
    fire.add(outer, inner);
  }
  fire.position.x = -0.85;
  one.add(
    toys.rod(0.3, 1.3, white, [0, 0, 0], side),
    toys.turned(
      "rocket",
      [
        [0.3, 0],
        [0.2, 0.32],
        [0, 0.55],
      ],
      red,
      [0.65, 0, 0],
      [0, 0, -Math.PI / 2],
    ),
    toys.rod(0.32, 0.2, red, [-0.1, 0, 0], side),
    toys.rod(0.38, 0.26, toys.paint("#6a7080", { metal: 1, rough: 0.3 }), [-0.75, 0, 0], side, 0.24),
    fire,
  );
  one.burn = (t, power) => {
    fire.visible = power > 0.01;
    fire.scale.set(
      (3.4 + wave(t, 31) * 0.35 + wave(t, 19) * 0.25) * power + 0.001,
      (2.1 + wave(t, 23) * 0.2) * power + 0.001,
      (2.1 + wave(t, 27) * 0.2) * power + 0.001,
    );
  };
  return one;
}

// The finish: a line of squares on the road, and more of them above it.
function finish(toys, up) {
  const one = new Group();
  const tones = [toys.paint("#ffffff", { rough: 0.5 }), toys.paint("#101116", { rough: 0.5 })];
  const red = toys.paint("#e8332a", { rough: 0.25 });
  const squares = [];
  for (let n = 0; n < 11; n += 1) for (const k of [0, 1]) squares.push(toys.box(0.36, 0.02, 0.36, tones[(n + k) % 2], [k * 0.36 - 0.18, 0.03, n * 0.36 - 0.5]));
  one.add(...toys.pack(squares, false));
  const banner = new Group();
  const high = up ? 4.8 : 3.3;
  const [columns, wide] = up ? [11, 0.36] : [6, 0.34];
  const black = Array.from({ length: columns }, (_, n) => toys.box(wide, wide, 0.13, tones[1], [(n - (columns - 1) / 2) * wide, ((n + 1) % 2) * wide, 0]));
  banner.add(toys.box(columns * wide, wide * 2, 0.12, tones[0], [0, wide / 2, 0]), ...toys.pack(black, false));
  if (up) banner.rotation.y = Math.PI / 2;
  banner.position.set(0, up ? 4.5 : 3.1, up ? 1.3 : -0.75);
  one.add(banner);
  for (const z of up ? [-0.7, 3.3] : [-0.85]) one.add(toys.rod(0.09, high, red, [0, high / 2, z]));
  return one;
}

export function overtake({ d, toys, all, board, own, up, round, say, name }) {
  const others = (d.model?.sides ?? [])
    .map((side) => side.name)
    .filter((one) => one !== name)
    .slice(0, up ? 2 : 3);
  const [rocket, looks] = [round === 2, round > 2];
  const road = new Group();
  road.position.set(up ? 1.3 : 0, FLOOR, 0);
  if (up) road.rotation.y = -Math.PI / 2;
  const GOAL = up ? 2.1 : 3.6;
  const size = 0.72;
  const grey = toys.paint("#2b2f3a", { rough: 0.85, light: 0.5 });
  const white = toys.paint("#ffffff", { rough: 0.6 });
  road.add(toys.box(40, 0.02, 4.3, grey, [0, 0.01, 1.3]));
  for (const z of [-0.72, 3.32]) road.add(toys.box(40, 0.02, 0.09, white, [0, 0.022, z]));
  const dashes = Array.from({ length: 16 }, (_, n) => toys.box(0.8, 0.02, 0.09, white, [n * 1.8 - 14, 0.022, 1.3]));
  road.add(...toys.pack(dashes, false));
  const gate = finish(toys, up);
  gate.position.x = GOAL;
  // The first car stands right before the line, and the others behind it.
  const cars = (others.length ? others : ["…"]).map((one, n) => {
    const car = racer(toys, short(one), PAINTS[n], up);
    car.scale.setScalar(size);
    car.position.z = up ? n * 1.2 - 0.12 : 0.25;
    car.stands = GOAL - 1.75 - n * (up ? 3 : 2.75);
    road.add(car);
    return car;
  });
  const { one: snail, stalks, eyes } = snailOf(toys);
  snail.scale.setScalar(0.86);
  snail.position.z = 2.35;
  const rider = pfeil(toys, own);
  rider.position.set(-0.25, 1.92, 0);
  rider.rotation.y = up ? 1.35 : 0.5;
  snail.add(rider);
  const engine = rocketOf(toys);
  engine.position.set(-1.55, 1.25, 0);
  engine.visible = rocket;
  snail.add(engine);
  // The eye that wins: on a stalk as long as it takes.
  const far = new Group();
  const skin = toys.paint("#e2b070", { rough: 0.25 });
  const stalk = toys.rod(0.055, 1, skin, [0, 0, 0], [0, 0, Math.PI / 2]);
  const eye = toys.eyes(0.17, 0.001, { lid: skin });
  eye.children[1].visible = false;
  eye.rotation.y = up ? 1.35 : 0.6;
  far.add(stalk, eye);
  road.add(gate, snail, far);
  all.add(road);
  // There the race comes from behind, below the board.
  if (up) board.position.set(0.2, 4.4, -10);

  // How the snail goes: from where to where, from when until when, and in how many steps.
  const NOSE = 1.5 * 0.86;
  const start = up ? -9 : -7.2;
  const behind = Math.min(GOAL - 1.75 - (cars.length - 1) * (up ? 3 : 2.75) - (up ? 2.2 : 1.6), GOAL - 5.5);
  const middle = GOAL - 5;
  const past = GOAL + 0.55;
  const legs = looks
    ? [[start, behind, 1.5, 2.6, 3]]
    : rocket
      ? [
          [start, middle, 1.3, 2.45, 4],
          [middle, past, 3.3, 4.5, 4],
        ]
      : [[start, past, 1.5, 4, 8]];
  // What it wins with is over the line then.
  const WINS = looks ? 3.75 : rocket ? 4.2 : 3.7;
  const FIRES = 3.05;
  const PHOTO = WINS + 0.12;
  const at = (t) => {
    const leg = legs.findLast(([, , from]) => t >= from) ?? legs[0];
    const [from, to, begins, ends, steps] = leg;
    const k = span(t, begins, ends) * steps;
    const [whole, part] = [Math.floor(k), k % 1];
    return { x: mix(from, to, (whole + smooth(part)) / steps), stretch: k < steps ? Math.sin(part * Math.PI) : 0 };
  };
  const squeaks = legs.flatMap(([, , begins, ends, steps]) =>
    Array.from({ length: steps }, (_, n) => [mix(begins, ends, (n + 0.2) / steps), "squeak", { volume: 0.35 }]),
  );
  return {
    long: PHOTO + 2.5,
    colors: ["#ffd23f", "#2b5cff"],
    light: { wall: 0.45 },
    sounds: [
      [0, "motor"],
      [BREAKS, "rattle"],
      [BREAKS + 0.05, "pfff", { volume: 0.7 }],
      ...squeaks.filter(([time]) => time < WINS),
      ...(rocket
        ? [
            [2.5, "tick", { volume: 0.7 }],
            [FIRES, "fire"],
            [FIRES, "boom", { volume: 0.5 }],
          ]
        : []),
      ...(looks ? [[2.95, "up"]] : []),
      [WINS, "ping"],
      [PHOTO + 0.15, "laugh"],
    ],
    seen: [
      [board],
      [road],
      ...cars.map((one) => [one, BREAKS - 0.2, WINS]),
      [gate, 0, looks ? Infinity : WINS],
      [snail, legs[0][2] + 0.7, looks ? Infinity : WINS],
      ...(looks ? [[far, 3]] : [[snail, PHOTO]]),
    ],
    camera: { from: [0.4, 0.2, 13], to: [0, -0.2, 0], fov: 28 },
    high: { from: [0.6, 3.6, 13], to: [0, -0.3, 0], fov: 28 },
    at(t) {
      const now = at(t);
      cars.forEach((one, n) =>
        one.move(t, one.stands - 11 * (1 - out(t, -0.1 - n * 0.05, BREAKS, 1.7)), clamp((now.x + (looks ? 0 : 1) - one.stands) * 0.4, -1, 1)),
      );
      const flat = now.stretch;
      snail.position.x = now.x;
      snail.scale.set(0.86 * (1 + 0.1 * flat), 0.86 * (1 - 0.07 * flat), 0.86);
      stalks.forEach((one, n) => (one.rotation.z = -0.25 + wave(t, 3, n) * 0.1 - flat * 0.15));
      const proud = t > PHOTO;
      for (const one of eyes) {
        one.look(0.2, 0);
        one.shut(proud ? 0.2 : 0.55);
      }
      const burns = rocket ? clamp((t - FIRES) / 0.08) : 0;
      engine.burn(t, burns);
      // The rider: calm before, and very happy behind the line.
      rider.both(proud ? 0.95 + wave(t, 12) * 0.06 : burns ? 0.75 : 0.2, 0);
      rider.mouth(burns && !proud ? 1 : 0);
      rider.eyes.look(burns && !proud ? 0.4 : 0.3, 0);
      rider.body.rotation.z = burns && !proud ? 0.2 : 0;
      // One eye goes ahead.
      const goes = looks ? out(t, 2.95, WINS, 2.2) : 0;
      far.visible = goes > 0;
      stalks[0].visible = !far.visible;
      const [ex, ey] = [now.x + 1.5 * 0.86, 1.42 * 0.86];
      const long = goes * (GOAL + (up ? 1.1 : 0.45) - ex);
      far.position.set(ex, ey, 2.35 + 0.17);
      // Upright, one sees it over the line only close to the road.
      far.rotation.z = up ? -Math.atan2(0.85 * goes, long + 0.1) : 0;
      stalk.scale.y = long + 0.001;
      stalk.position.x = long / 2;
      eye.position.set(long, 0.03, 0);
      eye.look(0.2, 0);
      eye.shut(0.9 * hit(t, PHOTO + 0.7, 9));
      // The photo of the finish: one flash, and what decided it from close by.
      const flash = t >= WINS && t < PHOTO;
      const [px, pz] = up ? [-1.05, GOAL] : [GOAL, 2.35];
      const close =
        t < PHOTO || looks
          ? {}
          : up
            ? { from: [px + 2.4, FLOOR + 2.2, pz + 6.6], to: [px, FLOOR + 1.6, pz - 0.6] }
            : { from: [px + 2.6, FLOOR + 1.1, pz + 6.4], to: [px - 0.35, FLOOR + 1.55, pz - 0.6] };
      return {
        shot: t < PHOTO ? 0 : 1,
        shake: 0.3 * hit(t, BREAKS, 6) + (burns && !proud ? 0.22 : 0),
        pace: t < PHOTO + 0.1 ? 60 : 10,
        light: flash ? { white: 0.8 } : {},
        title: proud ? { text: say(`overtake_${round}`), below: name } : null,
        ...close,
      };
    },
  };
}
