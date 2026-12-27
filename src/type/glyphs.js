/*
 * The typeface of Big Show, drawn by this file: capitals, digits and signs as strokes of one width,
 * with square ends and round corners, narrow and heavy as on the shirts of a team. A stroke is a
 * list of points [x, y, radius]; tools/type.mjs draws, traces and packs them as a font.
 *
 * Units: 1000 for one em, the capitals are 700 high. `w` is the width of a stroke.
 */
export const CAP = 700;

// Marks over and below a letter, by their code points when a letter is taken apart (NFD).
const MARKS = {
  "̀": "grave",
  "́": "acute",
  "̂": "hat",
  "̃": "tilde",
  "̄": "macron",
  "̆": "breve",
  "̇": "dot",
  "̈": "dots",
  "̊": "ring",
  "̋": "acutes",
  "̌": "caron",
  "̦": "comma",
  "̧": "cedilla",
  "̨": "ogonek",
};
export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export const COMPOSED = "ÀÁÂÃÄÅĀĂĄÇĆČĊĎÈÉÊËĒĖĘĚĞĢĠÌÍÎÏĪĮİĶĹĻĽÑŃŇŅÒÓÔÕÖŌŐŔŘŖŚŠŞȘŤȚÙÚÛÜŪŮŰŲÝŸŹŻŽ";
export const EXTRA = "ÆŒØŁĐÞẞ";
export const SIGNS = " .,:;!?'\"’‘“”„«»‹›-–—_+×/\\%&()[]|·•#@*=<>…° ▶◀●○♥★✕";
// The head of a robot, for "(Bot)" where that has no room: a sign that no other font has.
export const ROBOT = "\ue000";

