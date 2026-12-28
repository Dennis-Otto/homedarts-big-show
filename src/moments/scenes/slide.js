/*
 * Each dart counts less than the one before: the three numbers go down a slide, and the last one gets stuck. The second time there
 * is water, and the smallest of them makes the biggest splash. The third time the last one jumps, off a ski jump and before a jury.
 */
import { Group, InstancedMesh, Object3D, SphereGeometry } from "three";
import { pfeil } from "../../engine/cast.js";
import { letters } from "../../engine/signs.js";
import { clamp, FLOOR, hit, mix, out, smooth } from "../kit.js";

const hops = (t, count) => Math.abs(Math.sin(clamp(t) * count * Math.PI));
const spring = (t, fast = 8, swing = 14) => (t <= 0 ? 0 : 1 - Math.exp(-t * fast) * Math.cos(t * swing));
const COLORS = ["#ff4b3e", "#ffc22e", "#37b6ff"];
const SIZES = [1.5, 1.2, 0.98];

// What a dart counts, by its bed: "T20" is 60.
const pointsOf = (bed) => ({ BULL: 50, 25: 25 })[bed] ?? ({ S: 1, D: 2, T: 3 }[bed?.[0]] ?? 0) * (Number(bed?.slice(1)) || 0);

// A number that is somebody: 0 below its feet.
function numberOf(toys, text, color, size) {
  const one = new Group();
  const body = new Group();
  const wide = size * (text.length > 1 ? 0.34 : 0.19);
  const paint = toys.paint(color, { rough: 0.22 });
  const dark = toys.paint("#17181d", { rough: 0.4 });
  const sign = toys.sign(text, size, paint, { deep: 0.24, edge: 0.04 });
  sign.position.y = size * 0.5 + 0.16;
  const eyes = toys.eyes(0.13 * size ** 0.4, 0.31 * size ** 0.4, { lid: paint });
  eyes.position.set(0, size * 0.98 + 0.12, 0.16);
  body.add(sign, eyes);
  for (const side of [-1, 1]) body.add(toys.ball(0.12, dark, [side * wide * 0.75, 0.08, 0.06], [1.15, 0.65, 1.5]));
  // Arms, for when it is glad or in need.
  const arms = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(side * (wide + 0.06), size * 0.62 + 0.1, 0);
    arm.add(toys.pill(0.045, 0.26, dark, [0, -0.17, 0]), toys.ball(0.08, dark, [0, -0.37, 0]));
    arm.side = side;
    body.add(arm);
    return arm;
  });
  one.add(body);
  one.body = body;
  one.eyes = eyes;
  one.arms = (up) => {
    for (const arm of arms) arm.rotation.z = arm.side * (0.25 + up * 2.4);
  };
  one.press = (p) => body.scale.set(1 + p * 0.4, 1 - p * 0.5, 1 + p * 0.4);
  return one;
}

// A way made of pieces: `path(u)` is [x, y], `wide` how deep it is, with a wall on each side.
function chute(toys, all, path, { z, wide, paint, wall, walls, parts = 26 }) {
  const pieces = [];
  for (let n = 0; n < parts; n += 1) {
    const [a, b] = [path(n / parts), path((n + 1) / parts)];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const [long, turn] = [Math.hypot(dx, dy) * 1.12, [0, 0, Math.atan2(dy, dx)]];
    const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    pieces.push(toys.box(long, 0.1, wide, paint, [x, y - 0.05, z], turn));
    for (const side of [-1, 1]) pieces.push(toys.box(long, walls, 0.1, wall, [x, y + walls * 0.24, z + side * (wide / 2 + 0.03)], turn));
  }
  all.add(...toys.pack(pieces));
}
const slope = (path, u) => {
  const [a, b] = [path(Math.max(0, u - 0.015)), path(Math.min(1, u + 0.015))];
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
};

// What else there is may leave the picture while one of them is seen from close by.
const around = (all, one, from, to) =>
  all.children
    .filter((other) => other !== one)
    .flatMap((other) => [
      [other, 0, from],
      [other, to],
    ]);
