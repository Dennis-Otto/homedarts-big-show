/*
 * The director: brings a game into the hall. It knows where the board, the screen and the number stand in a
 * room of any shape, what flies when, where the camera is, and when the lights go down.
 */
import { Color, MathUtils, Vector3 } from "three";
import { Pen } from "../paint/pen.js";
import { paint } from "../paint/paint.js";
import { modelOf } from "../paint/model.js";
import { bedsOf, beside, colorOf, firstOf, stakesOf, middleOf, ORDER, placeOf, placesOf } from "../places.js";
import { bandOf, pulseOf, soundOf } from "../band.js";
import { heatOf, LAYERS } from "../heat.js";
import { words } from "../words.js";
import * as moments from "../moments/index.js";
import { FLOOR, Number3D } from "./stage.js";
import { Desk } from "./desk.js";
import { Frame, slimOf } from "./frame.js";
import { Set } from "../moments/kit.js";
import { Toys } from "./props.js";

const FOV = 24;
const rad = MathUtils.degToRad;
const WHITE = new Color("#ffffff");

/*
 * Who is ahead, and by how much from 0 to 1: the hall leans towards that color, so that one feels it from the corner of the
 * eye. In X01 the fewest points left are ahead, in Golf and Cut-Throat the fewest points, everywhere else the most.
 */
function leadOf({ game }, { sides }) {
  const list = sides.filter((side) => typeof side.value === "number" && !side.out);
  if (list.length < 2) return [null, 0];
  const few = game.mode === "x01" || game.lowestWins === true;
  const [first, second] = [...list].sort((a, b) => (few ? a.value - b.value : b.value - a.value));
  const all = game.mode === "x01" ? (game.start ?? 501) : Math.max(20, Math.abs(first.value), Math.abs(second.value));
  return [first.color, Math.min(1, (Math.abs(first.value - second.value) / all) * 2.2)];
}

// Where nobody sees letters.
const NONE = { shown: null, linesOf: (text) => [text], third() {}, loud() {}, show() {}, off() {} };
const WARM = [
  ["max", [0.2, 1.4, 3]],
  // At last they all bow, and the darts of the others with them.
  ["winner", [0.2, 1.4, 3, 9]],
  ["leg", [0.2, 1.4, 3]],
  ["trick", [0.2, 1.4, 3]],
  // Those with something that nobody else has: a beam of light and a wall of bricks, glass, water, and a long receipt.
  ["scene", [0.2, 2, 5], { scene: "search" }],
  ["scene", [1.2], { scene: "crack" }],
  ["scene", [1.2], { scene: "flood" }],
  ["scene", [5.3], { scene: "terminal", round: 3 }],
];

export class Director {
  static moments = moments;

  constructor(stage, theme) {
    this.stage = stage;
    this.desk = new Desk(stage);
    this.frame = new Frame(stage.view, FLOOR);
    this.set = new Set(stage);
    this.later = [];
    this.played = new Map();
    this.waves = null;
    this.ui = null;
    this.toys = new Toys(stage.world, stage.letters);
    this.moment = null;
    this.webs = null; // what grows over the hall while somebody takes aim, see moments/cobwebs.js
    this.theme = theme;
    this.pen = new Pen(stage.panel.pen);
    this.number = stage.number = new Number3D(stage.letters);
    stage.panel.group.add(this.number.group);
    this.time = 0;
    this.flat = false; // whether what one reads lies over the hall, see hall.js
    this.flights = [];
    this.kick = 0;
    this.model = null;
    this.titles = NONE;
    this.tense = null;
    this.zoom = 0;
    this.rest = 0;
    this.mark = stage.board.mark;
    this.home = { from: new Vector3(), to: new Vector3() };
    this.eye = { from: new Vector3(), to: new Vector3() };
  }

  // Another world of colors, by a setting of the skin.
  wear(theme) {
    if (this.theme === theme) return;
    this.theme = theme;
    this.model = null;
    this.thrown = null;
    this.stage.darts.forEach((one) => (one.group.visible = false));
    this.flights = [];
  }

