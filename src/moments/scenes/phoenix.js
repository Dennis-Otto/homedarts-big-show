/*
 * Much more than usual, right after next to nothing: the hall goes dark, a heap of ash glows, and golden wings rise out of it. Then
 * somebody finds the light switch, and it is a roast chicken. The second time it is Pfeil himself, whose hair is on fire. The third
 * time it is a phoenix, really, until the smoke alarm goes off.
 */
import { Group } from "three";
import { cloud, pfeil, TAU } from "../../engine/cast.js";
import { FLOOR, hit, into, land, mix, out, smooth, span } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const DARK = {
  key: 0.35,
  keyWide: 0.7,
  env: 0.2,
  rim: 0.35,
  dark: 0.12,
  ring: 0.05,
  crown: 0.06,
  fill: 0.03,
  wall: 0.03,
  tubes: 0,
  beams: 0.04,
  fog: 0.2,
  people: 0.06,
  phones: 0.3,
  flash: 0,
  rings: 0.05,
  burst: 0,
};
const LIT = 2.9; // when the light goes on

// One feather, as long as 1.
const feather = (s) => {
  s.moveTo(-0.03, 0);
  s.bezierCurveTo(-0.17, 0.2, -0.17, 0.7, -0.05, 0.97);
  s.quadraticCurveTo(0, 1.03, 0.05, 0.97);
  s.bezierCurveTo(0.17, 0.7, 0.17, 0.2, 0.03, 0);
  s.lineTo(-0.03, 0);
};
// A wing: its feathers sit along the arm from the tip to the body, in three rows. It is shut at 0, wide open at 1, and hangs below 0.
const ROWS = [
  [13, 1, 0],
  [10, 0.66, 0.1],
  [7, 0.38, 0.2],
];
function wing(toys, side, paints) {
  const one = new Group();
  const feathers = ROWS.flatMap(([count, share, near], row) =>
    Array.from({ length: count }, (_, n) => {
      const k = n / (count - 1);
      const pen = toys.slab("feather", 0.06, 0.022, feather, paints[row]);
      const long = share * mix(2.3, 1.05, Math.pow(k, 0.8));
      pen.scale.set(0.42 + long * 0.42, long, 1);
      one.add(pen);
      // The arm goes from the body over the elbow to the wrist.
      const [x, y] = [mix(1.2, 0.1, k * k), mix(1.35, 0.05, Math.pow(k, 1.3))];
      return { pen, k, x, y, z: near + n * 0.008 };
    }),
  );
  one.spread = (open, t = 0) =>
    feathers.forEach(({ pen, k, x, y, z }) => {
      const [wide, down] = [Math.max(0, open), Math.max(0, -open)];
      const beat = wave(t, 2.6, k * 2) * 0.05 * wide;
      const far = 0.18 + 0.82 * wide;
      pen.position.set(side * x * far, y * mix(far, 0.3, down) + beat * 0.6, z);
      pen.rotation.z = -side * (mix(0.05 + k * 0.12, 0.02 + k * 2.05, wide) + down * (2.55 - k * 0.25) + beat);
    });
  return one;
}

function ashes(toys) {
  const one = new Group();
  const grey = ["#5a5862", "#3f3d47", "#77747f"].map((color) => toys.paint(color, { rough: 0.95, light: 0.4 }));
  const heap = [
    [0, 0.02, 0, 1.25, 0.55, 0.9],
    [-1, -0.03, 0.1, 0.75, 0.36, 0.6],
    [1.05, -0.03, 0, 0.8, 0.38, 0.6],
    [-0.45, 0.2, 0.35, 0.55, 0.36, 0.45],
    [0.55, 0.16, 0.4, 0.6, 0.36, 0.45],
    [-1.6, -0.05, 0.15, 0.4, 0.2, 0.35],
    [1.65, -0.05, 0.1, 0.4, 0.2, 0.35],
    [0.05, 0.08, 0.7, 0.5, 0.24, 0.35],
  ];
  one.add(...heap.map(([x, y, z, ...size], n) => toys.ball(1, grey[n % 3], [x, y, z], size)));
  const hot = toys.paint("#ff5a14", { glow: 2.2 });
  const embers = [
    [-1.05, 0.26, 0.6],
    [-0.5, 0.42, 0.72],
    [0.05, 0.3, 0.98],
    [0.62, 0.42, 0.76],
    [1.15, 0.27, 0.52],
    [-0.12, 0.54, 0.6],
    [0.32, 0.52, 0.68],
    [-1.55, 0.1, 0.45],
    [1.6, 0.1, 0.42],
  ].map((at) => {
    const ember = toys.ball(0.07, hot, at);
    one.add(ember);
    return ember;
  });
  one.glow = (t, power) => embers.forEach((ember, n) => ember.scale.setScalar(0.085 * power * (0.65 + 0.35 * wave(t, 5 + n * 0.7, n * 2)) + 0.001));
  return one;
}

