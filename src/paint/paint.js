/*
 * The painter: what the screen of the hall shows, in any shape from a phone to a wall. The number of who
 * throws is left out where the hall has it in solid digits (`solid`); then the painter only says where it stands.
 */
import { shortNames, signed } from "../names.js";
import { clear, LINE, mix, MUTED, WHITE } from "./pen.js";

const DARK = "#07080c";
// The colors of a note, by what it is about.
const LOUD = { bust: "#ff4a4a", paused: "#ff4a4a", aim: WHITE };

export function paint(p, w, h, model, { solid = false, blocks = 1 } = {}) {
  p.c.clearRect(0, 0, w, h);
  const pad = Math.min(w * 0.045, h * 0.07);
  const area = { x: pad, y: pad, w: w - pad * 2, h: h - pad * 2 };
  if (model.tense) return tense(p, area, model, solid);
  if (model.kind === "killer") return killer(p, area, model);
  if (model.rows) return cricket(p, area, model, blocks);
  if (model.throws) return bullOff(p, area, model);
  if (model.card) return scorecard(p, area, model);
  return usual(p, area, model, solid);
}

/*
 * The name of a side, or of whoever throws for the bull. It gets narrower and smaller first, as every text; where that isn't enough,
 * it loses letters, so that nobody takes it for another one that stands beside it, and those that stay are a little larger.
 */
function nameIn(p, model, { name }, x, y, size, { max, narrow = 0.8, small = 0.62, ...more }) {
  const left = toldApart(p, model, name, size, { max, narrow, small });
  return p.text(left?.text ?? name, x, y, size, { max, narrow, small: left?.small ?? small, ...more });
}

// What is left of a name in this room, as { text, small }, and null where it can't be told from the others any more.
function toldApart(p, model, name, size, { max, narrow, small }) {
  const least = p.wide(p.wide(name, size) * narrow > max ? signed(name) : name, size) * narrow * small;
  if (least <= max) return { text: name, small };
  const names = (model.throws ?? model.sides).map((one) => signed(one.name));
  for (const less of [1.18, 1, 0.8, 0.6, 0.45]) {
    const text = shortNames(names, (sign) => p.wide(sign, 1), max / (size * narrow * small * less))[names.indexOf(signed(name))];
    if (text) return { text, small: small * Math.min(1, less) };
  }
  return null;
}

/*
 * The usual screen: who throws has most of it, with the score as large as it gets, three places for the three darts, and in
 * letters of its own what to throw next. The others stand below.
 */
function usual(p, { x, y, w, h }, model, solid) {
  const { sides, up, alone } = model;
  const slim = w / h < 1.05;
  const others = alone ? [] : sides.length === 2 ? sides.filter((side) => side !== up) : sides;
  const columns = !others.length ? 0 : slim ? (others.length > 4 ? 2 : 1) : others.length <= 4 ? others.length : Math.ceil(others.length / 2);
  const rows = columns ? Math.ceil(others.length / columns) : 0;
  const gap = Math.min(w, h) * 0.024;
  const share = !rows ? 0 : slim ? Math.min(0.5, (sides.length === 2 ? 0.17 : 0.105) * rows) : [0, sides.length === 2 ? 0.2 : 0.25, 0.4][rows];
  const strip = { x, y: y + h * (1 - share), w, h: h * share };
  others.forEach((side, n) => {
    const [wide, high] = [(w - gap * (columns - 1)) / columns, (strip.h - gap * (rows - 1)) / rows];
    cell(p, x + (n % columns) * (wide + gap), strip.y + Math.floor(n / columns) * (high + gap), wide, high, side, model);
  });
  return hero(p, { x, y, w, h: h - strip.h - (rows ? gap * 1.6 : 0) }, model, { solid, slim });
}

/* One dart for it all: nothing but the number, and the bed. ------------------------------------------------------ */
function tense(p, { x, y, w, h }, model, solid) {
  const { color } = model.up;
  const line = h * 0.13;
  nameIn(p, model, model.up, x, y + line / 2, line * 0.62, { color, max: w * 0.52 });
  p.text(model.say[model.tense], x + w, y + line / 2, line * 0.42, { align: "right", weight: 600, color: WHITE, max: w * 0.44, spacing: 0.1 });
  p.fill(x, y + line * 1.12, w, Math.max(2, h * 0.006), clear(color, 0.8));
  const text = model.number;
  const list = model.chips.length ? model.chips : model.target ? [model.target] : [];
  const low = y + line * 1.5;
  const room = { h: y + h - low, w: w * (list.length ? 0.6 : 1) };
  let made = null;
  if (text !== null) {
    const size = Math.min(room.h * 0.8, room.w / Math.max(1.4, p.wide(text, 1)));
    made = { x: x + size * 0.02, y: low + room.h / 2, size, text, color };
    if (!solid) number(p, made);
  }
  if (list.length) {
    const from = text === null ? x : Math.max(x + w * 0.5, made.x + p.wide(text, made.size) + w * 0.05);
    const wide = x + w - from;
    const size = Math.min(room.h * 0.34, wide / Math.max(1.7, p.wide(list[0], 1) * 1.35));
    p.plate(from, low + room.h / 2 - size * 0.95, wide, size * 1.9, color, 0.16);
    p.text(list[0], from + wide / 2, low + room.h / 2, size, { align: "center", color: DARK, max: wide * 0.8 });
  }
  return made;
}

