/*
 * "Your 180": the best visit of the match gets the show of a real one, whatever it was worth. At the height of it everything stops,
 * even the paper in the air, and a star falls beside the number, with its footnote. Then the number falls over, and what it really
 * was stands there, small and proud.
 */
import { Box3, Group } from "three";
import { pfeil } from "../../engine/cast.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";
import { max } from "../max.js";

// When the number lands, when time stops, and when the number falls over, in seconds.
const [LANDS, STOPS, FALLS] = [0.98, 2.3, 4.5];
const STAR = 0.42; // seconds from the stop to the first star, and between two of them
const PLACE = 2.1; // how far in front the number stands
const NOBODY = { third() {}, loud() {}, show() {}, off() {} };

function star(toys) {
  const one = new Group();
  const [red, white] = [toys.paint("#ff2f45", { rough: 0.2, glow: 0.16 }), toys.paint("#ffffff", { rough: 0.35 })];
  for (let n = 0; n < 3; n += 1) {
    const turn = [0, 0, (n * Math.PI) / 3];
    one.add(toys.pill(0.135, 0.98, red, [0, 0, 0.06], turn), toys.pill(0.2, 0.98, white, [0, 0, -0.08], turn));
  }
  return one;
}

export function hundred({ d, toys, all, board, darts, color, name, value, points, round, say, up, own }) {
  const { stage, set, desk } = d;
  // The show is the real one, only without its plate.
  const show = max(Object.create(d, { titles: { value: NOBODY } }), { darts, name, color, count: 1, version: 0 });
  const letters = show.show.slice(0, 3).map(({ of }) => of);
  const gold = letters[0].parent;
  gold.position.set(0, FLOOR, PLACE);
  gold.updateMatrixWorld(true);
  const box = new Box3();
  for (const one of letters) box.expandByObject(one);
  // More stars are smaller, and stand closer.
  const size = [1.3, 0.9, 0.72][round - 1] * (up ? 0.6 : 1);
  const stars = new Group();
  stars.position.set(0, FLOOR, PLACE);
  const list = Array.from({ length: round }, (_, n) => {
    const one = star(toys);
    one.at = [box.max.x + size * ((up ? -0.35 : 0.34) + (n - (up ? round - 1 : 0)) * 1.12), box.max.y - FLOOR + size * (up ? 0.85 : 0.1)];
    one.scale.setScalar(size);
    stars.add(one);
    return one;
  });
  // What it really was.
  const real = set.word(String(value ?? points ?? 60), "gold", { deep: 0.5, edge: 0.05 }).fill(up ? 1.5 : 2.1, up ? 1 : 1.25, 0);
  const hero = pfeil(toys, own);
  const little = new Group();
  little.add(real.group, hero);
  // It stands on the one that fell, as on a stage of its own.
  hero.position.set(up ? 1.05 : 1.55, 0, 0.1);
  little.position.set(up ? -0.4 : -0.6, FLOOR + 0.4, 1.35);
  all.add(stars, little);
  const starAt = (n) => STOPS + STAR * (n + 1);
  const flat = FALLS + 0.42;
  return {
    long: 7.4,
    // On a wide screen the title is one large line, and the number stands above it.
    ...(up ? {} : { low: 0.26 }),
    seen: [...letters.map((one) => [one, LANDS, FALLS]), [board, LANDS], ...list.map((one, n) => [one, starAt(n), FALLS]), [stars], [little, flat + 0.35]],
    sounds: [
      [0.1, "dart1"],
      [LANDS - 0.86, "rise"],
      [LANDS, "max", { until: STOPS }],
      [STOPS, "squeak"],
      ...list.map((_, n) => [starAt(n), "boing"]),
      [starAt(round - 1) + 0.25, "laugh"],
      [FALLS, "whoosh"],
      [flat, "boom"],
      [flat + 0.35, "pop"],
      [flat + 0.6, "tada"],
    ],
    at(t) {
      // Time goes on as slow as honey while everybody looks at the star.
      const stopped = t > STOPS && t < FALLS;
      const own1 = t < STOPS ? t : STOPS + Math.min(t - STOPS, FALLS - STOPS) * 0.03 + Math.max(0, t - FALLS) * 0.5;
      show.at(Math.min(own1, 2.7));
      const { view } = stage;
      const { x, y, z } = view.from;
      const close = smooth(t, STOPS, STOPS + 0.3) * (1 - smooth(t, FALLS - 0.1, FALLS + 0.3));
      const after = smooth(t, FALLS, flat + 0.3);
      const from = [mix(mix(x, 0.4, close), 0, after), mix(mix(y, 0.2, close), 0.5, after), mix(z - close * (up ? 0.6 : 1.6), up ? 12.2 : 12.4, after)];
      const to = [mix(view.to.x + close * (up ? 0.1 : 0.8), 0, after), mix(mix(view.to.y, up ? 0.5 : -0.5, close), up ? -0.35 : -1.75, after), 0];
      if (t > FALLS) set.paper.at(own1 - LANDS + (t - FALLS) * 0.5);
      list.forEach((one, n) => {
        const at = starAt(n);
        const down = land(t, at - 0.28, at + 0.2, 0.1);
        const ring = hit(t, at, 5) * Math.sin((t - at) * 26);
        one.visible = t > at - 0.28;
        one.position.set(one.at[0], mix(6, one.at[1], down) + ring * 0.05, 0.35);
        one.rotation.set(0, (1 - clamp(down)) * 5, (1 - clamp(down)) * -2 + ring * 0.18);
        one.scale.setScalar(size * (1 + ring * 0.12));
      });
      // It falls onto its back, as a house of cards does.
      const tip = into(t, FALLS, flat, 2.4) * (Math.PI / 2 - 0.03) - hit(t, flat, 7) * Math.abs(Math.sin((t - flat) * 16)) * 0.08;
      gold.rotation.x = stars.rotation.x =
        -Math.max(0, tip) + (t > STOPS && t < FALLS ? hit(t, starAt(round - 1), 4) * Math.sin((t - starAt(round - 1)) * 20) * 0.03 : 0);
      const pops = land(t, flat + 0.3, flat + 0.62, 0.2);
      little.visible = t > flat + 0.3;
      little.scale.setScalar(Math.max(0.01, pops));
      hero.both(0.95 + Math.sin(t * 13) * 0.12, 0);
      hero.position.y = Math.abs(Math.sin(t * 7)) * 0.16;
      hero.mouth(1);
      hero.eyes.look(0, 0.2);
      desk.kick = t < STOPS ? desk.kick : hit(t, flat, 5);
      if (t > flat) stage.floor.uniforms.wave.value = [0, 1.6, (t - flat) * 9, 1.8 * Math.exp(-(t - flat) * 2)];
      if (stopped) stage.film.set.shock.value = [0, 0, 0, 0];
      const title =
        t < STOPS
          ? t > LANDS + 0.35
            ? { text: name }
            : null
          : t < starAt(0)
            ? null
            : t < flat + 0.4
              ? { text: say(`hundred_${round}`), color: "#ff5468" }
              : { text: say("hundred_best"), color: "#ffc94d" };
      return {
        ...{ from, to, fov: view.fov, roll: view.roll * (1 - close), title },
        cue: t < LANDS - 0.1 || stopped ? "leg" : "party",
        light:
          t < LANDS - 0.1
            ? { key: 7, keyWide: 0.4, close: 0.6, dark: 0.75, spot: 0, exposure: 1, env: 0.5, wall: 0.1, tubes: 0.12, beams: 0.12, people: 0.16 }
            : stopped
              ? { key: 4.4, keyWide: 0.5, close: 0, exposure: 1.02, env: 0.6, wall: 0.16, words: 0.5, tubes: 0.1, beams: 0.06, people: 0.3, wild: 0, burst: 0 }
              : { exposure: 1, env: 0.4, key: 6, keyWide: 0.5, words: t < STOPS ? 0.6 : 0.15, wild: 1, people: 1.2, wall: 0.55, tubes: 1.4, beams: 0.8 },
        shake: t < STOPS ? view.shake : 0.6 * list.reduce((sum, _, n) => sum + hit(t, starAt(n), 8), 0) + 2.4 * hit(t, flat, 5),
      };
    },
    end() {
      show.end();
    },
  };
}
