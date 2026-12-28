/*
 * Three darts beside the board: Pfeil takes a run, flies the wrong way, and lands on the glass of the picture. Somebody puts a
 * plaster on it. The second time there are two of them, and the third time the glass has had enough.
 */
import { Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { Glass } from "../../engine/glass.js";
import { placard } from "../../engine/signs.js";
import { FLOOR, hit, into, mix, out, smooth, span } from "../kit.js";

const [JUMP, SMACK, SLIDE, STICK, PEEL] = [0.45, 0.8, 1.9, 2.95, 4.2];

export function crack({ d, toys, all, board, own, up, round, say, darts }) {
  const { near } = d.stage;
  const fov = 28;
  const view = { high: 2 * Math.tan((fov * Math.PI) / 360), wide: 2 * Math.tan((fov * Math.PI) / 360) * d.wide };
  const small = Math.min(view.wide, view.high);
  // The third dart is the one that comes to us.
  d.pose(darts.slice(0, 2), own.hair, 2);
  const runner = pfeil(toys, own);
  runner.scale.setScalar(0.95);
  all.add(runner);
  const flat = new Group();
  const flyer = pfeil(toys, own);
  flat.add(flyer);
  flyer.position.y = -0.86;
  near.add(flat);
  // Where they have hit the glass so far, in parts of the picture.
  const holes = up
    ? [
        [0.06, 0.16],
        [-0.16, -0.12],
        [0.12, 0.04],
      ]
    : [
        [-0.17, 0.1],
        [0.2, 0.06],
        [0.02, 0.05],
      ];
  const [x, y] = [holes[round - 1][0] * view.wide, holes[round - 1][1] * view.high];
  const glasses = holes.slice(0, round).map(([a, b], n) => {
    const one = new Glass(view.wide, view.high, a * view.wide, b * view.high, { seed: 11 + n * 5, size: n === 2 ? 1.5 : 1 });
    one.mesh.position.z = -1 + n * 0.001;
    near.add(one.mesh);
    return one;
  });
  const pink = toys.paint("#f0b48c", { rough: 0.7, glow: 0.12 });
  const pad = toys.paint("#ffe2c8", { rough: 0.8, glow: 0.12 });
  const plasters = holes.slice(0, Math.min(2, round)).map(([a, b], n) => {
    const one = new Group();
    const long = small * 0.46;
    const strip = new Group();
    // It turns around its upper end, where it holds longest.
    strip.position.x = long / 2;
    strip.add(toys.brick(1, 0.3, 0.03, 0.14, pink, [0, 0, 0]), toys.brick(0.32, 0.27, 0.035, 0.03, pad, [0, 0, 0.004]));
    for (const side of [-1, 1])
      for (let k = 0; k < 6; k += 1)
        strip.add(toys.rod(0.014, 0.034, toys.paint("#b97b56"), [side * (0.27 + (k % 3) * 0.07), k < 3 ? 0.055 : -0.055, 0.004], [Math.PI / 2, 0, 0]));
    strip.scale.setScalar(long);
    one.add(strip);
    one.rotation.z = n ? 0.42 : -0.38;
    const [sin, cos] = [Math.sin(one.rotation.z), Math.cos(one.rotation.z)];
    one.home = [a * view.wide - (cos * long) / 2, b * view.high - (sin * long) / 2, -0.985];
    one.turn = one.rotation.z;
    near.add(one);
    return one;
  });
  const last = round === 3;
  // In the end he looks over the notice, and has got a plaster himself.
  const patch = new Group();
  patch.add(toys.brick(0.3, 0.1, 0.03, 0.045, pink, [0, 0, 0]), toys.brick(0.1, 0.09, 0.035, 0.01, pad, [0, 0, 0.004]));
  patch.position.set(0.13, 1.14, 0.27);
  patch.rotation.set(-0.5, 0.3, 0.5);
  patch.visible = false;
  runner.body.add(patch);
  const long = last ? 6.2 : 5.2;
  const FALL = 2.35;
  const words = say(`crack_${round}`);
  // Behind the glass, there is nothing left but a notice on two ropes.
  const notice = new Group();
  if (last) {
    const wide = up ? 2.5 : 3.7;
    const sign = placard(toys, words, { w: wide, h: wide * 0.62 });
    sign.position.y = -5;
    const rope = toys.paint("#c9a36a", { rough: 0.8 });
    notice.add(sign, ...[-1, 1].map((side) => toys.rod(0.03, 4.4, rope, [side * wide * 0.4, -5 + wide * 0.31 + 2.2, -0.05])));
    all.add(notice);
  }
  return {
    long,
    // They hang before the lens, and the frame looks after the hall alone.
    seen: [[runner], [notice]],
    low: last ? 0 : undefined,
    light: { people: 0.7, beams: 0.4 },
    sounds: [
      [0.12, "boing", { volume: 0.5 }],
      [JUMP, "whoosh", { volume: 0.7 }],
      [SMACK, "splat", { volume: 0.9 }],
      [SMACK, "crack"],
      ...(last
        ? [
            [1.7, "crack", { volume: 0.5 }],
            [FALL, "shatter"],
            [FALL + 0.95, "ohh", { volume: 0.7 }],
            [3.9, "thud", { volume: 0.5 }],
            [4.6, "laugh", { volume: 0.9 }],
            [5.3, "clink", { volume: 0.6 }],
          ]
        : [
            [SLIDE, "squeak", { volume: 0.8 }],
            [STICK, "pop"],
            [STICK + 0.35, "laugh", { volume: 0.8 }],
            [PEEL + 0.1, "squeak", { volume: 0.5 }],
            [PEEL + 0.5, "thud", { volume: 0.4 }],
          ]),
    ],
    at(t) {
      // A run-up on the stage, and off.
      const crouch = smooth(t, 0.05, 0.3) * (1 - smooth(t, 0.36, 0.46));
      const jump = into(t, 0.36, JUMP + 0.05, 2);
      runner.visible = t < JUMP + 0.05;
      runner.position.set(up ? 0 : 0.5, FLOOR + jump * 1.4, 1.2 + jump * 2);
      runner.press(crouch * 0.55 - jump * 0.4);
      runner.both(crouch ? -0.1 : jump, 0);
      runner.eyes.look(0, 0.1);
      if (last && t > 4.45) {
        runner.visible = patch.visible = true;
        runner.press(0);
        runner.position.set(up ? 0.35 : 0.6, (up ? 0.6 : -0.3) + out(t, 4.5, 4.8, 2) * (up ? 0.36 : 0.6), 0.8);
        runner.eyes.look(t < 5.2 ? 0 : -0.8, t < 5.2 ? 0 : -0.5);
        runner.both(0, 0);
      } else patch.visible = false;
      const fly = into(t, JUMP, SMACK, 2);
      const stuck = t >= SMACK;
      const slide = into(t, SLIDE, SLIDE + 0.75, 2);
      flat.visible = t > JUMP && t < SLIDE + 0.8 && !(last && t > FALL + 0.1);
      const size = (small * (up ? 0.86 : 0.84)) / 1.75;
      const far = stuck ? 1.02 : mix(11, 1.05, fly);
      const wobble = hit(t, SMACK, 7) * Math.sin((t - SMACK) * 42);
      flat.position.set(mix(up ? 0 : 0.35, x, fly), mix(-0.9, y, fly) - slide * view.high * 1.05, -far);
      flat.rotation.z = stuck ? -0.16 + slide * 0.3 : (1 - fly) * 9 - 0.16;
      flat.scale.set(size * (stuck ? 1.24 + wobble * 0.1 : 1), size * (stuck ? 0.94 - wobble * 0.1 + slide * 0.12 : 1.1), size * (stuck ? 0.22 : 1));
      flyer.both(stuck ? 0.62 : 1, 0);
      flyer.mouth(stuck ? 1 : 0.8);
      // He looks to the left, to the right, and at us: nobody has seen that.
      const look = t < SMACK + 0.3 ? 0 : t < SMACK + 0.55 ? -1 : t < SMACK + 0.85 ? 1 : 0;
      flyer.eyes.look(look * 0.9, look ? 0 : -0.1);
      flyer.eyes.shut(hit(t, SMACK, 9) + (t > SLIDE - 0.12 && t < SLIDE - 0.02 ? 1 : 0));
      glasses.forEach(({ uniforms, mesh }, n) => {
        const own1 = n === round - 1;
        uniforms.grown.value = own1 ? out(t, SMACK, SMACK + 0.12) * 0.62 + out(t, 1.7, 1.78) * (last ? 1.2 : 0.4) : 1.05;
        const falls = last && t >= FALL;
        if (own1) uniforms.fall.value = falls ? t - FALL : -1;
        mesh.visible = own1 ? t >= SMACK && !(falls && t > FALL + 1.6) : !falls;
      });
      plasters.forEach((one, n) => {
        const fresh = !last && n === round - 1;
        const stick = fresh ? span(t, STICK - 0.16, STICK) : 1;
        one.visible = stick > 0;
        const off = last ? t - FALL - n * 0.12 : fresh ? t - PEEL - 0.45 : -1;
        const drop = Math.max(0, off);
        // First its lower end lets go, then all of it.
        const hang = fresh ? smooth(t, PEEL, PEEL + 0.3) * (1.15 + 0.25 * Math.sin((t - PEEL) * 14) * hit(t, PEEL, 3)) : 0;
        const [a, b, c] = one.home;
        one.position.set(a + drop * 0.05, b - drop * drop * 1.6, c + (1 - stick) * 0.35 + drop * 0.02);
        one.rotation.set(0, 0, one.turn - (n ? -1 : 1) * hang * 1.1 - drop * 2);
        one.scale.setScalar(1 + hit(t, STICK, 14) * (fresh ? 0.12 : 0));
      });
      const comes = out(t, 3.35, 3.95, 2);
      notice.visible = last && t > 3.3;
      notice.position.set(0, mix(8.5, up ? 5.6 : 4.8, comes) + 0.12 * hit(t, 3.95, 5) * Math.sin((t - 3.95) * 16), 1.1);
      notice.rotation.z = 0.05 * Math.sin((t - 3.4) * 3.2) * hit(t, 3.4, 0.5);
      const dark = last ? smooth(t, FALL + 0.3, FALL + 1) : 0;
      board.rotation.z = last ? hit(t, FALL, 3) * 0.05 * Math.sin((t - FALL) * 30) : 0;
      return {
        shake: hit(t, SMACK, 7) * 1.3 + (last ? hit(t, FALL, 4) * 1.4 + 0.18 * span(t, 1.6, FALL) * (t < FALL ? 1 : 0) : 0),
        fov,
        light: last ? { people: mix(0.7, 0.25, dark), beams: mix(0.4, 0.1, dark), tubes: mix(0.9, 0.1, dark), wall: mix(0.6, 0.1, dark) } : {},
        title: !last && t > STICK + 0.12 ? { text: words } : null,
      };
    },
    end: () => glasses.forEach((one) => one.destroy()),
  };
}
