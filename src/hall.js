/*
 * The hall for the card: gives it to the scene of a game, lends it to a big moment and takes it back. There is one hall
 * with one WebGL context for everything on a page, so a moment has no shader to wait for and goes on in the very picture that was
 * there.
 */
import { soundOf } from "./band.js";
import { Stage } from "./engine/stage.js";
import { Director } from "./engine/director.js";
import { Titles } from "./titles.js";
import { lettersReady, Light } from "./light.js";
import { roomOf } from "./places.js";
import { still } from "./still.js";
import { Cobwebs } from "./moments/cobwebs.js";
import * as moments from "./moments/index.js";
import { react } from "./small.js";

const halls = [];
let font = null;
// The device can't do it, whatever it says: everything stays light until the page loads again.
export const state = { slow: false, sharp: 1 };

class Hall {
  constructor(theme) {
    this.canvas = Object.assign(document.createElement("canvas"), { className: "world" });
    this.canvas.dataset.keep = "";
    this.stage = new Stage(this.canvas, font);
    this.theme = theme;
    this.home = null; // the scene that has it
    this.lent = false;
    this.lost = false;
    this.pace = new Pace(this);
    this.ready = false;
    this.canvas.addEventListener("webglcontextlost", () => lose(this));
    halls.push(this);
  }

  *steps() {
    yield* this.stage.steps();
    this.director = new Director(this.stage, this.theme);
    yield;
  }

  // One that is still being built ends as soon as it stands, see open().
  end() {
    this.lost = this.over = true;
    this.canvas.remove();
    if (this.ready) this.stage.destroy();
  }

  ratio(width, height) {
    const own = Math.min(2, window.devicePixelRatio || 1);
    // Never more than the picture of a large television, and less where the graphics card is small.
    return Math.min(own, Math.sqrt((2560 * 1440) / Math.max(1, width * height))) * state.sharp;
  }
}

/*
 * What the hall gives up on a device that is too slow, one after the other: by what it takes of the graphics card, measured, against
 * what one sees of it from three metres. The finest edges take 6 of 100 and nobody misses them; then the haze takes 5, and the mirror
 * of the floor 6, and a quarter of the script. Then every second picture stays away. After that, what one reads lies over the hall as
 * a picture of its own, as sharp as the screen, and only then the hall behind it loses the smoothing of its edges, which leaves half,
 * and at last its pixels, which leaves a third. The people take nothing that one could measure, so they stay. Whoever can't do that
 * either gets the light version.
 */
const STEPS = [{}, { edges: 2 }];
STEPS.push({ ...STEPS[1], haze: false });
STEPS.push({ ...STEPS[2], mirror: false });
STEPS.push({ ...STEPS[3], half: true });
STEPS.push({ ...STEPS[4], flat: true, edges: 0 });
STEPS.push({ ...STEPS[5], sharp: 0.7 });
const [FLAT, LAST] = [5, 6];
// Where it ended is where the next page begins.
const KEPT = "homedarts-big-show quality";
const kept = {
  get() {
    try {
      const said = localStorage.getItem(KEPT) ?? "";
      return { step: Math.max(0, Math.min(LAST, Number.parseInt(said) || 0)), thrift: said.endsWith("+") };
    } catch {
      return { step: 0, thrift: false };
    }
  },
  set({ step, thrift }) {
    try {
      localStorage.setItem(KEPT, `${step}${thrift ? "+" : ""}`);
    } catch {
      // A browser that keeps nothing begins anew.
    }
  },
};
// All in milliseconds. A script that needs longer than this for a picture isn't helped by a cheaper one, only by fewer.
const LONG = 9;
// So long everything has to go well, while somebody plays, until the hall tries to be richer again. Each try in vain doubles it.
const PATIENCE = 300_000;
const LONGEST = 16 * PATIENCE;
// So many pictures don't count while something new is made: a moment, or the hall in another size.
const JOLT = 60;

export class Pace {
  constructor(hall) {
    this.hall = hall;
    this.beat = 16.7; // how long a picture of this screen stays when nobody draws
    this.list = []; // how long the last pictures took, and those while nothing happened
    this.still = [];
    this.work = 0; // what the script took for the ones of the list
    this.step = 0;
    this.thrift = false; // every second picture, as the script is what takes long
    this.slow = 0; // lists in a row that were too slow
    this.calm = JOLT;
    this.waits = 0;
    this.rests = false;
    this.next = false;
    this.fine = 0;
    this.patience = PATIENCE;
    this.tried = false;
  }

  // How long it is since the last picture, or 0 where the next one is to be left out. While nothing happens but that the camera
  // breathes, every second one is enough, which saves nearly half of the power.
  due(delta, rests = false) {
    this.waits += delta;
    this.rests = rests;
    if ((this.half || rests) && !this.next && this.waits < 28) return 0;
    const { waits } = this;
    this.waits = 0;
    this.next = false;
    return waits;
  }

