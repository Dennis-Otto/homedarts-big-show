/*
 * The light version: a photograph of the hall, the board and the darts as pictures, and the screen by the same painter as
 * in 3D. It draws only when something changes; the beams of the hall move by CSS, which costs a tablet nothing.
 */
import { Pen, clear, mix } from "./paint/pen.js";
import { paint } from "./paint/paint.js";
import { modelOf } from "./paint/model.js";
import { bedsOf, colorOf, firstOf, middleOf, ORDER, placeOf, placesOf, RINGS } from "./places.js";

const PLATE = { w: 13.4, h: 6 }; // the photograph of the hall, in units
const BOARD = 3.52; // the picture of the board
const DART = { size: 0.9, x: 0.1 / 0.9, y: 0.1 / 0.9 }; // that of a dart, and where its tip is

export const LIGHT = `
  .hall { position: absolute; inset: 0; overflow: hidden; background: #04040b; }
  .hall > .plate { position: absolute; left: 50%; top: 50%; translate: -50% -50%; background-size: 100% 100%; transition: opacity 1s, filter 1s; }
  .hall > .tone { position: absolute; inset: 0; background: radial-gradient(60% 70% at var(--x) 60%, var(--c), transparent 70%); opacity: .3; mix-blend-mode: screen; transition: opacity .6s; }
  .hall > .ray { position: absolute; top: -6%; width: 15%; height: 118%; transform-origin: 50% 0; background: linear-gradient(#fff9, #fff0 85%); clip-path: polygon(48% 0, 52% 0, 100% 100%, 0 100%); mix-blend-mode: soft-light; animation: ray 9s ease-in-out infinite alternate; }
  .hall > .ray:nth-of-type(2n) { animation-duration: 13s; animation-delay: -5s; }
  @keyframes ray { from { rotate: -13deg; } to { rotate: 15deg; } }
  .hall > canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hall > .ring { position: absolute; border-radius: 50%; border: .35cqh solid #fff; translate: -50% -50%; box-shadow: 0 0 2cqh var(--c), inset 0 0 1cqh var(--c); animation: ring 1.1s ease-out infinite; }
  @keyframes ring { from { scale: 3.6; opacity: 0; } 30% { opacity: 1; } 70% { scale: 1; opacity: 1; } to { scale: 1; opacity: .2; } }
  .hall::after { content: ""; position: absolute; inset: 0; background: radial-gradient(75% 90% at 50% 45%, transparent 55%, #000b); pointer-events: none; }
  .hall.glass { background: none; } .hall.glass > :is(.plate, .tone, .ray), .hall.glass::after { display: none; }
  .hall.leg > .plate { opacity: .45; } .hall.leg > .tone { opacity: .2; }
  .hall.set > .plate, .hall.match > .plate { opacity: .16; } .hall.set > .tone, .hall.match > .tone { opacity: .12; } .hall:is(.leg, .set, .match) > .ray { display: none; }
`;

/*
 * The shadow of a dart whose point is at 0, 0: all of the dart, not only its flight, laid down to the right and shorter than the dart. So
 * it begins where the point sticks, as the light of the hall comes from above.
 */
export function shadow(c, pictures, size) {
  c.transform(0.49, 0.2, 0.01, -0.53, 0, 0);
  for (const picture of pictures) c.drawImage(picture, -size * DART.x, -size * (1 - DART.y), size, size);
}

// A canvas doesn't ask for a font by itself.
export const lettersReady = () => Promise.all([900, 600].map((weight) => document.fonts.load(`${weight} 20px "Big Show"`, "0Aß"))).catch(() => {});

// The pictures of the light version, once for the page.
const pictures = new Map();
export function picture(address) {
  if (!pictures.has(address)) {
    const image = new Image();
    image.src = address;
    pictures.set(address, {
      image,
      ready: image.decode().then(
        () => true,
        () => false,
      ),
    });
  }
  return pictures.get(address);
}
const there = (image) => image.complete && image.naturalWidth > 0;

