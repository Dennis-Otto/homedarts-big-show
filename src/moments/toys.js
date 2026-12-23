/*
 * The small surprises, one after the other. Each builds its toys and moves them by the time: the best second first, two or
 * three in all. `v` is the version that chance chose, from 0 to 1; `value` is what the surprise is about, such as 26.
 * The joke is on the toast, never on the player.
 */
import { Group, SphereGeometry } from "three";
import {
  balloon,
  bull as bullOf,
  chili as chiliOf,
  cloud,
  dog as dogOf,
  door,
  duck as duckOf,
  pfeil,
  plate,
  snail as snailOf,
  TAU,
  toaster as toasterOf,
  turtle,
  twenty as twentyOf,
  wheel,
} from "../engine/cast.js";
import { rounded, thrown } from "../engine/props.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth, span } from "./kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// Jumps on the spot, and is pressed flat each time it lands.
const hops = (t, pace, high) => {
  const k = (t / pace) % 1;
  return { y: high * 4 * k * (1 - k), press: Math.max(0, 1 - Math.min(k, 1 - k) * 9) * 0.5 };
};

/* 26: breakfast. ---------------------------------------------------------------------------------------------------- */
function breakfast({ toys, board, on, all, own, times = 1 }) {
  const { one: toaster, lever, eyes } = toasterOf(toys);
  toaster.position.set(-2.5, FLOOR, 2.2);
  toaster.rotation.y = 0.32;
  board.position.x = 1.5;
  const slices = ["2", "6"].map((number) => {
    const one = new Group();
    const draw = (k) => (s) => {
      s.moveTo(-0.62 * k, -0.72 * k);
      s.lineTo(0.62 * k, -0.72 * k);
      s.quadraticCurveTo(0.7 * k, -0.72 * k, 0.7 * k, -0.6 * k);
      s.lineTo(0.68 * k, 0.24 * k);
      s.bezierCurveTo(1.02 * k, 0.42 * k, 0.86 * k, 0.92 * k, 0.42 * k, 0.86 * k);
      s.quadraticCurveTo(0, 0.98 * k, -0.42 * k, 0.86 * k);
      s.bezierCurveTo(-0.86 * k, 0.92 * k, -1.02 * k, 0.42 * k, -0.68 * k, 0.24 * k);
      s.lineTo(-0.7 * k, -0.6 * k);
      s.quadraticCurveTo(-0.7 * k, -0.72 * k, -0.62 * k, -0.72 * k);
    };
    const sign = toys.sign(number, 0.92, toys.paint("#2b1206", { rough: 0.8, light: 0.3 }), { deep: 0.04, edge: 0.01 });
    sign.position.set(0, 0.04, 0.125);
    one.add(
      toys.slab("crust", 0.24, 0.05, draw(0.94), toys.paint("#a8611c", { rough: 0.62, light: 0.5 })),
      toys.slab("crumb", 0.25, 0.03, draw(0.86), toys.paint("#e9b364", { rough: 0.78, light: 0.45 })),
      sign,
    );
    all.add(one);
    return one;
  });
  // The egg goes where it belongs: its yolk is the bull.
  const egg = new Group();
  const orange = toys.paint("#ff8a00", { rough: 0.1, light: 1.1 });
  const looks = toys.eyes(0.115, 0.25, { lid: orange });
  looks.position.set(0, 0.07, 0.3);
  egg.add(toys.slab("egg", 0.12, 0.055, blob, toys.paint("#e9e4d8", { rough: 0.16, light: 0.8 })), toys.ball(0.4, orange, [0, 0, 0.08], [1, 1, 0.62]), looks);
  on(board, egg);
  all.add(toaster);
  // The second breakfast has coffee, the third is a buffet.
  const more = [];
  const serve = (one, x, z, after) => {
    one.at = [x, z, after];
    more.push(one);
    all.add(one);
  };
  if (times > 1) {
    const cup = new Group();
    const white = toys.paint("#f3f5fa", { rough: 0.12 });
    const looks2 = toys.eyes(0.13, 0.34, { lid: white });
    looks2.position.set(0, 0.5, 0.52);
    cup.add(
      toys.turned(
        "cup2",
        [
          [0, 0],
          [0.38, 0],
          [0.52, 0.2],
          [0.56, 0.95],
          [0.5, 0.95],
          [0.46, 0.85],
          [0, 0.82],
        ],
        white,
      ),
      toys.ring(0.24, 0.07, white, [0.62, 0.5, 0]),
      toys.rod(0.47, 0.02, toys.paint("#4a2412", { rough: 0.1 }), [0, 0.86, 0]),
      toys.rod(0.85, 0.07, white, [0, 0, 0]),
      looks2,
    );
    serve(cup, -0.5, 3.4, 0.5);
  }
  if (times > 2) {
    const cakes = new Group();
    for (let n = 0; n < 5; n += 1)
      cakes.add(toys.rod(0.72 - (n % 2) * 0.05, 0.17, toys.paint("#e2a04a", { rough: 0.5 }), [(n % 2) * 0.05, 0.12 + n * 0.17, 0]));
    cakes.add(
      toys.brick(0.34, 0.34, 0.14, 0.05, toys.paint("#ffe27a", { rough: 0.2 }), [0, 1.0, 0], [Math.PI / 2, 0, 0.4]),
      toys.rod(0.95, 0.06, toys.paint("#f3f5fa"), [0, 0, 0]),
    );
    serve(cakes, 1.15, 3.5, 0.72);
    const juice = new Group();
    juice.add(
      toys.turned(
        "juice",
        [
          [0, 0.12],
          [0.56, 0.12],
          [0.7, 1.35],
          [0, 1.4],
        ],
        toys.paint("#ff8a1f", { rough: 0.1 }),
      ),
      toys.rod(0.05, 2.1, toys.paint("#ff3b3b"), [0.25, 1.5, -0.2], [0, 0, 0.3]),
    );
    juice.scale.setScalar(0.8);
    serve(juice, 2.75, 2.9, 0.92);
    const cook = pfeil(toys, { ...own, hat: "chef" });
    cook.scale.setScalar(1.15);
    serve(cook, 4.1, 2.4, 0.3);
    cook.both(0.9);
  }
  const size = 0.86;
  const SLAP = 0.62;
  return {
    sounds: [
      [0.05, "ding"],
      [SLAP, "splat"],
      [1.95, "thud"],
    ],
    at(t) {
      const pop = hit(t, 0.06, 5);
      for (const one of more) {
        const [x, z, after] = one.at;
        one.position.set(x, mix(7, FLOOR, land(t, after, after + 0.4, 0.05)), z);
      }
      toaster.scale.set(size * (1 + pop * 0.12), size * (1 - pop * 0.2 * Math.cos(t * 26)), size * (1 + pop * 0.12));
      lever.position.y = mix(0.62, 1.3, out(t, 0.03, 0.1));
      slices.forEach((one, n) => {
        const side = n ? 1 : -1;
        const p = thrown((t - 0.06) * 0.92, {
          from: [-2.5 + side * 0.4, FLOOR + 1.3, 2.2 - side * 0.2],
          speed: [side * 1.35 + 0.35, 4.9, -0.3],
          floor: FLOOR + 0.16,
          fall: 5.2,
          bounce: 0.3,
          times: 3,
        });
        const flat = p.bounced > 0 ? smooth(t, 1.75, 2.05) : 0;
        one.position.set(p.x, Math.max(p.y + 0.55 * (1 - flat), FLOOR + 0.14), p.z);
        one.rotation.set(
          mix(wave(t, 2.2, n) * 0.22, -Math.PI / 2, flat),
          wave(t, 1.9, n * 2) * 0.35 * (1 - flat),
          side * -0.16 * (1 - flat) + side * 0.4 * flat,
        );
      });
      const fly = into(t, 0.18, SLAP, 1.4);
      const slide = smooth(t, 0.95, 2.6) * 0.34;
      const slap = hit(t, SLAP, 7);
      egg.position.set(mix(6, 0, fly), mix(-1.5, 0, fly) + Math.sin(fly * Math.PI) * 1.6 - slide, mix(5, 0.06, fly));
      egg.rotation.set(0, (1 - fly) * 5, (1 - fly) * 3);
      egg.scale.set(1 + slap * 0.32, 1 + slap * 0.32 + slide * 0.3, t < SLAP ? 1.6 : 1 - slap * 0.45);
      looks.look(wave(t, 3) * 0.5, t > 1 ? -0.5 : 0.2);
      looks.shut(t < SLAP ? 0 : 0.35 + 0.5 * hit(t, SLAP, 4));
      // The toaster looks after its toast, and is proud.
      eyes.look(t < 1.4 ? 0.1 : 0.7, t < 1.4 ? 0.9 : 0.35);
      eyes.shut(hit(t, 0.06, 8) * 0.9 + 0.95 * (hit(t, 1.55, 9) + hit(t, 1.85, 9)));
      return { shake: 0.5 * hit(t, 0.06, 9) + 0.9 * hit(t, SLAP, 8), shock: SLAP };
    },
  };
}
const blob = (s) => {
  const n = 11;
  const at = (k) => {
    const a = (k / n) * TAU;
    const r = 1 + 0.11 * Math.sin(a * 2 + 0.6) + 0.07 * Math.cos(a * 3) + 0.06 * Math.sin(a * 5 + 1);
    return [r * Math.cos(a), r * Math.sin(a)];
  };
  const half = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  s.moveTo(...half(at(0), at(1)));
  for (let k = 1; k <= n; k += 1) s.quadraticCurveTo(...at(k), ...half(at(k), at(k + 1)));
};

/* Three doubles: a biplane through the hall, once around the board. --------------------------------------------------- */
function biplane({ toys, all, color, title2, own }) {
  const plane = new Group();
  const red = toys.paint("#e8332a", { rough: 0.25 });
  const yellow = toys.paint("#ffc933", { rough: 0.3 });
  const dark = toys.paint("#1b1c22", { rough: 0.4 });
  plane.add(
    toys.pill(0.42, 1.9, red, [0, 0, 0], [0, 0, Math.PI / 2]),
    toys.brick(0.9, 3.6, 0.1, 0.3, yellow, [0.35, -0.28, 0], [Math.PI / 2, 0, 0]),
    toys.brick(0.9, 3.6, 0.1, 0.3, yellow, [0.45, 0.72, 0], [Math.PI / 2, 0, 0]),
    toys.brick(0.5, 1.3, 0.08, 0.18, yellow, [-1.35, 0.1, 0], [Math.PI / 2, 0, 0]),
    toys.brick(0.55, 0.75, 0.08, 0.2, red, [-1.35, 0.5, 0]),
    toys.rod(0.05, 0.3, dark, [1.5, 0, 0], [0, 0, Math.PI / 2]),
  );
  for (const z of [-1.2, 1.2]) plane.add(toys.rod(0.035, 1, dark, [0.4, 0.22, z]));
  for (const z of [-0.45, 0.45]) plane.add(wheel(toys, 0.2, [0.55, -0.72, z]));
  const blades = new Group();
  blades.add(toys.brick(0.12, 1.5, 0.06, 0.05, dark, [0, 0, 0]));
  blades.position.set(1.62, 0, 0);
  blades.rotation.y = Math.PI / 2;
  const pilot = pfeil(toys, { ...own, glasses: true });
  pilot.scale.setScalar(0.86);
  pilot.position.set(-0.3, 0.12, 0);
  pilot.rotation.y = Math.PI / 2;
  plane.add(blades, pilot);
  // The banner with the title of the show.
  const banner = plate(toys, title2, { w: Math.max(2.6, title2.length * 0.62), h: 0.9, color: "#fff6dc", size: 0.6 });
  const rope = toys.rod(0.015, 1.2, dark, [0, 0, 0], [0, 0, Math.PI / 2]);
  const long = Math.max(2.6, title2.length * 0.62);
  all.add(plane, banner, rope);
  return {
    sounds: [
      [0, "motor"],
      [0.6, "whoosh"],
    ],
    camera: { from: [0.4, -0.4, 13], to: [0, 0.4, 0], fov: 29 },
    at(t) {
      const path = (u) => {
        const a = -0.9 + u * 2.6;
        return [Math.sin(a) * 5.6, 0.7 + Math.sin(a * 1.7 + 0.5) * 1.1, 1.2 + Math.cos(a) * 2.6];
      };
      const u = t / 2.6;
      const [x, y, z] = path(u);
      const [x2, y2, z2] = path(u + 0.02);
      plane.position.set(x, y, z);
      plane.rotation.set(0, -Math.atan2(z2 - z, x2 - x), Math.atan2(y2 - y, Math.hypot(x2 - x, z2 - z)), "YZX");
      plane.rotation.x = -0.35 + (t > 1.3 ? into(t, 1.3, 1.95, 1) * TAU : 0) + wave(t, 7) * 0.05;
      plane.rotation.order = "YZX";
      blades.rotation.x = t * 60;
      const [bx, by, bz] = path(u - 0.2 - long * 0.022);
      const [cx, , cz] = path(u - 0.16 - long * 0.022);
      banner.position.set(bx, by - 0.5 + wave(t, 5) * 0.06, bz);
      banner.rotation.set(0, -Math.atan2(cz - bz, cx - bx), wave(t, 5.5) * 0.06);
      rope.position.set((x + bx + long * 0.3) / 2 - 0.4, (y + by) / 2 - 0.02, (z + bz) / 2);
      rope.visible = false;
      pilot.both(0.75 + wave(t, 12) * 0.2, 0.2);
      pilot.mouth(1);
      pilot.eyes.look(0.4, 0.2);
      return { shake: 0.12 };
    },
  };
}