const near = ({ position: { x, y } }, z, up) => ({ from: [x + 1.3, y + 1, z + (up ? 6.6 : 5.6)], to: [x + (up ? 0 : 0.35), y + (up ? 0.6 : 0.45), z] });

// And at the end all of it is a little higher in the picture, above the words.
const raised = (up) => (up ? {} : { from: [0.9, 1.6, 12.6], to: [0.1, -1.1, 0] });

export function slide(stage) {
  const { darts, toys, all, board, up, round, say, name } = stage;
  const numbers = [0, 1, 2].map((n) => {
    const text = String(pointsOf(darts[n]?.bed));
    const one = numberOf(toys, text, COLORS[n], SIZES[n] * (up ? 0.86 : 1));
    all.add(one);
    return one;
  });
  board.position.set(up ? 0.55 : 1.5, up ? 2.7 : 1.3, up ? -4 : -3.4);
  const { at, says, seen = [], ...made } = [dry, wet, jump][round - 1]({ ...stage, numbers });
  return {
    colors: ["#ffc933", "#3b82ff"],
    light: { wall: 0.45 },
    ...(up ? {} : { low: 0.22 }),
    camera: { from: [0.8, 0.3, 12.6], to: [0, 0.1, 0], fov: 28 },
    high: { from: [0.6, 0.8, 13], to: [0, 0.4, 0], fov: 28 },
    ...made,
    seen: [[board], ...seen],
    at(t) {
      numbers.forEach((one, n) => {
        one.rotation.set(0, 0, 0);
        one.press(0);
        one.arms(0.1);
        one.eyes.shut(t > 0.4 ? 0.95 * hit((t + n * 0.7) % 2.3, 0.4, 12) : 0);
        one.eyes.look(0.4, -0.2);
      });
      return { ...at(t), title: t > says ? { text: say(`slide_${round}`), below: name } : null };
    },
  };
}

// The slide and the tower that it hangs on.
function playground({ toys, all, up }, watery = false) {
  const [from, to, high] = up ? [-1.05, 0.95, 3.5] : [-2.9, 2.3, 3.35];
  const z = 1.9;
  const path = (u) => [mix(from, to, u), FLOOR + mix(high, 0.32, smooth(clamp(u * 1.06)))];
  const yellow = toys.paint("#ffc933", { rough: 0.18 });
  const blue = toys.paint("#3b82ff", { rough: 0.3 });
  chute(toys, all, path, { z, paint: watery ? toys.paint("#4fb4f2", { rough: 0.05, light: 1.5 }) : yellow, wall: yellow, wide: 1.15, walls: 0.34 });
  const deck = up ? 0.75 : 1.9;
  all.add(toys.brick(deck, 1.25, 0.14, 0.05, blue, [from - deck / 2 + 0.05, FLOOR + high - 0.08, z], [Math.PI / 2, 0, 0]));
  for (const x of [from - deck + 0.15, from - 0.05]) for (const side of [-1, 1]) all.add(toys.rod(0.07, high, blue, [x, FLOOR + high / 2, z + side * 0.55]));
  const steps = Array.from({ length: 7 }, (_, n) => toys.rod(0.05, 1.1, blue, [from - deck + 0.15, FLOOR + 0.35 + n * 0.45, z], [Math.PI / 2, 0, 0]));
  all.add(...toys.pack(steps));
  return {
    path,
    z,
    to,
    // The place of a number that waits, and of one that sits on the slide at `u`.
    waits: (one, n) => one.position.set(from - 0.25 - (up ? n * 0.42 : n * 0.68), FLOOR + high, z + (up ? 0.1 - n * 0.12 : 0)),
    slides(one, u) {
      const [x, y] = path(u);
      one.position.set(x, y + 0.02, z);
      one.rotation.z = slope(path, u) * 0.62 + 0.18;
    },
  };
}