/* Who throws ------------------------------------------------------------------------------------------------- */
function plate(p, x, y, w, h, side, model, { max = w } = {}) {
  const size = h * 0.56;
  const inside = Math.min(max - h * 0.9, p.wide(side.name, size));
  const wide = inside + h * 0.95;
  p.plate(x, y, wide, h, p.across(x, y, wide, side.color, mix(side.color, "#ffffff", 0.32)));
  nameIn(p, model, side, x + h * 0.48, y + h * 0.5, size, { color: DARK, max: inside * 1.01 });
  return wide;
}

// Numbers beside the name, as large as the name: what is worth saying is worth reading.
function stats(p, x, y, w, h, list) {
  let at = x + w;
  const size = h * 0.56;
  for (const [label, value] of list) {
    const wide = p.wide(value, size) + p.wide(label, size, { weight: 600 }) + size * 0.3;
    if (at - wide < x + size * 0.6) break;
    p.text(value, at, y + h / 2, size, { align: "right" });
    p.text(label, at - p.wide(value, size) - size * 0.3, y + h / 2, size, { weight: 600, color: MUTED, align: "right" });
    at -= wide + size * 1.1;
  }
}

// A place for a dart: what it brought, or an empty frame.
function slot(p, x, y, w, h, text) {
  const s = h * 0.14;
  if (text) p.plate(x, y, w, h, "rgba(222,228,245,.15)", 0.14);
  else {
    const t = Math.max(1.5, h * 0.035);
    p.c.beginPath();
    p.c.moveTo(x + s, y + t / 2);
    p.c.lineTo(x + w - t / 2, y + t / 2);
    p.c.lineTo(x + w - s, y + h - t / 2);
    p.c.lineTo(x + t / 2, y + h - t / 2);
    p.c.closePath();
    p.c.lineWidth = t;
    p.c.strokeStyle = LINE;
    p.c.stroke();
  }
  p.text(text, x + w / 2, y + h / 2, h * 0.54, { align: "center", max: w * 0.8, small: 0.45 });
}

// How large the bed is that is to be thrown next, in a place that is `w` wide and `h` high.
const wayOf = (p, w, h, [bed], more) => Math.min(h * (more ? 0.47 : 0.8), w / (p.wide(bed, 1) + 0.86));

/*
 * What to throw next: no plate, as a dart that sticks has one, but the bed in the color of who throws behind an arrow, and
 * below it the way after that, or what it leaves. While the board counts no darts, that stands here behind the sign for a pause.
 */
function way(p, x, y, w, h, { beds, leaves }, own, paused) {
  const color = paused ? LOUD.paused : own;
  const [bed, ...rest] = beds;
  const more = [rest.join("  "), leaves].filter(Boolean).join("  ");
  const size = wayOf(p, w, h, beds, more);
  const small = Math.min(size * 0.62, h * 0.3);
  const tall = size + (more ? small * 1.6 : 0);
  const top = y + (h - tall) / 2;
  const { c } = p;
  if (paused) for (const bar of [0, 0.32]) p.fill(x + size * bar, top, size * 0.2, size, color);
  else {
    c.beginPath();
    c.moveTo(x, top + size * 0.14);
    c.lineTo(x + size * 0.56, top + size * 0.5);
    c.lineTo(x, top + size * 0.86);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }
  p.text(bed, x + size * 0.82, top + size / 2, size, { color: mix(color, "#ffffff", paused ? 0.1 : 0.35), max: w - size * 0.82, small: 0.4 });
  p.text(more, x + size * 0.82, top + tall - small / 2, small, { color: "rgba(245,247,252,.85)", max: w - size * 0.82, narrow: 0.7, small: 0.5 });
}

function progress(p, x, y, w, h, { at, of }, color) {
  const gap = Math.min(w / of / 3, h * 0.6);
  const one = (w - gap * (of - 1)) / of;
  for (let n = 0; n < of; n += 1) p.fill(x + n * (one + gap), y, one, h, n < at - 1 ? clear(color, 0.75) : n === at - 1 ? WHITE : LINE);
}

