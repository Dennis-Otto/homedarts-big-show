/*
 * What the hall takes of the graphics card, counted on one that draws nothing: that a big moment makes no picture buffer anew where
 * it has nearly the room of the scene, and that nothing of the hall stays once nobody has this skin any more.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import { Director } from "../src/engine/director.js";
import { Stage } from "../src/engine/stage.js";
import { close, isOpen, open } from "../src/hall.js";
import * as moments from "../src/moments/index.js";
import { themeOf } from "../src/theme.js";
import { graphics } from "./gl.mjs";

const file = readFileSync(new URL("../dist/big-show-900.ttf", import.meta.url));
const font = () => file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
const darts = [-0.01, 0, 0.01].map((x) => ({ bed: "T20", x, y: 0.6 }));
const at = (width, height, ratio = 1) => ({ width, height, ratio });
let books;

beforeEach(() => {
  const card = graphics();
  books = card.books;
  Object.assign(globalThis, {
    document: card.document,
    window: { devicePixelRatio: 1 },
    requestAnimationFrame: (run) => setTimeout(() => run(performance.now()), 1),
    fetch: async () => ({ ok: true, arrayBuffer: async () => font() }),
  });
});

async function theHall() {
  const stage = new Stage(document.createElement("canvas"), font());
  for (const step of stage.steps()) void step;
  const director = new Director(stage, themeOf());
  await director.warm(async () => {});
  return { stage, director };
}

test("a big moment with nearly the room of the scene makes no picture buffer, neither at its start nor at its end", async () => {
  const { stage, director } = await theHall();
  // How many it makes for a moment in a room, from the start to the picture after it.
  const moment = (room, then = () => {}) => {
    const before = books.made;
    director.open(moments.max, { darts, name: "Alex", color: "#ffb02e", count: 1 }, room);
    stage.draw(1);
    const { aspect } = stage.camera;
    then();
    director.close();
    stage.draw(2);
    return { made: books.made - before, aspect };
  };
  director.room(1264, 728, 1);
  stage.draw(0);
  assert.ok(books.made > 20, "this counts something");
  // A tablet on the wall: the moment lies over the header of Home Assistant as well. What is round stays round in the picture.
  assert.deepEqual(moment(at(1280, 800)), { made: 0, aspect: 1.6 });
  assert.equal(stage.camera.aspect, 1264 / 728);
  assert.equal(moment(at(1500, 700)).made, 0);
  // Turned in the middle of the moment, and a card that is a small part of the page: there it needs a picture of its own.
  assert.ok(moment(at(1280, 800), () => (director.resize(at(800, 1280)), stage.draw(3))).made > 20);
  assert.ok(moment(at(1920, 1080)).made > 20);
  assert.deepEqual([stage.width, stage.height], [1264, 728]);
});

test("once no scoreboard has this skin any more, nothing of the hall stays, and it can come again", async () => {
  const ui = { file: (name) => name };
  for (let time = 0; time < 3; time += 1) {
    await open(ui, themeOf(), async () => {});
    assert.ok(isOpen() && books.there.size > 300, `${books.there.size} pictures and buffers`);
    assert.equal(books.contexts, 1);
    close();
    assert.ok(!isOpen());
    assert.deepEqual([books.contexts, books.there.size], [0, 0]);
  }
  // One that is still being built when the last scoreboard leaves goes as well.
  let breaths = 0;
  await open(ui, themeOf(), async () => void ((breaths += 1) === 12 && close()));
  assert.ok(breaths > 12 && !isOpen());
  assert.deepEqual([books.contexts, books.there.size], [0, 0]);
});
