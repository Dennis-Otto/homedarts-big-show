/*
 * Packs traced signs as a TrueType font: straight lines only, small letters as capitals, and a kern
 * table that comes from the shapes themselves.
 */
const u16 = (...values) => {
  const out = Buffer.alloc(values.length * 2);
  values.forEach((value, i) => out.writeUInt16BE(((Math.round(value) % 65536) + 65536) % 65536, i * 2));
  return out;
};
const u32 = (...values) => {
  const out = Buffer.alloc(values.length * 4);
  values.forEach((value, i) => out.writeUInt32BE(value >>> 0, i * 4));
  return out;
};
const four = (body) => (body.length % 4 ? Buffer.concat([body, Buffer.alloc(4 - (body.length % 4))]) : body);
const area = (loop) =>
  loop.reduce((sum, [x, y], i) => {
    const [u, v] = loop[(i + 1) % loop.length];
    return sum + x * v - u * y;
  }, 0) / 2;

// How close two signs may come: the mean of the white between them, seen in slices.
export function kerning(glyphs) {
  const SLICES = 24;
  const edges = (g) => {
    const left = Array(SLICES).fill(1e9);
    const right = Array(SLICES).fill(-1e9);
    for (const loop of g.loops)
      loop.forEach(([x, y], i) => {
        const [u, v] = loop[(i + 1) % loop.length];
        const steps = Math.max(1, Math.ceil(Math.abs(v - y) / 8));
        for (let k = 0; k <= steps; k += 1) {
          const slice = Math.floor(((y + ((v - y) * k) / steps) / 700) * SLICES);
          if (slice < 0 || slice >= SLICES) continue;
          const at = x + ((u - x) * k) / steps;
          left[slice] = Math.min(left[slice], at);
          right[slice] = Math.max(right[slice], at);
        }
      });
    return { left, right };
  };
  const plain = glyphs.filter((g) => /^[A-Z0-9ÄÖÜÉ]$/.test(g.sign)).map((g) => ({ ...g, ...edges(g) }));
  const pairs = [];
  for (const a of plain)
    for (const b of plain) {
      let sum = 0;
      let near = 1e9;
      for (let slice = 0; slice < SLICES; slice += 1) {
        const white = Math.min(150, a.width - a.right[slice]) + Math.min(150, b.left[slice]) + a.bear[1] + b.bear[0];
        near = Math.min(near, white);
        sum += Math.min(white, 210);
      }
      let kern = -(sum / SLICES - 80) * 0.62;
      if (near + kern < 42) kern = 42 - near;
      kern = Math.max(-110, Math.min(22, kern));
      if (/\d/.test(a.sign) && /\d/.test(b.sign)) kern *= 0.6;
      if (Math.abs(kern) >= 9) pairs.push([a.sign, b.sign, Math.round(kern)]);
    }
  return pairs;
}

