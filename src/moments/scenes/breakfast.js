/*
 * 26 points, as so often: that is what a breakfast costs, says who throws darts, and so there is one, below a silver dome. The second
 * time the waiter knows what it will be, and the third time there is a buffet of nothing else.
 */
import { CatmullRomCurve3, Group, TubeGeometry, Vector3 } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, mix, out, smooth } from "../kit.js";

const hops = (t, count) => Math.abs(Math.sin(clamp(t) * count * Math.PI));
// From 0 to 1 with a swing over it.
const spring = (t, fast = 9, swing = 15) => (t <= 0 ? 0 : 1 - Math.exp(-t * fast) * Math.cos(t * swing));

const tube = (toys, key, points, r, paint, z = 0) =>
  toys.mesh(
    toys.keep(`food${key}`, () => new TubeGeometry(new CatmullRomCurve3(points.map(([x, y]) => new Vector3(x, y, 0))), 56, r, 12)),
    paint,
    [0, 0, z],
    [0, 0, 0],
    [1, 1, 0.6],
  );
const TWO = [
  [-0.42, 0.3],
  [-0.26, 0.6],
  [0.06, 0.7],
  [0.37, 0.5],
  [0.33, 0.14],
  [0, -0.24],
  [-0.36, -0.56],
  [-0.4, -0.66],
  [-0.26, -0.68],
  [0.1, -0.64],
  [0.46, -0.68],
];
const SIX = [
  [0.34, 0.68],
  [0.02, 0.6],
  [-0.3, 0.26],
  [-0.42, -0.2],
  [-0.28, -0.58],
  [0.06, -0.7],
  [0.38, -0.5],
  [0.38, -0.16],
  [0.1, 0.06],
  [-0.2, -0.02],
  [-0.36, -0.24],
];
const wavy = (points) => points.map(([x, y], n) => [x + (n % 2 ? 0.03 : -0.03), y + (n % 2 ? -0.03 : 0.03)]);

// A 26 of bacon and egg, 1.6 high with 0 below it.
function meal(toys) {
  const one = new Group();
  const [two, six] = [new Group(), new Group()];
  two.position.set(-0.6, 0.88, 0);
  six.position.set(0.58, 0.88, 0);
  const red = toys.paint("#b3261a", { rough: 0.28, light: 0.8 });
  const fat = toys.paint("#ffd9b8", { rough: 0.35 });
  two.add(tube(toys, "two", TWO, 0.21, red), tube(toys, "fat", wavy(TWO), 0.075, fat, 0.1));
  const white = toys.paint("#fbfaf4", { rough: 0.18, light: 0.75 });
  const yolk = toys.paint("#ffa51f", { rough: 0.12, light: 1.1 });
  const eyes = toys.eyes(0.1, 0.2, { lid: yolk });
  eyes.position.set(0.02, -0.26, 0.31);
  six.add(tube(toys, "six", SIX, 0.21, white), toys.ball(0.3, yolk, [0.02, -0.32, 0.08], [1, 1, 0.8]), eyes);
  one.add(two, six);
  one.eyes = eyes;
  return one;
}

const plateOf = (toys, r) => {
  const one = new Group();
  const white = toys.paint("#f4f6fa", { rough: 0.12 });
  one.add(toys.rod(r, 0.07, white, [0, 0.035, 0], [0, 0, 0], r * 0.8), toys.ring(r * 0.97, 0.04, white, [0, 0.07, 0], [Math.PI / 2, 0, 0]));
  return one;
};
const domeOf = (toys, r) => {
  const one = new Group();
  const silver = toys.paint("#dfe5ee", { metal: 1, rough: 0.12, light: 1.5, double: true });
  one.add(
    toys.turned(
      "dome",
      Array.from({ length: 13 }, (_, n) => [Math.cos((n / 12) * Math.PI * 0.5), 0.08 + 1.12 * Math.sin((n / 12) * Math.PI * 0.5)]),
      silver,
    ),
    toys.ring(1, 0.05, silver, [0, 0.07, 0], [Math.PI / 2, 0, 0]),
    toys.ball(0.12, silver, [0, 1.3, 0]),
  );
  one.scale.setScalar(r);
  return one;
};

