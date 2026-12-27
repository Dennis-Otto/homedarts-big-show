/*
 * The pictures of the light version, taken by the hall itself: the empty hall, the board, a dart, and each toy at its best
 * moment. Two pictures of a thing, on black and on white, give what is see-through.
 */
import { Color } from "three";
import { Stage } from "../../src/engine/stage.js";
import { Director } from "../../src/engine/director.js";
import { CUES } from "../../src/engine/desk.js";
import { themeOf } from "../../src/theme.js";
import { TOYS } from "../../src/tricks.js";

const font = await (await fetch("/dist/big-show-900.ttf")).arrayBuffer();
document.fonts.add(await new FontFace("Big Show", "url(/dist/big-show-900.ttf)", { weight: "900" }).load());
const canvas = document.createElement("canvas");
const stage = new Stage(canvas, font);
for (const step of stage.steps()) void step;
const director = new Director(stage, themeOf());
const copy = (w, h) => {
  const one = Object.assign(document.createElement("canvas"), { width: w, height: h });
  one.getContext("2d", { willReadFrequently: true }).drawImage(canvas, 0, 0);
  return one;
};
const hall = [stage.floor.mesh, stage.wall.group, stage.tubes.mesh, stage.rig.group, stage.crowd.mesh, stage.haze.mesh];
const all = [...hall, stage.board.group, stage.panel.group];
const only = (...list) => all.forEach((one) => (one.visible = list.includes(one)));
const look = (more) => {
  director.desk.goal = { ...CUES.play, ...more };
  director.desk.jump();
  director.desk.move(0.001);
};
function cut(w, h, time = 3) {
  const { quality } = stage;
  stage.quality = 1;
  // Without its mirror, the floor stays away.
  stage.floor.uniforms.on.value = 0;
  const on = (color) => {
    stage.renderer.setClearColor(color, 1);
    stage.draw(time);
    return copy(w, h);
  };
  const [black, white] = [on("#000"), on(new Color(90, 90, 90))];
  stage.renderer.setClearColor("#000", 1);
  stage.quality = quality;
  stage.floor.uniforms.on.value = 1;
  const a = black.getContext("2d").getImageData(0, 0, w, h);
  const b = white.getContext("2d").getImageData(0, 0, w, h);
  for (let n = 0; n < a.data.length; n += 4) {
    const alpha = Math.max(0, Math.min(255, 255 - Math.max(...[0, 1, 2].map((k) => b.data[n + k] - a.data[n + k]))));
    a.data[n + 3] = alpha;
    for (let k = 0; k < 3; k += 1) a.data[n + k] = alpha > 8 ? Math.min(255, (a.data[n + k] * 255) / alpha) : 0;
  }
  black.getContext("2d").putImageData(a, 0, 0);
  return black;
}
// Without its empty edge, and not wider than `most`.
function trim(picture, most) {
  const { width: w, height: h } = picture;
  const { data } = picture.getContext("2d").getImageData(0, 0, w, h);
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  for (let y = 0; y < h; y += 1)
    for (let x = 0; x < w; x += 1) if (data[(y * w + x) * 4 + 3] > 12) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
  const scale = Math.min(1, most / (x1 - x0));
  const out = Object.assign(document.createElement("canvas"), { width: Math.round((x1 - x0) * scale), height: Math.round((y1 - y0) * scale) });
  const pen = out.getContext("2d");
  pen.imageSmoothingQuality = "high";
  pen.drawImage(picture, x0, y0, x1 - x0, y1 - y0, 0, 0, out.width, out.height);
  return out;
}
const still = { bloom: 0, streaks: 0, grain: 0, edge: 0, split: 0, contrast: 0.25 };
// When each toy looks best, and whether the board belongs to it.
const BEST = {
  breakfast: [0.9, 1],
  three_doubles: [0.72],
  two_doubles: [1.15],
  three_triples: [0.6, 1],
  three_twenties: [0.6],
  three_of_a_kind: [1.5],
  same_bed: [0.95, 1],
  tight_group: [1],
  straight: [1.05],
  overtake: [1],
  both_bulls: [0.9],
  all_red: [1.4],
  all_green: [0.8],
  sandwich: [1.1],
  slide: [0.75],
  upstairs: [1.3],
  repdigit: [0.4],
  ton: [2.2],
  counter: [0.5, 1],
  landing: [0.95],
  best_so_far: [1.2],
  cheer_up: [1.4],
  three_misses: [1.9, 1],
  lonely_one: [1.1],
  wrong_door: [1.7],
  crash: [0.5],
  serial_bust: [0.9],
  bogey: [1.7],
  closed_shop: [1.3],
  premiere: [0.7],
  wire: [0.8],
  steady: [0.45],
  echo: [1.6],
  comeback: [0.75],
  surprise: [0.95],
};

