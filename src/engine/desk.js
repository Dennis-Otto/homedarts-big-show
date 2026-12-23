/*
 * The desk of the lights. A cue says how the whole hall looks: every lamp, the haze, the people and the
 * film in the camera. The desk goes from one cue to the next, as a person at a real desk does it.
 */
import { Color } from "three";
import { FLOOR } from "./arena.js";

const PLAY = {
  key: 5.6, // the light on the board
  keyWide: 0.4,
  spot: 0, // the follow spot on the bed that wins
  close: 0, // how far the light on the board has gone to that bed
  env: 0.42, // what metal mirrors
  rim: 0.7, // the edges from behind
  dark: 1, // the face of the board
  ring: 1, // the ring of light around it
  crown: 0.9,
  fill: 0.28, // how much the crown shows at rest
  panel: 1,
  number: 1,
  wall: 0.7,
  calm: 1,
  burst: 0,
  words: 0,
  cool: 0, // how far the hall has gone to the second color, so that gold stands out
  tubes: 0.55,
  chase: 0.45,
  beams: 0.6,
  speed: 1,
  haze: 1,
  fog: 0.5,
  people: 0.5,
  wild: 0.03,
  phones: 0.1,
  flash: 0,
  rings: 0.5,
  gloss: 1,
  exposure: 1,
  bloom: 0.13,
  streaks: 0.08,
  edge: 0.6,
  grain: 0.012,
  split: 0, // the fringes of the lens: never where somebody reads
  colorful: 1.1,
  contrast: 0.35,
  black: 0,
  white: 0,
  tint: [1, 1, 1],
};
export const CUES = {
  play: PLAY,
  // Before a dart that can win: the hall holds its breath.
  leg: {
    ...PLAY,
    key: 6,
    keyWide: 0.24,
    spot: 0.35,
    close: 0.6,
    wall: 0.1,
    tubes: 0.12,
    beams: 0.12,
    people: 0.16,
    phones: 0.16,
    rings: 0.2,
    panel: 0.8,
    crown: 0.4,
    dark: 0.5,
    edge: 0.85,
    fog: 0.3,
  },
  match: {
    ...PLAY,
    key: 9,
    keyWide: 0.085,
    spot: 0.4,
    close: 1,
    env: 0.12,
    rim: 0.25,
    dark: 0.32,
    ring: 0.16,
    crown: 0.12,
    fill: 0.05,
    panel: 0.62,
    number: 0.75,
    wall: 0.012,
    tubes: 0,
    beams: 0,
    haze: 1.4,
    fog: 0.26,
    people: 0.05,
    wild: 0,
    phones: 0.3,
    rings: 0.05,
    gloss: 0.9,
    bloom: 0.2,
    streaks: 0.16,
    edge: 1,
    grain: 0.05,
    colorful: 1,
  },
  party: {
    ...PLAY,
    cool: 1,
    wall: 0.55,
    burst: 0.7,
    calm: 0.3,
    tubes: 1.5,
    chase: 1,
    beams: 0.8,
    speed: 2.4,
    fog: 0.4,
    people: 1.3,
    wild: 1,
    phones: 0.2,
    flash: 1,
    rings: 1.6,
    crown: 1.6,
    fill: 0.7,
    bloom: 0.12,
    streaks: 0.14,
    edge: 0.75,
    contrast: 0.5,
  },
  night: {
    ...PLAY,
    key: 0.6,
    env: 0.1,
    rim: 0.4,
    dark: 0.22,
    ring: 0.1,
    crown: 0.1,
    fill: 0.05,
    panel: 0.3,
    wall: 0.03,
    tubes: 0.04,
    beams: 0.05,
    people: 0.08,
    phones: 0.35,
    rings: 0.05,
    edge: 0.9,
  },
  black: {
    ...PLAY,
    key: 0,
    env: 0.03,
    rim: 0.05,
    dark: 0.1,
    ring: 0,
    crown: 0,
    fill: 0,
    panel: 0.05,
    number: 0.2,
    wall: 0,
    tubes: 0,
    beams: 0,
    fog: 0.05,
    people: 0.02,
    phones: 0.15,
    rings: 0,
  },
};

