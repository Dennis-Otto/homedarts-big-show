/* A pen for the screen of the hall: text that always fits, plates, chips and marks. */
import { paired, signed } from "../names.js";
import { ROBOT } from "../type/glyphs.js";

export const FAMILY = '"Big Show", "Arial Black", "Segoe UI Black", system-ui, sans-serif';
export const WHITE = "#f5f7fc";
export const MUTED = "rgba(222,228,245,.62)";
export const LINE = "rgba(222,228,245,.16)";

export const mix = (one, two, share) => {
  const read = (hex) => [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16));
  const [a, b] = [read(one), read(two)];
  return `#${a
    .map((v, n) =>
      Math.round(v + (b[n] - v) * share)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};
export const clear = (hex, alpha) =>
  `${hex}${Math.round(Math.max(0, Math.min(1, alpha)) * 255)
    .toString(16)
    .padStart(2, "0")}`;

export class Pen {
  constructor(context) {
    this.c = context;
    this.widths = new Map();
  }

  // The width of a text for one pixel of size.
  measure(text, weight, spacing = 0) {
    const key = `${weight}|${text}`;
    let width = this.widths.get(key);
    if (width === undefined) {
      this.c.font = `${weight} 100px ${FAMILY}`;
      this.c.letterSpacing = "0px";
      width = this.c.measureText(text).width / 100;
      if (this.widths.size > 600) this.widths.clear();
      this.widths.set(key, width);
    }
    return width + spacing * [...text].length;
  }

  /*
   * Writes a text with its capitals `size` high, in the middle of `y`. Where it is wider than `max`, it gets
   * narrower first, then smaller, and at last it ends with three dots, behind four letters at least: then it gets as small as it
   * has to be, as a number does at once, because half a number is a wrong one. Returns how wide it is.
   */
  text(value, x, y, size, { weight = 900, color = WHITE, align = "left", max = Infinity, spacing = 0, narrow = 0.8, small = 0.62, glow = 0 } = {}) {
    let text = String(value).toLocaleUpperCase();
    if (!text) return 0;
    const { c } = this;
    let em = size / 0.7;
    let wide = this.measure(text, weight, spacing) * em;
    let squeeze = 1;
    if (wide * narrow > max && signed(text) !== text) {
      text = signed(text);
      wide = this.measure(text, weight, spacing) * em;
    }
    if (wide * narrow * small > max) {
      text = paired(text, (short) => this.measure(short, weight, spacing) * em * narrow * small <= max);
      wide = this.measure(text, weight, spacing) * em;
    }
    // What a name ends with stays, if it is the sign of the bot.
    const last = text.endsWith(ROBOT) ? ROBOT : "";
    if (wide > max) {
      squeeze = Math.max(narrow, max / wide);
      if (wide * squeeze > max) {
        const less = Math.max(small, max / (wide * squeeze));
        em *= less;
        wide *= less;
        const least = /\p{L}/u.test(text) ? 5 + last.length : Infinity;
        while (wide * squeeze > max * 1.005 && [...text].length > least) {
          const own = [...text.slice(0, text.length - last.length)];
          text = `${own
            .slice(0, own.at(-1) === "…" ? -2 : -1)
            .join("")
            .trimEnd()}…${last}`;
          wide = this.measure(text, weight, spacing) * em;
        }
        if (wide * squeeze > max * 1.005) {
          em *= max / (wide * squeeze);
          wide = max / squeeze;
        }
      }
    }
    const real = wide * squeeze;
    c.save();
    c.translate(x - (align === "center" ? real / 2 : align === "right" ? real : 0), y + em * 0.35);
    c.scale(squeeze, 1);
    c.font = `${weight} ${em}px ${FAMILY}`;
    c.letterSpacing = `${spacing * em}px`;
    c.textAlign = "left";
    c.textBaseline = "alphabetic";
    if (glow) {
      c.shadowColor = typeof color === "string" ? color : WHITE;
      c.shadowBlur = glow;
    }
    c.fillStyle = color;
    c.fillText(text, 0, 0);
    c.restore();
    return real;
  }

  // The width that text() would take.
  wide(value, size, { weight = 900, max = Infinity, spacing = 0 } = {}) {
    return Math.min(max, (this.measure(String(value).toLocaleUpperCase(), weight, spacing) * size) / 0.7);
  }

  fill(x, y, w, h, color) {
    this.c.fillStyle = color;
    this.c.fillRect(x, y, w, h);
  }

  round(x, y, w, h, r, color, { line = 0 } = {}) {
    const { c } = this;
    c.beginPath();
    c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2)));
    if (line) {
      c.lineWidth = line;
      c.strokeStyle = color;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }

  // The plate of the show: a bar with slanted ends.
  plate(x, y, w, h, color, slant = 0.26) {
    const { c } = this;
    const s = h * slant;
    c.beginPath();
    c.moveTo(x + s, y);
    c.lineTo(x + w, y);
    c.lineTo(x + w - s, y + h);
    c.lineTo(x, y + h);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  across(x, y, w, ...stops) {
    const made = this.c.createLinearGradient(x, y, x + w, y);
    stops.forEach((color, n) => made.addColorStop(stops.length > 1 ? n / (stops.length - 1) : 0, color));
    return made;
  }

  down(x, y, h, ...stops) {
    const made = this.c.createLinearGradient(x, y, x, y + h);
    stops.forEach((color, n) => made.addColorStop(stops.length > 1 ? n / (stops.length - 1) : 0, color));
    return made;
  }

  line(points, width, color, { cap = "butt", join = "miter" } = {}) {
    const { c } = this;
    c.beginPath();
    points.forEach(([x, y], n) => (n ? c.lineTo(x, y) : c.moveTo(x, y)));
    Object.assign(c, { lineWidth: width, strokeStyle: color, lineCap: cap, lineJoin: join });
    c.stroke();
  }

  ring(x, y, r, width, color, from = 0, to = Math.PI * 2) {
    const { c } = this;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), from, to);
    Object.assign(c, { lineWidth: width, strokeStyle: color, lineCap: "butt" });
    c.stroke();
  }

  disc(x, y, r, color) {
    const { c } = this;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  heart(x, y, r, color, { line = 0 } = {}) {
    const { c } = this;
    c.beginPath();
    c.moveTo(x, y + r);
    c.bezierCurveTo(x - r * 1.5, y + r * 0.02, x - r * 1.05, y - r * 1.02, x - r * 0.5, y - r * 0.92);
    c.bezierCurveTo(x - r * 0.2, y - r * 0.88, x, y - r * 0.68, x, y - r * 0.5);
    c.bezierCurveTo(x, y - r * 0.68, x + r * 0.2, y - r * 0.88, x + r * 0.5, y - r * 0.92);
    c.bezierCurveTo(x + r * 1.05, y - r * 1.02, x + r * 1.5, y + r * 0.02, x, y + r);
    if (line) Object.assign(c, { lineWidth: line, strokeStyle: color }).stroke();
    else Object.assign(c, { fillStyle: color }).fill();
  }
}