export function glyph(sign, w) {
  const out = { strokes: [], cuts: [], dots: [], width: 0, bear: [30, 30] };
  const l = w / 2;
  const t = CAP - (w * 0.88) / 2; // a horizontal stroke is a little thinner
  const b = (w * 0.88) / 2;
  const W = 330 + w;
  const r = W - w / 2;
  const R = w * 0.62 + 16;
  const m = 358;
  const mid = W / 2;
  const s = (points, more = {}) => out.strokes.push({ points, w, ...more });
  const box = (x, y, width, height) =>
    out.strokes.push({
      fill: [
        [x, y],
        [x + width, y],
        [x + width, y + height],
        [x, y + height],
      ],
    });
  const poly = (...points) => out.strokes.push({ fill: points });
  const cut = (...points) => out.cuts.push(points);
  const size = (width, a = 30, z = a) => {
    out.width = width;
    out.bear = [a, z];
  };
  const far = 160; // how far a slanted stroke goes beyond what is cut at the base and at the top
  const slant = ([x1, y1], [x2, y2], more) => {
    const k = (x2 - x1) / (y2 - y1);
    const way = y1 < y2 ? -1 : 1;
    s(
      [
        [x1 + k * far * way, y1 + far * way],
        [x2 - k * far * way, y2 - far * way],
      ],
      more,
    );
  };
  const base = sign.normalize("NFD");
  if (base.length > 1 && MARKS[base[1]]) {
    const made = glyph(base[0], w);
    mark(MARKS[base[1]], made.width / 2, made, w, base[0]);
    return made;
  }
  switch (sign) {
    case "A": {
      const X = 372 + w * 0.92;
      slant([w * 0.54, 0], [X / 2 - w * 0.06, CAP]);
      slant([X - w * 0.54, 0], [X / 2 + w * 0.06, CAP]);
      s([
        [w * 0.8, 196],
        [X - w * 0.8, 196],
      ]);
      size(X, 6);
      break;
    }
    case "B":
      s([
        [l, t],
        [r - 14, t, R],
        [r - 14, m, R * 0.86],
        [l, m],
      ]);
      s([
        [l, m],
        [r, m, R * 0.86],
        [r, b, R],
        [l, b],
      ]);
      box(0, 0, w, CAP);
      size(W, 34, 22);
      break;
    case "C":
      s([
        [r, 438],
        [r, t, R],
        [l, t, R],
        [l, b, R],
        [r, b, R],
        [r, 262],
      ]);
      size(W, 26, 22);
      break;
    case "D":
      s(
        [
          [l, t],
          [r, t, R],
          [r, b, R],
          [l, b],
        ],
        { closed: true },
      );
      size(W, 34, 26);
      break;
    case "E": {
      const X = W - 52;
      s([
        [X, t],
        [l, t],
        [l, b],
        [X, b],
      ]);
      s([
        [l, m],
        [X - 34, m],
      ]);
      size(X, 34, 16);
      break;
    }
    case "F": {
      const X = W - 60;
      s([
        [X, t],
        [l, t],
        [l, 0],
      ]);
      s([
        [l, m - 14],
        [X - 30, m - 14],
      ]);
      size(X, 34, 8);
      break;
    }
    case "G":
      s([
        [r, 452],
        [r, t, R],
        [l, t, R],
        [l, b, R],
        [r, b, R],
        [r, 338],
        [mid - 4, 338],
      ]);
      size(W, 26, 26);
      break;
    case "H":
      box(0, 0, w, CAP);
      box(W - w, 0, w, CAP);
      s([
        [l, m],
        [r, m],
      ]);
      size(W, 34);
      break;
    case "I":
      box(0, 0, w, CAP);
      size(w, 34);
      break;
    case "J": {
      const X = W - 34;
      s([
        [X - l, CAP],
        [X - l, b, R],
        [l, b, R],
        [l, 236],
      ]);
      size(X, 12, 32);
      break;
    }
    case "K": {
      const X = W + 26;
      box(0, 0, w, CAP);
      slant([w * 0.62, 252], [X - w * 0.6, CAP]);
      slant([X - w * 0.58, 0], [w * 0.98, 470]);
      out.box = [0, X];
      size(X, 34, 4);
      break;
    }
    case "L": {
      const X = W - 68;
      s([
        [l, CAP],
        [l, b],
        [X, b],
      ]);
      size(X, 34, 6);
      break;
    }
    case "M": {
      const X = 438 + w * 1.36;
      box(0, 0, w, CAP);
      box(X - w, 0, w, CAP);
      slant([X / 2 - w * 0.04, 150], [w * 0.52, CAP]);
      slant([X / 2 + w * 0.04, 150], [X - w * 0.52, CAP]);
      out.floor = 128;
      size(X, 34);
      break;
    }
    case "N": {
      const X = W + 24;
      box(0, 0, w, CAP);
      box(X - w, 0, w, CAP);
      slant([w * 0.56, CAP], [X - w * 0.56, 0]);
      size(X, 34);
      break;
    }
    case "0":
    case "O":
    case "Q":
    case "Ø":
      s(
        [
          [l, t, R],
          [r, t, R],
          [r, b, R],
          [l, b, R],
        ],
        { closed: true },
      );
      if (sign === "Q")
        s(
          [
            [mid + 6, 214],
            [W + 26, -64],
          ],
          { w: w * 0.86, free: true },
        );
      if (sign === "Ø")
        s(
          [
            [-14, -50],
            [W + 14, CAP + 50],
          ],
          { w: w * 0.44, free: true },
        );
      size(W, 26);
      break;
    case "P":
      s([
        [l, 0],
        [l, t],
        [r, t, R],
        [r, 282, R],
        [l, 282],
      ]);
      size(W, 34, 14);
      break;
    case "R":
      s([
        [l, 0],
        [l, t],
        [r - 4, t, R],
        [r - 4, 300, R * 0.9],
        [l, 300],
      ]);
      slant([r + 2, 0], [mid - 22, 330], { top: 330 });
      size(W + 4, 34, 14);
      break;
    case "S":
      s([
        [r - 4, 474],
        [r - 4, t, R],
        [l + 2, t, R],
        [l + 2, m + 4, R * 0.96],
        [r, m - 6, R * 0.96],
        [r, b, R],
        [l, b, R],
        [l, 226],
      ]);
      size(W, 22);
      break;
    case "T": {
      const X = W - 10;
      s([
        [0, t],
        [X, t],
      ]);
      box(X / 2 - l, 0, w, CAP);
      size(X, 8);
      break;
    }
    case "U":
      s([
        [l, CAP],
        [l, b, R],
        [r, b, R],
        [r, CAP],
      ]);
      size(W, 32);
      break;
    case "V": {
      const X = 366 + w * 0.92;
      slant([X / 2 - w * 0.05, 0], [w * 0.54, CAP]);
      slant([X / 2 + w * 0.05, 0], [X - w * 0.54, CAP]);
      size(X, 4);
      break;
    }
    case "W": {
      const X = 560 + w * 1.7;
      const h = X / 2;
      slant([h / 2 + w * 0.2, 0], [w * 0.53, CAP]);
      slant([h / 2 + w * 0.3, 0], [h - w * 0.02, CAP]);
      slant([X - h / 2 - w * 0.3, 0], [h + w * 0.02, CAP]);
      slant([X - h / 2 - w * 0.2, 0], [X - w * 0.53, CAP]);
      size(X, 6);
      break;
    }
    case "X": {
      const X = 366 + w;
      slant([w * 0.58, 0], [X - w * 0.62, CAP]);
      slant([X - w * 0.58, 0], [w * 0.62, CAP]);
      size(X, 6);
      break;
    }
    case "Y": {
      const X = 356 + w;
      slant([X / 2 - w * 0.03, 232], [w * 0.57, CAP]);
      slant([X / 2 + w * 0.03, 232], [X - w * 0.57, CAP]);
      box(X / 2 - l, 0, w, 330);
      out.floorAt = [232, X / 2 - l, X / 2 + l];
      size(X, 2);
      break;
    }
    case "Z": {
      const X = W - 24;
      s([
        [4, t],
        [X - 2, t],
      ]);
      s([
        [2, b],
        [X, b],
      ]);
      slant([w * 0.62, 0], [X - w * 0.62, CAP]);
      size(X, 18);
      break;
    }
    case "1": {
      const X = w * 1.62 + 20;
      box(X - w, 0, w, CAP);
      poly([X - w * 0.5, CAP], [X - w * 0.94, CAP], [0, CAP - w * 0.62 - 6], [0, CAP - w * 1.6 - 8], [X - w * 0.5, CAP - w]);
      size(X, 16, 38);
      break;
    }
    case "2":
      s([
        [l, 462],
        [l, t, R],
        [r, t, R],
        [r, 420, w * 0.7 + 30],
        [l, 142, 24],
        [l, 20],
      ]);
      s([
        [0, b],
        [W, b],
      ]);
      size(W, 24, 20);
      break;
    case "3":
      s([
        [l, 486],
        [l, t, R],
        [r - 6, t, R],
        [r - 6, m, R * 0.86],
        [mid - 34, m],
      ]);
      s([
        [mid - 34, m],
        [r, m, R * 0.86],
        [r, b, R],
        [l, b, R],
        [l, 214],
      ]);
      size(W, 20, 24);
      break;
    case "4": {
      const X = W + 34;
      const stem = X - w * 0.52;
      box(stem - w, 0, w, 420);
      slant([w * 0.56 - 40, 140], [stem - w * 0.62, CAP]);
      s([
        [0, 192],
        [X, 192],
      ]);
      box(stem - w, 0, w, CAP - 292);
      cut([-300, -400], [-300, 125], [stem - w, 125], [stem - w, -400]);
      out.box = [0, X];
      size(X, 12, 12);
      break;
    }
    case "5":
      s([
        [W - 22, t],
        [l + 4, t],
        [l + 4, 408],
        [r, 408, R],
        [r, b, R],
        [l, b, R],
        [l, 218],
      ]);
      size(W, 26, 24);
      break;
    case "6":
      s([
        [r - 4, 480],
        [r - 4, t, R],
        [l, t, R],
        [l, b, R],
        [r, b, R],
        [r, 402, R],
        [l, 402],
      ]);
      size(W, 26);
      break;
    case "7": {
      const X = W - 16;
      s([
        [0, t],
        [X, t],
      ]);
      slant([w * 1.02, 0], [X - w * 0.58, CAP]);
      out.box = [0, X];
      size(X, 14);
      break;
    }
    case "8":
      s(
        [
          [l + 10, t, R],
          [r - 10, t, R],
          [r - 10, m + 4, R * 0.92],
          [l + 10, m + 4, R * 0.92],
        ],
        { closed: true },
      );
      s(
        [
          [l, m + 4, R * 0.92],
          [r, m + 4, R * 0.92],
          [r, b, R],
          [l, b, R],
        ],
        { closed: true },
      );
      size(W, 24);
      break;
    case "9":
      s([
        [l + 4, 220],
        [l + 4, b, R],
        [r, b, R],
        [r, t, R],
        [l, t, R],
        [l, 298, R],
        [r, 298],
      ]);
      size(W, 26);
      break;
    case "Æ": {
      const X = W + 210;
      const E = X - W + 52;
      slant([w * 0.54, 0], [E + w * 0.1, CAP]);
      s([
        [E + l - 20, t],
        [X, t],
      ]);
      box(E, 0, w, CAP);
      s([
        [E, b],
        [X, b],
      ]);
      s([
        [E, m],
        [X - 30, m],
      ]);
      s([
        [w, 196],
        [E + 28, 196],
      ]);
      out.box = [0, X];
      size(X, 6, 16);
      break;
    }
    case "Œ": {
      const X = W + 214;
      box(W - w - 30, 0, w, CAP);
      s([
        [W - 10, t],
        [l, t, R],
        [l, b, R],
        [W - 10, b],
      ]);
      s([
        [W - 40, t],
        [X, t],
      ]);
      s([
        [W - 40, b],
        [X, b],
      ]);
      s([
        [W - 60, m],
        [X - 30, m],
      ]);
      size(X, 26, 16);
      break;
    }
    case "Ł": {
      const X = W - 68;
      s([
        [l + 20, CAP],
        [l + 20, b],
        [X + 20, b],
      ]);
      s(
        [
          [-20, 252],
          [W * 0.66, 452],
        ],
        { w: w * 0.72 },
      );
      size(X + 20, 16, 6);
      break;
    }
    case "Đ":
      s(
        [
          [l + 24, t],
          [r + 24, t, R],
          [r + 24, b, R],
          [l + 24, b],
        ],
        { closed: true },
      );
      s(
        [
          [-26, m - 6],
          [mid + 10, m - 6],
        ],
        { w: w * 0.66 },
      );
      size(W + 24, 12, 26);
      break;
    case "Þ":
      box(0, 0, w, CAP);
      s([
        [l, 560],
        [r, 560, R],
        [r, 170, R],
        [l, 170],
      ]);
      size(W, 34, 16);
      break;
    case "ẞ":
      s([
        [l, 0],
        [l, t, R],
        [r - 20, t, R * 0.8],
        [r - 20, 560, 40],
        [mid - 10, 408, 30],
        [r, 392, R],
        [r, b, R],
        [mid - 40, b],
      ]);
      size(W, 34, 24);
      break;
    case " ":
    case " ":
      size(190, 0);
      break;
    case ".":
      box(0, 0, w, w);
      size(w, 26);
      break;
    case ",":
    case ";":
      poly([0, w], [w, w], [w, w * 0.2], [w * 0.52, -w * 0.62], [w * 0.06, -w * 0.62], [w * 0.36, 0], [0, 0]);
      if (sign === ";") box(0, 404, w, w);
      out.free = true;
      size(w, 26);
      break;
    case ":":
      box(0, 60, w, w);
      box(0, 404, w, w);
      size(w, 30);
      break;
    case "!":
      poly([0, CAP], [w, CAP], [w * 0.88, 246], [w * 0.12, 246]);
      box(0, 0, w, w);
      size(w, 34);
      break;
    case "?":
      s([
        [l, 482],
        [l, t, R],
        [r - 20, t, R],
        [r - 20, 420, R * 0.8],
        [mid - 10, 330, 30],
        [mid - 10, 238],
      ]);
      box(mid - 10 - l, 0, w, w * 0.94);
      size(W - 20, 16);
      break;
    case "'":
    case "’":
    case "‘":
      poly([0, CAP], [w, CAP], [w * 0.78, CAP - w * 1.7], [w * 0.22, CAP - w * 1.7]);
      size(w, 20);
      break;
    case '"':
    case "“":
    case "”":
      for (const x of [0, w * 1.25]) poly([x, CAP], [x + w, CAP], [x + w * 0.78, CAP - w * 1.7], [x + w * 0.22, CAP - w * 1.7]);
      size(w * 2.25, 20);
      break;
    case "„":
      for (const x of [0, w * 1.25]) poly([x, w], [x + w, w], [x + w * 0.6, -w * 0.7], [x + w * 0.1, -w * 0.7]);
      out.free = true;
      size(w * 2.25, 20);
      break;
    case "«":
    case "»":
    case "‹":
    case "›": {
      const two = "«»".includes(sign);
      const left = "«‹".includes(sign);
      const a = w * 0.9;
      const h = 210;
      const full = a * (two ? 3.15 : 1.9);
      for (const x of two ? [0, a * 1.25] : [0]) {
        const p = [
          [x, 0],
          [x + a * 0.92, 0],
          [x + a * 1.9, h],
          [x + a * 0.92, h * 2],
          [x, h * 2],
          [x + a * 0.98, h],
        ].map(([X, Y]) => [left ? full - X : X, Y + 140]);
        poly(...p);
      }
      size(full, 20);
      break;
    }
    case "-":
    case "–":
    case "—": {
      const long = { "-": 176 + w * 0.2, "–": 340, "—": 560 }[sign];
      box(0, m - w * 0.44, long, w * 0.88);
      size(long, 26);
      break;
    }
    case "_":
      box(0, -120, 420, w * 0.6);
      out.free = true;
      size(420, 0);
      break;
    case "+":
      box(0, 296 - w * 0.4, 380, w * 0.8);
      box(190 - w * 0.42, 106, w * 0.84, 380);
      size(380, 26);
      break;
    case "=":
      box(0, 380, 380, w * 0.7);
      box(0, 380 - w * 1.6, 380, w * 0.7);
      size(380, 26);
      break;
    case "×":
    case "✕": {
      const small = sign === "×";
      const h = small ? 340 : 480;
      const y = small ? 120 : 90;
      const k = w * (small ? 0.8 : 1);
      const e = k * 0.4;
      s(
        [
          [e, y + e],
          [h - e, y + h - e],
        ],
        { w: k, free: true },
      );
      s(
        [
          [h - e, y + e],
          [e, y + h - e],
        ],
        { w: k, free: true },
      );
      size(h, 26);
      break;
    }
    case "/":
    case "\\": {
      const X = 330 + w * 0.3;
      const [x1, x2] = sign === "/" ? [w * 0.52, X - w * 0.52] : [X - w * 0.52, w * 0.52];
      slant([x1, 0], [x2, CAP]);
      size(X, 4);
      break;
    }
    case "|":
      box(0, -80, w * 0.6, CAP + 160);
      out.free = true;
      size(w * 0.6, 40);
      break;
    case "%": {
      const k = w * 0.66;
      const q = 110 + k;
      const c = 60;
      for (const [x, y] of [
        [0, CAP - 290],
        [q * 2 + 60, 0],
      ])
        s(
          [
            [x + k / 2, y + 290 - k * 0.44, c],
            [x + q - k / 2 + 26, y + 290 - k * 0.44, c],
            [x + q - k / 2 + 26, y + k * 0.44, c],
            [x + k / 2, y + k * 0.44, c],
          ],
          { closed: true, w: k },
        );
      s(
        [
          [q * 0.86, -160],
          [q * 2.36, CAP + 160],
        ],
        { w: k },
      );
      size(q * 3 + 86, 22);
      break;
    }
    case "&":
      s(
        [
          [W + 60, -40],
          [l + 40, 500, 60],
          [l + 40, t, R * 0.8],
          [r - 46, t, R * 0.8],
          [r - 46, 456, 60],
          [l, 262, 70],
          [l, b, R],
          [mid + 40, b, 70],
          [W + 34, 330],
        ],
        { w: w * 0.92 },
      );
      size(W + 60, 20, 10);
      break;
    case "(":
    case ")": {
      const turn = (x) => (sign === "(" ? x : l + 150 - (x - l));
      s(
        [
          [turn(l + 150), CAP + 60],
          [turn(l), CAP - 90, 120],
          [turn(l), 90, 120],
          [turn(l + 150), -60],
        ],
        { w: w * 0.86, free: true },
      );
      size(150 + w * 0.9, ...(sign === "(" ? [24, 4] : [4, 24]));
      break;
    }
    case "[":
    case "]": {
      const turn = (x) => (sign === "[" ? x : 210 - x);
      s(
        [
          [turn(210), CAP + 20],
          [turn(l), CAP + 20],
          [turn(l), -20],
          [turn(210), -20],
        ],
        { w: w * 0.86, free: true },
      );
      size(210, ...(sign === "[" ? [34, 6] : [6, 34]));
      break;
    }
    case "·":
      box(0, m - w / 2, w, w);
      size(w, 40);
      break;
    case "•":
    case "●": {
      const h = sign === "•" ? w * 0.72 : 250;
      out.dots.push([h, m - 8, h]);
      size(h * 2, 30);
      break;
    }
    case "○":
      out.dots.push([250, m - 8, 250]);
      out.cuts.push({ dot: [250, m - 8, 250 - w * 0.6] });
      size(500, 30);
      break;
    case "#": {
      const X = 470;
      const thin = { w: w * 0.72 };
      s(
        [
          [96, -60],
          [176, CAP + 60],
        ],
        thin,
      );
      s(
        [
          [X - 176, -60],
          [X - 96, CAP + 60],
        ],
        thin,
      );
      s(
        [
          [0, 228],
          [X - 20, 228],
        ],
        thin,
      );
      s(
        [
          [20, 470],
          [X, 470],
        ],
        thin,
      );
      size(X, 16);
      break;
    }
    case "@": {
      const X = 640;
      const k = w * 0.62;
      s(
        [
          [X - 170, 160, 40],
          [X - 40, 160, 60],
          [X - 40, 660, 130],
          [k / 2, 660, 130],
          [k / 2, 30, 130],
          [X - 120, 30],
        ],
        { w: k },
      );
      s(
        [
          [210, 500, 60],
          [X - 210, 500, 60],
          [X - 210, 180, 60],
          [210, 180, 60],
        ],
        { closed: true, w: k },
      );
      size(X, 24);
      break;
    }
    case "*":
      for (let n = 0; n < 3; n += 1) {
        const a = Math.PI / 2 + (n * Math.PI) / 3;
        const h = 150;
        s(
          [
            [170 - h * Math.cos(a), 530 - h * Math.sin(a)],
            [170 + h * Math.cos(a), 530 + h * Math.sin(a)],
          ],
          { w: w * 0.62, free: true },
        );
      }
      size(340, 16);
      break;
    case "<":
    case ">": {
      const turn = (x) => (sign === "<" ? x : 380 - x);
      const e = w * 0.4;
      poly(
        ...[
          [0, m - e],
          [0, m + e],
          [380, m + 200 + e],
          [380, m + 200 - e],
          [150, m],
          [380, m - 200 + e],
          [380, m - 200 - e],
        ].map(([x, y]) => [turn(x), y]),
      );
      size(380, 20);
      break;
    }
    case "…":
      for (let n = 0; n < 3; n += 1) box(n * (w + 44), 0, w, w);
      size(w * 3 + 88, 26);
      break;
    case "°": {
      const k = w * 0.56;
      s(
        [
          [k / 2, CAP - k * 0.44, 80],
          [230 - k / 2, CAP - k * 0.44, 80],
          [230 - k / 2, CAP - 230 + k * 0.44, 80],
          [k / 2, CAP - 230 + k * 0.44, 80],
        ],
        { closed: true, w: k },
      );
      size(230, 18);
      break;
    }
    case "▶":
    case "◀": {
      const turn = (x) => (sign === "▶" ? x : 470 - x);
      poly([turn(0), 60], [turn(0), 640], [turn(470), 350]);
      size(470, 30);
      break;
    }
    case "♥":
      out.heart = [310, 340, 310];
      size(620, 26);
      break;
    case "★": {
      const p = [];
      for (let n = 0; n < 10; n += 1) {
        const a = Math.PI / 2 + (n * Math.PI) / 5;
        const q = n % 2 ? 148 : 370;
        p.push([360 + q * Math.cos(a), 330 + q * Math.sin(a)]);
      }
      poly(...p);
      size(720, 20);
      break;
    }
    case ROBOT: {
      const [X, high, k] = [600, 510, 64];
      poly([70 + k, 0], [X - 70 - k, 0], [X - 70, k], [X - 70, high - k], [X - 70 - k, high], [70 + k, high], [70, high - k], [70, k]);
      box(0, 160, 76, 200);
      box(X - 76, 160, 76, 200);
      box(X / 2 - 30, high - 10, 60, 100);
      out.dots.push([X / 2, 636, 64]);
      for (const x of [210, X - 210]) out.cuts.push({ dot: [x, 320, 66] });
      cut([196, 100], [X - 196, 100], [X - 196, 172], [196, 172]);
      size(X, 100, 24);
      break;
    }
    default:
      return null;
  }
  return out;
}