export class Light {
  // `glass`: only the board and the screen, for a hall in 3D that lies below.
  constructor(root, ui, theme, { glass = false } = {}) {
    this.theme = theme;
    this.kind = glass ? "hall glass" : "hall";
    this.root = document.createElement("div");
    this.root.className = this.kind;
    this.root.innerHTML =
      '<div class="plate"></div><div class="tone"></div><div class="ray" style="left:12%"></div><div class="ray" style="left:46%"></div><div class="ray" style="left:76%"></div><canvas></canvas>';
    root.append(this.root);
    [this.plate, this.tone] = this.root.children;
    this.canvas = this.root.querySelector("canvas");
    this.pen = new Pen(this.canvas.getContext("2d"));
    this.screen = document.createElement("canvas");
    this.screenPen = new Pen(this.screen.getContext("2d"));
    this.plate.style.backgroundImage = `url("${ui.file("hall.webp")}")`;
    this.images = Object.fromEntries(["board", "dart-body", "dart-flight"].map((name) => [name, picture(ui.file(`${name}.webp`))]));
    this.gone = false;
    for (const { ready } of Object.values(this.images)) ready.then(() => this.model && !this.gone && this.draw());
    lettersReady().then(() => {
      this.screenPen.widths.clear();
      this.pen.widths.clear();
      if (this.model && !this.gone) this.write();
    });
    this.flights = [];
    this.time = 0;
    this.ring = null;
  }

  room(width, height) {
    const ratio = Math.min(2, window.devicePixelRatio || 1, 2200 / width);
    Object.assign(this, { width, height, ratio });
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    if (this.model) this.settle();
  }

  settle() {
    if (!this.width || !this.height) return;
    const places = (this.places = placesOf(this.width, this.height, this.model.sides.length, this.model.shape));
    const unit = (this.unit = this.height / places.high);
    const cover = Math.max(1, this.width / (PLATE.w * unit), this.height / (PLATE.h * unit));
    Object.assign(this.plate.style, { width: `${PLATE.w * unit * cover}px`, height: `${PLATE.h * unit * cover}px` });
    this.root.style.setProperty("--x", `${50 + (places.board.x / (places.high * (this.width / this.height))) * 100}%`);
    const { panel } = places;
    this.screen.width = Math.max(8, Math.round(panel.w * unit * this.ratio));
    this.screen.height = Math.max(8, Math.round(panel.h * unit * this.ratio));
    this.write();
  }

  show(state, change, ui, room = null) {
    const before = this.model;
    const model = (this.model = modelOf(state, ui, this.theme));
    model.tense = model.stakes?.decides ?? null;
    this.root.className = `${this.kind} ${model.tense ?? ""}`;
    this.root.style.setProperty("--c", model.up.color);
    this.beds = bedsOf(state);
    const { darts, visit } = state;
    const thrown = this.thrown ?? [];
    this.thrown = darts.map((dart, n) => `${visit.id}.${n}.${dart.bed}`);
    this.darts = darts
      .map((dart, n) => ({
        there: dart.bed !== null,
        at: placeOf(dart, n),
        color: colorOf(state, dart, model.up.color),
        first: n === firstOf(state),
        since: change.animate && this.thrown[n] !== thrown[n] ? this.time : -9,
      }))
      .filter((dart) => dart.there);
    if (room) this.room(room.width, room.height);
    else if (!this.places || before?.sides.length !== model.sides.length || before.shape !== model.shape) this.settle();
    else this.write();
    this.aim();
    this.moves = change.animate && this.darts.some((dart) => dart.since === this.time);
    return this.moves;
  }

  // The same as move(), and nothing while nothing moves.
  go(delta) {
    if (this.moves) this.moves = this.move(delta);
  }

  // One dart can win: rings close in on its bed.
  aim() {
    this.ring?.remove();
    this.ring = null;
    if (!this.model.tense || !this.beds.length) return;
    const { board } = this.places;
    const [x, y] = middleOf(this.beds[0]);
    this.ring = document.createElement("div");
    this.ring.className = "ring";
    const size = 0.3 * board.scale * this.unit;
    Object.assign(this.ring.style, {
      width: `${size}px`,
      height: `${size}px`,
      left: `${this.width / 2 + (board.x + x * board.scale) * this.unit}px`,
      top: `${this.height / 2 - (board.y + y * board.scale) * this.unit}px`,
    });
    this.root.append(this.ring);
  }

  write() {
    paint(this.screenPen, this.screen.width, this.screen.height, this.model, { blocks: this.places.blocks });
    this.draw();
  }

  // Goes on with what moves; returns whether something still does.
  move(delta) {
    this.time += delta / 1000;
    this.draw();
    return this.darts.some((dart) => this.time - dart.since < 0.7);
  }

