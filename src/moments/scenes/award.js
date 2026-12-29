/*
 * The match is over, and whoever came last gets a ceremony of the same size as the winner's: a curtain, a drum roll, a light that looks
 * for somebody, and a place. The second time there is a cup as well, a very small one, and the third time a speech.
 */
import { AdditiveBlending, ConeGeometry, Group, Mesh, MeshBasicMaterial } from "three";
import { pfeil } from "../../engine/cast.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const { PI } = Math;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// The curtain opens, the light has found somebody, the medal, and what comes with it.
const [OPENS, FOUND, MEDAL, MORE] = [0.35, 2.3, 3.1, 3.8];
const BRONZE = "#c9742c";

function curtain(toys, wide) {
  const one = new Group();
  const [red, dark] = [toys.paint("#b3122c", { rough: 0.75 }), toys.paint("#7d0c1f", { rough: 0.8 })];
  const each = 0.42;
  const folds = Math.ceil(wide / each) + 1;
  one.folds = folds;
  one.each = each;
  one.add(
    ...toys.pack(
      Array.from({ length: folds }, (_, n) => toys.rod(0.27, 9, n % 2 ? dark : red, [n * each, 0, n % 2 ? -0.12 : 0])),
      false,
    ),
  );
  return one;
}

function cup(toys) {
  const one = new Group();
  const gold = toys.paint(BRONZE, { metal: 1, rough: 0.2 });
  one.add(
    toys.turned("cup", [[0, 0], [0.16, 0], [0.16, 0.05], [0.04, 0.08], [0.04, 0.2], [0.14, 0.28], [0.19, 0.5], [0.17, 0.5], [0, 0.3]], gold), // prettier-ignore
    ...[-1, 1].map((side) => toys.ring(0.1, 0.02, gold, [side * 0.2, 0.38, 0])),
  );
  return one;
}

