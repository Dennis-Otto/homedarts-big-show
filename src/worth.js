/*
 * What a visit is worth in the game that is played, whatever its beds are: a treble 18, a single 18 and the bull are 122 points on
 * the board, but six marks in Cricket. HomeDarts says it since its version after 2.20; for the ones before, it is counted here.
 */
import { words } from "./words.js";

// `visit` is that of the state, or its event. `words` say it, or are empty where there is nothing to say; `great` goes from 0 to 3 for
// a 180 or nine marks, over 100 and 140 points, or five and seven marks. Points that the game doesn't count are never great.
export function worthOf(visit, { game }, ui) {
  if (visit.worth)
    return { unit: visit.worth.unit, words: visit.worth.value === 0 && visit.worth.unit === "points" ? "" : visit.worth.words, great: visit.great };
  const { points, scored = null, marks = null } = visit;
  const greatOf = (value, ...from) => from.filter((least) => value >= least).length;
  if (game.mode === "cricket" && marks !== null) return { unit: "marks", words: say(ui, "mark", marks), great: greatOf(marks, 5, 7, 9) };
  const unit = { golf: "stroke", baseball: "run" }[game.kind];
  if (unit) return { unit: `${unit}s`, words: scored === null ? "" : say(ui, unit, scored), great: 0 };
  // A training counts in its own way, which isn't told here, and in Killer the points of the beds are nothing.
  const value = game.mode === "training" ? points : scored;
  return { unit: "points", words: value ? ui.number(value) : "", great: greatOf(value ?? 0, 100, 140, 180) };
}

function say(ui, unit, count) {
  const [none, one, many] = words(ui.language)[unit];
  return count === 0 ? none : `${count} ${count === 1 ? one : many}`;
}

// The best of the board that a visit or a leg has just set, or null: of several, the checkout first and the visit last. HomeDarts tells
// it with the dart since 2.19; before that, it says it by itself with the next visit. A highest visit of Cricket is about the points of
// its beds, which count nothing there.
export function bestOf(event, { game, visit }) {
  const order = ({ record }) => ["highest_checkout", record, "highest_visit"].indexOf(record);
  const found = (visit.events ?? []).filter(
    (one) => one.type === "personal_best" && one.visit === event.visit && (game.mode !== "cricket" || one.record !== "highest_visit"),
  );
  return found.sort((one, two) => order(one) - order(two))[0] ?? null;
}
