/*
 * What is left of a name where a table has no room for it. Its beginning, as long as nobody else begins the same; else its first
 * letters and what is its own: TEST 1 and TEST 2 are T. 1 and T. 2, and CHRISTOPHER JAMES is CHR. JAMES. No number loses a digit.
 */
import { ROBOT } from "./type/glyphs.js";

// HomeDarts writes "Nora (Bot)". Where that has no room, the head of a robot takes the place of the word: it stays with
// every beginning of the name, as nobody shall take the bot for a person.
export const signed = (text) => String(text).replace(/ \(bot\)/gi, ROBOT);

const digit = (sign) => /\d/.test(sign);
const sign = /[.]?\ue000?$/u;

// In a pair, the head stays behind the name of the bot: DENNIS & NORA is DE. & NO. with the head. Behind DENNIS. it would make a
// robot of the partner: where it has no room, or another pair begins the same, it goes.
export function paired(text, fits, others = []) {
  if (!text.includes(ROBOT) || !text.includes(" & ")) return text;
  for (let most = text.length; most > 0; most -= 1) {
    const head = new RegExp(`^(.{0,${most - 1}}(?:\\p{L}|\\d(?!\\d))).*?(?=${ROBOT}?$)`, "u");
    const two = text.split(" & ").map((name) => name.replace(head, (all, own) => (all === own ? own : `${own}.`)));
    const begins = two.map((name) => name.replace(sign, "").toLowerCase());
    const same = others.some((one) => one !== text && one.split(" & ").every((name, at) => at < two.length && name.toLowerCase().startsWith(begins[at])));
    if (!same && fits(two.join(" & "))) return two.join(" & ");
  }
  return text.replace(ROBOT, "");
}

// What they were for the last tables: the screen is painted with every dart.
const kept = new Map();

// `wide` says how wide a letter is, and `room` what there is for a name. One that can't be told from the others is `null`.
export function shortNames(names, wide, room) {
  const key = JSON.stringify([names, room.toFixed(2), wide("W").toFixed(3)]);
  if (!kept.has(key)) {
    if (kept.size > 200) kept.clear();
    kept.set(
      key,
      shorten(names, (text) => [...text].reduce((sum, sign) => sum + wide(sign), 0) <= room),
    );
  }
  return kept.get(key);
}

function shorten(all, room) {
  const names = all.map((name) => (room(name) ? name : paired(name, room, all)));
  const best = (name, longest = Infinity, fits = room) => {
    if (fits(name)) return { text: name };
    if (name.endsWith(ROBOT)) {
      const own = best(name.slice(0, -ROBOT.length), longest, (text) => fits(text + ROBOT));
      return own && { ...own, text: own.text + ROBOT };
    }
    const signs = [...name];
    const others = names.filter((one) => one !== name && one !== name + ROBOT).map((one) => one.toLowerCase());
    const whole = (at) => !(digit(signs[at - 1]) && digit(signs[at] ?? ""));
    const cut = (from, to) => signs.slice(from, to).join("");
    let found = null;
    for (let head = Math.min(longest, signs.length - 1); head > 0; head -= 1) {
      if (!/[\p{L}\p{N}]/u.test(signs[head - 1]) || !whole(head) || !fits(`${cut(0, head)}.`)) continue;
      const same = others.filter((one) => one.startsWith(cut(0, head).toLowerCase()));
      if (!same.length) return { text: `${cut(0, head)}.` };
      for (let from = head; from < signs.length; from += 1) {
        if (signs[from] === " " || !whole(from)) continue;
        const word = signs[from - 1] === " ";
        for (let to = signs.length; to > from; to -= 1) {
          const [last, part] = [to === signs.length, cut(from, to)];
          // The end of a word says something, its middle doesn't, and one letter alone only as a number.
          if (!whole(to) || (!word && !(last && (to - from > 1 || digit(part))))) continue;
          // Many letters are good to read, and so is a part that begins with a word or goes on to the end.
          const worth = head + to - from + (word ? 3 : 0) + (last ? 2 : 0);
          const text = `${cut(0, head)}.${word ? " " : ""}${part}${last ? "" : "."}`;
          if (worth <= (found?.worth ?? 0) || !fits(text)) continue;
          const own = part.toLowerCase();
          if (same.some((one) => (last ? one.endsWith(own) : one.includes(own, head)))) continue;
          found = { text, head, worth };
        }
      }
    }
    return found;
  };
  // They look alike: CH. JAMES beside CHRIS. JONES would be odd.
  const tries = names.map((name) => best(name));
  const least = Math.min(...tries.map((one) => one?.head ?? Infinity));
  return tries.map((one, n) => (one?.head > least ? best(names[n], least) : one)?.text ?? null);
}