function waiterOf(toys) {
  const one = pfeil(toys, { hair: "#23262f" });
  const black = toys.paint("#17181d", { rough: 0.35 });
  const red = toys.paint("#e02b22", { rough: 0.3 });
  for (const side of [-1, 1])
    one.body.add(
      toys.ball(0.075, black, [side * 0.075, 0.855, 0.345], [1.25, 0.42, 0.5], [0, 0, 0]),
      toys.ball(0.085, red, [side * 0.09, 0.6, 0.31], [1.2, 0.85, 0.5]),
    );
  one.body.add(toys.ball(0.04, red, [0, 0.6, 0.34]));
  return one;
}

// A table with a white cloth, 0 on the floor and as high as `high`.
const [HIGH_TABLE, CLOTH] = [1.12, "#eef1f7"];
function tableOf(toys, r) {
  const one = new Group();
  const cloth = toys.paint(CLOTH, { rough: 0.8, light: 0.5 });
  one.add(
    toys.rod(r, 0.08, cloth, [0, HIGH_TABLE - 0.04, 0]),
    toys.turned(
      `cloth${r}`,
      [
        [r * 0.99, 0],
        [r * 1.06, -0.5],
        [r * 1.02, -0.52],
      ],
      toys.paint(CLOTH, { rough: 0.8, light: 0.5, double: true }),
      [0, HIGH_TABLE - 0.03, 0],
    ),
    toys.rod(0.12, HIGH_TABLE, toys.paint("#8f97a5", { metal: 1, rough: 0.3 }), [0, HIGH_TABLE / 2, 0]),
    toys.rod(0.6, 0.08, toys.paint("#8f97a5", { metal: 1, rough: 0.3 }), [0, 0.04, 0]),
  );
  return one;
}

// Who sits where, on a wide and on an upright screen: there they are behind the table, on high stools.
const places = (up) =>
  up
    ? { x: 0, z: 2.1, r: 1.3, plate: 1.12, size: 1.25, guest: [0.95, 0.8], waiter: [-0.95, 0.8], stool: 1.75 }
    : { x: 0.35, z: 2.3, r: 1.7, plate: 1.32, size: 1.5, guest: [2.85, 1.5], waiter: [-2.2, 1.5], stool: 0 };