  // The scene goes: nothing of it goes on.
  quiet() {
    this.ui = null;
    this.titles = NONE;
    this.later = [];
    this.played.clear();
    this.crowd = this.heart = this.layers = null;
    this.webs?.end();
    if (this.moment?.own) this.close();
  }

  // Nothing moves but the breath of the camera, the light and the people.
  get resting() {
    return !this.moment && !this.tense && !this.webs && this.rest > 2.5;
  }

  // No dart is on its way, neither into the board nor out of it.
  get still() {
    return !this.moment && !this.flights.length && this.rest > 0.2;
  }

  colorOf(player) {
    return this.theme.seats[(player.seat - 1) % this.theme.seats.length];
  }

  // In a scene, a sound that still plays doesn't begin again: the one before gives way to it.
  play(name, options) {
    this.played.get(name)?.stop();
    this.played.set(name, this.ui?.play(soundOf(name, this.ui), options));
  }

  // A sound of the scene, now or in a moment.
  sound(name, after = 0, options) {
    this.later.push({ at: this.time + after, run: () => this.play(name, options) });
  }

  // A plate at the edge of the picture, for a while.
  plate(key, name, color, more, small = null, long = 2.6) {
    const { titles } = this;
    titles.third(key, name, color, more, small, this.clear());
    this.later.push({ at: this.time + long, run: () => titles.shown === key && titles.off() });
  }

  // A ring of light through the crown and over the floor.
  wave(color, power = 1) {
    this.waves = { color, power, at: this.time };
    this.stage.board.crown.uniforms.hit.value = [0, 0, power, 0];
  }

  // The match dart has missed: for a breath there is no sound at all.
  hush() {
    for (const one of [this.crowd, ...(this.layers ?? [])]) one?.volume?.(0, 0.05);
    this.heart?.stop();
    this.heart = null;
    this.sound("ohh", 1.05);
    this.later.push({ at: this.time + 2.6, run: () => this.listen() });
  }

  // The dart that could win has missed: the light comes back slowly, and the hall says by how much.
  fell({ bed, dart }, { darts }, stakes) {
    const thrown = darts[dart - 1];
    this.desk.cue("play", { pace: 0.9 });
    if (stakes.decides === "match") this.hush();
    else this.sound("ohh", 0.2);
    const far = thrown?.x === null || !thrown ? null : beside(stakes.beds, thrown.x, thrown.y);
    if (far !== null && far > 0 && far < 30)
      this.plate(
        `miss ${this.time}`,
        `${this.ui.number(far, 1)} mm`,
        this.model.up.color,
        [`${this.say.missed} ${this.ui.bed(stakes.beds.find((one) => one !== "MISS") ?? bed)}`],
        null,
        2.4,
      );
  }

  // Once every moment, small and unseen: afterwards nothing has to be made when it counts.
  async warm(breathe) {
    const { stage } = this;
    const { width, height } = this;
    stage.size(320, 180, 1);
    for (const [name, times, more = {}] of WARM) {
      await breathe();
      this.held ??= { places: null, size: [320, 180] };
      this.open(
        moments[name],
        {
          darts: [
            { bed: "T20", x: 0, y: 0.6 },
            { bed: "T20", x: 0.01, y: 0.6 },
            { bed: "T20", x: -0.01, y: 0.6 },
          ],
          name: "A",
          names: ["A1"],
          text: "1",
          more: ["1"],
          color: "#ffb02e",
          trick: "breakfast",
          count: 3,
          ...more,
        },
        { width: 320, height: 180, ratio: 1 },
      );
      // In a picture of another shape, other things stand in it: the graphics card gets all of them now.
      stage.props.traverse((one) => (one.frustumCulled = false));
      for (const t of times) {
        await breathe();
        this.move(t - this.moment.time);
        await stage.renderer.compileAsync(stage.scene, stage.camera);
        stage.draw(t);
      }
      this.close();
    }
    if (width) this.room(width, height, this.ratio);
  }

  // Where a plate covers nothing that one reads: upright, on the ring with the numbers of the board, just above the screen.
  clear() {
    const { board, high, tall } = this.places;
    return tall ? `${(0.5 - (board.y - this.home.to.y - 1.17 * board.scale) / high) * 100}%` : "";
  }