/* Two doubles: a tandem. --------------------------------------------------------------------------------------------- */
function tandem({ toys, all, v, own }) {
  const bike = new Group();
  const red = toys.paint("#ff3b3b", { rough: 0.25 });
  const wheels = [wheel(toys, 0.62, [-1.5, 0.62, 0]), wheel(toys, 0.62, [1.5, 0.62, 0])];
  bike.add(
    ...wheels,
    toys.rod(0.07, 3, red, [0, 0.62, 0], [0, 0, Math.PI / 2]),
    toys.rod(0.07, 1.8, red, [-0.6, 1.02, 0], [0, 0, -1.1]),
    toys.rod(0.07, 1.8, red, [0.75, 1.02, 0], [0, 0, -1.1]),
    toys.rod(0.06, 1.1, red, [1.42, 1.1, 0], [0, 0, 0.14]),
    toys.rod(0.06, 0.7, red, [-0.05, 1.3, 0], [0, 0, 0.14]),
  );
  const two = [pfeil(toys, { hair: "#ff3b3b" }), pfeil(toys, { hair: "#3b82ff" })];
  two.forEach((one, n) => {
    one.position.set(n ? 0.55 : -0.95, 0.86, 0);
    one.scale.setScalar(1.05);
    one.rotation.y = 0.75;
    bike.add(one);
  });
  all.add(bike);
  const way = v < 0.5 ? 1 : -1;
  return {
    sounds: [
      [0, "bell"],
      [1.35, "bell"],
    ],
    at(t) {
      const x = mix(-6.4, 6.6, span(t, -0.35, 2.7));
      bike.position.set(x * way, FLOOR + Math.abs(wave(t, 13)) * 0.05, 2.4 - Math.cos(x * 0.3) * 0.8);
      bike.scale.set(way, 1, 1);
      bike.rotation.z = hit(t, 1.1, 2.5) * -0.32 * way * (t > 1.1 ? 1 : 0);
      for (const one of wheels) one.rotation.z = -x * 1.6;
      two.forEach((one, n) => {
        one.body.rotation.z = wave(t, 13, n * Math.PI) * 0.12;
        one.both(n ? 0.35 : 0.95 + wave(t, 10) * 0.2, n ? 0.9 : 0);
        one.eyes.look(0.2, 0.1);
        one.mouth(t > 0.9 ? 1 : 0);
      });
      return {};
    },
  };
}

/* Three triples: the board is an alarm. ------------------------------------------------------------------------------ */
function alarm({ toys, board, on, d, own }) {
  const lamp = new Group();
  const red = toys.paint("#ff1f1f", { rough: 0.1, light: 1.2, glow: 1.4 });
  const steel = toys.paint("#c6ccd6", { metal: 1, rough: 0.25 });
  lamp.add(toys.rod(0.34, 0.16, steel, [0, 0, 0]), toys.pill(0.27, 0.3, red, [0, 0.3, 0]));
  lamp.position.set(0, 1.76, 0.05);
  const face = new Group();
  const eyes = toys.eyes(0.24, 0.58);
  eyes.position.set(0, 0.22, 0.1);
  const mouth = toys.ball(0.2, toys.paint("#17181d"), [0, -0.38, 0.06], [1, 1.2, 0.3]);
  face.add(eyes, mouth);
  const horns = [-1, 1].map((side) => {
    const horn = toys.turned(
      "horn",
      [
        [0.1, 0],
        [0.13, 0.3],
        [0.2, 0.55],
        [0.46, 0.85],
        [0.5, 0.9],
        [0.4, 0.86],
        [0.1, 0.5],
        [0, 0.4],
      ],
      toys.paint("#ffc933", { metal: 1, rough: 0.2 }),
      [side * 1.72, 0.2, 0.1],
      [0, 0, side * -Math.PI * 0.5],
    );
    return horn;
  });
  on(board, lamp, face, ...horns);
  const base = [board.position.x, board.position.y];
  return {
    sounds: [[0, "siren"]],
    camera: { from: [0, -0.2, 11], to: [0, 0.55, 0], fov: 28 },
    light: { cool: 0, key: 4, beams: 1, tubes: 1.2 },
    colors: ["#ff2418", "#3a0508"],
    at(t) {
      const ring = Math.sin(t * 46) * (0.5 + 0.5 * Math.sin(t * 8.4) ** 2);
      board.rotation.z = ring * 0.045;
      board.position.set(base[0] + ring * 0.03, base[1] + Math.abs(wave(t, 8.4)) * 0.16, -0.8);
      horns.forEach((horn, n) => horn.scale.setScalar(1 + 0.18 * Math.max(0, wave(t, 24, n))));
      mouth.scale.set(0.2, 0.24 * (0.7 + 0.5 * Math.abs(wave(t, 17))), 0.06);
      eyes.look(Math.sin(t * 9) * 0.8, 0.1);
      lamp.children[1].rotation.y = t * 8;
      // Slow turns of the red light, never a flash.
      d.stage.tubes.uniforms.power.value *= 0.8 + 0.4 * wave(t, 8.4);
      return { shake: 0.35 };
    },
    end() {
      board.rotation.z = 0;
    },
  };
}

/* Three times 20: the wild twenties dance. --------------------------------------------------------------------------- */
function twenties({ toys, all, own }) {
  const dancers = ["#ffc933", "#ff7ab8", "#59c1ff"].map((color) => {
    const { one, body, legs, arms, eyes } = twentyOf(toys, color);
    all.add(one);
    return { one, body, legs, arms, eyes };
  });
  const ball = new Group();
  ball.add(toys.ball(0.62, toys.paint("#e8edf5", { metal: 1, rough: 0.05, light: 2.4 }), [0, 0, 0]), toys.rod(0.03, 3, toys.paint("#9aa1ad"), [0, 2, 0]));
  ball.position.set(0, 2.1, 1.4);
  all.add(ball);
  return {
    sounds: [[0, "charleston"]],
    camera: { from: [0, -0.5, 12.6], to: [0, 0.2, 0], fov: 28 },
    at(t) {
      const beat = t * 5.2;
      dancers.forEach(({ one, body, legs, arms, eyes }, n) => {
        const k = wave(beat, 1, n === 2 ? -0.35 : 0);
        one.position.set((n - 1) * 2.55 + k * 0.2, FLOOR + Math.abs(wave(beat, 1)) * 0.22, 2.3);
        body.rotation.z = k * 0.2;
        legs.forEach((leg, m) => leg.rotation.set(0, 0, (m ? -1 : 1) * -0.1 + Math.max(0, wave(beat, 1, m * Math.PI)) * (m ? 0.9 : -0.9)));
        arms.forEach((arm, m) => (arm.rotation.z = wave(beat, 1, n + m) * 0.55 * (m ? 1 : -1)));
        eyes.shut(wave(beat, 0.5) > 0.2 ? 0.9 : 0.1);
      });
      ball.rotation.y = t * 1.6;
      ball.position.y = mix(4, 1.95, out(t, 0, 0.5));
      return {};
    },
  };
}

/* Three of a kind: triplets in a pram, the third one a little late. ---------------------------------------------------- */
function triplets({ toys, all, value, own }) {
  const pram = new Group();
  const pink = toys.paint("#ff8fc4", { rough: 0.3 });
  const wheels = [wheel(toys, 0.42, [-0.95, 0.42, 0.5]), wheel(toys, 0.42, [0.95, 0.42, 0.5])];
  const sign = toys.sign(String(value ?? 3), 0.72, toys.paint("#ffffff", { rough: 0.4 }));
  sign.position.set(0, 1.25, 0.86);
  pram.add(
    ...wheels,
    toys.slab(
      "pram",
      1.5,
      0.1,
      (s) => {
        s.moveTo(-1.55, 0.7);
        s.lineTo(1.55, 0.7);
        s.bezierCurveTo(1.5, -0.45, 0.8, -0.7, 0, -0.7);
        s.bezierCurveTo(-0.8, -0.7, -1.5, -0.45, -1.55, 0.7);
      },
      pink,
      [0, 1.35, 0],
    ),
    toys.rod(0.05, 1.5, toys.paint("#e8ebf0", { metal: 1, rough: 0.2 }), [1.95, 2.2, 0], [0, 0, -0.75]),
    toys.rod(0.07, 1.2, toys.paint("#e8ebf0", { metal: 1, rough: 0.2 }), [2.45, 2.75, 0], [Math.PI / 2, 0, 0]),
    sign,
  );
  const three = ["#ff3b3b", "#ffc933", "#3b82ff"].map((hair, n) => {
    const one = pfeil(toys, { hair });
    one.scale.setScalar(1.05);
    one.position.set((n - 1) * 0.86, 1.2, 0.1);
    pram.add(one);
    return one;
  });
  all.add(pram);
  return {
    sounds: [
      [0.12, "pop"],
      [0.3, "pop"],
      [1.05, "pop"],
      [1.2, "tada"],
    ],
    at(t) {
      pram.position.set(mix(-1.1, 0.2, out(t, 0, 0.7)), FLOOR, 2.4);
      pram.rotation.set(0, -0.25, wave(t, 8) * 0.035 * (1 - span(t, 0.5, 1.4)));
      for (const one of wheels) one.rotation.z = -out(t, 0, 0.7) * 3;
      three.forEach((one, n) => {
        const at = [0.08, 0.26, 1.02][n];
        const up = clamp((t - at) / 0.3);
        one.position.y = 0.5 + 1.0 * land(up, 0, 1, 0.2);
        one.press(up > 0 && up < 1 ? -0.2 : 0);
        one.both(t > 1.25 ? 0.9 + wave(t, 12, n) * 0.15 : 0.1, 0);
        one.mouth(n === 2 && t > 0.9 && t < 1.6 ? 1 : 0);
        // The first two look for the third.
        one.eyes.look(n < 2 && t > 0.55 && t < 1.15 ? (n ? 0.8 : 0.9) : 0, 0.1);
        one.eyes.shut(n === 2 && t > 1.5 ? 0.6 : 0);
      });
      return { shake: 0.4 * hit(t, 1.1, 8) };
    },
  };
}

/* The same bed three times: a woodpecker. ----------------------------------------------------------------------------- */
function woodpecker({ toys, board, all, darts, own }) {
  const bird = new Group();
  const black = toys.paint("#23252e", { rough: 0.4 });
  const white = toys.paint("#f4f1ea", { rough: 0.4 });
  const head = new Group();
  const eyes = toys.eyes(0.12, 0.42);
  eyes.position.set(0.06, 0.12, 0.0);
  eyes.rotation.y = 0.2;
  head.add(
    toys.ball(0.4, black, [0, 0, 0], [1.05, 1, 0.95]),
    toys.ball(0.3, toys.paint("#ff3b3b", { rough: 0.35 }), [0.08, 0.3, 0], [1.1, 0.7, 0.7]),
    toys.turned(
      "beak",
      [
        [0, 0.85],
        [0.05, 0.5],
        [0.13, 0.05],
        [0.14, 0],
        [0, 0],
      ],
      toys.paint("#ffc933", { rough: 0.25 }),
      [-0.3, 0, 0],
      [0, 0, Math.PI / 2],
    ),
  );
  const side = toys.eyes(0.13, 0.01);
  side.position.set(-0.12, 0.12, 0.32);
  side.children[0].visible = false;
  head.add(side);
  eyes.visible = false;
  head.position.set(0, 0.95, 0);
  bird.add(
    toys.ball(0.62, black, [0.12, 0, 0], [0.9, 1.3, 0.85]),
    toys.ball(0.46, white, [-0.14, -0.05, 0.06], [0.8, 1.15, 0.85]),
    toys.brick(0.4, 1.2, 0.14, 0.12, black, [0.5, -0.85, 0], [0, 0, 0.35]),
    head,
  );
  all.add(bird);
  board.position.x = -0.9;
  const last = darts.at(-1);
  const [x, y] = last && last.x !== null ? [last.x, last.y] : [0, 0.6];
  const KNOCK = 0.3;
  return {
    sounds: [
      [0.14, "knock"],
      [1.25, "knock"],
    ],
    camera: { from: [1.2, -0.1, 11.6], to: [0, 0.4, 0], fov: 28 },
    at(t) {
      const goal = [board.position.x + x * 1.16 + 1.25, 1 + y * 1.16 - 0.9, 0.4];
      const come = out(t, 0, 0.14);
      bird.position.set(mix(6, goal[0], come), mix(2, goal[1], come), goal[2]);
      // Three knocks, a look at us, and three more.
      const busy = (t > 0.12 && t < 0.72) || (t > 1.2 && t < 1.8);
      const k = busy ? Math.max(0, Math.sin(((t - 0.12) / 0.2) * TAU)) : 0;
      head.rotation.z = busy ? 0.45 - k * 0.75 : -0.1;
      head.position.x = busy ? 0.18 - k * 0.42 : 0.1;
      head.rotation.y = t > 0.8 && t < 1.15 ? smooth(t, 0.8, 0.9) * 0.9 : 0;
      side.look(-0.4, 0.2);
      bird.rotation.z = wave(t, 3) * 0.03;
      void KNOCK;
      return { shake: k * 0.35 };
    },
  };
}

