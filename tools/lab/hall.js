// The hall on a page of its own, with a clock that waits for us: for tools/look.mjs.
import { Director } from "../../src/engine/director.js";
import { Stage } from "../../src/engine/stage.js";
import { lettersReady } from "../../src/light.js";
import * as moments from "../../src/moments/index.js";
import { themeOf } from "../../src/theme.js";
import { Titles, TITLES } from "../../src/titles.js";
import { labUi } from "./ui.js";

const font = await (await fetch("/dist/big-show-900.ttf")).arrayBuffer();
for (const weight of ["900", "600"]) document.fonts.add(new FontFace("Big Show", `url(/dist/big-show-${weight}.ttf)`, { weight }));
await lettersReady();
const states = await (await fetch("/test/states.json")).json();
document.body.style.cssText = "margin:0;height:100vh;container-type:size;overflow:hidden";
document.head.append(Object.assign(document.createElement("style"), { textContent: TITLES }));
const canvas = document.body.appendChild(document.createElement("canvas"));
canvas.style.cssText = "display:block;width:100vw;height:100vh";
const stage = new Stage(canvas, font);
for (const step of stage.steps()) void step;
const director = new Director(stage, themeOf());
// ?en is the hall in English.
const english = location.search === "?en";
director.ui = { ...labUi(english ? { language: "en", t: (key) => ({ winner: "Winner" })[key] ?? key } : {}), play: () => ({ stop() {}, volume() {} }) };
director.room(innerWidth, innerHeight, 1);
director.titles = new Titles(document.body);
director.titles.size(innerWidth, innerHeight);

let now = 0;
window.show = (game, seconds = 3) => {
  director.show(states[game], { cause: "first", events: [], before: null, animate: false }, director.ui);
  for (let t = 0; t < seconds; t += 1 / 60) director.move(1 / 60);
  director.draw();
};
window.play = (name, about) => {
  window.show("match", 0.1);
  const { game, darts } = states.match;
  const known = {
    darts: [...darts, { bed: "BULL", x: 0.01, y: 0.01 }].slice(0, 3),
    name: game.sides[0].name,
    names: [game.sides[0].name],
    color: "#ffb02e",
    text: "121",
    more: [],
    title: name.replaceAll("_", " "),
    by: "60 · Alex",
    from: "120",
    to: "60",
    killer: "#27c4ff",
    out: "Out",
  };
  // `{"scene":true}` is the big surprise of that name.
  const kind = about?.scene ? "scene" : about?.trick || !(name in moments) ? "trick" : name;
  director.open(
    moments[kind],
    { ...known, ...(kind === "trick" ? { trick: name } : {}), ...about, ...(kind === "scene" ? { scene: name } : {}) },
    { width: innerWidth, height: innerHeight, ratio: 1 },
  );
  now = 0;
};
window.until = (time) => {
  for (; now < time - 1e-6; now += 1 / 60) director.move(1 / 60);
  director.draw();
};
window.ready = true;
