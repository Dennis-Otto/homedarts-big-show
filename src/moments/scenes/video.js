/*
 * A dart beside its double, by the width of a wire: the referee runs in and draws a screen into the air. The picture goes through it to
 * the board, to where the dart really is, and there it comes once more, as slowly as it can. The second time that doesn't help either,
 * and the third time he asks the wire, which was there.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { placeOf, RINGS } from "../../places.js";
import { clamp, FLOOR, hit, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// When he whistles, when the picture goes through his screen, when the dart is there, when he says it, and when we see him again.
const [WHISTLE, GOES, THERE, SAYS, BACK] = [0.75, 1.55, 3.75, 4.55, 4.85];

// The dart that missed by the least, and the wire that it missed: a ring of this radius, or the one between two numbers at this angle.
function closest(darts) {
  const all = darts
    .map((dart, n) => ({ dart, n }))
    .filter(({ dart }) => dart?.bed)
    .map(({ dart, n }) => {
      const [x, y] = placeOf(dart, n);
      const r = Math.hypot(x, y);
      if (dart.bed[0] === "D") {
        const step = PI / 10;
        const turn = (Math.round(Math.atan2(x, y) / step - 0.5) + 0.5) * step;
        return { n, x, y, turn, gap: Math.abs(Math.sin(Math.atan2(x, y) - turn)) * r };
      }
      const [ring, gap] = [RINGS.bull, ...RINGS.double].map((one) => [one, Math.abs(r - one)]).sort(([, one], [, other]) => one - other)[0];
      return { n, x, y, ring, gap };
    });
  return all.sort((one, other) => one.gap - other.gap)[0];
}

function referee(toys) {
  const one = pfeil(toys, { hair: "#20242f", hat: "cap", cheeks: false, face: "flat" });
  const [orange, dark] = [toys.paint("#ff9f1c", { rough: 0.3 }), toys.paint("#14151b", { rough: 0.4 })];
  one.whistle = new Group();
  one.whistle.position.set(0.02, 0.74, 0.44);
  one.whistle.add(
    toys.ball(0.09, orange, [0, -0.02, 0.05], [0.8, 1, 1]),
    toys.box(0.08, 0.06, 0.16, orange, [0, 0.04, -0.03]),
    toys.ball(0.03, dark, [0, 0.05, 0.07]),
  );
  one.body.add(one.whistle);
  return one;
}

export function video({ d, toys, all, on, board, darts, round, say, up, own }) {
  const { x, y, n, ring, turn } = closest(darts) ?? { x: 0.3, y: -0.93, n: 0, ring: 1 };
  const flown = d.stage.darts[n];
  const pose = d.poseOf(darts[n] ?? { x, y }, n);
  const { scale, position } = board;
  const at = [position.x + x * scale.x, position.y + y * scale.y, position.z + 0.02];
  // The wire that it is about, from the side of the dart that is in the picture.
  const glow = toys.paint("#ff2f4e", { rough: 0.4, glow: 2.6 });
  const wire = ring
    ? toys.ring(ring, 0.006, glow, [0, 0, 0.014])
    : toys.rod(0.0045, 0.5, glow, [Math.sin(turn) * 0.86, Math.cos(turn) * 0.86, 0.014], [0, 0, -turn]);
  const mine = referee(toys);
  const hero = pfeil(toys, own);
  // The wire itself has a face where it was missed.
  const face = new Group();
  const eyes = toys.eyes(0.026, 0.062, { lid: toys.paint("#8d95a3", { metal: 1, rough: 0.3 }) });
  const mouth = toys.ball(0.012, toys.paint("#14151b"), [0, -0.05, 0.012], [1.2, 0.5, 0.5]);
  face.add(eyes, mouth);
  on(board, wire, face);
  // His screen: four tubes of light, which grow as he draws them.
  const [w, h] = up ? [2.7, 2.7] : [3.7, 3.1];
  const violet = toys.paint("#a86bff", { rough: 0.3, glow: 1.5 });
  const screen = new Group();
  screen.position.set(0, position.y, 0.9);
  const lines = [[0, h / 2, w], [w / 2, 0, h], [0, -h / 2, w], [-w / 2, 0, h]].map(([a, b, long], k) => toys.rod(0.045, long, violet, [a, b, 0], [0, 0, k % 2 ? 0 : PI / 2])); // prettier-ignore
  screen.add(...lines);
  all.add(mine, hero, screen);
  const [stand, wait, size] = up ? [[-0.95, 2.1], [0.98, 2.1], 1] : [[-3.1, 1.9], [3.1, 1.7], 1.4]; // prettier-ignore
  // The third time the picture shows the dart and the face of the wire.
  const r = Math.hypot(x, y);
  const face1 = ring ? [(x * ring + y * 0.17) / r, (y * ring - x * 0.17) / r] : [x + 0.15, y];
  const beside = round > 2 ? [(face1[0] - x) * 0.45 * scale.x, (face1[1] - y) * 0.45 * scale.y] : [0, 0];
  const close = [1.25, 0.5, up ? 1.35 : 0.85][round - 1];
  const end = [THERE + 0.35, THERE + 0.35, SAYS + 1.15][round - 1];
  const back = [BACK, BACK, SAYS + 1.25][round - 1];
  return {
    long: round > 2 ? 7.5 : 7,
    colors: ["#8a4dff", "#18c37e"],
    seen: [[board, 0, GOES], [mine, 0.7, GOES], [hero, 0.3, GOES], [screen], [mine, back + 0.4], [wire], [face]],
    sounds: [
      [WHISTLE, "whistle"],
      [GOES - 0.1, "whoosh"],
      [GOES + 0.6, "down", { volume: 0.5 }],
      [THERE, "thud", { volume: 0.7 }],
      ...(round > 2 ? [[SAYS - 0.35, "squeak", { volume: 0.7 }]] : []),
      [SAYS, "honk", { volume: 0.7 }],
      [back + 0.25, "ohh"],
      [back + 0.75, "thud"],
    ],
    camera: { from: [-0.5, -0.1, 12.2], to: [0, 0.05, 0], fov: 28 },
    high: { from: [-0.2, 0, 12.6], to: [0, 0.35, 0], fov: 28 },
    light: { cool: 0.8, key: 4, wall: 0.7, beams: 0.7, burst: 0, wild: 0.3, people: 0.8 },
    at(t) {
      // He runs in, and draws.
      const runs = out(t, 0.05, 0.7, 2);
      const gone = t > GOES + 0.45 && t < back;
      for (const one of [mine, hero, screen]) one.visible = !gone;
      mine.position.set(mix(up ? -3 : -7, stand[0], runs), FLOOR + Math.abs(wave(t, 13)) * 0.3 * (1 - runs), stand[1]);
      mine.scale.setScalar(size);
      mine.whistle.visible = t < back;
      const draws = smooth(t, WHISTLE + 0.05, WHISTLE + 0.7);
      const no = t > back ? smooth(t, back, back + 0.2) : 0;
      mine.rotation.y = 0.35 * (1 - no);
      if (no) mine.both(0.55 + 0.3 * wave(t, 11), 0.9);
      else mine.both(draws > 0 && draws < 1 ? 0.35 + 0.6 * Math.abs(Math.cos(draws * PI)) : 0.1, draws > 0 ? 0.8 : 0.1);
      mine.body.rotation.y = no ? wave(t, 9) * 0.35 * (1 - smooth(t, back + 1.3, back + 1.7)) : 0;
      mine.eyes.look(no ? 0 : 0.8, 0.2);
      mine.press(hit(t, WHISTLE, 5) * 0.12);
      // Whoever threw hopes until the end, and then falls over.
      const falls = clamp((t - back - 0.3) / 0.45) ** 2;
      hero.position.set(wait[0], FLOOR + Math.abs(wave(t, 8)) * 0.16 * (t < back ? 1 : 0) + falls * 0.3 * size, wait[1]);
      hero.scale.setScalar(size);
      hero.rotation.set(0, -0.35 * (1 - falls), 0);
      hero.rotation.z = falls * (PI / 2 - 0.05) + hit(t, back + 0.75, 7) * wave(t, 22) * 0.06;
      hero.both(t < back ? 0.85 + 0.1 * wave(t, 16) : mix(0.8, 0.3, falls), 0.2);
      hero.mouth(t < back ? 0 : 1);
      hero.eyes.look(t < back ? -0.8 : 0, t < back ? 0.3 : 0.6);
      // The four lines, one after the other, and then the picture goes through them.
      lines.forEach((one, k) => {
        const long = clamp(draws * 4 - k);
        one.visible = long > 0 && t < back;
        one.scale.y = (k % 2 ? h : w) * Math.max(0.001, long);
      });
      screen.scale.setScalar(1 + 0.04 * hit(t, WHISTLE + 0.7, 6));
      // It comes once more, and time is honey.
      const part = t < GOES ? 1 : 0.62 + 0.38 * smooth(t, GOES + 0.1, THERE) ** 0.8;
      flown.fly({ ...pose, part: Math.min(1, part), after: t < GOES ? 9 : Math.max(0, (t - THERE) * 0.5), from: [x - 0.5, y - 0.7, 5] });
      const lit = smooth(t, THERE + 0.1, THERE + 0.3) * (1 - smooth(t, back, back + 0.2));
      wire.visible = lit > 0;
      wire.scale.z = ring ? 1 : wire.scale.z;
      const wakes = round > 2 ? land(t, SAYS - 0.5, SAYS - 0.1, 0.2) * (1 - smooth(t, back, back + 0.1)) : 0;
      face.visible = wakes > 0;
      const shakes = wave(t, 13) * smooth(t, SAYS, SAYS + 0.1) * (1 - smooth(t, SAYS + 0.95, SAYS + 1.1));
      face.position.set(face1[0] + shakes * 0.012, face1[1], 0.035);
      face.scale.setScalar(Math.max(0.01, wakes) * 1.25);
      face.rotation.y = shakes * 0.45;
      eyes.look(t > SAYS - 0.05 ? 0 : -0.9, 0);
      eyes.shut(0.15 + hit(t, SAYS - 0.12, 14));
      // Through his screen to the wire, and out again with a cut.
      const near = smooth(t, GOES, GOES + 0.75);
      const slow = smooth(t, GOES + 0.6, end);
      const far1 = mix(3.4, close, slow);
      const wide = up ? { from: [-0.2, 0, 12.6], to: [0, 0.35, 0] } : { from: [-0.5, -0.1, 12.2], to: [0, -0.33, 0] };
      const spot = {
        from: [at[0] + beside[0] - far1 * 0.34, at[1] + beside[1] - far1 * 0.16, at[2] + far1],
        to: [at[0] + beside[0], at[1] + beside[1] - (up ? 0.05 : 0.07) * far1, at[2]],
      };
      const now = t < back ? near : 0;
      const lerp = (one, other) => one.map((value, k) => mix(value, other[k], now));
      const title =
        t > SAYS
          ? { text: say(`var_no_${round}`), color: "#ff4d5e", below: say(`var_why_${round}`) }
          : t > WHISTLE + 0.25
            ? { text: say("var_title"), color: "#c9a2ff" }
            : null;
      return {
        ...{ from: lerp(wide.from, spot.from), to: lerp(wide.to, spot.to), fov: mix(28, 24, now), shot: t < back ? 0 : 1, title },
        light: now > 0.5 ? { key: 5, keyWide: 0.4, beams: 0.2, exposure: 1.1 } : {},
        shake: 0.5 * hit(t, SAYS, 7) + 0.4 * hit(t, back + 0.75, 8),
      };
    },
    end() {
      flown.fly({ ...pose });
    },
  };
}
