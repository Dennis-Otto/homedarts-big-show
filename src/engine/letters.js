/*
 * Solid letters. The outlines come from the font of the show itself; a sign that it doesn't have, such as
 * one of a Japanese name, is written by the browser and traced. Each sign becomes a body with a
 * rounded edge, as metal has one, so that light runs along it.
 */
import { BufferAttribute, BufferGeometry, ShapeUtils, Vector2 } from "three";

const area = (loop) =>
  loop.reduce((sum, [x, y], n) => {
    const [u, v] = loop[(n + 1) % loop.length];
    return sum + x * v - u * y;
  }, 0) / 2;
const within = ([x, y], loop) =>
  loop.reduce((odd, [x1, y1], n) => {
    const [x2, y2] = loop[(n + 1) % loop.length];
    return y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !odd : odd;
  }, false);

// Reads what tools/ttf.mjs writes: straight lines, one cmap of format 4, one kern table.
export function readFont(buffer) {
  const view = new DataView(buffer);
  const u16 = (at) => view.getUint16(at);
  const i16 = (at) => view.getInt16(at);
  const tables = {};
  for (let n = 0, at = 12; n < u16(4); n += 1, at += 16) {
    const tag = String.fromCharCode(...new Uint8Array(buffer, at, 4));
    tables[tag] = view.getUint32(at + 8);
  }
  const map = new Map();
  const sub = tables.cmap + view.getUint32(tables.cmap + 8);
  const count = u16(sub + 6) / 2;
  for (let n = 0; n < count; n += 1) {
    const end = u16(sub + 14 + n * 2);
    const start = u16(sub + 16 + (count + n) * 2);
    const delta = i16(sub + 16 + (count * 2 + n) * 2);
    for (let code = start; code <= end && code < 0xffff; code += 1) map.set(code, (code + delta) & 0xffff);
  }
  const kern = new Map();
  for (let n = 0, at = tables.kern + 18; n < u16(tables.kern + 10); n += 1, at += 6) kern.set(u16(at) * 65536 + u16(at + 2), i16(at + 4));
  const loops = (glyph) => {
    const from = view.getUint32(tables.loca + glyph * 4);
    if (from === view.getUint32(tables.loca + glyph * 4 + 4)) return [];
    let at = tables.glyf + from;
    const rounds = i16(at);
    at += 10;
    const ends = Array.from({ length: rounds }, (_, n) => u16(at + n * 2));
    at += rounds * 2;
    at += 2 + u16(at);
    const total = ends.at(-1) + 1;
    const flags = [];
    while (flags.length < total) {
      const flag = view.getUint8(at++);
      flags.push(flag);
      if (flag & 8) for (let more = view.getUint8(at++); more > 0; more -= 1) flags.push(flag);
    }
    const read = (short, same) => {
      let value = 0;
      return flags.map((flag) => {
        if (flag & short) value += (flag & same ? 1 : -1) * view.getUint8(at++);
        else if (!(flag & same)) {
          value += i16(at);
          at += 2;
        }
        return value;
      });
    };
    const xs = read(2, 16);
    const ys = read(4, 32);
    let first = 0;
    return ends.map((end) => {
      const loop = [];
      for (let n = first; n <= end; n += 1) loop.push([xs[n] / 1000, ys[n] / 1000]);
      first = end + 1;
      return loop;
    });
  };
  return {
    glyph: (sign) => map.get(sign.codePointAt(0)),
    width: (glyph) => u16(tables.hmtx + glyph * 4) / 1000,
    kern: (one, two) => (kern.get(one * 65536 + two) ?? 0) / 1000,
    loops,
  };
}