  // Something new is there, such as a score: the next picture has it, whoever's turn it is.
  hurry() {
    this.next = true;
  }

  // Something large is being made: that says nothing about the device.
  jolt() {
    this.calm = JOLT;
    this.list = [];
    this.work = 0;
  }

  // `delta` is how long the picture took, and `work` how long the script of it. Returns whether the hall goes on.
  frame(delta, work = 0) {
    if (delta <= 0) return true;
    if (this.calm > 0) {
      this.calm -= 1;
      return true;
    }
    const { rests } = this;
    const list = rests ? this.still : this.list;
    list.push(delta);
    if (!rests) {
      this.work += work;
      this.fine += delta;
    }
    if (list.length < (delta > 45 ? 20 : 45)) return true;
    const middle = [...list].sort((one, two) => one - two)[list.length >> 1];
    const script = this.work / this.list.length;
    list.length = 0;
    if (!rests) this.work = 0;
    // A television with 30 pictures a second isn't slow.
    if (middle < Math.max(this.half || rests ? 42 : 21, this.beat * 1.26)) {
      this.slow = 0;
      return rests ? this.more() : true;
    }
    this.fine = 0;
    this.slow += 1;
    // One bad second is no slow device, but two in a row are.
    if (this.slow < 2) return true;
    this.slow = 0;
    return this.less(middle, script);
  }

  less(took, script = 0) {
    // What came back a while ago was too much: the next try is later.
    this.patience = this.tried ? Math.min(LONGEST, this.patience * 2) : PATIENCE;
    this.tried = false;
    if (script > LONG && !this.half) this.thrift = true;
    // A device that is much too slow gets there at once. The last step is tried by everybody before the hall closes.
    else if (this.step < LAST) this.step = Math.min(LAST, Math.max(this.step + 1, took > 62 ? LAST : took > 45 ? FLAT : 0));
    else {
      state.slow = true;
      setTimeout(() => (state.slow = false), LONGEST);
      return false;
    }
    this.apply();
    return true;
  }

  // A scoreboard is on for weeks, and what one bad evening took away comes back: one thing at a time, while nobody throws.
  more() {
    if ((!this.step && !this.thrift) || this.fine < this.patience) return true;
    this.fine = 0;
    this.tried = true;
    if (this.thrift) this.thrift = false;
    else this.step -= 1;
    this.apply();
    return true;
  }

  begin() {
    Object.assign(this, kept.get());
    this.apply();
  }

  apply() {
    kept.set(this);
    this.jolt();
    const { half = false, flat = false, sharp = 1, ...beauty } = STEPS[this.step];
    const { stage, director } = this.hall;
    stage.beauty(beauty);
    this.half = half || this.thrift;
    director.flat = flat;
    state.sharp = sharp;
    // A moment has a room of its own, larger than the one of the scene.
    if (director.width) director.ratio = this.hall.ratio(director.width, director.height);
    const { width, height } = director.moment ? director.now : director;
    if (!width) return;
    const ratio = this.hall.ratio(width, height);
    if (director.moment) director.resize({ width, height, ratio });
    else director.room(width, height, ratio);
  }
}

// How long this screen shows a picture, while nothing is drawn: the quickest of some, as the page may be busy.
export const beatOf = () =>
  new Promise((soon) => {
    const list = [];
    let before = null;
    const look = (time) => {
      if (before !== null) list.push(time - before);
      before = time;
      if (list.length < 12) requestAnimationFrame(look);
      else soon(list.sort((one, two) => one - two)[3]);
    };
    requestAnimationFrame(look);
    // Nobody sees the page.
    setTimeout(soon, 2000, 16.7);
  });

// What a hall was opened with, to open it again after its context was lost.
let opened = null;
let losses = 0;

// Everything is made and warm before anybody needs it, in steps with a breath between them.
export async function open(ui, theme, breathe) {
  opened = [ui, theme, breathe];
  if (!font) {
    const answer = await fetch(ui.file("big-show-900.ttf"));
    if (!answer.ok) throw new Error("the font of the show didn't load");
    font = await answer.arrayBuffer();
  }
  await lettersReady();
  await breathe();
  if (halls.length) return;
  const hall = new Hall(theme);
  await breathe();
  for (const step of hall.steps()) {
    void step;
    await breathe();
  }
  const { stage, director } = hall;
  await stage.warm(breathe);
  await director.warm(breathe);
  hall.pace.beat = await beatOf();
  if (hall.over) return stage.destroy();
  hall.pace.begin();
  hall.ready = !hall.lost;
}