/* Three darts close together: they hug. ------------------------------------------------------------------------------- */
function hug({ toys, all, own }) {
  const three = ["#ff3b3b", "#ffc933", "#3b82ff"].map((hair) => pfeil(toys, { hair }));
  const pink = toys.paint("#ff5c9d", { rough: 0.2 });
  const hearts = Array.from({ length: 6 }, () => {
    const one = toys.slab("heart", 0.22, 0.09, heart, pink);
    all.add(one);
    return one;
  });
  all.add(...three);
  return {
    sounds: [
      [0.22, "squeak"],
      [0.35, "aww"],
    ],
    camera: { from: [0, -0.6, 9.6], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      const k = out(t, 0, 0.3, 2);
      const press = 0.6 * hit(t, 0.26, 4) * Math.cos((t - 0.26) * 16) + 0.12 * (0.5 + 0.5 * wave(t, 6));
      three.forEach((one, n) => {
        const side = n - 1;
        one.scale.setScalar(1.35);
        one.position.set(mix(side * 5, side * 0.72, k), FLOOR, 2.6 - Math.abs(side) * 0.15);
        one.rotation.set(0, side * -0.35, side * 0.13 * k + wave(t, 3, 0) * 0.05);
        one.press(press * 0.6);
        one.arm(0, n === 0 ? 0.35 : 0.3, 1.2 * k);
        one.arm(1, n === 2 ? 0.35 : 0.3, 1.2 * k);
        one.eyes.shut(t > 0.34 ? 0.92 : 0);
      });
      hearts.forEach((one, n) => {
        const own = t - 0.35 - n * 0.24;
        one.visible = own > 0;
        one.position.set(wave(n * 2.4, 1) * 1.2 + wave(own, 3, n) * 0.2, FLOOR + 2.4 + own * 1.5, 2.4 - (n % 2) * 0.5);
        one.scale.setScalar(0.55 * out(own, 0, 0.25) * (1 - smooth(own, 1.1, 1.7)));
        one.rotation.set(0, wave(own, 3) * 0.6, wave(own, 4) * 0.2);
      });
      return {};
    },
  };
}
const heart = (s) => {
  s.moveTo(0, -0.75);
  s.bezierCurveTo(-1.15, 0.0, -0.85, 0.75, -0.4, 0.72);
  s.bezierCurveTo(-0.15, 0.7, 0, 0.55, 0, 0.4);
  s.bezierCurveTo(0, 0.55, 0.15, 0.7, 0.4, 0.72);
  s.bezierCurveTo(0.85, 0.75, 1.15, 0.0, 0, -0.75);
};

/* Numbers in a row, or a player who takes the lead: a car. ------------------------------------------------------------- */
function car({ toys, all, color, darts, slow = false, own }) {
  const auto = new Group();
  const paint = toys.paint(slow ? "#ffc933" : color, { rough: 0.16, light: 1.1 });
  const wheels = [
    [-1.05, 0.62],
    [1.1, 0.62],
    [-1.05, -0.62],
    [1.1, -0.62],
  ].map(([x, z]) => wheel(toys, 0.4, [x, 0.4, z]));
  auto.add(
    ...wheels,
    toys.brick(3.5, 0.72, 1.4, 0.3, paint, [0, 0.72, 0], undefined, 0.16),
    toys.brick(0.12, 0.6, 1.2, 0.05, toys.paint("#bfe3ff", { rough: 0.05, light: 1.6 }), [0.72, 1.3, 0], [0, 0, 0.35]),
    toys.ball(0.17, toys.paint("#fff7d6", { glow: 1.6 }), [1.72, 0.8, 0.45], [0.5, 1, 1]),
    toys.ball(0.17, toys.paint("#fff7d6", { glow: 1.6 }), [1.72, 0.8, -0.45], [0.5, 1, 1]),
  );
  const driver = pfeil(toys, { ...own, glasses: true });
  driver.position.set(-0.15, 0.62, 0);
  driver.rotation.y = 0.7;
  auto.add(driver);
  all.add(auto);
  const signs = slow
    ? []
    : darts.map((dart, n) => {
        const one = plate(toys, String(dart.number || "?"), { post: 1.1, w: 1.2, h: 1, color: ["#2fb344", "#ffc933", "#ff3b3b"][n] });
        one.position.set((n - 1) * 3, FLOOR, 0.7);
        all.add(one);
        return one;
      });
  let snail = null;
  if (slow) {
    snail = turtle(toys);
    all.add(snail.one);
  }
  return {
    sounds: [
      [0, "motor"],
      [0.75, "honk"],
    ],
    camera: { from: [0.8, -0.7, 12], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      const x = mix(-7.4, 8.5, Math.pow(span(t, -0.1, 2.3), 0.9));
      auto.position.set(x, FLOOR + Math.abs(wave(t, 31)) * 0.025, 2.5);
      auto.rotation.z = 0.05 + wave(t, 9) * 0.015;
      for (const one of wheels) one.rotation.z = -x * 2.4;
      driver.crest.rotation.x = 0;
      driver.body.rotation.z = 0.12;
      driver.arm(0, 0.3, 1.2);
      driver.arm(1, 0.85 + wave(t, 11) * 0.2, 0);
      driver.mouth(1);
      driver.eyes.look(0.5, 0);
      signs.forEach((one, n) => {
        // Each sign bends in the wind of the car.
        const passed = t - (0.42 + n * 0.42);
        one.rotation.set(0, -0.1, passed > 0 ? -0.7 * hit(passed, 0, 2.4) * Math.cos(passed * 12) : 0);
      });
      if (snail) {
        snail.one.position.set(mix(0.4, 1.3, t / 2.6), FLOOR, 1.1);
        snail.move(t, t > 0.9 && t < 1.6 ? 1 : 0);
      }
      return { shake: 0.25 * hit(t, 0.95, 4) };
    },
  };
}

/* Bulls: one of them runs through the picture. ------------------------------------------------------------------------- */
function bull({ toys, board, all, d, own }) {
  const { one, head, eyes, legs } = bullOf(toys);
  const calf = one.clone();
  all.add(one, calf);
  return {
    sounds: [
      [0, "gallop"],
      [0.62, "moo"],
      [1.75, "squeak"],
    ],
    camera: { from: [0.6, -0.7, 12], to: [0, 0.25, 0], fov: 30 },
    at(t) {
      // Out of the board, straight at us, and past.
      const k = into(t, 0, 1.9, 1.5);
      const z = mix(-1.2, 12.5, k);
      one.position.set(mix(0, -1.7, k), FLOOR + Math.abs(wave(t, 15)) * 0.22, z);
      one.rotation.set(wave(t, 15) * 0.07, -0.1, 0);
      const grow = out(t, 0, 0.35);
      one.scale.setScalar(0.55 + 0.75 * grow);
      head.rotation.x = 0.35 + wave(t, 15, 1) * 0.12;
      legs.forEach((leg, n) => (leg.rotation.x = wave(t, 15, n % 2 ? 0 : Math.PI) * 0.8));
      eyes.shut(0.35, 0.5);
      // And a small one behind it, as fast as it can.
      const small = t - 1.35;
      const { y, press } = hops(Math.max(0, small), 0.24, 0.35);
      calf.visible = small > 0;
      calf.position.set(mix(-0.6, 1.5, clamp(small / 1.3)), FLOOR + y, mix(-1, 4.4, clamp(small / 1.3)));
      calf.scale.set(0.42 * (1 + press * 0.2), 0.42 * (1 - press * 0.2), 0.42);
      calf.rotation.y = 0.3;
      board.position.z = -0.8 - 0.5 * hit(t, 0.02, 4);
      board.rotation.x = -0.25 * hit(t, 0.02, 3) * Math.cos(t * 14);
      d.set.smoke.uniforms.from.value.set(one.position.x, FLOOR, z - 1.4);
      d.set.smoke.at((t * 1.6) % 1.4);
      return { shake: 0.9 * k * (1 - smooth(t, 1.8, 2.2)) + 0.2 };
    },
    end() {
      board.rotation.x = 0;
    },
  };
}

/* All red: three chili peppers on fire. All green: the light is green. ----------------------------------------------------- */
function chilis({ toys, all, d, own }) {
  const three = [0, 1, 2].map((n) => {
    const one = chiliOf(toys);
    one.position.set((n - 1) * 2.05, FLOOR, 2.3 - Math.abs(n - 1) * 0.3);
    all.add(one);
    return one;
  });
  d.set.fire.set([
    [-3.6, 0.6, 0.12],
    [-1.2, 0.2, 0.2],
    [1.2, 0.2, 0.28],
    [3.6, 0.6, 0.36],
    [-2.4, 0, 1.2],
    [2.4, 0, 1.3],
    [0, -0.4, 1.4],
  ]);
  return {
    sounds: [
      [0, "fire"],
      [0.3, "sting"],
    ],
    light: { cool: 0, wall: 0.8 },
    colors: ["#ff4a18", "#7a0a05"],
    at(t) {
      three.forEach((one, n) => {
        const { y, press } = hops(t + n * 0.12, 0.42, 0.35);
        one.position.y = FLOOR + y;
        one.scale.set(1 + press * 0.2, 1 - press * 0.25, 1 + press * 0.2);
        one.rotation.set(0, wave(t, 5, n) * 0.25, wave(t, 7.5, n) * 0.1);
        one.shades.position.y = mix(3.6, 1.45, land(t, 0.35 + n * 0.12, 0.65 + n * 0.12, 0.05));
      });
      d.set.fire.mesh.material.uniforms.tall.value = 3.2;
      d.set.fire.at(t);
      return {};
    },
  };
}
function greens({ toys, all, own }) {
  const light = new Group();
  const dark = toys.paint("#23262f", { rough: 0.35 });
  const faces = [0, 1, 2].map((n) => {
    const face = new Group();
    const green = toys.paint("#24e05a", { rough: 0.2, glow: 0.9 });
    const eyes = toys.eyes(0.12, 0.34, { lid: green });
    eyes.position.set(0, 0.08, 0.2);
    face.add(toys.ball(0.52, green, [0, 0, 0], [1, 1, 0.4]), eyes, toys.ring(0.17, 0.03, dark, [0, -0.1, 0.2], [0, 0, Math.PI], Math.PI));
    face.position.set(0, (1 - n) * 1.2, 0.36);
    light.add(face);
    return { face, eyes };
  });
  light.add(toys.brick(1.5, 3.9, 0.7, 0.4, dark, [0, 0, 0]), toys.rod(0.12, 2, toys.paint("#9aa1ad", { metal: 1, rough: 0.3 }), [0, -2.8, -0.1]));
  light.position.set(-1.9, 0.55, 2.2);
  light.scale.setScalar(0.86);
  all.add(light);
  const run = pfeil(toys, { hair: "#24e05a" });
  all.add(run);
  return {
    sounds: [
      [0.05, "ding"],
      [0.35, "ding"],
      [0.65, "ding"],
      [0.9, "motor"],
    ],
    colors: ["#24e05a", "#0a5a3a"],
    light: { cool: 0 },
    at(t) {
      light.rotation.z = wave(t, 5.2) * 0.07;
      faces.forEach(({ face, eyes }, n) => {
        const on = out(t, 0.05 + n * 0.3, 0.2 + n * 0.3);
        face.scale.setScalar(0.6 + 0.4 * on + 0.1 * hit(t, 0.1 + n * 0.3, 7));
        eyes.shut(on > 0.5 ? 0 : 0.95);
        eyes.look(0.7, -0.2);
      });
      const go = t - 0.85;
      const { y } = hops(Math.max(0, go), 0.3, 0.5);
      run.scale.setScalar(1.3);
      run.position.set(go < 0 ? 0.8 : 0.8 + go * go * 3.4, FLOOR + (go > 0 ? y : 0), 2.8);
      run.rotation.set(0, go > 0 ? 1.1 : 0.1, go > 0 ? -0.2 : wave(t, 24) * 0.04);
      run.both(go > 0 ? 0.5 + wave(t, 22) * 0.5 : 0.1, go > 0 ? wave(t, 22) : 0);
      run.eyes.look(go > 0 ? 0.3 : -0.9, go > 0 ? 0 : 0.5);
      run.mouth(go > 0 ? 1 : 0);
      return {};
    },
  };
}

