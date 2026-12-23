/* The surprises that Big Show has a picture for, and their titles where the card has none yet. */
export const TOYS = [
  "breakfast",
  "three_doubles",
  "two_doubles",
  "three_triples",
  "three_twenties",
  "three_of_a_kind",
  "same_bed",
  "tight_group",
  "straight",
  "overtake",
  "both_bulls",
  "all_red",
  "all_green",
  "sandwich",
  "slide",
  "upstairs",
  "repdigit",
  "ton",
  "counter",
  "landing",
  "best_so_far",
  "cheer_up",
  "three_misses",
  "lonely_one",
  "wrong_door",
  "crash",
  "serial_bust",
  "bogey",
  "closed_shop",
  "premiere",
  "wire",
  "steady",
  "echo",
  "comeback",
  "surprise",
];
// The title in the language of the card.
export function titleOf(trick, times, ui) {
  // The second and the third time have a joke of their own; without one, the card gives the first.
  const known = ui.t(`trick_${trick}${times > 1 ? `_${Math.min(3, times)}` : ""}`);
  return known.startsWith("trick_") ? "★" : known;
}
