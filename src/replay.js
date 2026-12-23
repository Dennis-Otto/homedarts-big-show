/* The clip of the board camera, as television shows it: in a frame on the wall of the hall, with the name below. */
import { roomOf } from "./places.js";
import { Titles } from "./titles.js";

export const REPLAY = `
  .replay { position: absolute; inset: 0; overflow: hidden; background: #05050c center / cover; display: grid; place-items: center; }
  .replay::before { content: ""; position: absolute; inset: 0; background: radial-gradient(70% 80% at 50% 45%, #05050c55, #05050cee); }
  .replay > .frame { position: relative; width: min(82cqw, 132cqh); aspect-ratio: 16 / 9; background: #000; border: max(2px, .5cqh) solid color-mix(in srgb, var(--c), #fff 30%); box-shadow: 0 0 7cqh color-mix(in srgb, var(--c), transparent 45%), 0 3cqh 8cqh #000c; animation: turnin .7s cubic-bezier(.2, 1, .3, 1) both; overflow: hidden; }
  @keyframes turnin { from { transform: perspective(160cqh) rotateY(-64deg) scale(.5); opacity: 0; } }
  .replay > .word { position: absolute; left: 6cqw; top: 6cqh; font: 900 calc(min(1cqw, 1.7cqh) * 3.2)/1 "Big Show", "Arial Black", sans-serif; text-transform: uppercase; color: #fff; display: flex; align-items: center; gap: .5em; }
  .replay > .word::before { content: ""; width: .62em; height: .62em; border-radius: 50%; background: #ff3131; animation: onair 1.2s ease-in-out infinite alternate; }
  @keyframes onair { to { opacity: .25; } }
`;

export const replay = ({ film, name, color, label, word }) => ({
  over: "screen",
  ms: 15000,
  mount(root, state, ui) {
    const place = document.createElement("div");
    place.className = "replay";
    place.style.setProperty("--c", color);
    place.style.backgroundImage = `url("${ui.file("hall.webp")}")`;
    const frame = document.createElement("div");
    frame.className = "frame";
    const says = document.createElement("div");
    says.className = "word";
    says.textContent = word;
    place.append(frame, says);
    root.append(place);
    const titles = new Titles(place);
    const { width, height } = roomOf(ui, root);
    titles.size(width, height);
    titles.third("replay", name, color, label ? [label] : []);
    ui.play("whoosh");
    return ui.film(film, { fit: "cover" }).mount(frame, state, ui);
  },
});