/* A sandwich: Pfeil between bread and salad. ------------------------------------------------------------------------------ */
function burger({ toys, all, own, times = 1 }) {
  const bun = toys.paint("#d98a35", { rough: 0.35 });
  const layers = [
    [toys.rod(1.5, 0.5, bun, [0, 0, 0]), 0.3],
    [toys.rod(1.6, 0.2, toys.paint("#5a2f18", { rough: 0.6 }), [0, 0, 0]), 0.66],
    [toys.brick(2.7, 2.7, 0.1, 0.08, toys.paint("#ffc933", { rough: 0.25 }), [0, 0, 0], [Math.PI / 2, 0, 0.5]), 0.83],
    [toys.rod(1.55, 0.14, toys.paint("#ff3f2e", { rough: 0.15 }), [0, 0, 0]), 0.98],
    [salad(toys), 1.13],
  ];
  const hero = pfeil(toys, own);
  hero.scale.setScalar(0.74);
  const top = new Group();
  top.add(toys.ball(1.55, bun, [0, 0, 0], [1, 0.62, 1]), toys.rod(1.52, 0.12, bun, [0, 0.02, 0]));
  const seed = toys.paint("#fff2cf", { rough: 0.5 });
  for (let n = 0; n < 16; n += 1) {
    const [a, r] = [n * 2.4, 0.3 + (n % 4) * 0.28];
    top.add(toys.ball(0.06, seed, [Math.cos(a) * r, 0.94 * Math.sqrt(Math.max(0, 1 - (r / 1.56) ** 2)) + 0.02, Math.sin(a) * r], [1, 0.6, 1.5]));
  }
  // Every further one is a storey higher.
  const floors = Math.min(4, times) - 1;
  const lift = floors * 0.62;
  for (let n = 0; n < floors; n += 1) {
    layers.push([toys.rod(1.6, 0.2, toys.paint("#5a2f18", { rough: 0.6 }), [0, 0, 0]), 1.32 + n * 0.62]);
    layers.push([toys.brick(2.7, 2.7, 0.1, 0.08, toys.paint("#ffc933", { rough: 0.25 }), [0, 0, 0], [Math.PI / 2, 0, 0.3 + n]), 1.5 + n * 0.62]);
    layers.push([salad(toys), 1.68 + n * 0.62]);
  }
  const all2 = new Group();
  all2.scale.setScalar(1 - floors * 0.12);
  all2.add(...layers.map(([mesh]) => mesh), hero, top);
  all2.position.set(0, FLOOR, 2.2);
  all.add(all2);
  return {
    sounds: [
      [0.1, "thud"],
      [0.3, "thud"],
      [0.72, "boing"],
    ],
    camera: { from: [-0.8, 0.5, 11.4], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      layers.forEach(([mesh, y], n) => {
        const k = into(t, -0.2 + n * (0.45 / layers.length), 0.05 + n * (0.45 / layers.length), 2);
        mesh.position.y = mix(6, y, k);
        mesh.scale.y = Math.abs(mesh.scale.y);
      });
      const drop = into(t, 0.18, 0.42, 2);
      const lid = into(t, 0.45, 0.68, 2);
      const squash = hit(t, 0.68, 4) * Math.cos((t - 0.68) * 15);
      hero.position.set(0, mix(6, 1.05 + lift, drop), 1.25);
      hero.body.rotation.x = -0.1;
      hero.press(t > 0.68 ? 0.35 + squash * 0.4 : 0);
      hero.both(t > 0.68 ? 0.62 + wave(t, 13) * 0.25 : 0.9, 0);
      hero.mouth(t < 1.3 ? 1 : 0);
      hero.eyes.look(wave(t, 5) * 0.7, t > 0.6 ? 0.5 : 0);
      top.position.y = mix(7, 2.3 + lift, lid) - squash * 0.2;
      top.rotation.set(0.04, 0, wave(t, 3) * 0.05);
      all2.rotation.y = Math.sin(t * 0.8) * 0.25;
      return { shake: 0.8 * hit(t, 0.68, 7), shock: 0.68 };
    },
  };
}
const salad = (toys) =>
  toys.slab(
    "salad",
    0.12,
    0.05,
    (s) => {
      for (let n = 0; n <= 48; n += 1) {
        const a = (n / 48) * TAU;
        const r = 1.72 + 0.14 * Math.sin(a * 11);
        if (n) s.lineTo(r * Math.cos(a), r * Math.sin(a));
        else s.moveTo(r * Math.cos(a), r * Math.sin(a));
      }
    },
    toys.paint("#58c33a", { rough: 0.4 }),
    [0, 0, 0],
    [Math.PI / 2, 0, 0],
  );

/* Down, down, down: a slide. Up, up, up: stairs. ---------------------------------------------------------------------------- */
function slide({ toys, all, own }) {
  const yellow = toys.paint("#ffc933", { rough: 0.18 });
  const blue = toys.paint("#3b82ff", { rough: 0.3 });
  const path = (u) => [mix(-2.9, 2.7, u), FLOOR + mix(3.5, 0.35, smooth(u)) + (u > 0.86 ? (u - 0.86) * 1.2 : 0)];
  const parts = 26;
  for (let n = 0; n < parts; n += 1) {
    const [a, b] = [path(n / parts), path((n + 1) / parts)];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const long = Math.hypot(dx, dy) * 1.12;
    for (const [z, h, w] of [
      [0, 0.1, 1.15],
      [0.6, 0.36, 0.1],
      [-0.6, 0.36, 0.1],
    ])
      all.add(toys.box(long, h, w, yellow, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (h > 0.2 ? 0.08 : -0.05), 2.1 + z], [0, 0, Math.atan2(dy, dx)]));
  }
  for (const z of [1.6, 2.6]) all.add(toys.rod(0.07, 3.7, blue, [-3.15, FLOOR + 1.85, z]), toys.rod(0.07, 3.7, blue, [-2.75, FLOOR + 1.7, z]));
  for (let n = 0; n < 7; n += 1) all.add(toys.rod(0.05, 1, blue, [-3.15, FLOOR + 0.4 + n * 0.5, 2.1], [Math.PI / 2, 0, 0]));
  const hero = pfeil(toys, own);
  hero.scale.setScalar(1.15);
  all.add(hero);
  return {
    sounds: [
      [0, "down"],
      [1.25, "boing"],
    ],
    camera: { from: [0.8, -0.2, 12.2], to: [0, 0.3, 0], fov: 28 },
    at(t) {
      const u = clamp(Math.pow(t / 1.15, 1.5) * 0.98 + 0.02);
      const [x, y] = path(u);
      const [x2, y2] = path(Math.min(1, u + 0.02));
      if (t < 1.15) {
        hero.position.set(x, y + 0.1, 2.15);
        hero.rotation.set(0, 0.5, Math.atan2(y2 - y, x2 - x) + 0.5);
      } else {
        const p = thrown(t - 1.15, { from: [x, y + 0.2, 2.15], speed: [3.1, 4.6, 0.6], floor: FLOOR, fall: 11, bounce: 0.35, times: 3 });
        hero.position.set(p.x, p.y, p.z);
        hero.rotation.set(0, 0.4, p.bounced ? 0 : -(t - 1.15) * 7.4);
        hero.press(p.press);
      }
      hero.both(0.95 + wave(t, 14) * 0.12, 0);
      hero.mouth(1);
      return { shake: 0.4 * hit(t, 2, 8) };
    },
  };
}
function stairs({ toys, all, color, own }) {
  const steps = [0, 1, 2].map((n) => {
    const one = toys.brick(1.7, 0.8 * (n + 1), 1.5, 0.1, toys.paint(["#3b6bff", "#a14bff", "#ffb02e"][n], { rough: 0.25 }), [
      (n - 1) * 1.72 - 0.3,
      FLOOR + 0.4 * (n + 1),
      1.9,
    ]);
    const sign = toys.sign(String(n + 1), 0.62, toys.paint("#ffffff"));
    sign.position.set((n - 1) * 1.72 - 0.3, FLOOR + 0.8 * (n + 1) - 0.42, 2.68);
    all.add(one, sign);
    return one;
  });
  const flag = new Group();
  flag.add(
    toys.rod(0.05, 2, toys.paint("#e8ebf0", { metal: 1, rough: 0.2 }), [0, 1, 0]),
    toys.slab(
      "flag",
      0.06,
      0.02,
      (s) => {
        s.moveTo(0, 0);
        s.lineTo(1.1, 0.35);
        s.lineTo(0, 0.7);
        s.lineTo(0, 0);
      },
      toys.paint(color, { rough: 0.3 }),
      [0.04, 1.25, 0],
    ),
  );
  flag.position.set(2.05, FLOOR + 2.4, 1.7);
  const hero = pfeil(toys, own);
  all.add(flag, hero);
  void steps;
  return {
    sounds: [
      [0.3, "ding"],
      [0.65, "ding2"],
      [1, "ding3"],
      [1.05, "tada"],
    ],
    camera: { from: [-1, 0.2, 12.4], to: [0, 0.45, 0], fov: 29 },
    at(t) {
      const n = Math.min(2, Math.floor(t / 0.35));
      const k = clamp((t - n * 0.35) / 0.3);
      const from = n - 1;
      const x = mix((from - 1) * 1.72 - 0.3, (n - 1) * 1.72 - 0.3, k);
      const y = mix(0.8 * (from + 1), 0.8 * (n + 1), smooth(k)) + Math.sin(k * Math.PI) * 0.75;
      const top = t > 1.05;
      const jump = top ? hops(t - 1.05, 0.4, 0.4) : { y: 0, press: 0 };
      hero.position.set(top ? 1.42 : x, FLOOR + (top ? 2.4 + jump.y : y), 2.1);
      hero.press(top ? jump.press : k > 0.95 ? 0.3 : 0);
      hero.both(top ? 1 : 0.4, 0);
      hero.mouth(top ? 1 : 0);
      flag.rotation.z = wave(t, 7) * 0.05;
      flag.scale.y = out(t, 0.95, 1.25);
      return {};
    },
  };
}

