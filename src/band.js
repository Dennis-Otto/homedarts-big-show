/*
 * The band: house music that tools/music makes out of formulas. From the version on that knows `music`, HomeDarts plays it in time
 * with the game, makes room for the caller and has a switch for it. Without the band, the hall plays its own layers, see heat.js.
 */
import { cut } from "./sounds.js";

// The files play faster than the band does, half as fast again and the melodies twice as fast: a file spends so many bytes on a second,
// so the music takes two thirds or half of the room. What goes with it is the very top of the sound, above 16 kHz, and 12 in a melody.
// RATES of tools/music/make.mjs is the same.
const RATES = { hook: 24_000, part: 32_000 };
const sound = (name) => () => cut(name, { rate: name.includes("hook") ? RATES.hook : RATES.part });
const files = (name, count) => Array.from({ length: count }, (_, n) => sound(`${name}${n + 1}`));
const FILLS = files("fill", 2);
const piece = (name) => ({
  bpm: 122,
  parts: {
    calm: files(`${name}-calm`, 2),
    grow: files(`${name}-grow`, 2),
    full: files(`${name}-full`, 2),
    dark: sound(`${name}-dark`),
    fill: FILLS,
    break: sound(`${name}-break`),
    win: sound(`${name}-win`),
  },
  hooks: files(`${name}-hook`, 3),
});

// From here on a leg is near its end, and HomeDarts knows best what is due: all of the band, the dark end, or the heart.
const NEAR = 2 / 3;
// Whether this leg decides the match: at least two can win it with this one. A match of a single leg is as any other leg.
const decides = ({ sides }, { legsToWin, setsToWin }) =>
  legsToWin * setsToWin > 1 && sides.filter(({ legs, sets }) => legs === legsToWin - 1 && sets === setsToWin - 1).length > 1;

// A party wants more than a leg that grows: everybody plays between two legs, and in the one that decides the match from its start on.
export function level({ game, match }) {
  if (!match || game.over) return undefined;
  const won = match.result ? match.result.decides !== "match" && !match.result.draw : Boolean(match.lastLeg) && game.progress === 0;
  return won || (!match.result && game.progress < NEAR && decides(game, match)) ? "full" : undefined;
}

export const music = { setting: "music", pieces: ["piano", "organ", "strings"].map(piece), level };

// Two tunes in two keys are none: where the band plays, the big sounds are only the hit and the people, and it brings the tune.
const PEOPLE = ["max", "win", "leg", "fire", "sting"];
const CHEERS = { ...Object.fromEntries(PEOPLE.map((name) => [name, `cheer-${name}`])), max2: "cheer-max", max3: "cheer-max", ping: "chime" };

// What this screen has of the band: "on", "off" where somebody wants no music, or "none" where it can't have the band, such as an old
// tablet, or HomeDarts doesn't know it yet: there the hall plays its own layers. Whatever else HomeDarts may say one day is "off".
// The moments of the light version have no way to ask, so they go by what the scene has heard last.
let said = "none";
export function bandOf(ui) {
  if (ui?.play) said = !ui.music ? "none" : ["on", "none"].includes(ui.music.state) ? ui.music.state : "off";
  return said;
}
export const plays = (ui) => bandOf(ui) === "on";
export const soundOf = (name, ui) => (plays(ui) ? (CHEERS[name] ?? name) : name);

// How hard its beat is felt now, from 0 to 1, for the lamps: at once with the beat, and gone before the next one.
export function pulseOf(ui) {
  const beat = ui?.music?.beat;
  if (!beat) return 0;
  const long = 60_000 / beat.bpm;
  const since = 1 - (((beat.next - performance.now()) / long) % 1);
  return Math.exp(-since * 5) * (beat.count === 2 ? 1 : 0.7);
}
