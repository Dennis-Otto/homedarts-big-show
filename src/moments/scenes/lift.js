/*
 * A strong visit, and then hardly anything: a dart rides up in a lift, to the floor with the points of the visit before. Then the rope
 * snaps, and it is down at the points of this one before anybody can blink. Only the attendant stays calm, and says what is on this
 * floor. The second time the ground gives way as well, and the third time the lift goes right through the earth.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
// When it is at the top, when the rope snaps, when it falls, and when it is down.
const [TOP, SNAPS, FALLS, DOWN] = [1.15, 1.95, 2.35, 3.25];
const [W, H, STOREY, HIGH] = [3.3, 3.3, 3.4, 27];

// A cabin with its front open, and a display on the roof. 0 is the middle of its floor.
function cabinOf(toys, floors) {
  const one = new Group();
  const [red, gold, steel] = [
    toys.paint("#a8283a", { rough: 0.6 }),
    toys.paint("#ffc94d", { metal: 1, rough: 0.2 }),
    toys.paint("#c9ced8", { metal: 1, rough: 0.25 }),
  ];
  one.add(
    ...toys.pack([
      toys.box(W, 0.16, 2, steel, [0, -0.08, 0]),
      toys.box(W, 0.2, 2, steel, [0, H + 0.1, 0]),
      ...[-1, 1].map((side) => toys.box(0.14, H, 2, steel, [side * (W / 2 - 0.07), H / 2, 0])),
      toys.box(W - 0.2, H, 0.1, red, [0, H / 2, -0.95]),
      ...[-1, 0, 1].map((n) => toys.box(0.06, H, 0.12, gold, [n * 0.8, H / 2, -0.92])),
      toys.box(W - 0.3, 0.1, 0.12, gold, [0, 1.25, -0.84]),
    ]),
    toys.rod(0.5, 0.08, toys.paint("#fff3d0", { glow: 1 }), [0, H - 0.03, 0]),
    toys.brick(1.7, 0.92, 0.4, 0.12, toys.paint("#16181f", { rough: 0.3 }), [0, H + 0.66, 0.75]),
  );
  const amber = toys.paint("#ffab2e", { rough: 0.5, glow: 0.9 });
  const pages = floors.map((text) => {
    const page = toys.sign(text, Math.min(0.62, 1.9 / text.length), amber, { deep: 0.04 });
    page.position.set(0, H + 0.66, 0.98);
    one.add(page);
    return page;
  });
  one.show = (floor) => pages.forEach((page, n) => (page.visible = n === floor));
  return one;
}

// What rushes by: storeys with windows at both sides, or stones; they repeat, and `at` says how high the lift is.
function passing(toys, list, back) {
  const one = new Group();
  const all = new Group();
  all.add(
    ...toys.pack(
      list.flatMap((make) => [-2, -1, 0, 1, 2].map((n) => make(n * STOREY))),
      false,
    ),
  );
  one.add(back, all);
  one.at = (high) => (all.position.y = -(((high % STOREY) + STOREY) % STOREY));
  return one;
}

function houseOf(toys) {
  const [beam, frame] = [toys.paint("#4b5263", { rough: 0.7 }), toys.paint("#e9e4d6", { rough: 0.6 })];
  const [lit, dark] = [toys.paint("#ffd27a", { glow: 0.8 }), toys.paint("#27324a", { rough: 0.2 })];
  const panes = [-5.6, -3.7, 3.7, 5.6].flatMap((x, n) => [
    (y) => toys.box(1.3, 1.5, 0.1, frame, [x, y + 0.2, -0.42]),
    (y) => toys.box(1.1, 1.3, 0.1, n % 3 ? dark : lit, [x, y + 0.2, -0.37]),
  ]);
  const back = new Group();
  const wall = toys.paint("#8a5a4a", { rough: 0.85, light: 0.5 });
  for (const side of [-1, 1])
    back.add(
      toys.box(5, 20, 0.3, wall, [side * 4.6, 0, -0.6]),
      toys.box(0.16, 20, 0.3, toys.paint("#9aa1ad", { metal: 1, rough: 0.3 }), [side * 1.9, 0, -0.3]),
    );
  back.add(toys.box(4.4, 20, 0.2, toys.paint("#1b1e27", { rough: 0.9, light: 0.3 }), [0, 0, -1.7]));
  return passing(
    toys,
    [
      ...panes,
      (y) => toys.box(4.4, 0.24, 0.3, beam, [0, y - 1.7, -1.5]),
      ...[-1, 1].map((side) => (y) => toys.box(5, 0.2, 0.5, beam, [side * 4.6, y - 1.5, -0.4])),
    ],
    back,
  );
}

const earthOf = (toys, ground, stone, glow) =>
  passing(
    toys,
    [[-4.9, 0.3, 0.5], [-3.1, 1.6, 0.34], [-2.5, -0.6, 0.22], [2.6, 1, 0.42], [3.7, -0.4, 0.6], [5.3, 1.3, 0.4], [-6, 1.9, 0.3], [0.4, 1.4, 0.25]].map(([x, up, r]) => (y) => toys.ball(r, toys.paint(stone, { rough: 0.8, glow }), [x, y + up, -0.9], [1.3, 0.9, 0.7])), // prettier-ignore
    toys.box(17, 20, 0.3, toys.paint(ground, { rough: 0.9, light: 0.5, glow }), [0, 0, -1.4]),
  );

// Somebody who lives there, with a dart in the pouch.
function kangaroo(toys, own) {
  const one = new Group();
  const [fur, light, dark] = [toys.paint("#c77b3f", { rough: 0.5 }), toys.paint("#f0cfa0", { rough: 0.5 }), toys.paint("#17181d", { rough: 0.3 })];
  const head = new Group();
  head.position.set(0, 2.35, 0.15);
  one.eyes = toys.eyes(0.13, 0.4, { lid: fur });
  one.eyes.position.set(0, 0.16, 0.3);
  head.add(toys.ball(0.38, fur, [0, 0.05, 0]), toys.ball(0.24, light, [0, -0.1, 0.32], [1, 0.8, 1.2]), toys.ball(0.09, dark, [0, -0.02, 0.6]), one.eyes);
  for (const side of [-1, 1]) {
    head.add(toys.ball(0.17, fur, [side * 0.26, 0.6, -0.05], [0.7, 2, 0.5]));
    one.add(
      toys.pill(0.15, 0.5, fur, [side * 0.42, 0.32, 0.3], [PI / 2, 0, 0]),
      toys.ball(0.36, fur, [side * 0.36, 0.7, -0.05], [0.8, 1.2, 1]),
      toys.pill(0.08, 0.36, fur, [side * 0.38, 1.5, 0.42], [1, 0, 0]),
    );
  }
  const child = pfeil(toys, own);
  child.scale.setScalar(0.5);
  child.position.set(0, 0.62, 0.46);
  child.both(0.7);
  one.add(
    toys.ball(0.55, fur, [0, 1.15, 0], [0.95, 1.5, 0.85]),
    toys.ball(0.42, light, [0, 0.98, 0.3], [0.95, 0.9, 0.7]),
    toys.pill(0.13, 1.1, fur, [0, 0.35, -0.85], [1.25, 0, 0]),
    head,
    child,
  );
  one.child = child;
  return one;
}

export function lift({ d, toys, all, board, value, points, up, own, round, say }) {
  const [from, to] = [value || 100, points ?? 0];
  const down = [1, 2, 3, 4, 5].map((step) => String(Math.round(from - (from - to) * (step / 6) ** 1.3)));
  const deeper = [[], ["-1"], ["-12", "-340", "-6371", "AU"]][round - 1];
  const floors = [from - 2, from - 1, from].map(String).concat(down, String(to), deeper);
  const GROUND = 8;
  const cabin = cabinOf(toys, floors);
  const base = up ? FLOOR + 0.6 : FLOOR + 0.3;
  const hero = pfeil(toys, own);
  const boy = pfeil(toys, { hair: "#c9283c", cheeks: false, face: "flat" });
  const [red, gold] = [toys.paint("#c9283c", { rough: 0.4 }), toys.paint("#ffc94d", { metal: 1, rough: 0.2 })];
  boy.crest.visible = false;
  boy.body.add(
    toys.rod(0.27, 0.26, red, [0, 1.38, 0]),
    toys.rod(0.28, 0.06, gold, [0, 1.29, 0]),
    ...[0, 1, 2].map((n) => toys.ball(0.035, gold, [0, 0.68 - n * 0.11, 0.345 - n * 0.045])),
  );
  for (const one of [hero, boy]) one.scale.setScalar(1.24);
  // The rope: what holds on to the roof, and what goes up and comes back.
  const hemp = toys.paint("#c9a36a", { rough: 0.9 });
  const [stub, rope, coil] = [new Group(), toys.rod(0.07, 9, hemp), new Group()];
  stub.position.set(0, H + 0.2, 0);
  stub.add(toys.rod(0.07, 0.6, hemp, [0, 0.3, 0]), ...[-1, 0, 1].map((n) => toys.pill(0.025, 0.2, hemp, [n * 0.07, 0.66, 0], [0, 0, -n * 0.6])));
  coil.add(...toys.pack([0, 1, 2, 3].map((n) => toys.ring(0.55 - n * 0.06, 0.08, hemp, [n * 0.05, n * 0.13, 0], [PI / 2 + n * 0.08, 0, 0]))));
  cabin.add(boy, hero, stub);
  const talk = (key) => {
    const one = bubble(toys, say(key), { ...(up ? { w: 2.5, h: 0.78, lean: 0.55 } : { w: 3, h: 0.9, lean: -0.75 }) });
    all.add(one);
    return one;
  };
  const house = houseOf(toys);
  all.add(house, rope, coil, cabin);
  board.position.y = -14;
  const stage = { d, toys, all, up, own, say, cabin, house, hero, boy, coil, talk, base, GROUND };
  const { at, seen = [], sounds, ...made } = [stops, breaks, through][round - 1](stage);
  return {
    colors: ["#ffab2e", "#c9283c"],
    low: 0,
    camera: { from: [0.5, 0.5, 12], to: [0, 0.55, 0], fov: 28 },
    high: { from: [0.3, 1, 14.2], to: [0, 0.9, 0], fov: 28 },
    light: { cool: 0.3, key: 3, keyWide: 0.7, words: 0, wall: 0.2, burst: 0, beams: 0, tubes: 0.2, people: 0.2, wild: 0 },
    ...made,
    sounds: [
      [0.05, "ding"],
      [0.5, "ding2"],
      [TOP, "ding3"],
      [SNAPS, "crack"],
      [SNAPS + 0.05, "boing", { volume: 0.5 }],
      [FALLS, "yodel", { volume: 0.7, until: DOWN }],
      ...sounds,
    ],
    seen: [[board], [house], [rope], [coil], [cabin], ...seen],
    at(t) {
      // Up it goes, floor by floor, and hangs in the air for a moment when nothing holds it any more.
      const rides = smooth(t, 0, TOP);
      const falling = into(t, FALLS, DOWN, 1.9);
      const high = t < FALLS ? HIGH - (1 - rides) * STOREY * 2 : HIGH * (1 - falling);
      const floor = t < TOP ? Math.min(2, Math.floor(rides * 2.99)) : t < FALLS ? 2 : Math.min(GROUND, 3 + Math.floor(falling * 5.4));
      cabin.show(floor);
      house.at(high);
      cabin.position.set(0, base, 0);
      cabin.rotation.set(0, 0, hit(t, SNAPS, 4) * Math.sin(t * 24) * 0.03);
      const gone = Math.max(0, t - SNAPS);
      stub.visible = gone > 0;
      rope.visible = gone < 0.5;
      rope.position.set(gone * 1.5, base + H + 4.7 + gone * 16, 0);
      rope.rotation.z = -gone * 0.7;
      coil.visible = false;
      // It is proud of itself, looks up, looks at us, and has no ground under its tip.
      const floats = smooth(t, FALLS, FALLS + 0.25) * (t < DOWN ? 1 : 0);
      hero.position.set(0.72, floats * 0.72 + 0.08 * Math.abs(Math.sin(t * 6)) * (t < TOP + 0.3 ? 1 : 0), 0.25);
      hero.rotation.set(0, -0.25, floats * Math.sin(t * 15) * 0.18);
      hero.both(t < SNAPS ? 0.75 * smooth(t, TOP, TOP + 0.15) : floats, 0.2);
      hero.eyes.look(t < SNAPS ? -0.2 : 0, t > SNAPS && t < SNAPS + 0.25 ? 1 : 0);
      hero.eyes.shut(0);
      hero.mouth(t > SNAPS + 0.1 ? 1 : 0);
      hero.sulk(false);
      hero.press(-0.2 * floats);
      hero.crest.rotation.z = 0;
      boy.position.set(-0.78, 0, 0.3);
      boy.rotation.set(0, 0.2, 0);
      boy.eyes.shut(0.78 + 0.25 * hit(t, SNAPS + 0.2, 12));
      boy.eyes.look(0, 0);
      boy.press(0);
      return { shake: 0.4 * hit(t, SNAPS, 8) + (t > FALLS && t < DOWN ? 0.25 : 0), ...at(t) };
    },
  };
}

// They are down: a jolt, and one of them is flat.
function lands({ cabin, hero, boy, base }, t, since) {
  const gone = t - since;
  if (gone < 0) return;
  cabin.position.y = base + 0.12 * Math.abs(Math.sin(gone * 13)) * Math.exp(-gone * 6);
  cabin.rotation.z = -0.045 * out(gone, 0, 0.12);
  hero.position.y = 0;
  hero.rotation.z = 0;
  hero.press(0.72 * Math.exp(-Math.max(0, gone - 0.35) * 3.2) + 0.08);
  hero.both(0.05, 0.1);
  hero.eyes.look(-0.5, 0.2);
  hero.eyes.shut(0.35 + 0.6 * hit(gone, 0.9, 9), 0.3);
  hero.mouth(gone < 1.4 ? 1 : 0);
  hero.sulk();
  boy.press(0.08 * Math.exp(-gone * 7));
}
// The attendant says what floor this is.
function says({ up, cabin }, one, t, since, until = 99) {
  const k = land(t, since, since + 0.25, 0.2) * (1 - smooth(t, until - 0.05, until));
  one.visible = k > 0.01;
  one.scale.setScalar(Math.max(0.01, k));
  one.position.set(up ? -0.8 : -0.95, cabin.position.y + 2.02, 1.5);
}
const near = ({ up }, t, since) =>
  up ? {} : { from: [0.2, 0.5, mix(12, 11, smooth(t, since, since + 0.35))], to: [mix(0, -0.35, smooth(t, since, since + 0.35)), 0.3, 0] };
const groundOf = (toys, wide, x, color = "#6b4a30") => [
  toys.box(wide, 6, 3.4, toys.paint(color, { rough: 0.95, light: 0.5 }), [x, -3.1, 0.2]),
  toys.box(wide, 0.14, 3.6, toys.paint("#8f959f", { rough: 0.8 }), [x, -0.03, 0.25]),
];
const dustOf = (d, y) => d.set.more.burst(0, y, 1.2, { fast: 6, wide: 4, fall: 5, life: 0.9, way: [0, 0.5, 0.4], heat: 0.15, power: 0.8, size: 0.8 });

function stops(stage) {
  const { d, toys, all, cabin, coil, talk, base } = stage;
  const word = talk("lift_1");
  const ground = new Group();
  ground.add(...groundOf(toys, 16, 0));
  all.add(ground);
  const dust = dustOf(d, base);
  const [SAYS, DROPS] = [DOWN + 0.95, DOWN + 2.15];
  return {
    long: DROPS + 1.5,
    sounds: [
      [DOWN, "boom"],
      [DOWN, "bust1", { volume: 0.6 }],
      [SAYS, "chime", { volume: 0.7 }],
      [SAYS + 0.35, "laugh"],
      [DROPS, "thud"],
      [DROPS + 0.1, "clink", { volume: 0.6 }],
    ],
    seen: [[ground], [word, SAYS]],
    at(t) {
      ground.position.y = base - 0.16 - (t < DOWN ? HIGH * (1 - into(t, FALLS, DOWN, 1.9)) : 0);
      ground.visible = t > FALLS;
      lands(stage, t, DOWN);
      dust.at(t - DOWN);
      says(stage, word, t, SAYS);
      // What went up comes down as well.
      const back = t - DROPS;
      coil.visible = back > -0.35;
      coil.position.set(0.95, base + H + 0.3 + (back < 0 ? back * back * 50 : 0), 0);
      coil.rotation.z = -0.05;
      if (back > 0) {
        cabin.rotation.z = -0.045 - 0.05 * out(back, 0, 0.1);
        stage.boy.eyes.shut(0.78 + 0.25 * hit(back, 0.35, 8));
        stage.hero.press(0.08 + 0.3 * hit(back, 0, 6));
      }
      return { shake: t > DOWN ? 1.1 * hit(t, DOWN, 5) + 0.5 * hit(t, DROPS, 7) : 0.25 * (t > FALLS ? 1 : 0), shock: DOWN, ...near(stage, t, SAYS - 0.1) };
    },
  };
}

function breaks(stage) {
  const { d, toys, all, cabin, hero, boy, house, talk, base, GROUND } = stage;
  const [SAYS, CRACKS, LOWER] = [DOWN + 0.7, DOWN + 1.3, DOWN + 1.75];
  const DEEP = 4.9;
  const words = [talk("lift_short"), talk("lift_2")];
  const ground = new Group();
  const stone = toys.paint("#8f959f", { rough: 0.8 });
  const [wood, iron] = [toys.paint("#8a5526", { rough: 0.6 }), toys.paint("#5b6475", { metal: 1, rough: 0.4 })];
  const flaps = [-1, 1].map((side) => {
    const flap = new Group();
    flap.position.set(side * 2.1, 0, 0.25);
    flap.add(toys.box(2.1, 0.16, 3.4, stone, [-side * 1.05, -0.04, 0]));
    ground.add(flap);
    return flap;
  });
  const cask = (x, y) => [toys.rod(0.6, 1.2, wood, [x, y - DEEP, -0.4]), ...[-0.35, 0.35].map((off) => toys.rod(0.62, 0.1, iron, [x, y + off - DEEP, -0.4]))];
  ground.add(
    ...toys.pack([
      ...[-1, 1].flatMap((side) => [
        toys.box(6, 0.8, 3.4, toys.paint("#6b4a30", { rough: 0.95, light: 0.5 }), [side * 5.1, -0.44, 0.2]),
        toys.box(6, 0.14, 3.6, stone, [side * 5.1, -0.03, 0.25]),
      ]),
      toys.box(16.2, DEEP, 0.3, toys.paint("#3d4152", { rough: 0.95, light: 0.4 }), [0, -DEEP / 2 - 0.2, -1.5]),
      toys.box(16.2, 3, 3.6, toys.paint("#4a4035", { rough: 0.95, light: 0.5 }), [0, -DEEP - 1.6, 0.2]),
      ...cask(-3.1, 0.55),
      ...cask(-4.5, 0.55),
      ...cask(-3.8, 1.8),
      ...cask(3.4, 0.55), // prettier-ignore
    ]),
  );
  // Somebody lives down there already.
  const mouse = new Group();
  const grey = toys.paint("#9aa1ad", { rough: 0.6 });
  const eyes = toys.eyes(0.1, 0.24);
  eyes.position.set(0, 0.42, 0.3);
  mouse.add(
    toys.ball(0.3, grey, [0, 0.62, 0], [0.9, 1, 1.1]),
    ...[-1, 1].map((side) => toys.ball(0.18, grey, [side * 0.26, 0.62, 0], [1, 1, 0.4])),
    toys.ball(0.06, toys.paint("#ff9db0"), [0, 0.3, 0.36]),
    eyes,
  );
  all.add(ground, mouse);
  const [dust, more] = [
    dustOf(d, base),
    d.set.sparks.burst(0, base, 1.2, { fast: 5, wide: 4, fall: 6, life: 0.8, way: [0, 0.6, 0.4], heat: 0.1, power: 0.6, size: 0.8 }),
  ];
  return {
    long: LOWER + 3,
    sounds: [
      [DOWN, "boom"],
      [SAYS, "chime", { volume: 0.7 }],
      [CRACKS, "crack"],
      [CRACKS + 0.1, "whoosh"],
      [LOWER, "bust2"],
      [LOWER, "boom"],
      [LOWER + 0.85, "chime", { volume: 0.7 }],
      [LOWER + 1.2, "laugh"],
      [LOWER + 1.9, "squeak", { volume: 0.6 }],
    ],
    seen: [[ground], [mouse], [words[0], SAYS, CRACKS], [words[1], LOWER + 0.85]],
    at(t) {
      const sinks = into(t, CRACKS + 0.08, LOWER, 2);
      ground.visible = t > FALLS;
      ground.position.y = base - 0.16 - (t < DOWN ? HIGH * (1 - into(t, FALLS, DOWN, 1.9)) : 0) + DEEP * sinks;
      // The house ends where the cellar begins, and both go up.
      if (sinks > 0) house.at(10 + base - 0.16);
      house.position.y = sinks > 0 ? DEEP * sinks + 10 + base - 0.16 : 0;
      lands(stage, t, t < CRACKS ? DOWN : LOWER);
      const open = out(t, CRACKS, CRACKS + 0.2);
      flaps.forEach((flap, n) => (flap.rotation.z = (n ? 1 : -1) * -1.45 * open));
      dust.at(t - DOWN);
      more.at(t - LOWER);
      if (t > CRACKS && t < LOWER) {
        hero.position.y = 0.6 * out(t, CRACKS, CRACKS + 0.2);
        hero.both(1);
        hero.press(-0.2);
        hero.eyes.shut(0);
        cabin.rotation.z = 0;
      }
      if (t > CRACKS) cabin.show(t > LOWER - 0.1 ? GROUND + 1 : GROUND);
      boy.eyes.look(t > LOWER + 1.9 ? 0.9 : 0, t > LOWER + 1.9 ? -0.5 : 0);
      says(stage, words[0], t, SAYS, CRACKS + 0.05);
      says(stage, words[1], t, LOWER + 0.85);
      const comes = smooth(t, LOWER + 1.6, LOWER + 1.95);
      mouse.visible = comes > 0;
      mouse.position.set(mix(4.5, stage.up ? 1.3 : 2.35, comes), base - 0.2 + Math.abs(Math.sin(comes * PI * 4)) * 0.15, 1.5);
      mouse.rotation.y = -0.6;
      const dark = smooth(t, CRACKS + 0.1, LOWER);
      return {
        shake: hit(t, DOWN, 6) + 0.7 * hit(t, CRACKS, 6) + 1.2 * hit(t, LOWER, 5) + (t > FALLS && t < DOWN ? 0.25 : 0),
        shock: LOWER,
        light: { key: mix(3, 1.7, dark), exposure: mix(1.05, 0.86, dark) },
        ...near(stage, t, LOWER + 0.7),
      };
    },
  };
}

function through(stage) {
  const { d, toys, all, up, own, cabin, hero, boy, house, talk, base, GROUND } = stage;
  const [CORE, POPS] = [DOWN + 0.75, DOWN + 1.55];
  const SAYS = POPS + 0.95;
  const word = talk("lift_3");
  const earth = earthOf(toys, "#5f3d27", "#8d6a4c", 0);
  const core = earthOf(toys, "#ff5a1f", "#ffd23f", 0.75);
  // The other side of the world, where it is noon.
  const land3 = new Group();
  const sand = toys.paint("#c9552b", { rough: 0.95, light: 0.6 });
  land3.add(
    toys.box(34, 16, 0.3, toys.paint("#5cc3ff", { rough: 1, light: 0.4, glow: 0.45 }), [0, 5, -4.4]),
    toys.box(34, 0.6, 14, sand, [0, base - 0.4, 0]),
    toys.ball(1.15, toys.paint("#fff0a0", { glow: 1.5 }), [up ? -1.5 : 5.4, up ? 5.6 : 3.6, -4.1], [1, 1, 0.2]),
    toys.ball(3.2, toys.paint("#a83e22", { rough: 0.95, light: 0.6 }), [up ? -1.5 : -5.4, base - 0.3, -3.7], [1.5, 0.62, 0.4]),
    ...toys.pack([-1.9, -1.55, -0.9, 1, 1.6, 1.95].map((x, n) => toys.ball(0.4 + (n % 3) * 0.12, sand, [x, base - 0.1, 0.9 + (n % 2) * 0.4], [1.2, 0.7, 1]))),
  );
  const roo = kangaroo(toys, { hair: own.hair, hat: "cap" });
  all.add(earth, core, land3, roo);
  const dirt = d.set.more.burst(0, base, 1, { fast: 8, wide: 3, fall: 9, life: 1.1, way: [0, 1, 0.3], heat: 0.12, power: 0.8, size: 0.9 });
  return {
    long: SAYS + 2.4,
    sounds: [
      [DOWN, "boom"],
      [DOWN + 0.05, "motor", { until: POPS - 0.15 }],
      [CORE, "fire", { volume: 0.7, until: POPS }],
      [POPS, "pop"],
      [POPS + 0.05, "boom", { volume: 0.6 }],
      [SAYS, "chime", { volume: 0.7 }],
      [SAYS + 0.3, "laugh"],
      ...[0.55, 0.85, 1.15].map((after) => [POPS + after, "boing", { volume: 0.4 }]),
    ],
    seen: [[earth], [core], [land3], [roo, POPS + 1.2], [word, SAYS]],
    at(t) {
      const inside = t > DOWN && t < POPS;
      house.visible = t < DOWN;
      earth.visible = inside && t < CORE;
      core.visible = inside && t >= CORE;
      land3.visible = t >= POPS;
      for (const one of [earth, core]) one.at(-(t - DOWN) * 27);
      dirt.at(t - POPS);
      says(stage, word, t, SAYS);
      const gone = t - POPS;
      if (inside) {
        cabin.show(GROUND + (t < DOWN + 0.38 ? 1 : t < CORE ? 2 : 3));
        cabin.rotation.z = Math.sin(t * 31) * 0.02;
        const hot = t > CORE;
        hero.position.y = 0.7;
        hero.both(1);
        hero.press(-0.2);
        hero.mouth(1);
        boy.eyes.look(hot ? 0.5 : 0, 0);
      }
      if (gone > 0) {
        cabin.show(GROUND + 4);
        // Out of the ground like a cork, and down again.
        const flies = clamp(gone / 0.5);
        lands(stage, t, POPS + 0.5);
        if (flies < 1) {
          cabin.position.y = base + mix(-2.6, 0, out(flies, 0, 0.35)) + Math.sin(flies * PI) * 1.1;
          hero.position.y = 0.5 * flies;
          hero.both(1);
        }
        hero.eyes.look(gone > 1.3 ? 0.7 : 0, 0);
        hero.mouth(1);
      }
      const hop = clamp((gone - 0.4) / 0.9);
      roo.visible = gone > 0.3;
      // Where there is no room beside the lift, it takes the roof.
      if (up) roo.position.set(mix(3.6, 1.12, hop), cabin.position.y + H + 0.2 + Math.abs(Math.sin(hop * PI * 2)) * 1.1, -0.1);
      else roo.position.set(mix(7.5, 3, hop), base - 0.15 + Math.abs(Math.sin(hop * PI * 3)) * 0.8, 1.2);
      roo.rotation.y = -0.65;
      roo.scale.setScalar(up ? 0.68 : 1.12);
      roo.eyes.look(-0.6, 0.1);
      roo.eyes.shut(0.15 + 0.8 * hit(gone, 1.9, 10));
      roo.child.eyes.look(-0.5, 0.4);
      return {
        shot: gone > 0 ? 1 : 0,
        shake: 0.9 * hit(t, DOWN, 5) + (t > FALLS && t < POPS ? 0.35 : 0) + 0.8 * hit(gone, 0.5, 6),
        shock: DOWN,
        light: gone > 0 ? { key: 4.4, exposure: 1.12 } : t > CORE ? { tint: [1.25, 0.95, 0.75] } : {},
        ...(gone > 0 ? (up ? { from: [0.2, 1, 13], to: [0.1, 1, 0] } : { from: [0.7, 0.7, 12.4], to: [0.75, 0.65, 0] }) : {}),
      };
    },
  };
}