// A tablet that slept, or a driver that began anew, takes the context away: the game goes on in the light version, and the hall is
// built again behind it, a few times.
function lose(hall) {
  if (hall.lost) return;
  hall.lost = true;
  halls.splice(halls.indexOf(hall), 1);
  losses += 1;
  if (losses <= 4) setTimeout(() => opened && open(...opened).catch(() => {}), 3000 * losses);
}

// No scoreboard of the page has this skin any more: the graphics card gets back what the hall took of it, three hundred megabytes,
// and the browser its context. Whoever chooses the skin again opens a new one.
export function close() {
  opened = null;
  for (const hall of halls.splice(0)) hall.end();
}

// There is one hall on a page: a second one would make every shader and texture again while somebody throws. A second scoreboard
// is light, and gets the hall for its big moments.
const theHall = () => halls.find((hall) => hall.ready && !hall.lost);
export const isOpen = () => !state.slow && theHall() !== undefined;

const seconds = (delta) => Math.min(0.1, delta / 1000);

// The running game in 3D.
export const scene = (about) => ({
  mount(root, state0, ui) {
    const { theme } = about;
    const hall = theHall();
    if (!hall || hall.home) return still(root, ui, theme);
    const { director } = hall;
    const titles = new Titles(root);
    const home = (hall.home = { root, ui, theme, titles, under: null, last: null });
    if (!hall.lent) enter(hall);
    let room = { width: 0, height: 0 };
    let light = null;
    // The browser makes its own shaders for the first letters over a picture and for the photograph: before a 180 needs them.
    ui.after?.(1800, () => {
      if (hall.lent || light) return;
      photograph(home);
      home.under.root.style.visibility = "hidden";
      const first = new Titles(root);
      first.root.style.opacity = "0.004";
      first.size(room.width, room.height);
      first.third("warm", "Big Show", theme.seats[0], ["180"], "0");
      ui.after(260, () => first.loud("warm2", "Big Show", theme.seats[1], "180"));
      ui.after(520, () => first.root.remove());
    });
    const sized = () => {
      const { width, height } = roomOf(ui, root);
      if (width === room.width && height === room.height) return;
      room = { width, height };
      titles.size(width, height);
      if (!hall.lent && width && height) director.room(width, height, hall.ratio(width, height));
    };
    const frame = (time, delta) => {
      if (hall.lent) return true;
      const since = hall.pace.due(delta, director.resting);
      if (delta > 0 && since === 0) return true;
      const began = performance.now();
      glaze(hall, home, since);
      director.move(seconds(since));
      director.draw();
      if (ui.motion === "reduced") return false;
      if (!hall.lost && hall.pace.frame(since, performance.now() - began)) return true;
      // Too slow for 3D, or the context is gone: the light version takes over in the same picture.
      leave(hall, home);
      titles.off();
      light = still(root, ui, theme);
      light.update(home.last[0], { cause: "first", events: [], before: null, animate: false }, ui);
      return false;
    };
    return {
      update(now, change, ui2) {
        if (light) {
          light.update(now, change, ui2);
          return;
        }
        home.last = [now, change];
        sized();
        home.glass?.show(now, change, ui2, sizeOf(home, home.glass));
        if (hall.lent) {
          photograph(home);
          ui.frame(frame);
          return;
        }
        hall.pace.hurry();
        director.show(now, change, ui2);
        if (change.animate) for (const event of change.events) react(director, event, now, change, ui2);
        if ((change.cause === "first" || change.before?.game.id !== now.game.id) && ui2.motion !== "reduced" && !now.room.preview) director.walkon(now);
        ui.frame(frame);
      },
      destroy() {
        light?.destroy();
        leave(hall, home);
      },
    };
  },
});

// The photograph of the hall as it stands, below the hall: it shows while a moment has the hall.
function photograph(home) {
  if (!home.under) {
    home.under = new Light(home.root, home.ui, home.theme);
    home.root.prepend(home.under.root);
  }
  home.under.root.style.visibility = "";
  const { clientWidth: width, clientHeight: height } = home.root;
  home.under.show(home.last[0], { animate: false }, home.ui, width === home.under.width && height === home.under.height ? null : { width, height });
}

// The room of a scene, where the picture in it has another one.
function sizeOf({ root, ui }, { width, height }) {
  const room = roomOf(ui, root);
  return room.width === width && room.height === height ? null : room;
}