function roast(toys) {
  const one = new Group();
  const skin = toys.paint("#8a4510", { rough: 0.24, light: 1.1 });
  const crisp = toys.paint("#6e330b", { rough: 0.24, light: 1.1 });
  const bone = toys.paint("#f6efe0", { rough: 0.35 });
  const silver = toys.paint("#dfe4ea", { metal: 1, rough: 0.14, light: 1.4 });
  const bird = new Group();
  bird.add(
    toys.ball(1, skin, [0, 0.95, 0], [1.42, 0.92, 1.02]),
    toys.ball(0.62, skin, [-0.42, 1.34, 0.12], [1.3, 0.85, 1.2]),
    toys.ball(0.5, crisp, [-1.12, 0.92, 0.5], [0.9, 0.6, 0.55]),
  );
  // The legs with their paper frills.
  for (const [z, turn] of [
    [0.62, -0.82],
    [-0.35, -0.6],
  ]) {
    const leg = new Group();
    leg.add(
      toys.ball(0.46, crisp, [0, 0, 0], [0.85, 1.25, 0.8]),
      toys.rod(0.09, 0.7, bone, [0, 0.8, 0]),
      toys.rod(0.17, 0.26, toys.paint("#ffffff", { rough: 0.6 }), [0, 0.72, 0], undefined, 0.23),
    );
    for (const side of [-1, 1]) leg.add(toys.ball(0.13, bone, [side * 0.09, 1.16, 0]));
    leg.position.set(0.98, 0.98, z);
    leg.rotation.set(z > 0 ? 0.25 : -0.1, 0, turn);
    bird.add(leg);
  }
  const salad = toys.paint("#5fbf45", { rough: 0.45 });
  one.add(
    toys.turned(
      "tray",
      [
        [0, 0.02],
        [1.9, 0.02],
        [2.25, 0.16],
        [2.3, 0.2],
        [1.9, 0.12],
        [0, 0.1],
      ],
      silver,
    ),
    ...Array.from({ length: 11 }, (_, n) => {
      const a = (n / 11) * TAU;
      return toys.ball(0.34, salad, [Math.cos(a) * 1.5, 0.22, Math.sin(a) * 1.08], [1.2, 0.55, 1]);
    }),
    ...[-1.3, 0.2, 1.25].map((x, n) => toys.ball(0.2, toys.paint("#ff3b2f", { rough: 0.12 }), [x, 0.4, n % 2 ? 1.08 : 0.88])),
    ...[-0.6, 0.85].map((x) => toys.rod(0.26, 0.08, toys.paint("#ffe04a", { rough: 0.3 }), [x, 0.4, 1.16], [1.1, 0, 0.2])),
    bird,
  );
  return { one, bird };
}

// The bird itself, before the water and after it.
function bird(toys, { gold, belly, crest }) {
  const one = new Group();
  const eyes = toys.eyes(0.17, 0.4, { lid: gold });
  eyes.position.set(0, 2.32, 0.4);
  const tuft = new Group();
  tuft.position.set(0, 2.68, 0);
  const plumes = [-0.55, 0, 0.55].map((turn, n) => {
    const plume = toys.slab("feather", 0.06, 0.022, feather, crest, [0, 0, 0], [0, 0, -turn]);
    plume.scale.set(1.1, n === 1 ? 0.95 : 0.75, 1);
    tuft.add(plume);
    return { plume, turn };
  });
  one.add(
    toys.turned(
      "bird",
      [
        [0, 0],
        [0.42, 0.1],
        [0.72, 0.62],
        [0.66, 1.15],
        [0.42, 1.75],
        [0.46, 2.2],
        [0.4, 2.6],
        [0.2, 2.8],
        [0, 2.84],
      ],
      gold,
    ),
    toys.ball(0.5, belly, [0, 0.85, 0.32], [0.95, 1.25, 0.72]),
    toys.turned(
      "beak",
      [
        [0.13, 0],
        [0, 0.34],
      ],
      toys.paint("#ff8a1f", { rough: 0.25 }),
      [0, 2.12, 0.4],
      [Math.PI / 2 + 0.25, 0, 0],
    ),
    eyes,
    tuft,
  );
  one.eyes = eyes;
  // 0 stands, 1 hangs into the face.
  one.crest = (droop, t = 0) => plumes.forEach(({ plume, turn }, n) => plume.rotation.set(droop * 1.9, 0, -turn * (1 + droop * 0.5) + wave(t, 5, n) * 0.05));
  return one;
}

