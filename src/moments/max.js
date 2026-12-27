/*
 * One hundred and eighty: the summit. Three ways up, and the second and the third of a match get more of everything.
 */
import { wallWords } from "../engine/arena.js";
import { across, beside, clamp, FLOOR, hit, into, jets, mix, out, PLATE, smooth, span } from "./kit.js";

// The three darts as they are, and where the middle of them lies.
const spot = (darts) => {
  const known = darts.filter((dart) => dart.x !== null && dart.x !== undefined);
  if (!known.length) return [0, 0.606];
  return [known.reduce((sum, dart) => sum + dart.x, 0) / known.length, known.reduce((sum, dart) => sum + dart.y, 0) / known.length];
};

export function max(d, { darts, name, color, count = 1, version = 0, record = null }) {
  const { stage, set, desk } = d;
  const { view, board } = stage;
  // 0: the number falls behind the third dart. 1: one, eight, nought, each with its own stroke. 2: time stands still around the darts.
  const style = version % 3;
  // On an upright screen the board stands above the number, both as wide as the picture.
  const { tall } = d;
  const BACK = mix(13.6, 13, tall);
  const gold = set.word("180", "gold", { deep: 0.42, edge: 0.045, space: 0.02 }).fill(Math.min(6.4, across(d, BACK - 2.1)), 2.3, tall);
  const { size, rise } = gold;
  stage.props.add(gold.group);
  const big = mix(1.22, Math.min(1.3, across(d, BACK + 0.6) / 3.24), tall);
  const up = mix(1.02, 1.95, tall);
  board.group.position.set(0, up, -0.6);
  board.group.scale.setScalar(big);
  const [x, y] = spot(darts);
  const at = [x * big, up + y * big, -0.6];
  d.pose(darts, color, 2);
  desk.colors("#ffa51f", d.theme.second, true);
  set.colors("#ffb52e", "#fff4d6", color, "#ffd98a");
  board.glow({ T20: [3.2, 1.5, 0.3, 1] });
  wallWords(stage.wall, record ?? "180", "#ffb63d");
  const LAND = [0.98, 1.52, 1.78][style];
  const lands = [
    [LAND, LAND + 0.012, LAND + 0.024],
    [0.56, 1.04, LAND],
    [LAND, LAND, LAND],
  ][style];
  set.fire.set(
    beside(d, [
      [-4.6, -1.6, LAND],
      [4.6, -1.6, LAND + 0.03],
      [-3.1, -3.2, LAND + 0.13],
      [3.1, -3.2, LAND + 0.16],
      ...(count > 1
        ? [
            [-6, 0.4, LAND + 0.55],
            [6, 0.4, LAND + 0.6],
          ]
        : []),
      ...(count > 2
        ? [
            [-4.6, -1.6, LAND + 1.5],
            [4.6, -1.6, LAND + 1.5],
          ]
        : []),
    ]),
  );
  return {
    show: [...gold.letters.map((of, n) => ({ of, from: lands[n] })), { ...board.whole, from: LAND }],
    long: 6.4 + (count - 1) * 0.8,
    sounds: [[0.1, "dart1"], [LAND - 0.86, "rise"], ...(style === 1 ? lands.slice(0, 2).map((at) => [at, "boom"]) : []), [LAND, `max${["", 2, 3][style]}`]],
    at(t) {
      // The third dart, from so close that one hears it.
      d.fly(2, darts[2] ?? { bed: "T20", x: 0.03, y: 0.6 }, { part: clamp(t / 0.13), after: Math.max(0, t - 0.13), near: true });
      const pull = style === 0 ? into(t, 0.3, LAND, 2.2) : style === 1 ? (t < 0.32 ? 0 : 1) : into(t, LAND - 0.3, LAND, 2);
      const after = t - LAND;
      const drift = after > 0 ? after : 0;
      const close = [at[0] + (0.62 - t * 0.35) * mix(1, 0.35, tall), at[1] - mix(0.42, 0.8, tall) + t * 0.1, 1.15 - t * 0.12];
      const middle = mix(0.62, 0.72, tall);
      const far = [
        Math.sin(drift * 0.24 + 0.12) * mix(3.1, 1.1, tall) * (after > 0 ? out(after, 0, 1.4, 2) : 0),
        0.35 + drift * 0.17,
        BACK - 1.4 + 1.4 * out(after, 0, 0.7) - drift * 0.18,
      ];
      const people = after > 1.75 && after < 3.5;
      view.from.set(mix(close[0], far[0], pull), mix(close[1], far[1], pull), mix(close[2], far[2], pull));
      view.to.set(mix(at[0] - 0.05, 0, pull), mix(at[1] - 0.02, middle + drift * 0.02, pull), mix(at[2], 0, pull));
      view.low = PLATE * tall * pull;
      view.fov = mix(34, 27, pull) + 5 * hit(t, LAND, 5);
      view.roll = mix(-0.12, 0, pull) + Math.sin(drift * 0.4) * 0.012;
      if (style === 1 && t > 0.32 && after < 0) {
        // Close to the floor, from one stroke to the next.
        const n = t < lands[0] + 0.24 ? 0 : t < lands[1] + 0.24 ? 1 : 2;
        const own = t - (n ? lands[n - 1] + 0.24 : 0.32);
        const x1 = (n - 1) * size * 0.78;
        view.shot = n + 1;
        view.from.set(x1 + ((n - 1) * 1.6 + own * 0.5) * mix(1, 0.3, tall), -1.2, mix(7.4, 6.4, tall));
        view.to.set(x1 * 0.7, mix(-0.5, 0.1, tall), 1.6);
        view.fov = 34;
        view.roll = (n - 1) * -0.06;
      } else if (style === 2 && pull < 1) {
        // Around the darts, in time that hardly moves.
        const turn = mix(-0.95, 0.95, smooth(t, 0.1, LAND));
        const near = [at[0] + Math.sin(turn) * 1.35, at[1] - 0.12 + t * 0.08, at[2] + 0.28 + Math.cos(turn) * 1.25];
        view.from.set(mix(near[0], far[0], pull), mix(near[1], far[1], pull), mix(near[2], far[2], pull));
        view.to.set(mix(at[0], 0, pull), mix(at[1], middle, pull), mix(at[2] + 0.3, 0, pull));
        view.fov = mix(36, 27, pull);
        view.roll = turn * 0.12 * (1 - pull);
      }
      if (people) {
        // From the middle of the crowd.
        // From the middle of the people; on an upright screen from above them, where they would hide the number.
        const k = after - 1.75;
        view.shot = 4;
        view.from.set((1.5 - k * 0.5) * mix(1, 0.5, tall), mix(-1.3 + k * 0.06, 1.7 + k * 0.1, tall), mix(16.4, BACK, tall) - k * 0.3);
        view.to.set(0.1, mix(0.75, 0.55, tall), 0);
        view.fov = 27;
      } else if (after >= 3.5) {
        const k = after - 3.5;
        const turn = (0.62 - k * 0.2) * mix(1, 0.5, tall);
        view.shot = 5;
        view.from.set(Math.sin(turn) * 10.5, -0.7 + k * 0.12, 2.1 + Math.cos(turn) * 9.2);
        view.to.set(0, mix(-0.15, 0.75, tall), mix(1.6, 0.6, tall));
        view.fov = mix(24, 30, tall);
        view.roll = -0.03 + k * 0.01;
      }
      view.shake = 0.5 * hit(t, 0.13, 9) + 2.6 * hit(t, LAND, 4.2) + (style === 1 ? 1.4 * (hit(t, lands[0], 6) + hit(t, lands[1], 6)) : 0);
      // The number falls out of the roof, letter by letter in a breath.
      gold.letters.forEach((one, n) => {
        const start = lands[n] - 0.35 + (style === 1 ? 0.06 : n * 0.03);
        const fall = into(t, start, lands[n], 2.4);
        const ring = hit(t, lands[n], 7) * Math.sin(Math.max(0, t - lands[n]) * 34 + n);
        one.position.y = mix(9, 0, fall) / rise + ring * 0.012;
        one.rotation.set((1 - fall) * -0.9 + ring * 0.018, (1 - fall) * (n - 1) * 0.5, 0);
        one.visible = t > start - 0.05;
      });
      gold.group.position.set(0, FLOOR, 2.1);
      set.metals.shine(1.1 + drift * 0.42 + pull);
      // Light: dark while it falls, everything at once when it lands.
      desk.cue(t < LAND - 0.1 ? "leg" : "party", {
        pace: t < LAND ? 7 : 16,
        more:
          t < LAND - 0.1
            ? { key: 7, keyWide: 0.4, close: 0.6, dark: 0.75, spot: 0, exposure: 1, env: 0.5, split: 0.004 }
            : { exposure: 1, env: 0.4, key: 6, keyWide: 0.5, split: 0.0022, words: 0.6, wild: 1 },
        mode: after < 1.75 ? "up" : after < 3.5 ? "people" : "cross",
      });
      desk.kick = hit(t, LAND, 5);
      const { set: film } = stage.film;
      stage.tubes.uniforms.kick.value = 2.4 * hit(t, LAND, 1.7);
      film.shock.value = [0.5, 0.36, 0.05 + out(after, 0, 0.62, 2) * 1.3, after > 0 && after < 0.62 ? 0.055 * (1 - after / 0.62) : 0];
      film.shock2.value = t > 0.13 && t < 0.5 ? [0.5, 0.52, (t - 0.13) * 2.2, 0.03 * (1 - (t - 0.13) / 0.37)] : [0, 0, 0, 0];
      stage.floor.uniforms.wave.value = [0, 1.6, Math.max(0, after) * 9, after > 0 ? 2.6 * Math.exp(-after * 2) : 0];
      board.crown.uniforms.hit.value = [0, t < LAND ? t - 0.13 : (t - LAND) % 0.95, 1.6, 0.12 * smooth(t, LAND, LAND + 0.2)];
      desk.white = 0.32 * hit(t, LAND, 9);
      set.rays.uniforms.color.value.set("#7aa2ff");
      set.rays.set(0, 0.9, -1.4, 17, 0.2 * smooth(t, LAND, LAND + 0.25) * (1 - 0.45 * span(t, 2, 4)), out(after, 0, 0.8));
      const step = style === 1 && t < LAND ? (t >= lands[1] ? 1 : t >= lands[0] ? 0 : -1) : -1;
      if (step >= 0)
        set.sparks
          .burst((step - 1) * size * 0.8, FLOOR + 0.05, 2.3, { fast: 8, wide: 1.4, fall: 7, life: 0.8, way: [0, 0.7, 0.4], size: 1.1 })
          .at(t - lands[step]);
      else if (t < LAND)
        set.sparks
          .burst(at[0], at[1], at[2] + 0.06, { fast: 3.6, wide: 1.1, fall: style === 2 ? 0.5 : 3, life: 0.7, size: 0.7 })
          .at((t - 0.13) * (style === 2 ? 0.2 : 1));
      else set.sparks.burst(0, FLOOR + 0.1, 2.3, { fast: 11, wide: 1.5, fall: 7, life: 1.5, way: [0, 0.8, 0.35], size: 1.5 }).at(after);
      set.smoke.uniforms.from.value.set(0, FLOOR, 2.2);
      set.smoke.at(after);
      set.fire.at(t);
      set.paper.at(after - 0.02);
      set.more
        .fountain(
          jets(d, [
            [-5.6, FLOOR, 0.4],
            [5.6, FLOOR, 0.4],
            [-7, FLOOR, -2.4],
            [7, FLOOR, -2.4],
          ]),
          { long: 2.4 + count, fast: 9.5 },
        )
        .at(after - 0.28);
      if (count > 1 || style === 2 || record) set.rain.at(after - 0.9);
      if (after > 0.7) d.titles.third("max", name, color, [count > 1 ? `${count} × 180` : d.say.max], record);
    },
    end() {
      gold.group.removeFromParent();
    },
  };
}
