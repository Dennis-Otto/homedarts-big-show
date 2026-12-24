/*
 * Big Show without a browser: that its files belong together, that its screen says something sensible in every game and in
 * every room, and that every event of the interface has an answer. How it looks and sounds, tools/look.mjs shows.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { Pace, state as hallState } from "../src/hall.js";
import { heatOf } from "../src/heat.js";
import { shadow } from "../src/light.js";
import { Letters } from "../src/engine/letters.js";
import { modelOf } from "../src/paint/model.js";
import { paint } from "../src/paint/paint.js";
import { Pen } from "../src/paint/pen.js";
import { beside, placesOf, stakesOf } from "../src/places.js";
import { plan } from "../src/plan.js";
import { sounds } from "../src/sounds.js";
import { themeOf, WORLDS } from "../src/theme.js";
import { TOYS } from "../src/tricks.js";
import { words } from "../src/words.js";

const DIST = new URL("../dist/", import.meta.url);
const files = readdirSync(DIST, { withFileTypes: true });
const names = files.map((one) => one.name);
const read = (name) => readFileSync(new URL(name, DIST), "utf8");
const states = JSON.parse(readFileSync(new URL("states.json", import.meta.url), "utf8"));
const LANGUAGES = ["en", "de", "es", "fr", "nl"];
const ui = {
  language: "de",
  effects: "light",
  settings: {},
  t: (key) => key,
  bed: (bed) => bed ?? "–",
  target: (target) => target ?? "–",
  number: (value, digits = 0) => (typeof value === "number" ? value.toFixed(digits) : "–"),
  percent: (value) => (typeof value === "number" ? `${value} %` : "–"),
};

test("the files lie side by side, everything that is named is there, and all of it is small enough", () => {
  assert.ok(
    files.every((one) => one.isFile()),
    "the Marketplace copies no folders",
  );
  const code = read("big-show-parts.js") + read("big-show-hall.js");
  const named = [...code.matchAll(/["'`]([\w-]+\.(?:js|m4a|webp|ttf))["'`]/g)].map(([, name]) => name);
  assert.deepEqual(
    named.filter((name) => !names.includes(name)),
    [],
  );
  for (const [name, sound] of Object.entries(sounds)) assert.ok(names.includes(typeof sound === "string" ? sound : `${name}.m4a`), `${name} has no file`);
  for (const toy of TOYS) assert.ok(names.includes(`toy-${toy}.webp`), `${toy} has no picture for the light version`);
  const size = names.reduce((sum, name) => sum + statSync(new URL(name, DIST)).size, 0);
  assert.ok(size < 8e6, `${size} bytes`);
  assert.ok(statSync(new URL("homedarts-big-show.js", DIST)).size < 4000, "this one is on every page");
  assert.ok(statSync(new URL("big-show-parts.js", DIST)).size < 120_000);
});

test("the licence of three.js is in the file that has its code", () => {
  const code = read("big-show-hall.js");
  assert.match(code, /Copyright © 2010-\d+ three\.js authors/);
  assert.match(code, /The above copyright notice and this permission notice shall be included/);
  assert.ok(!names.some((name) => name !== "big-show-hall.js" && name.endsWith(".js") && read(name).includes("WebGLRenderer")));
});

test("the skin says who it is, and every setting has its name in five languages", async () => {
  globalThis.window = { homedartsSkins: [] };
  await import("../dist/homedarts-big-show.js");
  const [skin] = globalThis.window.homedartsSkins;
  assert.match(skin.id, /^[a-z][a-z0-9-]{1,31}$/);
  assert.equal(skin.version, JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
  assert.ok(names.includes(skin.file));
  for (const setting of skin.settings) {
    for (const { label } of [setting, ...(setting.values ?? [])]) assert.deepEqual(Object.keys(label), LANGUAGES);
    if (setting.type === "select") assert.ok(setting.values.some(({ value }) => value === setting.default));
  }
  assert.deepEqual(
    skin.settings.find(({ id }) => id === "world").values.map(({ value }) => value),
    Object.keys(WORLDS),
  );
});

test("the words of the show are there in five languages", () => {
  const english = Object.keys(words("en"));
  for (const language of LANGUAGES) for (const key of english) assert.ok(words(language)[key]?.length, `${key} in ${language}`);
  assert.equal(words("pt").round, "Round", "everybody else gets English");
});

// A pen that remembers what it wrote, and refuses what is no number.
function context() {
  const said = [];
  const sizes = [];
  const check = (...values) => values.forEach((value) => assert.ok(typeof value !== "number" || Number.isFinite(value), "a place that is no number"));
  const pen = new Proxy(
    {
      said,
      sizes, // of each text that it wrote
      measureText: (text) => ({ width: [...text].length * 62 }),
      createLinearGradient: () => ({ addColorStop() {} }),
      fillText: (text, ...at) => (check(...at), said.push(text), sizes.push(parseFloat(pen.now))),
    },
    {
      get: (all, key) => (key in all ? all[key] : (...values) => check(...values)),
      set: (all, key, value) => (check(value), key === "font" && (all.now = value.replace(/^\d+ /, "")), true),
    },
  );
  return pen;
}
const ROOMS = [
  [1850, 730],
  [1220, 350],
  [1120, 420],
  [780, 880],
  [660, 440],
  [810, 190],
  [400, 190],
  [360, 580],
  [360, 270],
  [360, 110],
];

test("the screen says who throws and how it stands, in every game and every room", () => {
  for (const [name, state] of Object.entries(states)) {
    const model = modelOf(state, ui, themeOf());
    for (const [width, height] of ROOMS) {
      const { panel, high } = placesOf(width, height, model.sides.length);
      const unit = height / high;
      assert.ok(panel.w * unit > 60 && panel.h * unit > 40, `${name} in ${width} × ${height} has no room`);
      for (const tense of [null, "match"]) {
        const pen = context();
        paint(new Pen(pen), Math.round(panel.w * unit), Math.round(panel.h * unit), { ...model, tense });
        assert.ok(pen.said.length, `${name} says nothing`);
        assert.ok(!pen.said.some((text) => /undefined|NaN|null|\[object/.test(text)), `${name}: ${pen.said.join(" | ")}`);
      }
    }
  }
});

// What the screen writes for a state, in a room.
function screen(state, [width, height] = [1850, 730]) {
  const model = modelOf(state, ui, themeOf());
  const { panel, high } = placesOf(width, height, model.sides.length);
  const pen = context();
  const unit = height / high;
  paint(new Pen(pen), Math.round(panel.w * unit), Math.round(panel.h * unit), { ...model, tense: model.stakes?.decides ?? null });
  return { model, said: pen.said, sizes: pen.sizes };
}

test("the places for the darts have only darts, and what to throw next stands for itself", () => {
  for (const [name, state] of Object.entries(states)) {
    const { slots } = modelOf(state, ui, themeOf());
    const thrown = state.darts.map(({ bed }) => bed);
    for (const [n, text] of slots.entries()) assert.equal(text, thrown[n] ?? "", `${name}, place ${n}`);
  }
  // Two darts are thrown, and the third one can only prepare the finish.
  for (const room of ROOMS.slice(0, 8)) {
    const { model, said } = screen(states.catch_40, room);
    assert.deepEqual(model.advice, { beds: ["S1"], leaves: "Rest 8" });
    for (const text of ["S12", "S1", "REST 8"]) assert.ok(said.includes(text), `${text} in ${room}: ${said}`);
  }
  const route = structuredClone(states.x01_4);
  Object.assign(route.game, { route: ["T20", "T11", "D14"], leaves: 0, note: "T20 T11 D14", noteKind: "aim" });
  assert.deepEqual(modelOf({ ...route, darts: [] }, ui, themeOf()).advice, { beds: ["T20", "T11", "D14"], leaves: "" });
  // After the third dart, the next one is somebody else's.
  assert.equal(modelOf({ ...route, visit: { ...route.visit, done: true } }, ui, themeOf()).advice, null);
});

test("in Killer, the lives are the large number, the double is a tag, and one line says what to do", () => {
  for (const [name, task] of [
    ["killer_8", ["TRIFF DEIN D16, DANN BIST DU KILLER", "TRIFF DEIN D16"]],
    ["killer_3", ["KILLER – TRIFF FREMDE DOUBLES", "TRIFF FREMDE DOUBLES"]],
  ]) {
    const { sides } = states[name].game;
    for (const room of ROOMS) {
      const { said, sizes } = screen(states[name], room);
      const large = Math.max(...sizes);
      assert.deepEqual(
        said.filter((_, n) => sizes[n] > large * 0.99),
        sides.map((side) => String(side.lives)),
        `${name} in ${room}`,
      );
      for (const side of sides) assert.ok(said.includes(`D${side.number}`), `D${side.number} in ${room}`);
      assert.ok(
        task.some((text) => said.includes(text)),
        `${name} in ${room}: ${said}`,
      );
    }
    // On the board, each double shines in the color of its owner.
    const { owners } = modelOf(states[name], ui, themeOf());
    for (const side of sides) assert.equal(owners[`D${side.number}`], side.out ? undefined : themeOf().seats[side.players[0].seat - 1]);
  }
});

test("while the board counts no darts, the hall asks for none and holds no breath", () => {
  for (const [name, state] of Object.entries(states)) {
    for (const status of ["stopped", "problem", "offline", "calibrating"]) {
      const { model, said } = screen({ ...state, board: { ...state.board, status } });
      const over = state.match?.result || state.game.over;
      assert.equal(model.stakes, null, name);
      assert.deepEqual([model.note, model.advice], over ? [state.game.note, null] : ["Board pausiert", { beds: ["Board"], leaves: "pausiert" }], name);
      assert.ok(!said.includes("▶ BULL"), name);
    }
  }
  const { match } = states;
  assert.ok(stakesOf(match));
  const { said } = screen({ ...states.x01, board: { status: "stopped" } });
  assert.ok(said.includes("BOARD") && said.includes("PAUSIERT"), `${said}`);
  assert.ok(screen({ ...states.killer_8, board: { status: "stopped" } }).said.includes("BOARD PAUSIERT"));
  // Whoever enters the darts by hand goes on, and so does everybody with a status that is new.
  for (const more of [
    { board: { status: "of_next_year" } },
    { board: { status: "stopped", byHand: true } },
    { board: { status: "stopped" }, room: { keypad: "keys" } },
  ])
    assert.ok(stakesOf({ ...match, ...more }), JSON.stringify(more));
});

test("a game that nobody knows yet is drawn by its sides, their score and the note", () => {
  const sides = ["Alex", "Sam", "Kim"].map((side, n) => ({
    key: `${n}`,
    name: side,
    up: n === 1,
    won: false,
    out: false,
    score: n * 7,
    legs: 0,
    sets: 0,
    players: [{ seat: n + 1, key: `${n}`, name: side }],
  }));
  const state = {
    game: {
      id: "9",
      kind: "moon_golf",
      mode: "moon",
      name: "Moon golf",
      sides,
      players: [],
      up: sides[1].players[0],
      next: null,
      note: "To the crater",
      noteKind: "aim",
      shortNote: "Crater",
      aim: [],
      over: false,
      maxPlayers: 9,
    },
    match: null,
    darts: [],
    visit: { id: 1, points: 0, scored: null, bust: false, done: false, events: [] },
  };
  const pen = context();
  paint(new Pen(pen), 800, 420, modelOf(state, ui, themeOf()));
  for (const text of ["SAM", "7", "ALEX", "KIM", "TO THE CRATER"]) assert.ok(pen.said.includes(text), `${text} is missing: ${pen.said}`);
  assert.ok(heatOf(state) >= 0);
});

test("every event has an answer, small ones stay in the hall, and an unknown one is left to the card", () => {
  const state = states.match;
  const [one, two] = state.game.players;
  const event = (type, more) => ({ id: 41, visit: 3, dart: 3, player: one, by: two, winners: [one], type, ...more });
  const ask = (type, more) => plan(event(type, more), state, ui, themeOf());
  const MOMENTS = ["max", "winner", "trick", "bust", "finish", "half", "leg", "out", "ton", "word"];
  for (const [type, more, full] of [
    ["match_won", {}, "winner"],
    ["match_drawn", {}, "word"],
    ["leg_won", { decides: "leg", checkout: 40, darts: 15 }, "leg"],
    ["leg_won", { decides: "set", checkout: 121, darts: 12 }, "finish"],
    ["leg_tied", {}, "word"],
    ["drill_finished", { completed: true, score: 312, darts: 60 }, "finish"],
    ["personal_best", { record: "bobs_27", value: 400, previous: 300 }, "finish"],
    ["player_out", {}, "out"],
    ["sent_back", { from: 120 }, "half"],
    ["score_halved", { from: 80, to: 40 }, "half"],
    ["bust", {}, "bust"],
    ["visit", { points: 180, beds: [], bust: false }, "max"],
    ["visit", { points: 140, beds: [], bust: false }, "ton"],
    ["trick", { trick: "breakfast", value: 26, golden: false, dice: 0.4, times: 1 }, "trick"],
  ]) {
    const answer = ask(type, more);
    assert.equal(answer?.full, full, `${type} ${JSON.stringify(more)}`);
    assert.ok(MOMENTS.includes(answer.full));
    assert.ok(answer.light?.title, `${type} has no light version`);
    assert.ok(answer.ms <= 20000);
    if (typeof answer.light.sound === "string") assert.ok(answer.light.sound in sounds, answer.light.sound);
  }
  for (const [type, more] of [
    ["dart", { bed: "T20", points: 60 }],
    ["visit", { points: 60, beds: [], bust: false }],
  ])
    assert.equal(ask(type, more), null, `${type} makes no confetti`);
  for (const type of ["number_closed", "life_lost", "killer_made", "something_new"]) assert.equal(ask(type, { target: "20", lives: 2 }), undefined);
  assert.equal(ask("personal_best", { record: "highest_checkout", value: 40, previous: 32 }), undefined, "a small best is a line in the hall");
});

test("the clip of the board camera says what it shows", () => {
  const player = states.match.game.players[0];
  const ask = (more) =>
    plan({ id: 3, type: "highlight", player, points: null, checkout: null, label: null, film: "/clip.mp4", ...more }, states.match, ui, themeOf()).replay;
  assert.deepEqual(ask({ points: 180 }), { film: "/clip.mp4", name: player.name, color: themeOf().seats[0], label: "180", word: "Replay" });
  assert.equal(ask({ checkout: 121 }).label, "Checkout 121");
  assert.equal(ask({ points: 60, label: "Robin Hood" }).label, "Robin Hood");
  assert.equal(ask({}).label, "");
});

test("on a second screen, which has no scene, the small things take the picture for a breath", () => {
  const alone = { ...ui, alone: true };
  const player = states.match.game.players[0];
  const ask = (type, more) => plan({ id: 9, visit: 1, dart: 3, player, type, ...more }, states.match, alone, themeOf());
  assert.equal(ask("number_closed", { target: "20" }).tell.text, "20");
  assert.equal(ask("life_lost", { by: player, lives: 2 }).tell.text, "♥♥");
  assert.equal(ask("life_lost", { by: player, lives: 0 }).tell.text, player.name);
  assert.equal(ask("bull_off_won", {}).light.title, player.name);
  assert.equal(ask("personal_best", { record: "highest_checkout", value: 40, previous: 32 }).tell.text, "40");
  // Nothing may lie over a scene that isn't there.
  const bust = ask("bust", {});
  assert.deepEqual([bust.over, bust.light.over], ["card", "card"]);
  assert.equal(plan({ id: 9, type: "bust", visit: 1, dart: 3, player }, states.match, ui, themeOf()).over, "scene");
  assert.equal(ask("dart", { bed: "T20", points: 60 }), null);
  assert.equal(ask("target_done", { target: "D4", hits: 1 }), undefined);
});

test("the second 180 of a match knows that it is the second, also when the card asks twice", () => {
  const state = { ...states.match, game: { ...states.match.game, id: "again" } };
  const [player] = state.game.players;
  const ask = (id) => plan({ id, type: "visit", visit: 1, dart: null, points: 180, beds: [], bust: false, player }, state, ui, themeOf()).tell.count;
  assert.deepEqual([ask(1), ask(1), ask(2), ask(2), ask(3)], [1, 1, 2, 2, 3]);
});

test("a surprise that this skin has no toy for is left to the card", () => {
  const { light, full } = plan({ id: 5, type: "trick", trick: "something_new", player: states.match.game.players[0], dice: 0 }, states.match, ui, themeOf());
  assert.equal(full, null);
  assert.equal(light, undefined);
});

test("the hall is loaded only where a graphics card draws it", async () => {
  const { prepare } = await import("../src/parts.js");
  const asks = async (context) => {
    const asked = [];
    globalThis.document = {
      createElement: () => ({ getContext: (kind, wish) => (wish.failIfMajorPerformanceCaveat ? context : assert.fail("the browser may say no")) }),
    };
    try {
      await prepare({ ...ui, file: (name) => (asked.push(name), "data:text/javascript,export const open = () => {}") });
    } finally {
      delete globalThis.document;
    }
    return asked;
  };
  // What browsers answer: the name itself, or "WebKit WebGL" and the name in an extension.
  const context = (renderer, unmasked) => ({
    RENDERER: 1,
    getParameter: (key) => (key === 1 ? renderer : unmasked),
    getExtension: (name) => (name === "WEBGL_debug_renderer_info" ? (unmasked ? { UNMASKED_RENDERER_WEBGL: 2 } : null) : { loseContext() {} }),
  });
  for (const processor of [
    null,
    context("WebKit WebGL", "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)"),
    context("WebKit WebGL", "ANGLE (Microsoft, Microsoft Basic Render Driver Direct3D11 vs_5_0 ps_5_0)"),
    context("llvmpipe, or similar"),
  ])
    assert.deepEqual(await asks(processor), []);
  for (const card of [
    context("WebKit WebGL", "ANGLE (Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0)"),
    context("Apple GPU"),
    context("WebKit WebGL", null),
  ])
    assert.deepEqual(await asks(card), ["big-show-hall.js"]);
});

test("a slow device gives up what nobody misses first, and never the sharpness of what one reads", () => {
  const calls = [];
  const director = {
    width: 800,
    height: 300,
    now: { width: 1280, height: 720 },
    moment: {},
    resize: (room) => calls.push(["moment", room.width, room.height, room.ratio]),
    room: (...room) => calls.push(["scene", ...room]),
  };
  const stage = { quality: 3, few: false, simple: () => (stage.few = true) };
  const pace = new Pace({ director, stage, ratio: () => hallState.sharp });
  const run = (delta, pictures) => Array.from({ length: pictures }, () => pace.frame(delta)).every(Boolean);
  assert.ok(run(16.7, 90) && !calls.length, "60 pictures a second are fine");
  assert.ok(run(30, 45) && stage.few && stage.quality === 3);
  assert.deepEqual(calls.at(-1), ["moment", 1280, 720, 1], "a moment has a room of its own");
  director.moment = null;
  assert.ok(run(30, 65) && stage.quality === 1 && !pace.half);
  assert.ok(run(30, 65) && pace.half && !director.flat);
  // Every second picture is left out now, and 30 of them a second are fine.
  assert.deepEqual([pace.due(16.7), Math.round(pace.due(16.7)), pace.due(16.7)], [0, 33, 0]);
  assert.ok(run(33.4, 90) && !director.flat);
  assert.ok(run(44, 65) && director.flat, "before the hall loses pixels, what one reads lies over it");
  assert.deepEqual(calls.at(-1), ["scene", 800, 300, 0.85]);
  assert.ok(run(44, 65));
  assert.deepEqual(calls.at(-1), ["scene", 800, 300, 0.7]);
  // A second screen has no scene, and nothing to make smaller.
  assert.ok(!run(44, 65), "and in the end it stays light");
  assert.equal(calls.length, 5);
});

test("a very slow device doesn't stumble through every step", () => {
  const director = { width: 0, height: 0, moment: null };
  const pace = new Pace({ director, stage: { simple() {} }, ratio: () => 1 });
  assert.ok(Array.from({ length: 20 }, () => pace.frame(100)).every(Boolean));
  assert.equal(pace.step, 3);
  assert.ok(Array.from({ length: 40 }, () => pace.frame(100)).every(Boolean));
  assert.equal(pace.step, 5, "the smallest hall is tried before it closes");
  assert.ok(!Array.from({ length: 40 }, () => pace.frame(100)).every(Boolean));
});

test("what the next dart can win, in both forms that HomeDarts had", () => {
  const game = { aim: ["D20"] };
  assert.equal(stakesOf({ game, match: null }), null);
  assert.equal(stakesOf({ game, match: { stakes: null, stakesBeds: [] } }), null);
  assert.deepEqual(stakesOf({ game, match: { stakes: "leg", stakesBeds: ["D16", "MISS"] } }), { decides: "leg", beds: ["D16"] });
  assert.deepEqual(stakesOf({ game, match: { stakes: { decides: "set", beds: [] } } }), { decides: "set", beds: ["D20"] });
});

test("the shadow of a dart begins where its point sticks, and lies close below it", () => {
  let matrix = null;
  const drawn = [];
  const place = (x, y) => [matrix[0] * x + matrix[2] * y, matrix[1] * x + matrix[3] * y].map((value) => value + 0);
  shadow({ transform: (...values) => (matrix = values), drawImage: (picture, x, y, w, h) => drawn.push([picture, x, y, w, h]) }, ["body", "flight"], 100);
  // The flight alone would be a spot far away from its dart.
  assert.deepEqual(
    drawn.map(([picture]) => picture),
    ["body", "flight"],
  );
  for (const [, x, y, w, h] of drawn) {
    // In the pictures, the point is a ninth of the size away from the lower left corner.
    const [px, py] = place(x + w / 9, y + h - h / 9);
    assert.ok(Math.hypot(px, py) < 0.01, "the point");
    const [ex, ey] = place(x + w, y);
    assert.ok(ex > 0 && ey > 0, "to the right and down");
    assert.ok(Math.hypot(ex, ey) < 0.75 * Math.hypot(w, h) * (8 / 9), "shorter than the dart");
  }
});

test("how far a dart was beside its bed, in millimetres", () => {
  assert.equal(beside(["D20"], 0, 0.98), 0);
  assert.ok(Math.abs(beside(["D20"], 0, 1.02) - 3.4) < 0.01);
  assert.ok(Math.abs(beside(["BULL"], 0, 0.1) - (17 - 6.35)) < 0.01);
  assert.ok(beside(["D20", "D3"], 0, -1.01) < 2);
  assert.equal(beside(["MISS"], 0, 0), null);
});

test("a scene in the light version draws also where the card says no size", async () => {
  const { roomOf } = await import("../src/places.js");
  assert.deepEqual(roomOf({}, { clientWidth: 320, clientHeight: 200 }), { width: 320, height: 200 });
  assert.deepEqual(roomOf({ room: { width: 5, height: 6 } }, {}), { width: 5, height: 6 });
});

test("the leg gets hotter towards its end, in every game", () => {
  for (const [name, state] of Object.entries(states)) {
    const heat = heatOf(state);
    assert.ok(heat >= 0 && heat <= 1, `${name}: ${heat}`);
  }
  assert.equal(heatOf(states.match), 1);
});

test("the letters are bodies without a hole, also with marks on them", () => {
  const letters = new Letters(new Uint8Array(readFileSync(new URL("big-show-900.ttf", DIST))).buffer);
  for (const sign of "ABC180ÄÉŁẞ&!") {
    const { position, normal } = letters.body(sign).attributes;
    assert.ok(position.count > 20, sign);
    for (const list of [position.array, normal.array]) assert.ok(list.every(Number.isFinite), sign);
  }
  assert.ok(letters.line("AV").width < letters.line("A").width + letters.line("V").width, "A and V come closer");
});
