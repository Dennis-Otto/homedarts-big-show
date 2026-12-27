/*
 * What is cut off: plays every moment on screens of many shapes without a graphics card, and measures each thing on the stage
 * against the edges of the picture. It asks nobody what counts: whatever a moment puts on the stage does, and so does the board once
 * the camera has seen it whole. Fire, light, people, smoke and paper are no things.
 *
 * A thing may come into the picture and leave it, which is quick. Cut is what stands there with a part of it outside.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { Vector3 } from "three";
import { graphics } from "../../test/gl.mjs";
import { casesOf } from "./cases.js";

export const SHAPES = { "9:19.5": 9 / 19.5, "9:16": 9 / 16, "10:16": 10 / 16, "3:4": 3 / 4, "1:1": 1, "4:3": 4 / 3, "16:9": 16 / 9, "21:9": 21 / 9 };
const STEP = 1 / 30;
const LONG = 0.25; // that it has to be there whole
export const QUICK = 0.34; // seconds that a thing takes to come or to go
// What surrounds a surprise may go on beside the picture: these of the things that it puts on the stage, or what counts of them.
const SCENERY = {
  three_twenties: { 3: [0] }, // the ball without its cord
  best_so_far: { 1: [], 2: [], 3: [] }, // clouds
  premiere: { 0: [], 1: [] }, // the curtain
  sandwich: { 0: null }, // each of its layers
  echo: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 7: [] }, // mountains
};
// Close to the numbers of a 180, one after the other, the board is only behind them.
const CLOSE = { "180, stroke by stroke": 1.6 };
const LEAST = 0.008; // of half a picture, which nobody sees

// The hall of a folder with the sources, such as that of an older version.
export async function hallOf(root) {
  const from = (path) => import(pathToFileURL(join(root, path)).href);
  const file = readFileSync(join(root, "dist/big-show-900.ttf"));
  Object.assign(globalThis, { document: graphics().document, window: globalThis.window ?? { devicePixelRatio: 1 } });
  const [{ Stage }, { Director }, { themeOf }, moments, { TRICKS }] = await Promise.all(
    ["src/engine/stage.js", "src/engine/director.js", "src/theme.js", "src/moments/index.js", "src/moments/toys.js"].map(from),
  );
  const stage = new Stage(document.createElement("canvas"), file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
  for (const step of stage.steps()) void step;
  // Only where the camera is counts here.
  stage.floor.reflect = stage.film.draw = () => {};
  const director = new Director(stage, themeOf());
  director.ui = { language: "en", bed: (bed) => bed, number: String, t: String, play: () => ({ stop() {}, volume() {} }) };
  director.room(1600, 900, 1);
  return { stage, director, moments, tricks: Object.keys(TRICKS) };
}

// The outermost corners of a body, in so many directions that nobody sees the difference.
const hulls = new WeakMap();
const WAYS = Array.from({ length: 90 }, (_, n) => {
  const y = 1 - (2 * (n + 0.5)) / 90;
  const r = Math.sqrt(1 - y * y);
  return [r * Math.cos(n * 2.39996), y, r * Math.sin(n * 2.39996)];
});
function hullOf(geometry) {
  if (hulls.has(geometry)) return hulls.get(geometry);
  const { array, count } = geometry.attributes.position;
  const found = new Set();
  for (const [x, y, z] of WAYS) {
    let [best, most] = [0, -Infinity];
    for (let n = 0; n < count; n += 1) {
      const far = array[n * 3] * x + array[n * 3 + 1] * y + array[n * 3 + 2] * z;
      if (far > most) [best, most] = [n, far];
    }
    found.add(best);
  }
  const hull = [...found].map((n) => new Vector3(array[n * 3], array[n * 3 + 1], array[n * 3 + 2]));
  hulls.set(geometry, hull);
  return hull;
}

// Its box, which is quicker to look at: a body with its whole box in the picture is in it.
const boxes = new WeakMap();
function boxOf(geometry) {
  if (!boxes.has(geometry)) {
    geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox;
    const corners = Array.from({ length: 8 }, (_, n) => new Vector3(n & 1 ? min.x : max.x, n & 2 ? min.y : max.y, n & 4 ? min.z : max.z));
    boxes.set(geometry, corners);
  }
  return boxes.get(geometry);
}

const point = new Vector3();
const FLOOR = -1.78;
// Where the corners are in the picture: [left, right, low, high, whether one is behind the camera, whether one is above the floor].
function spread(corners, { matrixWorld }, camera) {
  const found = [Infinity, -Infinity, Infinity, -Infinity, false, false];
  for (const corner of corners) {
    point.copy(corner).applyMatrix4(matrixWorld);
    // What is below the floor is in it.
    found[5] ||= point.y > FLOOR;
    point.y = Math.max(point.y, FLOOR);
    point.applyMatrix4(camera.matrixWorldInverse);
    if (point.z > -0.05) {
      found[4] = true;
      continue;
    }
    point.applyMatrix4(camera.projectionMatrix);
    [found[0], found[1]] = [Math.min(found[0], point.x), Math.max(found[1], point.x)];
    [found[2], found[3]] = [Math.min(found[2], point.y), Math.max(found[3], point.y)];
  }
  return found;
}
// How a thing lies in the picture, or null where nothing of it is to be seen: `out` how far it is over the edge, in halves of the
// picture, and `gone` whether all of it is outside.
export function lies(thing, camera) {
  let [left, right, low, high, behind, stands] = [Infinity, -Infinity, Infinity, -Infinity, false, false];
  const look = (one) => {
    if (!one.visible) return;
    if (one.isMesh && one.geometry.attributes.position && !one.material.isShaderMaterial) {
      let here = spread(boxOf(one.geometry), one, camera);
      if (here[4] || here[0] < -1 || here[1] > 1 || here[2] < -1 || here[3] > 1) here = spread(hullOf(one.geometry), one, camera);
      [left, right] = [Math.min(left, here[0]), Math.max(right, here[1])];
      [low, high] = [Math.min(low, here[2]), Math.max(high, here[3])];
      behind ||= here[4];
      stands ||= here[5];
    }
    for (const child of one.children) look(child);
  };
  for (let up = thing.parent; up; up = up.parent) if (!up.visible) return null;
  look(thing);
  if (left > right || !stands) return null;
  const gone = left > 1 || right < -1 || low > 1 || high < -1;
  const side = Math.max(-1 - left, right - 1);
  const rise = Math.max(-1 - low, high - 1);
  return {
    out: Math.max(side, rise, behind ? 1 : 0),
    way: side >= rise ? (right - 1 > -1 - left ? "right" : "left") : high - 1 > -1 - low ? "top" : "bottom",
    gone,
    box: [left, low, right, high],
  };
}

// The things of a moment: what it has put on the stage, each letter by itself, and the board with what the moment has put on it.
function thingsOf({ stage }, trick, bare) {
  const list = [];
  const { props, board } = stage;
  if (trick)
    props.children.at(-1).children.forEach((one, n) => {
      const told = SCENERY[trick] ?? {};
      const parts = n in told ? (told[n]?.map((k) => one.children[k]) ?? one.children) : [one];
      for (const part of parts) list.push([`thing ${n}`, part]);
    });
  else
    for (const one of props.children) {
      // A word has its letters, and a figure is a figure.
      if (one.children.length && one.children.every(({ home }) => home)) one.children.forEach((letter, n) => list.push([`letter ${n + 1}`, letter]));
      else list.push([`figure ${list.length}`, one]);
    }
  board.group.children.filter((one) => !bare.has(one)).forEach((one, n) => list.push([`thing ${n} of the board`, one]));
  list.push(["board", board.group.children[0], true]);
  return list;
}

/*
 * Plays one moment on one screen. Returns what is cut: { thing, from, to, out, way }, times in seconds and `out` in halves of the
 * picture, and what is never to be seen whole.
 */
