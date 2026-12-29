/*
 * Big Show: what the card gets. Two shows of the same evening, by `ui.effects`:
 *
 * - "light": a photograph of the hall with everything that a game says, and the moments in CSS. It is all in this file and
 *   its few pictures, so it is there at once, and it stays wherever a device is too slow for more.
 * - "full": the hall itself in 3D, with its sounds, which prepare() gets while the game is quiet.
 */
import { able } from "./able.js";
import { music } from "./band.js";
import { LIGHT } from "./light.js";
import { TITLES } from "./titles.js";
import { FLAT, flat } from "./flat.js";
import { modelOf } from "./paint/model.js";
import { restOf } from "./places.js";
import { themeOf } from "./theme.js";
import { plan } from "./plan.js";
import { REPLAY, replay } from "./replay.js";
import { sounds } from "./sounds.js";

export { music, sounds };

let hall = null;

export async function prepare(ui) {
  if (!able()) return null;
  const made = await import(ui.file("big-show-hall.js"));
  // The game goes on meanwhile: a breath after each step, so that a dart is drawn at once.
  const breathe = () => new Promise((soon) => setTimeout(soon, 24));
  await breathe();
  await made.open(ui, themeOf(ui.settings), breathe);
  hall = made;
  // What HomeDarts calls once no scoreboard of the page has this skin any more.
  return () => {
    hall = null;
    made.close();
  };
}

export const fonts = [
  { family: "Big Show", file: "big-show-900.ttf", weight: "900" },
  { family: "Big Show", file: "big-show-600.ttf", weight: "600" },
];

export const colors = (state, ui) => {
  const { ground, text, muted, tile, seats } = themeOf(ui.settings);
  const up = state?.game.up;
  return { background: ground, text, muted, line: "#ffffff2e", accent: up ? seats[(up.seat - 1) % seats.length] : seats[0], tile, tileText: text };
};

export const styles = `
  .world { position: absolute; inset: 0; width: 100%; height: 100%; display: block; background: #000; }
  ${LIGHT}${TITLES}${FLAT}${REPLAY}
`;

// One object for each way to draw, as long as the settings are the same: the card begins a new scene for another one.
const kept = new Map();
const keep = (key, make) => {
  if (!kept.has(key)) kept.set(key, make());
  return kept.get(key);
};

export const scenes = {
  game(state, ui) {
    const theme = themeOf(ui.settings);
    const key = JSON.stringify(ui.settings);
    if (ui.effects === "full" && hall?.isOpen()) return keep(`full ${key}`, () => hall.scene({ theme }));
    return keep(`light ${key}`, () => flat.scene(theme));
  },
};

// For a surprise that has no toy here, the card has a sticker.
export const rest = (state, ui) => {
  const { sides, shape } = modelOf(state, ui, themeOf(ui.settings));
  return restOf(state.room.width, state.room.height, sides.length, shape);
};

export function moment(event, state, ui) {
  const theme = themeOf(ui.settings);
  const what = plan(event, state, ui, theme);
  if (!what) return what;
  if (what.replay) return replay(what.replay, theme);
  const inHall = ui.effects === "full" && hall?.isOpen();
  if (what.webs) return inHall ? hall.webs(what.webs) : undefined;
  // A scene is made for the hall alone. Without it, the card draws its own.
  if (what.scene) return inHall ? hall.show(what.full, theme, () => what.tell, what) : undefined;
  const light = flat.moment(what, ui, theme);
  if (inHall && what.full) return hall.show(what.full, theme, () => what.tell, what, light);
  return light;
}