export class Desk {
  constructor(stage) {
    this.stage = stage;
    this.now = { ...PLAY };
    this.goal = PLAY;
    this.pace = 3;
    this.main = new Color("#ffa51f");
    this.second = new Color("#4b2bff");
    this.mainGoal = this.main.clone();
    this.secondGoal = this.second.clone();
    this.leaning = new Color();
    this.wanted = new Color();
    this.leans = 0;
    this.leant = 0;
    this.mode = "fan";
    this.time = 0;
    this.target = [0, 0];
    this.white = 0;
    this.beat = 0; // 0 to 1, how hard the heart beats now
  }

  // Goes to a cue, `pace` is how fast: 1 is slow, 20 at once.
  cue(name, { pace = 3, more = null, mode = null } = {}) {
    this.goal = more ? { ...CUES[name], ...more } : CUES[name];
    this.pace = pace;
    if (mode) this.mode = mode;
  }

  colors(main, second, at = false) {
    this.mainGoal.set(main);
    this.secondGoal.set(second);
    if (at) {
      this.main.copy(this.mainGoal);
      this.second.copy(this.secondGoal);
    }
  }

  // The light behind the stage goes slowly to the color of the one who is ahead.
  lean(color, share) {
    this.leaning.set(color ?? this.secondGoal);
    this.leans = color ? share * 0.8 : 0;
  }

  // Is there at once, for the first picture and after a correction.
  jump() {
    Object.assign(this.now, this.goal);
    this.main.copy(this.mainGoal);
    this.second.copy(this.secondGoal);
  }

  move(delta) {
    const { now, goal, stage } = this;
    const share = 1 - Math.exp(-delta * this.pace);
    for (const key of Object.keys(PLAY)) {
      if (key === "tint") now.tint = now.tint.map((value, n) => value + (goal.tint[n] - value) * share);
      else now[key] += (goal[key] - now[key]) * share;
    }
    this.main.lerp(this.mainGoal, 1 - Math.exp(-delta * 4));
    this.leant += (this.leans - this.leant) * (1 - Math.exp(-delta * 0.5));
    this.wanted.copy(this.secondGoal).lerp(this.leaning, this.stage.panel.group.visible ? this.leant : 0);
    this.second.lerp(this.wanted, 1 - Math.exp(-delta * 2.5));
    this.time += delta * now.speed;
    this.apply();
    void stage;
  }

