/*
 * The stage of the big surprises: the same hall, toys and board as the small ones have, but a whole little story with a beginning, a
 * silence and a punchline. A scene (scenes/) says for each time what the camera, the lamps and the title do.
 */
import { Group } from "three";
import { sceneWords } from "../scene-words.js";
import { TITLE } from "./kit.js";
import * as scenes from "./scenes/index.js";
import { CAMERA, HIGH, LIGHT, setBoard, showOf } from "./tricks.js";

const CALM = [0, 0, 0, 0];

export function scene(d, { scene: name, round = 1, darts, color, value = null, times = 1, dice = 0, own = { hair: color }, name: player = "", points = null }) {
  const { stage, set, desk, toys } = d;
  const { view, board } = stage;
  toys.golden = false;
  const up = setBoard(d);
  d.pose(darts, color, 3);
  const all = new Group();
  const guests = [];
  const on = (group, ...list) => {
    group.add(...list);
    guests.push(...list);
  };
  const word = sceneWords(d.ui?.language ?? "en");
  const say = (key, values = {}) => word(key).replace(/\{(\w+)\}/g, (all, one) => values[one] ?? all);
  const made = scenes[name]({
    ...{ d, toys, all, on, board: board.group, darts, color, value, times, round, own, up, v: dice, name: player, points, say },
  });
  stage.props.add(all);
  desk.colors(...(made.colors ?? [color, d.theme.second]), true);
  set.colors(color, "#ffffff", "#ffd23f", d.theme.second);
  const usual = (up ? made.high : made.camera) ?? (up ? HIGH : CAMERA);
  const show = made.free ? [] : showOf(board, guests, all, made.seen);
  const low = made.low ?? (up ? TITLE + 0.05 : 0.12);
  const light = (now, pace) => {
    const { cue = "party", mode = "fan", light: more } = now;
    desk.cue(cue, { pace: now.pace ?? pace, more: { ...(cue === "party" ? { ...LIGHT, ...made.light } : {}), ...more }, mode });
  };
  light(made.at(0) ?? {}, 30);
  const { wide } = d;
  desk.jump();
  return {
    show,
    long: made.long,
    sounds: made.sounds ?? [],
    at(t, delta) {
      const now = made.at(t, delta) ?? {};
      light(now, 10);
      // Who turns the phone meanwhile has water and glass from edge to edge all the same.
      stage.near.scale.x = d.wide / wide;
      const drift = t * 0.08;
      const { from, to } = usual;
      view.from.set(...(now.from ?? [from[0] + drift, from[1] + drift * 0.3, from[2] - drift]));
      view.to.set(...(now.to ?? [to[0], to[1] - (up ? 0 : 0.38), to[2]]));
      view.fov = now.fov ?? usual.fov;
      view.roll = now.roll ?? 0;
      view.shot = now.shot ?? 0;
      view.low = now.low ?? low;
      view.shake = now.shake ?? 0;
      const { shock = null } = now;
      stage.film.set.shock.value = shock !== null && t > shock && t < shock + 0.4 ? [0.5, 0.6, (t - shock) * 2, 0.03 * (1 - (t - shock) / 0.4)] : CALM;
      set.metals.shine(t * 0.5);
      if (now.title) {
        // It is the joke, so it is larger than the name of a small surprise.
        const { text, color: tint = color, below } = now.title;
        d.titles.loud(`scene ${text}`, text, tint, below, [8.5, 6, 5][d.titles.linesOf(text).length - 1]);
      } else d.titles.off();
    },
    end() {
      all.removeFromParent();
      for (const one of guests) one.removeFromParent();
      board.group.rotation.set(0, 0, 0);
      stage.near.clear();
      stage.near.scale.x = 1;
      made.end?.();
    },
  };
}
