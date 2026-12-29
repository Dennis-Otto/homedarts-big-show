/*
 * The big surprises in the hall. HomeDarts gives those that beginners see most the whole screen, and says so with `event.scene`:
 * where Big Show has one of its own, that one plays in the hall, and else the drawing of the card.
 */

// What the hall has, by the name of its file in moments/scenes/.
export const BUILT = [
  "crack",
  "phoenix",
  "flood",
  "hundred",
  "news",
  "tumbleweed",
  "overtake",
  "doors",
  "ambulance",
  "terminal",
  "tightrope",
  "search",
  "breakfast",
  "slide",
  "shop",
  "lift",
  "bonus",
  "snores",
  "video",
  "chair",
  "notice",
  "duel",
  "award",
];

export const ROUNDS = 3;
// The surprise that comes while somebody takes aim: it grows over the hall and leaves the board and the scores as they are.
export const WEBS = "cobwebs";
// The scenes of a surprise take turns, and each comes three times in an evening: the second and the third time, it has grown.
// `every` is how many of the surprise there are for one scene. HomeDarts counts them the same way, so its rounds are ours.
export const TURNS = {
  three_misses: { scenes: ["crack", "search"], every: 4 },
  lonely_one: { scenes: ["tumbleweed"], every: 3 },
  best_so_far: { scenes: ["hundred"], every: 2 },
  premiere: { scenes: ["news"], every: 2 },
  wrong_door: { scenes: ["doors"], every: 3 },
  cheer_up: { scenes: ["ambulance"], every: 4 },
  slide: { scenes: ["slide"], every: 3 },
  nine_lives: { scenes: ["tightrope"], every: 2 },
  breakfast: { scenes: ["breakfast"] },
  overtake: { scenes: ["overtake"] },
  first_dart_bust: { scenes: ["terminal"] },
  serial_bust: { scenes: ["flood"] },
  phoenix: { scenes: ["phoenix"] },
  crash: { scenes: ["lift"] },
  bonus_card: { scenes: ["bonus"] },
  snoring_board: { scenes: ["snores"], every: 2 },
  double_trouble: { scenes: ["shop"] },
  closed_shop: { scenes: ["shop"] },
  wire: { scenes: ["video"] },
  deck_chair: { scenes: ["chair"] },
  fallen_dart: { scenes: ["notice"] },
  duel: { scenes: ["duel"] },
  last_place: { scenes: ["award"] },
};

// The scene of the hall for a surprise that comes this often in an evening, and its round; null where the hall has none.
export function sceneOf(trick, times = 1, built = BUILT) {
  const { scenes = [], every = 1 } = TURNS[trick] ?? {};
  const here = scenes.filter((name) => built.includes(name));
  if (!here.length) return null;
  const place = Math.floor((times - 1) / every) % (here.length * ROUNDS);
  return { scene: here[place % here.length], round: 1 + Math.floor(place / here.length) };
}