/* A repdigit: two glasses clink. Exactly 100: a coin. ------------------------------------------------------------------------- */
function glasses({ toys, all, value, d, own }) {
  const make = (drink, side) => {
    const one = new Group();
    const glass = toys.paint("#d8ecff", { rough: 0.04, light: 1.9, clear: 0.3 });
    const juice = toys.paint(drink, { rough: 0.1, glow: 0.12 });
    const eyes = toys.eyes(0.17, 0.42, { lid: juice });
    eyes.position.set(0, 0.95, 0.62);
    one.add(
      toys.turned(
        "juice",
        [
          [0, 0.12],
          [0.56, 0.12],
          [0.7, 1.35],
          [0, 1.4],
        ],
        juice,
      ),
      toys.turned(
        "glass",
        [
          [0, 0],
          [0.62, 0],
          [0.66, 0.06],
          [0.86, 1.8],
          [0.8, 1.82],
          [0.6, 0.12],
          [0, 0.1],
        ],
        glass,
      ),
      toys.rod(0.05, 2.1, toys.paint("#ff3b3b"), [0.25, 1.5, -0.2], [0, 0, side * 0.3]),
      eyes,
      toys.ring(0.15, 0.028, toys.paint("#17181d"), [0, 0.68, 0.64], [0, 0, Math.PI], Math.PI),
    );
    one.eyes = eyes;
    all.add(one);
    return one;
  };
  const two = [make("#ff8a1f", 1), make("#ff4f86", -1)];
  const sign = toys.sign(String(value ?? 66), 1.35, toys.paint("#ffc94d", { metal: 1, rough: 0.16, light: 1.3 }), { deep: 0.24, edge: 0.04 });
  all.add(sign);
  return {
    sounds: [
      [0.26, "clink"],
      [1.1, "clink"],
    ],
    at(t) {
      const beat = (at) => hit(t, at, 5);
      two.forEach((one, n) => {
        const side = n ? 1 : -1;
        const apart = mix(3.4, 0.98, into(t, 0, 0.26, 2)) + 0.5 * (t > 0.26 ? Math.sin(Math.min(1, (t - 0.26) / 0.84) * Math.PI) : 0);
        one.position.set(side * apart, FLOOR + 0.5 + Math.abs(wave(t, 4)) * 0.12, 2.3);
        one.rotation.z = side * (-0.16 + 0.3 * (beat(0.26) + beat(1.1)) * Math.cos(t * 20));
        one.scale.setScalar(1.12);
        one.eyes.look(-side * 0.8, 0.15);
        one.eyes.shut(beat(0.26) > 0.3 || beat(1.1) > 0.3 ? 0.95 : 0);
      });
      sign.position.set(0, mix(-1, 1.75, out(t, 0.24, 0.55, 2)), 1.8);
      sign.scale.setScalar(1.35 * out(t, 0.24, 0.5));
      sign.rotation.y = wave(t, 2) * 0.35;
      const at = t < 1.1 ? 0.26 : 1.1;
      d.set.sparks.burst(0, FLOOR + 2.4, 2.6, { fast: 4.5, wide: 1.5, fall: 7, life: 0.8, way: [0, 1, 0.3], heat: "#ffd98a", size: 0.8 }).at(t - at);
      return { shake: 0.4 * (beat(0.26) + beat(1.1)) };
    },
  };
}
function coin({ toys, all, value, d, own }) {
  const one = new Group();
  const gold = toys.paint("#ffb52e", { metal: 1, rough: 0.16, light: 1.4 });
  const back = toys.paint("#d98a14", { metal: 1, rough: 0.3, light: 1 });
  const eyes = toys.eyes(0.17, 0.5, { lid: gold });
  eyes.position.set(0, -0.42, 0.22);
  const sign = toys.sign(String(value ?? 100), 0.86, back, { deep: 0.12, edge: 0.03 });
  sign.position.set(0, 0.3, 0.24);
  one.add(
    toys.rod(1.6, 0.36, gold, [0, 0, 0], [Math.PI / 2, 0, 0]),
    toys.ring(1.42, 0.07, back, [0, 0, 0.18]),
    sign,
    eyes,
    toys.ring(0.18, 0.03, back, [0, -0.7, 0.22], [0, 0, Math.PI], Math.PI),
  );
  all.add(one);
  return {
    sounds: [
      [0, "coin"],
      [0.95, "coin2"],
    ],
    at(t) {
      const { y, press } = hops(Math.min(t, 1.88) + 0.47, 0.94, 2.2 * (t < 0.47 ? 1 : 0.7));
      one.position.set(0, FLOOR + 1.6 + (t < 1.88 ? y : 0), 2.2);
      one.rotation.set(0, t < 1.4 ? t * 9 : 1.4 * 9 + (Math.ceil((1.4 * 9) / TAU) * TAU - 1.4 * 9) * out(t, 1.4, 1.9), 0);
      one.scale.set(1 + press * 0.1, 1 - press * 0.14, 1);
      eyes.shut(t > 1.95 && t < 2.15 ? 0.95 : 0);
      d.set.sparks.burst(0, FLOOR + 0.05, 2.3, { fast: 5, wide: 1.7, fall: 7, life: 0.7, way: [0, 0.7, 0.2], heat: "#ffd98a" }).at((t - 0.47) % 0.94);
      return { shake: press * 0.5 };
    },
  };
}

/* The answer to a strong visit: a boxing glove on a spring. ------------------------------------------------------------------- */
function glove({ toys, all, value, board, own }) {
  const one = new Group();
  const red = toys.paint("#ff2f2f", { rough: 0.12, light: 1.1 });
  const steel = toys.paint("#cfd5df", { metal: 1, rough: 0.16, light: 1.3 });
  const fist = new Group();
  const sign = toys.sign(String(value ?? "!"), 0.72, toys.paint("#ffffff"));
  sign.position.set(0.1, 0.0, 0.94);
  fist.add(
    toys.ball(1, red, [0, 0, 0], [1.12, 0.98, 0.9]),
    toys.ball(0.45, red, [-0.05, 0.72, 0.5], [1.4, 0.8, 0.9]),
    toys.brick(0.55, 1.25, 1.2, 0.2, toys.paint("#ffffff", { rough: 0.35 }), [-1.1, 0, 0]),
    sign,
  );
  const coils = Array.from({ length: 9 }, () => toys.ring(0.42, 0.07, steel, [0, 0, 0], [0, Math.PI / 2, 0]));
  one.add(fist, ...coils);
  one.position.set(-6.2, 0.2, 2);
  all.add(one);
  board.position.x = 2.2;
  return {
    sounds: [
      [0.1, "boing"],
      [0.24, "boom"],
      [0.3, "bell"],
    ],
    at(t) {
      const go = t < 0.24 ? into(t, 0, 0.24, 2) : 1 - 0.34 * smooth(t, 0.3, 1.2) + 0.2 * hit(t, 0.24, 3) * Math.sin((t - 0.24) * 22);
      const x = mix(1.6, 6.9, go);
      fist.position.set(x, wave(t, 4) * 0.05, 0);
      fist.rotation.z = wave(t, 9) * 0.05;
      coils.forEach((coil, n) => coil.position.set(((n + 0.5) / 9) * (x - 1.35), wave(n + t * 5, 1) * 0.06, 0));
      board.position.z = -0.8 - 1.1 * hit(t, 0.24, 3);
      board.rotation.y = 0.55 * hit(t, 0.24, 2.6) * Math.cos((t - 0.24) * 9) * (t > 0.24 ? 1 : 0);
      return { shake: 1.5 * hit(t, 0.24, 6), shock: 0.24 };
    },
    end() {
      board.rotation.y = 0;
    },
  };
}

/* A landing on a favourite double: a parachute. Flying high: a balloon. ------------------------------------------------------- */
function parachute({ toys, all, value, own }) {
  const one = new Group();
  const colors = ["#3b82ff", "#ffffff", "#ffc933", "#ffffff"];
  for (let n = 0; n < 8; n += 1)
    one.add(
      toys.mesh(
        toys.keep("dome", () => new SphereGeometry(1.75, 10, 14, 0, TAU / 8, 0, 1.35)),
        toys.paint(colors[n % 4], { rough: 0.45, double: true }),
        [0, 2, 0],
        [0, (n * TAU) / 8, 0],
      ),
    );
  const cord = toys.paint("#e8ebf0", { rough: 0.6 });
  for (let n = 0; n < 6; n += 1) {
    const a = (n / 6) * TAU;
    const [x, z] = [1.66 * Math.sin(a), 1.66 * Math.cos(a)];
    const long = Math.hypot(x, 1.5, z);
    const line = toys.rod(0.014, long, cord, [x / 2, 1.62, z / 2]);
    line.rotation.set(Math.atan2(z, 1.5), 0, -Math.atan2(x, Math.hypot(1.5, z)));
    one.add(line);
  }
  const hero = pfeil(toys, { ...own, glasses: true });
  one.add(hero);
  hero.position.y = -0.4;
  const pad = new Group();
  for (const [r, color, y] of [
    [1.7, "#ff3b3b", 0.05],
    [1.25, "#ffffff", 0.08],
    [0.75, "#ff3b3b", 0.11],
  ])
    pad.add(toys.rod(r, 0.1, toys.paint(color, { rough: 0.4 }), [0, y, 0]));
  const sign = plate(toys, String(value ?? ""), { post: 0.9, w: 1.3, h: 0.95, color: "#ffc933" });
  sign.position.set(2.7, FLOOR, 1.8);
  pad.position.set(0, FLOOR, 2.2);
  sign.visible = value !== null && value !== undefined;
  all.add(one, pad, sign);
  const LAND = 1.05;
  return {
    sounds: [
      [0, "up"],
      [LAND, "ding"],
      [LAND + 0.1, "tada"],
    ],
    camera: { from: [0.6, 0.2, 12.6], to: [0, 0.3, 0], fov: 29 },
    at(t) {
      const k = clamp(t / LAND);
      const down = t > LAND;
      one.position.set(wave(t, 4) * 0.5 * (1 - k), mix(1.4, FLOOR + 0.55, k), 2.2);
      one.rotation.z = wave(t, 4, 1) * 0.16 * (1 - k * 0.8);
      const fall = smooth(t, LAND, LAND + 0.9);
      one.children.forEach((part) => {
        if (part !== hero) {
          part.visible = fall < 1;
          part.scale.y = part.geometry === toys.shapes.get("dome") ? 1 - fall * 0.8 : part.scale.y;
          part.position.x = part.geometry === toys.shapes.get("dome") ? fall * 1.8 : part.position.x;
        }
        if (part !== hero && part.geometry !== toys.shapes.get("dome")) part.visible = !down;
      });
      hero.press(0.7 * hit(t, LAND, 6));
      hero.both(down ? 1 : 0.95, 0);
      hero.mouth(down ? 1 : 0);
      hero.eyes.look(0, down ? 0.1 : -0.8);
      return { shake: 0.4 * hit(t, LAND, 7) };
    },
  };
}
function aloft({ toys, all, value, own }) {
  const one = new Group();
  const skin = balloon(toys, "#ff3b3b", String(value ?? ""));
  skin.scale.setScalar(1.5);
  skin.position.y = 2.5;
  const basket = new Group();
  basket.add(toys.brick(1.05, 0.75, 1, 0.12, toys.paint("#a8703a", { rough: 0.7 }), [0, 0, 0]));
  for (const x of [-0.45, 0.45]) for (const z of [-0.4, 0.4]) basket.add(toys.rod(0.02, 0.8, toys.paint("#5a3a1c"), [x, 0.7, z]));
  const hero = pfeil(toys, own);
  hero.scale.setScalar(0.8);
  hero.position.set(0, -0.25, 0.1);
  basket.add(hero);
  one.add(skin, basket);
  const clouds = [cloud(toys, 0.9), cloud(toys, 0.7), cloud(toys, 0.8)];
  all.add(one, ...clouds);
  return {
    sounds: [
      [0, "up"],
      [0.5, "tada"],
    ],
    camera: { from: [0, -0.4, 12.4], to: [0, 0.6, 0], fov: 30 },
    at(t) {
      one.position.set(wave(t, 1.6) * 0.35, mix(-3.4, -1.15, out(t, 0, 0.8, 2)) + t * 0.16, 2);
      one.scale.setScalar(0.86);
      one.rotation.z = wave(t, 1.8, 1) * 0.07;
      hero.both(0.9 + wave(t, 11) * 0.2, 0);
      hero.mouth(1);
      hero.eyes.look(0, -0.3);
      clouds.forEach((cloud1, n) => cloud1.position.set([-3.6, 3.5, -3][n] + wave(t, 1, n) * 0.2, [1.9, 0.6, -0.5][n] - t * 0.8, [1, 1.6, 3][n]));
      return {};
    },
  };
}

/* Chin up: a small dog brings the dart back. ----------------------------------------------------------------------------------- */
function dog({ toys, all, own, times = 1 }) {
  const { one, head, eyes, ears, hero, tail, legs } = dogOf(toys, own);
  // Its friends have heard of it.
  const pack = Array.from({ length: Math.min(4, (times - 1) * 2) }, (_, n) => {
    const friend = dogOf(toys, own);
    friend.hero.visible = false;
    friend.one.scale.setScalar(0.62);
    friend.side = n % 2 ? 1 : -1;
    friend.far = 2.5 + (n >> 1) * 1.6;
    all.add(friend.one);
    return friend;
  });
  const hearts = [0, 1, 2].map(() => {
    const h = toys.slab("heart", 0.22, 0.09, heart, toys.paint("#ff5c9d", { rough: 0.2 }));
    all.add(h);
    return h;
  });
  all.add(one);
  return {
    sounds: [
      [0.75, "bark"],
      [1.05, "bark"],
      [1.3, "aww"],
    ],
    camera: { from: [0.3, -0.7, 10.6], to: [0, 0.05, 0], fov: 28 },
    at(t) {
      const k = out(t, 0, 0.75, 1.7);
      const run = t < 0.75;
      one.scale.setScalar(1.25);
      one.position.set(mix(-7, 0, k), FLOOR + (run ? Math.abs(wave(t, 20)) * 0.25 : 0), 2.4);
      one.rotation.y = run ? mix(1.3, 0.2, smooth(t, 0.45, 0.75)) : 0.2;
      legs.forEach((leg, n) => (leg.rotation.x = run ? wave(t, 20, n % 2 ? 0 : Math.PI) * 0.7 : 0));
      tail.rotation.set(-0.5, 0, wave(t, 26) * 0.7);
      head.rotation.set(0, 0, t > 1 ? 0.24 * smooth(t, 1, 1.2) : 0);
      ears.forEach((ear, n) => (ear.rotation.x = run ? -0.6 : wave(t, 5, n) * 0.08));
      pack.forEach((friend, n) => {
        const go = out(t, 0.3 + n * 0.12, 1 + n * 0.12);
        const { y } = hops(t + n * 0.1, 0.34, 0.35);
        friend.one.position.set(friend.side * mix(8, friend.far, go), FLOOR + y, 2.2 + (n % 2) * 0.4);
        friend.one.rotation.y = -friend.side * mix(1.3, 0.25, go);
        friend.tail.rotation.set(-0.5, 0, wave(t, 24, n) * 0.7);
      });
      eyes.look(0, 0.25);
      hero.both(0.9 + wave(t, 13) * 0.3, 0);
      hero.mouth(1);
      hearts.forEach((h, n) => {
        const own = t - 0.95 - n * 0.28;
        h.visible = own > 0;
        h.position.set(0.9 + wave(own, 4, n) * 0.25 + n * 0.3, FLOOR + 2.9 + own * 1.2, 2.4);
        h.scale.setScalar(0.42 * out(own, 0, 0.2));
      });
      return {};
    },
  };
}

