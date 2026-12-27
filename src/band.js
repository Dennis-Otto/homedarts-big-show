/*
 * The band: house music that tools/music makes out of formulas. From the version on that knows `music`, HomeDarts plays it in time
 * with the game, makes room for the caller and has a switch for it. Before, the hall plays its own layers, see heat.js.
 */
const files = (name, count) => Array.from({ length: count }, (_, n) => `${name}${n + 1}.m4a`);
const piece = (name) => ({
  bpm: 122,
  parts: {
    calm: files(`${name}-calm`, 2),
    grow: files(`${name}-grow`, 2),
    full: files(`${name}-full`, 2),
    dark: `${name}-dark.m4a`,
    fill: files("fill", 2),
    break: `${name}-break.m4a`,
    win: `${name}-win.m4a`,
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
const PEOPLE = ["max", "max2", "max3", "win", "leg", "fire", "sting"];
const CHEERS = { ...Object.fromEntries(PEOPLE.map((name) => [name, `cheer-${name}`])), ping: "chime" };
// The band rests under a heart and behind a winner: so long after its last beat it is still there, in milliseconds.
const STAYS = 180_000;
let heard = -Infinity;

// Whether the band plays on this screen. Users switch it off, and HomeDarts doesn't say so: the last beat does.
export function plays(ui) {
  const now = performance.now();
  if (ui?.music?.beat) heard = now;
  return now - heard < STAYS;
}
export const soundOf = (name, ui) => (plays(ui) ? (CHEERS[name] ?? name) : name);

// How hard its beat is felt now, from 0 to 1, for the lamps: at once with the beat, and gone before the next one.
export function pulseOf(ui) {
  const beat = ui?.music?.beat;
  if (!beat) return 0;
  const long = 60_000 / beat.bpm;
  const since = 1 - (((beat.next - performance.now()) / long) % 1);
  return Math.exp(-since * 5) * (beat.count === 2 ? 1 : 0.7);
}
