/*
 * A dart that fell out of the board has had enough: it writes a letter, packs its suitcase and leaves. The second time it takes the
 * lamp, so it gets dark, and the third time it takes the board.
 */
import { Group } from "three";
import { door, pfeil } from "../../engine/cast.js";
import { letters } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// It is down, it is up again, the letter hangs, the suitcase is shut, it is at the door, and the door is shut.
const [DOWN, UP, LETTER, SHUT, THERE, BANG] = [0.55, 1, 1.75, 3.15, 4.4, 5];

function bear(toys) {
  const one = new Group();
  const [fur, light, dark] = [toys.paint("#a86b3c", { rough: 0.8 }), toys.paint("#e8c79b", { rough: 0.8 }), toys.paint("#17181d")];
  one.add(toys.ball(0.2, fur, [0, 0, 0]), toys.ball(0.16, fur, [0, 0.28, 0]), toys.ball(0.07, light, [0, 0.24, 0.13]), toys.ball(0.025, dark, [0, 0.27, 0.2]));
  for (const side of [-1, 1])
    one.add(
      toys.ball(0.06, fur, [side * 0.12, 0.42, 0]),
      toys.ball(0.02, dark, [side * 0.06, 0.32, 0.14]),
      toys.ball(0.07, fur, [side * 0.2, 0.05, 0.08]),
      toys.ball(0.08, fur, [side * 0.12, -0.17, 0.1]),
    );
  return one;
}

function brush(toys) {
  const one = new Group();
  one.add(toys.pill(0.05, 0.66, toys.paint("#2ec4b6", { rough: 0.3 })), toys.box(0.16, 0.2, 0.07, toys.paint("#ffffff", { rough: 0.7 }), [0.09, 0.3, 0]));
  return one;
}

function suitcase(toys) {
  const one = new Group();
  const [skin, strap, gold] = [toys.paint("#c9803f", { rough: 0.55 }), toys.paint("#7a4a24", { rough: 0.6 }), toys.paint("#ffc94d", { metal: 1, rough: 0.2 })];
  const [w, h, deep] = [1.5, 0.52, 0.72];
  one.add(
    toys.brick(w, h, deep, 0.09, skin, [0, h / 2, 0]),
    toys.box(w - 0.16, 0.02, deep - 0.16, toys.paint("#3a2030", { rough: 0.9 }), [0, h + 0.002, 0]),
    ...[-1, 1].map((side) => toys.box(0.12, h + 0.01, deep + 0.03, strap, [side * 0.45, h / 2, 0])),
    toys.box(0.16, 0.12, 0.05, gold, [0, h - 0.06, deep / 2 + 0.01]),
    toys.ball(0.12, toys.paint("#e8354a", { rough: 0.5 }), [-0.62, 0.2, deep / 2], [1, 1, 0.1]),
    toys.box(0.2, 0.14, 0.02, toys.paint("#2f7bff", { rough: 0.5 }), [0.6, 0.22, deep / 2 + 0.005], [0, 0, 0.2]),
  );
  one.lid = new Group();
  one.lid.position.set(0, h, -deep / 2);
  one.lid.add(
    toys.brick(w, 0.2, deep, 0.09, skin, [0, 0.09, deep / 2]),
    ...[-1, 1].map((side) => toys.box(0.12, 0.22, deep + 0.02, strap, [side * 0.45, 0.09, deep / 2])),
  );
  one.grip = toys.ring(0.17, 0.035, strap, [0, 0.62, 0.3], [0, 0, 0], PI);
  one.add(one.lid, one.grip);
  return one;
}