function hero(p, { x, y, w, h }, model, { solid, slim }) {
  const { up, noteKind } = model;
  const { color } = up;
  const top = Math.min(h * (slim ? 0.17 : 0.18), w * 0.13);
  let at = x + plate(p, x, y, w, top, up, model, { max: w * (model.stats.length || model.legs ? 0.56 : 1) }) + top * 0.22;
  const pips = [...(model.sets ? [up.sets] : []), ...(model.legs ? [up.legs] : [])];
  pips.forEach((value, n) => {
    pip(p, at, y, top, value, color, n === 0 && pips.length > 1);
    at += top * 1.12;
  });
  stats(p, at, y, x + w - at, top, model.stats);
  let bottom = y + h;
  if (model.steps) {
    const { at: now, of, label, more } = model.steps;
    const thick = Math.max(3, h * 0.028);
    bottom -= thick;
    progress(p, x, bottom, w, thick, model.steps, color);
    const size = top * 0.5;
    if ((label || more) && h > 150) {
      bottom -= size * 1.75;
      p.text(`${more || label} ${now}/${of}`, x, bottom + size * 0.85, size, { weight: 600, color: MUTED });
    } else bottom -= size * 0.35;
  }
  if (model.note && !(model.paused && model.slots.length)) {
    const size = Math.min(top * 0.62, h * 0.12);
    const loud = LOUD[noteKind] ?? (noteKind === "won" ? color : MUTED);
    bottom -= size * 1.5;
    p.text(p.wide(model.note, size) > w * 1.25 ? model.short : model.note, x, bottom + size * 0.85, size, { color: loud, max: w, narrow: 0.7, small: 0.5 });
  }
  const middle = { y: y + top + h * 0.06, h: 0 };
  middle.h = bottom - middle.y - (model.steps || model.note ? 0 : h * 0.02);
  const { slots, number: text, advice } = model;
  const row = slim || w / middle.h < 1.35;
  const gap = Math.min(w, h) * 0.022;
  let place = { x, y: middle.y, w, h: middle.h };
  // Side by side, in a place that is `wide`.
  const beside = (left, top, wide, high) => {
    const one = (wide - gap * (slots.length - 1)) / slots.length;
    slots.forEach((text, n) => slot(p, left + n * (one + gap), top, one, high, text));
  };
  if (slots.length && row) {
    // Below the number, and what to throw next behind it.
    const high = Math.min(middle.h * 0.3, w * 0.17);
    beside(x, middle.y + middle.h - high, w, high);
    place = { ...place, h: middle.h - high - gap * 1.4 };
  } else if (slots.length) {
    const least = text === null ? w * 0.5 : Math.min(w * 0.36, middle.h * 0.85);
    const taken = text === null ? 0 : Math.min(w - least - gap * 2.4, middle.h * 0.98 * p.wide(text, 1));
    const wide = Math.min(w - taken - gap * 2.4, middle.h * 1.45);
    const left = x + w - wide;
    if (advice) {
      const high = Math.min(middle.h * 0.28, wide * 0.2);
      beside(left, middle.y, wide, high);
      way(p, left, middle.y + high + gap * 2, wide, middle.h - high - gap * 2, advice, color, model.paused);
    } else {
      const high = (middle.h - gap * (slots.length - 1)) / slots.length;
      slots.forEach((one, n) => slot(p, left, middle.y + n * (high + gap), wide, high, one));
    }
    place = { ...place, w: w - wide - gap * 2.4 };
  }
  if (text === null) return null;
  let head = 0;
  if (model.label) {
    head = Math.min(top * 0.62, place.h * 0.2);
    p.text(model.label, x, place.y + head * 0.5, head, { weight: 600, color: MUTED, max: place.w });
    head *= 1.5;
  }
  let size = Math.min((place.h - head) * 0.94, place.w / Math.max(1, p.wide(text, 1)));
  let middleOf = place.y + head + (place.h - head) / 2;
  if (advice && row) {
    // Behind the number, or below it where that takes the whole width.
    const left = x + p.wide(text, size) + gap * 3;
    const all = place.h - head;
    const high = Math.max((all - size) * 0.8, all * 0.22);
    const more = advice.beds.length > 1 || advice.leaves;
    if (wayOf(p, x + w - left, all, advice.beds, more) > wayOf(p, w, high, advice.beds, more) * 0.7)
      way(p, left, place.y + head, x + w - left, all, advice, color, model.paused);
    else {
      size = Math.min(size, all - high);
      middleOf = place.y + head + (all - high) / 2;
      way(p, x, place.y + place.h - high, w, high, advice, color, model.paused);
    }
  }
  const made = { x: x + size * 0.01, y: middleOf, size, text, color };
  if (!solid) number(p, made);
  return made;
}

// The number of the light version: the same digits, drawn with a face, an edge and their light on the screen.
export function number(p, { x, y, size, text, color }) {
  const edge = Math.max(1, size * 0.028);
  p.text(text, x + edge * 1.4, y + edge * 1.4, size, { color: mix(color, "#000000", 0.62) });
  p.text(text, x, y, size, { color, glow: size * 0.06 });
  p.text(text, x, y, size, { color: mix(color, "#ffffff", 0.75) });
  p.text(text, x, y + size * 0.012, size, { color: p.down(0, -size, size, "#ffffff", "#fffaf0", mix(color, "#ffffff", 0.45), color) });
}