function umbrella(toys) {
  const one = new Group();
  const red = toys.paint("#e8332a", { rough: 0.3, double: true });
  one.add(
    toys.rod(0.03, 1.7, toys.paint("#17181d"), [0, 0.85, 0]),
    toys.turned(
      "umbrella",
      [
        [0, 1.95],
        [0.45, 1.84],
        [0.85, 1.6],
        [1.05, 1.28],
      ],
      red,
    ),
    toys.ball(0.06, red, [0, 1.98, 0]),
  );
  return one;
}

export function phoenix({ d, toys, all, own, up, round, say, name }) {
  const { set } = d;
  const gold = toys.paint("#ffb52e", { metal: 1, rough: 0.24, light: 1.4, glow: 0.1 });
  const paints = [toys.paint("#f0560c", { rough: 0.28, light: 1, glow: 0.14 }), gold, toys.paint("#ffd95a", { rough: 0.28, light: 1, glow: 0.12 })];
  const real = round > 2;
  const heap = ashes(toys);
  heap.position.set(0, FLOOR, 1.5);
  const wings = [-1, 1].map((side) => {
    const one = wing(toys, side, paints);
    one.side = side;
    return one;
  });
  all.add(heap, ...wings);
  const made = [chicken, singes, alarm][round - 1]({ d, toys, all, own, up, heap, wings, gold });
  const { lightAt = LIT, tells, hall = {} } = made;
  // On an upright screen the wings stand steeper, so that they stay as large as they are.
  const wide = up ? 0.62 : 1;
  return {
    long: made.long,
    colors: ["#ffa51f", real ? "#123a5a" : "#7a2a00"],
    sounds: [[0.1, "drum", { volume: 0.7 }], [0.75, "rise"], [1.35, "whoosh", { volume: 0.6 }], ...made.sounds],
    camera: { from: [0, -0.3, 12.4], to: [0, 0.2, 0], fov: 28 },
    seen: made.seen,
    at(t) {
      const lit = t >= lightAt;
      // Out of the ash, slowly, as if it were the greatest thing that this evening has seen.
      const rise = land(t, 0.95, 2.1, 0.05);
      const spread = smooth(t, 1.2, 2.2) * wide;
      heap.glow(t, lit && round !== 2 ? 0 : 0.6 + 0.6 * smooth(t, 0.4, 1.6));
      for (const one of wings) {
        one.position.set(one.side * (real ? 0.42 : 0.12), FLOOR + mix(-3.8, real ? 1.5 : 0.6, rise), 1.15);
        one.rotation.set(0, 0, 0);
        one.spread(spread, t);
        one.scale.setScalar(real ? 0.86 : 1);
      }
      // A quiet light from the heap grows into rays.
      const shine = lit ? 0 : 0.12 * smooth(t, 0.35, 0.9) + 0.75 * smooth(t, 1.1, 2.3);
      set.rays.uniforms.color.value.set("#ff9d2e");
      set.rays.uniforms.time.value = t;
      set.rays.set(0, FLOOR + 2.1, 0.2, 13, shine, 0.9);
      set.sparks
        .fountain(
          [
            [-0.9, FLOOR + 0.35, 1.7],
            [-0.3, FLOOR + 0.5, 1.9],
            [0.4, FLOOR + 0.5, 1.8],
            [1, FLOOR + 0.35, 1.7],
          ],
          { fast: 1.7, long: lightAt - 1, heat: "#ff7a1e", wide: 0.5, fall: -0.9, life: 1.9 },
        )
        .at(t < lightAt ? t - 0.35 : -1);
      const close = 1 - smooth(t, 0.2, 2.1);
      return {
        from: [0, mix(-0.3, -1, close), mix(12.4, 8.6, close)],
        to: [0, mix(up ? 0.35 : 0.1, -1.1, close), 0],
        shot: lit ? 1 : 0,
        light: lit ? hall : DARK,
        pace: lit ? 60 : 9,
        title: t >= tells ? { text: say(`phoenix_${round}`), below: name } : null,
        ...made.at(t),
      };
    },
  };
}