  apply() {
    const { now, stage, main, second, beat } = this;
    const { board, wall, tubes, floor, crowd, haze, rig, panel, key, left, right, film, scene } = stage;
    key.intensity = now.key * (1 + beat * 0.35);
    key.angle = now.keyWide;
    const { group } = board;
    const [bx, by] = this.target.map((value) => value * group.scale.x);
    key.target.position.set(group.position.x + bx * now.close, group.position.y + by * now.close, 0);
    const { follow, spot } = rig;
    follow.visible = now.spot > 0.01;
    follow.position.set(group.position.x + bx + 2.6, group.position.y + by + 5, 3.4);
    follow.lookAt(2 * follow.position.x - group.position.x - bx, 2 * follow.position.y - group.position.y - by, 2 * follow.position.z);
    spot.power.value = now.spot * (1 + beat * 0.5);
    spot.reach.value = 7.2;
    scene.environmentIntensity = now.env;
    left.intensity = now.rim * 1.6;
    right.intensity = now.rim * 1.6;
    left.color.copy(second).lerp(WHITE, 0.25);
    right.color.copy(main).lerp(WHITE, 0.25);
    board.shared.uDark.value = now.dark;
    board.light.uniforms.color.value.copy(main);
    board.light.uniforms.power.value = now.ring * 3.4 * (1 + beat * 1.2);
    board.crown.uniforms.color.value.copy(main);
    board.crown.uniforms.power.value = now.crown * 2.2;
    board.crown.uniforms.fill.value = now.fill + beat * 0.5;
    panel.uniforms.color.value.copy(main);
    panel.uniforms.power.value = now.panel;
    panel.rim.uniforms.power.value = now.panel;
    for (const one of [wall, tubes, floor, crowd, haze]) {
      one.uniforms.color.value.copy(main);
      one.uniforms.second.value.copy(second);
    }
    for (const one of [wall, haze]) one.uniforms.color.value.lerp(ICE, now.cool);
    wall.uniforms.power.value = now.wall;
    wall.uniforms.burst.value = now.burst;
    wall.uniforms.calm.value = now.calm;
    wall.uniforms.show.value = now.words;
    tubes.uniforms.power.value = now.tubes;
    tubes.uniforms.chase.value = now.chase;
    floor.uniforms.rings.value = now.rings;
    floor.uniforms.gloss.value = now.gloss;
    crowd.uniforms.power.value = now.people;
    crowd.uniforms.wild.value = now.wild;
    crowd.uniforms.phones.value = now.phones;
    crowd.uniforms.flash.value = now.flash;
    haze.uniforms.power.value = now.fog;
    rig.shared.haze.value = now.haze;
    if (stage.number) stage.number.uniforms.power.value = now.number;
    rig.heads.forEach((head, n) => {
      const { uniforms, low, share } = head;
      uniforms.color.value
        .copy(n % 2 ? main : second)
        .lerp(ICE, n % 2 ? now.cool * 0.75 : 0)
        .lerp(WHITE, 0.12);
      uniforms.power.value = now.beams * (low ? 0.8 : 1);
      const [x, y, z] = AIMS[this.mode](head, n, share * 2 - 1, this.time);
      rig.aim(head, x, y, z);
    });
    const { set } = film;
    for (const key2 of ["exposure", "bloom", "streaks", "edge", "grain", "split", "colorful", "contrast", "black", "white"]) set[key2].value = now[key2];
    set.white.value += this.white;
    set.tint.value.set(...now.tint);
  }
}
const WHITE = new Color("#ffffff");
const ICE = new Color("#3f7bff");

// Where each head looks, by its place from -1 (left) to 1 (right).
const AIMS = {
  fan: ({ low, place }, n, s, t) =>
    low
      ? [s * 9 + Math.sin(t * 0.31 + n) * 2.4, 9, -7 + Math.cos(t * 0.23 + n)]
      : [s * 9 + Math.sin(t * 0.27 + n * 0.8) * 2.4, FLOOR, Math.min(-2.6, place.z - 0.4 + Math.cos(t * 0.21 + n) * 1.4)],
  cross: ({ low }, n, s, t) =>
    low ? [-s * 5 + Math.sin(t * 0.9 + n) * 2, 10, -3] : [-s * 7 + Math.sin(t * 0.8 + n * 0.7) * 3, FLOOR, 2 + Math.cos(t * 0.6 + n) * 2],
  up: ({ low, place }, n, s, t) => (low ? [place.x + s * 3 + Math.sin(t + n) * 0.8, 12, place.z] : [s * 16, 7 + Math.sin(t * 1.1 + n * 1.3) * 3, 14]),
  people: ({ low }, n, s, t) =>
    low ? [s * 12 + Math.sin(t * 0.7 + n * 2) * 4, 8, 8] : [s * 13 + Math.sin(t * 0.9 + n * 1.7) * 5, FLOOR - 0.4, 11 + Math.cos(t * 0.8 + n) * 4],
  board: ({ low }, n, s, t) => (low ? [s * 2, 5, -1] : [Math.sin(t + n) * 0.6, 0.1, -0.4]),
};
export { AIMS };