/* The others --------------------------------------------------------------------------------------------------- */
function cell(p, x, y, w, h, side, model) {
  const { color, up } = side;
  const { c } = p;
  c.save();
  if (side.out) c.globalAlpha = 0.35;
  p.fill(x, y, w, h, up ? p.across(x, y, w, clear(color, 0.62), clear(color, 0.2)) : "rgba(222,228,245,.065)");
  const bar = Math.max(3, Math.min(w * 0.02, h * 0.08));
  p.fill(x, y, bar, h, color);
  const [left, right] = [x + bar + Math.min(w * 0.05, h * 0.22), x + w - Math.min(w * 0.045, h * 0.2)];
  // Who throws has the score above in large: here is what this visit has brought.
  const score = up && model.sides.length > 2 ? ((w > h * 4 || h > w * 0.42) && model.gain ? model.gain : "▶") : (side.score ?? "–");
  const small = h <= w * 0.42 && w < h * 4.4;
  const pips = small ? [] : [...(model.sets ? [side.sets] : []), ...(model.legs ? [side.legs] : [])];
  if (h > w * 0.42) {
    // A card: the name above, the score below.
    const size = Math.min(h * 0.22, w * 0.15);
    const box = size * 1.55;
    nameIn(p, model, side, left, y + h * 0.26, size, { color: WHITE, max: right - left - pips.length * box * 1.1 });
    pips.forEach((value, n) =>
      pip(p, right - (pips.length - n) * box * 1.08 + box * 0.08, y + h * 0.26 - box / 2, box, value, color, n === 0 && pips.length > 1),
    );
    const number = Math.min(h * 0.4, w * (side.chase === undefined ? 0.3 : 0.24));
    p.text(score, left, y + h * 0.69, number, { max: right - left });
    if (side.chase) {
      const from = Math.min(left + p.wide(score, number) + size * 0.7, right - w * 0.2);
      hunt(p, { x: from, y: y + h * 0.47, w: right - from, h: h * 0.44 }, side.chase, model.up.color);
    }
  } else {
    const number = Math.min(h * 0.6, w * 0.2);
    const name = Math.min(h * 0.4, w * 0.09);
    p.text(score, right, y + h / 2, number, { align: "right" });
    let at = right - (small ? p.wide(score, number) : Math.max(p.wide(score, number), p.wide("888", number))) - name * 0.5;
    const box = Math.min(h * 0.64, name * 1.7);
    for (const [n, value] of [...pips.entries()].reverse()) {
      at -= box;
      pip(p, at, y + h / 2 - box / 2, box, value, color, n === 0 && pips.length > 1);
      at -= box * 0.12;
    }
    const text = side.average === null ? "" : model.say.format(side.average);
    const taken = name * 1.4 + p.wide(text, name, { weight: 600 }) + p.wide("Ø", name, { weight: 600 });
    // The average gives way to a name before that loses a letter.
    if (text && w > h * 6.5 && at - taken - left - name * 0.4 > p.wide(side.name, name) * 0.6) {
      p.text(text, at - name * 0.4, y + h / 2, name, { align: "right", weight: 600, color: "rgba(245,247,252,.8)" });
      p.text("Ø", at - name * 0.7 - p.wide(text, name, { weight: 600 }), y + h / 2, name, { align: "right", weight: 600, color: MUTED });
      at -= taken;
    }
    if (side.chase !== undefined && !up) {
      // This room is kept through the whole game, so that no name changes with a dart: as much as the name leaves, at least half, and
      // less only where the name couldn't be told from the others.
      const room = at - left - name * 0.8;
      const most = Math.max(room * 0.5, Math.min(room * 0.6, room - p.wide(side.name, name) * 0.8));
      const wide = [most, room * 0.42, room * 0.34].find((one) => toldApart(p, model, side.name, name, { max: room - one, narrow: 0.8, small: 0.7 })) ?? 0;
      if (side.chase && wide) hunt(p, { x: at - wide, y: y + h * 0.1, w: wide, h: h * 0.8 }, side.chase, model.up.color, { flat: true });
      if (wide) at -= wide + name * 0.4;
    }
    nameIn(p, model, side, left, y + h / 2, name, { max: at - left - name * 0.4, small: 0.7 });
  }
  if (side.won) p.round(x + 1, y + 1, w - 2, h - 2, 0, color, { line: Math.max(2, h * 0.04) });
  c.restore();
}

/*
 * Whom somebody can catch in Gotcha: the beds at the right of this place, and below them how far ahead that player is; in a `flat`
 * one beside each other, where there is room. The one dart that does it has a plate in the color of who throws, as where a dart is
 * for the match. More beds that nobody could read are left out, and then it's the distance alone.
 */
