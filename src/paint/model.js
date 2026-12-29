/*
 * What the screen of the hall says, for every game: one hero (who throws), one table (everybody), and
 * whatever a game has besides. Nothing here knows how it looks. A game that this file has never heard
 * of comes out right as well, by its sides, their score and the note.
 */
import { pausedOf, stakesOf } from "../places.js";
import { words } from "../words.js";

const colorOf = (side, colors) => colors[((side.players?.[0] ?? side).seat - 1) % colors.length] ?? colors[0];
const known = (value) => value !== null && value !== undefined;

// Gotcha: how far ahead of whoever throws somebody is, and what to throw to send them back to 0. HomeDarts before 2.36 doesn't say
// it, which leaves it undefined.
const chaseOf = ({ chase }, ui) => {
  if (!chase) return chase;
  const points = ui.number(chase.points);
  return { beds: chase.route.map((bed) => ui.bed(bed)), points, words: ui.t("gotcha_ahead", { points }) };
};

export function modelOf(state, ui, theme) {
  const { game, match, visit } = state;
  const say = { ...words(ui.language), format: (value) => ui.number(value, 1) };
  const sides = game.sides.map((side) => ({
    key: side.key,
    name: side.name,
    color: colorOf(side, theme.seats),
    up: side.up,
    won: side.won,
    out: side.out,
    score: known(side.score) ? ui.number(side.score) : null,
    value: side.score,
    legs: side.legs,
    sets: side.sets,
    marks: side.marks,
    lives: side.lives,
    number: side.number,
    killer: side.killer,
    card: side.scorecard,
    left: side.left,
    chase: chaseOf(side, ui),
    done: side.done,
    average: side.players?.[0]?.average ?? null,
    mpr: side.players?.[0]?.mpr ?? null,
  }));
  const up = sides.find((side) => side.up) ?? sides.find((side) => side.won) ?? sides[0];
  const model = {
    kind: game.kind,
    mode: game.mode,
    name: game.name,
    sides,
    up,
    alone: sides.length === 1,
    most: game.maxPlayers,
    legs: match !== null && match.legsToWin > 1,
    sets: match !== null && match.setsToWin > 1,
    over: game.over,
    note: game.note,
    short: game.shortNote,
    noteKind: game.noteKind ?? "info",
    stakes: stakesOf(state),
    result: match?.result ?? null,
    bust: visit.bust,
    chips: [],
    advice: null,
    number: up?.score ?? null,
    label: "",
    stats: [],
    steps: null,
    target: null,
    next: game.next?.name ?? null,
    say,
  };
  const stat = (label, value) => known(value) && value !== "–" && model.stats.push([label, String(value)]);
  if (known(visit.scored) && visit.scored > 0) model.gain = `+${ui.number(visit.scored)}`;
  const average = up?.average;
  if (known(average)) stat("Ø", ui.number(average, 1));
  if (known(up?.mpr)) stat("MPR", ui.number(up.mpr, 2));

  if (game.route?.length && !visit.bust) model.chips = game.route.map((bed) => ui.bed(bed));
  if (known(game.target)) model.target = ui.target(game.target);
  if (game.mode === "x01") {
    model.rows = null;
    if (game.rounds) model.steps = { at: Math.min(game.round, game.rounds), of: game.rounds, label: say.round };
    else if (model.alone) stat(say.round, game.round);
    if (model.alone && match) stat(ui.t("score_legs"), up.legs);
  } else if (game.mode === "cricket") {
    const short = { any_bull: "B", any_double: "D", any_treble: "T", three_in_a_bed: "3×" };
    model.rows = game.rows.map((row) => ({ name: row.name, short: short[row.target] ?? row.name, dead: row.dead, open: row.target === null }));
    model.aimRow = game.aimRow;
    model.lowest = game.lowestWins;
  } else if (game.mode === "bull_off") {
    // Everybody has one dart. What HomeDarts says about it stands with whoever is up: before it, and once there is another one after it.
    model.one = game.dart === undefined ? "" : game.note;
    model.extra = game.dart && game.noteKind === "info" ? game.note : "";
    model.throws = game.throws.map((one) => ({
      name: one.player.name,
      color: theme.seats[(one.player.seat - 1) % theme.seats.length],
      bed: one.bed,
      text: known(one.distance) ? `${ui.number(one.distance, 1)} mm` : one.bed ? ui.bed(one.bed) : "",
      distance: one.distance,
      leads: one.leads,
      up: one.player.up,
    }));
  } else if (game.mode === "party") {
    if (known(game.rounds))
      model.steps = {
        at: Math.min(game.round, game.rounds),
        of: game.rounds,
        label: say[game.kind === "golf" ? "hole" : game.kind === "baseball" ? "inning" : "round"],
        more: game.playoff ? ui.t("playoff") : "",
      };
    if (game.kind === "golf" || game.kind === "baseball") {
      model.card = { of: game.rounds, at: game.round, now: visit.scored, lowest: game.lowestWins };
    }
    if (game.kind === "gotcha") {
      stat(say.goal, game.goal);
      if (known(up?.left)) stat(say.togo, up.left);
    }
    if (game.kind === "round_the_world") model.steps = { at: up?.done ?? 0, of: game.targets, label: say.targets };
    if (game.kind === "killer") {
      // The double of each player shines in the color of its owner, as the tag beside the lives.
      model.owners = Object.fromEntries(sides.filter((side) => side.number && !side.out).map((side) => [`D${side.number}`, side.color]));
      // "Killer – hit the others' doubles" has the task behind the dash.
      if (up?.killer) model.short = model.note.split(" – ").pop();
    }
  } else if (game.mode === "training") {
    if (game.plan) model.plan = game.plan;
    if (known(game.steps)) model.steps = { at: Math.min(game.done + (game.over ? 0 : 1), game.steps), of: game.steps, label: "" };
    if (known(game.goal)) {
      model.number = ui.number(game.remaining);
      model.label = `${say.finish} ${game.goal}`;
      stat(say.visit, `${game.attempt.visit}/${game.attempt.visits}`);
    } else if (known(game.points)) model.number = ui.number(game.points);
    if (known(game.hitRate)) stat(ui.t("drill_hits"), ui.percent(game.hitRate));
    if (known(game.rate)) stat(say.rate, ui.percent(game.rate));
    if (known(game.average)) stat("Ø", ui.number(game.average, 1));
    if (known(game.thrown)) stat(say.darts, game.thrown);
    if (known(game.best)) stat(say.best, ui.number(game.best));
    if (game.success) model.good = true;
  } else {
    model.target = known(game.target) ? model.target : null;
  }
  // Three places for the three darts of the visit, and nothing else: advice there would look like a dart that somebody threw.
  const thrown = state.darts.map((dart) => ui.bed(dart.bed));
  model.slots = game.over && !thrown.length ? [] : [0, 1, 2].map((n) => thrown[n] ?? "");
  if (visit.done && !visit.bust && !model.result && game.next && !model.alone) model.note = model.short = `${say.next} ▶ ${game.next.name}`;
  const beds = visit.done || game.over ? [] : model.chips.length ? model.chips.slice(0, 3 - thrown.length) : model.target ? [model.target] : [];
  if (beds.length) {
    model.advice = { beds, leaves: model.chips.length && game.leaves ? `${say.leaves} ${ui.number(game.leaves)}` : "" };
    // It stands beside the score, so a note that says the same would only repeat it. In Killer, the note says why.
    if (model.kind === "killer") Object.assign(model, { note: say.become.replace("{bed}", beds[0]), short: say.own.replace("{bed}", beds[0]) });
    else if (model.noteKind === "aim") model.note = model.short = "";
  }
  // What needs a larger screen in a small room, see placesOf().
  model.shape = model.card ? "card" : model.rows?.length > 8 ? "table" : null;
  if (pausedOf(state) && !model.result && !game.over) {
    const [first, ...rest] = say.paused.split(" ");
    Object.assign(model, {
      paused: true,
      aimRow: -1,
      note: say.paused,
      short: say.paused,
      noteKind: "paused",
      advice: { beds: [first], leaves: rest.join(" ") },
    });
  }
  return model;
}