// The edge of what the browser itself writes, for every sign that the font doesn't have.
const PIXELS = 160;
let pen = null;
function traced(sign) {
  pen ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const FONT = `900 ${PIXELS}px "Arial Black", "Segoe UI Black", "Roboto Black", "Noto Sans CJK JP", system-ui, sans-serif`;
  pen.font = FONT;
  const width = pen.measureText(sign).width;
  pen.canvas.width = Math.ceil(width) + 48;
  pen.canvas.height = 256;
  pen.font = FONT;
  pen.fillText(sign, 24, 184);
  const { width: w, height: h, data } = pen.getImageData(0, 0, pen.canvas.width, 256);
  const at = (x, y) => data[(y * w + x) * 4 + 3] / 255 - 0.5;
  const next = new Map();
  const key = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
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
      const ways = [
        [],
        [left, top],
        [top, right],
        [left, right],
        [right, bottom],
        [left, top, right, bottom],
        [top, bottom],
        [left, bottom],
        [bottom, left],
        [bottom, top],
        [top, right, bottom, left],
        [bottom, right],
        [right, left],
        [right, top],
        [top, left],
      ][code];
      for (let n = 0; n < ways.length; n += 2) next.set(key(ways[n]), ways[n + 1]);
    }
  const loops = [];
  while (next.size) {
    let [here] = next.keys();
    const loop = [];
    while (next.has(here)) {
      const to = next.get(here);
      next.delete(here);
      loop.push(to);
      here = key(to);
    }
    if (loop.length > 8) loops.push(sparse([...loop, loop[0]]).slice(0, -1));
  }
  const unit = 0.7 / 116;
  const list = loops.filter((loop) => loop.length > 2).map((loop) => loop.map(([x, y]) => [(x - 24) * unit, (184 - y) * unit]));
  const outside = [...list].sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0];
  return {
    loops: outside && area(outside) > 0 ? list.map((loop) => [...loop].reverse()) : list,
    width: width * unit,
  };
}
function sparse(points, near = 0.4) {
  if (points.length < 3) return points;
  const far = points.reduce(
    (best, p, n) => (Math.hypot(p[0] - points[0][0], p[1] - points[0][1]) > best[0] ? [Math.hypot(p[0] - points[0][0], p[1] - points[0][1]), n] : best),
    [0, 0],
  )[1];
  const part = (a, b) => {
    const [x1, y1] = points[a];
    const [x2, y2] = points[b];
    const long = Math.hypot(x2 - x1, y2 - y1) || 1;
    let [most, at] = [near, 0];
    for (let n = a + 1; n < b; n += 1) {
      const off = Math.abs((x2 - x1) * (y1 - points[n][1]) - (x1 - points[n][0]) * (y2 - y1)) / long;
      if (off > most) [most, at] = [off, n];
    }
    return at ? [...part(a, at).slice(0, -1), ...part(at, b)] : [points[a], points[b]];
  };
  return [...part(0, far).slice(0, -1), ...part(far, points.length - 1)];
}

