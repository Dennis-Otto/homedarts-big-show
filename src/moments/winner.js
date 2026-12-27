/*
 * The match: the name of the winner in gold, as high as the hall lets it be. First the hit, in the dark in which
 * everybody held their breath; then the name comes up letter by letter; then the hall stands on its head; and
 * at last the light goes home.
 */
import { wallWords } from "../engine/arena.js";
import { encore } from "./encore.js";
import { across, beside, clamp, FLOOR, hit, into, jets, mix, out, PLATE, smooth, span } from "./kit.js";

export function winner(d, { darts, names, color, line = "", record = null, guests = [], own = {} }) {
  const { stage, set, desk } = d;
  const { view, board } = stage;
  const { tall } = d;
  const BACK = 13.2;
  // Two names stand on two lines, and a long one breaks at its space.
  const lines = names.length > 1 ? names.slice(0, 2) : linesOf(names[0]);
  const words = lines.map((line) => set.word(line.toLocaleUpperCase(), "gold", { deep: 0.36, edge: 0.04 }));
  const widest = words.reduce((one, two) => (two.width > one.width ? two : one));
  const { size, rise } = widest.fill(Math.min(8.6, across(d, BACK - 2.6)), lines.length > 1 ? 1.45 : 2.25, tall);
  words.forEach((word, n) => {
    word.group.scale.set(size, rise, size);
    word.group.position.set(0, FLOOR + (words.length - 1 - n) * rise * 1.1, 1.6 - n * 0.12);
    stage.props.add(word.group);
  });
  const all = words.flatMap((word) => word.letters);
  const top = FLOOR + rise * (1 + (words.length - 1) * 1.1);
  const wheel = mix(1.05, Math.min(1.28, across(d, BACK + 2.6) / 3.24), tall);
  board.group.position.set(0, Math.max(mix(1.35, 1.9, tall), top + 0.95 * wheel), -2.6);
  board.group.scale.setScalar(wheel);
  d.pose(darts, color, 3);
  const last = darts.length - 1;
  desk.colors("#ffa51f", d.theme.second, true);
  set.colors("#ffb52e", "#fff4d6", color, "#ffd98a");
  wallWords(stage.wall, lines.join(" "), "#ffb63d");
  board.glow({});
  const HIT = 0.14;
  const FIRST = 0.95;
  const step = Math.min(0.2, 1.5 / all.length);
  const DONE = FIRST + step * all.length + 0.25;
  set.fire.set(
    beside(d, [
      [-5.4, -1, DONE],
      [5.4, -1, DONE + 0.04],
      [-3.8, -3.4, DONE + 0.16],
      [3.8, -3.4, DONE + 0.2],
      [-5.4, -1, DONE + 2.4],
      [5.4, -1, DONE + 2.44],
      [-3.8, -3.4, DONE + 2.6],
      [3.8, -3.4, DONE + 2.64],
    ]),
  );
  const at = board.group.position;
  const spot = darts[last]?.x === null || !darts[last] ? [0, 0] : [darts[last].x, darts[last].y];
  // The hymn has its last chord 6.7 s after the name is complete: there they bow.
  const CURTAIN = DONE + 4.35;
  // On an upright screen the figures stand on the name, before the board: so there is room for them and for every letter.
  const cast = encore(d, { guests, color, own, at: tall > 0.5 ? [top, 1.75] : [FLOOR, 3.5] });
  return {
    show: [
      ...all.map((of, n) => ({ of, from: FIRST + n * step - 0.04 })),
      { ...board.whole, round: 1.4, from: FIRST - 0.05, to: DONE + 0.3 },
      { ...board.whole, from: DONE + 0.3, to: tall > 0.5 ? Infinity : CURTAIN },
      ...cast.show.map(({ of, from }) => ({ of, from: from + CURTAIN })),
    ],
    sounds: [[HIT, "dart2"], [HIT, "boom"], ...all.map((_, n) => [FIRST + n * step, "boom", { volume: 0.4 + (0.3 * n) / all.length }]), [DONE - 0.04, "win"]],
    long: DONE + 11.8,
    done: DONE,
    letters: all.length,
    at(t) {
      const start = t < FIRST - 0.05;
      const [bx, by] = [at.x + spot[0] * wheel, at.y + spot[1] * wheel];
      if (darts[last]) d.fly(last, darts[last], { part: clamp(t / HIT), after: Math.max(0, t - HIT), near: true });
      const after = t - DONE;
      const drift = Math.max(0, after);
      if (start) {
        view.shot = 1;
        view.from.set(bx + (0.5 - t * 0.2) * mix(1, 0.4, tall), by - mix(0.35, 0.6, tall), at.z + 1.35 + 0.5 * out(t, HIT, FIRST));
        view.to.set(bx, by, at.z);
        view.fov = 34;
        view.roll = -0.1 + t * 0.05;
      } else {
        // Along the letters as they come, then up and back.
        const k = smooth(t, FIRST, DONE + 0.35);
        const turn = (mix(-0.75, 0.0, k) + Math.sin(drift * 0.2) * 0.3) * mix(1, 0.4, tall);
        const far = mix(6.4, BACK, out(t, DONE - 0.5, DONE + 1.6, 2.4)) - drift * 0.1;
        view.from.set(Math.sin(turn) * far, mix(-1.2, 0.25, k) + drift * 0.13, 1.6 + Math.cos(turn) * far);
        view.to.set(mix(-1.5 * mix(1, 0.2, tall), 0, k), mix(mix(-0.8, 0.2, tall), mix(0.12, 0.45, tall), k), mix(1.6, 0, k));
        view.low = PLATE * tall * k;
        view.fov = mix(34, 27, k) + 4 * hit(t, DONE, 4);
        view.roll = mix(-0.07, 0, k) + Math.sin(drift * 0.3) * 0.01;
      }
      let shake = 0.6 * hit(t, HIT, 8) + 1.8 * hit(t, DONE, 3.4);
      all.forEach((one, n) => {
        const when = FIRST + n * step;
        const k = into(t, when - 0.26, when, 2.2);
        const ring = hit(t, when, 7) * Math.sin(Math.max(0, t - when) * 36);
        one.visible = t > when - 0.26;
        one.position.y = (1 - k) * (6 / rise) + ring * 0.02 + 0.028 * hit(t, DONE, 5) * Math.sin(t * 40 + n);
        one.rotation.set(-(1 - k) * 0.8 + ring * 0.03, (1 - k) * 0.7, 0);
        shake += 0.55 * hit(t, when, 9);
      });
      view.shake = shake;
      set.metals.shine(0.6 + t * 0.34);
      const party = t > DONE - 0.05;
      const bows = smooth(t, CURTAIN, CURTAIN + 1.4);
      const home = smooth(t, DONE + 9.6, DONE + 11.6);
      if (bows > 0) {
        // Down to the figures, with the name behind them.
        view.from.set(mix(view.from.x, 0.9 - (t - CURTAIN) * 0.12, bows), mix(view.from.y, mix(-0.75, 0.1, tall), bows), mix(view.from.z, 11.4, bows));
        view.to.set(0, mix(view.to.y, mix(lines.length > 1 ? 0.1 : -0.45, 0.3, tall), bows), mix(view.to.z, 2.4, bows));
        view.low = mix(PLATE, 0.06, bows) * tall;
        view.fov = mix(view.fov, 26, bows);
      }
      cast.at(t - CURTAIN);
      desk.cue(start ? "match" : party ? "party" : "leg", {
        pace: party ? (home > 0 ? 1.4 : 14) : 9,
        more: start
          ? { spot: 0, keyWide: 0.3, dark: 0.8, exposure: 1 }
          : party
            ? {
                env: mix(0.42, 0.3, home),
                words: mix(0.5, 0, home),
                beams: mix(0.85, 0.12, home),
                wall: mix(0.55, 0.1, home),
                tubes: mix(1.5, 0.15, home),
                people: mix(1.3, 0.12, home),
                wild: mix(1, 0.1, home),
                fog: mix(0.4, 0.2, home),
                rings: mix(1.6, 0.5, home),
              }
            : { key: 5, keyWide: 0.4, close: 0, env: 0.5, dark: 0.35, people: 0.3, wild: 0.4, beams: 0.3, tubes: 0.3 },
        mode: after < 2 ? "up" : after < 4.4 ? "people" : "cross",
      });
      desk.white = 0.22 * hit(t, HIT, 10) + 0.3 * hit(t, DONE, 8);
      stage.tubes.uniforms.kick.value = 2.2 * hit(t, DONE, 1.6);
      const { set: film } = stage.film;
      film.shock.value = [0.5, 0.4, 0.05 + out(after, 0, 0.7, 2) * 1.3, after > 0 && after < 0.7 ? 0.05 * (1 - after / 0.7) : 0];
      film.shock2.value = t > HIT && t < 0.55 ? [0.5, 0.5, (t - HIT) * 2, 0.035 * (1 - (t - HIT) / 0.41)] : [0, 0, 0, 0];
      stage.floor.uniforms.wave.value = [0, 1.6, drift * 9, after > 0 ? 2.6 * Math.exp(-after * 2) : 0];
      board.crown.uniforms.hit.value = [0, t < DONE ? Math.max(0, t - HIT) : after % 0.95, 1.5, 0.1 * smooth(t, DONE, DONE + 0.3) * (1 - home)];
      set.rays.uniforms.color.value.set("#7aa2ff");
      set.rays.set(0, at.y - 0.5, -3.4, 19, 0.2 * smooth(t, DONE, DONE + 0.3) * (1 - home), out(after, 0, 0.9));
      if (start) set.sparks.burst(bx, by, at.z + 0.06, { fast: 4, wide: 1.1, fall: 3, life: 0.8, size: 0.7 }).at(t - HIT);
      else {
        // Each letter strikes sparks out of the floor.
        const n = Math.min(all.length - 1, Math.max(0, Math.floor((t - FIRST) / step)));
        const letter = all[n];
        const word = words.find((one) => one.letters.includes(letter));
        if (t < DONE)
          set.sparks
            .burst(letter.position.x * size, word.group.position.y + 0.05, 2, { fast: 6, wide: 1.2, fall: 7, life: 0.7, way: [0, 0.7, 0.6] })
            .at(t - (FIRST + n * step));
        else set.sparks.burst(0, FLOOR + 0.1, 2.2, { fast: 12, wide: 1.6, fall: 7, life: 1.5, way: [0, 0.8, 0.3], size: 1.4 }).at(after);
      }
      set.smoke.uniforms.from.value.set(0, FLOOR, 1.9);
      set.smoke.at(after);
      set.fire.at(t);
      set.paper.at(after - 0.03);
      set.rain.at(after - 1.1);
      set.more
        .fountain(
          jets(d, [
            [-6.4, FLOOR, 0.6],
            [6.4, FLOOR, 0.6],
            [-7.6, FLOOR, -2.2],
            [7.6, FLOOR, -2.2],
            [-4.6, FLOOR, -4],
            [4.6, FLOOR, -4],
          ]),
          { long: 5.2, fast: 10 },
        )
        .at(after - 0.2);
      void span;
      if (after > 4.2) d.titles.off();
      else if (after > 1.2) d.titles.third("winner", d.say.winner, "#ffb52e", [line], record);
    },
    end() {
      for (const word of words) word.group.removeFromParent();
      cast.end();
    },
  };
}

function linesOf(name) {
  const text = String(name).trim();
  const parts = text.split(/[\s-]+/);
  if ([...text].length < 11 || parts.length < 2) return [text];
  let best = [text, ""];
  let most = Infinity;
  for (let n = 1; n < parts.length; n += 1) {
    const [a, b] = [parts.slice(0, n).join(" "), parts.slice(n).join(" ")];
    if (Math.max(a.length, b.length) < most) {
      most = Math.max(a.length, b.length);
      best = [a, b];
    }
  }
  return best;
}
