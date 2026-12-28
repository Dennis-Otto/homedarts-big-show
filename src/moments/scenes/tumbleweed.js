/*
 * A visit of a few points: the hall turns into a desert, with the points on its sun. A tumbleweed comes by, stops, and looks at them
 * for a while. Then it goes, as nothing is happening here, and the sun sets. The second time it brings its children, and the third
 * time the cactus goes with them.
 */
import { Group } from "three";
import { letters, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, mix, out, smooth } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const { PI } = Math;
// When it lies still, when it has seen enough, and when it is gone, in seconds.
const [RESTS, GOES, GONE] = [1.5, 3.6, 5.0];

function weed(toys, eyes = true) {
  const one = new Group();
  const ball = new Group();
  const twigs = ["#8a5a2a", "#a8763c", "#6e4521"].map((color) => toys.paint(color, { rough: 0.8 }));
  for (let n = 0; n < 11; n += 1)
    ball.add(toys.ring(0.94 - (n % 3) * 0.1, 0.045, twigs[n % 3], [0, 0, 0], [n * 1.17, n * 0.83, n * 0.5], PI * (n % 2 ? 2 : 1.7)));
  one.add(ball);
  one.ball = ball;
  if (eyes) {
    one.eyes = toys.eyes(0.24, 0.52, { lid: toys.paint("#a8763c", { rough: 0.7 }) });
    one.eyes.position.set(0, 0.12, 0.86);
    one.add(one.eyes);
  }
  return one;
}

function cactus(toys) {
  const one = new Group();
  const green = toys.paint("#2f9e4f", { rough: 0.55 });
  one.add(
    toys.pill(0.36, 1.9, green, [0, 1.3, 0]),
    toys.pill(0.2, 0.42, green, [-0.62, 1.2, 0], [0, 0, PI / 2]),
    toys.pill(0.2, 0.6, green, [-0.86, 1.6, 0]),
    toys.pill(0.18, 0.34, green, [0.58, 1.6, 0], [0, 0, PI / 2]),
    toys.pill(0.18, 0.5, green, [0.78, 1.95, 0]),
    toys.ball(0.16, toys.paint("#ff5c9d", { rough: 0.4 }), [0, 2.65, 0]),
  );
  one.eyes = toys.eyes(0.13, 0.32, { lid: green });
  one.eyes.position.set(0, 1.95, 0.33);
  one.add(one.eyes);
  one.feet = [-1, 1].map((side) => {
    const foot = toys.ball(0.2, toys.paint("#17181d", { rough: 0.3 }), [side * 0.22, 0.05, 0.12], [1, 0.6, 1.5]);
    one.add(foot);
    return foot;
  });
  return one;
}

// A warm evening: no lamps of the show, only the sun, and nobody claps.
const DESERT = {
  cool: 0,
  keyWide: 0.9,
  dark: 1,
  env: 0.55,
  calm: 1,
  tubes: 0,
  beams: 0,
  fog: 0.4,
  people: 0.03,
  rings: 0.12,
  gloss: 0.6,
  bloom: 0.2,
  contrast: 0.4,
  tint: [1.08, 0.97, 0.86],
};