  room(width, height, ratio) {
    Object.assign(this, { width, height, ratio });
    this.stage.size(width, height, ratio);
    this.settle();
  }

  // Everything goes to its place in this room.
  settle() {
    const { stage, width, height, ratio } = this;
    const places = (this.places = placesOf(width, height, this.model?.sides.length, this.model?.shape));
    // On a tall screen everything stands higher, so that the floor stays below it.
    const lift = Math.max(0, FLOOR + 0.1 - (places.panel.y - places.panel.h / 2));
    places.board.y += lift;
    places.panel.y += lift;
    const { board, panel, high } = places;
    this.far = high / 2 / Math.tan(rad(FOV / 2));
    stage.view.fov = FOV;
    stage.board.group.position.set(board.x, board.y, 0);
    stage.board.group.scale.setScalar(board.scale);
    stage.key.position.set(board.x + 1.5 * board.scale, board.y + 6.2, 7.4);
    stage.panel.size(panel.w, panel.h, (height * ratio * 1.08) / high);
    stage.panel.stand(panel.x, panel.y, panel.z, panel.turn);
    this.home.from.set(0, lift + (places.tall ? 0.1 : 0.16), this.far);
    this.home.to.set(0, lift, 0);
    // The board has another place, and so has its shadow.
    stage.renderer.shadowMap.needsUpdate = true;
    this.write();
    this.webs?.place();
  }

  // The screen says what the state says.
  write(turn = false) {
    const { stage, model, pen, number } = this;
    if (!model) return;
    const { canvas } = stage.panel;
    const hero = paint(pen, canvas.width, canvas.height, model, { solid: true, blocks: this.places.blocks });
    stage.panel.shown();
    number.group.visible = hero !== null;
    if (!hero) return;
    const scale = (hero.size / canvas.height) * stage.panel.height;
    number.set(hero.text, turn);
    number.group.scale.setScalar(scale);
    number.group.position.set(
      (hero.x / canvas.width - 0.5) * stage.panel.width + (number.width * scale) / 2,
      (0.5 - hero.y / canvas.height) * stage.panel.height,
      0.1 + scale * 0.07,
    );
    number.uniforms.color.value.set(hero.color);
  }

  // The first game of a match that nobody has thrown at: the players walk on.
  walkon(state) {
    const { match, game } = state;
    if (!match?.fresh || state.darts.length || game.mode === "bull_off" || this.known === game.id) return;
    this.known = game.id;
    const { width, height, ratio } = this;
    this.open(moments.walkon, { sides: this.model.sides, title: game.name }, { width, height, ratio });
    this.moment.own = true;
  }

  // What the hall sounds like between the darts: people who talk, music that grows with the leg, and a heart when it counts.
  // While one dart can win the match, there is nothing but the heart. Where HomeDarts plays the band (band.js), it has both.
  listen() {
    const { ui, theme, tense } = this;
    if (!ui) return;
    const band = theme.music ? bandOf(ui) : "off";
    const loud = !theme.crowd ? 0 : tense === "match" ? 0.05 : tense ? 0.4 : 1;
    if (band === "none") {
      this.layers = LAYERS.map(([name, quiet, from]) => {
        const now = (this.heat < from ? quiet : 1) * (tense === "match" ? 0 : tense ? 0.45 : 1);
        const layer = ui.play(name, { loop: true, volume: now, music: true });
        layer.volume?.(now, now ? 2 : 1.2);
        return layer;
      });
    } else {
      for (const layer of this.layers ?? []) layer.stop();
      this.layers = null;
    }
    if (theme.crowd) {
      // People are no music: where the hall has none, HomeDarts plays its own.
      this.crowd = ui.play("crowd", { loop: true, volume: loud, music: false });
      this.crowd.volume?.(loud, tense ? 1.6 : 2.5);
    }
    if (tense && band !== "on") {
      const beat = { leg: 0.5, set: 0.7, match: 1 }[tense];
      this.heart = ui.play("heart", { loop: true, volume: beat, music: true });
    } else {
      this.heart?.stop();
      this.heart = null;
    }
  }