function hunt(p, { x, y, w, h }, { beds, points, words }, color, { flat = false } = {}) {
  const right = x + w;
  const list = beds.join("  ");
  const plain = { align: "right", weight: 600, color: MUTED };
  const one = beds.length === 1;
  // The plate leans, so it needs a little more than its letters.
  const wideOf = (size) => p.wide(list, size) + (one ? size * 0.9 : 0);
  if (!beds.length || (!one && w / wideOf(1) < h * 0.3)) {
    const size = Math.min(h * (flat ? 0.5 : 0.34), w / p.wide(words, 1, plain));
    if (size > h * 0.32) return p.text(words, right, y + h / 2, size, plain);
    // Below each other, both are larger.
    const rest = words.replace(points, "").trim();
    p.text(points, right, y + h * 0.32, Math.min(h * 0.46, w / p.wide(points, 1)), { align: "right", color: "rgba(245,247,252,.8)" });
    return p.text(rest, right, y + h * 0.84, Math.min(h * 0.3, w / p.wide(rest, 1, plain)), plain);
  }
  const both = Math.min(h * 0.62, w / (wideOf(1) + p.wide(words, 0.82, plain) + 0.4));
  const beside = flat && both > h * 0.36;
  const size = beside ? both : Math.min(h * 0.46, w / wideOf(1));
  const small = beside ? size * 0.82 : Math.min(h * 0.3, w / p.wide(words, 1, plain));
  const middle = beside ? y + h / 2 : y + h * 0.32;
  const end = beside ? right - p.wide(words, small, plain) - size * 0.4 : right;
  if (one) p.plate(end - wideOf(size), middle - size * 0.68, wideOf(size), size * 1.36, color);
  p.text(list, one ? end - size * 0.45 : end, middle, size, { align: "right", color: one ? DARK : "rgba(245,247,252,.8)" });
  p.text(words, right, beside ? middle : y + h * 0.84, small, { ...plain, color: one ? WHITE : MUTED });
}

function pip(p, x, y, size, value, color, filled) {
  p.round(x, y, size, size, size * 0.12, filled ? clear(color, 0.9) : "rgba(222,228,245,.14)");
  p.text(value, x + size / 2, y + size / 2, size * 0.52, { align: "center", color: filled ? DARK : WHITE });
}

/* Cricket ------------------------------------------------------------------------------------------------------ */
export function mark(p, x, y, r, count, color, dead) {
  const thick = r * 0.34;
  const shade = dead ? "rgba(222,228,245,.3)" : color;
  const a = r * 0.72;
  if (count >= 3) p.ring(x, y, r * 0.92, thick * 0.9, shade);
  const k = count >= 3 ? 0.6 : 1;
  if (count >= 1)
    p.line(
      [
        [x - a * k, y + a * k],
        [x + a * k, y - a * k],
      ],
      thick,
      shade,
    );
  if (count >= 2)
    p.line(
      [
        [x - a * k, y - a * k],
        [x + a * k, y + a * k],
      ],
      thick,
      shade,
    );
}

// More than eight numbers on a low screen stand in two blocks side by side, with rows twice as high.
function cricket(p, { x, y, w, h }, model, blocks) {
  const { rows, sides } = model;
  const each = Math.ceil(rows.length / blocks);
  const two = sides.length === 2;
  const head = blocks > 1 ? h * (two ? 0.17 : 0.25) : Math.min(h * 0.24, (h / (each + 2.4)) * 2.5);
  const high = (h - head) / each;
  const gap = blocks > 1 ? w * 0.03 : 0;
  const part = (w - gap * (blocks - 1)) / blocks;
  const middle = Math.min(part * (two ? 0.2 : 0.16) * (blocks > 1 ? 1.7 : 1), high * 3.4);
  // "Doubles" and "3 in a bed" have no room between two narrow blocks: there they are D and 3×.
  const lettering = high * (model.shape === "table" ? 0.6 : 0.5);
  const nameOf = ({ name, short }) => (p.wide(name, lettering) * 0.6 > middle * 0.78 ? short : name);
  const wide = (part - middle) / sides.length;
  const at = (n) => (two ? n * (wide + middle) : middle + n * wide);
  const titles = blocks > 1 ? w / sides.length : wide;
  sides.forEach((side, n) => {
    const left = blocks > 1 ? x + n * titles : x + at(n);
    for (let block = 0; block < blocks; block += 1) {
      const [column, top] = [x + block * (part + gap) + at(n), blocks > 1 ? y + head : y];
      if (side.up) p.fill(column, top, wide, y + h - top, p.down(column, top, y + h - top, clear(side.color, 0.34), clear(side.color, 0.05)));
      // Below names that stand elsewhere, a column has the color of its side.
      if (blocks > 1) p.fill(column, top, wide, Math.max(2, h * 0.012), side.color);
    }
    if (blocks > 1 && two) beside(p, { x: left, y, w: titles, h: head * 0.86 }, side, model);
    else above(p, { x: left, y, w: titles, h: head }, side, model);
  });
  rows.forEach((one, n) => {
    const left = x + Math.floor(n / each) * (part + gap);
    const top = y + head + (n % each) * high;
    const aim = n === model.aimRow;
    const number = two ? left + wide : left;
    if (aim) p.fill(left, top + high * 0.06, part, high * 0.88, clear(model.up.color, 0.22));
    p.fill(left, top, part, Math.max(1, h * 0.002), LINE);
    if (aim) p.plate(number + middle * 0.06, top + high * 0.1, middle * 0.88, high * 0.8, model.up.color, 0.14);
    p.text(nameOf(one), number + middle / 2, top + high / 2, lettering, {
      align: "center",
      color: aim ? DARK : one.dead ? "rgba(222,228,245,.3)" : one.open ? MUTED : WHITE,
      max: middle * 0.78,
      narrow: 0.6,
    });
    sides.forEach((side, k) => mark(p, left + at(k) + wide / 2, top + high / 2, Math.min(high * 0.41, wide * 0.3), side.marks[n], side.color, one.dead));
    if (one.dead) p.fill(left, top + high / 2 - high * 0.02, part, high * 0.04, "rgba(222,228,245,.22)");
  });
  return null;
}