export function tumbleweed({ toys, all, board, points, value, round, say, up }) {
  const worth = value ?? points ?? 2;
  const sun = new Group();
  const size = up ? 1.5 : 2.1;
  const fire = toys.paint("#ffb52e", { rough: 0.9, light: 0.2, glow: 1.25 });
  const number = letters(toys, String(worth), { w: size * 1.5, h: size * 1.35, inks: ["#8a2a12"] });
  number.position.z = 0.36;
  sun.add(toys.ball(size, fire, [0, 0, 0], [1, 1, 0.14]), number);
  // Dunes: large balls that are almost under the floor.
  const sand = toys.paint("#e08a45", { rough: 0.95, light: 0.5 });
  const dark = toys.paint("#b45f30", { rough: 0.95, light: 0.4 });
  const dunes = new Group();
  dunes.add(
    toys.ball(1, dark, [-4.2, FLOOR - 0.1, -2.2], [7, 1.1, 1.6]),
    toys.ball(1, dark, [5.4, FLOOR - 0.1, -2.4], [7, 1.5, 1.6]),
    toys.ball(1, sand, [0, FLOOR - 0.12, -1.2], [13, 0.62, 1.8]),
  );
  const sign = placard(toys, say("tumbleweed", { left: 180 - worth }), {
    w: up ? 1.75 : 2.7,
    h: up ? 0.95 : 1.3,
    color: "#b97b43",
    frame: "#5e381a",
    inks: ["#fff6df"],
    post: up ? 1.2 : 0.85,
  });
  const tree = cactus(toys);
  const hero = weed(toys);
  const children = round > 1 ? Array.from({ length: 3 }, () => weed(toys)) : [];
  all.add(sun, dunes, sign, tree, hero, ...children);
  // Where everything stands: beside each other, or on an upright screen above and before each other.
  const places = up
    ? { sun: [0, 1.75, -1.9], sign: [0.66, FLOOR, 0.2], tree: [-1.05, FLOOR, 0.2], stop: 0.12, far: 4.2, z: 2.5 }
    : { sun: [0, 0.85, -1.9], sign: [3.05, FLOOR, 0.8], tree: [-3.7, FLOOR, 0.4], stop: -0.9, far: 8.6, z: 2.6 };
  sign.position.set(...places.sign);
  sign.rotation.set(0, -0.12, 0.03);
  tree.scale.setScalar(up ? 0.62 : 0.86);
  const scale = up ? 0.66 : 0.95;
  return {
    long: 6.2,
    colors: ["#ff9a3c", "#8a2be2"],
    low: 0,
    seen: [
      [board],
      [dunes],
      // On an upright screen it stands at the edge, and its words stay in the picture.
      ...(up ? [] : [[sign]]),
      [tree, 0, RESTS],
      [sun, 0, RESTS],
      [hero, RESTS - 0.3, GOES],
      ...children.map((one) => [one, RESTS + 0.4, GOES]),
      ...(round > 2 ? [[tree, 0, GOES]] : []),
    ],
    sounds: [
      [0.5, "cricket"],
      [RESTS + 0.3, "tick"],
      [2.3, "cricket"],
      [GONE, "cricket"],
      [GOES - 0.5, "pfff"],
      ...(round > 2 ? [[GOES + 0.4, "squeak"]] : []),
      [GONE - 0.1, "laugh"],
    ],
    camera: { from: [-0.4, -0.5, 12.2], to: [0, 0.1, 0], fov: 28 },
    high: { from: [-0.2, -0.3, 12.6], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      board.position.y = -14;
      const sets = smooth(t, GONE - 0.9, 6.1);
      sun.position.set(places.sun[0], places.sun[1] - sets * (up ? 4.6 : 4.4), places.sun[2]);
      // It rolls in, hops over what lies there, and comes to rest.
      const roll = (at, stop, from, to) => {
        const k = out(t, at, RESTS + stop, 2.2);
        const off = Math.pow(clamp((t - GOES - at * 0.5) / 1.35), 2);
        return { x: mix(mix(-places.far, from, k), to, off), k, off };
      };
      const go = roll(0, 0, places.stop, places.far);
      const hop = Math.abs(wave(t, 5.2)) * 0.45 * (1 - go.k) + Math.abs(wave(t - GOES, 6)) * 0.4 * clamp(go.off * 6);
      const still = t > RESTS && t < GOES;
      hero.position.set(go.x, FLOOR + scale * 0.98 + hop, places.z);
      hero.scale.setScalar(scale);
      const rolls = -(go.x - places.stop) / scale;
      hero.ball.rotation.z = rolls + (still ? wave(t, 2.2) * 0.04 : 0);
      hero.rotation.z = still ? 0 : rolls * (Math.abs(rolls) > 0.02 ? 1 : 0);
      // It looks up at the points, at us, at the points again, and blinks.
      const [glance, us] = [smooth(t, RESTS + 0.15, RESTS + 0.35), smooth(t, 2.35, 2.5) - smooth(t, 3.1, 3.25)];
      hero.eyes.look(mix(up ? 0.1 : 0.55, 0, us) * glance, mix(0.95, -0.1, us) * glance);
      hero.eyes.shut(still ? 0.18 + Math.max(hit(t, 2.62, 12), hit(t, 2.95, 12)) * 0.8 + smooth(t, GOES - 0.5, GOES - 0.3) * 0.35 : 0.1);
      children.forEach((one, n) => {
        const small = scale * (0.42 - n * 0.05);
        const own = roll(0.35 + n * 0.16, 0.45 + n * 0.12, places.stop - (up ? 0.75 : 1.5) - n * (up ? 0 : 0.7) + (up ? n * 0.72 : 0), places.far);
        const jump = Math.abs(wave(t, 9, n)) * 0.35;
        one.position.set(own.x, FLOOR + small + jump * (own.k < 0.98 || own.off > 0 ? 1 : 0.25), places.z + (up ? 0.75 : 0.5));
        one.scale.setScalar(small);
        one.ball.rotation.z = -own.x / small;
        one.eyes.look(0.4, 0.8);
      });
      // The third time the cactus has seen enough as well: it pulls up its feet and runs after them.
      const runs = round > 2 ? clamp((t - GOES - 0.25) / 1.5) : 0;
      tree.position.set(places.tree[0] + runs * runs * places.far * 1.7, FLOOR + (runs ? Math.abs(wave(t, 17)) * 0.35 : 0), places.tree[2] + runs * 0.8);
      tree.rotation.z = runs ? wave(t, 17) * 0.14 : 0;
      tree.feet.forEach((foot, n) => (foot.visible = runs > 0) && foot.position.set((n ? 1 : -1) * 0.22, 0.05 - Math.max(0, wave(t, 17, n * PI)) * 0.2, 0.12));
      const wonders = round > 2 ? smooth(t, GOES - 0.6, GOES - 0.4) : 0;
      tree.eyes.look(t > RESTS ? mix(0.7, 0.9, wonders) : 0, -0.3 * wonders);
      tree.eyes.shut(round > 2 ? 0.5 * (1 - wonders) : 0.55 + Math.max(0, hit(t, 3.3, 9)) * 0.45);
      const night = smooth(t, GONE - 0.6, 6);
      // The picture comes a little closer while nothing happens at all.
      const near = smooth(t, RESTS, GOES - 0.2) * (1 - smooth(t, GOES + 0.3, GONE));
      return {
        ...(up
          ? { from: [-0.2, mix(-0.3, 0.1, near), mix(12.6, 11, near)], to: [0, mix(0.35, 0.2, near), 0] }
          : {
              from: [mix(-0.4, -0.2, near), mix(-0.5, -0.3, near), mix(12.2, round > 1 ? 12.2 : 11.4, near)],
              to: [mix(0, 0.1, near), mix(-0.28, -0.2, near), 0],
            }),
        cue: "night",
        light: {
          ...DESERT,
          key: mix(5, 0.8, night),
          rim: mix(2.4, 0.7, night),
          wall: mix(0.5, 0.1, night),
          phones: mix(0.06, 0.5, night),
          exposure: mix(1.05, 0.85, night),
        },
      };
    },
  };
}
