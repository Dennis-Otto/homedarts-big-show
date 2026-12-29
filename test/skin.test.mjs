/*
 * Big Show without a browser: that its files belong together, that its screen says something sensible in every game and in
 * every room, and that every event of the interface has an answer. How it looks and sounds, tools/look.mjs shows.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { beatOf, Pace, state as hallState } from "../src/hall.js";
import { heatOf } from "../src/heat.js";
import { Light, shadow } from "../src/light.js";
import { Color } from "three";
import { Director } from "../src/engine/director.js";
import { Letters } from "../src/engine/letters.js";
import { Number3D } from "../src/engine/stage.js";
import { shortNames } from "../src/names.js";
import { modelOf } from "../src/paint/model.js";
import { paint } from "../src/paint/paint.js";
import { Pen } from "../src/paint/pen.js";
import { bedsOf, beside, NOBODY, placesOf, stakesOf } from "../src/places.js";
import { plan } from "../src/plan.js";
import { level, music } from "../src/band.js";
import { sounds } from "../src/sounds.js";
import { themeOf, WORLDS } from "../src/theme.js";
import { BUILT, sceneOf, TURNS } from "../src/scenes.js";
import { TOYS } from "../src/tricks.js";
import { ROBOT } from "../src/type/glyphs.js";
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
  t: (key, { points } = {}) => (key === "gotcha_ahead" ? `${points} vor dir` : key),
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

test("whoever chooses a look reads in five languages what it is, and sees a small picture of it", () => {
  const { about, author, picture } = globalThis.window.homedartsSkins[0];
  assert.deepEqual(Object.keys(about), LANGUAGES);
  for (const [language, words] of Object.entries(about)) assert.ok(words.length > 20 && words.length < 80, language);
  assert.equal(author, "Dennis Otto");
  const file = readFileSync(new URL(picture, DIST));
  assert.equal(file.toString("latin1", 8, 16), "WEBPVP8 ");
  assert.deepEqual([file.readUInt16LE(26), file.readUInt16LE(28)], [640, 360]);
  assert.ok(file.length < 30_000, `${file.length} bytes`);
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
      const { panel, high, blocks } = placesOf(width, height, model.sides.length, model.shape);
      const unit = height / high;
      assert.ok(panel.w * unit > 60 && panel.h * unit > 40, `${name} in ${width} × ${height} has no room`);
      for (const tense of [null, "match"]) {
        const pen = context();
        paint(new Pen(pen), Math.round(panel.w * unit), Math.round(panel.h * unit), { ...model, tense }, { blocks });
        assert.ok(pen.said.length, `${name} says nothing`);
        assert.ok(!pen.said.some((text) => /undefined|NaN|null|\[object/.test(text)), `${name}: ${pen.said.join(" | ")}`);
      }
    }
  }
});

// What the screen writes for a state, in a room.
function screen(state, [width, height] = [1850, 730]) {
  const model = modelOf(state, ui, themeOf());
  const { panel, high, blocks } = placesOf(width, height, model.sides.length, model.shape);
  const pen = context();
  const unit = height / high;
  paint(new Pen(pen), Math.round(panel.w * unit), Math.round(panel.h * unit), { ...model, tense: model.stakes?.decides ?? null }, { blocks });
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

test("the tiles of Gotcha say whom somebody can catch, and with what", () => {
  for (const room of ROOMS) {
    const { said } = screen(states.gotcha_ahead, room);
    // Where the words have no room behind the number, they stand below it.
    const tells = (points) => said.includes(`${points} VOR DIR`) || (said.includes(points) && said.includes("VOR DIR"));
    assert.ok(said.includes("S17") && ["17", "43", "134"].every(tells), `${room}: ${said}`);
  }
  assert.ok(ROOMS.some((room) => screen(states.gotcha_ahead, room).said.includes("D20  S3")));
  // Three beds have no room beside a long name, so only the distance stands there.
  const full = structuredClone(states.gotcha_ahead);
  full.game.sides.push(...["a", "b", "c", "d"].map((key) => ({ ...full.game.sides[3], key, name: `Alexandra ${key}` })));
  for (const side of full.game.sides.slice(3)) side.chase = { points: 154, route: ["T20", "T20", "D17"] };
  const { said } = screen(full, [360, 580]);
  assert.ok(said.includes("154") && !said.some((text) => text.startsWith("T20")), String(said));
  // A name keeps its letters, whatever the next dart changes.
  const nobody = structuredClone(full);
  for (const side of nobody.game.sides) side.chase = null;
  assert.deepEqual(
    screen(nobody, [360, 580]).said,
    said.filter((text) => !/VOR DIR|^S17$|^D20|^43$|^154$/.test(text)),
  );
  // HomeDarts before 2.36 doesn't say it.
  const old = structuredClone(states.gotcha_ahead);
  for (const side of old.game.sides) delete side.chase;
  assert.ok(!screen(old).said.some((text) => /VOR DIR|S17/.test(text)));
});

// Beside the keypad: an iPad and a tablet, lying down and upright, with and without the side menu of Home Assistant.
const PHONES = [
  [399, 260],
  [399, 239],
  [399, 218],
  [806, 299],
  [806, 283],
  [382, 349],
  [382, 313],
  [382, 662],
];
const BESIDE = [
  [659, 510],
  [516, 576],
  [724, 490],
  [580, 550],
  [780, 520],
  [520, 700],
  [380, 420],
];

// Where each text stands on the screen, with letters that are as wide as those of the mock above.
function texts(state, [width, height], more = {}) {
  const model = { ...modelOf(state, ui, themeOf()), ...more };
  const { panel, high, blocks } = placesOf(width, height, model.sides.length, model.shape);
  const unit = height / high;
  const [w, h] = [Math.round(panel.w * unit), Math.round(panel.h * unit)];
  const found = [];
  const at = {};
  const pen = context();
  const spy = new Proxy(pen, {
    get: (all, key) =>
      ({
        translate: (x, y) => Object.assign(at, { x, y }),
        scale: (x) => (at.squeeze = x),
        fillText(text, dx, dy) {
          const em = parseFloat(pen.now);
          // Of the layers of the large number, the last one is its face.
          if (found.at(-1)?.text === text && Math.abs(found.at(-1).y - at.y - dy + em * 0.7) < em * 0.1) found.pop();
          found.push({ text, x: at.x + dx, y: at.y + dy - em * 0.7, w: [...text].length * 0.62 * em * at.squeeze, h: em * 0.7 });
        },
      })[key] ?? all[key],
    set: (all, key, value) => ((all[key] = value), true),
  });
  paint(new Pen(spy), w, h, model, { blocks });
  return { found, w, h };
}

// The same game with another number of sides, called as Brian called his.
function party(state, count) {
  const sides = Array.from({ length: count }, (_, n) => {
    const side = state.game.sides[n % state.game.sides.length];
    const player = { ...side.players[0], seat: n + 1, name: `Test ${n + 1}` };
    return { ...side, key: `p${n}`, name: player.name, up: n === 0, players: [player] };
  });
  return { ...state, game: { ...state.game, sides } };
}

test("beside the keypad, no text is cut, lies over another one or leaves the screen, in any game", () => {
  for (const [name, state] of Object.entries(states))
    for (const count of [null, 2, 3, 4, 8].filter((one) => !one || (state.game.sides.length > 1 && !state.game.throws)))
      for (const room of [...BESIDE, ...PHONES, ...ROOMS.slice(0, 6)]) {
        const where = `${name} with ${count ?? "its"} sides in ${room.join(" × ")}`;
        const { found, w, h } = texts(count ? party(state, count) : state, room);
        for (const [n, one] of found.entries()) {
          assert.ok(!/^.{0,3}…/u.test(one.text), `${where}: "${one.text}" is cut`);
          assert.ok(one.x > -1 && one.x + one.w < w + 1 && one.y > -1 && one.y + one.h < h + 1, `${where}: "${one.text}" leaves the screen`);
          for (const two of found.slice(n + 1)) {
            const over = [Math.min(one.x + one.w, two.x + two.w) - Math.max(one.x, two.x), Math.min(one.y + one.h, two.y + two.h) - Math.max(one.y, two.y)];
            assert.ok(Math.min(...over) < 1.5, `${where}: "${one.text}" lies over "${two.text}"`);
          }
        }
      }
});

test("beside the keypad, Baseball, Golf and Tactics keep their names, their heading and rows that one can read", () => {
  for (const room of BESIDE.slice(0, 6)) {
    for (const name of ["golf", "baseball_6"]) {
      const { found } = texts(party(states[name], 2), room);
      const said = found.map(({ text }) => text);
      for (const text of ["TEST 1", "TEST 2"]) assert.ok(said.includes(text), `${name} in ${room}: ${said}`);
    }
  }
  for (const room of BESIDE.slice(0, 6)) {
    const row = texts(party(states.tactics, 2), room).found.find(({ text }) => text === "15");
    assert.ok(row.h > 14, `Tactics in ${room}: a row of twelve is ${row.h} high`);
  }
});

test("on a phone, twelve rows stand in two blocks, so that one can read them", () => {
  const rowsOf = (count, room) => {
    const game = party(states.tactics, count);
    for (const side of game.game.sides) side.score = 300;
    return texts(game, room).found.filter(({ text }) => /^1\d$|^20$/.test(text));
  };
  for (const count of [2, 3, 4])
    for (const room of PHONES.slice(0, 7)) {
      const rows = rowsOf(count, room);
      const tops = [...new Set(rows.map(({ y, h }) => Math.round(y + h / 2)))].sort((one, two) => one - two);
      assert.equal(tops.length, 6, `${count} in ${room}`);
      const steps = tops.slice(1).map((top, n) => top - tops[n]);
      assert.ok(Math.max(...steps) - Math.min(...steps) <= 1, `${steps}: all rows have the same height`);
      // Before, a row was 15 pixels high.
      assert.ok(steps[0] > 23, `${count} in ${room}: ${steps[0]}`);
    }
  assert.equal(new Set(rowsOf(2, [1850, 730]).map(({ y }) => y)).size, 11, "a large screen has all of them below each other");
});

// Names that begin the same: a table has to tell them apart in every room.
const CALLED = {
  "TEST 1": Array.from({ length: 8 }, (_, n) => `Test ${n + 1}`),
  "TEST 8 to 15": Array.from({ length: 8 }, (_, n) => `Test ${n + 8}`),
  "one word": ["Alexandra", "Alexander", "Alexa", "Alex", "Alexandrine", "Alexis", "Alexej", "Alexia"],
  "two words": ["Christopher James", "Christopher Jones", "Christoph", "Christa", "Christian", "Christiane", "Christina", "Christel"],
  long: [
    "Wolfeschlegelstein",
    "Alexandra-Marie",
    "Maximilian der II.",
    "Bartholomäus",
    "Christopher James",
    "Konstantinopel",
    "Mia & der Papagei",
    "Anna-Lena Müller",
  ],
  "the bot": ["Charlie (Bot)", "Charlotte", "Charlene", "Charly", "Nora", "Norbert", "Kim", "Sam"],
};
// Whether somebody who reads the label can mean this name: it is the name, or its parts between the dots stand in it in this order.
const means = (label, name) => {
  if (label === name) return true;
  // Nobody takes the bot for a person: the head of a robot stands where "(Bot)" has no room.
  if (label.endsWith(ROBOT) !== name.endsWith(" (BOT)")) return false;
  if (label.endsWith(ROBOT)) return means(label.slice(0, -1), name.slice(0, -6));
  const parts = label.split(".").map((part) => part.trim());
  if (parts.length < 2 || !name.startsWith(parts[0])) return false;
  const last = parts.at(-1);
  if (last) return name.endsWith(last) && name.length >= parts[0].length + last.length;
  return parts.length < 3 || name.indexOf(parts[1], parts[0].length) >= 0;
};
test("in every table and every room, a name is told from all others", () => {
  for (const [name, state] of Object.entries(states)) {
    if (state.game.throws || state.game.sides.length < 2) continue;
    for (const [kind, all] of Object.entries(CALLED))
      for (const count of [2, 3, 4, 6, 8]) {
        const game = party(state, count);
        const list = all.slice(0, count).map((one) => one.toLocaleUpperCase());
        game.game.sides = game.game.sides.map((side, n) => ({ ...side, name: all[n], players: [{ ...side.players[0], name: all[n] }] }));
        for (const room of [...BESIDE, ...PHONES, ...ROOMS.slice(0, 6)]) {
          const where = `${name} for ${count}, ${kind}, in ${room.join(" × ")}`;
          const said = texts(game, room).found.map(({ text }) => text);
          const labels = said.filter((text) => list.some((one) => means(text, one)));
          for (const label of labels) {
            assert.equal(list.filter((one) => means(label, one)).length, 1, `${where}: ${label}`);
            assert.doesNotMatch(label, /\d\.$/, `${where}: half a number`);
          }
          for (const one of list)
            assert.ok(
              labels.some((label) => means(label, one)),
              `${where}: ${one} is missing in ${said}`,
            );
          assert.ok(!said.some((text) => text.includes("…")), `${where}: ${said}`);
        }
      }
  }
});

test("the bot has as much of its name as the others have", () => {
  assert.deepEqual(
    shortNames(["ALEXANDER", "SAM", `CHARLIE${ROBOT}`], () => 1, 6),
    ["ALEXA.", "SAM", `CHAR.${ROBOT}`],
  );
});

test("in a pair, only the bot has the head of a robot", () => {
  const short = (names, room) => shortNames(names, () => 1, room).map((name) => name?.replaceAll(ROBOT, "@"));
  const pair = ["KIM & LEA", `CHRISTOPHER & NORA${ROBOT}`];
  assert.deepEqual(short(pair, 19), ["KIM & LEA", "CHRISTOPHER & NORA@"]);
  assert.deepEqual(short(pair, 12), ["KIM & LEA", "CHR. & NOR.@"]);
  assert.deepEqual(short(pair, 8), ["KIM & L.", "C. & N.@"]);
  // No room for both: the name of the pair, without a robot that is none.
  assert.deepEqual(short(pair, 6), ["KIM.", "CHRIS."]);
  assert.deepEqual(short([`NORA${ROBOT} & ALEX`, "NOAH & ANN"], 9), ["NORA & A.", "NOAH & A."]);
  assert.deepEqual(short([`NORA${ROBOT} & ALEX`, "KIM & LEA"], 8), ["N.@ & A.", "KIM & L."]);
  // No number loses a digit.
  assert.deepEqual(short([`TEST 12 & NORA${ROBOT}`, "KIM & LEA"], 13), ["TEST. & NORA@", "KIM & LEA"]);
});

test("a text that has no room keeps the sign of the bot at its end", () => {
  const written = [];
  const c = {
    measureText: (text) => ({ width: [...text].length * 62 }),
    fillText: (text) => written.push(text),
    save() {},
    restore() {},
    translate() {},
    scale() {},
  };
  const pen = new Pen(c);
  for (const max of [400, 200, 120, 60, 30]) pen.text("Bartholomäus (Bot)", 0, 0, 20, { max });
  assert.equal(written[0], "BARTHOLOMÄUS (BOT)");
  assert.ok(
    written.slice(1).every((text) => text.endsWith(ROBOT) && !text.includes("(")),
    written.join(),
  );
  assert.match(written.at(-1), /^BART…/);
  written.length = 0;
  for (const max of [400, 200, 160, 120, 60, 30]) pen.text("Christopher & Nora (Bot)", 0, 0, 20, { max });
  assert.match(written.join(), new RegExp(`CHRI?S?T?\\. & NORA?\\.?${ROBOT}`));
  for (const text of written) assert.doesNotMatch(text, new RegExp(`^[^&]*${ROBOT}$`), text);
});

test("the lowest rows of the screen in the hall are as bright as the others", () => {
  // The rows go dark one by one while the screen goes off; the noise of the lowest one is 0, as is the power of a screen that is on.
  assert.match(readFileSync(new URL("../src/engine/stage.js", import.meta.url), "utf8"), /step\(h\(row [^;]*\) \+ \.001, off \* \.9\)/);
});

test("a plate hangs over nothing that one reads: at the lower edge, or upright on the numbers of the board", () => {
  const { board, panel, high, tall } = placesOf(516, 597, 2);
  assert.ok(tall);
  const ring = board.y - 1.17 * board.scale;
  assert.ok(ring < board.y - board.scale && ring > panel.y + panel.h / 2 - high * 0.03);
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
    ["player_out", {}, "out"],
    ["sent_back", { from: 120 }, "half"],
    ["score_halved", { from: 80, to: 40 }, "half"],
    ["bust", {}, "bust"],
    ["visit", { points: 180, scored: 180, marks: null, beds: [], bust: false }, "max"],
    ["visit", { points: 140, scored: 140, marks: null, beds: [], bust: false }, "ton"],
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
    ["visit", { points: 60, scored: 60, marks: null, beds: [], bust: false }],
  ])
    assert.equal(ask(type, more), null, `${type} makes no confetti`);
  for (const type of ["number_closed", "life_lost", "killer_made", "something_new"]) assert.equal(ask(type, { target: "20", lives: 2 }), undefined);
  assert.equal(ask("personal_best", { record: "bobs_27", value: 400, previous: 300 }), undefined, "it would cover the next player");
});

// What comes with a visit or a leg: the best of the board that it has set.
const bestIn = (state, ...bests) => ({
  ...state,
  visit: { ...state.visit, events: bests.map(([record, value], n) => ({ id: 60 + n, visit: 3, dart: 3, type: "personal_best", record, value, previous: 1 })) },
});
test("a best of the board is said with the visit or the leg that sets it, and never by itself", () => {
  const [player] = states.match.game.players;
  const ask = (type, more, state = states.match, visit = 3) => plan({ id: 50, visit, dart: 3, type, player, winners: [player], ...more }, state, ui, themeOf());
  const visit = (points) => ({ points, scored: points, marks: null, beds: [], bust: false });
  const leg = { decides: "leg", checkout: 40, darts: 15 };
  for (const [type, more, bests, facts] of [
    ["visit", visit(180), [["highest_visit", 180]]],
    ["visit", visit(140), [["highest_visit", 140]]],
    ["leg_won", leg, [["fewest_darts_501", 15]], ["in 15 Darts"]],
    [
      "leg_won",
      leg,
      [
        ["highest_visit", 100],
        ["fewest_darts_501", 15],
        ["highest_checkout", 40],
      ],
      ["Checkout 40"],
    ],
    ["leg_won", { ...leg, checkout: null }, [["best_cricket_mpr", 3.456]], ["MPR 3.46"]],
    ["leg_won", { ...leg, checkout: 121 }, [["highest_checkout", 121]], ["Checkout"]],
    ["match_won", {}, [["highest_checkout", 40]]],
    ["drill_finished", { completed: true, score: 312, darts: 60 }, [["bobs_27", 312]]],
  ]) {
    const answer = ask(type, more, bestIn(states.match, ...bests));
    assert.equal(answer.best, true, `${type}: the card would say it once more`);
    // The end of a match says what the best is about, as nothing else there does.
    const words = type === "match_won" ? "Board-Rekord: Checkout 40" : "Board-Rekord";
    assert.equal(answer.tell.record, words);
    assert.ok(answer.light.by.endsWith(words), `${type}: ${answer.light.by}`);
    if (facts) assert.deepEqual(answer.tell.more, facts);
    // Without one, and for one of another visit, nobody says so.
    for (const none of [ask(type, more), ask(type, more, bestIn(states.match, ...bests), 2)]) {
      assert.ok(!("best" in none) && none.tell.record === null, type);
      assert.ok(!/Rekord/.test(none.light.by ?? ""), type);
    }
  }
});

// The bull-off as HomeDarts 2.27 tells it: neither which dart counts nor that another one doesn't.
function before(state) {
  const { dart: _, ...game } = state.game;
  return { ...state, darts: state.darts.map((dart) => ({ ...dart, dead: false })), game: { ...game, note: "Bull", noteKind: "aim", shortNote: "Bull" } };
}

test("in the bull-off, the screen says that the first dart counts, once there is another one", () => {
  const { bull_off_more: more } = states;
  const { note } = more.game;
  const asks = "Ein Dart aufs Bull";
  const waits = { ...more, darts: [], game: { ...more.game, dart: null, note: asks, noteKind: "aim", throws: states.bull_off.game.throws } };
  for (const room of ROOMS) {
    const says = (state, text) => screen(state, room).said.includes(text.toUpperCase());
    assert.ok(says(more, note) && says(more, "35.3 mm"), room.join(" × "));
    assert.ok(says(waits, asks) && !says(waits, "▶ Bull"));
    // A HomeDarts that doesn't know it yet: the distance, and nothing that nobody said.
    assert.ok(!says(before(more), note) && says(before(more), "35.3 mm"));
    assert.ok(says(before(waits), "▶ Bull"));
  }
});

test("in the light version, the dart of the bull-off that counts has a mark, and every further one is grey", () => {
  const seen = (state) => {
    const light = { root: { style: { setProperty() {} } }, theme: themeOf(), time: 5, settle() {}, aim() {} };
    Light.prototype.show.call(light, state, { animate: false }, ui);
    return light.darts.map(({ color, first }) => [color, first]);
  };
  const { bull_off_more: more } = states;
  const own = themeOf().seats[1];
  assert.deepEqual(seen(more), [
    [own, true],
    [NOBODY, false],
    [NOBODY, false],
  ]);
  // The first one bounced off, so the second one counts; and in Cricket, a dart that brings nothing keeps its color.
  const second = { ...more, game: { ...more.game, dart: 2 }, darts: more.darts.map((dart, n) => (n ? { ...dart, dead: n === 2 } : { ...dart, bed: null })) };
  assert.deepEqual(seen(second), [
    [own, true],
    [NOBODY, false],
  ]);
  assert.deepEqual(seen(before(more)), Array(3).fill([own, false]));
  const { cricket } = states;
  const dead = { ...cricket, darts: [{ ...more.darts[0], dead: true }] };
  assert.deepEqual(seen(dead), [[themeOf().seats[cricket.game.up.seat - 1], false]]);
});

test("a visit is worth what the game counts: marks in Cricket, and nothing where it counts nothing", () => {
  const cricket = states.tactics;
  const [player] = cricket.game.players;
  const event = (marks, points, more = {}) => ({
    id: 70,
    visit: 3,
    dart: null,
    type: "visit",
    beds: [],
    points,
    scored: null,
    marks,
    bust: false,
    player,
    ...more,
  });
  const ask = (one, state = cricket, language = "de") => plan(one, { ...state, match: state.match ?? {} }, { ...ui, language }, themeOf());
  // T18 S18 Bull: 122 points on the board.
  assert.deepEqual([ask(event(6, 122)).full, ask(event(6, 122)).tell.text, ask(event(6, 122)).light.title], ["ton", "6 Marks", "6 Marks"]);
  assert.equal(ask(event(5, 100), cricket, "fr").tell.text, "5 marques");
  assert.deepEqual([ask(event(6, 122)).tell.hot, ask(event(7, 140)).tell.hot], [false, true]);
  assert.deepEqual([ask(event(9, 180)).full, ask(event(9, 180)).tell.text], ["finish", "9 Marks"], "the 180 of Cricket");
  // T12 T14 T13 count nothing, and neither do three T20 in Killer.
  for (const [marks, points] of [
    [0, 117],
    [0, 180],
    [4, 160],
  ])
    assert.equal(ask(event(marks, points)), null);
  assert.equal(ask(event(null, 180), states.killer_8), null);
  // A HomeDarts that says it by itself knows best.
  const told = { worth: { value: 6, unit: "marks", words: "6 Treffer" }, great: 1 };
  assert.equal(ask(event(6, 122, told)).tell.text, "6 Treffer");
  assert.equal(ask(event(null, 180, { scored: 180, worth: { value: 0, unit: "lives", words: "Kein Leben" }, great: 0 })), null);
  // The line below a surprise.
  const by = (state, visit) =>
    plan({ id: 5, visit: 3, type: "trick", trick: "straight", player, dice: 0 }, { ...state, visit: { ...state.visit, ...visit } }, ui, themeOf()).tell.by;
  assert.equal(by(cricket, { points: 117, scored: null, marks: 0 }), `${player.name} · Keine Marks`);
  assert.equal(by(cricket, { points: 60, scored: null, marks: 1 }), `${player.name} · 1 Mark`);
  assert.equal(by(states.golf, { points: 9, scored: 1, marks: null }), `${player.name} · 1 Schlag`);
  assert.equal(by(states.baseball_6, { points: 36, scored: 2, marks: null }), `${player.name} · 2 Runs`);
  assert.equal(by(states.match, { points: 26, scored: 26, marks: null }), `${player.name} · 26`);
  assert.equal(by(states.killer_8, { points: 41, scored: null, marks: null }), player.name, "points are nothing in Killer");
  assert.equal(by(states.match, { points: 57, scored: 0, marks: null, bust: true }), player.name);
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
  assert.equal(ask("personal_best", { record: "highest_checkout", value: 40, previous: 32 }), undefined);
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
  const ask = (id) =>
    plan({ id, type: "visit", visit: 1, dart: null, points: 180, scored: 180, marks: null, beds: [], bust: false, player }, state, ui, themeOf()).tell.count;
  assert.deepEqual([ask(1), ask(1), ask(2), ask(2), ask(3)], [1, 1, 2, 2, 3]);
});

test("a surprise that this skin has no toy for is left to the card", () => {
  const { light, full } = plan({ id: 5, type: "trick", trick: "something_new", player: states.match.game.players[0], dice: 0 }, states.match, ui, themeOf());
  assert.equal(full, null);
  assert.equal(light, undefined);
});

test("the scenes of the hall take turns and grow as those of HomeDarts do", () => {
  const all = ["crack", "search", "hundred"];
  const times = (trick, list, built = all) => list.map((n) => sceneOf(trick, n, built)).map((one) => one && `${one.scene} ${one.round}`);
  assert.deepEqual(times("best_so_far", [1, 3, 5, 7]), ["hundred 1", "hundred 2", "hundred 3", "hundred 1"]);
  // Every fourth visit without a hit has one, and both scenes take turns.
  assert.deepEqual(times("three_misses", [1, 5, 9, 13, 17, 21, 25]), ["crack 1", "search 1", "crack 2", "search 2", "crack 3", "search 3", "crack 1"]);
  // Whoever is overtaken again and again sees the race grow, and never the terminal of too many points.
  assert.deepEqual(times("overtake", [1, 2, 3], BUILT), ["overtake 1", "overtake 2", "overtake 3"]);
  // One that isn't there leaves its turns to the other, so that nobody sees a drawing between two scenes of the hall.
  assert.deepEqual(times("three_misses", [1, 5, 9, 13], ["crack"]), ["crack 1", "crack 2", "crack 3", "crack 1"]);
  assert.deepEqual(times("lonely_one", [1]), [null]);
  assert.deepEqual(times("echo", [1]), [null]);
  assert.equal(BUILT.filter((name) => !Object.keys(TURNS).some((trick) => [1, 5].some((n) => sceneOf(trick, n)?.scene === name))).length, 0);
});

test("the build takes only spaces and comments out of the shaders of three.js", async () => {
  const { shadersOf, tightShaders } = await import("../tools/tight.mjs");
  const code = readFileSync(new URL("../node_modules/three/build/three.module.js", import.meta.url), "utf8");
  const [before, after] = [shadersOf(code), shadersOf(tightShaders(code))];
  assert.ok(before.length > 100);
  // Word by word, so nothing grows together: "a - -b" stays three signs, and "#define A (x)" keeps its space.
  const words = (glsl) =>
    glsl
      .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, " ")
      .replace(/^\s*#define \w+(?=\()/gm, "$&@")
      .match(/[\w.]+|\+\+|--|[^\s\w]/g);
  before.forEach((glsl, n) => assert.deepEqual(words(after[n]), words(glsl)));
  assert.ok(after.join("").length < before.join("").length * 0.9);
});

test("a surprise with a scene of HomeDarts is left to the card, and without one the toy comes as before", async () => {
  const { moment } = await import("../src/parts.js");
  const event = { id: 5, visit: 3, dart: null, type: "trick", mood: "fail", player: states.match.game.players[0], dice: 0 };
  for (const trick of TOYS) {
    for (const effects of ["full", "light"]) assert.equal(moment({ ...event, trick, scene: true }, states.match, { ...ui, effects }), undefined, trick);
    // A HomeDarts without scenes doesn't know the field.
    for (const more of [{}, { scene: false }]) {
      const { full, light } = plan({ ...event, trick, ...more }, states.match, ui, themeOf());
      assert.deepEqual([full, light.picture], ["trick", trick]);
    }
  }
});

test("while somebody takes aim, webs grow over the hall itself, and those of HomeDarts wherever the hall isn't there", async () => {
  const { moment, prepare } = await import("../src/parts.js");
  const event = { id: 5, visit: 3, dart: null, type: "trick", trick: "cobwebs", mood: "fail", player: states.match.game.players[0], dice: 0, scene: true };
  const asked = (effects, more) => moment({ ...event, ...more }, states.match, { ...ui, effects });
  const code = `export const open = () => {}; export const isOpen = () => globalThis.there; export const close = () => {}; export const webs = (tell) => tell;`;
  globalThis.document = { createElement: () => ({ getContext: () => ({ getParameter: () => "A graphics card", getExtension: () => null }) }) };
  globalThis.there = true;
  let away;
  try {
    away = await prepare({ ...ui, file: () => `data:text/javascript,${encodeURIComponent(code)}` });
    assert.deepEqual(
      [1, 2, 3, 4].map((timesAll) => asked("full", { timesAll }).round),
      [1, 2, 3, 1],
    );
    assert.equal(asked("light"), undefined);
    // It never takes the whole screen while somebody aims: where HomeDarts has no scene for it, nothing comes.
    assert.equal(asked("full", { scene: false }), undefined);
    globalThis.there = false;
    assert.equal(asked("full"), undefined);
  } finally {
    away?.();
    delete globalThis.document;
    delete globalThis.there;
  }
});

test("a scene that is due comes in the hall, and as the drawing of HomeDarts wherever the hall isn't there", async () => {
  const { moment, prepare } = await import("../src/parts.js");
  const event = { id: 5, visit: 3, dart: null, type: "trick", mood: "fail", player: states.match.game.players[0], dice: 0, scene: true };
  const asked = (trick, effects, more) => moment({ ...event, trick, ...more }, states.match, { ...ui, effects, file: (name) => name, html: String.raw });
  const code = `export const open = () => {}; export const isOpen = () => globalThis.there; export const close = () => {};
    export const show = (full, theme, tell, { over, scene }, light) => ({ full, over, scene, light, told: tell() });`;
  globalThis.document = { createElement: () => ({ getContext: () => ({ getParameter: () => "A graphics card", getExtension: () => null }) }) };
  globalThis.there = true;
  let away;
  try {
    away = await prepare({ ...ui, file: () => `data:text/javascript,${encodeURIComponent(code)}` });
    for (const trick of Object.keys(TURNS)) {
      globalThis.there = true;
      const { full, over, scene, light, told } = asked(trick, "full");
      assert.deepEqual([full, over, scene, light], ["scene", "screen", true, undefined], trick);
      assert.ok(BUILT.includes(told.scene) && told.round === 1);
      // The moments of the light version, a hall that gave up as the device is too slow, and none at all.
      assert.equal(asked(trick, "light"), undefined, trick);
      globalThis.there = false;
      assert.equal(asked(trick, "full"), undefined, trick);
      // HomeDarts asks for no scene where its moments are small, such as with "light": there, the toy comes as before.
      if (TOYS.includes(trick)) assert.notEqual(asked(trick, "light", { scene: false }), undefined, trick);
    }
  } finally {
    away?.();
    delete globalThis.document;
    delete globalThis.there;
  }
  for (const trick of Object.keys(TURNS)) assert.equal(asked(trick, "full"), undefined, trick);
});

test("the hall is loaded only where a graphics card draws it", async () => {
  const { prepare } = await import("../src/parts.js");
  let back;
  const asks = async (context) => {
    const asked = [];
    globalThis.document = {
      createElement: () => ({ getContext: (kind, wish) => (wish.failIfMajorPerformanceCaveat ? context : assert.fail("the browser may say no")) }),
    };
    try {
      const hall = "export const open = () => {}; export const isOpen = () => true; export const close = () => { globalThis.closed = true; }";
      back = await prepare({ ...ui, file: (name) => (asked.push(name), `data:text/javascript,${hall}`) });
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
    assert.deepEqual([await asks(processor), back], [[], null]);
  for (const card of [
    context("WebKit WebGL", "ANGLE (Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0)"),
    context("Apple GPU"),
    context("WebKit WebGL", null),
  ])
    assert.deepEqual(await asks(card), ["big-show-hall.js"]);
  // And it goes with the last scoreboard that has the skin.
  back();
  assert.ok(globalThis.closed);
});

// A hall that only counts what it was asked for.
function counted({ width = 800, height = 300, moment = null } = {}) {
  const calls = [];
  const director = {
    width,
    height,
    moment,
    now: { width: 1280, height: 720 },
    resize: (room) => calls.push(["moment", room.width, room.height, room.ratio]),
    room: (...room) => calls.push(["scene", ...room]),
  };
  const stage = { beauty: (wanted) => (stage.wanted = wanted) };
  const pace = new Pace({ director, stage, ratio: () => hallState.sharp });
  // The first pictures don't count; `seconds` of play, or at rest.
  const run = (delta, pictures, { work = 0, rests = false } = {}) => {
    pace.rests = rests;
    return Array.from({ length: pictures }, () => pace.frame(delta, work)).every(Boolean);
  };
  run(16.7, 60);
  return { calls, director, stage, pace, run };
}

test("a slow device gives up what nobody misses first, and never the sharpness of what one reads", () => {
  const { calls, director, stage, pace, run } = counted({ moment: {} });
  assert.ok(run(16.7, 90) && !calls.length, "60 pictures a second are fine");
  // Two seconds that are too slow take one thing, and the pictures right after it don't count.
  const slower = (delta) => run(delta, 90) && run(delta, 60);
  assert.ok(slower(30));
  assert.deepEqual(stage.wanted, { edges: 2 });
  assert.deepEqual(calls.at(-1), ["moment", 1280, 720, 1], "a moment has a room of its own");
  director.moment = null;
  assert.ok(slower(30) && stage.wanted.haze === false && !("mirror" in stage.wanted));
  assert.ok(slower(30) && stage.wanted.mirror === false && !pace.half);
  assert.ok(slower(30) && pace.half && !director.flat);
  // Every second picture is left out now, and 30 of them a second are fine.
  assert.deepEqual([pace.due(16.7), Math.round(pace.due(16.7)), pace.due(16.7)], [0, 33, 0]);
  assert.ok(run(33.4, 90) && !director.flat);
  // A score doesn't wait for its turn.
  pace.hurry();
  assert.deepEqual([pace.due(16.7) > 33, pace.due(16.7)], [true, 0]);
  assert.ok(slower(44) && director.flat && stage.wanted.edges === 0, "before the hall loses its edges, what one reads lies over it");
  assert.deepEqual(calls.at(-1), ["scene", 800, 300, 1]);
  assert.ok(slower(44));
  assert.deepEqual(calls.at(-1), ["scene", 800, 300, 0.7]);
});

test("a hall that is too slow whatever it gives up closes, and may try again much later", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { pace, run } = counted({ width: 0 });
  assert.ok(run(100, 20) && pace.step === 0, "one bad second");
  assert.ok(run(100, 20));
  assert.equal(pace.step, 6, "a very slow device doesn't stumble through every step, and the smallest hall is tried before it closes");
  assert.ok(!run(100, 100) && hallState.slow);
  t.mock.timers.tick(80 * 60_000);
  assert.ok(!hallState.slow && pace.step === 6);
  hallState.sharp = 1;
});

test("in the hall in 3D, each double of Killer shines in the color of its owner, too", () => {
  const shines = (state) => {
    let beds;
    const board = { light: { uniforms: { color: { value: new Color() } } }, glow: (given) => (beds = given), mark: { position: { set() {} } } };
    Director.prototype.aim.call({ stage: { board }, desk: {} }, state, modelOf(state, ui, themeOf()));
    // The color alone, however bright it shines.
    return Object.fromEntries(Object.entries(beds).map(([bed, [r, g, b]]) => [bed, [r, g, b].map((part) => Math.round((part / Math.max(r, g, b)) * 100))]));
  };
  const pure = (color) => {
    const { r, g, b } = new Color(color);
    return [r, g, b].map((part) => Math.round((part / Math.max(r, g, b)) * 100));
  };
  const [first, second, third] = themeOf().seats.map(pure);
  const { killer_8: many, x01 } = states;
  assert.deepEqual(shines({ ...many, game: { ...many.game, aim: ["D7", "D20", "D11"] } }), { D7: first, D20: second, D11: third });
  assert.deepEqual(Object.values(shines({ ...x01, game: { ...x01.game, aim: ["T20"] } })), [pure(themeOf().seats[x01.game.up.seat - 1])]);
});

test("scores that come faster than the digits turn leave nothing of the ones before", () => {
  const letters = new Letters(new Uint8Array(readFileSync(new URL("big-show-900.ttf", DIST))).buffer);
  const number = new Number3D(letters);
  number.set("361");
  for (const [text, pause] of [
    ["301", 0.03],
    ["261", 0.12],
    ["241", 0],
    ["99", 0.2],
    ["101", 0.05],
    ["41", 1],
  ]) {
    number.set(text, true);
    for (let time = 0; time < pause; time += 1 / 60) number.move(1 / 60);
  }
  assert.equal(number.move(1 / 60), false);
  const ids = (groups) => groups.map(({ id }) => id).sort();
  assert.deepEqual(ids(number.group.children), ids(number.slots.map(({ group }) => group)));
  assert.deepEqual(
    number.slots.map(({ sign, group }) => [sign, group.visible, group.rotation.x]),
    [
      ["4", true, 0],
      ["1", true, 0],
    ],
  );
});

test("one jolt is no slow device, and neither is a television with few pictures", () => {
  const jolted = counted();
  for (let n = 0; n < 5; n += 1) assert.ok(jolted.run(30, 45) && jolted.run(16.7, 45));
  // A moment is made: its first second doesn't count, nor what came right before it.
  jolted.run(30, 44);
  jolted.pace.jolt();
  assert.ok(jolted.run(60, 60) && jolted.run(16.7, 45));
  assert.equal(jolted.pace.step, 0);
  const television = counted();
  television.pace.beat = 33.3;
  assert.ok(television.run(33.4, 500));
  assert.deepEqual([television.pace.step, television.pace.due(33.4)], [0, 33.4]);
  assert.ok(television.run(50, 45) && television.pace.step === 5);
});

test("a script that takes long gets fewer pictures, as cheaper ones wouldn't help it", () => {
  const { pace, run, stage } = counted();
  assert.ok(run(30, 90, { work: 12 }));
  assert.deepEqual([pace.half, pace.step, stage.wanted], [true, 0, {}]);
  // If that isn't enough, the hall gives up the rest as well.
  assert.ok(run(44, 160, { work: 12 }));
  assert.deepEqual([pace.half, pace.step], [true, 1]);
});

test("what a bad evening took away comes back while nobody throws, and stays away longer each time that it was too much", () => {
  const { pace, run } = counted();
  const minutes = (count) => run(16.7, Math.ceil((count * 60_000) / 16.7));
  const slow = () => run(30, 150) && run(16.7, 60);
  const rest = () => run(33.4, 45, { rests: true });
  slow();
  slow();
  assert.equal(pace.step, 2);
  assert.ok(minutes(4) && rest() && pace.step === 2, "too early");
  assert.ok(minutes(2) && pace.step === 2, "never while somebody throws");
  assert.ok(rest() && pace.step === 1);
  // It was too much: from now on ten minutes, and then twenty.
  slow();
  assert.ok(minutes(6) && rest() && pace.step === 2);
  assert.ok(minutes(5) && rest() && pace.step === 1);
  slow();
  assert.ok(minutes(15) && rest() && pace.step === 2);
  assert.ok(minutes(6) && rest() && pace.step === 1);
  // A slow second in between begins the wait anew.
  assert.ok(minutes(19) && run(30, 45) && minutes(2) && rest() && pace.step === 1);
  assert.ok(minutes(19) && rest() && pace.step === 0);
  assert.ok(minutes(60) && rest() && pace.step === 0);
  const thrifty = counted();
  thrifty.run(30, 90, { work: 12 });
  thrifty.run(33.4, 11000);
  thrifty.run(33.4, 45, { rests: true });
  assert.deepEqual([thrifty.pace.thrift, thrifty.pace.half], [false, false]);
});

test("while nothing happens, every second picture is enough, and that is no sign of a slow device", () => {
  const { pace } = counted({ width: 0 });
  for (let n = 0; n < 200; n += 1) {
    const since = pace.due(16.7, true);
    assert.equal(since > 0, n % 2 === 1);
    if (since) assert.ok(pace.frame(since));
  }
  // A dart lands: its first picture comes at once.
  pace.due(16.7, true);
  assert.ok(pace.due(16.7, false) > 33);
  assert.ok(pace.due(16.7, false) > 16);
  assert.equal(pace.step, 0);
  // Whoever doesn't manage half of the pictures at rest is slow.
  const slow = counted({ width: 0 }).pace;
  for (let n = 0; n < 45; n += 1) slow.frame(slow.due(60, true));
  assert.ok(slow.step > 0);
});

test("the next page begins where this one ended, and one that can't be kept begins anew", () => {
  const kept = new Map();
  const before = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const store = (value) => Object.defineProperty(globalThis, "localStorage", { configurable: true, value });
  const begin = () => {
    const { pace, stage } = counted();
    pace.begin();
    return [pace.step, pace.half, stage.wanted.edges ?? 4];
  };
  try {
    store({ getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) });
    assert.deepEqual(begin(), [0, false, 4]);
    counted().run(30, 90, { work: 12 });
    assert.deepEqual(begin(), [0, true, 4]);
    counted().run(30, 90);
    assert.deepEqual(begin(), [1, false, 2]);
    for (const odd of ["nonsense", "99", "-3"]) {
      kept.set([...kept.keys()][0], odd);
      assert.ok([0, 6].includes(begin()[0]));
    }
    store({
      getItem() {
        throw new Error("no store");
      },
    });
    assert.deepEqual(begin(), [0, false, 4]);
  } finally {
    if (before) Object.defineProperty(globalThis, "localStorage", before);
    else delete globalThis.localStorage;
    hallState.sharp = 1;
  }
});

test("a screen is asked how many pictures it shows, while nothing is drawn", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const before = globalThis.requestAnimationFrame;
  let time = 0;
  try {
    globalThis.requestAnimationFrame = (callback) => queueMicrotask(() => callback((time += time > 150 && time < 320 ? 90 : 33.3)));
    assert.equal(Math.round((await beatOf()) * 10), 333);
    globalThis.requestAnimationFrame = () => {};
    const unseen = beatOf();
    t.mock.timers.tick(2000);
    assert.equal(await unseen, 16.7);
  } finally {
    globalThis.requestAnimationFrame = before;
  }
});

test("a loop is cut once, however many legs it plays in", async () => {
  const [fetched, before] = [[], { fetch: globalThis.fetch, context: globalThis.OfflineAudioContext }];
  let away = true;
  globalThis.fetch = async (address) => (fetched.push(String(address)), { ok: !away, arrayBuffer: async () => new ArrayBuffer(8) });
  globalThis.OfflineAudioContext = class {
    decodeAudioData = async () => ({
      length: 600000,
      numberOfChannels: 1,
      getChannelData: () => Float32Array.from({ length: 600000 }, (_, n) => [0, 0.5, -0.5, 2][n % 4]),
    });
  };
  try {
    await assert.rejects(sounds.heart(), /heart\.m4a didn't load/);
    away = false;
    const bytes = await sounds.heart();
    const view = new DataView(bytes);
    assert.equal(bytes.byteLength, 44 + 211200 * 4);
    // Both sides of the first four moments, as a WAV has them.
    assert.deepEqual(
      Array.from({ length: 8 }, (_, n) => view.getInt16(44 + n * 2, true)),
      [0, 0, 16383, 16383, -16383, -16383, 32767, 32767],
    );
    assert.equal(await sounds.heart(), bytes);
    assert.equal(fetched.length, 2, "once in vain, and once");
  } finally {
    globalThis.fetch = before.fetch;
    globalThis.OfflineAudioContext = before.context;
  }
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

test("a sticker of the card rests beside the board, on none of its fields and not on the screen", async () => {
  const { rest } = await import("../src/parts.js");
  const shapes = [...ROOMS, ...BESIDE, ...PHONES, [1036, 1712], [1080, 1920], [1200, 1600], [900, 900], [1880, 900]];
  for (const [name, state] of Object.entries(states))
    for (const [width, height] of shapes) {
      const where = `${name} in ${width} × ${height}`;
      const place = rest({ ...state, room: { ...state.room, width, height } }, ui);
      assert.ok(place.x >= 0 && place.y >= 0 && place.x + place.width <= 1 && place.y + place.height <= 1, where);
      const model = modelOf(state, ui, themeOf());
      const { board, panel, high } = placesOf(width, height, model.sides.length, model.shape);
      const unit = height / high;
      const [left, top] = [place.x * width, place.y * height];
      const [right, bottom] = [left + place.width * width, top + place.height * height];
      const [x, y] = [width / 2 + board.x * unit, height / 2 - board.y * unit];
      const far = Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
      assert.ok(far > board.scale * unit, `${where}: on the board`);
      const over = [
        Math.min(right, width / 2 + (panel.x + panel.w / 2) * unit) - Math.max(left, width / 2 + (panel.x - panel.w / 2) * unit),
        Math.min(bottom, height / 2 - (panel.y - panel.h / 2) * unit) - Math.max(top, height / 2 - (panel.y + panel.h / 2) * unit),
      ];
      assert.ok(Math.min(...over) <= 0, `${where}: on the screen`);
      // On a monitor and on a tablet, one knows the sticker from the line.
      if (Math.min(width, height) > 700)
        assert.ok(place.height * height > 0.19 * Math.min(width, height), `${where}: ${Math.round(place.height * height)} pixels`);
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

test("the band has a piece for each leg, and enough of each part that no evening goes round in circles", async () => {
  assert.equal(music.setting, "music", "the switch that was there before turns it off");
  assert.equal(music.pieces.length, 3);
  const [asked, before] = [[], { fetch: globalThis.fetch, context: globalThis.OfflineAudioContext }];
  globalThis.fetch = async (address) => (asked.push(new URL(address).pathname.split("/").at(-1)), { ok: true, arrayBuffer: async () => new ArrayBuffer(8) });
  globalThis.OfflineAudioContext = class {
    decodeAudioData = async () => ({ length: 480, numberOfChannels: 2, getChannelData: (k) => new Float32Array(480).fill(k ? -0.5 : 0.5) });
  };
  try {
    for (const { bpm, parts, hooks } of music.pieces) {
      assert.equal(bpm, 122);
      for (const often of ["calm", "grow", "full"]) assert.equal(parts[often].length, 2, often);
      assert.equal(parts.fill, music.pieces[0].parts.fill, "HomeDarts keeps the drums once for all pieces");
      assert.equal(hooks.length, 3);
      for (const sound of [...Object.values(parts).flat(), ...hooks]) {
        const view = new DataView(await sound());
        // It plays faster than it should, and this is what slows it down.
        assert.equal(view.getUint32(24, true), asked.at(-1).includes("hook") ? 24000 : 32000);
        assert.deepEqual([view.byteLength, view.getInt16(44, true), view.getInt16(46, true)], [44 + 480 * 4, 16383, -16383]);
      }
    }
  } finally {
    globalThis.fetch = before.fetch;
    globalThis.OfflineAudioContext = before.context;
  }
  assert.equal(new Set(asked).size, 38);
  assert.deepEqual(
    asked.filter((name) => !names.includes(name)),
    [],
  );
});

test("the band answers a dart in time, with tones that each bar of a piece has, and a roll goes round in one bar", async () => {
  const [asked, before] = [[], { fetch: globalThis.fetch, context: globalThis.OfflineAudioContext }];
  globalThis.fetch = async (address) => (asked.push(new URL(address).pathname.split("/").at(-1)), { ok: true, arrayBuffer: async () => new ArrayBuffer(8) });
  globalThis.OfflineAudioContext = class {
    decodeAudioData = async () => ({ length: 72000, numberOfChannels: 2, getChannelData: () => new Float32Array(72000).fill(0.5) });
  };
  const seconds = async (sound) => {
    const view = new DataView(await sound());
    return (view.byteLength - 44) / 4 / view.getUint32(24, true);
  };
  try {
    for (const { bpm, answers } of music.pieces) {
      assert.equal(answers.tones.length, 8, "calm, grow and full have eight bars");
      for (const bar of answers.tones) {
        assert.ok(bar.length >= 3 && bar.every((tone, n) => Number.isInteger(tone) && (!n || tone > bar[n - 1])), `${bar} go up`);
        assert.ok(bar.at(-1) - bar[0] < 12, "the one after the last is the first one, an octave higher");
      }
      assert.equal(answers.roll, music.pieces[0].answers.roll, "HomeDarts keeps the roll once for all pieces");
      assert.ok(Math.abs((await seconds(answers.roll)) - 240 / bpm) < 1e-4);
      // The silence before the note stays away: 0.12 of 2.25 seconds.
      assert.ok(Math.abs((await seconds(answers.note)) - 2.13) < 1e-4);
    }
  } finally {
    globalThis.fetch = before.fetch;
    globalThis.OfflineAudioContext = before.context;
  }
  assert.deepEqual([...new Set(asked)].sort(), ["organ-note.m4a", "piano-note.m4a", "roll.m4a", "strings-note.m4a"]);
  for (const name of asked) assert.ok(names.includes(name), name);
});

test("everybody plays between two legs and in the leg that decides the match, and HomeDarts knows the rest", () => {
  const side = (legs, sets = 0) => ({ legs, sets });
  const ask = (sides, match = {}, game = {}) =>
    level({ game: { sides, progress: 0.2, over: false, ...game }, match: { legsToWin: 2, setsToWin: 1, result: null, lastLeg: null, ...match } });
  assert.equal(ask([side(0), side(0)]), undefined);
  assert.equal(ask([side(1), side(0)]), undefined, "only one of them can win the match");
  assert.equal(ask([side(1), side(1)]), "full");
  assert.equal(ask([side(1), side(1), side(0)]), "full");
  assert.equal(ask([side(1), side(1)], {}, { progress: 0.7 }), undefined, "the dark end and the heart");
  assert.equal(ask([side(0), side(0)], { legsToWin: 1 }), undefined, "a match of one leg grows as any other");
  assert.equal(ask([side(1, 0), side(1, 1)], { setsToWin: 2 }), undefined);
  assert.equal(ask([side(1, 1), side(1, 1)], { setsToWin: 2 }), "full");
  // The darts are in the board, then they are pulled, and then somebody throws.
  const result = (decides, more) => ({ result: { decides, draw: false, ...more } });
  assert.equal(ask([side(1), side(0)], result("leg"), { progress: 1 }), "full");
  assert.equal(ask([side(1), side(1)], result("match"), { progress: 1 }), undefined, "the winner has a song");
  assert.equal(ask([side(1), side(0)], result("leg", { draw: true }), { progress: 1 }), undefined);
  assert.equal(ask([side(1), side(0)], { lastLeg: { leg: 1 } }, { progress: 0 }), "full");
  assert.equal(ask([side(1), side(0)], { lastLeg: { leg: 1 } }), undefined);
  assert.equal(ask([side(2), side(0)], { lastLeg: { leg: 1 } }, { progress: 0, over: true }), undefined);
  assert.equal(level({ game: { sides: [side(0)], progress: 0.5, over: false }, match: null }), undefined, "a training game");
});