// The name of a side and below it the score, or beside it where there is little height.
function above(p, { x, y, w, h }, side, model) {
  const size = Math.min(h * 0.24, w * 0.17);
  if (side.up) p.fill(x, y, w, h * 0.42, side.color);
  nameIn(p, model, side, x + w / 2, y + h * 0.21, size, { align: "center", color: side.up ? DARK : side.color, max: w * 0.88 });
  if (side.score !== null) p.text(side.score, x + w / 2, y + h * 0.7, Math.min(h * 0.4, w * 0.32), { align: "center", max: w * 0.8 });
  const list = [...(model.sets ? [side.sets] : []), ...(model.legs ? [side.legs] : [])];
  const box = Math.min(h * 0.3, w * 0.16);
  if (w > box * 6)
    list.forEach((value, k) =>
      pip(p, x + w - (list.length - k) * box * 1.12 - box * 0.1, y + h * 0.7 - box / 2, box, value, side.color, k === 0 && list.length > 1),
    );
}
function beside(p, { x, y, w, h }, side, model) {
  const [middle, pad] = [y + h / 2, w * 0.05];
  if (side.up) p.fill(x, y, w, h, side.color);
  const points = side.score === null ? 0 : p.text(side.score, x + w - pad, middle, h * 0.62, { align: "right", color: side.up ? DARK : WHITE, max: w * 0.4 });
  const list = [...(model.sets ? [side.sets] : []), ...(model.legs ? [side.legs] : [])];
  const box = h * 0.62;
  let end = x + w - pad - points - pad;
  for (const value of list.reverse()) {
    if (end - box < x + w * 0.5) break;
    end -= box;
    pip(p, end, middle - box / 2, box, value, side.color, false);
    end -= pad;
  }
  nameIn(p, model, side, x + pad, middle, h * 0.46, { color: side.up ? DARK : side.color, max: end - x - pad });
}

/* Killer ------------------------------------------------------------------------------------------------------- */
// The sign of who may take lives.
function crosshair(p, x, y, r, color) {
  p.ring(x, y, r, r * 0.17, color);
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ])
    p.line(
      [
        [x + dx * r * 0.55, y + dy * r * 0.55],
        [x + dx * r * 1.4, y + dy * r * 1.4],
      ],
      r * 0.17,
      color,
    );
  p.disc(x, y, r * 0.16, color);
}

/*
 * The large number is what counts, as in every other game: the lives. The double that the others aim at is a tag beside it, and
 * one line below all of them says what to do.
 */