export function breakfast({ d, toys, all, board, own, up, round, say, name }) {
  if (round > 2) return buffet({ d, toys, all, board, own, up, say, name });
  const knows = round === 2;
  const at = places(up);
  const table = tableOf(toys, at.r);
  table.position.set(at.x, FLOOR, at.z);
  const guest = pfeil(toys, own);
  const waiter = waiterOf(toys);
  for (const one of [guest, waiter]) one.scale.setScalar(at.size);
  const [plate, dome, food] = [plateOf(toys, at.plate), domeOf(toys, at.plate * 0.94), meal(toys)];
  const served = new Group();
  served.add(plate, food);
  const wish = bubble(toys, "180!", { w: 1.7, h: 0.85, lean: up ? -0.5 : 0.2 });
  // Its table has its number already.
  const number = placard(toys, "26", { w: 0.54, h: 0.36, color: "#ffd23f", frame: "#8a5526", inks: ["#14151b"] });
  number.position.set(at.x + at.r * 0.84, FLOOR + HIGH_TABLE + 0.27, at.z + at.r * 0.36);
  number.rotation.y = 0.2;
  number.visible = knows;
  all.add(table, guest, waiter, served, dome, wish, number);
  board.position.set(up ? 0 : 0.4, up ? 3.7 : 1.15, up ? -4.6 : -3.4);
  const top = FLOOR + HIGH_TABLE;
  const [gx, gz] = at.guest;
  const [wx, wz] = at.waiter;
  const ground = FLOOR + at.stool;
  if (at.stool)
    for (const [x, z] of [at.guest, at.waiter])
      all.add(
        toys.rod(0.07, at.stool, toys.paint("#8f97a5", { metal: 1, rough: 0.3 }), [x, FLOOR + at.stool / 2, z]),
        toys.rod(0.36, 0.12, toys.paint("#e02b22", { rough: 0.35 }), [x, ground - 0.04, z]),
      );
  // When the waiter has come, when all is on the table, and when the dome goes up.
  const [COMES, STANDS, LIFTS] = knows ? [0, 0, 2] : [1.75, 2.05, 3];
  const SAYS = knows ? 1.05 : LIFTS + 0.35;
  const falls = LIFTS + 1.35;
  return {
    long: LIFTS + 3.1,
    colors: ["#ffb52e", "#ff5b3a"],
    light: { wall: 0.45 },
    camera: { from: [0.5, 0.8, 12.4], to: [0.2, 0.1, 0], fov: 28 },
    high: { from: [0.4, 1.4, 13], to: [0, 0.3, 0], fov: 28 },
    sounds: [
      ...(knows
        ? [[0.05, "walk", { volume: 0.4 }]]
        : [
            [0.2, "pop"],
            [0.85, "walk", { volume: 0.4 }],
            [STANDS, "clink"],
          ]),
      [LIFTS - 0.95, "drum", { volume: 0.8, until: 0.95 }],
      [LIFTS, "whoosh", { volume: 0.5 }],
      [LIFTS + 0.05, "ding"],
      ...(knows
        ? [
            [falls, "clink"],
            [falls + 0.1, "laugh"],
          ]
        : [
            [LIFTS + 0.7, "aww", { volume: 0.7 }],
            [LIFTS + 1.2, "laugh"],
          ]),
    ],
    seen: [[board], [table], [number], [wish, 0.35, 1], [guest, knows ? 0.9 : 0, LIFTS], [waiter, COMES - 0.1, LIFTS], [dome, STANDS, LIFTS], [served, LIFTS]],
    at(t) {
      const lifted = t - LIFTS;
      if (up) number.visible = knows && lifted < 0;
      // The guest: hungry, and then surprised.
      const comes = knows ? clamp(t / 0.95) : 1;
      guest.position.set(gx + (1 - comes) * (up ? 3 : 5), ground + hops(comes, 4) * 0.4 + (knows ? 0 : 0.12 * hops((t - 0.15) / 0.5, 2)), gz);
      guest.rotation.y = up ? -0.35 : -0.6;
      const glad = lifted < 0;
      guest.both(glad && t > 0.2 && t < 1.2 && !knows ? 0.85 : 0.2, 0.3);
      guest.mouth(glad ? (knows ? (t > 0.95 && t < 1.25 ? 1 : 0) : t > 0.2 && t < 1.1 ? 1 : 0) : lifted < 1 ? 1 : 0);
      guest.eyes.look(lifted > 1.1 ? 0.35 : -0.5, lifted > 1.1 ? 0 : glad ? 0.1 : -0.55);
      guest.eyes.shut((lifted > 0.9 ? 0.35 : 0) + 0.6 * hit(t, LIFTS + 1.5, 9), 0.35);
      wish.visible = !knows && t > 0.18 && t < 1.35;
      wish.position.set(gx - (up ? 0.1 : 0.15), ground + at.size * 1.95, gz + 0.3);
      wish.scale.setScalar(Math.max(0.001, spring(t - 0.18) * (1 - smooth(clamp((t - 1.15) / 0.18)))));
      // The waiter, with the dome on its hand.
      const walks = knows ? 1 : clamp((t - 0.8) / (COMES - 0.8));
      waiter.position.set(wx - (1 - walks) * (up ? 3.4 : 5.5), mix(FLOOR, ground, smooth(walks)) + hops(walks, 4) * 0.35, wz);
      waiter.rotation.y = up ? 0.35 : 0.55;
      const puts = knows ? 1 : smooth(clamp((t - COMES) / (STANDS - COMES)));
      const raised = lifted > 0 ? spring(lifted, 8, 9) : 0;
      waiter.arm(1, lifted > 0 ? 0.4 + 0.5 * raised : mix(0.62, 0.3, puts), 0.4);
      waiter.arm(0, 0.05, 0.5);
      waiter.eyes.look(0.45, lifted > 0 && !knows ? 0 : 0.1);
      waiter.eyes.shut(knows && t < SAYS ? 0.3 : 0.12);
      waiter.mouth(knows && t > SAYS && t < SAYS + 0.5 ? 1 : 0);
      waiter.body.rotation.x = knows ? 0.16 * hops((t - SAYS) / 0.5, 1) : 0.1 * (lifted > 0.4 ? smooth(clamp((lifted - 0.4) * 4)) : 0);
      const hand = [waiter.position.x + at.size * 0.62, waiter.position.y + at.size * 1.28, wz + 0.5];
      const down = [at.x, top, at.z];
      const lies = hand.map((value, n) => mix(value, down[n], puts));
      lies[1] += Math.sin(puts * Math.PI) * 0.35;
      served.position.set(...lies);
      // The dome goes up; from the hand of the one who knows it already it falls on its head.
      const goes = smooth(clamp(lifted / 0.45));
      const drops = knows ? clamp((t - falls + 0.22) / 0.22) : 0;
      const away = up ? [wx + 0.1, ground + at.size * 2.15, wz + 0.2] : [wx + 0.6, top + 2.35, wz + 0.4];
      const head = [wx, ground + at.size * 0.62, wz];
      dome.position.set(...lies.map((value, n) => mix(mix(value, away[n], goes), head[n], drops * drops)));
      dome.rotation.z = mix(0.45 * goes, 0, drops);
      dome.scale.setScalar(at.plate * 0.94 * mix(1, up ? 0.62 : 0.72, goes));
      waiter.crest.visible = true;
      if (knows && t > falls) {
        waiter.press(0.25 * hit(t, falls, 7));
        waiter.arm(1, 0.2, 0.2);
        waiter.crest.visible = false;
        dome.position.y -= 0.05 * hit(t, falls, 7) * Math.cos((t - falls) * 30);
        dome.rotation.z = 0.12 * hit(t, falls, 4) * Math.sin((t - falls) * 26);
      }
      // What was ordered, more or less.
      food.visible = lifted > 0;
      const jumps = spring(lifted, 6, 13);
      food.position.set(0, 0.06, 0.1);
      food.scale.set(1 + 0.12 * (1 - jumps), Math.max(0.05, jumps), 1).multiplyScalar(up ? 0.86 : 1);
      food.rotation.x = -0.12;
      food.eyes.look(up ? 0.3 : 0.6, 0.4);
      food.eyes.shut(0.95 * hit(t, LIFTS + 0.95, 9) + 0.95 * hit(t, LIFTS + 1.25, 9));
      const near = lifted > 0;
      const title = knows ? (t > SAYS ? { text: say("breakfast_2"), below: name } : null) : t > SAYS ? { text: say("breakfast_1"), below: name } : null;
      const slow = lifted * 0.1;
      const close = !near
        ? {}
        : up
          ? { from: [0.25, 1, 10.6 - slow], to: [0, 0.35, 0] }
          : { from: [at.x + 0.35, 0.55, 10.4 - slow], to: [at.x, knows ? 0.2 : 0.05, at.z] };
      return { shot: near ? 1 : 0, title, shake: 0.12 * hit(t, STANDS, 8) + (knows ? 0.25 * hit(t, falls, 8) : 0), ...close };
    },
  };
}