  // A leg is over and the next one has begun: who won it, and how.
  between(state, before) {
    const last = state.match?.lastLeg;
    if (!last || last.leg === before) return;
    const { say, ui } = this;
    const [winner] = last.winners;
    if (!winner) return;
    const text = [
      `${ui.t("score_legs")} ${last.leg}`,
      last.checkout ? `${say.checkout} ${last.checkout}` : "",
      last.darts ? say.darts_in.replace("{count}", last.darts) : "",
    ];
    this.later.push({
      at: this.time + 0.5,
      run: () => this.plate(`leg ${last.leg}`, last.winners.map((one) => one.name).join(" & "), this.colorOf(winner), text, null, 4.5),
    });
  }

  // Nobody throws for a while: the hall tells what it knows.
  chat() {
    const { model, say, ui } = this;
    if (!model || !ui || this.height < 300) return;
    const facts = model.sides.flatMap((side) => (side.average === null ? [] : [[side.name, side.color, [`${say.average} ${ui.number(side.average, 1)}`]]]));
    if (model.next && !model.paused) facts.push([model.next, this.theme.second, [say.next]]);
    facts.push(["Big Show", this.theme.seats[0], [model.name]]);
    this.chats = ((this.chats ?? -1) + 1) % facts.length;
    this.plate(`chat ${this.time}`, ...facts[this.chats], null, 5);
  }

  // A state comes: `animate` says whether things move there.
  show(state, change, ui) {
    if (this.moment?.own && change.cause !== "first" && change.cause !== "size") this.close();
    const before = this.model;
    const lastLeg = this.lastLeg;
    this.lastLeg = state.match?.lastLeg?.leg ?? null;
    this.heat = heatOf(state);
    const model = (this.model = modelOf(state, ui, this.theme));
    const { stage, desk } = this;
    if (before?.sides.length !== model.sides.length || before.shape !== model.shape) this.settle();
    this.say = model.say;
    const { animate } = change;
    const tense = model.stakes?.decides ?? null;
    model.tense = tense;
    desk.colors(model.up.color, this.theme.second);
    desk.lean(...leadOf(state, model));
    this.darts(state, change, model);
    this.aim(state, model);
    this.write(animate);
    if (tense !== this.tense) {
      this.tense = tense;
      desk.cue(tense === null ? "play" : tense === "match" ? "match" : "leg", { pace: tense === null ? 1.6 : 2.4 });
    }
    this.rest = 0;
    if (!animate) desk.jump();
    void stage;
    this.listen();
    if (animate) this.between(state, lastLeg);
  }

  darts(state, { animate }, model) {
    const { darts, visit } = state;
    const { stage } = this;
    const { first } = stage.board;
    this.first = firstOf(state);
    if (darts[this.first]) first.position.set(...placeOf(darts[this.first], this.first), first.position.z);
    first.color.set(model.up.color).lerp(WHITE, 0.12).multiplyScalar(1.5);
    const thrown = this.thrown ?? [];
    const now = darts.map((dart, n) => `${visit.id}.${n}.${dart.bed}`);
    stage.darts.forEach((one, n) => {
      const dart = darts[n];
      if (!dart) {
        if (one.group.visible && !(animate && thrown[n] && !this.leave(n))) one.group.visible = false;
        return;
      }
      one.tint(colorOf(state, dart, model.up.color));
      if (now[n] === thrown[n]) return;
      const [x, y] = placeOf(dart, n);
      one.group.visible = dart.bed !== null;
      // Of a visit that somebody entered as its score, nobody knows the beds: there is no dart to see, and none that lands.
      if (!one.group.visible) return;
      const seed = (Math.sin((visit.id + n * 7.3) * 12.9898) * 43758.5453) % 1;
      const pose = { x, y, side: 0.36 + (n - 1) * 0.12 + seed * 0.1, lean: 0.36 + Math.abs(seed) * 0.1 };
      if (!animate) one.fly(pose);
      else this.flights.push({ one, pose, at: this.time, long: 0.17, bed: dart.bed, landed: false });
    });
    this.thrown = now;
  }