// Three go down, and one stays where it is.
function dry(stage) {
  const { all, numbers, up } = stage;
  const { waits, slides, path, z } = playground(stage);
  const [first, second, third] = numbers;
  const GOES = [0.35, 0.95, 1.6];
  const TAKES = 0.7;
  const [STUCK, BELOW] = [0.47, 0.64]; // where it sits, and where the one stands that helps it
  const [HALTS, WALKS, PULLS] = [2.15, 3.05, 4];
  const FALLS = PULLS + 0.45;
  const [NEAR, FAR] = [HALTS + 0.2, WALKS]; // from close by: so nobody misses that it is stuck
  const ends = up ? [0.8, -0.86, 0.8] : [3.75, 2.05, 3.75];
  const heads = up ? 1.42 : 1.64; // how high the first one is: there the last one ends up
  const front = up ? [1.35, 1.35, 1.35] : [0.6, 1, 0.6];
  // Off the end of the slide, in a small jump onto its place.
  const lands = (one, t, n) => {
    const k = clamp(t / 0.4);
    const [x, y] = path(1);
    one.position.set(
      mix(x, ends[n], k),
      mix(y, FLOOR + (n === 2 ? heads : 0), n === 2 ? k : k * k) + Math.sin(k * Math.PI) * (n === 2 ? 1.1 : 0.7),
      z + front[n] * k,
    );
    one.rotation.z = n === 2 ? 0 : -k * Math.PI * 2;
    one.press(0.4 * hit(t, 0.4, 7));
  };
  return {
    long: PULLS + 3,
    says: PULLS + 0.75,
    sounds: [
      [GOES[0], "down"],
      [GOES[0] + TAKES, "boing"],
      [GOES[1], "down", { volume: 0.7 }],
      [GOES[1] + TAKES, "boing", { volume: 0.7 }],
      [GOES[2], "down", { volume: 0.5 }],
      [HALTS, "squeak"],
      [HALTS + 0.45, "tick", { volume: 0.6 }],
      ...[0, 1, 2].map((n) => [WALKS + 0.1 + n * 0.28, "thud", { volume: 0.4 }]),
      [PULLS, "pop"],
      [PULLS + 0.1, "down"],
      [FALLS + 0.4, "thud"],
      [FALLS + 0.55, "laugh"],
    ],
    seen: around(all, third, NEAR, FAR),
    at(t) {
      [first, second].forEach((one, n) => {
        const gone = t - GOES[n];
        if (gone < 0) waits(one, n);
        else if (gone < TAKES) {
          slides(one, 0.02 + 0.98 * (gone / TAKES) ** 1.6);
          one.arms(0.95);
        } else lands(one, gone - TAKES, n);
        if (gone > TAKES + 0.45) one.eyes.look(-0.6, 0.6);
      });
      const off = t - GOES[2];
      if (off < 0) waits(third, 2);
      else if (t < PULLS) {
        // It comes as far as here, and no wriggling helps.
        slides(third, 0.02 + (STUCK - 0.02) * (1 - (1 - clamp(off / (HALTS - GOES[2]))) ** 2.2));
        const tries = t > HALTS + 0.55 && t < WALKS + 0.2 ? Math.sin((t - HALTS) * 22) : 0;
        third.position.x += tries * 0.03;
        third.rotation.z += tries * 0.09;
        third.press(-0.12 * hit(t, HALTS, 8));
        const asks = t > HALTS + 0.35 && t < WALKS;
        third.eyes.look(asks ? 0.1 : 0.6, asks ? 0.1 : -0.5);
        third.arms(t < HALTS ? 0.9 : t > WALKS ? 0.75 + 0.1 * Math.sin(t * 16) : 0.2);
      } else {
        const k = (t - PULLS) / (FALLS - PULLS);
        if (k < 1) slides(third, mix(STUCK, 1, k ** 1.5));
        else lands(third, t - FALLS, 2);
        third.arms(0.95);
      }
      // The first one walks up again and pulls, and the two of them come down as one.
      if (t > WALKS) {
        const climbs = (t - WALKS) / (PULLS - WALKS);
        const [x, y] = path(1);
        if (climbs < 0.3) {
          const k = climbs / 0.3;
          first.position.set(mix(ends[0], x, k), mix(FLOOR, y, k) + hops(k, 1) * 0.35, z + front[0] * (1 - k));
          first.rotation.z = 0;
        } else if (climbs < 1) {
          const k = (climbs - 0.3) / 0.7;
          const u = mix(1, BELOW, k);
          slides(first, u);
          first.position.y += hops(k, 3) * 0.16;
          first.rotation.z = slope(path, u) * 0.35 + 0.12 * Math.sin(k * 9);
          first.arms(0.7);
        } else {
          const k = (t - PULLS) / (FALLS - PULLS);
          if (k < 1) slides(first, mix(BELOW, 1, k ** 1.3));
          else lands(first, t - FALLS, 0);
          first.arms(0.95);
        }
        first.eyes.look(climbs < 1 ? -0.6 : 0.2, climbs < 1 ? 0.3 : 0);
      }
      const close = t >= NEAR && t < FAR;
      return {
        shot: t < NEAR ? 0 : close ? 1 : 2,
        ...(close ? near(third, z, up) : t < NEAR ? {} : raised(up)),
        shake: 0.25 * hit(t, FALLS + 0.4, 7) + 0.12 * hit(t, GOES[0] + TAKES, 9),
      };
    },
  };
}

