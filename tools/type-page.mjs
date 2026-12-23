// Draws each sign large, and traces its edge: closed lines in font units, y up.
import { CAP, glyph } from "../src/type/glyphs.js";

const THIN = 0.88; // a horizontal stroke by a vertical one
const PIXELS = 1.6; // for one unit
const PAD = 260;

// A corner is a little squarer than a circle: the eye reads it as a circle that was pressed into a box.
function rounded(pen, points, closed) {
  const n = points.length;
  const at = (i) => points[(i + n) % n];
  const to = ([x, y]) => [x, y / THIN];
  const round = (i) => Boolean(at(i)[2]) && (closed || (i > 0 && i < n - 1));
  const corners = points.map((p, i) => {
    const [x, y] = to(p);
    if (!round(i)) return { x, y, r: 0 };
    const [ax, ay] = to(at(i - 1));
    const [bx, by] = to(at(i + 1));
    const la = Math.hypot(ax - x, ay - y);
    const lb = Math.hypot(bx - x, by - y);
    const angle = Math.acos(Math.max(-1, Math.min(1, ((ax - x) * (bx - x) + (ay - y) * (by - y)) / (la * lb))));
    const room = Math.min(la * (round(i - 1) ? 0.5 : 1), lb * (round(i + 1) ? 0.5 : 1));
    const d = Math.min(p[2] / Math.tan(angle / 2), room);
    return {
      x,
      y,
      r: d,
      a: [x + ((ax - x) / la) * d, y + ((ay - y) / la) * d],
      b: [x + ((bx - x) / lb) * d, y + ((by - y) / lb) * d],
    };
  });
  pen.beginPath();
  corners.forEach((p, i) => {
    const go = (...to2) => (i === 0 ? pen.moveTo(...to2) : pen.lineTo(...to2));
    if (!p.r) return go(p.x, p.y);
    go(...p.a);
    const k = 0.62;
    const near = ([x, y]) => [x + (p.x - x) * k, y + (p.y - y) * k];
    return pen.bezierCurveTo(...near(p.a), ...near(p.b), ...p.b);
  });
  if (closed) pen.closePath();
}

const line = (pen, points) => {
  pen.beginPath();
  points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
  pen.closePath();
};

function paint(sign, w) {
  const g = glyph(sign, w);
  if (!g) return null;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil((g.width + PAD * 2) * PIXELS);
  canvas.height = Math.ceil((CAP + PAD * 2) * PIXELS);
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  pen.setTransform(PIXELS, 0, 0, -PIXELS, PAD * PIXELS, (CAP + PAD) * PIXELS);
  const clip = (x, y, width, height) => {
    pen.beginPath();
    pen.rect(x, y, width, height);
    pen.clip();
  };
  for (const s of g.strokes) {
    pen.save();
    if (!s.free && !g.free) {
      const [x0, x1] = g.box ?? [-PAD, g.width + PAD];
      clip(x0, 0, x1 - x0, CAP);
    }
    if (s.top) clip(-PAD, 0, g.width + PAD * 2, s.top);
    if (g.floor && !s.fill) clip(-PAD, g.floor, g.width + PAD * 2, CAP);
    if (g.floorAt && !s.fill) {
      const [y, a, z] = g.floorAt;
      pen.beginPath();
      pen.rect(-PAD, y, g.width + PAD * 2, CAP);
      pen.rect(a, 0, z - a, CAP);
      pen.clip();
    }
    if (s.fill) {
      line(pen, s.fill);
      pen.fill();
    } else {
      pen.scale(1, THIN);
      pen.lineWidth = s.w;
      pen.lineJoin = "miter";
      pen.miterLimit = 20;
      pen.lineCap = "butt";
      rounded(pen, s.points, s.closed);
      pen.stroke();
    }
    pen.restore();
  }
  for (const [x, y, r] of g.dots) {
    pen.beginPath();
    pen.arc(x, y, r, 0, 7);
    pen.fill();
  }
  if (g.heart) {
    const [x, y, r] = g.heart;
    pen.beginPath();
    pen.moveTo(x, y - r);
    for (const k of [-1, 1]) {
      const p = [
        [1.5, -0.05, 1.05, 1.02, 0.5, 0.98],
        [0.2, 0.96, 0, 0.72, 0, 0.55],
      ];
      if (k === -1) for (const q of p) pen.bezierCurveTo(...q.map((v, i) => (i % 2 ? y + r * v : x - r * v)));
      else {
        pen.bezierCurveTo(x, y + r * 0.72, x + r * 0.2, y + r * 0.96, x + r * 0.5, y + r * 0.98);
        pen.bezierCurveTo(x + r * 1.05, y + r * 1.02, x + r * 1.5, y - r * 0.05, x, y - r);
      }
    }
    pen.fill();
  }
  pen.globalCompositeOperation = "destination-out";
  for (const c of g.cuts) {
    if (c.dot) {
      pen.beginPath();
      pen.arc(...c.dot, 0, 7);
    } else line(pen, c);
    pen.fill();
  }
  return { g, canvas, pen };
}