  // The darts are pulled: they come out and fall away.
  leave(n) {
    const one = this.stage.darts[n];
    if (this.flights.some((flight) => flight.one === one && flight.out)) return true;
    this.flights.push({ one, out: true, at: this.time + n * 0.05, from: one.group.position.clone(), turn: one.group.rotation.x });
    return true;
  }

  // A moment takes the hall: the board and the camera are its own until it ends.
  open(make, about, { width, height, ratio = this.ratio }) {
    this.close();
    this.webs?.end();
    const { stage } = this;
    this.held = { places: this.places, size: [this.width, this.height] };
    this.resize({ width, height, ratio });
    stage.panel.group.visible = false;
    stage.board.mark.visible = stage.board.first.visible = false;
    this.desk.beat = 0;
    this.say = words(this.ui?.language ?? "en");
    this.moment = { ...make(this, about), time: 0 };
    // One with `until` is cut off there, in the middle of it.
    const ends = (this.moment.sounds ?? []).filter(([, , options]) => options?.until).map(([, sound, { until }]) => [until, sound, null]);
    this.moment.due = [...(this.moment.sounds ?? []), ...ends].sort((a, b) => a[0] - b[0]);
    // The moment has a music of its own: the one of the game is silent below it, and the people are there from afar.
    this.heart?.stop();
    this.heart = null;
    for (const layer of this.layers ?? []) layer.volume?.(0, 0.12);
    this.crowd?.volume?.(0.35, 0.3);
    // A long sound is decoded only when it is asked for: so it is asked for now, and plays when its picture is there.
    for (const [at, sound, options] of this.moment.due) if (at > 0.25 && options !== null) this.ui?.play(soundOf(sound, this.ui), { volume: 0 })?.stop();
    // A surprise has a tune of its own, and the band stops for it.
    if (make === moments.trick) this.ui?.music?.cue("hush");
    this.rehearse();
    return this.moment;
  }

  // The frame goes through the moment once, the start of it now and the rest while it runs, and everything is back in its place
  // afterwards.
  rehearse() {
    const { moment, wide } = this;
    this.unseen(() => this.frame.rehearse(moment, wide, moment.time));
    if (!moment.time) return;
    this.frame.ready();
    moment.at(moment.time, 0);
    this.frame.hold(moment.time);
  }

  // Lets the frame go through a part of the moment, with nobody in the hall who sees or reads it.
  unseen(run) {
    const { desk, titles } = this;
    const { goal, pace, mode, white } = desk;
    this.titles = NONE;
    run();
    this.titles = titles;
    Object.assign(desk, { goal, pace, mode, white });
    this.set.clear();
  }

  // The moment has another room now, such as after a tablet was turned.
  resize({ width, height, ratio }) {
    const same = this.now?.width === width && this.now?.height === height;
    this.now = { width, height };
    this.stage.size(width, height, ratio, true);
    // Only sharper or less sharp, such as on a device that is too slow: the camera stands where it stood.
    if (same && this.moment) return;
    this.wide = width / height;
    // From 0, where the things of a moment stand beside each other, to 1 on an upright screen, where they stand one above the other.
    this.tall = slimOf(this.wide);
    this.people(this.tall);
    if (this.moment) this.rehearse();
  }

  // An upright picture is taken from closer: the first rows come closer to the stage, or nobody would be in it.
  people(tall) {
    const { uniforms, mesh } = this.stage.crowd;
    uniforms.over.value = tall > 0.5 ? 1 : 0;
    mesh.position.set(0, 0.75 * tall, -2.6 * tall);
  }

  close() {
    if (!this.moment) return;
    const { stage, held } = this;
    this.moment.end?.();
    this.moment = null;
    this.set.clear();
    stage.panel.group.visible = true;
    stage.film.set.shock.value = [0, 0, 0, 0];
    stage.film.set.shock2.value = [0, 0, 0, 0];
    // A ring of light that was on its way over the floor doesn't stay there when somebody throws on.
    stage.floor.uniforms.wave.value = [0, 0, -9, 0];
    stage.tubes.uniforms.kick.value = 0;
    this.titles.off();
    this.people(0);
    this.desk.white = 0;
    this.desk.mode = "fan";
    [this.width, this.height] = held.size;
    if (this.width) {
      stage.size(this.width, this.height, this.ratio);
      this.settle();
    }
    if (this.model) this.desk.colors(this.model.up.color, this.theme.second);
    this.desk.cue(this.tense === null ? "play" : this.tense === "match" ? "match" : "leg", { pace: 1.4 });
  }