// The smaller they are, the more water comes.
function wet(stage) {
  const { toys, all, numbers, up } = stage;
  const { waits, slides, to, z } = playground(stage, true);
  const GOES = [0.4, 1.25, 2.35];
  const TAKES = [0.75, 0.75, 0.6];
  const SPLASH = GOES.map((time, n) => time + TAKES[n] + 0.3);
  const BIG = SPLASH[2];
  const blue = toys.paint("#3aa9ee", { rough: 0.04, light: 1.7 });
  const [px, pz, pr] = up ? [0.55, 3, 1.15] : [3.15, 2.4, 1.6];
  const pool = new Group();
  const water = toys.rod(pr, 0.06, blue, [0, 0.42, 0]);
  pool.add(
    water,
    toys.ring(pr, 0.24, toys.paint("#ff7a3c", { rough: 0.3 }), [0, 0.24, 0], [Math.PI / 2, 0, 0]),
    toys.ring(pr, 0.17, toys.paint("#ffffff", { rough: 0.3 }), [0, 0.5, 0], [Math.PI / 2, 0, 0]),
  );
  pool.position.set(px, FLOOR, pz);
  all.add(pool);
  // Each has a ring to swim with.
  numbers.forEach((one, n) => {
    const r = [0.62, 0.52, 0.42][n] * (up ? 0.86 : 1);
    one.body.add(toys.ring(r, r * 0.26, toys.paint(["#ffffff", "#ff6fae", "#7be04d"][n], { rough: 0.25 }), [0, 0.42, 0], [Math.PI / 2, 0, 0]));
  });
  const spots = [
    [-0.75, -0.35],
    [0.75, -0.3],
    [0.05, 0.55],
  ].map((spot) => spot.map((value) => value * (up ? 0.7 : 1)));
  // Drops that jump out of the pool, more of them each time.
  const ways = SPLASH.flatMap((time, n) =>
    Array.from({ length: [16, 26, 120][n] }, (_, k) => {
      const [a, b] = [(k * 0.618) % 1, (k * 0.755) % 1];
      return { time, way: k * 2.4, size: 0.035 + 0.06 * a, fast: [1.1, 1.4, 2.3][n] * (0.25 + b), high: [4.2, 5.2, 9.4][n] * (0.55 + 0.5 * ((k * 0.329) % 1)) };
    }),
  );
  const geometry = toys.keep("drop", () => new SphereGeometry(1, 10, 7));
  const drops = new InstancedMesh(geometry, blue, ways.length);
  drops.frustumCulled = false;
  all.add(drops);
  const drop = new Object3D();
  return {
    long: BIG + 3.1,
    says: BIG + 0.85,
    sounds: [
      [GOES[0], "down"],
      [SPLASH[0], "splat", { volume: 0.6 }],
      [GOES[1], "down", { volume: 0.7 }],
      [SPLASH[1], "splat", { volume: 0.8 }],
      [GOES[2], "down", { volume: 0.5 }],
      [BIG, "splat"],
      [BIG, "boom", { volume: 0.6 }],
      [BIG + 0.1, "water", { volume: 0.9 }],
      [BIG + 0.9, "laugh"],
    ],
    seen: [[drops]],
    end: () => drops.dispose(),
    at(t) {
      const big = t - BIG;
      numbers.forEach((one, n) => {
        const gone = t - GOES[n];
        if (gone < 0) {
          waits(one, n);
          // The last one isn't sure.
          if (n === 2 && t > 1.5) one.position.x += 0.04 * Math.sin(t * 20);
          return;
        }
        one.arms(0.95);
        if (gone < TAKES[n]) {
          slides(one, 0.02 + 0.98 * (gone / TAKES[n]) ** 1.5);
          return;
        }
        const k = clamp((gone - TAKES[n]) / 0.3);
        const swims = t - SPLASH[n];
        const bobs = swims > 0 ? 0.06 * Math.sin(t * 3 + n * 2) - 0.2 * hit(t, SPLASH[n], 5) * Math.sin(swims * 9) : 0;
        // What the last one does to the pool throws the others up.
        const flies = n < 2 && big > 0 && big < 0.95 ? Math.sin((big / 0.95) * Math.PI) : 0;
        const [sx, sz] = spots[n];
        one.position.set(mix(to, px + sx, k), FLOOR + mix(0.35, 0.08, k) + Math.sin(k * Math.PI) * 0.9 + bobs + flies * (up ? 1.3 : 1.7), mix(z, pz + sz, k));
        one.rotation.z = 0.08 * Math.sin(t * 2.4 + n) + (n ? -0.5 : 0.5) * flies;
        one.eyes.look(n < 2 && big < 0 ? 0.2 : 0, flies ? 0.6 : 0);
        one.arms(flies ? 1 : n === 2 ? 0.95 : 0.55);
      });
      ways.forEach(({ time, way, size, fast, high }, n) => {
        const k = t - time;
        const y = 0.45 + high * k - 6.2 * k * k;
        drop.position.set(px + Math.sin(way) * fast * k, FLOOR + y, pz + Math.cos(way) * fast * k * 0.8);
        // Long while they are fast.
        const long = 1 + Math.abs(high - 12.4 * k) * 0.16;
        drop.scale.set(size, size * long, size).multiplyScalar(k > 0 && y > 0.05 ? 1 : 0);
        drop.updateMatrix();
        drops.setMatrixAt(n, drop.matrix);
      });
      drops.instanceMatrix.needsUpdate = true;
      water.position.y = 0.42 + 0.12 * hit(t, BIG, 2.5) * Math.sin(big * 16) + 0.05 * hit(t, SPLASH[1], 4) + 0.03 * hit(t, SPLASH[0], 4);
      // The picture goes down a little, so that the pool is above the words.
      const down = up ? 0 : 1.15 * smooth(clamp((big - 0.45) / 0.6));
      return {
        ...(down ? { from: [0.8, 0.3 + down, 12.6], to: [0, 0.1 - 0.38 - down, 0] } : {}),
        shake: 0.5 * hit(t, BIG, 5) + 0.12 * hit(t, SPLASH[1], 8),
        light: big > 0 ? { tint: [0.92, 0.98, 1.1] } : {},
      };
    },
  };
}