// What one reads, in every pixel of the screen, over a hall that has fewer: the board, the darts and the scores.
function glaze({ director }, home, since) {
  if (!director.flat && home.glass) home.glass.root.style.visibility = "hidden";
  if (!director.flat || !home.last) return;
  if (!home.glass) {
    home.glass = new Light(home.root, home.ui, home.theme, { glass: true });
    home.titles.root.before(home.glass.root);
    home.glass.show(home.last[0], { animate: false }, home.ui, sizeOf(home, home.glass));
  }
  home.glass.root.style.visibility = director.moment ? "hidden" : "";
  if (since > 0) home.glass.go(since);
}

// The hall comes to the scene that has it, as it stands there, or rests where there is none.
function enter(hall) {
  const { director, canvas, home } = hall;
  canvas.remove();
  if (!home) {
    director.quiet();
    return;
  }
  director.wear(home.theme);
  director.titles = home.titles;
  director.ui = home.ui;
  // The letters stand in front of the hall, and so does what one reads.
  (home.glass?.root ?? home.titles.root).before(canvas);
  if (home.under) home.under.root.style.visibility = "hidden";
  if (!home.last) return;
  glaze(hall, home, 0);
  const { clientWidth: width, clientHeight: height } = home.root;
  if (width && height) director.room(width, height, hall.ratio(width, height));
  director.show(home.last[0], { cause: "other", events: [], animate: false }, home.ui);
  director.draw();
}

function leave(hall, home) {
  if (hall.home !== home) return;
  hall.home = null;
  home.under?.destroy();
  home.glass?.destroy();
  if (!hall.lent) enter(hall);
}

// The card that a scene or a moment belongs to: each of them has a root of its own in it.
const cardOf = (root) => root.getRootNode().host?.getRootNode();

// What grows over the hall while somebody takes aim: the game goes on below it, and a dart ends it. Where what one reads lies over the
// hall, and where another moment has it, the card draws its own.
export function webs({ round }) {
  const hall = theHall();
  if (!hall?.home?.last || hall.lent || hall.director.flat) return undefined;
  return {
    over: "scene",
    ms: 20000,
    mount(root, now, ui) {
      const { director, pace } = hall;
      pace.hurry();
      director.webs?.end();
      const grown = (director.webs = new Cobwebs(director, round));
      // Somebody aims, so hardly anything is heard.
      ui.after(4300, () => ui.play(soundOf("cricket", ui), { volume: 0.3 }));
      return { destroy: () => grown.sweep() };
    },
  };
}

// A big moment in 3D: `name` is one of moments/, `tell` what it needs to know, `flat` the same moment in the light version,
// if it has one.
export function show(name, theme, tell, { over = "screen", ms, best }, flat) {
  return {
    over,
    ms,
    best,
    mount(root, now, ui) {
      const hall = theHall();
      // A greater moment takes the hall from a smaller one of its card, which still fades. That of another scoreboard goes on.
      if (hall?.lent && hall.card === cardOf(root)) hall.release();
      if (!hall || hall.lent) {
        if (!flat) return { done: Promise.resolve() };
        ui.render(flat.html);
        if (flat.sound) ui.play(soundOf(flat.sound, ui));
        return { done: new Promise((soon) => ui.after(flat.ms ?? 3000, soon)) };
      }
      const { director, canvas, home } = hall;
      // Until the hall is back, its photograph stands in its place.
      if (home?.last) photograph(home);
      if (home?.glass) home.glass.root.style.visibility = "hidden";
      hall.lent = true;
      hall.card = cardOf(root);
      if (director.moment) director.close();
      const titles = new Titles(root);
      director.wear(theme);
      director.titles = titles;
      director.ui = ui;
      titles.root.before(canvas);
      const size = () => {
        const { width, height } = roomOf(ui, root);
        titles.size(width, height);
        return { width, height, ratio: hall.ratio(width, height) };
      };
      let moment;
      try {
        moment = director.open(moments[name], tell(now, ui), size());
      } catch (error) {
        // The hall goes back to its scene, and the card asks for the light version.
        hall.lent = false;
        director.moment = null;
        director.stage.near.clear();
        enter(hall);
        throw error;
      }
      let end;
      const done = new Promise((soon) => (end = soon));
      let gone = false;
      const frame = (time, delta) => {
        if (gone) return false;
        const since = hall.pace.due(delta);
        if (delta > 0 && since === 0) return true;
        const began = performance.now();
        director.move(seconds(since));
        director.draw();
        hall.pace.frame(since, performance.now() - began);
        if (moment.time < moment.long && !hall.lost) return true;
        end();
        return false;
      };
      hall.pace.jolt();
      frame(0, 0);
      ui.frame(frame);
      const release = (hall.release = () => {
        if (gone) return;
        gone = true;
        director.close();
        hall.pace.jolt();
        hall.lent = false;
        enter(hall);
      });
      return {
        done,
        update(later, change) {
          if (change.cause === "size") director.resize(size());
        },
        destroy: release,
      };
    },
  };
}