export function ttf({ name, weight, glyphs }) {
  const [up, down] = [960, -260];
  const missing = {
    sign: null,
    width: 400,
    bear: [40, 40],
    loops: [
      [
        [0, 0],
        [0, 700],
        [400, 700],
        [400, 0],
      ],
      [
        [70, 70],
        [330, 70],
        [330, 630],
        [70, 630],
      ],
    ],
  };
  const list = [missing, ...glyphs];
  const index = new Map(list.map((g, i) => [g.sign, i]));
  const glyf = [];
  const loca = [0];
  const hmtx = [];
  let at = 0;
  let [xMin, yMin, xMax, yMax] = [1e4, 1e4, -1e4, -1e4];
  let mostPoints = 0;
  let mostLoops = 0;
  for (const g of list) {
    const loops = g.loops.map((loop) => loop.map(([x, y]) => [Math.round(x + g.bear[0]), y]));
    hmtx.push([Math.round(g.width + g.bear[0] + g.bear[1]), 0]);
    if (!loops.length) {
      loca.push(at);
      continue;
    }
    const outside = [...loops].sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0];
    // The outside runs clockwise.
    const turned = area(outside) > 0 ? loops.map((loop) => [...loop].reverse()) : loops;
    const flat = turned.flat();
    const xs = flat.map((p) => p[0]);
    const ys = flat.map((p) => p[1]);
    const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    [, hmtx.at(-1)[1]] = [0, box[0]];
    [xMin, yMin, xMax, yMax] = [Math.min(xMin, box[0]), Math.min(yMin, box[1]), Math.max(xMax, box[2]), Math.max(yMax, box[3])];
    mostPoints = Math.max(mostPoints, flat.length);
    mostLoops = Math.max(mostLoops, turned.length);
    let n = -1;
    const ends = turned.map((loop) => (n += loop.length));
    const flags = [];
    const parts = [[], []];
    let before = [0, 0];
    for (const point of flat) {
      let flag = 1;
      for (const k of [0, 1]) {
        const step = point[k] - before[k];
        const [short, same] = k ? [4, 32] : [2, 16];
        if (step === 0) flag |= same;
        else if (Math.abs(step) < 256) {
          flag |= short | (step > 0 ? same : 0);
          parts[k].push(Buffer.from([Math.abs(step)]));
        } else parts[k].push(u16(step));
      }
      flags.push(flag);
      before = point;
    }
    const packed = [];
    for (let i = 0; i < flags.length;) {
      let k = 1;
      while (i + k < flags.length && flags[i + k] === flags[i] && k < 255) k += 1;
      if (k > 1) packed.push(flags[i] | 8, k - 1);
      else packed.push(flags[i]);
      i += k;
    }
    const body = four(Buffer.concat([u16(turned.length, ...box), u16(...ends), u16(0), Buffer.from(packed), ...parts[0], ...parts[1]]));
    glyf.push(body);
    at += body.length;
    loca.push(at);
  }

  const map = new Map();
  for (const [sign, i] of index) {
    if (sign === null) continue;
    map.set(sign.codePointAt(0), i);
    const low = sign.toLowerCase();
    if (low.length === 1 && low !== sign) map.set(low.codePointAt(0), i);
  }
  if (index.has("ẞ")) map.set(0xdf, index.get("ẞ"));
  if (index.has("I")) map.set(0x131, index.get("I"));
  const segments = [];
  for (const code of [...map.keys()].filter((c) => c < 65536).sort((a, b) => a - b)) {
    const last = segments.at(-1);
    const delta = map.get(code) - code;
    if (last && code === last.end + 1 && delta === last.delta) last.end = code;
    else segments.push({ start: code, end: code, delta });
  }
  segments.push({ start: 0xffff, end: 0xffff, delta: 1 });
  const search = (n, size) => {
    const e = Math.floor(Math.log2(n || 1));
    return [2 ** e * size, e, n * size - 2 ** e * size];
  };
  const n = segments.length;
  const cmap = Buffer.concat([
    u16(4, 16 + n * 8, 0, n * 2, ...search(n, 2)),
    u16(...segments.map((s) => s.end)),
    u16(0),
    u16(...segments.map((s) => s.start)),
    u16(...segments.map((s) => s.delta)),
    u16(...segments.map(() => 0)),
  ]);

  const names = [
    [1, name],
    [2, weight > 700 ? "Black" : "Medium"],
    [3, `${name} ${weight} by code`],
    [4, `${name} ${weight}`],
    [5, "Version 1.000"],
    [6, `${name.replaceAll(" ", "")}-${weight}`],
    [13, "MIT License"],
  ];
  const strings = names.map(([, text]) => Buffer.from(text, "utf16le").swap16());
  let off = 0;
  const records = names.map(([id], i) => {
    const record = u16(3, 1, 0x409, id, strings[i].length, off);
    off += strings[i].length;
    return record;
  });
  const pairs = kerning(glyphs)
    .map(([a, b, k]) => [index.get(a), index.get(b), k])
    .sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const widths = hmtx.map((h) => h[0]);
  const mean = widths.reduce((a, b) => a + b, 0) / widths.length;
  const tables = {
    "OS/2": Buffer.concat([
      u16(4, mean, weight, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 300, 0),
      Buffer.alloc(10),
      u32(1, 0, 0, 0),
      Buffer.from("BIGS"),
      u16(weight > 700 ? 0x20 : 0x40, 32, 0xffff),
      u16(up, down, 0, up, -down),
      u32(1, 0),
      u16(700, 700, 0, 32, 1),
    ]),
    cmap: Buffer.concat([u16(0, 1, 3, 1), u32(12), cmap]),
    glyf: Buffer.concat(glyf),
    head: Buffer.concat([
      u32(0x00010000, 0x00010000, 0, 0x5f0f3cf5),
      u16(0b1011, 1000),
      Buffer.alloc(16),
      u16(xMin, yMin, xMax, yMax, weight > 700 ? 1 : 0, 8, 2, 1, 0),
    ]),
    hhea: Buffer.concat([u32(0x00010000), u16(up, down, 0, Math.max(...widths), 0, 0, xMax, 1, 0, 0, 0, 0, 0, 0, 0, list.length)]),
    hmtx: Buffer.concat(hmtx.map((h) => u16(...h))),
    kern: Buffer.concat([u16(0, 1), u16(0, 14 + pairs.length * 6, 1), u16(pairs.length, ...search(pairs.length, 6)), ...pairs.map((p) => u16(...p))]),
    loca: u32(...loca),
    maxp: Buffer.concat([u32(0x00010000), u16(list.length, mostPoints, mostLoops, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
    name: Buffer.concat([u16(0, names.length, 6 + names.length * 12), ...records, ...strings]),
    post: Buffer.concat([u32(0x00030000, 0), u16(-75, 50), u32(0, 0, 0, 0, 0)]),
  };
  const sum = (body) => {
    const whole = four(body);
    let total = 0;
    for (let i = 0; i < whole.length; i += 4) total = (total + whole.readUInt32BE(i)) >>> 0;
    return total;
  };
  const tags = Object.keys(tables).sort();
  let place = 12 + tags.length * 16;
  const directory = [];
  const bodies = [];
  for (const tag of tags) {
    const body = four(tables[tag]);
    directory.push(Buffer.from(tag), u32(sum(body), place, tables[tag].length));
    bodies.push(body);
    place += body.length;
  }
  const out = Buffer.concat([u32(0x00010000), u16(tags.length, ...search(tags.length, 16)), ...directory, ...bodies]);
  const head = out.readUInt32BE(12 + tags.indexOf("head") * 16 + 8);
  out.writeUInt32BE((0xb1b0afba - sum(out)) >>> 0, head + 8);
  return out;
}