/* Three darts into the wall: the board ducks and looks around. -------------------------------------------------------------------- */
function duck({ toys, board, on, all, own }) {
  const eyes = toys.eyes(0.26, 0.64, { lid: toys.paint("#15161b", { rough: 0.6 }) });
  eyes.position.set(0, 0.4, 0.12);
  on(board, eyes);
  const strip = toys.paint("#e9b98a", { rough: 0.6 });
  const pad = toys.paint("#f6dcc0", { rough: 0.7 });
  const plasters = [
    [-3.1, 1.7, 0.5],
    [2.9, 1.2, -0.4],
    [2.4, -0.7, 0.9],
  ].map(([x, y, turn], n) => {
    const one = new Group();
    one.add(toys.brick(1.5, 0.5, 0.08, 0.24, strip, [0, 0, 0]), toys.brick(0.5, 0.42, 0.1, 0.04, pad, [0, 0, 0.02]));
    one.position.set(x, y, 0.5);
    one.rotation.z = turn;
    one.at = 0.12 + n * 0.16;
    all.add(one);
    return one;
  });
  const signs = ["?", "?", "?"].map((text) => {
    const one = toys.sign(text, 0.7, toys.paint("#ffffff", { rough: 0.3 }), { deep: 0.16, edge: 0.03 });
    all.add(one);
    return one;
  });
  return {
    sounds: [
      [0.1, "wall"],
      [0.26, "wall"],
      [0.42, "wall"],
      [0.6, "down"],
      [1.7, "squeak"],
    ],
    at(t) {
      // Down it goes at the third one, waits, and comes up again to look whether it is over.
      const down = smooth(t, 0.1, 0.5) - 0.62 * smooth(t, 1.25, 1.55);
      board.position.y = 1 - down * 3.1;
      board.rotation.z = wave(t, 30) * 0.04 * hit(t, 0.1, 2);
      plasters.forEach((one) => one.scale.setScalar(Math.max(0.001, land(t, one.at, one.at + 0.2, 0.2)) * 1.05));
      const looks = t < 1.5 ? 0.2 : Math.sign(wave(t - 1.5, 6)) * 0.95;
      eyes.look(looks, t < 1.2 ? 0.7 : 0.1);
      eyes.shut(t > 0.12 && t < 1.2 ? 0.7 : 0);
      signs.forEach((one, n) => {
        const own = t - 0.75 - n * 0.14;
        one.visible = own > 0;
        one.position.set((n - 1) * 1.1, 0.4 + n * 0.14 + own * 0.35, 1.4);
        one.scale.setScalar(0.8 * out(own, 0, 0.25));
        one.rotation.z = (n - 1) * -0.25 + wave(t, 4, n) * 0.1;
      });
      return { shake: 0.7 * (hit(t, 0.12, 10) + hit(t, 0.28, 10) + hit(t, 0.44, 10)) };
    },
    end() {
      board.rotation.z = 0;
    },
  };
}

/* One point or three: a snail wins the race, slowly. ------------------------------------------------------------------------------ */
function snail({ toys, all, d, own, times = 1 }) {
  const { one, stalks, eyes } = snailOf(toys);
  const tape = new Group();
  const post = toys.paint("#e8ebf0", { metal: 1, rough: 0.2 });
  tape.add(toys.rod(0.07, 2.4, post, [0, 1.2, -1.2]), toys.rod(0.07, 2.4, post, [0, 1.2, 1.2]));
  const banner = toys.brick(0.06, 0.42, 2.4, 0.02, toys.paint("#ff3b3b", { rough: 0.4 }), [0, 1.2, 0]);
  tape.add(banner);
  tape.position.set(1.7, FLOOR, 2);
  const cup = new Group();
  const gold = toys.paint("#ffb52e", { metal: 1, rough: 0.14, light: 1.4 });
  cup.add(
    toys.turned(
      "cup",
      [
        [0, 0],
        [0.42, 0],
        [0.42, 0.12],
        [0.1, 0.24],
        [0.1, 0.5],
        [0.5, 0.8],
        [0.6, 1.4],
        [0.52, 1.4],
        [0.4, 0.85],
        [0, 0.6],
      ],
      gold,
    ),
    toys.ring(0.3, 0.06, gold, [0.62, 1.05, 0]),
    toys.ring(0.3, 0.06, gold, [-0.62, 1.05, 0]),
  );
  all.add(one, tape, cup);
  // Next time it brings its family, and one of the children has a rocket.
  const family = Array.from({ length: Math.min(4, times - 1) }, (_, n) => {
    const { one: small } = snailOf(toys);
    small.scale.setScalar(0.42);
    all.add(small);
    return small;
  });
  return {
    sounds: [
      [0.4, "squeak"],
      [0.85, "tada"],
    ],
    camera: { from: [1.2, -0.7, 11], to: [0.2, 0, 0], fov: 28 },
    at(t) {
      const x = -1.5 + t * 0.95 + wave(t, 5) * 0.05;
      one.position.set(x, FLOOR, 2);
      one.rotation.y = -0.35;
      one.scale.set(1.15 + wave(t, 5) * 0.05, 1.15, 1.15);
      stalks.forEach((stalk, n) => stalk.rotation.set(0, 0, wave(t, 4, n * 2) * 0.16 - 0.1));
      eyes.forEach((eye) => {
        eye.look(0.3, t > 1 ? 0.5 : 0);
        eye.shut(t < 0.8 ? 0.45 : 0);
      });
      family.forEach((small, n) => {
        small.position.set(x - 2.4 - n * 1.3 + (n === 1 ? Math.max(0, t - 0.6) ** 2 * 3 : 0), FLOOR + (n === 1 && t > 0.6 ? 0.2 : 0), 2.7);
        small.rotation.y = -0.35;
      });
      const through = t - 0.85;
      banner.visible = through < 0.5;
      banner.position.x = Math.max(0, through) * 3;
      banner.rotation.y = Math.max(0, through) * 2;
      cup.position.set(-1.6, mix(5, FLOOR, land(t, 0.8, 1.2, 0.05)), 3);
      cup.scale.setScalar(0.9);
      if (t > 0.85) d.set.paper.at((t - 0.85) * 1.1);
      return { shake: 0.4 * hit(t, 1.1, 8) };
    },
  };
}

/* The parcel for the 20 went to the neighbour. -------------------------------------------------------------------------------------- */
function parcel({ toys, all, own }) {
  const left = door(toys, "#ff3b3b", "20");
  const right = door(toys, "#2fa34a", "5");
  left.position.set(-1.6, FLOOR, 1.4);
  right.position.set(1.6, FLOOR, 1.4);
  const box = new Group();
  const card = toys.paint("#c08a4e", { rough: 0.7 });
  const sign = toys.sign("20", 0.34, toys.paint("#4a2c10", { rough: 0.7 }));
  sign.position.set(0, 0.45, 0.47);
  box.add(toys.brick(1.05, 0.9, 0.9, 0.05, card, [0, 0.45, 0]), toys.box(0.2, 0.92, 0.92, toys.paint("#e8c48a", { rough: 0.5 }), [0, 0.45, 0]), sign);
  const five = pfeil(toys, { hair: "#3b82ff" });
  const twenty = pfeil(toys, { hair: "#ff3b3b" });
  all.add(left, right, box, five, twenty);
  return {
    sounds: [
      [0, "ring"],
      [0.5, "squeak"],
      [1.2, "ohh"],
    ],
    camera: { from: [0, -0.3, 12.2], to: [0, 0.25, 0], fov: 28 },
    at(t) {
      right.leaf.rotation.y = -1.9 * out(t, 0.1, 0.4);
      left.leaf.rotation.y = -1.25 * out(t, 0.75, 1.1);
      const p = thrown(t, { from: [1.5, 1.5, 2.6], speed: [0.05, 1, 0], floor: FLOOR, fall: 12, bounce: 0.25, times: 2 });
      box.position.set(p.x, p.y, p.z);
      box.rotation.y = 0.2;
      const hop = hops(t, 0.42, 0.4);
      five.position.set(1.75, FLOOR + (t > 0.5 ? hop.y : 0), 1.75);
      five.scale.setScalar(1.12 * out(t, 0.2, 0.5));
      five.both(t > 0.5 ? 1 : 0.3, 0);
      five.mouth(t > 0.5 ? 1 : 0);
      five.eyes.look(0, -0.4);
      twenty.position.set(mix(-1.9, -1.3, out(t, 0.9, 1.2)), FLOOR, 1.7);
      twenty.rotation.y = 0.7 * smooth(t, 1, 1.3);
      twenty.scale.setScalar(1.12);
      // A shrug.
      const shrug = smooth(t, 1.45, 1.6) - smooth(t, 2.1, 2.3);
      twenty.both(0.42 * shrug, 0.3 * shrug);
      twenty.eyes.look(t > 1.45 ? 0 : 0.9, t > 1.45 ? 0.2 : -0.3);
      twenty.mouth(t > 1 && t < 1.5 ? 1 : 0);
      return { shake: 0.3 * hit(t, 0.62, 8) };
    },
  };
}

/* After a hundred comes a small one: the air is out. ---------------------------------------------------------------------------------- */
function deflate({ toys, all, own }) {
  const one = balloon(toys, "#ff3b52");
  const skin = toys.paint("#ff3b52", { rough: 0.12, light: 1.1 });
  const eyes = toys.eyes(0.17, 0.46, { lid: skin });
  eyes.position.set(0, 0.25, 0.93);
  const mouth = toys.ball(0.12, toys.paint("#17181d"), [0, -0.18, 0.93], [1, 1.2, 0.4]);
  one.add(eyes, mouth);
  all.add(one);
  return {
    sounds: [
      [0.12, "pfff"],
      [2, "splat"],
    ],
    camera: { from: [0, -0.3, 12.2], to: [0, 0.3, 0], fov: 29 },
    at(t) {
      const fly = clamp((t - 0.1) / 1.75);
      const a = fly * 15;
      const wide = 2.9 * Math.sin(fly * Math.PI) ** 0.6;
      const left = 1 - fly;
      const [x, y] = [Math.sin(a) * wide, 0.5 + Math.sin(a * 1.6 + 1) * 1.3 * left + fly * -0.6];
      const down = t > 1.85;
      const drop = into(t, 1.85, 2.02, 2);
      one.position.set(down ? 0.2 : x, down ? mix(-0.1, FLOOR + 0.12, drop) : y, 2.4 + Math.cos(a) * 0.6 * left);
      one.rotation.set(0, 0, t < 0.1 || down ? (down ? 0.3 : 0) : -a + Math.PI / 2);
      const size = 1.45 * (0.24 + 0.76 * left);
      one.scale.set(size * (down ? 1.5 : 1), size * (down ? 0.5 : 1 + 0.12 * Math.sin(t * 50)), size);
      eyes.look(down ? 0 : Math.sin(a), 0);
      eyes.shut(down ? 0.55 : 0);
      mouth.scale.set(0.12, down ? 0.03 : 0.15, 0.05);
      return {};
    },
  };
}

