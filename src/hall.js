/*
 * The hall for the card: gives it to the scene of a game, lends it to a big moment and takes it back. There is one hall
 * with one WebGL context for everything on a page, so a moment has no shader to wait for and goes on in the very picture that was
 * there.
 */
import { Stage } from "./engine/stage.js";
import { Director } from "./engine/director.js";
import { Titles } from "./titles.js";
import { lettersReady, Light } from "./light.js";
import { roomOf } from "./places.js";
import { still } from "./still.js";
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

  ratio(width, height) {
    const own = Math.min(2, window.devicePixelRatio || 1);
    // Never more than the picture of a large television, and less where the graphics card is small.
    return Math.min(own, Math.sqrt((2560 * 1440) / Math.max(1, width * height))) * state.sharp;
  }
}

/*
 * Watches how long the pictures take, and gives up what nobody misses first: people at the back and the haze, then the mirror of the
 * floor, then every second picture. Only then the hall itself loses pixels, never more than three of ten in each direction, and what
 * one reads lies over it from then on, as sharp as the screen: the board and the scores, by the painter of the light version. Whoever
 * can't do that either gets the light version.
 */
const STEPS = [{}, { few: true }, { few: true, dull: true }, { few: true, dull: true, half: true }];
STEPS.push({ ...STEPS[3], flat: true, sharp: 0.85 }, { ...STEPS[3], flat: true, sharp: 0.7 });
// Where it ended is where the next page begins, one step above it: so a device doesn't stumble each time, and may get better.
const KEPT = "homedarts-big-show pace";
const kept = {
  get step() {
    try {
      return Math.max(0, Math.min(STEPS.length, Number(localStorage.getItem(KEPT)) || 0) - 1);
    } catch {
      return 0;
    }
  },
  set step(step) {
    try {
      localStorage.setItem(KEPT, String(step));
    } catch {
      // A browser that keeps nothing begins anew.
    }
  },
};

export class Pace {
  constructor(hall) {
    this.hall = hall;
    this.list = [];
    this.step = 0;
    this.calm = 0;
    this.waits = 0;
  }

  // How long it is since the last picture, or 0 where the next one is to be left out.
  due(delta) {
    this.waits += delta;
    if (this.half && this.waits < 28) return 0;
    const { waits } = this;
    this.waits = 0;
    return waits;
  }

  frame(delta) {
    if (delta <= 0) return true;
    if (this.calm > 0) {
      this.calm -= 1;
      return true;
    }
    this.list.push(delta);
    if (this.list.length < (delta > 70 ? 20 : 45)) return true;
    const middle = [...this.list].sort((one, two) => one - two)[this.list.length >> 1];
    this.list = [];
    if (middle < (this.half ? 42 : 21)) return true;
    return this.less(middle);
  }

  less(took) {
    // The last step is tried by everybody before the hall closes.
    const last = STEPS.length - 1;
    this.step = this.step < last ? Math.min(last, this.step + (took > 70 ? 3 : took > 45 ? 2 : 1)) : last + 1;
    this.calm = 20;
    kept.step = this.step;
    if (this.step >= STEPS.length) {
      state.slow = true;
      return false;
    }
    this.apply();
    return true;
  }

  apply(step = this.step) {
    this.step = step;
    const { few, dull, half = false, flat = false, sharp = 1 } = STEPS[step];
    const { stage, director } = this.hall;
    if (few) stage.simple();
    if (dull) stage.quality = 1;
    this.half = half;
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
  hall.pace.apply(kept.step);
  hall.ready = !hall.lost;
}

// A tablet that slept, or a driver that began anew, takes the context away: the game goes on in the light version, and the hall is
// built again behind it, a few times.
function lose(hall) {
  hall.lost = true;
  halls.splice(halls.indexOf(hall), 1);
  losses += 1;
  if (losses <= 4) setTimeout(() => open(...opened).catch(() => {}), 3000 * losses);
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
      const since = hall.pace.due(delta);
      if (delta > 0 && since === 0) return true;
      glaze(hall, home, since);
      director.move(seconds(since));
      director.draw();
      if (ui.motion === "reduced") return false;
      if (!hall.lost && hall.pace.frame(since)) return true;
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

// A big moment in 3D: `name` is one of moments/, `tell` what it needs to know, `flat` the same moment in the light version.
export function show(name, theme, tell, { over = "screen", ms }, flat) {
  return {
    over,
    ms,
    mount(root, now, ui) {
      const hall = theHall();
      // A greater moment takes the hall from a smaller one of its card, which still fades. That of another scoreboard goes on.
      if (hall?.lent && hall.card === cardOf(root)) hall.release();
      if (!hall || hall.lent) {
        ui.render(flat.html);
        if (flat.sound) ui.play(flat.sound);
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
        director.move(seconds(since));
        director.draw();
        hall.pace.frame(since);
        if (moment.time < moment.long && !hall.lost) return true;
        end();
        return false;
      };
      frame(0, 0);
      ui.frame(frame);
      const release = (hall.release = () => {
        if (gone) return;
        gone = true;
        director.close();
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
