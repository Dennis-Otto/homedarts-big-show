/*
 * What the hall takes of the graphics card, counted on one that draws nothing: that a big moment makes no picture buffer anew where
 * it has nearly the room of the scene, and that nothing of the hall stays once nobody has this skin any more.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import { soundOf } from "../src/band.js";
import { Director } from "../src/engine/director.js";
import { Stage } from "../src/engine/stage.js";
import { close, isOpen, open, webs } from "../src/hall.js";
import { Cobwebs } from "../src/moments/cobwebs.js";
import * as moments from "../src/moments/index.js";
import * as scenes from "../src/moments/scenes/index.js";
import { NOBODY } from "../src/places.js";
import { sounds } from "../src/sounds.js";
import { BUILT } from "../src/scenes.js";
import { themeOf } from "../src/theme.js";
import { labUi } from "../tools/lab/ui.js";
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

test("the first leg and the first match of a page find everything on the graphics card, up to the bow", async () => {
  const { stage, director } = await theHall();
  director.room(1280, 800, 1);
  stage.draw(0);
  for (const name of ["leg", "winner"]) {
    const { long } = director.open(moments[name], { darts, name: "A", names: ["A1"], text: "1", more: ["1"], color: "#ffb02e" }, at(1280, 800));
    const before = books.there.size;
    for (let time = 0; time < long - 1; time += 0.25) {
      director.move(0.25);
      stage.draw(time);
    }
    assert.equal(books.there.size - before, 0, `${name}: new pictures and buffers`);
    director.close();
  }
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

test("in the bull-off, the dart that counts keeps its color and gets a ring once it is in the board, and every further one is grey", async () => {
  const { stage, director } = await theHall();
  const { bull_off_more: more, x01 } = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  director.room(1080, 1920, 1);
  director.ui = { ...labUi(), play: () => ({ stop() {}, volume() {} }) };
  const show = (state, animate = false) => {
    director.show(state, { cause: animate ? "dart" : "first", events: [], before: null, animate }, director.ui);
    director.move(1 / 60);
    return { colors: stage.darts.map(({ color }) => `#${color.getHexString()}`), ring: stage.board.first.visible };
  };
  const own = director.theme.seats[1];
  const none = { ...more, darts: [], game: { ...more.game, dart: null } };
  assert.equal(show(none).ring, false);
  // On its way to the board it has no ring yet.
  const thrown = { ...more, darts: more.darts.slice(0, 1) };
  assert.equal(show(thrown, true).ring, false);
  for (let time = 0; time < 0.3; time += 1 / 60) director.move(1 / 60);
  assert.equal(stage.board.first.visible, true);
  assert.deepEqual(show(more), { colors: [own, NOBODY, NOBODY], ring: true });
  const { x, y } = more.darts[0];
  assert.deepEqual(stage.board.first.position.toArray().slice(0, 2), [x, y]);
  // A big moment has the board for itself, and the next visit begins without it.
  director.open(moments.max, { darts, name: "Alex", color: "#ffb02e", count: 1 }, at(1080, 1920));
  assert.equal(stage.board.first.visible, false);
  director.close();
  assert.equal(show(none).ring, false);
  // A HomeDarts that doesn't say it yet, and every other game.
  const { dart: _, ...game } = more.game;
  assert.deepEqual(show({ ...more, visit: { ...more.visit, id: 9 }, game, darts: more.darts.map((dart) => ({ ...dart, dead: false })) }), {
    colors: [own, own, own],
    ring: false,
  });
  assert.equal(show(x01).ring, false);
});

test("HomeDarts knows what is music here: the band and the walk-on, and never the crowd", async () => {
  const { director } = await theHall();
  const { x01 } = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  const music = {};
  // What HomeDarts takes for music: what goes round, unless the skin says otherwise.
  director.ui = { ...labUi(), play: (name, { loop = false, music: own = loop } = {}) => ((music[name] = own), { stop() {}, volume() {} }) };
  director.room(1920, 1080, 1);
  director.show(x01, { cause: "first", events: [], before: null, animate: false }, director.ui);
  assert.deepEqual(music, { crowd: false, layer1: true, layer2: true, layer3: true });
  director.walkon({ match: { fresh: true }, game: { ...x01.game, id: "next" }, darts: [] });
  director.move(0.1);
  assert.equal(music.walk, true);
  director.close();
  // And so in every place that plays one of them round and round.
  const src = new URL("../src/", import.meta.url);
  const loops = readdirSync(src, { recursive: true })
    .filter((name) => name.endsWith(".js"))
    .flatMap((name) => readFileSync(new URL(name.replaceAll("\\", "/"), src), "utf8").match(/\.play\([^()]*loop: true[^()]*\)/g) ?? []);
  assert.equal(loops.length, 3);
  for (const one of loops) assert.equal(one.includes("music: false"), one.includes('"crowd"'), one);
});

test("a visit that somebody enters as its score has no darts to see, and the show goes on, in every game", async () => {
  const { stage, director } = await theHall();
  const states = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  director.room(1080, 1920, 1);
  director.ui = { ...labUi(), play: () => ({ stop() {}, volume() {} }) };
  const show = (state, id, darts, event) => {
    const { game } = state;
    const now = { ...state, darts, visit: { ...state.visit, id, done: darts.length > 0 } };
    const change = event ? { cause: "visit", events: [], before: { game }, animate: true } : { cause: "first", events: [], before: null, animate: false };
    director.show(now, change, director.ui);
    for (let time = 0; time < 1.5; time += 1 / 30) director.move(1 / 30);
    return stage.darts.filter(({ group }) => group.visible).length;
  };
  for (const [name, state] of Object.entries(states)) {
    // Its beds are unknown, also of the one dart that stands for all of them.
    const entered = (count) =>
      Array.from({ length: count }, () => ({ bed: null, number: 0, multiplier: 0, points: 100, worth: null, x: null, y: null, dead: false }));
    assert.equal(show(state, 900, []), 0, name);
    for (const count of [1, 2, 3]) assert.equal(show(state, 900 + count, entered(count), true), 0, `${name}: ${count}`);
    // The next one is thrown again, and leaves the board for one that is entered.
    assert.equal(show(state, 910, darts, true), 3, `${name}: thrown`);
    assert.equal(show(state, 911, entered(3), true), 0, `${name}: entered after thrown ones`);
  }
});

test("a leg has music from its first dart on, more of it the closer it gets, and nothing but a heart before a match dart", async () => {
  const { director } = await theHall();
  const states = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  // What plays, by its name: how loud it is wanted now.
  const heard = {};
  const play = (name, { volume = 1 } = {}) => {
    heard[name] = volume;
    return { stop: () => delete heard[name], volume: (value) => (heard[name] = value) };
  };
  director.room(1080, 1920, 1);
  const music = (state, theme = themeOf()) => {
    director.wear(theme);
    director.ui = { ...labUi(), play };
    director.show(state, { cause: "first", events: [], before: null, animate: false }, director.ui);
    return ["layer1", "layer2", "layer3"].map((name) => heard[name] ?? null);
  };
  const { match } = states;
  const leg = (remaining) => ({
    ...match,
    darts: [],
    match: { ...match.match, stakes: null },
    game: { ...match.game, leaves: null, sides: match.game.sides.map((side) => ({ ...side, remaining })) },
  });
  // From a match dart to a rematch: the bass and the tune are there, and the heart is gone.
  assert.deepEqual(music(match), [0, 0, 0]);
  assert.ok(heard.heart > 0);
  const [bass, drums, tune] = music(leg(501));
  assert.ok(bass >= 0.5 && drums === 0 && tune >= 0.4 && !("heart" in heard), JSON.stringify(heard));
  let before = 0;
  for (const remaining of [501, 301, 180, 120, 60]) {
    const now = music(leg(remaining)).reduce((sum, one) => sum + one, 0);
    assert.ok(now >= before && now > 0, `${remaining}: ${now} after ${before}`);
    before = now;
  }
  assert.equal(before, 3);
  // Every game has it, but for the one where a dart can win the match, and the switch turns it off.
  for (const [name, state] of Object.entries(states)) {
    if (state.match?.stakes?.decides === "match") continue;
    assert.ok(music(state)[2] > 0, name);
  }
  for (const name of Object.keys(heard)) delete heard[name];
  assert.deepEqual(music(leg(501), themeOf({ music: false })), [null, null, null]);
});

test("where HomeDarts plays the band, the hall leaves it the tune and the heart, and brings the people alone", async () => {
  const { stage, director } = await theHall();
  const { x01, match } = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  const [heard, cues] = [[], []];
  const music = (state) => ({ cue: (name) => cues.push(name), beat: null, ...(state && { state }) });
  const goes = new Set();
  const play = (name, { volume = 1, loop = false } = {}) => {
    if (volume > 0) heard.push(name);
    if (loop) goes.add(name);
    return { stop: () => goes.delete(name), volume() {} };
  };
  const show = (state, band = "on", theme = themeOf(), more = { music: music(band) }) => {
    heard.length = 0;
    director.wear(theme);
    director.ui = { ...labUi(), play, ...more };
    director.show(state, { cause: "first", events: [], before: null, animate: false }, director.ui);
    return [...heard];
  };
  // One that a scoreboard asks for, up to its last sound.
  const moment = (name, about = {}) => {
    heard.length = cues.length = 0;
    director.open(moments[name], { darts, name: "Alex", names: ["Alex"], text: "140", more: [], color: "#ffb02e", count: 1, ...about }, at(1280, 800));
    for (let time = 0; time < 4; time += 0.1) director.move(0.1);
    director.close();
    return heard.filter((one) => !/^(dart|boom|whoosh|rise)/.test(one));
  };
  director.room(1280, 800, 1);
  stage.draw(0);
  const layers = ["layer1", "layer2", "layer3"];
  assert.deepEqual(show(x01), ["crowd"]);
  assert.deepEqual(show(match), ["crowd"], "the heart is that of HomeDarts");
  // An old tablet has what it had before: the layers, the heart and the fanfares.
  assert.deepEqual(show(x01, "none"), [...layers, "crowd"]);
  assert.deepEqual(moment("max"), ["max"]);
  assert.deepEqual(moment("winner"), ["win"]);
  assert.deepEqual(show(match, "none"), ["crowd", "heart"], "nothing but the heart of the hall");
  assert.ok(goes.has("layer1"));
  // Somebody wants no music: the heart beats all the same, and no layer goes on. The same for a word that nobody knows yet,
  // for a HomeDarts that doesn't say it, and for the switch of the skin, which HomeDarts tells as well.
  for (const [band, theme] of [["off"], ["later"], [undefined], ["off", themeOf({ music: false })], ["none", themeOf({ music: false })]]) {
    show(x01, "none");
    assert.deepEqual(show(x01, band ?? null, theme), ["crowd"], band);
    assert.ok(!goes.has("layer1"), band);
    assert.deepEqual(show(match, band ?? null, theme), ["crowd", "heart"], band);
  }
  assert.deepEqual(moment("max"), ["max"]);
  // And where it plays, the light version hears of it too, whose moments can't ask.
  show(x01);
  assert.equal(soundOf("max", {}), "cheer-max");
  assert.deepEqual(moment("max"), ["cheer-max"]);
  assert.deepEqual(moment("max", { version: 1 }), ["cheer-max"]);
  assert.deepEqual(moment("winner"), ["cheer-win"]);
  assert.deepEqual(moment("leg"), ["cheer-leg"]);
  assert.deepEqual(cues, []);
  moment("trick", { trick: "breakfast", mood: "cheer", dice: 0.4, title: "Breakfast" });
  assert.deepEqual(cues, ["hush"], "a surprise has the hall for itself");
  // One that knows no band has the layers, as ever.
  assert.deepEqual(show(x01, null, themeOf(), {}), [...layers, "crowd"]);
});

test("the lamps feel the beat of the band, and rest with the picture or where somebody wants it calm", async (t) => {
  const now = 1000;
  t.mock.method(performance, "now", () => now);
  const { director } = await theHall();
  const { x01 } = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  let after = 0;
  const music = {
    cue() {},
    state: "on",
    get beat() {
      return { bpm: 120, next: now + 500 - after, count: 2 };
    },
  };
  director.room(1280, 800, 1);
  const lamps = (motion, ago) => {
    after = ago;
    director.desk.beat = 0;
    director.ui = { ...labUi(), motion, music, play: () => ({ stop() {}, volume() {} }) };
    director.show(x01, { cause: "first", events: [], before: null, animate: false }, director.ui);
    director.move(0.01);
    return director.desk.beat;
  };
  assert.ok(lamps("full", 1) > 0.35);
  assert.ok(lamps("full", 400) < 0.02);
  assert.equal(lamps("reduced", 1), 0);
  lamps("full", 1);
  for (let time = 0; time < 6; time += 0.1) director.move(0.1);
  assert.ok(director.resting && director.desk.beat < 0.01, "a picture that rests is drawn too seldom for that");
});

test("every big surprise tells its story to the end, in each of its rounds, on a wide and on an upright screen", async () => {
  assert.deepEqual(Object.keys(scenes).sort(), [...BUILT].sort());
  const { stage, director } = await theHall();
  const said = [];
  Object.assign(director, { titles: { ...director.titles, linesOf: (text) => text.split("|"), loud: (key, text) => said.push(text), off() {}, show() {} } });
  const about = { name: "Alex", color: "#ffb02e", points: 7, value: 26, dice: 0.3, own: { hair: "#ffb02e" } };
  // Of a visit that somebody entered as its score, nobody knows the beds.
  const entered = [0, 1, 2].map(() => ({ bed: null, x: null, y: null }));
  for (const scene of BUILT)
    for (const [round, room, thrown, language] of [
      [1, at(1280, 800), darts, "de"],
      [2, at(1080, 1920), entered, "fr"],
      [3, at(1280, 800), darts, "en"],
    ]) {
      director.ui = { ...labUi({ language }), play: () => ({ stop() {}, volume() {} }) };
      const moment = director.open(moments.scene, { ...about, scene, round, darts: thrown }, room);
      const what = `${scene} ${round}`;
      assert.ok(moment.long >= 3 && moment.long <= 8, `${what} lasts ${moment.long} seconds`);
      for (const [when, name] of moment.sounds) {
        assert.ok(when >= 0 && when < moment.long, `${what}: a sound at ${when}`);
        assert.ok(name in sounds, `${what}: HomeDarts doesn't know the sound ${name}`);
      }
      for (let time = 0; time < moment.long; time += 0.25) {
        director.move(0.25);
        stage.draw(time);
        for (const place of [stage.view.from, stage.view.to]) assert.ok([place.x, place.y, place.z].every(Number.isFinite), `${what}: the camera at ${time}`);
      }
      director.close();
      assert.deepEqual([stage.props.children.length, stage.near.children.length], [0, 0], `${what} leaves nothing behind`);
    }
  assert.ok(said.every((text) => !/undefined|\{/.test(text)));
});

test("webs grow over the hall while somebody aims, which throws on as before, and the next dart brings them down", async () => {
  const { match, cricket } = JSON.parse(readFileSync(new URL("states.json", import.meta.url)));
  const { stage, director } = await theHall();
  const first = { cause: "first", events: [], before: null, animate: false };
  const ui = { ...labUi({ language: "de" }), play: () => ({ stop() {}, volume() {} }) };
  // How many threads of all webs one sees.
  const threads = () => director.webs.webs.reduce((sum, { one }) => sum + one.count, 0);
  for (const round of [1, 2, 3])
    for (const [width, height] of [
      [1280, 800],
      [400, 800],
      [500, 320],
    ]) {
      director.room(width, height, 1);
      director.show(round === 2 ? cricket : match, first, ui);
      const { board, panel } = director.places;
      director.webs = new Cobwebs(director, round);
      assert.equal(threads(), 0);
      const { sits, word } = director.webs;
      assert.ok(!sits.one.visible && !word.visible);
      for (let time = 0; time < 6; time += 0.1) director.move(0.1);
      stage.draw(1);
      const grown = threads();
      assert.ok(grown > 300 && sits.one.visible && word.visible && !director.resting);
      // The game goes on below them.
      assert.equal(director.moment, null);
      assert.deepEqual([director.places.board, director.places.panel], [board, panel]);
      // Whoever turns the phone has them in the new corners.
      director.room(height, width, 1);
      assert.equal(threads(), grown);
      assert.equal(stage.near.children.length, 1);
      const own = director.webs;
      own.sweep();
      for (let time = 0; time < 0.6; time += 0.1) director.move(0.1);
      assert.deepEqual([director.webs, stage.near.children.length], [null, 0]);
    }
  // A moment that takes the hall has it without them, and so has nobody.
  director.webs = new Cobwebs(director, 1);
  Object.assign(director, { titles: { ...director.titles, linesOf: (text) => [text], loud() {}, off() {}, show() {} }, ui });
  director.open(
    moments.scene,
    { scene: "shop", round: 1, name: "Alex", color: "#ffb02e", points: 7, dice: 0.3, own: { hair: "#ffb02e" }, darts },
    at(1280, 800),
  );
  assert.equal(director.webs, null);
  director.close();
  director.webs = new Cobwebs(director, 1);
  director.quiet();
  assert.deepEqual([director.webs, stage.near.children.length], [null, 0]);
});

test("the webs are left to the card where no scoreboard has the hall", async () => {
  assert.equal(webs({ round: 1 }), undefined);
  await open({ file: (name) => name }, themeOf(), async () => {});
  assert.equal(webs({ round: 1 }), undefined);
  close();
});

test("whoever turns the phone in the middle of a flood has water from edge to edge", async () => {
  const { stage, director } = await theHall();
  Object.assign(director, { titles: { ...director.titles, linesOf: (text) => [text], loud() {}, off() {}, show() {} } });
  director.ui = { ...labUi({ language: "en" }), play: () => ({ stop() {}, volume() {} }) };
  director.open(
    moments.scene,
    { scene: "flood", round: 1, name: "Alex", color: "#ffb02e", points: 0, dice: 0.3, own: { hair: "#ffb02e" }, darts },
    at(400, 800),
  );
  director.move(1);
  assert.equal(stage.near.scale.x, 1);
  director.resize(at(800, 400));
  director.move(0.1);
  assert.equal(stage.near.scale.x, 4);
  director.close();
  assert.equal(stage.near.scale.x, 1);
});

test("time stops in the middle of the best visit, and its cheers with it", async () => {
  const { stage, director } = await theHall();
  Object.assign(director, { titles: { ...director.titles, linesOf: (text) => [text], loud() {}, off() {}, show() {} } });
  const playing = new Set();
  const play = (name) => (playing.add(name), { stop: () => playing.delete(name), volume() {} });
  director.ui = { ...labUi({ language: "en" }), play };
  const about = { scene: "hundred", round: 1, name: "Alex", color: "#ffb02e", points: 85, value: 85, dice: 0.3, own: { hair: "#ffb02e" }, darts };
  const moment = director.open(moments.scene, about, at(1280, 800));
  const [, , { until }] = moment.sounds.find(([, name]) => name === "max");
  while (director.moment.time < until - 0.1) director.move(0.05);
  assert.ok(playing.has("max"));
  while (director.moment.time < until + 0.1) director.move(0.05);
  assert.ok(!playing.has("max") && playing.has("squeak"));
  assert.ok(stage.floor.uniforms.wave.value[3] > 0);
  director.close();
  assert.equal(stage.floor.uniforms.wave.value[3], 0, "whoever throws on takes the ring of light off the floor");
});
