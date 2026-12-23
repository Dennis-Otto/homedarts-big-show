/*
 * Before the first dart: the hall is dark, the lights look for somebody, and each player gets the stage for a moment. Then the
 * lights go up, and the camera comes home. The first dart ends it at once.
 */
import { wallWords } from "../engine/arena.js";
import { FLOOR, hit, mix, out, smooth } from "./kit.js";

export function walkon(d, { sides, title }) {
  const { stage, set, desk, home } = d;
  const { view } = stage;
  const slim = Math.max(0.46, Math.min(1, d.wide / 1.55));
  const few = sides.slice(0, 8);
  // In the beats of the music: two in the dark, then so many for each player, and home on the last chord.
  const BEAT = 60 / 112;
  const START = 2 * BEAT;
  const STEP = (few.length > 4 ? 1 : few.length > 2 ? 2 : 3) * BEAT;
  const END = START + STEP * few.length;
  const LONG = END + 1.5;
  const { places } = d;
  stage.panel.group.visible = true;
  stage.board.group.position.set(places.board.x, places.board.y, 0);
  wallWords(stage.wall, title, "#ffffff");
  const words = few.map((side) => {
    const [front, back] = set.metals.own(side.color).map((metal) => {
      const own = metal.clone();
      own.onBeforeCompile = metal.onBeforeCompile;
      return own;
    });
    const word = set.word(side.name.toLocaleUpperCase(), "gold", { front, side: back, deep: 0.3 });
    const size = word.fit(7.6 * slim, 1.75);
    word.group.scale.setScalar(size);
    word.group.position.set(0, FLOOR, 2.4);
    word.metals = [front, back];
    stage.props.add(word.group);
    return word;
  });
  // Up to the end the board and the screen stay in the dark, behind.
  return {
    long: LONG,
    sounds: [[0, "walk"], ...few.slice(1).map((_, n) => [START + (n + 1) * STEP, "boom", { volume: 0.35 }]), [END + 0.15, "whoosh", { volume: 0.7 }]],
    at(t) {
      const n = Math.min(few.length - 1, Math.max(0, Math.floor((t - START) / STEP)));
      const own = t - START - n * STEP;
      const on = t > START;
      const back = smooth(t, END, LONG);
      words.forEach((word, k) => {
        word.group.visible = on && k === n && back < 0.75;
        if (k !== n) return;
        word.letters.forEach((letter, m) => {
          const up = out(own, m * 0.02, 0.22 + m * 0.02);
          letter.position.y = (1 - up) * -1.15 - (k < few.length - 1 ? smooth(own, STEP - 0.14, STEP) * 1.4 : back * 2);
          letter.rotation.y = (1 - up) * 1.4;
        });
      });
      const side = few[n];
      desk.colors(on ? side.color : d.theme.second, d.theme.second);
      if (back > 0) desk.cue("play", { pace: 3, mode: "fan" });
      else
        desk.cue(on ? "party" : "night", {
          pace: on ? 9 : 5,
          more: on
            ? { wall: 0.35, words: 0.4, tubes: 0.6, burst: 0.2, beams: 0.9, people: 0.7, wild: 0.6, key: 2.5, panel: 0.05, ring: 0.2, crown: 0.4, dark: 0.3 }
            : { beams: 0.5, panel: 0.02, people: 0.14, phones: 0.5 },
          mode: on ? "board" : "people",
        });
      // From the middle of the crowd to the stage, then home.
      const turn = (n % 2 ? 1 : -1) * mix(0.5, 0.34, Math.min(1, own / STEP));
      const near = on
        ? [(Math.sin(turn) * 11) / slim, mix(-1.1, -0.7, own), 2.4 + (Math.cos(turn) * 10.4) / slim]
        : [mix(2.4, 0.6, t / START), mix(-1.3, -1, t / START), 17 / slim];
      const look = on ? [0, -0.65, 2.2] : [0, mix(1.6, 0.4, t / START), 0];
      const k = back * back * (3 - 2 * back);
      view.from.set(mix(near[0], home.from.x, k), mix(near[1], home.from.y, k), mix(near[2], home.from.z, k));
      view.to.set(mix(look[0], home.to.x, k), mix(look[1], home.to.y, k), mix(look[2], home.to.z, k));
      view.fov = mix(26, 24, k);
      view.roll = on ? turn * 0.06 * (1 - k) : 0;
      view.shake = on ? 0.9 * hit(own, 0.02, 6) * (1 - k) : 0;
      set.metals.shine(t * 0.7);
      for (const word of words) for (const metal of word.metals) metal.envMapRotation.set(0, t * 0.9, 0);
      if (on && back === 0)
        set.more
          .fountain(
            [
              [-4.6, FLOOR, 1.2],
              [4.6, FLOOR, 1.2],
            ],
            { long: STEP * 0.6, fast: 7, heat: side.color },
          )
          .at(own);
      else set.more.at(-1);
      d.number.group.visible = back > 0.3;
    },
    end() {
      for (const word of words) {
        word.group.removeFromParent();
        for (const metal of word.metals) metal.dispose();
      }
      d.number.group.visible = true;
    },
  };
}