// As long as the evening: a plate beside the other, and on each of them the same.
function buffet({ toys, all, board, own, up, say }) {
  const count = up ? 5 : 6;
  const cloth = toys.paint(CLOTH, { rough: 0.8, light: 0.5 });
  const spots = Array.from({ length: count }, (_, n) => (up ? [-0.62 - n * 0.1, 2.5 - n * 1.75] : [-4.3 + n * 1.72, 1.4]));
  const table = new Group();
  if (up) table.add(toys.box(1.9, 0.1, 10, cloth, [-0.75, HIGH_TABLE - 0.05, -1.4]), toys.box(1.8, 0.6, 9.9, cloth, [-0.75, HIGH_TABLE - 0.35, -1.42]));
  else table.add(toys.box(24, 0.1, 1.7, cloth, [0, HIGH_TABLE - 0.05, 1.4]), toys.box(24, 0.62, 1.6, cloth, [0, HIGH_TABLE - 0.36, 1.4]));
  table.position.y = FLOOR;
  const r = 0.82;
  const kinds = ["#c8781f", "#e0322b", "#35a53a", "#ffc62e", "#7a3b1c"];
  const dishes = spots.map(([x, z], n) => {
    const one = new Group();
    one.position.set(x, FLOOR + HIGH_TABLE, z);
    let food = null;
    if (n % 3 === 0) {
      food = meal(toys);
      food.scale.setScalar(0.64);
    } else {
      food = new Group();
      const sign = toys.sign("26", 0.98, toys.paint(kinds[n % kinds.length], { rough: n % 2 ? 0.55 : 0.12, light: 1 }), { deep: 0.26, edge: 0.05 });
      sign.position.y = 0.56;
      food.add(sign);
    }
    food.position.y = 0.06;
    food.rotation.x = -0.1;
    const dome = domeOf(toys, r * 0.94);
    one.add(plateOf(toys, r), food, dome);
    one.food = food;
    one.dome = dome;
    one.full = food.scale.x;
    one.opens = 0.75 + n * 0.24;
    all.add(one);
    return one;
  });
  const OPEN = dishes.at(-1).opens;
  const [TAKES, STOPS] = [OPEN + 0.45, OPEN + 1.75];
  const guest = pfeil(toys, own);
  const waiter = waiterOf(toys);
  const size = up ? 1.2 : 1.4;
  for (const one of [guest, waiter]) one.scale.setScalar(size);
  // Its own plates, one on the other, and each with a small one of them.
  const pile = new Group();
  const stack = Array.from({ length: 4 }, (_, n) => {
    const one = new Group();
    const sign = toys.sign("26", 0.42, toys.paint(kinds[n], { rough: 0.3 }), { deep: 0.14, edge: 0.03 });
    sign.position.y = 0.27;
    const dish = plateOf(toys, 0.5);
    one.add(dish, sign);
    one.position.y = n * 0.5;
    pile.add(one);
    return one;
  });
  const sign = placard(toys, say("breakfast_3"), up ? { w: 2.5, h: 1.2, color: "#ffd23f" } : { w: 3.5, h: 1.5, color: "#ffd23f" });
  all.add(table, guest, waiter, pile, sign);
  board.position.set(up ? 0.35 : 0, up ? 3.3 : 1.5, up ? -7 : -3.2);
  const [gx, gz] = up ? [0.68, 3.1] : [-1.35, 3.1];
  const [wx, wz] = up ? [1.05, 0.9] : [2.6, 3];
  return {
    long: STOPS + 2.6,
    low: 0,
    colors: ["#ffb52e", "#ff5b3a"],
    light: { wall: 0.45 },
    camera: { from: [0.5, 1.1, 12.8], to: [0, 0.2, 0], fov: 28 },
    high: { from: [0.7, 3.2, 13], to: [0, 0.3, 0], fov: 28 },
    sounds: [
      [0.05, "walk", { volume: 0.4 }],
      ...dishes.map((one, n) => [one.opens, ["ding", "ding2", "ding3"][n % 3], { volume: 0.8 }]),
      ...stack.map((_, n) => [TAKES + n * 0.24, "clink", { volume: 0.8 }]),
      [STOPS, "honk"],
      [STOPS + 0.6, "laugh"],
    ],
    seen: [[board], [table], ...dishes.map((one) => [one]), [guest, 0.6], [pile, TAKES], [waiter, STOPS + 0.25], [sign, STOPS + 0.3]],
    at(t) {
      const comes = clamp(t / 0.7);
      const stopped = t > STOPS;
      guest.position.set(gx + (up ? 3 : -6) * (1 - comes), FLOOR + hops(comes, 3) * 0.4 + (t < TAKES ? 0.14 * hops((t - 0.8) / 1.6, 5) : 0), gz);
      guest.rotation.y = up ? -0.3 : 0.35;
      // One hand holds the plates, and the other one is out for more.
      const holds = t > TAKES - 0.1;
      guest.arm(up ? 1 : 0, holds ? 0.36 : 0.8, holds ? 0.3 : 0.6);
      guest.arm(up ? 0 : 1, 0.75, 0.6);
      guest.mouth(stopped ? 1 : 0);
      guest.eyes.look(stopped ? (up ? -0.1 : 0.6) : Math.sin(t * 5) * 0.5, stopped ? 0.1 : 0.2);
      guest.eyes.shut(0.95 * hit(t, STOPS + 1, 9) + 0.95 * hit(t, STOPS + 1.3, 9));
      guest.press(0.1 * hit(t, STOPS, 6));
      pile.position.set(guest.position.x + (up ? 0.74 : -1.12), guest.position.y + size * (up ? 0.62 : 0.68), gz + 0.35);
      pile.scale.setScalar(up ? 0.68 : 1.05);
      stack.forEach((one, n) => {
        const lands = clamp((t - TAKES - n * 0.24 + 0.18) / 0.18);
        one.visible = lands > 0;
        one.position.set(0.05 * Math.sin(t * 6 + n) * n * 0.6, n * 0.5 + (1 - lands * lands) * 1.6, 0);
        one.rotation.z = 0.03 * Math.sin(t * 6 + n) * n;
      });
      dishes.forEach((one, n) => {
        const open = t - one.opens;
        const jumps = Math.max(0.04, spring(open, 7, 14));
        one.food.visible = open > 0;
        one.food.scale.set(one.full, one.full * jumps, one.full);
        const flies = clamp(open / 0.55);
        one.dome.visible = flies < 1;
        one.dome.position.set(0, flies * 5.5, -flies * 1.5);
        one.dome.rotation.set(0, 0, (n % 2 ? 1 : -1) * flies * 1.4);
      });
      // Not so fast.
      const pops = spring(t - STOPS, 7, 12);
      const side = up ? 2.6 : 6;
      waiter.position.set(wx + side * (1 - out(t, STOPS - 0.05, STOPS + 0.25)), FLOOR, wz);
      waiter.rotation.y = up ? -0.2 : -0.45;
      waiter.both(0.85, 0.3);
      waiter.visible = sign.visible = t > STOPS - 0.05;
      waiter.eyes.look(-0.5, 0);
      waiter.eyes.shut(0.35, -0.4);
      sign.position.set(waiter.position.x - (up ? 0.62 : 0.35), FLOOR + size * (up ? 2.5 : 2.2) - 1.2 * (1 - pops), wz + 0.45);
      sign.rotation.z = 0.05 + 0.1 * hit(t, STOPS + 0.2, 4) * Math.sin(t * 20);
      const goes = up ? 0 : mix(-1.3, 0.35, smooth(clamp((t - 0.5) / (OPEN - 0.3))));
      return {
        shot: 0,
        ...(up ? {} : { from: [goes + 0.5, 1.1, 12.8], to: [goes, 0.2, 0] }),
        shake: 0.2 * hit(t, STOPS, 7),
      };
    },
  };
}