function killer(p, { x, y, w, h: all }, model) {
  const { sides } = model;
  const line = Math.min(all * 0.115, w * 0.075);
  const h = all - line * 1.25;
  // As many columns as make the largest cards.
  let best = { size: 0, columns: 1 };
  for (let columns = 1; columns <= sides.length; columns += 1) {
    const rows = Math.ceil(sides.length / columns);
    const size = Math.min(w / columns / 1.25, h / rows);
    if (size > best.size) best = { size, columns, rows };
  }
  const { columns, rows } = best;
  const gap = Math.min(w, h) * 0.022;
  const [wide, high] = [(w - gap * (columns - 1)) / columns, (h - gap * (rows - 1)) / rows];
  sides.forEach((side, n) => {
    const [a, b] = [x + (n % columns) * (wide + gap), y + Math.floor(n / columns) * (high + gap)];
    const { c } = p;
    c.save();
    if (side.out) c.globalAlpha = 0.3;
    p.fill(a, b, wide, high, side.up ? p.down(a, b, high, clear(side.color, 0.62), clear(side.color, 0.2)) : "rgba(222,228,245,.06)");
    p.fill(a, b, wide, Math.max(3, high * 0.035), side.color);
    const s = Math.min(high, wide / 1.15);
    const [left, right] = [a + wide * 0.07, a + wide * 0.93];
    nameIn(p, model, side, left, b + high * 0.17, s * 0.145, { max: wide * 0.86, color: WHITE });
    const lives = side.lives ?? 0;
    p.text(lives, left, b + high * 0.505, s * 0.45, { color: side.killer || side.up ? "#ffffff" : mix(side.color, "#ffffff", 0.35) });
    const r = Math.min(s * 0.085, wide * 0.07);
    for (let k = 0; k < Math.max(3, lives); k += 1) {
      const [hx, hy] = [left + r * 1.2 + k * r * 2.9, b + high * 0.86];
      if (k < lives) p.heart(hx, hy, r * 1.15, "#ff3b52");
      else p.heart(hx, hy, r * 1.05, "rgba(222,228,245,.25)", { line: Math.max(1.5, r * 0.16) });
    }
    // Large enough to be read from the oche, as a killer aims at it.
    const [tag, tall] = [`D${side.number ?? "?"}`, s * 0.27];
    const across = p.wide(tag, tall * 0.7) + tall * 0.55;
    p.plate(right - across, b + high * 0.51 - s * 0.225, across, tall, side.up ? mix(side.color, "#ffffff", 0.75) : side.color, 0.2);
    p.text(tag, right - across / 2, b + high * 0.51 - s * 0.09, tall * 0.7, { align: "center", color: DARK });
    if (side.killer) crosshair(p, right - across / 2, b + high * 0.51 + s * 0.17, s * 0.08, "#ff3b52");
    if (side.out)
      p.line(
        [
          [a + wide * 0.04, b + high * 0.9],
          [a + wide * 0.96, b + high * 0.12],
        ],
        s * 0.035,
        "#ff3b52",
      );
    if (side.up || side.won) p.round(a + 1.5, b + 1.5, wide - 3, high - 3, 0, side.up ? WHITE : side.color, { line: Math.max(2, s * 0.018) });
    c.restore();
  });
  // The sign before the words says what the same sign on a card means.
  const hunts = model.up.killer && model.noteKind === "aim";
  const size = line * 0.62;
  const from = x + (hunts ? size * 1.9 : 0);
  if (hunts) crosshair(p, x + size * 0.75, y + all - line / 2, size * 0.52, "#ff3b52");
  const long = p.wide(model.note, size) > (x + w - from) * 1.5;
  p.text(long ? model.short : model.note, from, y + all - line / 2, size, {
    color: LOUD[model.noteKind] ?? MUTED,
    max: x + w - from,
    narrow: 0.75,
    small: 0.7,
  });
  return null;
}

/* Golf and Baseball ----------------------------------------------------------------------------------------------- */
// The first of some texts that fits, so that a word is left out before it is cut.
const fitting = (p, texts, size, max) => texts.find((text) => p.wide(text, size) * 0.56 <= max) ?? texts.at(-1);

function scorecard(p, { x, y, w, h }, model) {
  const { sides, card, steps } = model;
  const top = Math.min(h * 0.3, w * 0.4, Math.max(h * 0.2, h - sides.length * h * 0.16));
  // The head: who throws, which hole, and what the darts in the board are worth.
  const high = top * 0.46;
  const name = plate(p, x, y, w, high, model.up, model, { max: w * 0.6 });
  const left = w - name - high * 0.6;
  const head = fitting(p, [`${steps.more || steps.label} ${card.at}`, `${card.at}/${card.of}`], high * 0.62, left);
  p.text(head, x + w, y + high / 2, high * 0.62, { align: "right", max: left });
  progress(p, x, y + high + top * 0.12, w, Math.max(3, top * 0.05), steps, model.up.color);
  const line = y + high + top * 0.25;
  const area = { y: line, h: y + h - line };
  // Where a row is high for its width, the name stands above its values, and both have the whole width.
  const title = Math.min(area.h * 0.14, w * 0.11);
  const row = Math.min((area.h - title) / sides.length, w * 0.55);
  const inset = Math.min(row, w * 0.2) * 0.32;
  const longest = Math.max(...sides.map((side) => p.wide(side.name, row * 0.32)));
  const over = w < row * 4.2 || (longest * 0.55 > w * 0.34 - inset * 1.6 && row > w * 0.15);
  const names = over ? 0 : Math.min(w * 0.34, longest + inset * 1.6);
  const tall = over ? row * 0.6 : row; // the part of a row that has the values
  const digits = tall * (over ? 0.62 : 0.5);
  const sum = Math.min(w * 0.34, Math.max(...sides.map((side) => p.wide(side.score, digits))) + row * 0.4);
  const all = Math.max(card.of, card.at);
  const least = Math.max(13, tall * 0.8);
  const fit = Math.max(1, Math.min(all, Math.floor((w - names - sum) / least)));
  const from = Math.max(0, Math.min(all - fit, card.at - Math.ceil(fit * 0.7)));
  const cell = (w - names - sum) / fit;
  for (let n = 0; n < fit; n += 1) {
    const hole = from + n + 1;
    const now = hole === card.at;
    if (now) p.fill(x + names + n * cell, area.y, cell, title + row * sides.length, clear(model.up.color, 0.2));
    p.text(hole, x + names + (n + 0.5) * cell, area.y + title * 0.5, Math.min(title * 0.52, cell * 0.4), {
      align: "center",
      weight: now ? 900 : 600,
      color: now ? WHITE : MUTED,
      max: cell * 0.9,
    });
  }
  const best = card.lowest ? Math.min : Math.max;
  const lead = best(...sides.map((side) => side.value ?? 0));
  sides.forEach((side, k) => {
    const begin = area.y + title + row * k;
    const middle = over ? begin + row * 0.66 : begin + row / 2;
    p.fill(
      x,
      begin + row * 0.04,
      w,
      row * 0.92,
      side.up ? p.across(x, 0, w, clear(side.color, 0.5), clear(side.color, 0.1)) : k % 2 ? "rgba(222,228,245,.035)" : "rgba(222,228,245,.065)",
    );
    p.fill(x, begin + row * 0.04, Math.max(3, Math.min(row, w * 0.2) * 0.09), row * 0.92, side.color);
    if (side.out) p.c.globalAlpha = 0.4;
    if (over) nameIn(p, model, side, x + inset, begin + row * 0.22, row * 0.2, { max: w - inset * 2, small: 0.72 });
    else nameIn(p, model, side, x + inset, middle, row * 0.32, { max: names - inset * 1.4, small: 0.72 });
    for (let n = 0; n < fit; n += 1) {
      const at = from + n;
      const running = side.up && at + 1 === card.at && card.now !== null && card.now !== undefined;
      const value = running ? card.now : side.card?.[at];
      if (value === undefined) continue;
      const good = card.lowest ? value <= 2 : value >= 4;
      const [cx, size] = [x + names + (n + 0.5) * cell, Math.min(tall * 0.66, cell * 0.84)];
      if (good)
        p.round(cx - size / 2, middle - size / 2, size, size, card.lowest && value === 1 ? size / 2 : size * 0.12, running ? WHITE : clear(side.color, 0.92));
      p.text(value, cx, middle, size * 0.54, {
        align: "center",
        color: good ? DARK : running ? WHITE : "rgba(245,247,252,.8)",
        max: size * 0.84,
      });
    }
    p.text(side.score, x + w - row * 0.2, middle, digits, {
      align: "right",
      color: side.value === lead ? WHITE : "rgba(245,247,252,.72)",
      max: sum - row * 0.3,
    });
    p.c.globalAlpha = 1;
  });
  return null;
}

