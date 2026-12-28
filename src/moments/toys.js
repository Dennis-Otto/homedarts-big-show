/*
 * The small surprises, one after the other. Each builds its toys and moves them by the time: the best second first, two or
 * three in all. `v` is the version that chance chose, from 0 to 1; `value` is what the surprise is about, such as 26.
 * The joke is on the toast, never on the player.
 *
 * On an upright screen (`up`) the picture is three and a half wide and more than six high: there the toys stand one above the other,
 * come to us out of the depth instead of from the side, and climb. Everything of a surprise has to stay in the picture, see tricks.js;
 * what may leave it, or what is there for a part of the time only, is in `seen`.
 */
import { Box3, Group, SphereGeometry } from "three";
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
import { beside, clamp, FLOOR, hit, into, land, mix, out, smooth, span } from "./kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// From far behind to the front, on an upright screen, where nothing has room to come from the side.
const near = (k, x, from = -5, to = 2.4) => [x * Math.sin(k * Math.PI), mix(from, to, k)];
// Around the board as if it were the middle of a loop, from below and against the clock: where, and which way it looks.
const loop = (u, wide = 1.2, high = 1.75, y = 1) => {
  const a = u * TAU;
  return { x: Math.sin(a) * wide, y: y - Math.cos(a) * high, turn: Math.atan2(Math.sin(a) * high, Math.cos(a) * wide) };
};
// Jumps on the spot, and is pressed flat each time it lands.
const hops = (t, pace, high) => {
  const k = (t / pace) % 1;
  return { y: high * 4 * k * (1 - k), press: Math.max(0, 1 - Math.min(k, 1 - k) * 9) * 0.5 };
};

