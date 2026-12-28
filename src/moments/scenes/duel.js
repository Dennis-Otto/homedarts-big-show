/*
 * Two have the same score: high noon in the main street. The picture goes from one pair of eyes to the other for a long time, and then
 * both draw. The first time there are two flags and nobody hits, the second time it is water, and the third time they make it up.
 */
import { CatmullRomCurve3, Group, Vector3 } from "three";
import { pfeil } from "../../engine/cast.js";
import { letters, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// The eyes of the one, the eyes of the other, the hands, and the moment when both draw.
const [ONE, TWO, WIDE, DRAWS] = [1.15, 1.95, 2.75, 3.45];

// The body of the dart once more, with its corners rounded.
const CORNERS = [[0.12, 0.38], [0.24, 0.5], [0.33, 0.7], [0.36, 0.92], [0.32, 1.12], [0.2, 1.26], [0.1, 1.31]]; // prettier-ignore
const ROUND = new CatmullRomCurve3(CORNERS.map(([x, y]) => new Vector3(x * 1.012, y, 0))).getPoints(40).map(({ x, y }) => [x, y]);

function stetson(toys, color) {
  const one = new Group();
  const [felt, band] = [toys.paint(color, { rough: 0.7 }), toys.paint("#2b1a10", { rough: 0.5 })];
  one.add(
    toys.ball(0.62, felt, [0, 0, 0], [1.05, 0.09, 0.8]),
    ...[-1, 1].map((side) => toys.pill(0.07, 0.5, felt, [side * 0.55, 0.07, 0], [PI / 2, 0, 0])),
    toys.rod(0.32, 0.36, felt, [0, 0.2, 0], [0, 0, 0], 0.27),
    ...[-1, 1].map((side) => toys.ball(0.16, felt, [side * 0.12, 0.38, 0], [1, 0.5, 1.5])),
    toys.rod(0.325, 0.08, band, [0, 0.08, 0]),
  );
  return one;
}

function house(toys, w, h, color, text) {
  const one = new Group();
  const [wall, dark, glass] = [toys.paint(color, { rough: 0.8, light: 0.5 }), toys.paint("#5d3a21", { rough: 0.8 }), toys.paint("#2a1c14", { rough: 0.4 })];
  one.add(
    ...toys.pack([
      toys.box(w, h, 0.5, wall, [0, h / 2, 0]),
      ...Array.from({ length: Math.round(h / 0.34) }, (_, n) => toys.box(w, 0.025, 0.02, dark, [0, 0.3 + n * 0.34, 0.26])),
      toys.box(w + 0.24, 0.16, 0.7, dark, [0, h + 0.06, 0]),
      toys.box(w + 0.16, 0.1, 0.9, dark, [0, h * 0.52, 0.5]),
      ...[-1, 1].map((side) => toys.rod(0.05, h * 0.52, dark, [side * (w / 2 - 0.05), h * 0.26, 0.85])),
      toys.box(w * 0.3, h * 0.36, 0.04, glass, [0, h * 0.18, 0.26]),
      ...[-1, 1].map((side) => toys.box(w * 0.2, h * 0.17, 0.04, glass, [side * w * 0.32, h * 0.7, 0.26])),
    ]),
  );
  if (text) {
    const sign = placard(toys, text, { w: w * 0.8, h: h * 0.2, color: "#f0dcae", frame: "#5d3a21", inks: ["#7a2a12"] });
    sign.position.set(0, h * 0.94, 0.42);
    one.add(sign);
  }
  return one;
}

// How far the pistols point upwards where there is no room between the two.
const SKY = 1.35;
// What each of them draws: a pistol, with a flag in it that says what it would have done.
function pistol(toys, text, water, up) {
  const one = new Group();
  const [body, grip] = water ? [toys.paint("#19c2b0", { rough: 0.2 }), toys.paint("#ff8f2e", { rough: 0.2 })] : [toys.paint("#5b6475", { metal: 1, rough: 0.3 }), toys.paint("#7a4a24", { rough: 0.5 })]; // prettier-ignore
  one.add(
    toys.rod(0.05, 0.5, body, [0.25, 0, 0], [0, 0, PI / 2]),
    toys.ball(0.1, body, [0.04, 0, 0], [1.2, 1, 0.8]),
    toys.box(0.1, 0.26, 0.08, grip, [-0.05, -0.15, 0], [0, 0, -0.25]),
  );
  if (!water) {
    one.flag = new Group();
    one.flag.position.set(0.5, 0, 0);
    const words = letters(toys, text, { w: 0.86, h: 0.5, inks: ["#d3122e"] });
    words.position.z = 0.03;
    one.words = words;
    const cloth = new Group();
    // Upright it stands beside its pole, which points at the sky.
    if (up) cloth.position.set(0.78, -0.34, 0);
    else cloth.position.set(0.52, -0.3, 0);
    cloth.rotation.z = up ? -SKY : 0;
    cloth.add(toys.brick(0.92, 0.56, 0.03, 0.03, toys.paint("#fff8e6", { rough: 0.7 })), words);
    if (up) cloth.scale.setScalar(0.7);
    one.flag.add(cloth, toys.rod(0.015, 1, toys.paint("#efe6d2"), [0.5, 0, 0], [0, 0, PI / 2]));
    one.add(one.flag);
  }
  return one;
}

function heart(toys) {
  const draw = (s) => {
    s.moveTo(0, -0.5);
    s.bezierCurveTo(-0.85, 0.05, -0.5, 0.62, 0, 0.26);
    s.bezierCurveTo(0.5, 0.62, 0.85, 0.05, 0, -0.5);
  };
  return toys.slab("love", 0.22, 0.08, draw, toys.paint("#ff2f5e", { rough: 0.2, glow: 0.35 }));
}

export function duel({ toys, all, board, value, round, say, up, own }) {
  const sand = toys.paint("#dca86a", { rough: 0.95, light: 0.5 });
  const street = new Group();
  street.add(toys.ball(1, sand, [0, FLOOR - 0.5, 0.6], [18, 0.6, 9]));
  const town = new Group();
  const list = up
    ? [[-1.95, 2, 4.1, "#c98d56", "SALOON"], [0, 1.6, 3, "#a86f49", ""], [1.95, 2, 3.7, "#d1a06a", "BANK"]] // prettier-ignore
    : [[-5.6, 2.8, 3.6, "#b67a4c", ""], [-2.75, 2.7, 4.3, "#c98d56", "SALOON"], [2.75, 2.6, 3.9, "#d1a06a", "BANK"], [5.5, 2.7, 4.4, "#a86f49", ""]]; // prettier-ignore
  for (const [x, w, h, color, text] of list) {
    const one = house(toys, w, h, color, text);
    one.position.set(x, FLOOR, -1.6);
    one.rotation.y = -x * 0.06;
    town.add(one);
  }
  // What it is about hangs in the middle of the street, on two nails.
  const gate = new Group();
  const wood = toys.paint("#6b4226", { rough: 0.8 });
  const wide = up ? 2.7 : 3.7;
  const tall = up ? 4 : 3.75;
  gate.add(
    ...toys.pack([
      ...[-1, 1].map((side) => toys.box(0.16, tall, 0.16, wood, [(side * wide) / 2, tall / 2, 0])),
      toys.box(wide + 0.6, 0.18, 0.2, wood, [0, tall, 0]),
    ]),
  );
  const score = new Group();
  score.position.set(up ? -0.95 : -1.15, tall - 0.12, 0.05);
  const plate = placard(toys, `${value ?? 121} : ${value ?? 121}`, {
    w: up ? 1.9 : 2.3,
    h: up ? 0.72 : 0.86,
    color: "#8a5a33",
    frame: "#4a2c17",
    inks: ["#fff3d6"],
  });
  plate.position.set(up ? 0.95 : 1.15, up ? -0.62 : -0.72, 0);
  score.add(plate, ...[0, up ? 1.9 : 2.3].map((x) => toys.rod(0.018, 0.36, toys.paint("#2b1a10"), [x, -0.1, 0.02])));
  gate.add(score);
  gate.position.set(0, FLOOR, -0.4);
  const water = round === 2;
  const pair = [own, { hair: "#2f7bff" }].map((look, n) => {
    const side = n ? 1 : -1;
    const one = pfeil(toys, { ...look, hat: null, cheeks: false, face: "flat" });
    const hat = stetson(toys, n ? "#3b2a1e" : "#8a5a33");
    hat.position.set(0, 1.27, 0);
    hat.rotation.x = 0.1;
    one.crest.visible = false;
    one.body.add(hat, toys.ball(0.07, toys.paint("#ffc94d", { metal: 1, rough: 0.2 }), [0.13, 0.62, 0.3], [1, 1, 0.4]));
    // The picture comes so close that every corner would show.
    one.body.add(toys.turned("round", ROUND, toys.paint("#f4f1ea", { rough: 0.24, light: 0.75 })));
    // A scarf in the color of the player.
    one.body.add(toys.ring(0.27, 0.055, toys.paint(look.hair ?? "#ffb02e", { rough: 0.6 }), [0, 0.58, 0], [PI / 2, 0, 0]));
    const gun = pistol(toys, say("duel_bang"), water, up);
    if (n && gun.words) gun.words.scale.x *= -1;
    all.add(one, gun);
    return { one, gun, side, hat };
  });
  const drops = water
    ? pair.map(
        () =>
          toys.pack(
            Array.from({ length: 26 }, () => toys.ball(0.07, toys.paint("#5cc9ff", { rough: 0.05, glow: 0.3 }), [0, -50, 0])),
            false,
          )[0],
      )
    : [];
  const love = heart(toys);
  love.visible = false;
  all.add(street, town, gate, love, ...drops);
  const size = up ? 0.96 : 1.42;
  const [apart, z] = up ? [1.2, 2] : [3.2, 2];
  const head = FLOOR + 1.02 * size;
  const point = drops[0]?.matrix.clone();
  return {
    long: 7,
    low: 0.1,
    colors: ["#ff9a3c", "#ffd27a"],
    seen: [
      [board],
      [street],
      [town],
      ...pair.map(({ one }) => [one, 0, ONE]),
      ...pair.map(({ one }) => [one, DRAWS, Infinity]),
      ...pair.map(({ gun }) => [gun]),
      ...drops.map((one) => [one]),
      [love, DRAWS + 1.2, Infinity],
      [gate],
    ],
    sounds: [
      [0.1, "bell"],
      [ONE, "tick"],
      [ONE + 0.4, "tick"],
      [TWO, "tick"],
      [TWO + 0.4, "tick"],
      [WIDE, "cricket"],
      ...(round === 1 ? [[DRAWS, "pop"], [DRAWS + 0.12, "pop"], [DRAWS + 0.55, "clink"], [DRAWS + 1, "laugh"]] : []), // prettier-ignore
      ...(round === 2 ? [[DRAWS, "splat"], [DRAWS + 0.1, "water", { volume: 0.7 }], [DRAWS + 0.55, "clink"], [DRAWS + 1.2, "laugh"]] : []), // prettier-ignore
      ...(round > 2 ? [[DRAWS + 0.95, "squeak"], [DRAWS + 1.2, "aww"], [DRAWS + 1.25, "ding"]] : []), // prettier-ignore
    ],
    camera: { from: [-0.3, -0.5, 12.2], to: [0, 0, 0], fov: 28 },
    high: { from: [-0.2, -0.3, 12.6], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      board.position.y = -14;
      const drawn = smooth(t, DRAWS - 0.06, DRAWS + 0.04) * (round > 2 ? 0 : 1);
      const makes = round > 2 ? smooth(t, DRAWS + 0.1, DRAWS + 1) : 0;
      const jolt = hit(t, DRAWS, 6) * (round > 2 ? 0 : 1);
      pair.forEach(({ one, gun, side, hat }, n) => {
        const from = side * apart;
        const x = mix(from, side * 0.42 * size, makes);
        one.position.set(x + side * jolt * 0.16, FLOOR + 0.05 + Math.abs(wave(t, 11)) * 0.25 * (makes > 0 && makes < 1 ? 1 : 0), z);
        one.scale.setScalar(size);
        // They look at each other, and the picture sees them from the side.
        one.rotation.set(0, -side * mix(0.85, 0.55, makes), side * (makes === 1 ? -0.16 : -jolt * 0.18));
        const itches = t > WIDE && t < DRAWS ? Math.abs(wave(t, 24, n)) * 0.12 : 0;
        const near = n ? 0 : 1;
        one.arm(near, drawn * 0.42 + 0.12 + itches, 0.15 + drawn * 1.1 + makes * 0.9);
        one.arm(1 - near, 0.16 + itches + makes * 0.2, 0.1 + makes * 0.9);
        one.eyes.look(0.5 * wave(Math.floor(t * 2.5), 2.4, n), 0);
        const wet = water ? smooth(t, DRAWS + 0.15, DRAWS + 0.25) * (1 - smooth(t, DRAWS + 1.5, DRAWS + 1.6)) : 0;
        one.eyes.shut(
          round > 2 ? mix(0.6, 0.1, makes) : Math.max(0.6 - 0.4 * smooth(t, DRAWS + 0.8, DRAWS + 1), wet),
          round > 2 ? -0.2 * (1 - makes) : -0.2 * (1 - drawn),
        );
        one.mouth(wet || (drawn && t < DRAWS + 0.5) ? 1 : 0);
        if (makes > 0.6) one.sulk(false);
        hat.position.y = 1.27 + jolt * 0.35;
        gun.visible = drawn > 0;
        gun.position.set(x - side * 0.62 * size, FLOOR + 0.98 * size, z + 0.45);
        const held = size * (up ? 0.72 : 1);
        gun.scale.set(-side * held, held, held);
        // On an upright screen there is no room between them, so they aim at the sky.
        gun.rotation.z = side * (jolt * 0.5 - (up && !water ? SKY : 0));
        if (gun.flag) {
          const pops = land(t, DRAWS + 0.02 + n * 0.1, DRAWS + 0.24 + n * 0.1, 0.25);
          gun.flag.scale.setScalar(Math.max(0.01, pops));
          gun.flag.rotation.x = wave(t, 5, n) * 0.12;
        }
      });
      // Two jets of water, each into the face of the other.
      drops.forEach((many, n) => {
        const side = n ? 1 : -1;
        const runs = t - DRAWS;
        for (let k = 0; k < 26; k += 1) {
          const own1 = runs - k * 0.055;
          const life = own1 % 0.72;
          const on = own1 > 0 && runs < 1.5 + life;
          const p = clamp(life / 0.42);
          const splash = Math.max(0, life - 0.42);
          const chance = ((k * 37) % 11) / 11 - 0.5;
          const start = side * (apart - 1.1 * size);
          const goal = -side * (apart - 0.3 * size);
          const px = mix(start, goal, p) + (splash ? side * splash * (0.8 + chance) * 1.5 : 0);
          const py = FLOOR + 0.98 * size + Math.sin(p * PI) * 0.35 + (splash ? splash * (2 + chance * 4) - splash * splash * 12 : 0);
          point.makeScale(...[1, 1, 1].map(() => (on ? 0.075 * size * (1 + chance * 0.6) : 0.0001)));
          point.setPosition(px, py, z + 0.42 + n * 0.12 + (splash ? chance * splash * 2 : 0));
          many.setMatrixAt(k, point);
        }
        many.instanceMatrix.needsUpdate = true;
      });
      // Something was hit after all.
      const falls = round < 3 ? smooth(t, DRAWS + 0.45, DRAWS + 0.75) : 0;
      score.rotation.z = -falls * 0.62 - hit(t, DRAWS + 0.75, 3) * (falls ? 1 : 0) * wave(t - DRAWS - 0.75, 9) * 0.35 + wave(t, 1.4) * 0.02 * (1 - falls);
      const loves = round > 2 ? land(t, DRAWS + 1.05, DRAWS + 1.4, 0.25) : 0;
      love.visible = loves > 0;
      love.position.set(0, FLOOR + 2.35 * size + wave(t, 3) * 0.05, z + 0.2);
      love.scale.setScalar(Math.max(0.01, loves * size * 0.85 * (1 + 0.08 * Math.max(0, wave(t, 7)))));
      love.rotation.y = wave(t, 2) * 0.35;
      // From one pair of eyes to the other, and nothing happens.
      const eyes = t > ONE && t < WIDE ? (t < TWO ? -1 : 1) : 0;
      let look;
      if (eyes) {
        const k = (t - (eyes < 0 ? ONE : TWO)) / 0.8;
        const [x, back] = [eyes * apart, mix(up ? 2.9 : 2.5, up ? 2.5 : 2.1, k)];
        const turn = -eyes * 0.85;
        look = {
          from: [x + Math.sin(turn) * back - eyes * 0.05, head - 0.1, z + Math.cos(turn) * back],
          to: [x + (up ? 0 : Math.sin(turn) * 0.3), head + 0.02, z],
          fov: up ? 30 : 24,
          shot: eyes < 0 ? 1 : 2,
        };
      } else {
        const near = smooth(t, WIDE, DRAWS) * 0.5 + smooth(t, DRAWS + 1, 6.8) * 0.5;
        look = up
          ? { from: [-0.2, -0.2, mix(12.8, 12, near)], to: [0, 0.35, 0], shot: t < ONE ? 0 : 3 }
          : { from: [mix(-0.4, 0.2, near), -0.5, mix(12.2, 11.2, near)], to: [0, -0.35, 0], shot: t < ONE ? 0 : 3 };
      }
      return {
        ...look,
        title: t > DRAWS + (round > 2 ? 1.2 : 0.75) ? { text: say(`duel_${round}`), color: round > 2 ? "#ff7a9c" : "#ffd27a" } : null,
        cue: "night",
        light: {
          key: 5.2,
          keyWide: 0.9,
          cool: 0,
          env: 0.75,
          rim: 2.6,
          wall: 0.5,
          tubes: 0,
          beams: 0,
          burst: 0,
          words: 0,
          phones: 0,
          people: 0.02,
          wild: 0,
          exposure: 1.1,
        },
        shake: 0.6 * jolt,
      };
    },
  };
}
