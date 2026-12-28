/*
 * The third weak visit in a row: somebody has to look after the dart. The rescue comes with a blanket and a cocoa, everybody looks
 * worried, and then there is a diagnosis: it sulks. The second time the whole clinic drives up, for a second opinion. The third time
 * a helicopter brings what helps: a cup, for brave throwing.
 */
import { Group } from "three";
import { pfeil, wheel } from "../../engine/cast.js";
import { letters, placard } from "../../engine/signs.js";
import { FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const { PI } = Math;
// When whoever comes has stopped, when the blanket and the cocoa are there, when the cup lands, and the diagnosis, in seconds.
const [STOPS, WRAPS, COCOA, LANDS, SAYS] = [1, 1.75, 2.3, 2.4, 3.3];

const heart = (s) => {
  s.moveTo(0, -0.42);
  s.bezierCurveTo(-0.62, 0.02, -0.42, 0.46, -0.16, 0.42);
  s.bezierCurveTo(-0.06, 0.4, 0, 0.32, 0, 0.24);
  s.bezierCurveTo(0, 0.32, 0.06, 0.4, 0.16, 0.42);
  s.bezierCurveTo(0.42, 0.46, 0.62, 0.02, 0, -0.42);
};
const red = (toys) => toys.paint("#e8232f", { rough: 0.25 });
const love = (toys, size, at) => {
  const one = toys.slab("love", 0.18, 0.05, heart, red(toys), at);
  one.scale.setScalar(size);
  return one;
};

function nurse(toys) {
  const one = pfeil(toys, { hair: "#ff8a3c", cheeks: true });
  const white = toys.paint("#ffffff", { rough: 0.4, glow: 0.1 });
  one.body.add(toys.brick(0.5, 0.2, 0.34, 0.07, white, [0, 1.24, 0.08], [-0.15, 0, 0]), love(toys, 0.17, [0, 1.25, 0.29]));
  return one;
}

// A lamp on the roof: what is inside of it turns.
function lamp(toys, at) {
  const one = new Group();
  const blue = toys.paint("#1c6bff", { rough: 0.15, glow: 1.6 });
  one.turns = new Group();
  one.turns.position.y = 0.16;
  one.turns.add(toys.rod(0.13, 0.5, blue, [0.18, 0, 0], [0, 0, PI / 2], 0.2));
  one.add(toys.rod(0.24, 0.08, toys.paint("#17181d"), [0, 0, 0]), toys.ball(0.17, blue, [0, 0.14, 0]), one.turns);
  one.position.set(...at);
  return one;
}

// The van from its side, 5.4 long, with its nose to the right.
function van(toys, text) {
  const one = new Group();
  const white = toys.paint("#ffffff", { rough: 0.16, light: 0.8 });
  const glass = toys.paint("#8fd8ff", { rough: 0.05, light: 1.5, glow: 0.15 });
  const side = (s) => {
    s.moveTo(-2.7, 0.35);
    s.lineTo(-2.7, 2.5);
    s.quadraticCurveTo(-2.7, 2.7, -2.5, 2.7);
    s.lineTo(1.05, 2.7);
    s.quadraticCurveTo(1.35, 2.7, 1.5, 2.4);
    s.lineTo(1.95, 1.5);
    s.quadraticCurveTo(2.7, 1.42, 2.7, 0.95);
    s.lineTo(2.7, 0.35);
    s.lineTo(-2.7, 0.35);
  };
  const pane = (s) => {
    s.moveTo(0.75, 1.5);
    s.lineTo(0.75, 2.3);
    s.lineTo(1.2, 2.3);
    s.lineTo(1.6, 1.5);
    s.lineTo(0.75, 1.5);
  };
  one.add(
    toys.slab("van", 1.9, 0.09, side, white),
    toys.slab("pane", 0.06, 0.02, pane, glass, [0, 0, 0.96]),
    toys.box(5.36, 0.24, 0.06, red(toys), [0, 1.02, 0.95]),
    love(toys, 0.75, [-1, 2.08, 1]),
    toys.ball(0.17, toys.paint("#fff3c4", { glow: 1.6 }), [2.66, 0.95, 0.62]),
  );
  const words = letters(toys, text, { w: 3.2, h: 0.5 });
  words.position.set(-0.98, 1.44, 0.985);
  one.add(words);
  one.wheels = [-1.6, 1.65].map((x) => wheel(toys, 0.5, [x, 0.5, 0.86]));
  one.lamps = [lamp(toys, [0.55, 2.74, 0])];
  one.add(...one.wheels, ...one.lamps);
  return one;
}

// The whole clinic, on wheels, with somebody at each window.
function clinic(toys, text) {
  const one = new Group();
  const [white, roof] = [toys.paint("#f3f6fc", { rough: 0.4 }), red(toys)];
  one.add(toys.brick(5.2, 2.9, 1.8, 0.08, white, [0, 1.9, 0]), toys.brick(5.5, 0.26, 2.1, 0.08, roof, [0, 3.42, 0]));
  one.add(toys.brick(4.6, 0.62, 0.1, 0.08, toys.paint("#1c5fe0", { rough: 0.3 }), [0, 2.92, 0.93]));
  const words = letters(toys, text, { w: 4.4, h: 0.54, inks: ["#ffffff"] });
  words.position.set(0, 2.92, 1);
  one.add(words);
  const lit = toys.paint("#ffd977", { rough: 0.6, glow: 0.7 });
  const frame = toys.paint("#ffffff", { rough: 0.3 });
  one.peeks = [-1.85, 1.85].flatMap((x) =>
    [0.95, 1.95].map((y) => {
      one.add(toys.box(1.1, 0.8, 0.04, lit, [x, y, 0.91]), toys.brick(1.26, 0.12, 0.3, 0.04, frame, [x, y - 0.42, 0.98]));
      const who = nurse(toys);
      who.scale.setScalar(0.52);
      who.at = [x, y];
      who.traverse((part) => (part.castShadow = false));
      one.add(who);
      return who;
    }),
  );
  one.add(
    toys.box(1.5, 1.75, 0.05, toys.paint("#8fd8ff", { rough: 0.05, light: 1.4, glow: 0.2 }), [0, 1.36, 0.9]),
    toys.box(0.07, 1.75, 0.08, frame, [0, 1.36, 0.92]),
    love(toys, 0.7, [0, 1.75, 0.98]),
  );
  one.wheels = [-1.9, -0.65, 0.65, 1.9].map((x) => wheel(toys, 0.42, [x, 0.42, 0.8]));
  one.lamps = [lamp(toys, [-1.6, 3.58, 0]), lamp(toys, [1.6, 3.58, 0])];
  one.add(...one.wheels, ...one.lamps);
  return one;
}

export function helicopter(toys) {
  const one = new Group();
  const white = toys.paint("#ffffff", { rough: 0.16, light: 0.8 });
  const [dark, glass] = [toys.paint("#22242c", { rough: 0.35 }), toys.paint("#8fd8ff", { rough: 0.05, light: 1.5, glow: 0.15 })];
  one.add(
    toys.ball(0.8, white, [0, 0, 0], [1.25, 0.92, 0.95]),
    toys.ball(0.66, glass, [0.42, 0.08, 0], [1, 0.85, 1.02]),
    toys.rod(0.1, 1.8, white, [-1.6, 0.18, 0], [0, 0, PI / 2], 0.24),
    toys.brick(0.4, 0.62, 0.08, 0.05, red(toys), [-2.4, 0.42, 0]),
    love(toys, 0.6, [-0.42, -0.02, 0.76]),
    toys.rod(0.06, 0.3, dark, [0, 0.84, 0]),
    ...[-0.5, 0.5].flatMap((z) => [
      toys.pill(0.045, 1.5, dark, [0.05, -0.95, z], [0, 0, PI / 2]),
      toys.rod(0.035, 0.3, dark, [-0.35, -0.78, z]),
      toys.rod(0.035, 0.3, dark, [0.45, -0.78, z]),
    ]),
  );
  one.blades = new Group();
  one.blades.position.y = 1;
  one.blades.add(toys.brick(3.3, 0.03, 0.16, 0.01, dark), toys.brick(0.16, 0.03, 3.3, 0.01, dark));
  one.back = toys.brick(0.62, 0.08, 0.03, 0.01, dark, [-2.4, 0.42, 0.1]);
  one.add(one.blades, one.back);
  return one;
}

// The cup, 2.1 high, and what it is for.
function trophy(toys, text) {
  const one = new Group();
  const gold = toys.paint("#ffb92e", { metal: 1, rough: 0.14, light: 1.4 });
  const bowl = [
    [0, 0.98],
    [0.12, 1],
    [0.44, 1.16],
    [0.62, 1.5],
    [0.68, 2.05],
    [0.74, 2.1],
    [0.66, 2.1],
    [0.5, 1.4],
    [0, 1.2],
  ];
  one.add(
    toys.brick(1.7, 0.72, 0.7, 0.07, toys.paint("#5b3a22", { rough: 0.35 }), [0, 0.36, 0]),
    toys.rod(0.36, 0.1, gold, [0, 0.77, 0], [0, 0, 0], 0.2),
    toys.rod(0.09, 0.3, gold, [0, 0.92, 0]),
    toys.turned("trophy", bowl, gold),
  );
  for (const side of [-1, 1]) one.add(toys.ring(0.32, 0.06, gold, [side * 0.72, 1.62, 0], [0, 0, 0]));
  one.add(love(toys, 0.55, [0, 1.62, 0.62]), toys.brick(1.5, 0.56, 0.04, 0.03, toys.paint("#fff6df", { rough: 0.5 }), [0, 0.36, 0.36]));
  const words = letters(toys, text, { w: 1.42, h: 0.52 });
  words.position.set(0, 0.36, 0.4);
  one.add(words);
  return one;
}

function mug(toys) {
  const one = new Group();
  const cream = toys.paint("#fff6df", { rough: 0.25 });
  one.add(
    toys.rod(0.17, 0.3, cream, [0, 0, 0]),
    toys.ring(0.1, 0.03, cream, [0.2, 0, 0]),
    toys.rod(0.145, 0.02, toys.paint("#6e3f20", { rough: 0.3 }), [0, 0.15, 0]),
    love(toys, 0.2, [0, 0, 0.17]),
  );
  one.steam = [0, 1, 2].map((n) => {
    const puff = toys.ball(0.05, toys.paint("#ffffff", { rough: 0.9, glow: 0.35 }));
    puff.off = n / 3;
    one.add(puff);
    return puff;
  });
  return one;
}

export function ambulance({ d, toys, all, board, round, say, up, own }) {
  const flies = round > 2;
  const comes = flies ? helicopter(toys) : round > 1 ? clinic(toys, say("ambulance_house")) : van(toys, say("ambulance_van"));
  const hero = pfeil(toys, own);
  hero.sulk();
  const wool = toys.paint("#d9402f", { rough: 0.85, light: 0.6, double: true });
  const cream = toys.paint("#fff6df", { rough: 0.85 });
  const blanket = new Group();
  const folds = [
    [0.33, 0.78],
    [0.4, 0.74],
    [0.46, 0.6],
    [0.55, 0.3],
    [0.62, 0.06],
  ];
  blanket.add(
    toys.turned("blanket", folds, wool),
    toys.ring(0.475, 0.022, cream, [0, 0.56, 0], [PI / 2, 0, 0]),
    toys.ring(0.56, 0.022, cream, [0, 0.28, 0], [PI / 2, 0, 0]),
  );
  hero.body.add(blanket);
  const cocoa = mug(toys);
  const nurses = [nurse(toys), nurse(toys)];
  const sheet = placard(toys, say(`ambulance_${round}`), up ? { w: 3.3, h: 1.3 } : { w: 4.6, h: 1.7 });
  const cup = trophy(toys, say("ambulance_cup"));
  const rope = toys.rod(0.03, 1, toys.paint("#d8dce6", { rough: 0.5 }), [0, 0, 0]);
  all.add(comes, hero, cocoa, ...nurses, sheet, ...(flies ? [cup, rope] : []));
  // On an upright screen whoever comes stops on a stage above, and the dart sits before it.
  const size = up ? (round > 1 ? 0.62 : 0.66) : 1;
  const [road, back] = up ? [FLOOR + (flies ? 2.3 : 1.75), -0.4] : [FLOOR, 0];
  if (up)
    all.add(
      toys.brick(3.9, 0.16, 2, 0.05, toys.paint("#3b4260", { rough: 0.5 }), [0, road - 0.08, back + 0.1]),
      ...[-1.7, 1.7].map((x) => toys.rod(0.08, road - FLOOR, toys.paint("#9aa1ad", { metal: 1, rough: 0.3 }), [x, (road + FLOOR) / 2, back])),
    );
  const mine = up ? [0, 2.6] : [2.75, 2.5];
  const tall = up ? 1.2 : 1.45;
  const stops = up ? 0 : -1.55;
  comes.scale.setScalar(size);
  return {
    long: 6.6,
    low: 0,
    colors: ["#2f7bff", "#ff3048"],
    seen: [
      [board],
      [comes, STOPS, flies ? LANDS + 0.35 : 99],
      ...nurses.map((one) => [one, flies ? 0 : 1.7]),
      [cocoa, COCOA + 0.2, flies ? COCOA + 0.3 : 99],
      [sheet, SAYS + 0.2],
      ...(flies ? [[cup, LANDS], [rope]] : []),
    ],
    sounds: [
      ...(flies
        ? [
            [0, "motor", { until: LANDS + 0.9 }],
            [LANDS, "thud"],
            [SAYS + 0.25, "tada"],
            [SAYS + 0.5, "boing"],
          ]
        : [
            [0, "siren", { volume: 0.75, until: STOPS + 0.5 }],
            [STOPS, "squeak"],
            [WRAPS, "whoosh"],
            [COCOA, "clink"],
            [SAYS + 0.8, "laugh"],
            [SAYS + 1.3, "honk", { volume: 0.6 }],
          ]),
      [SAYS, "boom"],
    ],
    camera: { from: [-0.4, -0.1, 12.4], to: [0, 0.2, 0], fov: 28 },
    high: { from: [-0.2, 0.2, 12.6], to: [0, 0.8, 0], fov: 28 },
    // The lamps are blue and turn slowly; nothing flashes.
    light: { cool: 0, key: 4.2, keyWide: 0.7, words: 0, wall: 0.4, burst: 0.1, beams: 0.7, tubes: 0.9, chase: 1, speed: 2, people: 0.5, wild: 0.1 },
    at(t) {
      board.position.y = -14;
      const cured = flies ? smooth(t, SAYS + 0.1, SAYS + 0.3) : 0;
      if (flies) {
        const [near, away] = [out(t, 0, LANDS, 2), into(t, LANDS + 0.35, LANDS + 1.5, 2)];
        const x = up ? 0.35 : -0.9;
        const high = mix(up ? 6 : 5.5, up ? 3 : 1.55, near) + away * 6;
        comes.position.set(mix(up ? -4 : -9, x, near) + away * 2, high + wave(t, 5) * 0.05, up ? back + 0.4 : 0.8);
        comes.rotation.z = -0.22 * (1 - near) - 0.1 * away;
        comes.blades.rotation.y = t * 17;
        comes.back.rotation.z = t * 19;
        // The cup hangs from it, and lands with a little weight.
        const down = into(t, 0.9, LANDS, 1.4);
        const k = up ? 0.72 : 0.95;
        cup.scale.set(k * (1 + hit(t, LANDS, 7) * 0.1), k * (1 - hit(t, LANDS, 7) * 0.12), k);
        cup.position.set(t < LANDS ? comes.position.x : x, mix(high - 3.6 * (up ? 0.8 : 0.9), road, down), up ? back + 0.4 : 0.9);
        const [top, low] = [comes.position.y - 0.7 * size, cup.position.y + 2.05 * k];
        rope.visible = t < LANDS + 0.35;
        rope.position.set(comes.position.x, (top + low) / 2, cup.position.z);
        rope.scale.y = Math.max(0.05, top - low);
      } else {
        const drives = out(t, 0, STOPS, 2.4);
        comes.position.set(mix(up ? -6 : -10.5, stops, drives), road, back);
        const brakes = hit(t, STOPS - 0.12, 5) * wave(t - STOPS, 15);
        comes.rotation.z = -brakes * 0.035;
        for (const one of comes.wheels) one.rotation.z = -comes.position.x / 0.5;
        for (const one of comes.lamps) one.turns.rotation.y = t * 7;
        comes.peeks?.forEach((one, n) => {
          const pops = land(t, STOPS + 0.35 + n * 0.17, STOPS + 0.7 + n * 0.17, 0.15);
          one.visible = pops > 0.02;
          one.position.set(one.at[0], mix(one.at[1] - 0.9, one.at[1] - 0.4, pops), 0.95);
          one.scale.set(0.52, 0.52 * Math.max(0.05, pops), 0.4);
          one.eyes.look(0.7, -0.4);
          one.mouth(t > SAYS && t < SAYS + 1.2 ? 1 : 0);
        });
      }
      if (cured) d.set.paper.at((t - SAYS) * 1.1);
      // Two of them hop to the dart, one to each side, and look worried.
      nurses.forEach((one, n) => {
        const side = n ? 1 : -1;
        const go = flies ? 1 : smooth(t, STOPS + 0.1 + n * 0.12, WRAPS - 0.05 + n * 0.12);
        const hop = go > 0 && go < 1 ? Math.abs(Math.sin(go * PI * 3)) * 0.4 : cured * Math.abs(wave(t, 8, n)) * 0.3;
        const at = [mine[0] + side * (up ? 1.12 : 1.38), mine[1] - (up ? 0.3 : 0.4)];
        one.visible = go > 0;
        one.position.set(mix(up ? 0.4 : 0.6, at[0], go), FLOOR + hop, mix(back + 1.2, at[1], go));
        one.scale.setScalar(up ? 0.86 : 1.05);
        one.rotation.y = -side * mix(0.75, 0.3, cured);
        // After a while they look at each other, and then at us.
        const puzzled = (1 - cured) * smooth(t, SAYS + 1.5, SAYS + 1.7);
        one.eyes.look(-side * mix(0.5, t > SAYS + 2.5 ? 0 : 0.8, puzzled), 0.1);
        one.mouth(t > SAYS + 0.1 && t < SAYS + 1 ? 1 : cured);
        const gives = !flies && n === 0 ? smooth(t, WRAPS - 0.2, WRAPS) * (1 - smooth(t, WRAPS + 0.15, WRAPS + 0.4)) : 0;
        one.both(Math.max(gives * 0.7, cured * (0.8 + wave(t, 12, n) * 0.15), 0.12), 0.3 * gives);
        one.body.rotation.x = (1 - cured) * smooth(t, COCOA, COCOA + 0.3) * 0.14;
      });
      // The dart sulks: it doesn't look at anybody, and turns away from the diagnosis. The cocoa it takes all the same.
      const wrapped = flies ? 1 - smooth(t, SAYS, SAYS + 0.25) : land(t, WRAPS - 0.25, WRAPS + 0.1, 0.15);
      const away = flies ? 0 : smooth(t, SAYS + 1.2, SAYS + 1.45);
      const sips = flies ? 0 : smooth(t, SAYS + 1.9, SAYS + 2.15);
      hero.position.set(mine[0], FLOOR + cured * Math.abs(wave(t, 7.5)) * 0.55, mine[1]);
      hero.scale.setScalar(tall);
      hero.rotation.y = (up ? 0 : -0.12) + away * 0.85 + cured * wave(t, 6) * 0.2;
      hero.body.rotation.z = -0.1 * away + hit(t, SAYS + 1.2, 4) * wave(t, 20) * 0.04;
      hero.eyes.shut(mix(mix(0.42, 1, away), 0, cured), mix(0.5, 0, cured));
      hero.eyes.look(mix(up ? 0 : -0.3, 0, cured), mix(-0.2, 0.3, cured));
      hero.mouth(cured);
      hero.both(mix(0.05, 0.95 + wave(t, 13) * 0.1, cured), 0);
      blanket.visible = wrapped > 0.02;
      blanket.position.y = flies ? 0 : mix(1.5, 0, wrapped);
      blanket.scale.set(1 + (flies ? 1 - wrapped : 0) * 0.8, flies ? Math.max(0.05, wrapped) : 1, 1 + (flies ? 1 - wrapped : 0) * 0.8);
      const hands = flies ? 1 : land(t, COCOA - 0.2, COCOA + 0.1, 0.2);
      cocoa.visible = hands > 0.02 && cured < 0.5;
      const turn = hero.rotation.y;
      const [side, front] = [mix(0.36, 0.12, sips), 0.62];
      cocoa.position.set(
        mine[0] + (side * Math.cos(turn) + front * Math.sin(turn)) * tall,
        FLOOR + mix(0.5, 0.74, sips) * tall,
        mine[1] + (front * Math.cos(turn) - side * Math.sin(turn)) * tall,
      );
      cocoa.scale.setScalar(tall * Math.max(0.01, hands) * 1.15);
      cocoa.rotation.set(-0.5 * sips, turn, 0);
      cocoa.steam.forEach((puff) => {
        const k = (t * 0.7 + puff.off) % 1;
        puff.position.set(Math.sin(k * 7 + puff.off * 9) * 0.05, 0.2 + k * 0.42, 0);
        puff.scale.setScalar(0.05 * (0.5 + k) * (1 - k * k));
      });
      const k = into(t, SAYS - 0.25, SAYS, 2);
      sheet.visible = k > 0.01;
      sheet.position.set(up ? 0 : -1.75, up ? (flies ? 2.95 : round > 1 ? 3.1 : 2.75) : 1.15, mix(7, up ? 0.9 : 2.2, k));
      sheet.rotation.z = -0.035 + hit(t, SAYS, 5) * wave(t, 26) * 0.05;
      // Close to the dart when it turns away.
      const near = flies ? 0 : smooth(t, SAYS + 1, SAYS + 1.8);
      return {
        from: up ? [-0.2, 0.2, mix(12.6, 12, near)] : [mix(-0.4, 0.5, near), -0.1, mix(12.4, 11.2, near)],
        to: up ? [0, mix(0.8, 0.7, near), 0] : [mix(0, 0.35, near), -0.18, 0],
        shake: 0.9 * hit(t, SAYS, 6) + (flies ? 0.7 * hit(t, LANDS, 6) : 0),
        light: { key: mix(4.2, 5, cured), beams: mix(0.7, 1, cured) },
        mode: cured > 0.5 ? "up" : "cross",
      };
    },
  };
}