  draw() {
    if (!this.places) return;
    const { pen, places, unit, ratio, width, height, model } = this;
    const { c } = pen;
    const { board, panel } = places;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    c.setTransform(ratio, 0, 0, ratio, (width / 2) * ratio, (height / 2) * ratio);
    const color = model.up.color;
    this.face(c, board.x * unit, -board.y * unit, board.scale * unit, color, model.tense);
    // The screen: dark glass between two lines of light, and what the floor sees of it.
    const [x, y, w, h] = [(panel.x - panel.w / 2) * unit, -(panel.y + panel.h / 2) * unit, panel.w * unit, panel.h * unit];
    const line = Math.max(1.5, unit * 0.013);
    pen.fill(x, y, w, h, pen.down(x, y, h, "rgba(9,10,17,.93)", "rgba(4,4,8,.95)"));
    pen.fill(x, y, w, h, pen.across(x, y, w, clear(color, 0.09), clear(color, 0)));
    c.save();
    c.shadowColor = color;
    c.shadowBlur = unit * 0.16 * ratio;
    for (const at of [y - line, y + h]) pen.fill(x - line, at, w + line * 2, line, mix(color, "#ffffff", 0.55));
    c.restore();
    c.drawImage(this.screen, x, y, w, h);
    const below = height / 2 - (y + h + line);
    if (below > 6) {
      c.save();
      c.beginPath();
      c.rect(x, y + h + line, w, below);
      c.clip();
      c.globalAlpha = 0.16;
      c.translate(0, 2 * (y + h) + line * 3);
      c.scale(1, -1);
      c.drawImage(this.screen, x, y, w, h);
      c.restore();
    }
  }

  // The board, its crown, the beds that count, and the darts.
  face(c, x, y, unit, color, tense) {
    const { pen } = this;
    c.save();
    c.translate(x, y);
    const glow = c.createRadialGradient(0, 0, unit * 1.2, 0, 0, unit * 2.3);
    glow.addColorStop(0, clear(color, tense ? 0.12 : 0.4));
    glow.addColorStop(1, clear(color, 0));
    c.fillStyle = glow;
    c.fillRect(-unit * 2.4, -unit * 2.4, unit * 4.8, unit * 4.8);
    const { image } = this.images.board;
    const size = BOARD * unit;
    if (there(image)) c.drawImage(image, -size / 2, -size / 2, size, size);
    else this.plain(c, unit);
    const bright = mix(color, "#ffffff", 0.4);
    if (tense) {
      // Only the bed that wins stays in the light.
      const [bx, by] = middleOf(this.beds[0]);
      const dark = c.createRadialGradient(bx * unit, -by * unit, unit * 0.2, bx * unit, -by * unit, unit * 1.15);
      dark.addColorStop(0, "rgba(2,2,6,0)");
      dark.addColorStop(1, "rgba(2,2,6,.82)");
      pen.disc(0, 0, unit * 1.76, dark);
    }
    c.save();
    c.shadowColor = color;
    c.shadowBlur = unit * 0.14 * this.ratio;
    pen.ring(0, 0, unit * 1.415, unit * 0.026, tense ? clear(bright, 0.6) : bright);
    c.restore();
    c.beginPath();
    for (let n = 0; n < 120; n += 1) {
      const a = (n / 120) * Math.PI * 2;
      const long = 1.52 + 0.035 * (1 + Math.sin(a * 3 + 1) * Math.sin(a * 5));
      c.moveTo(Math.sin(a) * unit * 1.485, -Math.cos(a) * unit * 1.485);
      c.lineTo(Math.sin(a) * unit * long, -Math.cos(a) * unit * long);
    }
    Object.assign(c, { lineWidth: unit * 0.02, strokeStyle: clear(color, tense ? 0.25 : 0.95), lineCap: "butt" });
    c.stroke();
    for (const bed of this.beds) this.bed(c, unit, bed, this.model.owners?.[bed] ?? color, tense);
    // Around the one dart that counts in the bull-off, which lies over those that don't.
    const one = this.darts.findIndex(({ first }) => first);
    if (one >= 0 && this.time - this.darts[one].since > 0.13) {
      const [bx, by] = this.darts[one].at;
      pen.ring(bx * unit, -by * unit, unit * 0.127, unit * 0.058, "rgba(0,0,0,.62)");
      pen.ring(bx * unit, -by * unit, unit * 0.127, unit * 0.03, mix(color, "#ffffff", 0.12));
    }
    this.darts.forEach((dart, n) => n !== one && this.dart(c, unit, dart, n));
    if (one >= 0) this.dart(c, unit, this.darts[one], one);
    c.restore();
  }