/* Bust, and bust, and bust: the bath runs over. ----------------------------------------------------------------------------------------- */
function bath({ toys, all, d, own, times = 1 }) {
  const tub = new Group();
  const white = toys.paint("#f3f5fa", { rough: 0.1, light: 0.9 });
  const gold = toys.paint("#ffc933", { metal: 1, rough: 0.18 });
  const water = toys.paint("#3fb3ff", { rough: 0.06, light: 1.4, glow: 0.1 });
  const face = toys.eyes(0.17, 0.5, { lid: white });
  face.position.set(0, 0.95, 1.02);
  tub.add(
    toys.slab("tub", 1.9, 0.16, (s) => rounded(s, 4, 1.3, 0.55), white, [0, 0.95, 0]),
    toys.brick(4.3, 2.1, 0.2, 0.3, white, [0, 1.62, 0], [Math.PI / 2, 0, 0]),
    toys.slab("sea", 0.2, 0.05, (s) => rounded(s, 3.7, 1.6, 0.3), water, [0, 1.72, 0], [Math.PI / 2, 0, 0]),
    face,
    toys.ring(0.15, 0.03, toys.paint("#17181d"), [0, 0.66, 1.0], [0, 0, Math.PI], Math.PI),
  );
  for (const x of [-1.5, 1.5]) for (const z of [-0.6, 0.6]) tub.add(toys.ball(0.22, gold, [x, 0.2, z]));
  const tap = new Group();
  tap.add(toys.rod(0.1, 1.2, gold, [0, 0.5, 0]), toys.rod(0.1, 0.7, gold, [0.3, 1.05, 0], [0, 0, Math.PI / 2]), toys.rod(0.1, 0.3, gold, [0.62, 0.92, 0]));
  tap.position.set(-1.9, 1.6, 0);
  const jet = toys.rod(0.09, 1.1, water, [-1.28, 1.9, 0]);
  tub.add(tap, jet);
  const { one: bird, eyes } = duckOf(toys);
  tub.add(bird);
  tub.position.set(0, FLOOR, 1.8);
  // The first time one duck, then three, then all of them.
  const flock = Array.from({ length: Math.min(8, (times - 1) * 3) }, (_, n) => {
    const { one: small } = duckOf(toys);
    small.scale.setScalar(0.5);
    small.place = [(n % 2 ? 1 : -1) * (2.7 + (n >> 1) * 0.75), 2.6 + (n % 3) * 0.5];
    all.add(small);
    return small;
  });
  const drops = Array.from({ length: 14 }, (_, n) => {
    const drop = toys.ball(0.13 + (n % 3) * 0.05, water);
    all.add(drop);
    return drop;
  });
  all.add(tub);
  void d;
  return {
    sounds: [
      [0, "water"],
      [0.5, "quack"],
      [1.4, "quack"],
    ],
    camera: { from: [0.8, 0.1, 11.6], to: [0, 0.05, 0], fov: 29 },
    at(t) {
      const swell = wave(t, 4);
      tub.rotation.z = swell * 0.025;
      bird.position.set(swell * 0.7, 1.82 + wave(t, 5.4, 1) * 0.12, 0.05);
      bird.rotation.set(0, 0.3 + swell * 0.4, wave(t, 4, 1) * 0.16);
      eyes.look(0.2, 0.1);
      flock.forEach((small, n) => {
        const { y, press } = hops(t + n * 0.13, 0.36, 0.3);
        small.position.set(small.place[0], FLOOR + 0.12 + y, small.place[1]);
        small.rotation.y = -small.place[0] * 0.2 + wave(t, 6, n) * 0.2;
        small.scale.set(0.5 * (1 + press * 0.2), 0.5 * (1 - press * 0.3), 0.5);
      });
      face.look(0.1, 0.9);
      face.shut(0.25);
      jet.scale.x = 0.09 * (1 + wave(t, 40) * 0.15);
      drops.forEach((drop, n) => {
        const side = n % 2 ? 1 : -1;
        const own = (t * 1.1 + n * 0.137) % 1;
        const p = thrown(own * 1.1, {
          from: [side * 2, FLOOR + 1.7, 2 + ((n * 7) % 5) * 0.2 - 0.4],
          speed: [side * (0.6 + (n % 4) * 0.35), 1.6 + (n % 3) * 0.7, 0.8],
          floor: FLOOR + 0.08,
          fall: 8,
          bounce: 0.2,
          times: 1,
        });
        drop.position.set(p.x, p.y, p.z);
      });
      return {};
    },
  };
}

/* A score that nobody can finish: the key doesn't fit. ------------------------------------------------------------------------------------- */
function wrongRoom({ toys, all, value, own }) {
  const room = door(toys, "#7a4a24", String(value ?? 169));
  room.position.set(0.7, FLOOR, 1.2);
  const hero = pfeil(toys, own);
  const key = new Group();
  const gold = toys.paint("#ffc933", { metal: 1, rough: 0.16, light: 1.3 });
  key.add(
    toys.ring(0.34, 0.09, gold, [0, 0, 0]),
    toys.rod(0.075, 1.3, gold, [0.95, 0, 0], [0, 0, Math.PI / 2]),
    toys.box(0.12, 0.34, 0.12, gold, [1.45, -0.18, 0]),
    toys.box(0.12, 0.26, 0.12, gold, [1.2, -0.14, 0]),
  );
  const eyes = toys.eyes(0.2, 0.5, { lid: toys.paint("#7a4a24", { rough: 0.3 }) });
  eyes.position.set(0.85, 1.75, 0.12);
  room.leaf.add(eyes);
  all.add(room, hero, key);
  return {
    sounds: [
      [0.15, "rattle"],
      [0.75, "rattle"],
      [1.45, "ohh"],
    ],
    camera: { from: [-0.4, -0.3, 11.6], to: [0, 0.2, 0], fov: 28 },
    at(t) {
      const tries = (t > 0.12 && t < 0.6) || (t > 0.75 && t < 1.25);
      const give = smooth(t, 1.35, 1.5);
      hero.scale.setScalar(1.25);
      hero.position.set(-1.6, FLOOR, 2.3);
      hero.rotation.y = mix(0.95, 0.05, give);
      hero.arm(1, mix(0.5, 0.45, give), mix(1.3, 0.2, give));
      hero.arm(0, 0.45 * give, 0.2 * give);
      hero.eyes.look(give > 0.5 ? 0 : 0.7, 0.1);
      hero.mouth(give > 0.5 ? 1 : 0);
      key.position.set(mix(-1.15, -2.5, give), mix(FLOOR + 1.35, FLOOR + 0.35, into(t, 1.35, 1.6)), 2.6);
      key.rotation.set(tries ? wave(t, 34) * 0.7 : 0, 0.12, give * -0.5);
      room.rotation.z = tries ? wave(t, 34) * 0.012 : 0;
      eyes.look(-0.8, -0.1);
      eyes.shut(t < 0.4 ? 0.9 : tries ? 0.4 : 0.15);
      return { shake: tries ? 0.12 : 0 };
    },
  };
}

/* All darts into numbers that are closed: the shutter comes down. ------------------------------------------------------------------------- */
function shutter({ toys, all, own }) {
  const shop = new Group();
  const wall = toys.paint("#e9dcc6", { rough: 0.6 });
  shop.add(
    toys.box(0.5, 3.4, 0.6, wall, [-2.2, 1.7, 0]),
    toys.box(0.5, 3.4, 0.6, wall, [2.2, 1.7, 0]),
    toys.box(4.9, 0.5, 0.6, wall, [0, 3.45, 0]),
    toys.box(4, 3.2, 0.05, toys.paint("#0b0c11", { rough: 0.9 }), [0, 1.6, -0.2]),
  );
  for (let n = 0; n < 7; n += 1)
    shop.add(toys.brick(0.72, 0.95, 0.12, 0.3, toys.paint(n % 2 ? "#ffffff" : "#ff3b3b", { rough: 0.4 }), [(n - 3) * 0.7, 3.1, 0.62], [-0.65, 0, 0]));
  const blind = new Group();
  const steel = toys.paint("#aab3c2", { metal: 0.7, rough: 0.35 });
  for (let n = 0; n < 12; n += 1) blind.add(toys.box(3.9, 0.24, 0.1, steel, [0, n * 0.262 + 0.13, 0], [0.18, 0, 0]));
  const eyes = toys.eyes(0.26, 0.9, { lid: steel });
  eyes.position.set(0, 1.75, 0.12);
  blind.add(eyes, toys.ring(0.24, 0.045, toys.paint("#17181d"), [0, 1.2, 0.12], [0, 0, 0], Math.PI));
  shop.add(blind);
  shop.position.set(0, FLOOR, 1.3);
  const letters = ["Z", "Z", "Z"].map((text) => {
    const one = toys.sign(text, 0.6, toys.paint("#ffffff"), { deep: 0.12, edge: 0.02 });
    all.add(one);
    return one;
  });
  all.add(shop);
  const BANG = 0.42;
  return {
    sounds: [
      [0, "shutter"],
      [BANG, "boom"],
      [1.1, "snore"],
    ],
    camera: { from: [0.6, -0.4, 12], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      blind.position.y = (1 - into(t, 0, BANG, 1.8)) * 3.1 + 0.12 * hit(t, BANG, 6) * Math.abs(Math.sin((t - BANG) * 26));
      eyes.look(0, 0);
      eyes.shut(t < 0.75 ? 0.35 : mix(0.35, 1, smooth(t, 0.75, 1)));
      letters.forEach((one, n) => {
        const own = t - 1.05 - n * 0.3;
        one.visible = own > 0;
        one.position.set(1.2 + own * 0.6 + n * 0.1, FLOOR + 2.7 + own * 0.9, 2);
        one.scale.setScalar(0.35 + own * 0.35);
        one.rotation.z = wave(own, 3) * 0.2 - 0.1;
      });
      return { shake: 1.3 * hit(t, BANG, 7), shock: BANG };
    },
  };
}

/* The first one of the match: curtain up. ---------------------------------------------------------------------------------------------------- */
function curtain({ toys, all, d, color, own }) {
  const red = toys.paint("#c8102e", { rough: 0.55 });
  const sides = [-1, 1].map((side) => {
    const cloth = new Group();
    for (let n = 0; n < 9; n += 1) cloth.add(toys.rod(0.36, 6.4, red, [side * (0.3 + n * 0.62), 0.9, 0], undefined, 0.36));
    cloth.position.z = 3;
    all.add(cloth);
    return cloth;
  });
  const hero = pfeil(toys, own);
  const hat = new Group();
  const dark = toys.paint("#17181d", { rough: 0.25 });
  hat.add(toys.rod(0.5, 0.06, dark, [0, 0, 0]), toys.rod(0.3, 0.5, dark, [0, 0.27, 0]), toys.rod(0.31, 0.1, toys.paint("#ff3b3b"), [0, 0.08, 0]));
  hat.position.set(0, 1.42, 0);
  hero.crest.visible = false;
  hero.body.add(hat);
  hero.scale.setScalar(1.55);
  all.add(hero);
  return {
    sounds: [
      [0, "drum"],
      [0.62, "tada"],
    ],
    camera: { from: [0, -0.4, 12], to: [0, 0.15, 0], fov: 28 },
    at(t) {
      const open = smooth(t, 0.12, 0.75);
      sides.forEach((cloth, n) => {
        const side = n ? 1 : -1;
        cloth.position.x = side * open * 3.3;
        cloth.children.forEach((rod, k) => {
          rod.position.x = side * (0.3 + k * mix(0.62, 0.32, open)) + wave(t, 6, k) * 0.03;
          rod.rotation.z = side * open * 0.05 * k * 0.2;
        });
      });
      // A bow, and the hat off.
      const bow = smooth(t, 1.0, 1.25) - smooth(t, 1.7, 1.95);
      hero.position.set(0, FLOOR + hops(Math.max(0, 0.5 - t), 0.5, 0.2).y, 1.9);
      hero.body.rotation.x = bow * 0.7;
      hat.position.set(bow * 0.65, 1.42 + bow * 0.2, bow * 0.3);
      hat.rotation.z = -bow * 0.9;
      hero.arm(1, 0.35 + bow * 0.4, bow * 0.7);
      hero.arm(0, t < 0.95 ? 0.95 + wave(t, 13) * 0.15 : 0.1, 0);
      hero.mouth(0);
      hero.eyes.shut(bow * 0.9);
      if (t > 0.6) d.set.paper.at(t - 0.6);
      return {};
    },
  };
}