export function play(hall, [title, kind, about], shape) {
  const { stage, director, moments } = hall;
  const { camera } = stage;
  const bare = new Set(stage.board.group.children);
  const moment = director.open(moments[kind], { color: "#ffb02e", name: "Alex", ...about }, { width: Math.round(1080 * shape), height: 1080, ratio: 1 });
  const things = thingsOf(hall, about.trick, bare).map(([name, thing, board]) => ({ name, thing, board, list: [] }));
  const look = (time) => {
    stage.draw(time);
    stage.scene.updateMatrixWorld();
    for (const one of things) one.list.push(lies(one.thing, camera));
  };
  let time = 0;
  director.move(0);
  for (; moment.time < moment.long - STEP; time += STEP) {
    look(director.time);
    director.move(STEP);
  }
  director.close();
  const found = [];
  for (const { name, list, board } of things) {
    let whole = 0;
    let seen = 0;
    // Close to a dart, nobody sees the whole board: it counts from the first picture that has all of it.
    const first = board ? list.findIndex((one, n) => one && one.out <= LEAST && n * STEP >= (CLOSE[title] ?? 0)) : 0;
    if (board && first < 0) continue;
    for (let n = first; n < list.length;) {
      const one = list[n];
      if (!one || one.gone || one.out <= LEAST) {
        if (one && !one.gone) whole += 1;
        n += 1;
        continue;
      }
      let end = n;
      let worst = one;
      while (end < list.length && list[end] && !list[end].gone && list[end].out > LEAST) {
        if (list[end].out > worst.out) worst = list[end];
        end += 1;
      }
      // It comes from outside, or it goes there.
      let began = n;
      while (began && list[began - 1] && !list[began - 1].gone) began -= 1;
      const comes = !board && (end - began) * STEP <= QUICK;
      const goes = !board && (end === list.length || !list[end] || list[end].gone);
      const long = (end - n) * STEP;
      if (!comes && !(goes && long <= QUICK)) found.push({ thing: name, from: n * STEP, to: end * STEP, out: worst.out, way: worst.way });
      seen += end - n;
      n = end;
    }
    if (!board && whole * STEP < LONG && whole + seen > 0) found.push({ thing: name, never: whole * STEP, from: 0, to: 0, out: 0, way: "never whole" });
  }
  return { title, found };
}

export const cases = (hall) => casesOf(hall.tricks);