// The light goes on: it is dinner.
function chicken({ toys, all, own, up, heap, wings }) {
  const dinner = roast(toys);
  dinner.one.position.set(0, FLOOR, 1.5);
  dinner.one.scale.setScalar(up ? 0.92 : 1.15);
  const guest = pfeil(toys, own);
  guest.scale.setScalar(up ? 1 : 1.12);
  all.add(dinner.one, guest);
  const [stands, deep] = up ? [1.05, 3.1] : [3.5, 2];
  return {
    long: 6.2,
    tells: 4.05,
    sounds: [
      [LIT, "ding"],
      [3.28, "pfff", { volume: 0.7 }],
      [3.62, "thud"],
      [4.15, "laugh"],
    ],
    seen: [[dinner.one, LIT], [guest, 3.95], [heap, 0, LIT], ...wings.map((one) => [one, 1.7, 3.2])],
    at(t) {
      const lit = t >= LIT;
      heap.visible = !lit;
      dinner.one.visible = guest.visible = lit;
      const pop = hit(t, LIT, 7) * Math.cos((t - LIT) * 24);
      dinner.bird.scale.set(1 + pop * 0.07, 1 - pop * 0.12, 1 + pop * 0.07);
      // The wings were only stuck on.
      if (lit)
        for (const one of wings) {
          const falls = into(t, one.side > 0 ? 3.32 : 3.25, one.side > 0 ? 3.67 : 3.6, 2);
          one.position.set(one.side * mix(0.12, 1.3, falls), FLOOR + mix(0.6, 0.12, falls), mix(1.15, 0.5, falls));
          one.rotation.set(falls * -1.35, 0, -one.side * falls * 0.5);
        }
      const comes = out(t, 3.55, 4.05);
      guest.position.set(mix(up ? 2.6 : 7.4, stands, comes), FLOOR + Math.abs(wave(comes, Math.PI * 3)) * 0.45 * (1 - comes), deep);
      guest.rotation.y = -0.55;
      guest.eyes.look(-0.8, 0);
      guest.eyes.shut(0.2 + 0.9 * hit(t, 4.75, 9));
      guest.both(0.15, t > 4.1 ? 0.9 : 0);
      guest.mouth(t > 4.05 && t < 4.6 ? 1 : 0);
      return { shake: 0.35 * hit(t, 3.62, 8) };
    },
  };
}