const pictures = {
  hall() {
    const [w, h] = [1920, 860];
    stage.size(w, h, 1);
    only(...hall);
    director.desk.colors("#86a0ff", "#4b2bff", true);
    stage.wall.uniforms.dots.value = 0;
    look({ grain: 0.012, wall: 0.9, beams: 0.75, tubes: 0.7, edge: 0.3, fog: 0.8 });
    for (let n = 0; n < 200; n += 1) director.desk.move(1 / 30);
    Object.assign(stage.view, { fov: (2 * Math.atan(3 / 8.75) * 180) / Math.PI, roll: 0, shake: 0 });
    stage.view.from.set(0, 0.16, 8.75);
    stage.view.to.set(0, 0, 0);
    stage.draw(12);
    stage.wall.uniforms.dots.value = 1;
    return copy(w, h);
  },
  board() {
    const s = 1000;
    stage.size(s, s, 1);
    only(stage.board.group);
    for (const dart of stage.darts) dart.group.visible = false;
    stage.board.group.position.set(0, 0, 0);
    stage.board.group.scale.setScalar(1);
    stage.key.position.set(1.5, 6.2, 7.4);
    look({ ...still, ring: 0, crown: 0, key: 5.2, env: 0.42 });
    Object.assign(stage.view, { fov: 24, roll: 0, shake: 0 });
    stage.view.from.set(0, 0, 1.76 / Math.tan((12 * Math.PI) / 180));
    stage.view.to.set(0, 0, 0);
    return cut(s, s);
  },
  dart(kind) {
    const s = 360;
    pictures.board();
    stage.size(s, s, 1);
    const { group } = stage.board;
    const seen = group.children.map((one) => one.visible);
    group.children.forEach((one) => (one.visible = false));
    const [dart] = stage.darts;
    dart.group.visible = true;
    dart.fly({ x: 0, y: 0, lean: 0.62, side: 0.6, deep: 0 });
    dart.tint("#ffffff");
    const parts = dart.body.children.map((one) => one.visible);
    dart.body.children.forEach((one, n) => (one.visible = kind === "flight" ? n > 2 && n < 7 : n < 3));
    stage.view.from.set(0.35, 0.35, 9);
    stage.view.to.set(0.35, 0.35, 0);
    stage.view.fov = (2 * Math.atan(0.45 / 9) * 180) / Math.PI;
    const made = cut(s, s);
    group.children.forEach((one, n) => (one.visible = seen[n]));
    dart.body.children.forEach((one, n) => (one.visible = parts[n]));
    return made;
  },
  toy(name) {
    const [w, h] = [1200, 760];
    const [at, board] = BEST[name];
    const darts = [18, 19, 20].map((number, n) => ({ bed: `T${number}`, number, x: n * 0.03, y: 0.6 }));
    director.held = { places: null, size: [w, h] };
    director.open(
      director.constructor.moments.trick,
      {
        trick: name,
        darts,
        color: "#ffb02e",
        own: { hair: "#ff3b3b" },
        title: "BIG SHOW",
        value: { breakfast: 26, ton: 100, counter: "!", echo: "?!", bogey: "?", three_of_a_kind: "3×" }[name] ?? "★",
        dice: 0,
      },
      { width: w, height: h, ratio: 1 },
    );
    for (let t = 0; t < at; t += 1 / 60) director.move(1 / 60);
    only(...(board ? [stage.board.group] : []));
    director.set.clear();
    Object.assign(stage.film.set.bloom, { value: 0 });
    for (const [key, value] of Object.entries(still)) stage.film.set[key].value = value;
    stage.film.set.shock.value = [0, 0, 0, 0];
    const made = trim(cut(w, h), 520);
    director.close();
    all.forEach((one) => (one.visible = true));
    return made;
  },
};
window.toys = TOYS;
window.give = (name, quality, ...more) => pictures[name](...more).toDataURL("image/webp", quality);
window.ready = true;