export function award({ d, toys, all, board, value, round, say, up, own }) {
  const { stage } = d;
  const place = value ?? 3;
  const [step, rise, deep] = up ? [1.08, 0.42, 1.1] : [1.75, 0.5, 1.3];
  const grey = [toys.paint("#8f9bb0", { rough: 0.35 }), toys.paint("#d9a92c", { rough: 0.3 }), toys.paint(BRONZE, { rough: 0.3 })];
  const podium = new Group();
  const highs = [rise * 1.75, rise * 2.5, rise];
  highs.forEach((high, n) => {
    const x = (n - 1) * step;
    podium.add(toys.brick(step - 0.03, high, deep, 0.05, grey[n], [x, high / 2, 0]));
    const number = toys.sign(String([2, 1, place][n]), rise * 0.78, toys.paint("#ffffff", { rough: 0.4 }));
    number.position.set(x, n === 2 ? high * 0.5 : high - rise * 0.62, deep / 2 + 0.04);
    podium.add(number);
  });
  const hero = pfeil(toys, own);
  // The medal hangs on a ribbon around its body.
  const medal = new Group();
  const [bronze, ribbon] = [toys.paint(BRONZE, { metal: 1, rough: 0.22, light: 1.3 }), toys.paint("#2f7bff", { rough: 0.5 })];
  const number = toys.sign(String(place), 0.22, toys.paint("#fff0d8", { rough: 0.4 }), { deep: 0.03 });
  number.position.set(0, -0.02, 0.05);
  medal.add(
    toys.rod(0.19, 0.05, bronze, [0, 0, 0], [PI / 2, 0, 0]),
    toys.ring(0.17, 0.018, bronze, [0, 0, 0.03]),
    number,
    ...[-1, 1].map((side) => toys.box(0.06, 0.3, 0.02, ribbon, [side * 0.15, 0.25, -0.03], [0, 0, -side * 0.6])),
  );
  hero.body.add(medal);
  const drapes = [-1, 1].map((side) => ({ side, one: curtain(toys, up ? 2.6 : 6.4) }));
  const beam = new Mesh(
    toys.keep("cone of light", () => new ConeGeometry(1, 1, 40, 1, true).translate(0, -0.5, 0)),
    toys.keep(
      "light of the cone",
      () => new MeshBasicMaterial({ color: "#fff3cf", transparent: true, opacity: 0.085, depthWrite: false, blending: AdditiveBlending, side: 2 }),
    ),
  );
  const scraps = ["#ffd23f", "#ff5d8f", "#4dd0a5"].slice(0, 3).map((color) => toys.box(0.15, 0.09, 0.01, toys.paint(color, { rough: 0.4, glow: 0.3 })));
  all.add(podium, hero, beam, ...scraps, ...drapes.map(({ one }) => one));
  const size = up ? 1 : 1.3;
  const z = 0.9;
  const spot = [step, FLOOR + rise, z];
  // What the second and the third time bring.
  let helper;
  let paper;
  let microphone;
  if (round === 2) {
    helper = pfeil(toys, { hair: "#2f7bff", hat: "top" });
    const cushion = new Group();
    const prize = cup(toys);
    prize.position.y = 0.16;
    prize.scale.setScalar(0.62);
    cushion.add(
      toys.ball(0.5, toys.paint("#7b2fd0", { rough: 0.7 }), [0, 0, 0], [1.1, 0.34, 0.8]),
      ...[-1, 1].map((side) => toys.ball(0.06, toys.paint("#ffc94d", { metal: 1, rough: 0.2 }), [side * 0.54, 0, 0.1])),
      prize,
    );
    cushion.position.set(0, 0.42, 0.74);
    helper.body.add(cushion);
    helper.prize = prize;
    all.add(helper);
  } else if (round > 2) {
    microphone = new Group();
    microphone.add(
      toys.rod(0.03, 1.45, toys.paint("#8f97a5", { metal: 1, rough: 0.25 }), [0, 0.72, 0]),
      toys.rod(0.24, 0.05, toys.paint("#17181d"), [0, 0.03, 0]),
      toys.ball(0.1, toys.paint("#3a4152", { metal: 0.7, rough: 0.4 }), [0, 1.5, 0], [1, 1.25, 1]),
    );
    paper = new Group();
    paper.sheet = toys.box(0.62, 1, 0.012, toys.paint("#fffdf2", { rough: 0.8 }), [0, -0.5, 0]);
    paper.roll = toys.rod(0.09, 0.62, toys.paint("#fffdf2", { rough: 0.8 }), [0, 0, 0], [0, 0, PI / 2]);
    paper.lines = Array.from({ length: 16 }, (_, n) =>
      toys.box(0.42 - (n % 3) * 0.07, 0.025, 0.004, toys.paint("#6a7184", { rough: 0.8 }), [0, -0.12 - n * 0.13, 0.01]),
    );
    paper.add(paper.sheet, paper.roll, ...paper.lines);
    all.add(microphone, paper);
  }
  const words = say("award_place", { n: place });
  const second = round === 1 ? say(place > 3 ? "award_more" : "award_3") : say(round === 2 ? "award_2nd" : "award_3rd");
  const home = stage.board.group;
  const span = up ? 1.15 : 3.4;
  return {
    long: 7,
    colors: ["#ff9d3c", "#b3122c"],
    seen: [
      [board, OPENS + 0.9, Infinity],
      [podium, OPENS + 0.9, Infinity],
      [hero, FOUND, Infinity],
      [beam],
      ...scraps.map((one) => [one]),
      ...drapes.map(({ one }) => [one]),
      ...(helper ? [[helper, MORE + 0.9, Infinity]] : []),
      ...(paper ? [[paper], [microphone, FOUND, Infinity]] : []),
    ],
    sounds: [
      [OPENS, "whoosh"],
      // Its boom comes after a short roll, just as the light finds the last one.
      [FOUND - 0.62, "drum"],
      [MEDAL, "tada"],
      [MEDAL + 0.35, "coin"],
      ...(round === 2 ? [[MORE + 0.95, "ding"]] : []),
      ...(round > 2 ? [[MORE, "rattle"], [MORE + 0.9, "thud", { volume: 0.5 }]] : []), // prettier-ignore
      [MORE + 1.1, round === 1 ? "aww" : "laugh"],
    ],
    camera: { from: [-0.2, 0.1, 12.6], to: [0, 0.05, 0], fov: 28 },
    high: { from: [-0.2, 0.1, 12.8], to: [0, 0.35, 0], fov: 28 },
    at(t) {
      home.visible = true;
      podium.position.set(0, FLOOR, z);
      // The curtain: its folds come together at both sides.
      const open = smooth(t, OPENS, OPENS + 1.2);
      drapes.forEach(({ one, side }) => {
        const edge = side * (up ? 2.35 : 6.3);
        one.scale.x = -side * mix(1, up ? 0.2 : 0.3, open);
        one.position.set(edge * (1 + open * (up ? 0.12 : 0.02)), 1.6 + wave(t, 6) * 0.02 * (1 - open), 3.1);
      });
      // The light looks for the winner first, and nobody is there.
      const found = smooth(t, FOUND - 0.25, FOUND);
      const looks = t < 1.75 ? mix(-step * 1.7, 0, smooth(t, 1.25, 1.55)) : mix(0, -step, smooth(t, 1.8, 2));
      const x = mix(looks, spot[0], found);
      const from = [up ? -0.6 : -1.6, 5.6, 2.4];
      const down = FLOOR + (found > 0.5 ? rise : rise * 2);
      const far = Math.hypot(from[0] - x, from[1] - down);
      beam.position.set(...from);
      beam.rotation.z = Math.atan2(x - from[0], from[1] - down);
      const wide = (up ? 0.62 : 0.95) * (far / 6);
      beam.scale.set(wide, far + 0.3, wide);
      beam.visible = t > OPENS + 0.7;
      // It waits there, is proud, and hops.
      const proud = t > MEDAL ? 1 : 0;
      const hop = proud ? Math.abs(wave(t - MEDAL, 6)) * 0.22 * (1 - smooth(t, MEDAL + 1.4, MEDAL + 2)) : 0;
      // Nobody has seen it before: it comes up out of its step with the light.
      hero.visible = t > FOUND - 0.25;
      hero.position.set(spot[0], spot[1] - (1 - out(t, FOUND - 0.25, FOUND + 0.12, 1.6)) * 1.9 * size + hop * size, spot[2]);
      hero.scale.setScalar(size);
      hero.rotation.y = -0.12;
      if (round > 2 && t > MORE - 0.1) {
        hero.arm(1, 0.3 + 0.2 * wave(t, 4), 0.7);
        hero.arm(0, 0.34, 0.95);
        hero.mouth(Math.abs(wave(t, 9)));
      } else {
        hero.both(proud ? 0.92 + 0.08 * wave(t, 14) : 0.1, 0.1);
        hero.mouth(proud && t < MEDAL + 1.2 ? 1 : 0);
      }
      hero.eyes.look(t < FOUND ? -0.6 : round === 2 && t > MORE ? -0.7 : 0, t < MEDAL && t > FOUND ? 0.8 : round === 2 && t > MORE ? -0.4 : 0.1);
      hero.press(hit(t, MEDAL + 0.32, 7) * 0.25);
      const comes = into(t, MEDAL, MEDAL + 0.32, 2);
      medal.visible = t > MEDAL;
      medal.position.set(0, mix(4.4, 0.4, comes), 0.4 + 0.02 * wave(t, 5));
      medal.rotation.z = hit(t, MEDAL + 0.32, 2.5) * wave(t, 11) * 0.35;
      if (helper) {
        const walk = out(t, MORE - 0.2, MORE + 0.9, 1.6);
        helper.position.set(mix(-span * 2.6, up ? -0.35 : -0.7, walk), FLOOR + Math.abs(wave(t, 12)) * 0.2 * (walk < 1 ? 1 : 0), z + 1.35);
        helper.scale.setScalar(size * 0.95);
        helper.rotation.y = mix(1.1, 0.35, smooth(t, MORE + 0.7, MORE + 1));
        helper.both(0.2, 0.95);
        helper.eyes.look(0.6, 0.6);
      }
      if (paper) {
        const rolls = into(t, MORE, MORE + 0.8, 1.7);
        const long = mix(0.2, up ? 2.1 : 2.2, rolls);
        paper.position.set(spot[0] - 0.46 * size, spot[1] + 0.8 * size, z + 0.72);
        paper.scale.setScalar(up ? 0.72 : 0.95);
        paper.sheet.scale.y = long;
        paper.sheet.position.y = -long / 2;
        paper.roll.position.set(0, -long, 0.05);
        paper.roll.rotation.x = long * 9;
        paper.lines.forEach((one, n) => (one.visible = 0.2 + n * 0.13 < long));
        paper.visible = t > MORE - 0.15;
        microphone.position.set(spot[0] + 0.52 * size, spot[1], z + 0.55);
        microphone.scale.setScalar(size * 0.78);
      }
      // The confetti: all of it.
      scraps.forEach((one, n) => {
        const since = t - MEDAL - 0.5 - n * 0.55;
        one.visible = n < round && since > 0;
        one.position.set(spot[0] + [-0.75, 0.6, -0.1][n] + wave(since, 2.6, n) * 0.35, 3.4 - since * 1.75, z + 0.9);
        one.rotation.set(since * 4, since * 2.3, since * 3);
      });
      const near = smooth(t, FOUND - 0.2, MEDAL + 0.6);
      const title = t > FOUND + 0.1 ? { text: words, color: "#ffb45e", ...(t > MEDAL + 0.3 ? { below: second } : {}) } : null;
      return {
        title,
        ...(up
          ? { from: [-0.2, 0.1, mix(12.8, 11.8, near)], to: [0, mix(0.35, 0.3, near), 0] }
          : { from: [mix(-0.4, 0.5, near), 0.1, mix(12.6, 11, near)], to: [mix(0, 0.75, near), mix(-0.3, -1.4, near), 0] }),
        light: {
          cool: 0,
          key: mix(1.4, 4.6, found),
          keyWide: 0.5,
          env: mix(0.16, 0.45, found),
          rim: 0.8,
          wall: mix(0.1, 0.4, found),
          tubes: mix(0.15, 0.8, found),
          beams: 0.12,
          burst: 0,
          people: mix(0.2, 0.7, found),
          wild: 0.1,
          exposure: 1,
        },
        shake: 0.3 * hit(t, FOUND, 8) + 0.4 * hit(t, MEDAL + 0.32, 9),
      };
    },
  };
}