  // The darts as they are in the board, but for the last ones, which fly again.
  pose(darts, color, from = 3) {
    this.flights = [];
    this.stage.darts.forEach((one, n) => {
      const dart = darts[n];
      one.group.visible = Boolean(dart) && dart.bed !== null && n < from;
      if (!dart) return;
      one.tint(color);
      one.fly(this.poseOf(dart, n));
    });
  }

  poseOf(dart, n) {
    const [x, y] = placeOf(dart, n);
    return { x, y, side: 0.3 + (n - 1) * 0.12, lean: 0.32 + n * 0.035 };
  }

  fly(n, dart, { part, after, near = false }) {
    const one = this.stage.darts[n];
    const pose = this.poseOf(dart, n);
    one.group.visible = true;
    one.fly({ ...pose, part, after, ...(near ? { from: [pose.x + 0.9, pose.y - 0.9, 4.2] } : {}) });
  }

  // The beds that count now have their own light; the ones that can win burn.
  aim(state, model) {
    const stakes = stakesOf(state);
    const beds = {};
    const c = this.stage.board.light.uniforms.color.value.clone();
    const list = bedsOf(state);
    // The colors of the owners in Killer have to be told apart from the board's own green and red.
    const power = stakes ? (stakes.decides === "match" ? 7 : 4) : model.owners ? 2.6 : 1.1;
    for (const bed of list ?? []) {
      c.set(model.owners?.[bed] ?? model.up.color);
      beds[bed] = [c.r * power, c.g * power, c.b * power, 1];
    }
    this.stage.board.glow(beds);
    this.target = list?.length ? middleOf(list[0]) : [0, 0];
    this.desk.target = this.target;
    this.stage.board.mark.position.set(this.target[0], this.target[1], 0.03);
  }