// The lines between what is inside and what is outside (marching squares).
function trace({ canvas, pen }) {
  const { width: w, height: h } = canvas;
  const { data } = pen.getImageData(0, 0, w, h);
  const at = (x, y) => data[(y * w + x) * 4 + 3] / 255 - 0.5;
  const next = new Map();
  const key = (x, y) => `${x.toFixed(3)},${y.toFixed(3)}`;
  const mid = (a, b) => (Math.abs(a - b) < 1e-9 ? 0.5 : a / (a - b));
  for (let y = 0; y < h - 1; y += 1)
    for (let x = 0; x < w - 1; x += 1) {
      const [a, b, c, d] = [at(x, y), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1)];
      const code = (a > 0) + (b > 0) * 2 + (c > 0) * 4 + (d > 0) * 8;
      if (code === 0 || code === 15) continue;
      const top = [x + mid(a, b), y];
      const right = [x + 1, y + mid(b, c)];
      const bottom = [x + mid(d, c), y + 1];
      const left = [x, y + mid(a, d)];
      const lines = {
        1: [left, top],
        2: [top, right],
        3: [left, right],
        4: [right, bottom],
        5: [left, top, right, bottom],
        6: [top, bottom],
        7: [left, bottom],
        8: [bottom, left],
        9: [bottom, top],
        10: [top, right, bottom, left],
        11: [bottom, right],
        12: [right, left],
        13: [right, top],
        14: [top, left],
      }[code];
      for (let i = 0; i < lines.length; i += 2) next.set(key(...lines[i]), lines[i + 1]);
    }
  const loops = [];
  while (next.size) {
    const [first] = next.keys();
    const loop = [];
    let here = first;
    while (next.has(here)) {
      const to = next.get(here);
      next.delete(here);
      loop.push(to);
      here = key(...to);
    }
    if (loop.length > 12) loops.push(loop);
  }
  const unit = ([x, y]) => [(x + 0.5) / PIXELS - PAD, CAP + PAD - (y + 0.5) / PIXELS];
  return loops.map((loop) => tidy(loop.map(unit))).filter((loop) => loop.length > 2);
}

const apart = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

function tidy(loop) {
  const far = (from) => loop.reduce((best, p, i) => (apart(p, loop[from]) > best[0] ? [apart(p, loop[from]), i] : best), [0, 0])[1];
  const a = far(0);
  const b = far(a);
  const [s, e] = a < b ? [a, b] : [b, a];
  const points = [...sparse(loop.slice(s, e + 1)).slice(0, -1), ...sparse([...loop.slice(e), ...loop.slice(0, s + 1)]).slice(0, -1)];
  // The pixels cut each corner: two points close together between two long lines meet in one again.
  for (let i = 0; i < points.length && points.length > 4; i += 1) {
    const n = points.length;
    const [p, q, r, z] = [points[(i + n - 1) % n], points[i], points[(i + 1) % n], points[(i + 2) % n]];
    if (apart(q, r) > 2.4 || apart(p, q) < 14 || apart(r, z) < 14) continue;
    const d1 = [q[0] - p[0], q[1] - p[1]];
    const d2 = [r[0] - z[0], r[1] - z[1]];
    const det = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(det) < 1e-6) continue;
    const k = ((r[0] - q[0]) * d2[1] - (r[1] - q[1]) * d2[0]) / det;
    const x = [q[0] + d1[0] * k, q[1] + d1[1] * k];
    if (apart(x, q) > 5) continue;
    points[i] = x;
    points.splice((i + 1) % n, 1);
  }
  return points.map(([x, y]) => [Math.round(x), Math.round(y)]).filter((p, i, all) => apart(p, all[(i + 1) % all.length]) > 0);
}

// Leaves out what lies on a line (Douglas and Peucker).
function sparse(points, near = 0.62) {
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const open = [[0, points.length - 1]];
  while (open.length) {
    const [a, b] = open.pop();
    const [x1, y1] = points[a];
    const [x2, y2] = points[b];
    const long = Math.hypot(x2 - x1, y2 - y1) || 1;
    let most = 0;
    let at = 0;
    for (let n = a + 1; n < b; n += 1) {
      const off = long > 0.5 ? Math.abs((x2 - x1) * (y1 - points[n][1]) - (x1 - points[n][0]) * (y2 - y1)) / long : apart(points[n], points[a]);
      if (off > most) {
        most = off;
        at = n;
      }
    }
    if (most > near) {
      keep[at] = 1;
      open.push([a, at], [at, b]);
    }
  }
  return points.filter((_, n) => keep[n]);
}

window.makeGlyph = (sign, w) => {
  const made = paint(sign, w);
  return made && { sign, width: made.g.width, bear: made.g.bear, loops: trace(made) };
};
window.ready = true;
