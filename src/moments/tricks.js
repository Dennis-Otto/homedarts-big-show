/*
 * The stage of the small surprises: a bright hall, the board behind, the title in front, and people who have fun. One in
 * twenty comes in gold, with a fanfare.
 */
import { Group } from "three";
import { hit, TITLE } from "./kit.js";
import { TRICKS } from "./toys.js";

export const LIGHT = {
  cool: 0.5,
  key: 3.6,
  keyWide: 0.55,
  env: 0.5,
  rim: 1.1,
  beams: 0.5,
  burst: 0.2,
  wall: 0.6,
  tubes: 0.9,
  people: 0.9,
  wild: 0.6,
  edge: 0.65,
  exposure: 1.05,
};
export const CAMERA = { from: [-0.6, -0.2, 12.4], to: [0, 0.12, 0], fov: 28 };
export const HIGH = { from: [-0.3, 0, 12.6], to: [0, 0.35, 0], fov: 28 };

// The board behind the stage. On an upright screen the things of a surprise stand before it and above each other.
export function setBoard({ tall, stage: { board } }) {
  const up = tall > 0.5;
  board.group.position.set(0, up ? 1.35 : 1, -0.8);
  board.group.rotation.set(0, 0, 0);
  board.group.scale.setScalar(up ? 1.06 : 1.16);
  board.glow({});
  return up;
}

// Everything on the stage counts all the time, and so does the board with what it wears, but for what a surprise says otherwise in
// `seen`: [thing, from, to], or a thing alone that may leave the picture, such as a cloud.
export function showOf(board, guests, all, seen = []) {
  const said = new Set(seen.map(([one]) => one));
  return [
    ...[board.group, ...guests, ...all.children].filter((one) => !said.has(one)).map((of) => ({ of })),
    ...seen.filter((one) => one.length > 1).map(([of, since, until = Infinity]) => ({ of, from: since, to: until })),
  ].map((one) => (one.of === board.group ? { ...one, ...board.whole } : one));
}

export function trick(
  d,
  { trick: name, darts, color, title = "", by = "", golden = false, value = null, dice = 0, times = 1, mood = "cheer", own = { hair: color } },
) {
  const { stage, set, desk, toys } = d;
  const { view, board } = stage;
  toys.golden = golden;
  const up = setBoard(d);
  d.pose(darts, color, 3);
  const all = new Group();
  const guests = [];
  const on = (group, ...list) => {
    group.add(...list);
    guests.push(...list);
  };
  const make = TRICKS[name] ?? TRICKS.surprise;
  const made = make({
    d,
    toys,
    all,
    on,
    board: board.group,
    darts,
    color,
    value,
    times,
    own,
    up,
    v: dice,
    title2: title.replace(/[!¡]/g, "").toLocaleUpperCase(),
  });
  stage.props.add(all);
  desk.colors(...(golden ? ["#ffa51f", "#6b3a00"] : (made.colors ?? [color, d.theme.second])), true);
  set.colors(golden ? "#ffb52e" : color, "#ffffff", "#ffd23f", golden ? "#ff9d14" : d.theme.second);
  const { from, to, fov } = (up ? made.high : made.camera) ?? (up ? HIGH : CAMERA);
  const show = showOf(board, guests, all, made.seen);
  // The title is there from 0.3 on, below them.
  const low = up ? TITLE + 0.07 * (d.titles.linesOf(title).length - 1) : 0.12;
  // Every second version comes from the other side.
  const side = dice >= 0.5 ? -1 : 1;
  const more = { ...LIGHT, ...made.light };
  desk.cue("party", { pace: 30, more, mode: "fan" });
  desk.jump();
  // People laugh with you, or are glad with you.
  const sounds = [...(made.sounds ?? [])];
  if (!sounds.some(([, name1]) => ["tada", "aww", "ohh", "laugh", "charleston"].includes(name1)))
    sounds.push([1.15, mood === "cheer" ? "tada" : "laugh", { volume: 0.75 }]);
  if (golden) sounds.push([0, "leg"]);
  return {
    show,
    long: golden ? 3.4 : 2.7,
    sounds,
    at(t) {
      desk.cue("party", { pace: 10, more, mode: "fan" });
      const drift = t * 0.12;
      view.from.set((from[0] + drift) * side, from[1] + drift * 0.3, from[2] - drift);
      view.low = low;
      view.to.set(to[0] * side, to[1] - (up ? 0 : 0.38), to[2]);
      view.fov = fov;
      view.roll = 0;
      const { shake = 0, shock = null } = made.at(t) ?? {};
      view.shake = shake;
      stage.film.set.shock.value = shock !== null && t > shock && t < shock + 0.4 ? [0.5, 0.6, (t - shock) * 2, 0.03 * (1 - (t - shock) / 0.4)] : [0, 0, 0, 0];
      set.metals.shine(t * 0.5);
      if (golden) {
        set.rain.at(t);
        set.rays.uniforms.color.value.set("#ffb52e");
        set.rays.set(0, 0.6, -2, 17, 0.3, 1);
        desk.white = 0.12 * hit(t, 0.02, 9);
      }
      if (t > 0.3) d.titles.loud("trick", title, golden ? "#ffc94d" : color, by);
    },
    end() {
      all.removeFromParent();
      for (const one of guests) one.removeFromParent();
      board.group.rotation.set(0, 0, 0);
      made.end?.();
      toys.golden = false;
    },
  };
}