  // What moves by itself: darts, the number, the breath of the camera.
  move(delta) {
    const { stage, desk } = this;
    this.time += delta;
    this.rest += delta;
    if (this.rest > 18 && Math.floor((this.rest - 18) / 16) !== Math.floor((this.rest - delta - 18) / 16)) this.chat();
    const { crown } = stage.board;
    const { hit } = crown.uniforms;
    hit.value[1] += delta;
    if (this.later.length) {
      const due = this.later.filter((one) => one.at <= this.time);
      this.later = this.later.filter((one) => one.at > this.time);
      for (const one of due) one.run();
    }
    const floor = stage.floor.uniforms.wave;
    if (this.waves) {
      const age = this.time - this.waves.at;
      floor.value = [this.places?.board.x ?? 0, 0, age * 8, this.waves.power * Math.exp(-age * 2.2)];
      if (age > 2.5) {
        this.waves = null;
        floor.value = [0, 0, -9, 0];
      }
    }
    // The lamps feel the beat of the band, unless the picture rests or somebody wants it calm.
    const pulse = !this.resting && this.ui?.motion !== "reduced" ? pulseOf(this.ui) : 0;
    if (this.moment) {
      const { moment } = this;
      moment.time += delta;
      desk.beat = pulse * 0.6;
      while (moment.due.length && moment.due[0][0] <= moment.time + 0.008) {
        const [, sound, options] = moment.due.shift();
        if (options === null) this.played.get(sound)?.stop();
        else this.play(sound, options);
      }
      if (this.frame.open) this.unseen(() => this.frame.more(moment.time, delta));
      this.frame.ready();
      moment.at(moment.time, delta);
      this.frame.hold(moment.time);
      desk.move(delta);
      // The way in of the players is no moment of the card: it ends here.
      if (moment.own && moment.time >= moment.long) {
        this.close();
        this.desk.jump();
        this.listen();
      }
      return;
    }
    this.flights = this.flights.filter((flight) => {
      const { one, pose, at, long } = flight;
      const age = this.time - at;
      if (flight.out) {
        const t = Math.max(0, age) / 0.34;
        one.group.position.set(flight.from.x, flight.from.y - t * t * 1.6, flight.from.z + t * 2.2);
        one.group.rotation.x = flight.turn - t * 1.4;
        if (t < 1) return true;
        one.group.visible = false;
        return false;
      }
      const part = age / long;
      one.fly({ ...pose, part, after: Math.max(0, age - long) });
      if (part >= 1 && !flight.landed) {
        flight.landed = true;
        const n = ORDER.indexOf(Number(flight.bed?.slice(1)));
        hit.value = [n < 0 ? 0 : (n * Math.PI) / 10, 0, flight.bed === "MISS" ? 0.3 : ({ T: 1.3, D: 1.1 }[flight.bed[0]] ?? 0.7), 0];
        this.kick = 1;
      }
      return age < long + 1.2;
    });
    this.number.move(delta);
    this.kick *= Math.exp(-delta * 9);
    // The heart: two beats and a pause.
    if (this.tense) {
      const phase = (this.time % 1.1) / 1.1;
      const thump = (at) => Math.exp(-Math.max(0, phase - at) * 14) * (phase >= at ? 1 : 0);
      desk.beat = (thump(0) + thump(0.24) * 0.7) * (this.tense === "match" ? 1 : 0.5);
    } else desk.beat = Math.max(desk.beat * Math.exp(-delta * 6), pulse * 0.4);
    const { mark, first } = stage.board;
    first.visible = this.first >= 0 && !this.flights.some(({ one, landed, out }) => one === stage.darts[this.first] && !landed && !out);
    mark.visible = Boolean(this.tense);
    mark.material.uniforms.time.value = this.time;
    mark.material.uniforms.power.value = this.tense === "match" ? 1 : 0.6;
    mark.material.uniforms.color.value.copy(desk.main);
    desk.move(delta);
    this.webs?.move(delta);
    this.look(delta);
  }

  look(delta) {
    const { stage, home, eye, time, places } = this;
    const t = time;
    // At rest the camera breathes, and after a while it goes for a walk.
    const walk = MathUtils.smoothstep(this.rest, 25, 45);
    const goal = this.tense ? (this.tense === "match" ? 1 : 0.45) : 0;
    this.zoom += (goal - this.zoom) * (1 - Math.exp(-delta * (goal > this.zoom ? 0.55 : 1.8)));
    const breath = (0.05 + walk * 0.4) * this.theme.camera;
    eye.from.copy(home.from);
    eye.to.copy(home.to);
    eye.from.x += Math.sin(t * 0.23) * breath * 1.6;
    eye.from.y += Math.sin(t * 0.31 + 1) * breath * 0.6 + walk * 0.5;
    eye.from.z += walk * 1.6 - this.kick * 0.03;
    // Closer to the bed that wins, so slowly that nobody sees it begin.
    const k = this.zoom * this.zoom * (3 - 2 * this.zoom);
    const { board } = places;
    const bed = [board.x + this.target?.[0] * board.scale, board.y + this.target?.[1] * board.scale];
    const near = places.tall ? 0.2 : 0.26;
    eye.from.x += (bed[0] - eye.from.x) * near * 0.4 * k;
    eye.from.y += (bed[1] - eye.from.y) * near * k;
    eye.from.z *= 1 - near * 0.2 * k;
    eye.to.x += (bed[0] * 0.55 - eye.to.x) * near * 0.4 * k;
    eye.to.y += (bed[1] * 0.5 - eye.to.y) * near * k;
    stage.view.from.copy(eye.from);
    stage.view.to.copy(eye.to);
    stage.view.roll = Math.sin(t * 0.17) * breath * 0.02;
    stage.view.shake = this.kick * 0.12 * this.theme.camera;
  }

  draw() {
    this.stage.bare = this.flat && !this.moment;
    this.stage.still = this.still;
    this.stage.draw(this.time);
  }
}
export { FLOOR };
