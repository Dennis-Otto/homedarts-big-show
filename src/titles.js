/*
 * The letters over the picture, as television has them: plates that slide in, a name, a number. HTML and CSS, so
 * they are sharp on every screen, and the light version has the same ones.
 */
export const TITLES = `
  .titles { position: absolute; inset: 0; overflow: hidden; pointer-events: none; font-family: "Big Show", "Arial Black", system-ui, sans-serif; font-weight: 900; color: #f5f7fc; text-transform: uppercase; line-height: 1; --u: min(1cqw, 1.7cqh); }
  .titles.tall { --u: min(1.9cqw, 1.2cqh); }
  .titles.low { --u: min(1cqw, 2.5cqh); }
  .third { position: absolute; left: 50%; bottom: calc(var(--u) * 4); transform: translateX(-50%); display: flex; align-items: stretch; filter: drop-shadow(0 calc(var(--u) * .5) calc(var(--u) * 1.4) #000a); width: max-content; max-width: 94%; flex-wrap: wrap; justify-content: center; row-gap: calc(var(--u) * .5); }
  .low > .third { bottom: calc(var(--u) * 1); }
  .third.aside { bottom: calc(var(--u) * 1); }
  .third.aside.tall { top: var(--at); bottom: auto; translate: 0 -50%; }
  .third > * { clip-path: polygon(calc(var(--u) * 1.1) 0, 100% 0, calc(100% - var(--u) * 1.1) 100%, 0 100%); padding: calc(var(--u) * 1.15) calc(var(--u) * 2.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-left: calc(var(--u) * -0.7); }
  .third > * { max-width: 100%; box-sizing: border-box; }
  .third > :first-child { margin-left: 0; }
  .third b { background: linear-gradient(90deg, var(--c), color-mix(in srgb, var(--c), #fff 34%)); color: #07080c; font-size: calc(var(--u) * 3.4); }
  .third i { font-style: normal; background: #090a11ee; font-size: calc(var(--u) * 2.3); display: grid; align-items: center; }
  .third small { font-size: calc(var(--u) * 1.9); font-weight: 600; background: #f5f7fc; color: #07080c; display: grid; align-items: center; letter-spacing: .06em; }
  .third > * { animation: slide .5s cubic-bezier(.2, 1, .3, 1) var(--d, 0s) both; }
  .third > :nth-child(2) { --d: .1s; } .third > :nth-child(3) { --d: .2s; }
  @keyframes slide { from { translate: calc(var(--u) * -9) 0; opacity: 0; } }
  .loud { --size: min(calc(var(--u) * var(--h, 7)), calc(84cqw / var(--n, 1))); position: absolute; left: 50%; bottom: calc(var(--u) * 3.4); translate: -50% 0; text-align: center; font-size: var(--size); white-space: nowrap; transform-origin: 50% 80%; animation: pop .55s cubic-bezier(.2, 1.5, .4, 1) both, sway 1.6s ease-in-out .55s infinite alternate; }
  .loud span { display: block; width: max-content; margin: 0 auto; background: var(--c); color: #07080c; padding: .12em .5em .14em; clip-path: polygon(.24em 0, 100% 0, calc(100% - .24em) 100%, 0 100%); }
  .loud span + span { margin-top: -.1em; }
  .loud small { display: block; width: max-content; margin: calc(var(--u) * -.5) auto 0; font-size: max(.34em, calc(var(--u) * 2)); background: #090a11f2; color: #f5f7fc; padding: .42em 1.1em; clip-path: polygon(.4em 0, 100% 0, calc(100% - .4em) 100%, 0 100%); letter-spacing: .05em; }
  @keyframes pop { from { transform: scale(.1) rotate(-14deg); opacity: 0; } }
  @keyframes sway { from { rotate: -1.4deg; } to { rotate: 1.4deg; } }
`;

// A long text on two lines: it breaks at the space that makes both as short as can be, and never before a mark of French.
export function linesOf(text) {
  const parts = String(text).trim().split(/ +/);
  const ways = parts.slice(1).map((_, n) => [parts.slice(0, n + 1).join(" "), parts.slice(n + 1).join(" ")]);
  const longest = (lines) => Math.max(...lines.map((line) => [...line].length));
  return ways.reduce((best, way) => (longest(way) < longest(best) ? way : best), [parts.join(" ")]);
}

// How wide a text is, by the size of its letters.
let pen = null;
export function wideOf(text) {
  pen ??= document.createElement("canvas").getContext("2d");
  pen.font = '900 100px "Big Show", "Arial Black", system-ui, sans-serif';
  return pen.measureText(text.toLocaleUpperCase()).width / 100;
}

const el = (kind, name, parent) => {
  const one = document.createElement(kind);
  if (name) one.className = name;
  parent.append(one);
  return one;
};

export class Titles {
  constructor(root) {
    this.root = el("div", "titles", root);
    this.shown = null;
  }

  size(width, height) {
    this.tall = width < height;
    this.root.classList.toggle("tall", this.tall);
    // The scene of a game is wide and low: there a plate needs more of its height to be read from three metres.
    this.root.classList.toggle("low", width > height * 2);
  }

  show(kind, make) {
    if (this.shown === kind) return;
    this.shown = kind;
    this.root.textContent = "";
    if (make) make(this.root);
  }

  // A name on its color, and what there is to say about it; `at` is where it hangs in the hall, "" for the lower edge.
  third(key, name, color, more = [], small = null, at = null) {
    this.show(key, (root) => {
      const box = el("div", "third", root);
      box.style.setProperty("--c", color);
      if (at !== null) box.className = at ? "third aside tall" : "third aside";
      box.style.setProperty("--at", at || "auto");
      el("b", "", box).textContent = name;
      for (const text of more.filter(Boolean)) el("i", "", box).textContent = text;
      if (small) el("small", "", box).textContent = small;
    });
  }

  // On an upright screen a long title stands on two lines. A "|" says where the next line begins.
  linesOf(text) {
    if (text.includes("|")) return text.split("|");
    return this.tall && [...text].length > 11 ? linesOf(text) : [text];
  }

  // The title of a surprise, which is never wider than the picture.
  loud(key, text, color, below) {
    this.show(key, (root) => {
      const box = el("div", "loud", root);
      box.style.setProperty("--c", color);
      const lines = this.linesOf(text);
      if (lines.length > 2) box.style.setProperty("--h", "5");
      box.style.setProperty("--n", (Math.max(...lines.map(wideOf)) + 1).toFixed(2));
      for (const line of lines) el("span", "", box).textContent = line;
      if (below) el("small", "", box).textContent = below;
    });
  }

  off() {
    this.show(null);
  }
}
