/* The light version: the game as light.js draws it, and the moments as letters, light and paper in CSS. */
import { soundOf } from "./band.js";
import { still } from "./still.js";

export const FLAT = `
  .flash { position: absolute; inset: 0; overflow: hidden; container-type: size; display: grid; place-content: center; justify-items: center; font-family: "Big Show", "Arial Black", system-ui, sans-serif; font-weight: 900; text-transform: uppercase; text-align: center; color: #f5f7fc; line-height: 1; --u: min(1cqw, 1.7cqh); background: radial-gradient(80% 90% at 50% 42%, color-mix(in srgb, var(--c), #0a0716 72%), #05040c 88%); }
  .flash::after { content: ""; position: absolute; inset: -4%; background: var(--hall) center / cover; mix-blend-mode: screen; opacity: .75; animation: closer 7s ease-out both; }
  @keyframes closer { from { scale: 1.16; } }
  .flash::before { content: ""; position: absolute; left: 50%; top: 45%; width: 220cqmax; aspect-ratio: 1; translate: -50% -50%; background: repeating-conic-gradient(color-mix(in srgb, var(--c), transparent 74%) 0 5deg, transparent 6deg 15deg); mask: radial-gradient(closest-side, #000, transparent 62%); -webkit-mask: radial-gradient(closest-side, #000, transparent 62%); animation: turn 34s linear infinite; }
  @keyframes turn { to { rotate: 1turn; } }
  @container (max-aspect-ratio: 1 / 1) { .flash { --u: min(1.6cqw, 1.2cqh); } }
  .flash > * { position: relative; z-index: 1; }
  .flash .top { font-size: calc(var(--u) * 3.6); font-weight: 600; letter-spacing: .16em; animation: slide .5s .15s cubic-bezier(.2, 1, .3, 1) both; }
  .flash .word { font-size: min(calc(var(--u) * var(--s, 20)), calc(136cqw / var(--n, 1))); margin: .06em 0; white-space: nowrap; animation: slam .5s cubic-bezier(.3, 1.35, .5, 1) both; color: color-mix(in srgb, var(--c), #fff 65%); text-shadow: 0 .012em 0 #0006, 0 .1em .3em #000a; }
  .flash .by { font-size: calc(var(--u) * 3.4); background: var(--c); color: #07080c; padding: .42em 1.3em; max-width: 92cqw; box-sizing: border-box; clip-path: polygon(.5em 0, 100% 0, calc(100% - .5em) 100%, 0 100%); animation: slide .5s .28s cubic-bezier(.2, 1, .3, 1) both; }
  @keyframes slam { from { transform: scale(2.6) rotate(-6deg); opacity: 0; } }
  .flash:is(.gold, .winner, .max) .word { color: transparent; background: linear-gradient(#fff6cf 8%, #ffd04a 34%, #ff9d14 50%, #b8590a 53%, #ffb52e 72%, #ffe9a8 96%); background-clip: text; -webkit-background-clip: text; text-shadow: none; filter: drop-shadow(0 .02em 0 #7a3b06) drop-shadow(0 .03em 0 #4a2204) drop-shadow(0 .09em .12em #000c); }
  .flash.max .word { --s: 34; }
  .flash.bust .word { animation: slam .4s both, broken 1.2s .55s cubic-bezier(.5, 0, 1, .6) both; }
  .flash.fallen .word { animation: slam .4s both, broken 1.6s .9s cubic-bezier(.5, 0, 1, .6) both; }
  @keyframes broken { 20% { rotate: -7deg; } 100% { rotate: 16deg; translate: 4cqw 70cqh; opacity: 0; } }
  .flash img { width: calc(var(--u) * 58); height: calc(var(--u) * 37); object-fit: contain; animation: hop .6s cubic-bezier(.2, 1.6, .4, 1) both, sway 1.1s .6s ease-in-out infinite alternate; transform-origin: 50% 90%; }
  @keyframes hop { from { transform: translateY(60cqh) scale(.6); } }
  .flash.toy .word { --s: 7; background: var(--c); color: #07080c; padding: .12em .6em .14em; clip-path: polygon(.24em 0, 100% 0, calc(100% - .24em) 100%, 0 100%); text-shadow: none; }
  .flash.toy .by { background: #090a11; color: #f5f7fc; font-size: calc(var(--u) * 2.4); margin-top: -.3em; }
  .flash.golden img { filter: sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.1); }
  .paper { position: absolute !important; left: var(--x); top: -6%; width: calc(var(--u) * 1.2); height: calc(var(--u) * 1.9); background: var(--p); animation: paper var(--t) var(--w) linear infinite both; }
  @keyframes paper { from { transform: translateY(-10cqh) rotate3d(var(--a), 1, .3, 0turn); } to { transform: translate(calc(var(--u) * 5), 118cqh) rotate3d(var(--a), 1, .3, 4turn); } }
`;

const PAPER = 34;
const part = (value) => value - Math.floor(value);

const TINTS = { gold: "#ffa51f", winner: "#ffa51f", max: "#ffa51f", bust: "#ff4133", fallen: "#ff4133" };

function flash({ look = "plain", title, top, by, color: own = "#ffa51f", picture, golden, ms, over = "card", sound }, ui) {
  const color = golden ? "#ffc94d" : (TINTS[look] ?? own);
  const long = [...String(title)].length;
  const size = look === "toy" ? null : look === "max" ? 34 : Math.min(24, 118 / Math.max(4.6, long));
  const paper = ["gold", "winner", "max"].includes(look) || golden;
  const bits = paper
    ? Array.from(
        { length: PAPER },
        (_, n) =>
          ui.html`<i class="paper" style="--x: ${Math.round(part(n * 0.618) * 100)}%; --t: ${(2.4 + part(n * 0.37) * 2.2).toFixed(2)}s; --w: ${(-part(n * 0.73) * 3).toFixed(2)}s; --a: ${(part(n * 0.29) * 2 - 1).toFixed(2)}; --p: ${["#ffb52e", "#fff4d6", color, "#ffd98a"][n % 4]}"></i>`,
      )
    : [];
  const html = ui.html`<div class="flash ${look} ${golden ? "golden" : ""}" style="--c: ${color}; --hall: url('${ui.file("hall.webp")}')">
    ${bits}
    ${Boolean(top) && ui.html`<div class="top">${top}</div>`}
    ${Boolean(picture) && ui.html`<img src="${ui.file(`toy-${picture}.webp`)}" alt="">`}
    <div class="word" style="--n: ${long};${size ? ` --s: ${size.toFixed(1)}` : ""}">${title}</div>
    ${Boolean(by) && ui.html`<div class="by">${by}</div>`}
  </div>`;
  return { html, over, ...(ms ? { ms } : {}), ...(sound ? { sound: soundOf(sound, ui) } : {}) };
}

export const flat = {
  scene: (theme) => ({ mount: (root, state, ui) => still(root, ui, theme) }),
  moment: ({ light, best }, ui) => (light ? { ...flash(light, ui), best } : undefined),
};
