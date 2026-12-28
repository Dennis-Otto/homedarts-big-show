/*
 * Who hits the 1 again and again is a customer there: behind the counter stands the 1 itself, and stamps a card, once for each of
 * them. The second time it knows what the dart has come for before that can say so. The third time the light goes off, and a picture
 * in a golden frame shows who comes most.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { bubble, letters, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const hops = (t, count) => Math.abs(Math.sin(clamp(t) * count * PI));
const [CARD_W, CARD_H] = [3.5, 2.3];
// Where the stamps are, from the middle of the card.
const spot = (n) => [(n % 5) * 0.63 - 1.26, n < 5 ? -0.06 : -0.72];

function cardOf(toys, value, stamps) {
  const one = new Group();
  const [cream, red, line] = [toys.paint("#fff4dc", { rough: 0.6 }), toys.paint("#d93a2b", { rough: 0.45 }), toys.paint("#cdb58c", { rough: 0.8 })];
  // What is full lies behind it.
  const full = Math.min(4, Math.floor((value - 1) / 10));
  const head = letters(toys, `BONUS   ${value} × 1`, { w: CARD_W * 0.92, h: 0.52, inks: ["#ffffff"] });
  head.position.set(0, CARD_H / 2 - 0.37, 0.13);
  one.add(
    ...toys.pack([
      ...Array.from({ length: full }, (_, n) =>
        toys.brick(CARD_W, CARD_H, 0.05, 0.14, n % 2 ? cream : red, [(n + 1) * 0.12, (n + 1) * 0.11, -0.07 * (n + 1)], [0, 0, -0.03 * (n + 1)]),
      ),
      toys.brick(CARD_W, CARD_H, 0.1, 0.14, cream, [0, 0, 0]),
      toys.brick(CARD_W - 0.14, 0.6, 0.06, 0.1, red, [0, CARD_H / 2 - 0.37, 0.07]),
      ...Array.from({ length: 10 }, (_, n) => toys.ring(0.26, 0.022, line, [...spot(n), 0.06])),
    ]),
    head,
  );
  const ink = toys.paint("#c22418", { rough: 0.7, glow: 0.15 });
  one.stamps = Array.from({ length: stamps }, (_, n) => {
    const stamp = new Group();
    stamp.add(toys.ring(0.25, 0.04, ink), toys.sign("1", 0.34, ink, { deep: 0.03, edge: 0.004 }));
    stamp.position.set(...spot(n), 0.08);
    stamp.rotation.z = [-0.2, 0.14, -0.06, 0.24][n % 4];
    one.add(stamp);
    return stamp;
  });
  return one;
}

// The 1 behind its counter, with a moustache and an apron: 0 is the middle of the counter's top.
function keeper(toys) {
  const one = new Group();
  const body = new Group();
  const [skin, dark, white] = [toys.paint("#ffb52e", { rough: 0.28 }), toys.paint("#2a1c14", { rough: 0.5 }), toys.paint("#ffffff", { rough: 0.5 })];
  const sign = toys.sign("1", 2.3, skin, { deep: 0.24, edge: 0.03 });
  sign.position.y = 0.85;
  one.eyes = toys.eyes(0.19, 0.42, { lid: skin });
  one.eyes.position.set(0.08, 1.62, 0.32);
  const moustache = new Group();
  moustache.position.set(0.08, 1.26, 0.36);
  for (const side of [-1, 1])
    moustache.add(toys.ball(0.17, dark, [side * 0.17, 0, 0], [1.25, 0.62, 0.6]), toys.ball(0.1, dark, [side * 0.42, 0.07, 0], [1.3, 0.6, 0.6]));
  const bow = toys.paint("#d93a2b", { rough: 0.4 });
  body.add(
    sign,
    one.eyes,
    moustache,
    toys.ball(0.09, bow, [0.08, 0.86, 0.38]),
    ...[-1, 1].map((side) => toys.ball(0.17, bow, [0.08 + side * 0.2, 0.86, 0.34], [1.1, 0.8, 0.5])),
  );
  one.arms = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(0.1 + side * 0.42, 0.6, 0.2);
    arm.add(toys.pill(0.06, 0.5, dark, [0, -0.3, 0]), toys.ball(0.13, white, [0, -0.66, 0]));
    body.add(arm);
    return arm;
  });
  one.add(body);
  one.body = body;
  one.moustache = moustache;
  return one;
}

export function bonus({ d, toys, all, on, board, darts, value, up, own, round, say }) {
  const many = Math.max(1, value ?? 3);
  const count = ((many - 1) % 10) + 1;
  const fresh = Math.min(count, Math.max(1, darts.filter(({ bed }) => /^\D1$/.test(bed ?? "")).length));
  const top = FLOOR + 1.3;
  const [kx, hx] = up ? [-0.95, 1.05] : [-3.3, 3.25];
  const [cx, cy, cz] = up ? [0, FLOOR + 5.9, 0.2] : [-0.15, FLOOR + 2.75, 0.3];
  const size = up ? 0.92 : 1;
  const card = cardOf(toys, many, count);
  card.scale.setScalar(size);
  const man = keeper(toys);
  man.position.set(kx, top, -0.35);
  man.scale.setScalar(up ? 0.92 : 1.05);
  const [wood, light, red, white] = [
    toys.paint("#7a4a2a", { rough: 0.6 }),
    toys.paint("#b57a45", { rough: 0.5 }),
    toys.paint("#d93a2b", { rough: 0.6 }),
    toys.paint("#fff4e6", { rough: 0.6 }),
  ];
  const wide = up ? 3.6 : 9.4;
  const roof = FLOOR + (up ? 7.75 : 5);
  const jars = ["#ff5fa8", "#ffd23f", "#37b6ff", "#5fd068"].map((color) => toys.paint(color, { rough: 0.15, light: 1.2 }));
  const stripes = up ? 8 : 18;
  const shop = new Group();
  shop.add(
    ...toys.pack([
      toys.box(wide, 0.14, 1.5, light, [0, top - 0.07, 0]),
      toys.box(wide - 0.3, 1.2, 1.2, wood, [0, FLOOR + 0.6, 0]),
      ...Array.from({ length: up ? 3 : 8 }, (_, n) => toys.box(0.1, 1, 0.06, light, [(n - (up ? 1 : 3.5)) * 1.15, FLOOR + 0.6, 0.62])),
      toys.box(wide, roof - FLOOR, 0.2, toys.paint("#2f5d50", { rough: 0.8, light: 0.5 }), [0, (roof + FLOOR) / 2, -1.7]),
      ...(up ? [3.2] : [2.5, 3.9]).flatMap((y) => [toys.box(wide - 0.4, 0.1, 0.5, light, [0, FLOOR + y, -1.35])]),
      ...(up ? [3.2] : [2.5, 3.9]).flatMap((y, row) =>
        Array.from({ length: up ? 5 : 14 }, (_, n) =>
          toys.ball(0.24, jars[(n + row * 2) % 4], [(n - (up ? 2 : 6.5)) * 0.64, FLOOR + y + 0.32, -1.3], [0.9, 1.15, 0.9]),
        ),
      ),
      ...Array.from({ length: stripes }, (_, n) =>
        toys.box(wide / stripes + 0.01, 0.12, 1.9, n % 2 ? red : white, [((n + 0.5) / stripes - 0.5) * (wide + 0.3), roof, -0.5], [0.5, 0, 0]),
      ),
    ]),
  );
  // A stamp as large as whoever holds it, seen from behind while it stamps.
  const tool = new Group();
  const steel = toys.paint("#c9ced8", { metal: 1, rough: 0.2 });
  tool.add(
    toys.rod(0.33, 0.16, toys.paint("#c22418", { rough: 0.5 }), [0, 0.08, 0]),
    toys.rod(0.35, 0.12, steel, [0, 0.21, 0]),
    toys.rod(0.09, 0.5, light, [0, 0.5, 0]),
    toys.ball(0.21, light, [0, 0.82, 0]),
  );
  tool.scale.setScalar(size);
  const hero = pfeil(toys, own);
  hero.scale.setScalar(up ? 1 : 1.35);
  all.add(shop, man, card, tool, hero);
  board.position.y = -14;
  const [COMES, STAMPS, STEP] = round === 2 ? [2.6, 2.1, 0.2] : round === 3 ? [0.7, 0.95, 0.3] : [0.8, 1.25, 0.45];
  const times = Array.from({ length: fresh }, (_, n) => STAMPS + n * STEP);
  const last = times.at(-1);
  const stage = { d, toys, all, on, up, own, say, count, card, man, hero, shop, kx, hx, cx, cy, top, last, size };
  const { at, seen = [], sounds, ...made } = [ends, knows, honors][round - 1](stage);
  return {
    colors: ["#ffb52e", "#d93a2b"],
    low: 0,
    camera: { from: [-0.4, 0.5, 12.2], to: [0, 0.42, 0], fov: 28 },
    high: { from: [0.3, 1.5, 14.2], to: [0, 1.7, 0], fov: 28 },
    light: { cool: 0, key: 3.6, keyWide: 0.7, words: 0, wall: 0.2, burst: 0, beams: 0.15, tubes: 0.4, people: 0.4, wild: 0.1 },
    ...made,
    sounds: [[0.05, "bell", { volume: 0.6 }], [0.1, "walk", { volume: 0.3 }], ...times.map((time) => [time, "thud"]), ...sounds],
    seen: [[board], [shop], [tool], ...seen],
    at(t) {
      const comes = clamp(t / COMES);
      hero.position.set(hx + (1 - comes) * (up ? 2.6 : 4), FLOOR + hops(comes, round === 2 ? 6 : 4) * 0.35, up ? 1.7 : 1.2);
      hero.rotation.set(0, -0.6, 0);
      hero.press(0.14 * hit(t, COMES, 8));
      hero.both(0.1, 0.1);
      hero.eyes.look(-0.7, up ? 0.9 : 0.35);
      hero.eyes.shut(0);
      hero.mouth(0);
      // Each stamp is there once the tool has been.
      const next = times.findIndex((time) => t < time + STEP * 0.45);
      const jolt = times.reduce((sum, time) => sum + hit(t, time, 12), 0);
      card.position.set(cx, cy, cz - 0.12 * jolt);
      card.rotation.set(-0.04 - 0.05 * jolt, 0, 0);
      card.stamps.forEach((stamp, n) => (stamp.visible = n < count - fresh || t >= times[n - count + fresh]));
      const rest = up ? [kx + 0.75, top + 0.02, 0.9] : [kx + 1.05, top + 0.02, 0.45];
      const place = (n) => {
        const [x, y] = spot(count - fresh + n);
        return [cx + x * size, cy + y * size, cz + 0.12];
      };
      let [where, tilt] = [rest, 0];
      if (next >= 0) {
        const k = smooth(t, times[next] - STEP * 0.55, times[next] - 0.02);
        const before = next ? place(next - 1) : rest;
        const after = place(next);
        where = before.map((one, axis) => mix(one, after[axis], k));
        where[2] += Math.sin(k * PI) * 1.5;
        tilt = next ? 1 : k;
      } else {
        const k = smooth(t, last + STEP * 0.45, last + STEP * 0.45 + 0.3);
        where = place(fresh - 1).map((one, axis) => mix(one, rest[axis], k));
        where[2] += Math.sin(k * PI) * 1.2;
        tilt = 1 - k;
      }
      tool.position.set(...where);
      tool.rotation.set((PI / 2) * tilt, 0, 0);
      const works = t > STAMPS - 0.3 && t < last + 0.25;
      man.arms[1].rotation.set(works ? -1.2 - 0.5 * jolt : -0.2, 0, works ? 1.5 : 0.35);
      man.arms[0].rotation.set(0, 0, -0.35);
      man.body.position.y = 0.05 * Math.abs(Math.sin(t * 4));
      man.body.rotation.z = -0.06 * jolt;
      man.eyes.look(works ? 0.7 : 0.6, works ? 0.3 : 0);
      man.eyes.shut(0.15);
      man.moustache.rotation.z = 0;
      return { shake: 0.45 * jolt, ...at(t) };
    },
  };
}

// The moustache moves while the 1 talks.
function talks({ man }, one, t, since) {
  const k = land(t, since, since + 0.25, 0.2);
  one.visible = k > 0.01;
  one.scale.setScalar(Math.max(0.01, k));
  const speaks = t > since && t < since + 1 ? 1 : 0;
  man.moustache.rotation.z = speaks * Math.sin(t * 26) * 0.12;
  man.moustache.position.y = 1.26 + speaks * Math.sin(t * 19) * 0.03;
}
const talkOf = ({ toys, all, up, kx, top }, text) => {
  const one = bubble(toys, text, up ? { w: 3, h: 1.05, lean: 0.62 } : { w: 3.1, h: 1.15, lean: 0.35 });
  one.position.set(kx + 0.1, top + (up ? 1.95 : 2.2), 0.9);
  all.add(one);
  return one;
};

function ends(stage) {
  const { d, hero, card, last, count, say, up, cy } = stage;
  const SAYS = last + 0.65;
  const word = talkOf(stage, say("bonus_1"));
  const sparks = d.set.more.burst(0, cy, 0.6, { fast: 5, wide: 3, fall: 5, life: 1, way: [0, 0.6, 0.6], power: 1, size: 0.9 });
  return {
    long: SAYS + 2.8,
    sounds: [
      [last + 0.12, count === 10 ? "tada" : "ding3", { volume: 0.7 }],
      [SAYS + 0.35, "laugh"],
    ],
    seen: [[word, SAYS]],
    at(t) {
      talks(stage, word, t, SAYS);
      if (count === 10) sparks.at(t - last);
      const glad = smooth(t, last + 0.1, last + 0.3);
      card.rotation.z = 0.03 * Math.sin((t - last) * 9) * hit(t, last, 2);
      hero.both(0.1 + 0.6 * glad * (0.7 + 0.3 * Math.sin(t * 12)), 0.2);
      hero.position.y += glad * Math.abs(Math.sin((t - last) * 7)) * 0.16 * (t < SAYS + 0.8 ? 1 : 0);
      if (t > SAYS + 0.8) hero.eyes.look(up ? -0.4 : -0.7, 0.1);
      hero.eyes.shut(0.9 * hit(t, SAYS + 1.2, 10));
      return {};
    },
  };
}

function knows(stage) {
  const { hero, man, last, say } = stage;
  const [SAYS, NODS] = [1.15, last + 0.9];
  const word = talkOf(stage, say("bonus_2"));
  return {
    long: NODS + 2,
    sounds: [
      [SAYS, "chime", { volume: 0.5 }],
      [last + 0.35, "ding3", { volume: 0.6 }],
      [NODS, "laugh"],
    ],
    seen: [[word, SAYS]],
    at(t) {
      talks(stage, word, t, SAYS);
      // It has seen it coming, stamps without looking, and has a wink for us.
      if (t > SAYS + 0.8) man.eyes.look(t > NODS + 0.2 ? 0 : 0.8, 0);
      man.eyes.lids[1].rotation.x = -1.1 + 1.25 * smooth(t, NODS + 0.35, NODS + 0.45) * (1 - smooth(t, NODS + 0.75, NODS + 0.85));
      hero.mouth(t > last - 0.2 && t < NODS ? 1 : 0);
      hero.arm(0, 0.55 * smooth(t, last - 0.2, last) * (1 - smooth(t, NODS - 0.1, NODS + 0.1)), 0.6);
      hero.body.rotation.x = 0.22 * Math.max(0, Math.sin((t - NODS) * 9)) * (t > NODS && t < NODS + 1 ? 1 : 0);
      return {};
    },
  };
}

function honors(stage) {
  const { d, toys, all, up, own, say, man, hero, card, shop, last, top } = stage;
  const [DARK, SPOT] = [last + 0.55, last + 1.35];
  const frame = new Group();
  const gold = toys.paint("#ffc13b", { metal: 1, rough: 0.16, light: 1.4 });
  const [w, h] = [2.6, 3];
  const best = pfeil(toys, { ...own, hat: "crown", face: "proud" });
  best.scale.setScalar(1.35);
  best.position.set(0, -h / 2 - 0.05, 0.05);
  best.both(0.05);
  const plate = placard(toys, say("bonus_3"), { w: 2.9, h: 1.05, color: "#ffe9a8", frame: "#a86a12" });
  plate.position.set(0, -h / 2 - 0.62, 0.35);
  frame.add(
    toys.box(w, h, 0.1, toys.paint("#24407a", { rough: 0.6, light: 0.6 }), [0, 0, -0.3]),
    ...toys.pack([
      ...[-1, 1].flatMap((side) => [
        toys.brick(0.26, h + 0.5, 0.3, 0.1, gold, [(side * (w + 0.24)) / 2, 0, 0]),
        toys.brick(w + 0.5, 0.26, 0.3, 0.1, gold, [0, (side * (h + 0.24)) / 2, 0]),
      ]),
      ...[-1, 1].flatMap((x) => [-1, 1].map((y) => toys.ball(0.24, gold, [(x * (w + 0.24)) / 2, (y * (h + 0.24)) / 2, 0.08]))),
      ...[-1, 1].map((side) => toys.rod(0.03, 9, gold, [side * 0.9, h / 2 + 4.6, 0])),
    ]),
    best,
    plate,
  );
  frame.scale.setScalar(up ? 1.02 : 1.08);
  all.add(frame);
  return {
    long: SPOT + 3.5,
    colors: ["#ffc13b", "#24407a"],
    sounds: [
      [last + 0.12, "ding3", { volume: 0.5 }],
      [DARK, "tick"],
      [DARK + 0.1, "drum", { volume: 0.7, until: SPOT }],
      [SPOT, "tada"],
      [SPOT + 0.5, "cheer-leg", { volume: 0.6 }],
      [SPOT + 1.6, "aww", { volume: 0.6 }],
    ],
    seen: [
      [card, 0, DARK],
      [frame, SPOT],
    ],
    at(t) {
      const dark = t > DARK;
      const shown = t > SPOT;
      card.visible = !shown;
      const falls = 1 - out(t, SPOT - 0.25, SPOT + 0.15);
      frame.visible = t > SPOT - 0.25;
      frame.position.set(up ? 0 : -0.05, (up ? FLOOR + 5.95 : FLOOR + 3.35) + falls * 5, 0.75);
      frame.rotation.z = 0.05 * Math.sin((t - SPOT) * 5) * Math.exp(-Math.max(0, t - SPOT) * 1.4);
      best.eyes.look(0, 0.1);
      best.eyes.shut(0.12 + 0.88 * hit(t, SPOT + 1.7, 9));
      if (dark) {
        // Both look up, and one of them can't believe it.
        const claps = shown ? Math.abs(Math.sin(t * 12)) : 0;
        man.arms.forEach((arm, n) => arm.rotation.set(-1.3 * (shown ? 1 : 0), 0, (n ? 1 : -1) * (0.3 - 0.75 * claps)));
        man.eyes.look(shown ? 0.7 : 0, shown ? 0.5 : 0);
        hero.eyes.look(shown ? -0.6 : 0, shown ? 0.8 : 0);
        hero.mouth(shown && t < SPOT + 1.5 ? 1 : 0);
        hero.both(shown ? 0.35 : 0.1, shown ? 1.5 : 0.1);
        hero.position.y += shown ? Math.abs(Math.sin((t - SPOT) * 6)) * 0.18 : 0;
      }
      if (shown) d.set.paper.at((t - SPOT) * 0.9);
      const up3 = smooth(t, SPOT - 0.1, SPOT + 0.3);
      return {
        light: !dark ? {} : shown ? { key: 4.6, keyWide: 0.4, exposure: 1.05, beams: 0.8 } : { key: 0.2, exposure: 0.42, tubes: 0.05 },
        shake: 0.4 * hit(t, SPOT, 6),
        ...(up ? {} : { from: [mix(-0.4, 0.2, up3), 0.6, mix(12.2, 11.4, up3)], to: [0, mix(0.42, 0.75, up3), 0] }),
      };
    },
  };
}
