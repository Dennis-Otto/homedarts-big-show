/*
 * Somebody is far ahead: the dart lies in a deck chair by the sea, as nobody else will be here for a while. The others row, far out.
 * The second time a gull takes the parasol, and the third time the deck chair, with the dart in it.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble, placard } from "../../engine/signs.js";
import { clamp, FLOOR, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// When he says it, when the gull is there, and when it leaves with what it has got.
const [SAYS, LANDS, TAKES] = [1.25, 3.2, 3.75];

const wood = (toys) => toys.paint("#b9824a", { rough: 0.6 });
// A deck chair from the side: its cloth hangs between three rods, in stripes. 0 is on the ground, between its feet.
function chairOf(toys) {
  const one = new Group();
  const cloth = [toys.paint("#f4efe2", { rough: 0.8 }), toys.paint("#1fa3c7", { rough: 0.8 })];
  const run = [[-1.25, 0.62], [-0.45, 0.42], [0.15, 0.5], [1.2, 1.7]]; // prettier-ignore
  const parts = [];
  run.slice(1).forEach(([x, y], n) => {
    const [a, b] = run[n];
    const long = Math.hypot(x - a, y - b);
    for (let k = 0; k < 7; k += 1)
      parts.push(toys.box(long + 0.03, 0.05, 0.17, cloth[k % 2], [(x + a) / 2, (y + b) / 2, (k - 3) * 0.17], [0, 0, Math.atan2(y - b, x - a)]));
  });
  const rod = (a, b, z) =>
    toys.rod(0.05, Math.hypot(b[0] - a[0], b[1] - a[1]), wood(toys), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], [0, 0, Math.atan2(a[0] - b[0], b[1] - a[1])]);
  for (const z of [-0.68, 0.68]) parts.push(rod([-0.95, 0], [1.25, 1.78], z), rod([0.95, 0], [-1.3, 0.66], z));
  for (const [x, y] of [run[0], run[3]]) parts.push(toys.rod(0.05, 1.5, wood(toys), [x, y, 0], [PI / 2, 0, 0]));
  one.add(...toys.pack(parts));
  return one;
}

function parasol(toys) {
  const one = new Group();
  const [red, white] = [toys.paint("#e8354a", { rough: 0.7, double: true }), toys.paint("#fff8ea", { rough: 0.7, double: true })];
  one.add(toys.rod(0.045, 2.9, toys.paint("#f2ead9", { rough: 0.5 }), [0, 1.45, 0]), toys.ball(0.09, white, [0, 3.22, 0]));
  const leaf = (s) => {
    s.moveTo(0, 0);
    s.lineTo(1.42, -0.29);
    s.quadraticCurveTo(1.3, 0, 1.42, 0.29);
    s.lineTo(0, 0);
  };
  const cloth = Array.from({ length: 16 }, (_, n) => {
    const wing = toys.slab("shade", 0.03, 0.005, leaf, n % 2 ? red : white);
    wing.rotation.set(-PI / 2, 0, 0);
    const holder = new Group();
    const lean = new Group();
    lean.rotation.z = -0.42;
    lean.add(wing);
    holder.add(lean);
    holder.position.y = 3.2;
    holder.rotation.y = (n * PI) / 8;
    holder.updateMatrixWorld(true);
    wing.matrixWorld.decompose(wing.position, wing.quaternion, wing.scale);
    return wing;
  });
  one.add(...toys.pack(cloth));
  return one;
}

function gull(toys) {
  const one = new Group();
  const [white, grey, beak, dark] = [
    toys.paint("#fbfbf7", { rough: 0.5 }),
    toys.paint("#8d9bb0", { rough: 0.5 }),
    toys.paint("#ffb01f", { rough: 0.35 }),
    toys.paint("#17181d", { rough: 0.3 }),
  ];
  one.add(
    toys.ball(0.34, white, [0, 0, 0], [1.45, 0.85, 0.85]),
    toys.ball(0.2, white, [-0.5, 0.3, 0]),
    toys.rod(0.07, 0.34, beak, [-0.8, 0.27, 0], [0, 0, PI / 2], 0.02),
    toys.box(0.34, 0.05, 0.26, grey, [0.55, 0.05, 0], [0, 0, 0.25]),
    toys.ball(0.035, dark, [-0.6, 0.37, 0.16]),
    toys.ball(0.035, dark, [-0.6, 0.37, -0.16]),
    ...[-1, 1].map((side) => toys.rod(0.025, 0.36, beak, [0.05, -0.38, side * 0.12])),
  );
  const wing = (s) => {
    s.moveTo(-0.3, 0);
    s.quadraticCurveTo(-0.32, 0.9, 0.05, 1.45);
    s.quadraticCurveTo(0.34, 0.8, 0.32, 0);
    s.lineTo(-0.3, 0);
  };
  one.wings = [-1, 1].map((side) => {
    const hinge = new Group();
    hinge.position.set(0.02, 0.12, side * 0.18);
    const cloth = toys.slab("gull", 0.05, 0.012, wing, grey);
    cloth.rotation.x = (side * PI) / 2;
    hinge.add(cloth);
    one.add(hinge);
    return { hinge, side };
  });
  // Flying, or folded to its back.
  one.flap = (up, folded) =>
    one.wings.forEach(({ hinge, side }) => {
      hinge.rotation.set(folded ? 0 : -side * up, folded ? side * 1.42 : 0, 0);
      hinge.scale.setScalar(folded ? 0.62 : 1);
    });
  return one;
}

function boat(toys, hair, color) {
  const one = new Group();
  const crew = pfeil(toys, { hair, face: "flat" });
  crew.position.y = -0.1;
  const oars = [-1, 1].map((side) => {
    const oar = toys.rod(0.035, 1.3, wood(toys), [0.1, 0.42, side * 0.5], [side * 0.9, 0, 0]);
    return { oar, side };
  });
  one.add(
    crew,
    toys.ball(1, toys.paint(color, { rough: 0.4 }), [0, 0.12, 0], [1.15, 0.42, 0.5]),
    toys.ring(0.5, 0.05, toys.paint("#ffffff", { rough: 0.5 }), [0, 0.3, 0], [PI / 2, 0, 0]),
    ...oars.map(({ oar }) => oar),
  );
  one.row = (t) => {
    oars.forEach(({ oar, side }) => (oar.rotation.z = 0.7 * wave(t, 7) * side));
    crew.body.rotation.z = 0.14 * wave(t, 7);
    crew.mouth(wave(t, 7) > 0.4 ? 1 : 0);
  };
  return one;
}

export function chair({ toys, all, on, board, value, round, say, up, own }) {
  // The sun wears sunglasses.
  const dark = toys.paint("#0b0c12", { rough: 0.08, light: 1.4 });
  const shades = new Group();
  shades.position.set(0, 0.28, 0.2);
  shades.add(...[-1, 1].map((side) => toys.brick(0.82, 0.56, 0.12, 0.22, dark, [side * 0.52, 0, 0])), toys.box(0.4, 0.09, 0.1, dark, [0, 0.16, 0]));
  const smile = toys.ring(0.42, 0.05, dark, [0, -0.22, 0.16], [0, 0, PI], PI);
  on(board, shades, smile);
  const sea = new Group();
  const [deep, light, foam] = [toys.paint("#0d83c4", { rough: 0.25 }), toys.paint("#22a8dc", { rough: 0.25 }), toys.paint("#eafaff", { rough: 0.6 })];
  const rows = [
    [-2.7, 0.62, deep],
    [-1.75, 0.42, light],
    [-0.8, 0.2, deep],
  ].map(([z, y, paint], n) => {
    // prettier-ignore
    const row = new Group();
    row.add(
      toys.box(26, 1.4, 0.8, paint, [0, -0.7, 0]),
      ...toys.pack(Array.from({ length: 21 }, (_, k) => toys.ball(0.62, paint, [(k - 10) * 1.25, -0.42, 0.1], [1.1, 1, 0.6]))),
      ...toys.pack(Array.from({ length: 11 }, (_, k) => toys.pill(0.035, 0.5, foam, [(k - 5) * 2.5 + n, 0.13, 0.42], [0, 0, PI / 2]))),
    );
    row.position.set(0, FLOOR + y, z);
    row.home = y;
    sea.add(row);
    return row;
  });
  const sand = toys.paint("#f1cf8f", { rough: 0.95, light: 0.5 });
  const beach = new Group();
  beach.add(
    toys.ball(1, sand, [up ? 0.2 : 1.6, FLOOR - 0.35, 1.5], [up ? 4.4 : 7.4, 0.62, 2.1]),
    toys.ball(1, sand, [up ? -3 : -6, FLOOR - 0.5, 2.6], [5, 0.62, 1.8]),
  );
  const boats = [["#2f7bff", "#ef8a3c"], ["#25b06a", "#b56be0"]].map(([hair, color]) => boat(toys, hair, color)); // prettier-ignore
  // Nobody sees a shadow on the waves or so far out, and it costs a slow tablet a lot.
  for (const far of [sea, ...boats]) far.traverse((part) => (part.castShadow = false));
  const lounge = new Group();
  const seat = chairOf(toys);
  const hero = pfeil(toys, { ...own, cheeks: true });
  // Lying: the head on the rod above, the tip where the cloth is lowest.
  hero.position.set(-0.32, 0.55, 0);
  hero.rotation.set(0, 0, -0.86);
  hero.scale.setScalar(0.98);
  const cool = new Group();
  cool.position.set(0, 0.98, 0.42);
  cool.add(...[-1, 1].map((side) => toys.brick(0.24, 0.17, 0.05, 0.07, dark, [side * 0.14, 0, 0])), toys.box(0.12, 0.03, 0.04, dark, [0, 0.05, 0]));
  hero.body.add(cool);
  // A drink in the hand, with a straw.
  const drink = new Group();
  drink.add(
    toys.rod(0.09, 0.26, toys.paint("#ff8f2e", { rough: 0.15, glow: 0.2 }), [0, 0, 0], [0, 0, 0], 0.12),
    toys.rod(0.015, 0.36, toys.paint("#ffffff"), [0.04, 0.2, 0], [0, 0, -0.25]),
    toys.ball(0.07, toys.paint("#ffd23f"), [-0.1, 0.13, 0], [0.3, 1, 1]),
  );
  drink.position.set(-0.42, 1.18, 0.72);
  lounge.add(seat, hero, drink);
  const shade = parasol(toys);
  const bird = gull(toys);
  const said = say(`chair_${round}`);
  const talk = bubble(toys, said, up ? { w: 1.95, h: 0.76, lean: -0.95 } : { w: 3.3, h: 1.15, lean: -0.6 });
  const sign = placard(toys, say("chair_sign", { n: value ?? 90 }), {
    w: up ? 0.98 : 1.7,
    h: up ? 0.42 : 0.66,
    color: "#b97b43",
    frame: "#5e381a",
    inks: ["#fff6df"],
    post: up ? 0.5 : 0.6,
  });
  all.add(sea, beach, ...boats, lounge, shade, bird, talk, sign);
  const size = up ? 0.82 : 1.22;
  const at = up ? [0.2, 1.9] : [1.35, 1.7];
  const high = FLOOR + 0.2;
  const pole = up ? [1.28, 1.05] : [3.55, 1];
  const tall = size * (up ? 0.84 : 0.76);
  const top = 3.28 * tall;
  // Where the gull sits: on the parasol, or on the end of the chair.
  const rests = round < 3 ? [pole[0], high + top + 0.35 * size] : [at[0] + 1.2 * size, high + 2.15 * size];
  return {
    long: 6.8,
    low: 0,
    colors: ["#ffc93c", "#2bb4ff"],
    seen: [
      [sea],
      [beach],
      ...boats.map((one) => [one]),
      [bird],
      [lounge, 0, round > 2 ? TAKES + 0.3 : Infinity],
      [shade, 0, round === 2 ? TAKES : Infinity],
      [talk, SAYS + 0.3, round > 2 ? TAKES + 0.3 : Infinity],
      [sign],
    ],
    sounds: [
      [0, "water", { volume: 0.4 }],
      [SAYS, "pop"],
      [LANDS - 0.55, "gull"],
      [LANDS + 0.05, "tick"],
      ...(round > 1 ? [[TAKES, "whoosh"], [TAKES + 0.15, "gull"]] : []), // prettier-ignore
      [round > 1 ? TAKES + 0.9 : LANDS + 0.9, "laugh"],
    ],
    camera: { from: [-0.2, 0.3, 12.6], to: [0, 0.1, 0], fov: 28 },
    high: { from: [-0.2, 0.2, 12.8], to: [0, 0.35, 0], fov: 28 },
    light: { cool: 0, key: 4.6, keyWide: 0.8, env: 0.75, rim: 1.4, wall: 0.5, beams: 0.15, burst: 0, tubes: 0.5, people: 0.5, wild: 0.2, exposure: 1.12 },
    at(t) {
      board.rotation.z = wave(t, 1.3) * 0.05;
      rows.forEach((row, n) => row.position.set(wave(t, 1.1, n * 2) * 0.35, FLOOR + row.home + wave(t, 1.7, n * 1.4) * 0.05, row.position.z));
      boats.forEach((one, n) => {
        const goes = t * (up ? 0.1 : 0.16);
        const from = up ? [-1.25, 0.05][n] : [-4.7, -2.7][n];
        one.position.set(from + goes, FLOOR + (n ? 0.98 : 0.72) + wave(t, 1.7, n * 1.4) * 0.07, n ? -2.2 : -1.25);
        one.rotation.z = wave(t, 1.9, n) * 0.07;
        one.scale.setScalar((up ? 0.5 : 0.72) * (n ? 0.82 : 1));
        one.row(t + n * 0.4);
      });
      const flies = round > 1 ? clamp((t - TAKES) / (round > 2 ? 2.8 : 2.1)) : 0;
      const away = flies * flies * (3 - 2 * flies);
      const lifts = round > 2 ? [away * (up ? -4.2 : -9.6), away * (up ? 3.4 : 3)] : [away * (up ? 1.6 : 3.6), away * 5.4];
      // He lies there, taps with his foot and sips.
      const mine = round > 2 ? lifts : [0, 0];
      lounge.position.set(at[0] + mine[0], high + mine[1], at[1]);
      lounge.scale.setScalar(size);
      lounge.rotation.set(0, 0, round > 2 ? away * 0.25 + wave(t, 5) * 0.05 * Math.min(1, flies * 5) : 0);
      hero.body.rotation.z = wave(t, 1.6) * 0.03;
      hero.arm(1, 0.92, -0.2);
      hero.arm(0, 0.16, 0.95);
      hero.mouth(t > SAYS && t < SAYS + 1.1 ? Math.abs(wave(t, 11)) : 0);
      const other = round === 2 ? lifts : [0, 0];
      shade.position.set(pole[0] + other[0], high + other[1], pole[1]);
      shade.scale.setScalar(tall);
      shade.rotation.set(0, t * 0.1, 0.06 + (round === 2 ? away * 0.5 : 0));
      // The gull comes in a curve, sits down, looks around, and leaves with it.
      const comes = out(t, LANDS - 1.1, LANDS, 2);
      const sits = t > LANDS && !flies;
      bird.visible = t > LANDS - 1.1;
      bird.position.set(
        rests[0] + (1 - comes) * (up ? 3 : 7) + lifts[0] * (round > 1 ? 1 : 0),
        rests[1] + (1 - comes) * 2.6 + lifts[1] * (round > 1 ? 1 : 0) + Math.sin(comes * PI) * 0.3,
        (round < 3 ? pole[1] : at[1]) + 0.1,
      );
      bird.scale.setScalar(size * 0.95);
      bird.rotation.set(0, sits && t > LANDS + 0.9 && round < 2 ? 0.5 * wave(t, 2.4) : 0, sits ? -0.1 - 0.12 * Math.max(0, wave(t, 6)) : 0.12);
      bird.flap(0.25 + 0.75 * wave(t, 15), sits);
      const says = land(t, SAYS, SAYS + 0.35, 0.2);
      talk.visible = says > 0;
      talk.scale.setScalar(Math.max(0.01, says));
      const mouth = up ? [at[0] + 0.12, high + 2.25 * size] : [at[0] + -0.1, high + 2 * size];
      talk.position.set(mouth[0] + mine[0] * 0.8, mouth[1] + mine[1] * 0.12, up ? 0.85 : at[1] + 0.9);
      sign.position.set(up ? -0.92 : -2.6, FLOOR + 0.1, 2.1);
      sign.rotation.set(0, 0.12, 0.04);
      const near = smooth(t, 0, 3) * (1 - (round > 1 ? smooth(t, TAKES, TAKES + 1.2) : 0));
      return up
        ? { from: [-0.2, 0.2, mix(12.8, 12.2, near)], to: [0, 0.35, 0] }
        : { from: [mix(-0.4, 0.3, near), 0.3, mix(12.6, 11.4, near)], to: [mix(0, 0.35, near), -0.3, 0] };
    },
  };
}
