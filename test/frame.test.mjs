/*
 * What a moment is about is in the picture, on a screen of every shape: upright, square and wide. Each moment and each surprise is
 * played from its first to its last second, and nothing that stands on the stage is cut off by an edge, but while it comes and goes.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { resolve } from "node:path";
import { linesOf } from "../src/titles.js";
import { cases, hallOf, lies, play, SHAPES } from "../tools/lab/edges.mjs";

const hall = await hallOf(resolve(import.meta.dirname, ".."));
const { stage, director, moments } = hall;
const all = cases(hall);
const rooms = Object.entries(SHAPES);
const tell = ({ thing, from, to, out, way, never }) =>
  never === undefined
    ? `${thing} is ${Math.ceil(out * 50)} % over the ${way} edge from ${from.toFixed(1)} to ${to.toFixed(1)} s`
    : `${thing} is whole for only ${never.toFixed(1)} s`;

for (const [title, kind, about] of all)
  test(`${title}: nothing that matters is cut off`, () => {
    const cut = rooms.flatMap(([name, shape]) => play(hall, [title, kind, about], shape).found.map((one) => `${name}: ${tell(one)}`));
    assert.deepEqual(cut, []);
  });

const open = ([, kind, about], width = 1080, height = 1920) =>
  director.open(moments[kind], { color: "#ffb02e", name: "Alex", ...about }, { width, height, ratio: 1 });

test("every moment says what counts in it", () => {
  for (const one of all) {
    assert.ok(open(one).show.length, `${one[0]} says what counts`);
    director.close();
  }
});

test("every moment also comes after a visit that somebody entered as its score, with no dart in the board", () => {
  for (const [title, kind, about] of all) {
    const moment = open([title, kind, { ...about, darts: [] }]);
    while (moment.time < moment.long - 0.05) director.move(1 / 10);
    director.close();
  }
});

test("the camera is ready soon, as a moment begins, and stands where it stood once the picture gets less sharp", () => {
  const { frame } = director;
  const needs = frame.needs.bind(frame);
  let looks = 0;
  frame.needs = (time) => ((looks += 1), needs(time));
  for (const one of all) {
    looks = 0;
    const { long } = open(one);
    // Each look goes through everything that stands on the stage, before the first picture of the moment.
    assert.ok(looks > 5 && looks < (long > 6 ? 200 : 110), `${one[0]}: ${looks} looks for ${long} s`);
    looks = 0;
    director.resize({ width: 1080, height: 1920, ratio: 0.5 });
    assert.equal(looks, 0, one[0]);
    director.resize({ width: 1920, height: 1080, ratio: 0.5 });
    assert.ok(looks > 5, `${one[0]}, turned`);
    director.close();
  }
  delete frame.needs;
});

// The board and everything on the stage.
function things() {
  const list = [];
  for (const root of [stage.board.group, stage.props])
    root.traverseVisible(({ position, quaternion, scale }) => list.push(...position, ...quaternion, ...scale));
  return list.map((one) => Math.round(one * 1e5));
}

// The camera as well.
function state() {
  const { from, to, fov, roll } = stage.view;
  return [...things(), ...[...from, ...to, fov, roll].map((one) => Math.round(one * 1e5))];
}

test("the rehearsal leaves no trace", () => {
  for (const [title, ...one] of all) {
    const at = (again) => {
      director.time = 0;
      open([title, ...one]);
      const turn = () => [1920, 1080].forEach((width) => director.resize({ width, height: 3000 - width, ratio: 1 }));
      if (again) turn();
      director.move(1.3);
      if (again) turn();
      // What is left to go through belongs to it as well.
      director.move(0);
      const found = state();
      director.close();
      return found;
    };
    assert.deepEqual(at(true), at(false), title);
  }
});

test("everything on the stage does the same as without the rehearsal", () => {
  for (const [name, width, height] of [
    ["landscape", 1920, 1080],
    ["upright", 1080, 1920],
  ])
    for (const one of all) {
      const watch = () => {
        director.time = 0;
        open(one, width, height);
        const seen = [0.25, 0.25, 0.5, 1.3].map((delta) => (director.move(delta), things()));
        director.close();
        return seen;
      };
      const seen = watch();
      director.rehearse = () => Object.assign(director.frame, { plan: [], left: [] });
      const alone = watch();
      delete director.rehearse;
      assert.deepEqual(seen, alone, `${name}, ${one[0]}`);
    }
});

test("a long moment begins before the frame has gone through all of it, and nobody sees the rest", () => {
  const { frame } = director;
  for (const [name, shape] of rooms)
    for (const one of all) {
      const moment = open(one, Math.round(1080 * shape), 1080);
      const first = frame.plan;
      if (moment.long > 5) assert.ok(frame.open, `${name}, ${one[0]}: all of it at once`);
      while (moment.time < 0.6) {
        if (moment.time > 0.5) assert.ok(!frame.open, `${name}, ${one[0]}: not ready in time`);
        director.move(1 / 60);
      }
      const whole = new Map(frame.plan.map((step) => [step.time, step]));
      for (const { time, back, x, y } of first.filter((step) => step.time < 0.6)) {
        const now = whole.get(time);
        const far = Math.hypot(now.back - back, now.x - x, now.y - y);
        assert.ok(far < 1e-4, `${name}, ${one[0]} at ${time.toFixed(2)} s: the camera moves by ${far}`);
      }
      director.close();
    }
});

test("the frame moves the camera calmly, and never jumps after something", () => {
  const { frame } = director;
  const { view } = frame;
  const hold = frame.hold.bind(frame);
  let moved = null;
  frame.hold = (time) => {
    // How far from where the moment has its camera, by how far that is from what it looks at.
    const before = view.from.clone();
    const far = before.distanceTo(view.to);
    hold(time);
    moved = view.from.clone().sub(before).divideScalar(far);
  };
  for (const [name, shape] of rooms)
    for (const one of all) {
      const moment = open(one, Math.round(1080 * shape), 1080);
      const last = [];
      while (moment.time < moment.long - 0.05) {
        director.move(1 / 60);
        if (last.at(-1)?.shot !== view.shot) last.length = 0;
        const tell = (much) => `${name}, ${one[0]} at ${moment.time.toFixed(2)} s: ${(much * 100).toFixed(1)} % from one picture to the next`;
        const step = last.length ? moved.clone().sub(last.at(-1).moved) : null;
        if (step) assert.ok(step.length() < 0.04, tell(step.length()));
        // One picture that goes another way than the one before is a jolt, however small the step.
        const jolt = step && last.at(-1).step ? step.distanceTo(last.at(-1).step) : 0;
        assert.ok(jolt < 0.02, `a jolt in ${tell(jolt)}`);
        last.push({ moved, step, shot: view.shot });
      }
      director.close();
    }
  delete frame.hold;
});

test("on a wide screen, everything stays as large as it is, but where something would be cut off", () => {
  const { frame } = director;
  const { view } = frame;
  const hold = frame.hold.bind(frame);
  const wide = SHAPES["16:9"];
  for (const one of all) {
    // What the camera of the moment alone would cut.
    frame.hold = () => {};
    const { found } = play(hall, one, wide);
    let back = 0;
    frame.hold = (time) => {
      const far = view.from.distanceTo(view.to);
      const look = view.to.clone().sub(view.from).divideScalar(far);
      const before = view.from.clone();
      hold(time);
      back = before.sub(view.from).dot(look) / far;
    };
    const moment = open(one, 1920, 1080);
    while (moment.time < moment.long - 0.05) {
      director.move(1 / 30);
      const { time } = moment;
      // It begins to move before that, and takes as long to come back.
      if (!found.some(({ from, to }) => time > from - 0.45 && time < to + 0.45))
        assert.ok(back < 0.1, `${one[0]} at ${time.toFixed(2)} s: ${Math.round(back * 100)} % further back, and nothing is cut off`);
    }
    director.close();
  }
  delete frame.hold;
});

test("a thing that is cut off is found", () => {
  open(
    all.find(([title]) => title === "ton"),
    1920,
    1080,
  );
  director.move(1.5);
  stage.draw(1.5);
  const board = stage.board.group.children[0];
  assert.ok(lies(board, stage.camera).out <= 0);
  stage.board.group.position.x += 4.5;
  stage.scene.updateMatrixWorld();
  const { out, way, gone } = lies(board, stage.camera);
  assert.ok(out > 0 && !gone);
  assert.equal(way, "right");
  director.close();
});

test("a long title breaks where both lines are short, and never before a mark of French", () => {
  assert.deepEqual(linesOf("Left with a neighbour!"), ["Left with a", "neighbour!"]);
  assert.deepEqual(linesOf("Doppeldecker!"), ["Doppeldecker!"]);
  assert.deepEqual(linesOf("Haute voltige\u202f!"), ["Haute", "voltige\u202f!"]);
  assert.deepEqual(linesOf("Haute\u00a0!"), ["Haute\u00a0!"]);
});