function mark(kind, x, out, w, letter) {
  const h = w * 0.66;
  const y = CAP + 66;
  const s = (points, more = {}) => out.strokes.push({ points, w: h, free: true, ...more });
  const fill = (...points) => out.strokes.push({ fill: points, free: true });
  const box = (a, c, width, height) => fill([a, c], [a + width, c], [a + width, c + height], [a, c + height]);
  switch (kind) {
    case "acute":
      fill([x - h * 0.7, y], [x + h * 0.25, y], [x + h * 1.5, y + 150], [x + h * 0.1, y + 150]);
      break;
    case "grave":
      fill([x + h * 0.7, y], [x - h * 0.25, y], [x - h * 1.5, y + 150], [x - h * 0.1, y + 150]);
      break;
    case "acutes":
      for (const d of [-0.95, 0.95]) fill([x + h * (d - 0.7), y], [x + h * (d + 0.15), y], [x + h * (d + 1.2), y + 150], [x + h * (d + 0.05), y + 150]);
      break;
    case "hat":
    case "caron": {
      const k = kind === "hat" ? 1 : -1;
      const c = kind === "hat" ? y : y + 150;
      fill([x - h * 1.9, c], [x - h * 0.8, c], [x, c + k * 74], [x + h * 0.8, c], [x + h * 1.9, c], [x + h * 0.55, c + k * 150], [x - h * 0.55, c + k * 150]);
      break;
    }
    case "tilde":
      s(
        [
          [x - 150, y + 22],
          [x - 126, y + 96, 40],
          [x - 40, y + 96, 40],
          [x + 40, y + 50, 40],
          [x + 126, y + 50, 40],
          [x + 150, y + 124],
        ],
        { w: h * 0.92 },
      );
      break;
    case "macron":
      box(x - 140, y + 20, 280, h * 0.88);
      break;
    case "breve":
      s(
        [
          [x - 120, y + 150],
          [x - 120, y + 34, 80],
          [x + 120, y + 34, 80],
          [x + 120, y + 150],
        ],
        { w: h * 0.86 },
      );
      break;
    case "dot":
      box(x - h * 0.6, y, h * 1.2, h * 1.2);
      break;
    case "dots":
      for (const d of [-1, 1]) box(x + d * h * 1.02 - h * 0.6, y, h * 1.2, h * 1.2);
      break;
    case "ring":
      s(
        [
          [x - 78, y + 130, 74],
          [x + 78, y + 130, 74],
          [x + 78, y - 4, 74],
          [x - 78, y - 4, 74],
        ],
        { closed: true, w: h * 0.6 },
      );
      break;
    case "comma":
      fill([x - h * 0.6, -66], [x + h * 0.6, -66], [x + h * 0.1, -230], [x - h * 0.9, -230]);
      break;
    case "cedilla":
      s(
        [
          [x + 4, 40],
          [x + 4, -46],
          [x + 84, -46, 40],
          [x + 84, -166, 50],
          [x - 80, -166],
        ],
        { w: h * 0.72 },
      );
      break;
    case "ogonek": {
      const e = "EA".includes(letter) ? out.width - h * 1.2 : x + 60;
      s(
        [
          [e, 30],
          [e - 90, -70, 70],
          [e - 90, -166, 50],
          [e + 44, -166],
        ],
        { w: h * 0.72 },
      );
      break;
    }
    default:
  }
}
