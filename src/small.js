import { stakesOf } from "./places.js";

/*
 * What is too small for a moment of its own happens in the hall itself: a ring of light runs through the crown, the floor
 * answers, and where there is something to say, a plate slides in.
 */
export function react(d, event, state, change, ui) {
  const { say } = d;
  const color = d.colorOf(event.player);
  const third = (name, tint, ...more) => d.plate(`${event.id}`, name, tint, more);
  switch (event.type) {
    case "dart": {
      d.sound(event.bed === "MISS" ? "wall" : `dart${1 + (event.id % 3)}`, 0.17);
      const missed = change.before && stakesOf(change.before);
      if (missed && !state.match?.result) d.fell(event, state, missed);
      break;
    }
    case "number_closed":
      d.wave(color, 1.3);
      d.sound("ping", 0.25);
      third(ui.target(event.target), color, say.closed);
      break;
    case "number_shown":
    case "number_claimed":
      d.wave(color, 1);
      d.sound("ping", 0.25);
      third(event.player.name, color, event.number ? String(event.number) : ui.target(event.target));
      break;
    case "target_done":
      if (event.hits > 0) {
        d.wave(color, 1.2);
        d.sound("ping", 0.25);
      }
      break;
    case "killer_made":
      d.wave("#ff3b52", 1.8);
      d.sound("sting", 0.2);
      third(event.player.name, color, say.killer);
      break;
    case "life_lost":
      d.wave("#ff3b52", 1.5);
      d.sound("bust1", 0.2);
      third(event.player.name, color, say.life, "♥".repeat(event.lives));
      break;
    case "checkout_attempt":
      d.wave(event.success ? color : "#ff3b52", 1.4);
      d.sound(event.success ? "sting" : "bust2", 0.2);
      break;
    case "bull_off_won":
      d.wave(color, 1.8);
      d.sound("sting", 0.2);
      third(event.player.name, color, say.throws);
      break;
    case "personal_best":
      d.wave("#ffb52e", 1.6);
      d.sound("ping", 0.4);
      third(ui.number(event.value, Number.isInteger(event.value) ? 0 : 1), color, say.record, event.player.name);
      break;
    default:
  }
}
