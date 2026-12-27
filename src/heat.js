/*
 * How close the leg is, from 0 (it has just begun) to 1 (the next visit can end it), for every game: the music of the hall
 * grows with it, first the bass, then the drums, then the tune.
 */
export function heatOf({ game, match }) {
  if (match?.stakes) return 1;
  if (game.mode === "x01") {
    const least = Math.min(...game.sides.map((side) => side.remaining));
    if (game.leaves === 0) return 0.9;
    return least <= 60 ? 0.85 : least <= 110 ? 0.72 : least <= 170 ? 0.55 : Math.max(0, 0.45 - (least - 170) / 700);
  }
  if (game.mode === "cricket") return Math.max(...game.sides.map((side) => side.marks.reduce((sum, one) => sum + one, 0) / (side.marks.length * 3)));
  if (game.kind === "killer") {
    if (game.phase === "choose") return 0;
    const lives = game.sides.reduce((sum, side) => sum + side.lives, 0);
    return 1 - (lives - 1) / (game.sides.length * 3);
  }
  if (game.kind === "gotcha") return Math.max(...game.sides.map((side) => 1 - side.left / game.goal));
  if (game.kind === "round_the_world") return Math.max(...game.sides.map((side) => side.done / game.targets));
  if (typeof game.rounds === "number") return Math.min(1, game.round / game.rounds);
  if (typeof game.steps === "number") return (game.done / game.steps) * 0.7;
  return 0.3;
}
// The layers of the music: how loud each is from the first dart on, and from where on it plays in full. No leg is silent: the bass and
// the tune are there at once, quietly, and the tune is what a small speaker can play.
export const LAYERS = [
  ["layer1", 0.7, 0.4],
  ["layer2", 0, 0.58],
  ["layer3", 0.5, 0.78],
];