  bed(c, unit, bed, color, tense) {
    const path = () => {
      c.beginPath();
      if (bed === "BULL") c.arc(0, 0, RINGS.bull * unit, 0, 7);
      else if (bed === "25") {
        c.arc(0, 0, RINGS.outer * unit, 0, 7);
        c.arc(0, 0, RINGS.bull * unit, 7, 0, true);
      } else {
        const at = (ORDER.indexOf(Number(bed.slice(1))) * Math.PI) / 10 - Math.PI / 2;
        const [from, to] = { D: RINGS.double, T: RINGS.treble, S: [RINGS.treble[1], RINGS.double[0]] }[bed[0]];
        c.arc(0, 0, to * unit, at - Math.PI / 20, at + Math.PI / 20);
        c.arc(0, 0, from * unit, at + Math.PI / 20, at - Math.PI / 20, true);
      }
      c.closePath();
    };
    c.save();
    path();
    c.globalCompositeOperation = "lighter";
    c.fillStyle = clear(color, tense ? 0.95 : 0.34);
    c.shadowColor = color;
    c.shadowBlur = unit * (tense ? 0.2 : 0.08) * this.ratio;
    c.fill();
    c.lineWidth = Math.max(1, unit * 0.014);
    c.strokeStyle = mix(color, "#ffffff", 0.6);
    c.stroke();
    c.restore();
  }

  dart(c, unit, { at: [x, y], color, since }, n) {
    const age = this.time - since;
    const part = Math.min(1, age / 0.13);
    const [body, flight] = [this.images["dart-body"].image, this.images["dart-flight"].image];
    const size = DART.size * unit * (1 + (1 - part) * 2.4);
    const swing = age > 0.13 && age < 0.7 ? Math.exp(-(age - 0.13) * 8) * Math.sin((age - 0.13) * 60) * 0.09 : 0;
    c.save();
    c.translate(x * unit + (1 - part) * unit * 0.9, -y * unit + (1 - part) * unit * 1.5);
    if (part >= 1 && age < 0.45) {
      const k = (age - 0.13) / 0.32;
      this.pen.ring(0, 0, unit * (0.05 + k * 0.3), unit * 0.03 * (1 - k), clear(mix(color, "#ffffff", 0.5), 1 - k));
    }
    if (part >= 1 && there(body) && there(flight)) {
      // It lies on the board, and not on the hall behind it.
      c.save();
      c.beginPath();
      c.arc(-x * unit, y * unit, unit * 1.4, 0, 7);
      c.clip();
      c.globalAlpha = 0.42;
      c.rotate((n - 1) * 0.16);
      shadow(c, [tinted(body, "#000000"), tinted(flight, "#000000")], size);
      c.restore();
    }
    c.rotate((n - 1) * 0.16 + swing);
    if (!there(body) || !there(flight)) {
      this.pen.disc(0, 0, unit * 0.035, color);
      c.restore();
      return;
    }
    c.drawImage(body, -size * DART.x, -size * (1 - DART.y), size, size);
    c.drawImage(tinted(flight, color), -size * DART.x, -size * (1 - DART.y), size, size);
    c.restore();
  }

  // Until its picture is there: the board as a drawing.
  plain(c, unit) {
    this.pen.disc(0, 0, unit * 1.34, "#0c0d12");
    ORDER.forEach((number, n) => {
      const a = (n * Math.PI) / 10 - Math.PI / 2;
      const part = (from, to, color) => {
        c.beginPath();
        c.arc(0, 0, to * unit, a - Math.PI / 20, a + Math.PI / 20);
        c.arc(0, 0, from * unit, a + Math.PI / 20, a - Math.PI / 20, true);
        c.fillStyle = color;
        c.fill();
      };
      part(0.09, 1, n % 2 ? "#e6d6ae" : "#15161b");
      for (const ring of [RINGS.treble, RINGS.double]) part(...ring, n % 2 ? "#0d8f4b" : "#d3222f");
      this.pen.text(number, 1.165 * unit * Math.sin((n * Math.PI) / 10), -1.165 * unit * Math.cos((n * Math.PI) / 10), unit * 0.13, { align: "center" });
    });
    this.pen.disc(0, 0, RINGS.outer * unit, "#0d8f4b");
    this.pen.disc(0, 0, RINGS.bull * unit, "#d3222f");
  }

  destroy() {
    this.gone = true;
    this.root.remove();
  }
}

// A white picture in a color, kept.
const tints = new Map();
function tinted(image, color) {
  const key = `${image.src}|${color}`;
  if (!tints.has(key)) {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const c = canvas.getContext("2d");
    c.drawImage(image, 0, 0);
    c.globalCompositeOperation = "multiply";
    c.fillStyle = color;
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.globalCompositeOperation = "destination-in";
    c.drawImage(image, 0, 0);
    if (tints.size > 24) tints.clear();
    tints.set(key, canvas);
  }
  return tints.get(key);
}