// The light goes on: it is Pfeil, black with soot, and his hair burns.
const flame = (s) => {
  s.moveTo(0, 0);
  s.bezierCurveTo(-0.42, 0.04, -0.44, 0.42, -0.2, 0.64);
  s.quadraticCurveTo(-0.2, 0.46, -0.06, 0.42);
  s.quadraticCurveTo(-0.14, 0.78, 0.12, 1.05);
  s.quadraticCurveTo(0.1, 0.76, 0.28, 0.6);
  s.bezierCurveTo(0.46, 0.38, 0.38, 0.04, 0, 0);
};
function singes({ d, toys, all, own, up, heap, wings }) {
  const hero = pfeil(toys, { ...own, skin: "#3a3840", cheeks: false });
  const size = up ? 1.5 : 1.75;
  hero.scale.setScalar(size);
  hero.position.set(0, FLOOR + 0.28, 1.6);
  const [orange, yellow] = [toys.paint("#f4500a", { rough: 0.4, glow: 0.45 }), toys.paint("#ffb91f", { rough: 0.4, glow: 0.4 })];
  const flames = [
    [0, 1.42, 0.02, 1],
    [-0.24, 1.36, 0.05, 0.72],
    [0.25, 1.36, 0.05, 0.76],
  ].map(([x, y, z, big]) => {
    const one = new Group();
    const inner = toys.slab("flame", 0.1, 0.03, flame, yellow, [0, 0.02, 0.07]);
    inner.scale.setScalar(0.52);
    one.add(toys.slab("flame", 0.1, 0.03, flame, orange), inner);
    one.position.set(x, y, z);
    one.big = big;
    hero.body.add(one);
    return one;
  });
  hero.crest.visible = false;
  // What he coughs out.
  const smoke = cloud(toys);
  all.add(hero, smoke);
  return {
    long: 6.4,
    tells: 4.35,
    sounds: [
      [LIT, "clink"],
      [LIT, "fire", { volume: 0.7 }],
      [3.95, "pfff", { volume: 0.8 }],
      [4.45, "laugh"],
    ],
    seen: [[hero, LIT], [heap, 0], [smoke], ...wings.map((one) => [one, 1.7, LIT])],
    at(t) {
      const lit = t >= LIT;
      hero.visible = lit;
      for (const one of wings) one.visible = !lit;
      const start = hit(t, LIT, 6);
      hero.press(-0.16 * start * Math.cos((t - LIT) * 20) + 0.22 * hit(t, 3.95, 7));
      flames.forEach((one, n) => {
        const now = one.big * (1 + 0.14 * wave(t, 13, n * 2) + start * 0.4);
        one.scale.set(now * 0.9, now * (1 + 0.12 * wave(t, 17, n)), 1);
        one.rotation.set(0, 0, wave(t, 9, n * 1.7) * 0.12 - [0, -0.2, 0.2][n]);
      });
      // He looks at us, at the fire above him, and at us again.
      hero.eyes.look(0, smooth(t, 3.25, 3.4) - smooth(t, 3.8, 3.9));
      hero.eyes.shut(t < 3.25 ? (Math.floor((t - LIT) / 0.12) % 2 ? 0.9 : 0) : 0.95 * hit(t, 3.92, 5) + 0.9 * hit(t, 5.2, 9));
      hero.mouth(t > 3.92 && t < 4.4 ? 1 : 0);
      hero.both(0.05 + 0.5 * smooth(t, 4.35, 4.6), 0);
      const puff = span(t, 3.95, 4.9);
      smoke.visible = puff > 0 && puff < 1;
      smoke.position.set(0.1 + puff * 0.5, FLOOR + 0.28 + size * 0.8 + puff * 1.5, 1.6 + size * 0.45 + puff);
      smoke.scale.setScalar(0.1 + 0.75 * puff * (1 - puff * puff));
      d.set.smoke.uniforms.from.value.set(0, FLOOR, 1.2);
      d.set.smoke.at(t - LIT);
      return { shake: 0.4 * hit(t, LIT, 8) };
    },
  };
}

