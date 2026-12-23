/*
 * What shows when. Small things stay small, so that the great ones are great: most of what happens is a ring of light in
 * the hall (small.js), and only what makes people stand up takes the whole picture.
 */
import { words } from "./words.js";
import { titleOf, TOYS } from "./tricks.js";

// What the 180s of a match were so far, for each player: the second and the third one get more of everything.
const counted = new Map();
function count(game, player, event) {
  const key = `${game} ${player.key}`;
  if (!counted.has(key)) counted.set(key, new Set());
  if (counted.size > 40) counted.delete(counted.keys().next().value);
  return counted.get(key).add(event.id).size;
}

// Which surprises this evening had: at the end, their figures come back onto the stage. An evening is over after six quiet hours. A
// HomeDarts that remembers it by itself knows better.
const evening = { tricks: new Set(), last: 0 };
const QUIET = 6 * 3600_000;
function remember(trick) {
  if (Date.now() - evening.last > QUIET) evening.tricks.clear();
  evening.last = Date.now();
  evening.tricks.delete(trick);
  evening.tricks.add(trick);
}
const guestsOf = (state) => state.evening?.tricks?.map((one) => one.trick) ?? [...evening.tricks].reverse();

// The result in one line: 3 : 1 and the average of the winner. With the winning dart the last leg isn't booked yet.
function result({ match, game }, winners, ui) {
  const won = game.sides.find((side) => side.players.some((one) => winners.some((winner) => winner.key === one.key))) ?? game.sides[0];
  const average = won?.players[0]?.average;
  const parts = [];
  if (match && match.legsToWin * match.setsToWin > 1 && game.sides.length === 2) {
    const [what, most] = match.setsToWin > 1 ? ["sets", match.setsToWin] : ["legs", match.legsToWin];
    parts.push(
      game.sides
        .map((side) => (side === won ? most : side[what]))
        .sort((a, b) => b - a)
        .join(" : "),
    );
  }
  if (average !== null && average !== undefined) parts.push(`Ø ${ui.number(average, 1)}`);
  return parts.join(" · ");
}

// A second screen has no scene, so nobody sees there what small.js does in the hall: the small things take its picture for a breath.
function aside(event, about, say, ui) {
  const { name, color } = about;
  const show = (text, more, { metal = "own", sound = "sting" } = {}) => ({
    full: "word",
    over: "screen",
    ms: 2600,
    tell: { ...about, text, metal, sound, name: text === name ? "" : name, more },
    light: { look: "plain", title: text, top: text === name ? "" : name, by: more[0], color: metal === "red" ? "#ff4133" : color, sound, ms: 2200 },
  });
  switch (event.type) {
    case "number_closed":
      return show(ui.target(event.target), [say.closed]);
    case "killer_made":
      return show(name, [say.killer], { metal: "red" });
    case "life_lost":
      return show("♥".repeat(event.lives) || name, [say.life], { metal: "red", sound: "bust1" });
    case "bull_off_won":
      return show(name, [say.throws]);
    case "personal_best":
      return show(ui.number(event.value, Number.isInteger(event.value) ? 0 : 1), [say.record]);
    default:
      return undefined;
  }
}