/* Less than three millimetres: a magnifying glass. ------------------------------------------------------------------------------------------------- */
function whisker({ toys, board, all, own }) {
  const glass = new Group();
  const dark = toys.paint("#17181d", { rough: 0.25 });
  const wood = toys.paint("#8a4a1f", { rough: 0.3 });
  const eye = toys.eyes(0.62, 0.001);
  eye.children[1].visible = false;
  eye.position.z = -0.15;
  glass.add(
    toys.ring(1.15, 0.13, toys.paint("#d6dbe4", { metal: 1, rough: 0.12, light: 1.4 }), [0, 0, 0]),
    toys.pill(0.17, 1.3, wood, [1.25, -1.25, 0], [0, 0, Math.PI / 4]),
    eye,
  );
  const hero = pfeil(toys, own);
  hero.position.set(2.7, FLOOR, 2.4);
  hero.scale.setScalar(1.2);
  const tape = new Group();
  const yellow = toys.paint("#ffd21f", { rough: 0.3 });
  tape.add(toys.brick(2.6, 0.34, 0.05, 0.03, yellow, [1.3, 0, 0]), toys.brick(0.8, 0.8, 0.4, 0.2, dark, [-0.1, 0, 0]));
  for (let n = 0; n < 9; n += 1) tape.add(toys.box(0.025, n % 2 ? 0.1 : 0.18, 0.02, dark, [0.5 + n * 0.24, 0.07, 0.04]));
  tape.position.set(-3.4, FLOOR + 0.6, 2.6);
  all.add(glass, hero, tape);
  board.position.x = -0.4;
  return {
    sounds: [
      [0.05, "whoosh"],
      [0.55, "squeak"],
      [1.1, "ohh"],
    ],
    at(t) {
      const k = out(t, 0, 0.4);
      glass.position.set(mix(4, -0.3, k) + wave(t, 2.4) * 0.45, mix(-1, 0.95, k) + wave(t, 3.1) * 0.25, 1.9);
      glass.rotation.z = wave(t, 2) * 0.08;
      eye.look(wave(t, 2.4, 1) * 0.9, wave(t, 3.1, 1) * 0.6);
      tape.scale.x = 0.2 + 0.8 * out(t, 0.35, 0.75);
      // So close! Hands to the head.
      hero.both(0.86 + wave(t, 16) * 0.05, 0.25);
      hero.mouth(1);
      hero.rotation.set(0, -0.5, wave(t, 8) * 0.06);
      hero.eyes.look(-0.6, 0.4);
      return {};
    },
  };
}

/* Three visits alike: a cuckoo clock. The same sum again: an echo. --------------------------------------------------------------------------------------- */
function cuckoo({ toys, all, own }) {
  const clock = new Group();
  const wood = toys.paint("#7a4424", { rough: 0.45 });
  const roof = toys.paint("#4b2712", { rough: 0.45 });
  const cream = toys.paint("#fff4da", { rough: 0.4 });
  const dark = toys.paint("#17181d", { rough: 0.3 });
  const hands = [0.5, 0.78].map((long) => {
    const hand = new Group();
    hand.add(toys.brick(0.09, long, 0.05, 0.03, dark, [0, long / 2, 0]));
    hand.position.set(0, 0, 0.62);
    clock.add(hand);
    return hand;
  });
  clock.add(
    toys.brick(2.5, 2.7, 1, 0.1, wood, [0, 0.2, 0]),
    toys.box(2.2, 0.2, 1.3, roof, [-0.85, 1.95, 0], [0, 0, 0.7]),
    toys.box(2.2, 0.2, 1.3, roof, [0.85, 1.95, 0], [0, 0, -0.7]),
    toys.rod(0.92, 0.1, cream, [0, 0, 0.52], [Math.PI / 2, 0, 0]),
    toys.box(0.9, 0.9, 0.1, dark, [0, 1.3, 0.48]),
  );
  const flaps = [-1, 1].map((side) => {
    const flap = new Group();
    flap.position.set(side * 0.46, 1.3, 0.56);
    flap.add(toys.box(0.46, 0.92, 0.06, roof, [-side * 0.23, 0, 0]));
    clock.add(flap);
    return flap;
  });
  const hero = pfeil(toys, own);
  hero.scale.setScalar(0.72);
  clock.add(hero);
  const pendulum = new Group();
  pendulum.add(
    toys.rod(0.04, 1.5, dark, [0, -0.75, 0]),
    toys.rod(0.32, 0.12, toys.paint("#ffb52e", { metal: 1, rough: 0.15 }), [0, -1.5, 0], [Math.PI / 2, 0, 0]),
  );
  pendulum.position.set(0, -1.1, 0.2);
  clock.add(pendulum);
  clock.position.set(0, 0.05, 1.6);
  clock.scale.setScalar(0.84);
  all.add(clock);
  return {
    sounds: [
      [0, "tick"],
      [0.3, "cuckoo"],
      [0.95, "cuckoo"],
      [1.6, "cuckoo"],
    ],
    camera: { from: [0.8, 0, 11.4], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      const beat = (t - 0.25) % 0.65;
      const outside = t < 0.25 || t > 2.2 ? 0 : smooth(beat, 0, 0.1) - smooth(beat, 0.42, 0.55);
      flaps.forEach((flap, n) => (flap.rotation.y = (n ? 1 : -1) * 2 * Math.min(1, out(t, 0.2, 0.3)) * (n ? -1 : -1) * (n ? -1 : 1)));
      hero.position.set(0, 0.62, 0.1 + outside * 0.95);
      hero.both(outside, 0.4);
      hero.mouth(outside > 0.5 ? 1 : 0);
      hands[0].rotation.z = -t * 2;
      hands[1].rotation.z = -t * 24;
      pendulum.rotation.z = wave(t, 4.8) * 0.45;
      clock.rotation.z = wave(t, 4.8, 1.5) * 0.02;
      return {};
    },
  };
}
function echo({ toys, all, value, own }) {
  const rock = toys.paint("#3f4c78", { rough: 0.6, light: 0.5 });
  const snow = toys.paint("#f4f8ff", { rough: 0.5 });
  [
    [-2.6, 2.6, 0.6],
    [0.4, 3.6, -0.6],
    [3.2, 2.9, 0.2],
  ].forEach(([x, h, z], n) => {
    all.add(
      toys.turned(
        `peak${n}`,
        [
          [h * 0.72, 0],
          [h * 0.46, h * 0.36],
          [h * 0.3, h * 0.62],
          [h * 0.12, h * 0.9],
          [0, h],
        ],
        rock,
        [x, FLOOR, z],
      ),
      toys.turned(
        `snow${n}`,
        [
          [h * 0.315, h * 0.6],
          [h * 0.22, h * 0.7],
          [h * 0.14, h * 0.9],
          [0, h * 1.02],
        ],
        snow,
        [x, FLOOR, z],
      ),
    );
  });
  const hero = pfeil(toys, own);
  hero.position.set(-3.1, FLOOR + 1.35, 2.3);
  hero.scale.setScalar(1.1);
  all.add(hero, toys.ball(1.2, rock, [-3.1, FLOOR + 0.25, 2.1], [1.2, 0.95, 1]));
  const echoes = [0, 1, 2].map((n) => {
    const one = toys.sign(String(value ?? 45), 1, toys.paint(["#ffb52e", "#ff8a5c", "#c76bff"][n], { rough: 0.25 }), { deep: 0.2, edge: 0.03 });
    all.add(one);
    return one;
  });
  return {
    sounds: [
      [0.05, "yodel"],
      [0.7, "yodel", { volume: 0.5 }],
      [1.35, "yodel", { volume: 0.22 }],
    ],
    camera: { from: [0, 0, 12.6], to: [0, 0.3, 0], fov: 29 },
    at(t) {
      const call = t < 0.55;
      hero.rotation.y = 0.8;
      hero.both(call ? 0.72 : 0.2, call ? 0.9 : 0.4);
      hero.mouth(call ? 1 : 0);
      hero.eyes.look(0.6, call ? 0.4 : 0.1);
      hero.body.rotation.z = call ? -0.12 : 0.05;
      echoes.forEach((one, n) => {
        const own = t - 0.08 - n * 0.65;
        one.visible = own > 0;
        const k = out(own, 0, 0.6, 2);
        one.position.set(mix(-2.2, -0.4 + n * 2.1, k), mix(0.3, 1.2 + n * 0.55, k), mix(2.4, 1.2 - n, k));
        one.scale.setScalar((1.5 - n * 0.42) * (0.3 + 0.7 * k));
        one.rotation.set(0, -0.2, wave(t, 3, n) * 0.06);
      });
      return {};
    },
  };
}

/* The phoenix, a rocket on a turtle, a gift: what comes back, what catches up, and what this skin doesn't know yet. ---------------------------- */
function turbo({ toys, all, d, own }) {
  const hero = turtle(toys, { rocket: true });
  all.add(hero.one);
  const rider = pfeil(toys, { ...own, glasses: true });
  rider.position.set(-0.1, 1.72, 0);
  rider.rotation.y = 0.8;
  hero.one.add(rider);
  return {
    sounds: [
      [0, "tick"],
      [0.68, "whoosh"],
      [0.7, "boom", { volume: 0.5 }],
    ],
    camera: { from: [0.6, -0.6, 12], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      const slow = -2.4 + t * 0.7;
      const go = Math.max(0, t - 0.7);
      const x = slow + go * go * 3.6;
      hero.one.position.set(x, FLOOR + (go > 0 ? 0.25 + wave(t, 40) * 0.03 : 0), 2.4);
      hero.one.rotation.z = go > 0 ? 0.16 * out(go, 0, 0.3) : 0;
      hero.one.rotation.y = -0.25;
      hero.move(t * (1 + go * 6), go > 0 ? 0.3 : 0);
      rider.both(go > 0 ? 1 : 0.2, 0);
      rider.mouth(go > 0 ? 1 : 0);
      rider.body.rotation.z = go > 0 ? 0.35 : 0;
      d.set.sparks.burst(x - 1.4, FLOOR + 1.75, 2.4, { fast: 7, wide: 0.5, fall: 3, life: 0.5, way: [-1, 0.1, 0] }).at(go > 0 ? (go % 0.5) + 0.02 : -1);
      d.set.smoke.uniforms.from.value.set(x - 2, FLOOR, 2.2);
      d.set.smoke.at(go);
      return { shake: go > 0 ? 0.3 : 0 };
    },
  };
}
function gift({ toys, all, d, color, own }) {
  const box = new Group();
  const red = toys.paint("#ff3b52", { rough: 0.25 });
  const gold = toys.paint("#ffc933", { metal: 1, rough: 0.2, light: 1.2 });
  box.add(toys.brick(2.5, 1.8, 2.2, 0.1, red, [0, 0.9, 0]), toys.box(0.4, 1.82, 2.24, gold, [0, 0.9, 0]), toys.box(2.54, 1.82, 0.36, gold, [0, 0.9, 0]));
  const lid = new Group();
  lid.add(
    toys.brick(2.8, 0.45, 2.5, 0.08, red, [0, 0, 0]),
    toys.box(0.42, 0.47, 2.54, gold, [0, 0, 0]),
    toys.ring(0.36, 0.1, gold, [-0.34, 0.5, 0], [0, 0.5, 0]),
    toys.ring(0.36, 0.1, gold, [0.34, 0.5, 0], [0, -0.5, 0]),
  );
  const hero = pfeil(toys, own);
  hero.scale.setScalar(1.35);
  all.add(box, lid, hero);
  box.position.set(0, FLOOR, 2);
  return {
    sounds: [
      [0.05, "rattle"],
      [0.34, "pop"],
      [0.4, "tada"],
    ],
    at(t) {
      box.rotation.z = t < 0.34 ? wave(t, 50) * 0.05 : 0;
      const p = thrown(Math.max(0, t - 0.34), { from: [0, FLOOR + 1.95, 2], speed: [2.3, 7, -0.6], floor: FLOOR + 0.25, fall: 10, bounce: 0.3, times: 3 });
      lid.position.set(p.x, p.y, p.z);
      lid.rotation.z = t < 0.34 ? wave(t, 50) * 0.05 : -Math.min(TAU, (t - 0.34) * 4.4);
      const up = land(t, 0.34, 0.75, 0.14);
      hero.visible = t > 0.32;
      hero.position.set(0, FLOOR + 0.2 + up * 1.35, 2);
      hero.both(1, 0);
      hero.mouth(1);
      hero.rotation.y = wave(t, 4) * 0.3;
      if (t > 0.34) d.set.paper.at((t - 0.34) * 1.2);
      return { shake: 0.7 * hit(t, 0.34, 7) };
    },
  };
}

export const TRICKS = {
  breakfast,
  three_doubles: biplane,
  two_doubles: tandem,
  three_triples: alarm,
  three_twenties: twenties,
  three_of_a_kind: triplets,
  same_bed: woodpecker,
  tight_group: hug,
  straight: car,
  overtake: (stage) => car({ ...stage, slow: true }),
  both_bulls: bull,
  all_red: chilis,
  all_green: greens,
  sandwich: burger,
  slide,
  upstairs: stairs,
  repdigit: glasses,
  ton: coin,
  counter: glove,
  landing: parachute,
  best_so_far: aloft,
  cheer_up: dog,
  three_misses: duck,
  lonely_one: snail,
  wrong_door: parcel,
  crash: deflate,
  serial_bust: bath,
  bogey: wrongRoom,
  closed_shop: shutter,
  premiere: curtain,
  wire: whisker,
  steady: cuckoo,
  echo,
  comeback: turbo,
  surprise: gift,
};