// A ski jump, with a jury for the style.
function jump({ toys, all, numbers, up }) {
  const snow = toys.paint("#f4f8ff", { rough: 0.7, light: 0.7 });
  const steel = toys.paint("#5b6b8c", { rough: 0.35 });
  const [from, lip, high, low] = up ? [-1.35, 0.1, 4.7, 2.15] : [-4.5, -0.75, 3.7, 1.65];
  const z = 1.7;
  // Down, and flat at the end.
  const path = (u) => [mix(from, lip, u), FLOOR + low + (high - low) * (1 - clamp(u * 1.12)) ** 1.9];
  chute(toys, all, path, { z, paint: snow, wall: steel, wide: 0.95, walls: 0.2 });
  for (const u of [0.04, 0.34, 0.66, 0.97]) {
    const [x, y] = path(u);
    all.add(toys.rod(0.07, y - FLOOR, steel, [x, (y + FLOOR) / 2 - 0.05, z]));
  }
  // The hill that nobody will need, with the metres on it.
  const right = up ? 1.75 : 5.2;
  all.add(toys.box(right - lip + 0.7, 0.16, 1.9, snow, [(right + lip) / 2 - 0.25, FLOOR + 0.08, z + 0.35]));
  const metres = up
    ? [["60", 0.86]]
    : [
        ["20", 0.5],
        ["60", 0.72],
        ["180", 0.94],
      ];
  for (const [text, k] of metres) {
    const flag = new Group();
    const words = letters(toys, text, { w: 0.6, h: 0.36, inks: ["#ffffff"] });
    words.position.set(0.02, 0.86, 0.05);
    flag.add(toys.rod(0.03, 1, steel, [-0.3, 0.5, 0]), toys.brick(0.68, 0.42, 0.06, 0.05, toys.paint("#e0322b", { rough: 0.4 }), [0.02, 0.86, 0]), words);
    flag.position.set(mix(lip, right, k), FLOOR + 0.12, z + 0.95);
    all.add(flag);
  }
  const judges = [0, 1, 2].map((n) => {
    const one = pfeil(toys, { hair: ["#ff5fa2", "#7be04d", "#b06bff"][n], glasses: n === 1 });
    const card = new Group();
    const words = letters(toys, "10", { w: 0.7, h: 0.6 });
    words.position.z = 0.05;
    card.add(toys.brick(0.86, 0.76, 0.06, 0.07, toys.paint("#ffffff", { rough: 0.4, glow: 0.1 })), words);
    one.add(card);
    one.card = card;
    one.traverse((part) => (part.castShadow = false));
    one.scale.setScalar(up ? 0.78 : 1.05);
    one.position.set(...(up ? [0.45 + n * 0.55, FLOOR + 3.1, -0.6] : [1.35 + n * 1.3, FLOOR + 1.15, -0.4]));
    all.add(one);
    return one;
  });
  const [wide, tall, x, y, deep] = up ? [1.8, 0.7, 1, FLOOR + 3.05, -0.2] : [4.2, 1.05, 2.65, FLOOR + 1.1, 0];
  all.add(toys.brick(wide, tall, 0.2, 0.08, toys.paint("#2b4fae", { rough: 0.4 }), [x, y, deep]));
  if (up) all.add(toys.rod(0.09, 2.8, steel, [1.3, FLOOR + 1.4, -0.4]));
  const [first, second, third] = numbers;
  third.scale.setScalar(1.35);
  if (up) for (const one of [first, second]) one.scale.setScalar(0.75);
  const skis = [-1, 1].map((side) => {
    const ski = toys.brick(1.5, 0.13, 0.05, 0.06, toys.paint("#ff7a1f", { rough: 0.2 }), [0.15, 0.03, side * 0.16], [Math.PI / 2, 0, 0]);
    third.add(ski);
    return ski;
  });
  const watching = up
    ? [
        [-1.2, 2.9],
        [-0.3, 3.1],
      ]
    : [
        [-4, 3],
        [-2.35, 3.2],
      ];
  const [STARTS, EDGE, TIPS, LANDS] = [0.7, 1.75, 2.75, 3.15];
  const MARKS = LANDS + 0.75;
  const NEAR = EDGE + 0.2;
  return {
    long: MARKS + 2.9,
    says: MARKS + 0.55,
    colors: ["#7cc4ff", "#ff7a1f"],
    camera: { from: [0.8, 0.5, 13], to: [0, 0.3, 0], fov: 28 },
    seen: around(all, third, NEAR, TIPS),
    sounds: [
      [0, "drum", { volume: 0.7 }],
      [STARTS, "whoosh"],
      [EDGE, "squeak"],
      [EDGE + 0.45, "tick"],
      [EDGE + 0.75, "tick"],
      [LANDS, "thud"],
      [LANDS + 0.08, "boing", { volume: 0.5 }],
      ...judges.map((_, n) => [MARKS + n * 0.13, ["ding", "ding2", "ding3"][n]]),
      [MARKS + 0.4, "tada", { volume: 0.8 }],
      [MARKS + 1.1, "laugh", { volume: 0.8 }],
    ],
    at(t) {
      // The others watch.
      const landed = t > LANDS + 0.3;
      [first, second].forEach((one, n) => {
        const [wx, wz] = watching[n];
        one.position.set(wx, FLOOR + 0.3 * hops((t - LANDS - 0.3) / 1.5, 4), wz);
        one.rotation.y = 0.35;
        one.eyes.look(t < STARTS ? -0.3 : 0.6, t < LANDS ? 0.7 : 0.1);
        one.arms(landed ? 0.9 : 0.15);
      });
      const u = t < EDGE ? 0.05 + 0.92 * clamp((t - STARTS) / (EDGE - STARTS)) ** 1.7 : 0.97;
      const [px, py] = path(u);
      const over = t - TIPS;
      third.eyes.shut(0);
      if (over < 0) {
        // Down it goes, and there it looks over the edge for a while.
        const waits = t > EDGE;
        third.position.set(px, py + 0.03, z);
        third.rotation.set(
          0,
          0.2,
          slope(path, Math.min(u, 0.9)) + (waits ? 0.07 * Math.sin((t - EDGE) * 11) * clamp((t - EDGE) * 4) : 0) - 0.1 * hit(t, EDGE, 6),
        );
        third.arms(waits ? 0.55 + 0.3 * Math.sin(t * 19) : 0.05);
        third.eyes.look(0.5, waits ? -0.6 : 0);
        third.press(t > STARTS && !waits ? 0.22 : 0);
      } else {
        // Zero metres, and as straight as a candle.
        const k = clamp(over / (LANDS - TIPS));
        const down = t - LANDS;
        third.position.set(px + (up ? 0.62 : 1.05) * smooth(clamp(k * 1.6)), mix(py, FLOOR + 0.17, k * k), z + 0.75 * k);
        third.rotation.y = 0.3;
        third.press(down > 0 ? 0.5 * hit(t, LANDS, 6) * Math.cos(down * 14) : -0.15);
        third.arms(down > 0.25 ? 0.52 : 1);
        third.eyes.look(0, 0);
        third.eyes.shut(down > 0.25 ? 0.4 : 0);
      }
      skis.forEach((ski, n) => (ski.position.x = 0.15 + (n ? 0.22 : -0.22) * out(t, LANDS, LANDS + 0.25)));
      judges.forEach((one, n) => {
        const shows = spring(t - MARKS - n * 0.13);
        one.both(0.15 + 0.75 * clamp(shows), 0.5);
        one.eyes.look(t > MARKS + 0.4 ? 0 : -0.5, t > MARKS + 0.4 ? 0 : t < TIPS ? 0.2 : -0.5);
        one.card.visible = shows > 0;
        one.card.position.set(0, mix(0.7, 2.02, shows), 0.42);
        one.card.rotation.z = 0.06 * (n - 1);
      });
      const close = t >= NEAR && over < 0;
      return { shot: t < NEAR ? 0 : close ? 1 : 2, ...(close ? near(third, z, up) : t < NEAR ? {} : raised(up)), shake: 0.3 * hit(t, LANDS, 7) };
    },
  };
}