// A body out of closed lines: outsides run clockwise, holes the other way.
export function solid(loops, { deep = 0.2, edge = 0.022, steps = 4, flat = false } = {}) {
  const [position, normal] = [[], []];
  const groups = [[], []];
  const vertex = (x, y, z, nx, ny, nz) => {
    position.push(x, y, z);
    normal.push(nx, ny, nz);
    return position.length / 3 - 1;
  };
  const half = deep / 2;
  const inner = [];
  for (const loop of loops) {
    const n = loop.length;
    const ways = loop.map(([x, y], i) => {
      const [u, v] = loop[(i + 1) % n];
      const long = Math.hypot(u - x, v - y) || 1;
      return [(u - x) / long, (v - y) / long];
    });
    // What points away from the metal is on the left of the way along the edge.
    const out = ways.map(([x, y]) => [-y, x]);
    const corners = loop.map((_, i) => {
      const [a, b] = [out[(i + n - 1) % n], out[i]];
      const [mx, my] = [a[0] + b[0], a[1] + b[1]];
      const long = Math.hypot(mx, my) || 1;
      const turn = a[0] * b[0] + a[1] * b[1];
      const stretch = Math.min(2.2, 1 / Math.max(0.3, Math.sqrt((1 + turn) / 2)));
      const middle = [mx / long, my / long];
      return { move: [middle[0] * stretch, middle[1] * stretch], soft: turn > 0.72, middle, a, b };
    });
    const profile = [[0, -half, 0, 1, 0]];
    for (let k = 0; k <= steps; k += 1) {
      const turn = (k / steps) * (Math.PI / 2);
      profile.push([edge * (1 - Math.cos(turn)), half - edge + edge * Math.sin(turn), 1, Math.cos(turn), Math.sin(turn)]);
    }
    inner.push(loop.map(([x, y], i) => [x - corners[i].move[0] * edge, y - corners[i].move[1] * edge]));
    if (flat) continue;
    for (let i = 0; i < n; i += 1) {
      const j = (i + 1) % n;
      const [p, q] = [corners[i], corners[j]];
      const from = p.soft ? p.middle : p.b;
      const to = q.soft ? q.middle : q.a;
      let before = null;
      for (const [inset, z, group, side, up] of profile) {
        const one = vertex(loop[i][0] - p.move[0] * inset, loop[i][1] - p.move[1] * inset, z, from[0] * side, from[1] * side, up);
        const two = vertex(loop[j][0] - q.move[0] * inset, loop[j][1] - q.move[1] * inset, z, to[0] * side, to[1] * side, up);
        if (before) groups[group === 1 && z > half - edge + 1e-6 ? 0 : 1].push(before[0], one, before[1], one, two, before[1]);
        before = [one, two];
      }
    }
  }
  const outsides = inner.filter((loop) => area(loop) < 0);
  const holes = inner.filter((loop) => area(loop) >= 0);
  for (const shape of outsides) {
    const own = holes.filter((hole) => within(hole[0], shape));
    const points = [[...shape].reverse(), ...own.map((hole) => [...hole].reverse())];
    const faces = ShapeUtils.triangulateShape(
      points[0].map(([x, y]) => new Vector2(x, y)),
      points.slice(1).map((hole) => hole.map(([x, y]) => new Vector2(x, y))),
    );
    const all = points.flat();
    const front = all.map(([x, y]) => vertex(x, y, half, 0, 0, 1));
    for (const [a, b, c] of faces) groups[0].push(front[a], front[b], front[c]);
    if (flat) continue;
    const back = all.map(([x, y]) => vertex(x, y, -half, 0, 0, -1));
    for (const [a, b, c] of faces) groups[1].push(back[a], back[c], back[b]);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geometry.setIndex([...groups[0], ...groups[1]]);
  geometry.addGroup(0, groups[0].length, 0);
  if (groups[1].length) geometry.addGroup(groups[0].length, groups[1].length, 1);
  geometry.computeBoundingSphere();
  return geometry;
}

// The font as bodies: 1 is the height of the capitals.
export class Letters {
  constructor(buffer) {
    this.font = readFont(buffer);
    this.made = new Map();
    this.others = new Map();
  }

  outline(sign) {
    const glyph = this.font.glyph(sign);
    if (glyph !== undefined) return { loops: this.font.loops(glyph), width: this.font.width(glyph), glyph };
    if (!this.others.has(sign)) this.others.set(sign, traced(sign));
    return this.others.get(sign);
  }

  body(sign, shape = {}) {
    const key = `${sign}|${JSON.stringify(shape)}`;
    if (!this.made.has(key)) {
      const { loops } = this.outline(sign);
      const scaled = loops.map((loop) => loop.map(([x, y]) => [x / 0.7, y / 0.7]));
      this.made.set(key, scaled.length ? solid(scaled, shape) : null);
    }
    return this.made.get(key);
  }

  // Where each sign of a text stands, from 0 to `width`, in heights of a capital.
  line(text, space = 0) {
    const signs = [];
    let x = 0;
    let before;
    for (const sign of text) {
      const { width, glyph } = this.outline(sign);
      if (before !== undefined && glyph !== undefined) x += this.font.kern(before, glyph) / 0.7;
      signs.push({ sign, x, width: width / 0.7 });
      x += width / 0.7 + space;
      before = glyph;
    }
    return { signs, width: Math.max(0, x - space) };
  }

  destroy() {
    for (const one of this.made.values()) one?.dispose();
    this.made.clear();
  }
}