/*
 * The bull-off. Whoever is up reads below the name what HomeDarts says about the one dart: that there is one, and once another one
 * follows it, that the first one counts. In place of the bar then, as it is what everybody wonders about.
 */
function bullOff(p, { x, y, w, h }, model) {
  const rows = model.throws.length;
  const high = Math.min(h / rows, h * 0.36);
  const top = y + (h - high * rows) / 2;
  const far = Math.max(40, ...model.throws.map((one) => one.distance ?? 0));
  model.throws.forEach((one, n) => {
    const [a, middle] = [top + n * high, top + (n + 0.5) * high];
    p.fill(x, a + high * 0.05, w, high * 0.9, one.up ? p.across(x, 0, w, clear(one.color, 0.55), clear(one.color, 0.12)) : "rgba(222,228,245,.05)");
    p.fill(x, a + high * 0.05, Math.max(4, high * 0.07), high * 0.9, one.color);
    const size = Math.min(high * 0.3, w * 0.07);
    const words = one.up && !model.paused ? (one.bed ? model.extra : model.one) : "";
    // The name has what the distance, and the star of who is closest, leave.
    const more = one.bed ? p.wide(one.text, size * 1.1, { max: w * 0.4 }) + size * (one.leads ? 1.9 : 0.6) : one.up && !words ? w * 0.48 : 0;
    nameIn(p, model, one, x + high * 0.24, middle - (one.bed || words ? high * 0.13 : 0), size, { max: w - high * 0.5 - more });
    if (words) p.text(words, x + high * 0.24, middle + high * 0.24, size * 0.86, { max: w - high * 0.5 });
    if (one.bed) {
      // The closer, the longer.
      const long = one.distance === null ? 0.5 : Math.max(0.03, 1 - one.distance / far);
      if (!words) {
        p.fill(x + high * 0.24, middle + high * 0.2, w - high * 0.5, high * 0.07, LINE);
        p.fill(x + high * 0.24, middle + high * 0.2, (w - high * 0.5) * long, high * 0.07, one.leads ? WHITE : one.color);
      }
      p.text(one.text, x + w - high * 0.24, middle - high * 0.13, size * 1.1, { align: "right", color: one.leads ? WHITE : MUTED, max: w * 0.4 });
      if (one.leads)
        p.text("★", x + w - high * 0.34 - p.wide(one.text, size * 1.1, { max: w * 0.4 }), middle - high * 0.13, size * 0.8, {
          align: "right",
          color: one.color,
        });
    } else if (one.up && !words)
      p.text(model.paused ? model.note : "▶ BULL", x + w - high * 0.24, middle, size, { align: "right", color: one.color, max: w * 0.45 });
  });
  return null;
}