export function plan(event, state, ui, theme) {
  const say = words(ui.language);
  const colorOf = (player) => theme.seats[(player.seat - 1) % theme.seats.length];
  const { game, darts } = state;
  const { player } = event;
  const color = colorOf(player);
  const name = player.name;
  const about = { darts: darts.filter((dart) => dart.bed !== null), name, color, id: event.id };
  switch (event.type) {
    case "match_won": {
      const names = event.winners.map((one) => one.name);
      const line = result(state, event.winners, ui);
      return {
        full: "winner",
        over: "screen",
        ms: 18000,
        tell: { ...about, names, line, color: colorOf(event.winners[0] ?? player), guests: guestsOf(state) },
        light: { look: "winner", title: names.join(" & "), top: say.winner, by: line, ms: 7000, sound: "win" },
      };
    }
    case "match_drawn":
      return {
        full: "word",
        over: "screen",
        ms: 5000,
        tell: { ...about, text: say.draw, metal: "silver", sound: "leg" },
        light: { look: "winner", title: say.draw, by: game.sides.map((side) => side.name).join(" · "), sound: "leg" },
      };
    case "leg_won": {
      if (event.decides === "match") return undefined;
      const by = [event.checkout ? `${say.checkout} ${event.checkout}` : "", say.darts_in.replace("{count}", event.darts)];
      const winners = event.winners.map((one) => one.name).join(" & ");
      const tint = colorOf(event.winners[0] ?? player);
      if (event.checkout >= 100)
        return {
          full: "finish",
          over: "screen",
          ms: 8000,
          tell: { ...about, name: winners, color: tint, text: String(event.checkout), more: [say.checkout, by[1]] },
          light: { look: "gold", title: String(event.checkout), top: say.checkout, by: winners, sound: "leg", ms: 4500 },
        };
      return {
        full: "leg",
        over: event.decides === "set" ? "screen" : "card",
        ms: 5200,
        tell: { ...about, name: winners, color: tint, text: event.decides === "set" ? ui.t("score_sets") : "Leg", big: event.decides === "set", more: by },
        light: { look: "gold", title: winners, top: ui.t("game_shot"), by: by[0] || by[1], color: tint, sound: "leg", ms: 3500 },
      };
    }
    case "leg_tied":
      return {
        full: "word",
        over: "card",
        ms: 3600,
        tell: { ...about, text: say.tie, metal: "silver", sound: "sting" },
        light: { look: "plain", title: say.tie, sound: "sting" },
      };
    case "drill_finished": {
      const text = event.score === null ? game.name : String(event.score);
      return {
        full: event.completed ? "finish" : "word",
        over: "card",
        ms: 6000,
        tell: { ...about, text, metal: event.completed ? "gold" : "red", more: [game.name, say.darts_in.replace("{count}", event.darts)] },
        light: { look: "gold", title: text, top: game.name, by: name, sound: "leg", ms: 4000 },
      };
    }
    case "personal_best": {
      // With a 180, the 180 is the greater story.
      if (state.visit.events.some((one) => one.type === "visit" && one.points === 180)) return undefined;
      // A best that everybody beats every week is a line in the hall, see small.js.
      if (event.value < ({ highest_checkout: 80, highest_visit: 140 }[event.record] ?? 0)) return ui.alone ? aside(event, about, say, ui) : undefined;
      const text = Number.isInteger(event.value) ? String(event.value) : ui.number(event.value, 1);
      return {
        full: "finish",
        over: "card",
        ms: 6000,
        tell: {
          ...about,
          text,
          record: true,
          more: [say.record, event.previous === null ? "" : `${say.before} ${ui.number(event.previous, Number.isInteger(event.previous) ? 0 : 1)}`],
        },
        light: { look: "gold", title: text, top: say.record, by: name, sound: "leg", ms: 4000 },
      };
    }
    case "player_out":
      return {
        full: "out",
        over: "card",
        ms: 4600,
        tell: { ...about, by: event.by.name, killer: colorOf(event.by), out: ui.t("out") },
        light: { look: "fallen", title: name, top: event.by.key === player.key ? "" : event.by.name, by: ui.t("out"), color, sound: "bust1", ms: 3000 },
      };
    case "sent_back":
      return {
        full: "half",
        over: "card",
        ms: 3600,
        tell: { ...about, from: String(event.from), to: "0", more: [say.back] },
        light: { look: "fallen", title: String(event.from), top: name, by: say.back, sound: "bust2" },
      };
    case "score_halved":
      if (event.from < 2) return undefined;
      return {
        full: "half",
        over: "card",
        ms: 3600,
        tell: { ...about, from: String(event.from), to: String(event.to), more: [say.halved] },
        light: { look: "fallen", title: `${event.from} ▶ ${event.to}`, top: name, by: say.halved, sound: "bust2" },
      };
    // The clip of the board camera, in a frame as television has one.
    case "highlight": {
      const label = event.label ?? (event.checkout ? `${say.checkout} ${event.checkout}` : event.points ? String(event.points) : "");
      return { full: null, replay: { film: event.film, name, color, label, word: say.replay } };
    }
    case "trick": {
      const times = event.timesAll ?? event.times ?? 1;
      const title = titleOf(event.trick, times, ui);
      const golden = event.golden === true;
      const value = event.value ?? null;
      remember(event.trick);
      const tell = {
        ...about,
        trick: event.trick,
        title,
        value,
        golden,
        dice: event.dice ?? (event.id % 97) / 97,
        times,
        mood: event.mood,
        own: { hair: color },
        by: `${name} · ${ui.number(state.visit.points)}`,
      };
      return {
        full: TOYS.includes(event.trick) ? "trick" : null,
        over: "card",
        ms: 3800,
        tell,
        light: TOYS.includes(event.trick) ? { look: "toy", title, by: tell.by, color, picture: event.trick, golden, sound: "pop", ms: 2800 } : undefined,
      };
    }
    case "bust": {
      // A second screen has no scene that the word could lie over: before HomeDarts 2.14.1, it stayed black there.
      const over = ui.alone ? "card" : "scene";
      return {
        full: "bust",
        over,
        ms: 2400,
        tell: { ...about, text: ui.t("bust_short") },
        light: { look: "bust", title: ui.t("bust_short"), by: name, over, sound: "bust1", ms: 1900 },
      };
    }
    case "visit": {
      if (event.bust) return undefined;
      if (event.points === 180) {
        const times = count(game.id, player, event);
        return {
          full: "max",
          over: "screen",
          ms: 9000,
          tell: { ...about, count: times, version: event.id },
          light: { look: "max", title: "180", by: times > 1 ? `${name} · ${times} × 180` : name, sound: "max", ms: 4500 },
        };
      }
      if (event.points < 100 || !state.match) return null;
      return {
        full: "ton",
        over: "card",
        ms: 3600,
        tell: { ...about, text: String(event.points), hot: event.points >= 140 },
        light: { look: event.points >= 140 ? "gold" : "plain", title: String(event.points), by: name, color, sound: "fire" },
      };
    }
    // A dart alone is a ring of light in the hall.
    case "dart":
      return null;
    default:
      return ui.alone ? aside(event, about, say, ui) : undefined;
  }
}