export function notice({ d, toys, all, on, board, round, say, up, own }) {
  const { stage } = d;
  // The one that fell is on the floor now.
  stage.darts.forEach((one) => (one.group.visible = false));
  const hero = pfeil(toys, own);
  const box = suitcase(toys);
  const exit = door(toys, "#9a5f2e", "0", { w: 1.5, h: 2.9 });
  const flight = pfeil(toys, own).crest;
  flight.removeFromParent();
  const things = [flight, brush(toys), bear(toys)].map((one, n) => {
    const holder = new Group();
    one.position.set(0, n ? 0 : -0.3, 0);
    holder.add(one);
    return holder;
  });
  // The letter hangs on the board, with a pin.
  const letter = new Group();
  const words = letters(toys, `${say("notice_letter")}|~~~~~|~~~~`, { w: 1.24, h: 1.1, inks: ["#c1121f", "#5a6275"] });
  words.position.z = 0.03;
  letter.add(
    toys.brick(1.36, 1.3, 0.03, 0.03, toys.paint("#fffdf4", { rough: 0.8 })),
    words,
    toys.ball(0.07, toys.paint("#e8354a", { rough: 0.2 }), [0, 0.56, 0.06]),
  );
  on(board, letter);
  // A lamp on a wire, the only one that is on.
  const lamp = new Group();
  const bulb = toys.paint("#fff1b8", { glow: 1.8 });
  lamp.add(
    toys.rod(0.02, 4, toys.paint("#17181d"), [0, 2.35, 0]),
    toys.rod(0.55, 0.42, toys.paint("#1f9e6e", { rough: 0.35, double: true }), [0, 0.2, 0], [0, 0, 0], 0.14),
    toys.ball(0.17, bulb, [0, -0.04, 0]),
  );
  const rope = toys.rod(0.03, 1, toys.paint("#d9b071", { rough: 0.9 }));
  all.add(hero, box, exit, ...things, lamp, rope);
  const size = up ? 0.98 : 1.3;
  const [z, stand, packs, gate, wide] = up ? [2.2, -0.95, 0, 1.12, 0.86] : [1.9, -2.7, -0.9, 3.55, 1.12];
  const home = board.position.clone();
  const hang = up ? [-1.02, 1.7, 1.2] : [-3.15, 1.75, 0.9];
  const hops = 5;
  return {
    long: 7,
    colors: ["#ff8a3c", "#3d5bff"],
    seen: [
      [board, 0, round > 2 ? THERE - 0.3 : Infinity],
      [letter, LETTER + 0.2, round > 2 ? THERE - 0.3 : Infinity],
      [hero, DOWN, THERE],
      [box, UP + 0.5, THERE],
      ...things.map((one) => [one]),
      [lamp],
      [rope],
      [exit, UP, Infinity],
    ],
    sounds: [
      [0.12, "down", { volume: 0.6 }],
      [DOWN, "clink"],
      [UP + 0.3, "thud", { volume: 0.6 }],
      [LETTER, "knock"],
      ...things.map((_, n) => [2.05 + n * 0.3, "pop", { volume: 0.7 }]),
      [SHUT, "thud"],
      ...(round === 2 ? [[THERE - 0.65, "tick"], [THERE - 0.6, "squeak"]] : []), // prettier-ignore
      ...(round > 2 ? [[THERE - 0.5, "rattle"]] : []),
      [BANG, "boom", { volume: 0.7 }],
      [BANG + 0.6, round === 1 ? "aww" : "laugh"],
    ],
    camera: { from: [-0.3, -0.1, 12.6], to: [0, 0.05, 0], fov: 28 },
    high: { from: [-0.2, 0, 12.8], to: [0, 0.35, 0], fov: 28 },
    light: { cool: 0.2, key: 4, wall: 0.45, beams: 0.2, burst: 0, wild: 0.1, people: 0.5, tubes: 0.6 },
    at(t) {
      // Out of the board, onto the back, and up again.
      const drop = into(t, 0.05, DOWN, 2);
      const rises = land(t, UP - 0.3, UP, 0.2);
      const from = [home.x + 0.5, home.y - 0.4, home.z + 0.5];
      // It goes to the suitcase, and then to the door in hops.
      const walks = clamp((t - SHUT - 0.15) / (THERE - SHUT - 0.15));
      const x = mix(stand, gate, walks);
      const leaps = Math.abs(Math.sin(walks * PI * hops)) * 0.35 * size;
      const leaves = smooth(t, THERE, THERE + 0.35);
      hero.position.set(
        mix(from[0], x, drop),
        mix(from[1], FLOOR, drop) + (1 - rises) * drop * 0.32 * size + leaps + hit(t, LETTER - 0.25, 7) * 0.4,
        mix(from[2], z, drop) - leaves * (z - exitZ(up) + 0.4),
      );
      hero.scale.setScalar(size * mix(0.6, 1, drop) * (1 - leaves * 0.25));
      hero.rotation.set(0, mix(0.15, 1.1, smooth(t, SHUT, SHUT + 0.2)) * (1 - leaves) + leaves * 0.4, (1 - rises) * mix(1.2, PI / 2 + 4 * PI, drop));
      hero.visible = t < THERE + 0.36;
      hero.sulk();
      const busy = t > 1.95 && t < SHUT - 0.1;
      hero.arm(
        1,
        t > UP && t < LETTER + 0.15 ? 0.2 + 0.75 * smooth(t, LETTER - 0.4, LETTER - 0.1) : busy ? 0.5 + 0.35 * wave(t, 10.5) : 0.12,
        busy ? 0.6 : 0.4,
      );
      hero.arm(0, busy ? 0.5 + 0.35 * wave(t, 10.5, PI) : t > THERE - 0.75 && round === 2 ? 0.95 : 0.1, 0.4);
      hero.eyes.look(busy ? 0.7 : 0.2, busy ? -0.6 : t < LETTER + 0.2 && t > UP ? 0.7 : 0);
      hero.eyes.shut(0.38, -0.3);
      const stuck = land(t, LETTER - 0.2, LETTER, 0.15);
      letter.visible = t > LETTER - 0.2;
      letter.position.set(mix(-1.6, 0.05, stuck), mix(-1.2, 0.05, stuck), mix(2, 0.24, stuck));
      letter.rotation.set(0, 0, mix(0.9, -0.07, stuck) + hit(t, LETTER, 6) * wave(t, 26) * 0.05);
      // The suitcase, and what goes into it.
      const open = land(t, UP + 0.05, UP + 0.4, 0.2);
      box.visible = t > UP + 0.05 && hero.visible;
      const carried = smooth(t, SHUT + 0.05, SHUT + 0.2);
      box.position.set(
        mix(packs, x + 0.62 * size, carried) + leaves * 0.1,
        FLOOR + (t > SHUT ? leaps + carried * 0.25 : (1 - open) * 1.2),
        hero.position.z + (carried ? 0.35 : 0.2),
      );
      box.scale.setScalar(size * (up ? 0.72 : 0.8) * (1 - leaves * 0.3));
      box.rotation.set(0, mix(-0.2, 0.25, carried), carried * wave(t, 12) * 0.12);
      box.lid.rotation.x = -1.9 * smooth(t, UP + 0.35, UP + 0.6) * (1 - into(t, SHUT - 0.18, SHUT, 2)) - hit(t, SHUT, 12) * 0.12;
      box.grip.visible = t > SHUT;
      things.forEach((one, n) => {
        const k = clamp((t - 1.85 - n * 0.3) / 0.45);
        one.visible = k > 0 && k < 1;
        one.position.set(mix(stand + 0.5, packs, k), FLOOR + mix(1.2, 0.55, k) * size + Math.sin(k * PI) * 1.25 * size, z + 0.25);
        one.rotation.z = -k * 5 + n;
        one.scale.setScalar(size * 1.35);
      });
      exit.position.set(gate + (up ? 0 : 0.35), FLOOR, exitZ(up));
      exit.scale.set(wide, 1, 1);
      exit.leaf.rotation.y = -1.75 * smooth(t, THERE - 0.6, THERE - 0.2) * (1 - into(t, BANG - 0.22, BANG, 2)) - hit(t, BANG, 14) * 0.1;
      exit.rotation.set(0, up ? -0.1 : -0.16, hit(t, BANG, 9) * wave(t, 40) * 0.02);
      // What goes with it: the lamp, or the board on a rope.
      const steals = round === 2 ? smooth(t, THERE - 0.75, THERE - 0.55) : 0;
      const swing = wave(t, 1.8) * 0.04;
      lamp.position.set(steals ? hero.position.x - 0.55 * size : hang[0], steals ? hero.position.y + 1.7 * size : hang[1], steals ? hero.position.z : hang[2]);
      lamp.rotation.z = steals ? 0.4 : swing;
      lamp.visible = !steals || hero.visible;
      const pulls = round > 2 ? into(t, THERE - 0.55, BANG - 0.1, 2) : 0;
      board.position.set(home.x + pulls * (up ? 3.4 : 7.4), home.y - (pulls > 0 ? Math.min(1, pulls * 6) * 0.25 : 0), home.z + Math.min(1, pulls * 6) * 0.25);
      board.rotation.z = -pulls * 3.2;
      const line = round > 2 && t > SHUT + 0.1 && t < BANG;
      rope.visible = line;
      if (line) {
        const [a, b] = [[board.position.x + 0.9, board.position.y - 0.9, 0.2], [hero.position.x, hero.position.y + 0.9 * size, hero.position.z]]; // prettier-ignore
        const far = Math.hypot(...a.map((value, k) => b[k] - value));
        rope.position.set(...a.map((value, k) => (value + b[k]) / 2));
        rope.up.set(0, 1, 0);
        rope.lookAt(b[0], b[1], b[2]);
        rope.rotateX(PI / 2);
        rope.scale.set(0.03, far, 0.03);
      }
      const night = round === 2 ? smooth(t, THERE - 0.7, THERE - 0.6) : 0;
      const title = t > BANG - 0.05 || (round === 1 && t > LETTER + 0.1) ? { text: say(`notice_${round}`), color: round === 2 ? "#ffd23f" : "#ff5d5d" } : null;
      return {
        title,
        light: night
          ? { key: mix(4, 0.5, night), env: mix(0.5, 0.12, night), rim: mix(1.1, 0.3, night), wall: 0.08, tubes: 0.06, beams: 0, people: 0.2, exposure: 0.85 }
          : {},
        shake: 0.4 * hit(t, DOWN, 8) + 1.1 * hit(t, BANG, 6),
      };
    },
    end() {
      board.position.copy(home);
    },
  };
}
const exitZ = (up) => (up ? 0.2 : 0.1);