// It is a phoenix, really: for two seconds.
function alarm({ d, toys, all, own, up, heap, wings, gold }) {
  const [BEEPS, POURS, STOPS] = [2.75, 3.55, 4.95];
  const lightAt = STOPS - 0.55;
  const brown = toys.paint("#6a4634", { rough: 0.35 });
  const dull = toys.paint("#4a3024", { rough: 0.35 });
  const one = bird(toys, { gold, belly: toys.paint("#fff0b3", { rough: 0.3, glow: 0.15 }), crest: toys.paint("#ff3b2f", { rough: 0.25, glow: 0.3 }) });
  const wet = bird(toys, { gold: brown, belly: toys.paint("#a58168", { rough: 0.35 }), crest: dull });
  const hangs = [-1, 1].map((side) => {
    const made = wing(toys, side, [dull, brown, toys.paint("#86624c", { rough: 0.35 })]);
    made.position.set(side * 0.5, FLOOR + 1.75, 1.2);
    made.scale.setScalar(0.66);
    return made;
  });
  for (const thing of [one, wet]) thing.scale.setScalar(up ? 0.98 : 1.05);
  // The alarm hangs from the roof on its cable.
  const box = new Group();
  const lamp = toys.ball(0.1, toys.paint("#ff1f1f", { glow: 3 }), [0, -0.13, 0.22]);
  box.add(
    toys.rod(0.5, 0.2, toys.paint("#f4f6fb", { rough: 0.3 }), [0, 0, 0], undefined, 0.58),
    toys.rod(0.3, 0.1, toys.paint("#c9ced8", { rough: 0.3 }), [0, -0.14, 0]),
    lamp,
  );
  const pool = toys.rod(1, 0.02, toys.paint("#5fb4ea", { rough: 0.05, light: 1.6 }), [0, FLOOR + 0.02, 1.7]);
  const guest = pfeil(toys, own);
  guest.scale.setScalar(up ? 0.9 : 1.05);
  const shelter = umbrella(toys);
  shelter.position.set(0.55, 0.62, 0.12);
  guest.add(shelter);
  all.add(one, wet, ...hangs, box, pool, guest);
  const [stands, deep] = up ? [1.05, 3.1] : [3.7, 2.2];
  const high = up ? [1.15, 3.1] : [1.9, 2.15];
  return {
    lightAt,
    long: 7.2,
    tells: 5.75,
    hall: { cool: 1, key: 3 },
    sounds: [
      [1.8, "tada", { volume: 0.8 }],
      [BEEPS, "siren", { volume: 0.6 }],
      [POURS, "water"],
      [STOPS + 0.1, "squeak"],
      [5.85, "laugh"],
    ],
    seen: [
      [one, 1.8, POURS + 0.5],
      [wet, lightAt],
      [box, BEEPS + 0.1],
      [pool],
      [guest, 5.7],
      [heap, 0],
      ...hangs.map((thing) => [thing]),
      ...wings.map((thing) => [thing, 1.7, POURS]),
    ],
    at(t) {
      const soaked = t >= lightAt;
      one.visible = !soaked;
      wet.visible = soaked;
      for (const thing of wings) thing.visible = !soaked;
      for (const thing of hangs) {
        thing.visible = soaked;
        thing.spread(-0.92 - wave(t, 3) * 0.02);
      }
      pool.visible = t > POURS + 0.4;
      pool.scale.x = pool.scale.z = 2.3 * out(t, POURS + 0.4, STOPS + 0.3) + 0.01;
      const stand = FLOOR + 0.3;
      one.position.set(0, stand - 4.4 * (1 - land(t, 0.95, 2.1, 0.05)), 1.3);
      one.crest(0, t);
      wet.position.set(0, stand, 1.3);
      wet.crest(0.62);
      // It enjoys itself, looks up at the alarm, and then at us.
      const looks = smooth(t, BEEPS + 0.1, BEEPS + 0.3);
      one.eyes.look(looks * 0.7, looks * 0.95);
      one.eyes.shut(t < BEEPS ? 0.55 : 0);
      wet.eyes.look(t < 5.75 ? 0 : 0.8, -0.05);
      wet.eyes.shut(0.66 + 0.4 * hit(t, 5.15, 8) + 0.4 * hit(t, 6.4, 8));
      box.position.set(high[0], mix(7, high[1], out(t, BEEPS - 0.25, BEEPS + 0.05)), 1.4);
      // Twice a second, never more.
      const on = t > BEEPS && t < STOPS && (t - BEEPS) % 0.5 < 0.25;
      lamp.scale.setScalar(on ? 0.16 : 0.08);
      // As much water as there is: the embers are out now, so their sparks rain as well.
      for (const [one2, x] of [[d.set.more, 0], ...(t > POURS ? [[d.set.sparks, 0.7]] : [])]) {
        one2.fountain(
          [-2.8, -1.4, 0, 1.4, 2.8].map((left, n) => [left * (up ? 0.5 : 1) + x, 4.7, 1 + (n % 2) * 1.3]),
          { fast: 2.4, long: STOPS - POURS, heat: "#8fd0ff", wide: 1.4, fall: 13, life: 1.25, power: 0.9 },
        );
        one2.uniforms.size.value = 2.6;
        one2.at(t - POURS);
      }
      const walks = out(t, 5.2, 5.75);
      guest.position.set(mix(up ? 2.8 : 7.6, stands, walks), FLOOR + Math.abs(wave(walks, Math.PI * 3)) * 0.4 * (1 - walks), deep);
      guest.rotation.y = -0.5;
      guest.eyes.look(-0.7, 0.2);
      guest.arm(0, 0.1);
      guest.arm(1, 0.35, 1.1);
      const alert = on && !soaked ? { light: { ...DARK, tint: [1.5, 0.75, 0.7], people: 0.3, wall: 0.12 } } : {};
      return { shake: 0.25 * hit(t, BEEPS, 5), ...alert };
    },
  };
}