/* 26: breakfast. ---------------------------------------------------------------------------------------------------- */
function breakfast({ toys, board, on, all, own, up, times = 1 }) {
  const { one: toaster, lever, eyes } = toasterOf(toys);
  const [left, deep] = up ? [times > 1 ? 0.15 : -0.05, times > 1 ? 1.4 : 2.1] : [-2.5, 2.2];
  toaster.position.set(left, FLOOR, deep);
  toaster.rotation.y = up ? 0.12 : 0.32;
  board.position.x = up ? 0 : 1.5;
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
  const serve = (one, x, z, after, high = [x, z]) => {
    one.at = [...(up ? high : [x, z]), after];
    if (up) one.scale.multiplyScalar(0.72);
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
    serve(cup, -0.5, 3.4, 0.5, [times > 2 ? -0.72 : -0.85, 3.3]);
  }
  if (times > 2) {
    const cakes = new Group();
    for (let n = 0; n < 5; n += 1)
      cakes.add(toys.rod(0.72 - (n % 2) * 0.05, 0.17, toys.paint("#e2a04a", { rough: 0.5 }), [(n % 2) * 0.05, 0.12 + n * 0.17, 0]));
    cakes.add(
      toys.brick(0.34, 0.34, 0.14, 0.05, toys.paint("#ffe27a", { rough: 0.2 }), [0, 1.0, 0], [Math.PI / 2, 0, 0.4]),
      toys.rod(0.95, 0.06, toys.paint("#f3f5fa"), [0, 0, 0]),
    );
    serve(cakes, 1.15, 3.5, 0.72, [0.72, 3.2]);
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
    serve(juice, 2.75, 2.9, 0.92, [1.1, 1.7]);
    const cook = pfeil(toys, { ...own, hat: "chef" });
    cook.scale.setScalar(1.15);
    serve(cook, 4.1, 2.4, 0.3, [-1.15, 1.2]);
    cook.both(0.9);
  }
  const size = up ? 0.92 : 0.86;
  const SLAP = 0.62;
  return {
    sounds: [
      [0.05, "ding"],
      [SLAP, "splat"],
      [1.95, "thud"],
    ],
    seen: [[egg, SLAP], ...more.map((one) => [one, one.at[2] + 0.3])],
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
          from: [left + side * 0.4, FLOOR + 1.3, deep - side * 0.2],
          speed: up ? [side * 0.18, 5.6, 0.95] : [side * 1.35 + 0.35, 3, -0.3],
          floor: FLOOR + 0.16,
          fall: up ? 5.2 : 3.9,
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
function biplane({ toys, all, color, title2, own, up }) {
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
  if (up) return looping({ toys, all, title2, plane, blades, pilot });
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

// On an upright screen it flies a loop around the board, and each letter of the banner flies by itself.
function looping({ toys, all, title2, plane, blades, pilot }) {
  const letters = [...title2].map((letter) => (letter === " " ? null : plate(toys, letter, { w: 0.36, h: 0.56, color: "#fff6dc", size: 0.4 })));
  all.add(plane, ...letters.filter(Boolean));
  const gap = Math.min(0.044, 0.52 / letters.length);
  return {
    sounds: [
      [0, "motor"],
      [0.6, "whoosh"],
    ],
    at(t) {
      const u = -0.16 + 1.36 * out(t, 0, 2.9, 1.5);
      const { x, y, turn } = loop(u);
      plane.scale.setScalar(0.56);
      plane.position.set(x, y, 1.1);
      plane.rotation.set(-0.35 + wave(t, 7) * 0.05, 0, turn, "YZX");
      blades.rotation.x = t * 60;
      letters.forEach((one, n) => {
        if (!one) return;
        const at = loop(u - 0.13 - (letters.length - 1 - n) * gap);
        one.visible = u - 0.13 - (letters.length - 1 - n) * gap > -0.2;
        one.position.set(at.x, at.y + wave(t, 6, n) * 0.03, 1);
        one.rotation.set(0, 0, at.turn);
      });
      pilot.both(0.75 + wave(t, 12) * 0.2, 0.2);
      pilot.mouth(1);
      pilot.eyes.look(0.4, 0.2);
      return { shake: 0.12 };
    },
  };
}

/* Two doubles: a tandem. --------------------------------------------------------------------------------------------- */
function tandem({ toys, all, v, up }) {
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
      if (up) {
        // Out of the depth, in a bend around the board, and to a stop before us.
        const k = out(t, -0.2, 2.2, 1.6);
        const [[bx, bz], [cx, cz]] = [near(k, 0.8), near(k + 0.02, 0.8)];
        bike.position.set(bx * way, bike.position.y, bz);
        bike.rotation.y = -Math.atan2(cz - bz, cx - bx) * way;
      }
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
function alarm({ toys, board, on, d, up }) {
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
  // The horns are at both sides, and on an upright screen below, where it stands on them like an old alarm clock.
  const lean = up ? 1.05 : 0;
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
      up ? [side * 1.6 * Math.cos(lean), -1.6 * Math.sin(lean), 0.1] : [side * 1.72, 0.2, 0.1],
      [0, 0, side * (-Math.PI * 0.5 - lean)],
    );
    return horn;
  });
  on(board, lamp, face, ...horns);
  if (up) board.position.y = 1;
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
function twenties({ toys, all, up }) {
  const dancers = ["#ffc933", "#ff7ab8", "#59c1ff"].map((color) => {
    const { one, body, legs, arms, eyes } = twentyOf(toys, color);
    all.add(one);
    return { one, body, legs, arms, eyes };
  });
  const ball = new Group();
  ball.add(toys.ball(0.62, toys.paint("#e8edf5", { metal: 1, rough: 0.05, light: 2.4 }), [0, 0, 0]), toys.rod(0.03, 3, toys.paint("#9aa1ad"), [0, 2, 0]));
  ball.position.set(0, 2.1, 1.4);
  if (up) ball.scale.setScalar(0.55);
  all.add(ball);
  return {
    sounds: [[0, "charleston"]],
    camera: { from: [0, -0.5, 12.6], to: [0, 0.2, 0], fov: 28 },
    // The ball hangs on a long cord from the roof.
    seen: [[ball], [ball.children[0], 0.5]],
    at(t) {
      const beat = t * 5.2;
      dancers.forEach(({ one, body, legs, arms, eyes }, n) => {
        const k = wave(beat, 1, n === 2 ? -0.35 : 0);
        one.position.set((n - 1) * 2.55 + k * 0.2, FLOOR + Math.abs(wave(beat, 1)) * 0.22, 2.3);
        if (up) {
          // Two of them carry the third.
          const top = n === 1;
          one.scale.setScalar(0.62);
          one.position.set((n - 1) * 0.66 + k * 0.08, FLOOR + (top ? 1.5 : 0) + Math.abs(wave(beat, 1)) * (top ? 0.26 : 0.12), top ? 2 : 2.2);
        }
        body.rotation.z = k * 0.2;
        legs.forEach((leg, m) => leg.rotation.set(0, 0, (m ? -1 : 1) * -0.1 + Math.max(0, wave(beat, 1, m * Math.PI)) * (m ? 0.9 : -0.9)));
        arms.forEach((arm, m) => (arm.rotation.z = wave(beat, 1, n + m) * 0.55 * (m ? 1 : -1)));
        eyes.shut(wave(beat, 0.5) > 0.2 ? 0.9 : 0.1);
      });
      ball.rotation.y = t * 1.6;
      ball.position.y = up ? mix(5, 2.35, out(t, 0, 0.5)) : mix(4, 1.95, out(t, 0, 0.5));
      return {};
    },
  };
}

/* Three of a kind: triplets in a pram, the third one a little late. ---------------------------------------------------- */
function triplets({ toys, all, value, up }) {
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
      const roll = out(t, 0, 0.7);
      if (up) pram.position.set(-0.3 * roll, FLOOR, mix(-1, 2, roll));
      else pram.position.set(mix(-1.1, 0.2, roll), FLOOR, 2.4);
      pram.scale.setScalar(up ? 0.86 : 1);
      pram.rotation.set(0, up ? mix(-1.4, -0.75, roll) : -0.25, wave(t, 8) * 0.035 * (1 - span(t, 0.5, 1.4)));
      for (const one of wheels) one.rotation.z = -roll * 3;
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
function woodpecker({ toys, board, all, darts, up }) {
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
  if (!up) board.position.x = -0.9;
  const last = darts.at(-1);
  const [x, y] = last && last.x !== null ? [last.x, last.y] : [0, 0.6];
  // It comes from the right, and on an upright screen from the side where it has room.
  const side2 = up && x > 0 ? -1 : 1;
  const size = up ? 0.9 : 1;
  bird.scale.set(side2 * size, size, size);
  return {
    sounds: [
      [0.14, "knock"],
      [1.25, "knock"],
    ],
    camera: { from: [1.2, -0.1, 11.6], to: [0, 0.4, 0], fov: 28 },
    seen: [[bird, 0.12]],
    at(t) {
      const { x: big } = board.scale;
      const goal = [board.position.x + x * big + 1.25 * side2 * size, board.position.y + y * big - 0.9 * size, 0.4];
      const come = out(t, 0, 0.14);
      bird.position.set(mix(6 * side2, goal[0], come), mix(2, goal[1], come), goal[2]);
      // Three knocks, a look at us, and three more.
      const busy = (t > 0.12 && t < 0.72) || (t > 1.2 && t < 1.8);
      const k = busy ? Math.max(0, Math.sin(((t - 0.12) / 0.2) * TAU)) : 0;
      head.rotation.z = busy ? 0.45 - k * 0.75 : -0.1;
      head.position.x = busy ? 0.18 - k * 0.42 : 0.1;
      head.rotation.y = t > 0.8 && t < 1.15 ? smooth(t, 0.8, 0.9) * 0.9 : 0;
      side.look(-0.4, 0.2);
      bird.rotation.z = wave(t, 3) * 0.03;
      return { shake: k * 0.35 };
    },
  };
}

/* Three darts close together: they hug. ------------------------------------------------------------------------------- */
function hug({ toys, all, up }) {
  const three = ["#ff3b3b", "#ffc933", "#3b82ff"].map((hair) => pfeil(toys, { hair }));
  const pink = toys.paint("#ff5c9d", { rough: 0.2 });
  const hearts = Array.from({ length: 6 }, () => {
    const one = toys.slab("heart", 0.22, 0.09, heart, pink);
    all.add(one);
    return one;
  });
  all.add(...three);
  const size = up ? 1.3 : 1.35;
  return {
    seen: three.map((one) => [one, 0.24]),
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
        one.scale.setScalar(size);
        one.position.set(mix(side * 5, side * 0.72, k), FLOOR, 2.6 - Math.abs(side) * 0.15);
        one.rotation.set(0, side * -0.35, side * 0.13 * k + wave(t, 3, 0) * 0.05);
        one.press(press * 0.6);
        one.arm(0, n === 0 ? 0.35 : 0.3, 1.2 * k);
        one.arm(1, n === 2 ? 0.35 : 0.3, 1.2 * k);
        one.eyes.shut(t > 0.34 ? 0.92 : 0);
      });
      hearts.forEach((one, n) => {
        const own = t - 0.35 - n * 0.24;
        one.visible = own > 0 && own < 1.3;
        const aside = wave(own, 3, n) * 0.2;
        if (up) one.position.set(wave(n * 2.4, 1) * 1.2 + aside, FLOOR + 2.4 + own * 1.2, 2.4 - (n % 2) * 0.5);
        // A wide picture has its room beside them.
        else one.position.set((n % 2 ? 1 : -1) * (2.1 + (n % 3) * 0.25) + aside, FLOOR + 0.9 + own * 1.25, 2.2);
        one.scale.setScalar(0.55 * out(own, 0, 0.25) * (1 - smooth(own, 0.85, 1.3)));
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
function car({ toys, all, color, darts, slow = false, own, up }) {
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
        const one = plate(toys, String(dart.number || "?"), { post: up ? 2.5 - n * 0.75 : 1.1, w: 1.2, h: 1, color: ["#2fb344", "#ffc933", "#ff3b3b"][n] });
        // On an upright screen the car drives around them, one after the other.
        if (up) one.position.set((n % 2 ? 1 : -1) * 1.1, FLOOR, n * 1.05 - 0.4);
        else one.position.set([-3.3, -0.3, 3.8][n], FLOOR, 0.7);
        all.add(one);
        return one;
      });
  let snail = null;
  if (slow) {
    snail = turtle(toys);
    all.add(snail.one);
  }
  return {
    // It races into the picture.
    seen: [[auto, 0.4]],
    sounds: [
      [0, "motor"],
      [0.75, "honk"],
    ],
    camera: { from: [0.8, -0.7, 12], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      // It brakes before the last sign.
      const x = up ? mix(-9, 2.1, out(t, -0.12, 1.7, 2)) : mix(-9.5, slow ? 2.1 : 1.1, out(t, -0.06, 1.7));
      auto.position.set(x, FLOOR + Math.abs(wave(t, 31)) * 0.025, 2.5);
      auto.rotation.z = 0.05 + wave(t, 9) * 0.015;
      if (up) {
        const k = out(t, -0.15, 1.9, 1.5);
        const way = (u) => [slow ? 0.75 * Math.cos(u * 2.6) : 0.62 * Math.cos(u * 9.4), mix(-6, 2.4, u)];
        const [[ax, az], [bx, bz]] = [way(k), way(k + 0.02)];
        const drift = smooth(t, 1.3, 1.8);
        auto.scale.setScalar(0.82);
        auto.position.set(mix(ax, 0, drift), auto.position.y, az);
        auto.rotation.y = mix(-Math.atan2(bz - az, bx - ax), -0.75, drift);
      }
      for (const one of wheels) one.rotation.z = -x * 2.4;
      driver.crest.rotation.x = 0;
      driver.body.rotation.z = 0.12;
      driver.arm(0, 0.3, 1.2);
      driver.arm(1, 0.85 + wave(t, 11) * 0.2, 0);
      driver.mouth(1);
      driver.eyes.look(0.5, 0);
      signs.forEach((one, n) => {
        // Each sign bends in the wind of the car.
        const passed = t - (up ? [0.5, 0.88, 1.3] : [0.34, 0.8, 1.25])[n];
        const bend = passed > 0 ? clamp(passed / 0.06) * hit(passed, 0, 2.4) * Math.cos(passed * 12) : 0;
        // The last one, which the car stops before, only trembles where they stand beside each other.
        one.rotation.set(0, -0.1, (n < 2 || up ? -0.7 : -0.25) * bend);
      });
      if (snail) {
        if (up) {
          snail.one.position.set(-0.72, FLOOR, mix(-0.4, 0.3, t / 2.6));
          snail.one.rotation.y = -1.15;
          snail.one.scale.setScalar(0.85);
        } else snail.one.position.set(mix(-2.7, -1.9, t / 2.6), FLOOR, 1.4);
        snail.move(t, t > 0.9 && t < 1.6 ? 1 : 0);
      }
      return { shake: 0.25 * hit(t, 0.95, 4) };
    },
  };
}

/* Bulls: one of them runs through the picture. ------------------------------------------------------------------------- */
function bull({ toys, board, all, d, up }) {
  const { one, head, eyes, legs } = bullOf(toys);
  const calf = one.clone();
  all.add(one, calf);
  const STOP = 1.2;
  return {
    sounds: [
      [0, "gallop"],
      [0.62, "moo"],
      [1.75, "squeak"],
    ],
    camera: { from: [0.6, -0.7, 12], to: [0, 0.25, 0], fov: 30 },
    at(t) {
      // Out of the board, straight at us, and it stops just in time.
      const k = into(t, 0, STOP, 1.5);
      const runs = 1 - smooth(t, STOP - 0.1, STOP + 0.1);
      const z = mix(-1.2, up ? 3.2 : 3.3, k) + 0.3 * smooth(t, STOP, STOP + 0.2);
      const step = t * 15;
      one.position.set(mix(0, up ? -0.1 : -1.5, k), FLOOR + Math.abs(wave(step, 1)) * 0.22 * runs, z);
      one.rotation.set(wave(step, 1) * 0.07 * runs - 0.16 * hit(t, STOP, 5), mix(-0.1, up ? 0 : 0.18, 1 - runs), 0);
      const grow = out(t, 0, 0.35);
      one.scale.setScalar((0.55 + 0.75 * grow) * (up ? 0.8 : 1));
      head.rotation.x = 0.35 * runs + wave(step, 1, 1) * 0.12 * runs + (1 - runs) * (0.1 + wave(t, 7) * 0.05);
      legs.forEach((leg, n) => (leg.rotation.x = wave(step, 1, n % 2 ? 0 : Math.PI) * 0.8 * runs));
      eyes.shut(0.35, 0.5);
      // And a small one behind it, as fast as it can.
      const small = t - STOP;
      const { y, press } = hops(Math.max(0, small), 0.24, 0.35);
      calf.visible = small > 0;
      calf.position.set(mix(up ? 0.9 : -0.6, up ? 1.1 : 1.5, clamp(small / 1.1)), FLOOR + y, mix(-1, up ? 3.4 : 3.5, clamp(small / 1.1)));
      calf.scale.set(0.42 * (1 + press * 0.2), 0.42 * (1 - press * 0.2), 0.42);
      calf.rotation.y = 0.3;
      board.position.z = -0.8 - 0.5 * hit(t, 0.02, 4);
      board.rotation.x = -0.25 * hit(t, 0.02, 3) * Math.cos(t * 14);
      d.set.smoke.uniforms.from.value.set(one.position.x, FLOOR, z - 1.4);
      d.set.smoke.at((t * 1.6) % 1.4);
      return { shake: 0.9 * k * (1 - smooth(t, STOP, STOP + 0.4)) + 0.2 * runs };
    },
    end() {
      board.rotation.x = 0;
    },
  };
}

/* All red: three chili peppers on fire. All green: the light is green. ----------------------------------------------------- */
function chilis({ toys, all, d, up }) {
  const three = [0, 1, 2].map((n) => {
    const one = chiliOf(toys);
    if (up) one.position.set((n - 1) * 0.98, FLOOR, 2.3 - Math.abs(n - 1) * 0.9);
    else one.position.set((n - 1) * 2.05, FLOOR, 2.3 - Math.abs(n - 1) * 0.3);
    all.add(one);
    return one;
  });
  d.set.fire.set(
    beside(d, [
      [-3.6, 0.6, 0.12],
      [-1.2, 0.2, 0.2],
      [1.2, 0.2, 0.28],
      [3.6, 0.6, 0.36],
      [-2.4, 0, 1.2],
      [2.4, 0, 1.3],
      [0, -0.4, 1.4],
    ]),
  );
  return {
    sounds: [
      [0, "fire"],
      [0.3, "sting"],
    ],
    light: { cool: 0, wall: 0.8 },
    colors: ["#ff4a18", "#7a0a05"],
    at(t) {
      three.forEach((one, n) => {
        const { y, press } = hops(t + n * 0.12, 0.42, up ? 0.6 : 0.35);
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
function greens({ toys, all, up }) {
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
  light.position.set(up ? -0.5 : -1.9, up ? 1 : 0.55, 2.2);
  light.scale.setScalar(up ? 0.96 : 0.86);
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
      // It runs around the light, again and again.
      const a = (up ? 0.75 : 1.1) + (go > 0 ? go * go * 3.2 : 0);
      const far = up ? 1.15 : 2.3;
      run.scale.setScalar(up ? 1.05 : 1.3);
      run.position.set(Math.sin(a) * far + (up ? -0.05 : -1.3), FLOOR + (go > 0 ? y : 0), 2.1 + Math.cos(a) * (up ? 1.1 : 1.3));
      run.rotation.set(0, go > 0 ? a + Math.PI / 2 : 0.1, go > 0 ? -0.2 : wave(t, 24) * 0.04);
      run.both(go > 0 ? 0.5 + wave(t, 22) * 0.5 : 0.1, go > 0 ? wave(t, 22) : 0);
      run.eyes.look(go > 0 ? 0.3 : -0.9, go > 0 ? 0 : 0.5);
      run.mouth(go > 0 ? 1 : 0);
      return {};
    },
  };
}

/* A sandwich: Pfeil between bread and salad. ------------------------------------------------------------------------------ */
function burger({ toys, all, own, up, times = 1 }) {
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
  all2.scale.setScalar(up ? 0.84 - floors * 0.05 : 1 - floors * 0.12);
  all2.add(...layers.map(([mesh]) => mesh), hero, top);
  all2.position.set(0, FLOOR, 2.2);
  all.add(all2);
  return {
    // One after the other lands, and counts from then on.
    seen: [[all2], ...layers.map(([mesh], n) => [mesh, 0.05 + n * (0.45 / layers.length)]), [hero, 0.42], [top, 0.68]],
    sounds: [
      [0.1, "thud"],
      [0.3, "thud"],
      [0.72, "boing"],
    ],
    camera: { from: [-0.8, 0.5, 11.4], to: [0, 0.1, 0], fov: 28 },
    at(t) {
      layers.forEach(([mesh, y], n) => {
        const k = into(t, -0.2 + n * (0.45 / layers.length), 0.05 + n * (0.45 / layers.length), 2);
        mesh.position.y = mix(10, y, k);
        mesh.scale.y = Math.abs(mesh.scale.y);
      });
      const drop = into(t, 0.18, 0.42, 2);
      const lid = into(t, 0.45, 0.68, 2);
      const squash = hit(t, 0.68, 4) * Math.cos((t - 0.68) * 15);
      hero.position.set(0, mix(10, 1.05 + lift, drop), 1.25);
      hero.body.rotation.x = -0.1;
      hero.press(t > 0.68 ? 0.35 + squash * 0.4 : 0);
      hero.both(t > 0.68 ? 0.62 + wave(t, 13) * 0.25 : 0.9, 0);
      hero.mouth(t < 1.3 ? 1 : 0);
      hero.eyes.look(wave(t, 5) * 0.7, t > 0.6 ? 0.5 : 0);
      top.position.y = mix(10, 2.3 + lift, lid) - squash * 0.2;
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
function slide({ toys, all, own, up }) {
  const yellow = toys.paint("#ffc933", { rough: 0.18 });
  const blue = toys.paint("#3b82ff", { rough: 0.3 });
  if (up) return helter({ toys, all, own, yellow, blue });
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
    // It flies out of the picture.
    seen: [[hero, 0, 1.7]],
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
        hero.press(0);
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
// On an upright screen it winds down around a tower.
function helter({ toys, all, own, yellow, blue }) {
  const TURNS = 1.75;
  const path = (u, wide = 0.98) => {
    const a = (u * TURNS + 0.27) * TAU;
    return [Math.sin(a) * wide, FLOOR + mix(3.5, 0.3, smooth(u)), 1.7 + Math.cos(a) * wide];
  };
  const parts = 44;
  for (let n = 0; n < parts; n += 1) {
    const [a, b] = [path(n / parts), path((n + 1) / parts)];
    const [dx, dy, dz] = [0, 1, 2].map((k) => b[k] - a[k]);
    const far = Math.hypot(dx, dz);
    const piece = new Group();
    piece.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    piece.rotation.set(0, -Math.atan2(dz, dx), Math.atan2(dy, far), "YZX");
    piece.add(
      toys.box(far * 1.5, 0.09, 0.8, yellow, [0, 0, 0]),
      toys.box(far * 1.75, 0.3, 0.08, yellow, [0, 0.12, 0.42]),
      toys.box(far * 0.8, 0.3, 0.08, yellow, [0, 0.12, -0.42]),
    );
    all.add(piece);
  }
  const top = path(0);
  all.add(
    toys.rod(0.3, 4.1, blue, [0, FLOOR + 2.05, 1.7]),
    toys.ball(0.42, toys.paint("#ff3b3b", { rough: 0.2 }), [0, FLOOR + 4.2, 1.7]),
    toys.rod(0.07, 3.5, blue, [top[0], FLOOR + 1.75, top[2]]),
  );
  const hero = pfeil(toys, own);
  hero.scale.setScalar(0.92);
  all.add(hero);
  const front = path(1)[2];
  return {
    sounds: [
      [0, "down"],
      [1.25, "boing"],
    ],
    at(t) {
      const u = clamp(Math.pow(t / 1.15, 1.35) * 0.98 + 0.02);
      const [x, y, z] = path(u);
      if (t < 1.15) {
        const [x2, y2, z2] = path(Math.min(1.02, u + 0.02));
        hero.press(0);
        hero.position.set(x, y + 0.08, z);
        hero.rotation.set(0, Math.atan2(x2 - x, z2 - z), 0);
        hero.body.rotation.x = -0.35 - Math.atan2(y2 - y, Math.hypot(x2 - x, z2 - z)) * 0.3;
      } else {
        const p = thrown(t - 1.15, {
          from: [x, y + 0.2, z],
          speed: [-x / 1.25, 5.4, (3.4 - front) / 1.25],
          floor: FLOOR,
          fall: 11,
          bounce: 0.35,
          times: 3,
        });
        hero.position.set(p.x, p.y, p.z);
        hero.rotation.set(p.bounced ? 0 : (t - 1.15) * 6.4, 0, 0);
        hero.body.rotation.x = 0;
        hero.press(p.press);
      }
      hero.both(0.95 + wave(t, 14) * 0.12, 0);
      hero.mouth(1);
      return { shake: 0.4 * hit(t, 2.1, 8) };
    },
  };
}
function stairs({ toys, all, color, own, up }) {
  // On an upright screen the steps are narrow and high.
  const [wide, high, left] = up ? [0.96, 1.02, 0] : [1.7, 0.8, -0.3];
  const [gap, size] = [wide + 0.02, up ? 0.8 : 1];
  for (let n = 0; n < 3; n += 1) {
    const paint = toys.paint(["#3b6bff", "#a14bff", "#ffb02e"][n], { rough: 0.25 });
    const sign = toys.sign(String(n + 1), 0.62, toys.paint("#ffffff"));
    sign.position.set((n - 1) * gap + left, FLOOR + high * (n + 1) - 0.42, 2.68);
    all.add(toys.brick(wide, high * (n + 1), 1.5, 0.1, paint, [(n - 1) * gap + left, FLOOR + (high / 2) * (n + 1), 1.9]), sign);
  }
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
  flag.position.set(up ? gap + 0.1 : 2.05, FLOOR + high * 3, up ? 1.35 : 1.7);
  const hero = pfeil(toys, own);
  hero.scale.setScalar(size);
  all.add(flag, hero);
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
      // The first step begins on the floor before it.
      const x = up && !n ? -gap : mix((from - 1) * gap + left, (n - 1) * gap + left, k);
      const y = mix(high * (from + 1), high * (n + 1), smooth(k)) + Math.sin(k * Math.PI) * 0.75;
      const top = t > 1.05;
      const jump = top ? hops(t - 1.05, 0.4, 0.4) : { y: 0, press: 0 };
      hero.position.set(top ? gap + left : x, FLOOR + (top ? high * 3 + jump.y : y), up && !n ? mix(3.4, 2.1, k) : 2.1);
      hero.press(top ? jump.press : k > 0.95 ? 0.3 : 0);
      hero.both(top ? 1 : 0.4, 0);
      hero.mouth(top ? 1 : 0);
      flag.rotation.z = wave(t, 7) * 0.05;
      flag.scale.setScalar(size);
      flag.scale.y = size * out(t, 0.95, 1.25);
      return {};
    },
  };
}

/* A repdigit: two glasses clink. Exactly 100: a coin. ------------------------------------------------------------------------- */
function glasses({ toys, all, value, d, up }) {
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
  const size = up ? 0.88 : 1.12;
  const { min: a, max: b } = new Box3().setFromObject(sign);
  const large = up ? Math.min(1.7, 2.75 / (b.x - a.x)) : 1.35;
  return {
    seen: two.map((one) => [one, 0.27]),
    sounds: [
      [0.26, "clink"],
      [1.1, "clink"],
    ],
    at(t) {
      const beat = (at) => hit(t, at, 5);
      two.forEach((one, n) => {
        const side = n ? 1 : -1;
        const apart = mix(3.4, 0.875 * size, into(t, 0, 0.26, 2)) + (up ? 0.06 : 0.5) * (t > 0.26 ? Math.sin(Math.min(1, (t - 0.26) / 0.84) * Math.PI) : 0);
        one.position.set(side * apart, FLOOR + 0.5 + Math.abs(wave(t, 4)) * 0.12, 2.3);
        one.rotation.z = side * (-0.16 + 0.3 * (beat(0.26) + beat(1.1)) * Math.cos(t * 20));
        one.scale.setScalar(size);
        one.eyes.look(-side * 0.8, 0.15);
        one.eyes.shut(beat(0.26) > 0.3 || beat(1.1) > 0.3 ? 0.95 : 0);
      });
      sign.position.set(0, mix(-1, up ? 2 : 1.75, out(t, 0.24, 0.55, 2)), 1.8);
      sign.scale.setScalar(large * out(t, 0.24, 0.5));
      sign.rotation.y = wave(t, 2) * 0.35;
      const at = t < 1.1 ? 0.26 : 1.1;
      d.set.sparks.burst(0, FLOOR + 2.4, 2.6, { fast: 4.5, wide: 1.5, fall: 7, life: 0.8, way: [0, 1, 0.3], heat: "#ffd98a", size: 0.8 }).at(t - at);
      return { shake: 0.4 * (beat(0.26) + beat(1.1)) };
    },
  };
}
function coin({ toys, all, value, d, up }) {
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
  const size = up ? 0.84 : 1;
  return {
    sounds: [
      [0, "coin"],
      [0.95, "coin2"],
    ],
    at(t) {
      const { y, press } = hops(Math.min(t, 2.35) + 0.47, 0.94, (up ? 3 : 2.2) * (t < 0.47 ? 1 : 0.7));
      one.position.set(0, FLOOR + 1.6 * size + (t < 2.35 ? y : 0), 2.2);
      one.rotation.set(0, t < 1.4 ? t * 9 : 1.4 * 9 + (Math.ceil((1.4 * 9) / TAU) * TAU - 1.4 * 9) * out(t, 1.4, 1.9), 0);
      one.scale.set(size * (1 + press * 0.1), size * (1 - press * 0.14), size);
      eyes.shut(t > 2.4 && t < 2.55 ? 0.95 : 0);
      d.set.sparks.burst(0, FLOOR + 0.05, 2.3, { fast: 5, wide: 1.7, fall: 7, life: 0.7, way: [0, 0.7, 0.2], heat: "#ffd98a" }).at((t - 0.47) % 0.94);
      return { shake: press * 0.5 };
    },
  };
}

/* The answer to a strong visit: a boxing glove on a spring. ------------------------------------------------------------------- */
function glove({ toys, all, value, board, up }) {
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
  all.add(one);
  if (up) {
    // From below, out of the floor: there it has the room.
    one.position.set(0, FLOOR - 0.5, 1.7);
    one.rotation.z = Math.PI / 2;
    one.scale.setScalar(0.92);
    sign.position.set(0, 0.05, 0.94);
    sign.rotation.z = -Math.PI / 2;
    board.position.y = 1.6;
  } else {
    one.position.set(-6.2, 0.2, 2);
    board.position.x = 2.2;
  }
  const home = board.position.y;
  return {
    sounds: [
      [0.1, "boing"],
      [0.24, "boom"],
      [0.3, "bell"],
    ],
    at(t) {
      const go = t < 0.24 ? into(t, 0, 0.24, 2) : 1 - (up ? 0.16 : 0.34) * smooth(t, 0.3, 1.2) + 0.2 * hit(t, 0.24, 3) * Math.sin((t - 0.24) * 22);
      const x = up ? mix(-1.4, 3.3, go) : mix(1.6, 6.9, go);
      fist.position.set(x, wave(t, 4) * 0.05, 0);
      fist.rotation.z = wave(t, 9) * 0.05;
      coils.forEach((coil, n) => coil.position.set(((n + 0.5) / 9) * (x - 1.35), wave(n + t * 5, 1) * 0.06, 0));
      board.position.z = -0.8 - 1.1 * hit(t, 0.24, 3);
      // It gives way to the side that it was hit from.
      const swing = 0.55 * hit(t, 0.24, 2.6) * Math.cos((t - 0.24) * 9);
      board.rotation.set(up ? -swing * 0.8 : 0, up ? 0 : swing, 0);
      if (up) board.position.y = home + 0.5 * hit(t, 0.24, 3);
      return { shake: 1.5 * hit(t, 0.24, 6), shock: 0.24 };
    },
    end() {
      board.rotation.set(0, 0, 0);
    },
  };
}

/* A landing on a favourite double: a parachute. Flying high: a balloon. ------------------------------------------------------- */
function parachute({ toys, all, value, own, up }) {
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
  if (up) {
    for (const part of [one, pad]) part.scale.setScalar(0.82);
    sign.position.set(0.98, FLOOR, 0.4);
  }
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
      one.position.set(wave(t, 4) * 0.5 * (1 - k), mix(up ? 1.7 : 0.8, FLOOR + 0.55, k), 2.2);
      one.rotation.z = wave(t, 4, 1) * 0.16 * (1 - k * 0.8);
      const fall = smooth(t, LAND, LAND + 0.9);
      one.children.forEach((part) => {
        if (part !== hero) {
          part.visible = fall < 1;
          part.scale.y = part.geometry === toys.shapes.get("dome") ? 1 - fall * 0.8 : part.scale.y;
          part.position.x = part.geometry === toys.shapes.get("dome") ? fall * (up ? 0.2 : 1.8) : part.position.x;
          if (up && part.geometry === toys.shapes.get("dome")) part.position.z = -1.6 * fall;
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
function aloft({ toys, all, value, own, up }) {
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
    seen: [[one, 0.5], ...clouds.map((one1) => [one1])],
    sounds: [
      [0, "up"],
      [0.5, "tada"],
    ],
    camera: { from: [0, -0.4, 12.4], to: [0, 0.6, 0], fov: 30 },
    at(t) {
      one.position.set(wave(t, 1.6) * 0.35, mix(-3.4, -1.15, out(t, 0, 0.8, 2)) + t * (up ? 0.34 : 0.16), 2);
      one.scale.setScalar(up ? 0.95 : 0.86);
      one.rotation.z = wave(t, 1.8, 1) * 0.07;
      hero.both(0.9 + wave(t, 11) * 0.2, 0);
      hero.mouth(1);
      hero.eyes.look(0, -0.3);
      clouds.forEach((cloud1, n) =>
        cloud1.position.set(
          (up ? [-1.5, 1.45, -1.2] : [-3.6, 3.5, -3])[n] + wave(t, 1, n) * 0.2,
          (up ? [3.2, 1.6, 0.2] : [1.9, 0.6, -0.5])[n] - t * 0.8,
          [1, 1.6, 3][n],
        ),
      );
      return {};
    },
  };
}

/* Chin up: a small dog brings the dart back. ----------------------------------------------------------------------------------- */
function dog({ toys, all, own, up, times = 1 }) {
  const { one, head, eyes, ears, hero, tail, legs } = dogOf(toys, own);
  // Its friends have heard of it.
  const pack = Array.from({ length: Math.min(4, (times - 1) * 2) }, (_, n) => {
    const friend = dogOf(toys, own);
    friend.hero.visible = false;
    friend.one.scale.setScalar(0.62);
    friend.side = n % 2 ? 1 : -1;
    friend.far = 2.3 + (n >> 1) * 1.35;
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
    seen: [[one, 0.36], ...pack.map((friend, n) => [friend.one, 0.8 + n * 0.12])],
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
      if (up) {
        // Out of the depth, in a bend.
        const [[ax, az], [bx, bz]] = [near(k, -0.7, -7, 1.6), near(k + 0.02, -0.7, -7, 1.6)];
        one.position.set(ax, one.position.y, az);
        one.rotation.y = mix(Math.atan2(bx - ax, bz - az), 0.12, smooth(t, 0.5, 0.75));
      }
      legs.forEach((leg, n) => (leg.rotation.x = run ? wave(t, 20, n % 2 ? 0 : Math.PI) * 0.7 : 0));
      tail.rotation.set(-0.5, 0, wave(t, 26) * 0.7);
      head.rotation.set(0, 0, t > 1 ? 0.24 * smooth(t, 1, 1.2) : 0);
      ears.forEach((ear, n) => (ear.rotation.x = run ? -0.6 : wave(t, 5, n) * 0.08));
      pack.forEach((friend, n) => {
        const go = out(t, 0.3 + n * 0.12, 1 + n * 0.12);
        const { y } = hops(t + n * 0.1, 0.34, 0.35);
        friend.one.visible = go > 0;
        friend.one.position.set(friend.side * mix(9.5, friend.far, go), FLOOR + y, 2.2 + (n % 2) * 0.4);
        friend.one.rotation.y = -friend.side * mix(1.3, 0.25, go);
        if (up) {
          // Two behind it, two before it.
          friend.one.position.set(friend.side * (n < 2 ? 1.05 : mix(4, 0.68, go)), FLOOR + y, n < 2 ? mix(-6, 0.1, go) : 4);
          friend.one.rotation.y = -friend.side * (n < 2 ? 0.1 : mix(1.5, 0.3, go));
          friend.one.scale.setScalar(n < 2 ? 0.75 : 0.5);
        }
        friend.tail.rotation.set(-0.5, 0, wave(t, 24, n) * 0.7);
      });
      eyes.look(0, 0.25);
      hero.both(0.9 + wave(t, 13) * 0.3, 0);
      hero.mouth(1);
      hearts.forEach((h, n) => {
        const own = t - 0.95 - n * 0.28;
        h.visible = own > 0 && own < 1.4;
        if (up) h.position.set(0.45 + wave(own, 4, n) * 0.25 + n * 0.3, FLOOR + 2.9 + own * 1.2, 2.4);
        // A wide picture has its room beside the dog.
        else h.position.set(1.5 + wave(own, 4, n) * 0.25 + n * 0.3, FLOOR + 1.9 + own * 0.75, 2.4);
        h.scale.setScalar(0.42 * out(own, 0, 0.2) * (1 - smooth(own, 1, 1.4)));
      });
      return {};
    },
  };
}

/* Three darts into the wall: the board ducks and looks around. -------------------------------------------------------------------- */
function duck({ toys, board, on, all, up }) {
  const eyes = toys.eyes(0.26, 0.64, { lid: toys.paint("#15161b", { rough: 0.6 }) });
  eyes.position.set(0, 0.4, 0.12);
  on(board, eyes);
  const strip = toys.paint("#e9b98a", { rough: 0.6 });
  const pad = toys.paint("#f6dcc0", { rough: 0.7 });
  // Beside the board, and on an upright screen where there is wall above it and below.
  const places = up
    ? [
        [-1, 3.1, 0.5],
        [1.05, 3, -0.4],
        [1.05, -0.75, 0.6],
      ]
    : [
        [-3.1, 1.7, 0.5],
        [2.9, 1.2, -0.4],
        [2.4, -0.7, 0.9],
      ];
  const plasters = places.map(([x, y, turn], n) => {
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
  const [size, home] = [up ? 0.8 : 1.05, board.position.y];
  return {
    // The board is on its way down from the first dart on.
    seen: [
      [board, 0, 0.1],
      [board, 1.6],
    ],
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
      board.position.y = home - down * (home + (up ? 1.45 : 2.1));
      board.rotation.z = wave(t, 30) * 0.04 * hit(t, 0.1, 2);
      plasters.forEach((one) => one.scale.setScalar(Math.max(0.001, land(t, one.at, one.at + 0.2, 0.2)) * size));
      const looks = t < 1.5 ? 0.2 : Math.sign(wave(t - 1.5, 6)) * 0.95;
      eyes.look(looks, t < 1.2 ? 0.7 : 0.1);
      eyes.shut(t > 0.12 && t < 1.2 ? 0.7 : 0);
      signs.forEach((one, n) => {
        const own = t - 0.75 - n * 0.14;
        one.visible = own > 0;
        one.position.set((n - 1) * (up ? 0.9 : 1.1), 0.4 + n * (up ? 0.5 : 0.14) + own * 0.35, 1.4);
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
function snail({ toys, all, d, up, times = 1 }) {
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
  // On an upright screen the race comes straight at us.
  if (up) tape.rotation.y = Math.PI / 2;
  return {
    seen: [[cup, 1.1]],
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
        small.position.set(x - 2.2 - n + (n === 1 ? out(t, 0.6, 2, 2) * 4.8 : 0), FLOOR + (n === 1 && t > 0.6 && t < 1.9 ? 0.2 : 0), 2.7);
        small.rotation.y = -0.35;
      });
      const through = t - 0.85;
      banner.visible = through < 0.5;
      banner.position.x = Math.max(0, through) * 3;
      banner.rotation.y = Math.max(0, through) * 2;
      cup.position.set(-1.6, mix(7, FLOOR, land(t, 0.8, 1.2, 0.05)), 3);
      cup.scale.setScalar(0.9);
      if (up) {
        const z = -0.3 + t * 0.95 + wave(t, 5) * 0.05;
        one.position.set(0.1, FLOOR, z);
        one.rotation.y = -1.15;
        tape.position.set(0, FLOOR, 1.55);
        cup.position.set(-0.95, cup.position.y, 3.1);
        cup.scale.setScalar(0.72);
        family.forEach((small, n) => {
          const rocket = n === 1 ? out(t, 0.6, 1.8, 2) * 4.2 : 0;
          small.position.set(n % 2 ? 0.98 : -0.75, FLOOR + (rocket && t < 1.8 ? 0.2 : 0), z - 1.1 - (n >> 1) * 0.9 + rocket);
          small.rotation.y = -1.3;
        });
      }
      if (t > 0.85) d.set.paper.at((t - 0.85) * 1.1);
      return { shake: 0.4 * hit(t, 1.1, 8) };
    },
  };
}

/* The parcel for the 20 went to the neighbour. -------------------------------------------------------------------------------------- */
function parcel({ toys, all, up }) {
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
  if (up) return upstairs({ toys, all, left, right, box, five, twenty });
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

// On an upright screen the neighbour lives upstairs.
function upstairs({ toys, all, left, right, box, five, twenty }) {
  const wall = toys.paint("#e9dcc6", { rough: 0.6 });
  const UPPER = FLOOR + 2.5;
  all.add(
    toys.box(3.1, 0.16, 1.7, wall, [0, UPPER - 0.08, 1.3]),
    toys.box(0.14, 2.4, 0.14, wall, [-1.45, FLOOR + 1.2, 2]),
    toys.box(0.14, 2.4, 0.14, wall, [1.45, FLOOR + 1.2, 2]),
  );
  left.position.set(0.5, FLOOR, 0.9);
  right.position.set(-0.5, UPPER, 0.9);
  for (const one of [left, right]) one.scale.setScalar(0.74);
  box.scale.setScalar(0.7);
  return {
    sounds: [
      [0, "ring"],
      [0.5, "squeak"],
      [1.2, "ohh"],
    ],
    at(t) {
      right.leaf.rotation.y = -1.9 * out(t, 0.1, 0.4);
      left.leaf.rotation.y = -1.25 * out(t, 0.75, 1.1);
      const p = thrown(t, { from: [0.85, UPPER + 2, 1.7], speed: [0.05, 1, 0], floor: UPPER, fall: 12, bounce: 0.25, times: 2 });
      box.position.set(p.x, p.y, p.z);
      box.rotation.y = 0.2;
      five.position.set(mix(-0.5, 0.05, out(t, 0.2, 0.5)), UPPER + (t > 0.5 ? hops(t, 0.42, 0.4).y : 0), 1.6);
      five.scale.setScalar(0.85 * out(t, 0.2, 0.5));
      five.both(t > 0.5 ? 1 : 0.3, 0);
      five.mouth(t > 0.5 ? 1 : 0);
      five.eyes.look(0.5, -0.4);
      const steps = out(t, 0.9, 1.25);
      twenty.position.set(mix(0.4, -0.45, steps), FLOOR, mix(1.1, 2.2, steps));
      twenty.scale.setScalar(0.95);
      // It looks up, and shrugs.
      const shrug = smooth(t, 1.45, 1.6) - smooth(t, 2.1, 2.3);
      twenty.both(0.42 * shrug, 0.3 * shrug);
      twenty.eyes.look(t > 1.45 ? 0 : 0.3, t > 1.45 ? 0.2 : 0.95);
      twenty.body.rotation.x = -0.25 * (smooth(t, 1.1, 1.25) - smooth(t, 1.4, 1.5));
      twenty.mouth(t > 1 && t < 1.5 ? 1 : 0);
      return { shake: 0.3 * hit(t, 0.62, 8) };
    },
  };
}

/* After a hundred comes a small one: the air is out. ---------------------------------------------------------------------------------- */
function deflate({ toys, all, up }) {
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
      const wide = (up ? 0.85 : 2.9) * Math.sin(fly * Math.PI) ** 0.6;
      const left = 1 - fly;
      const [x, y] = [Math.sin(a) * wide, (up ? 1.1 : 0.5) + Math.sin(a * 1.6 + 1) * (up ? 1.7 : 1.3) * left + fly * (up ? -1.2 : -0.6)];
      const down = t > 1.85;
      const drop = into(t, 1.85, 2.02, 2);
      one.position.set(down ? 0.2 : x, down ? mix(-0.1, FLOOR + 0.12, drop) : y, 2.4 + Math.cos(a) * 0.6 * left);
      one.rotation.set(0, 0, t < 0.1 || down ? (down ? 0.3 : 0) : -a + Math.PI / 2);
      const size = (up ? 1.2 : 1.45) * (0.24 + 0.76 * left);
      one.scale.set(size * (down ? 1.5 : 1), size * (down ? 0.5 : 1 + 0.12 * Math.sin(t * 50)), size);
      eyes.look(down ? 0 : Math.sin(a), 0);
      eyes.shut(down ? 0.55 : 0);
      mouth.scale.set(0.12, down ? 0.03 : 0.15, 0.05);
      return {};
    },
  };
}

/* Bust, and bust, and bust: the bath runs over. ----------------------------------------------------------------------------------------- */
function bath({ toys, all, up, times = 1 }) {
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
  // On an upright screen the bath stands on a tower of tiles, and the ducks before it.
  const [size, lift, wide] = up ? [0.7, 1.15, 0.7] : [1, 0, 1];
  const duckling = up ? 0.36 : 0.5;
  tub.scale.setScalar(size);
  tub.position.y = FLOOR + lift;
  if (up) {
    const tiles = ["#3fb3ff", "#f3f5fa"].map((color) => toys.paint(color, { rough: 0.2 }));
    for (let n = 0; n < 8; n += 1)
      all.add(toys.brick(0.54, 0.54, 1.5, 0.05, tiles[(n + (n >> 2)) % 2], [((n % 4) - 1.5) * 0.56, FLOOR + 0.28 + (n >> 2) * 0.56, 1.6]));
    bird.scale.setScalar(1.35);
    flock.forEach((small, n) => (small.place = [((n % 4) - 1.5) * 0.62 + (n > 3 ? 0.3 : 0), n > 3 ? 4.1 : 3.3]));
  }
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
        small.scale.set(duckling * (1 + press * 0.2), duckling * (1 - press * 0.3), duckling);
      });
      face.look(0.1, 0.9);
      face.shut(0.25);
      jet.scale.x = 0.09 * (1 + wave(t, 40) * 0.15);
      drops.forEach((drop, n) => {
        const side = n % 2 ? 1 : -1;
        const own = (t * 1.1 + n * 0.137) % 1;
        const p = thrown(own * 1.1, {
          from: [side * 2 * wide, FLOOR + lift + 1.7 * size, 2 + ((n * 7) % 5) * 0.2 - 0.4],
          speed: [side * (up ? 0.05 + (n % 4) * 0.06 : 0.6 + (n % 4) * 0.35), 1.6 + (n % 3) * 0.7, 0.8],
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
function wrongRoom({ toys, all, value, own, up }) {
  const room = door(toys, "#7a4a24", String(value ?? 169));
  // On an upright screen he stands before the door, a little to its side.
  const [side, size] = up ? [-0.85, 1.05] : [-1.6, 1.25];
  room.position.set(up ? 0.42 : 0.7, FLOOR, up ? 0.9 : 1.2);
  if (up) room.scale.setScalar(1.12);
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
      hero.scale.setScalar(size);
      hero.position.set(side, FLOOR, up ? 2 : 2.3);
      hero.rotation.y = mix(0.95, 0.05, give);
      hero.arm(1, mix(0.5, 0.45, give), mix(1.3, 0.2, give));
      hero.arm(0, 0.45 * give, 0.2 * give);
      hero.eyes.look(give > 0.5 ? 0 : 0.7, 0.1);
      hero.mouth(give > 0.5 ? 1 : 0);
      const falls = into(t, 1.35, 1.6);
      key.position.set(side + mix(0.45, up ? 0.1 : -0.9, give), FLOOR + mix(up ? 1.15 : 1.35, 0.35, falls), up ? mix(2.2, 3.1, give) : 2.6);
      if (up) key.scale.setScalar(0.72);
      key.rotation.set(tries ? wave(t, 34) * 0.7 : 0, 0.12, give * -0.5);
      room.rotation.z = tries ? wave(t, 34) * 0.012 : 0;
      eyes.look(-0.8, -0.1);
      eyes.shut(t < 0.4 ? 0.9 : tries ? 0.4 : 0.15);
      return { shake: tries ? 0.12 : 0 };
    },
  };
}

/* All darts into numbers that are closed: the shutter comes down. ------------------------------------------------------------------------- */
function shutter({ toys, all, up }) {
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
  if (up) {
    // A narrow house.
    shop.scale.set(0.63, 0.95, 0.63);
    eyes.scale.y = 0.63 / 0.95;
  }
  const letters = ["Z", "Z", "Z"].map((text) => {
    const one = toys.sign(text, 0.6, toys.paint("#ffffff"), { deep: 0.12, edge: 0.02 });
    all.add(one);
    return one;
  });
  all.add(shop);
  const BANG = 0.42;
  return {
    // Its blind comes down from above.
    seen: [[shop, 0.3]],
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
        // They climb out of the house, on an upright screen one far above the other.
        if (up) one.position.set(own * 0.62 - 0.25, FLOOR + 2 + own * 1.5, 2);
        else one.position.set(1.2 + own * 0.6 + n * 0.1, FLOOR + 2.6 + own * 0.6, 2);
        one.scale.setScalar(up ? 0.26 + own * 0.3 : 0.35 + own * 0.35);
        one.rotation.z = wave(own, 3) * 0.2 - 0.1;
      });
      return { shake: 1.3 * hit(t, BANG, 7), shock: BANG };
    },
  };
}

/* The first one of the match: curtain up. ---------------------------------------------------------------------------------------------------- */
function curtain({ toys, all, d, own, up }) {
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
  hero.scale.setScalar(up ? 1.45 : 1.55);
  all.add(hero);
  // The cloth hangs from the roof and goes to both sides, on an upright screen in narrow folds.
  const folds = up ? 0.09 : 0.32;
  return {
    seen: sides.map((cloth) => [cloth]),
    sounds: [
      [0, "drum"],
      [0.62, "tada"],
    ],
    camera: { from: [0, -0.4, 12], to: [0, 0.15, 0], fov: 28 },
    high: { from: [0, 0, 12.6], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      const open = smooth(t, up ? 0 : 0.12, 0.75);
      sides.forEach((cloth, n) => {
        const side = n ? 1 : -1;
        cloth.position.x = side * open * (up ? 1.05 : 3.3);
        cloth.children.forEach((rod, k) => {
          rod.position.x = side * (0.3 + k * mix(0.62, folds, open)) + wave(t, 6, k) * 0.03;
          rod.rotation.z = side * open * 0.05 * k * 0.2;
        });
      });
      // A bow, and the hat off.
      const bow = smooth(t, 1.0, 1.25) - smooth(t, 1.7, 1.95);
      hero.position.set(0, FLOOR + hops(Math.max(0, 0.5 - t), 0.5, 0.2).y, 1.9);
      hero.body.rotation.x = bow * 0.7;
      hat.position.set(bow * (up ? 0.36 : 0.65), 1.42 + bow * 0.2, bow * 0.3);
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
function whisker({ toys, board, all, own, up }) {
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
  if (up) {
    // He stands below the board, and measures upwards.
    hero.position.set(0.55, FLOOR, 2.6);
    tape.position.set(-0.95, FLOOR + 0.42, 2.4);
    tape.rotation.z = Math.PI / 2;
    glass.scale.setScalar(0.86);
  } else board.position.x = -0.4;
  return {
    seen: [[glass, 0.3]],
    sounds: [
      [0.05, "whoosh"],
      [0.55, "squeak"],
      [1.1, "ohh"],
    ],
    at(t) {
      const k = out(t, 0, 0.4);
      glass.position.set(mix(4, up ? -0.15 : -0.3, k) + wave(t, 2.4) * (up ? 0.2 : 0.45), mix(-1, up ? 1.75 : 0.95, k) + wave(t, 3.1) * 0.25, 1.9);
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
function cuckoo({ toys, all, own, up }) {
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
  clock.position.set(0, up ? 1.15 : 0.05, 1.6);
  clock.scale.setScalar(0.84);
  if (up) {
    // A long pendulum.
    pendulum.scale.y = 1.5;
    pendulum.children[1].scale.y /= 1.5;
  }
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
function echo({ toys, all, value, own, up }) {
  const rock = toys.paint("#3f4c78", { rough: 0.6, light: 0.5 });
  const snow = toys.paint("#f4f8ff", { rough: 0.5 });
  const mountains = [];
  const rise = (...list) => {
    mountains.push(...list);
    all.add(...list);
  };
  const peaks = up
    ? [
        [-1.4, 1.9, 0.4],
        [0.3, 2.9, -0.4],
        [1.7, 2.2, 0.3],
      ]
    : [
        [-2.6, 2.6, 0.6],
        [0.4, 3.6, -0.6],
        [3.2, 2.9, 0.2],
      ];
  peaks.forEach(([x, h, z], n) => {
    rise(
      toys.turned(
        `peak${n}${up}`,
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
        `snow${n}${up}`,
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
  hero.position.set(up ? -0.8 : -3.1, FLOOR + (up ? 0.85 : 1.35), 2.3);
  hero.scale.setScalar(up ? 0.95 : 1.1);
  all.add(hero);
  rise(toys.ball(1.2, rock, [up ? -0.9 : -3.1, FLOOR + (up ? -0.2 : 0.25), 2.1], [1.2, 0.95, 1]));
  const echoes = [0, 1, 2].map((n) => {
    const one = toys.sign(String(value ?? 45), 1, toys.paint(["#ffb52e", "#ff8a5c", "#c76bff"][n], { rough: 0.25 }), { deep: 0.2, edge: 0.03 });
    all.add(one);
    return one;
  });
  return {
    // The mountains go on beside the picture.
    seen: mountains.map((one) => [one]),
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
        // It goes from one mountain to the next, and on an upright screen up and up.
        if (up) one.position.set(mix(-0.4, [0.5, -0.35, 0.4][n], k), mix(-0.2, 0.15 + n * 1.35 - n * n * 0.12, k), mix(2.6, 1.6 - n * 0.6, k));
        else one.position.set(mix(-2.2, -0.4 + n * 2.1, k), mix(0.3, 1.2 + n * 0.55, k), mix(2.4, 1.2 - n, k));
        one.scale.setScalar(((up ? 1.3 : 1.5) - n * (up ? 0.3 : 0.42)) * (0.3 + 0.7 * k));
        one.rotation.set(0, -0.2, wave(t, 3, n) * 0.06);
      });
      return {};
    },
  };
}

/* The phoenix, a rocket on a turtle, a gift: what comes back, what catches up, and what this skin doesn't know yet. ---------------------------- */
function turbo({ toys, all, d, own, up }) {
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
    camera: { from: [0.6, -0.4, 12.4], to: [0, 0.2, 0], fov: 28 },
    at(t) {
      // The rocket takes it around the board.
      const go = Math.max(0, t - 0.7);
      const u = 1.12 * out(go, 0, 1.9, 1.6);
      const at = loop(u, ...(up ? [1.15, 1.75, FLOOR + 1.95] : [2.9, 1.5, FLOOR + 1.6]));
      const [cos, sin] = [Math.cos(at.turn), Math.sin(at.turn)];
      const size = up ? 0.72 : 0.85;
      const slow = up ? -0.55 : -2.4 + Math.min(0.7, t) * 0.7;
      const [x, y] = [at.x + slow * (1 - clamp(u * 9)), go > 0 ? at.y : FLOOR];
      hero.one.scale.setScalar(size);
      hero.one.position.set(x, y, 2);
      hero.one.rotation.set(0, -0.25, at.turn);
      hero.move(t * (1 + go * 6), go > 0 ? 0.3 : 0);
      rider.both(go > 0 ? 1 : 0.2, 0);
      rider.mouth(go > 0 ? 1 : 0);
      rider.body.rotation.z = go > 0 ? 0.35 : 0;
      const fire = { fast: 7, wide: 0.5, fall: 3, life: 0.5, way: [-cos, -sin, 0] };
      d.set.sparks.burst(x - cos * 1.4 * size, y - sin * 1.4 * size + size, 2, fire).at(go > 0 && u < 1.1 ? (go % 0.5) + 0.02 : -1);
      d.set.smoke.uniforms.from.value.set(slow, FLOOR, 1.7);
      d.set.smoke.at(go);
      return { shake: go > 0 && go < 1.4 ? 0.3 : 0 };
    },
  };
}
function gift({ toys, all, d, own, up }) {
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
  // On an upright screen the lid flies high, and comes down behind the box.
  const size = up ? 0.92 : 1;
  for (const one of [box, lid]) one.scale.setScalar(size);
  const flies = up ? [0.25, 6.6, -2.2] : [2, 5.2, -1.6];
  return {
    sounds: [
      [0.05, "rattle"],
      [0.34, "pop"],
      [0.4, "tada"],
    ],
    at(t) {
      box.rotation.z = t < 0.34 ? wave(t, 50) * 0.05 : 0;
      const p = thrown(Math.max(0, t - 0.34), { from: [0, FLOOR + 1.95 * size, 2], speed: flies, floor: FLOOR + 0.25, fall: 10, bounce: 0.3, times: 3 });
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
