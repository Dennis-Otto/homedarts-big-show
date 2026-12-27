/* What is cut off on which screen, as a table: npm run edges, or node tools/edges.mjs <folder of another version> [a part of a title] */
import { resolve } from "node:path";
import { cases, hallOf, play, SHAPES } from "./lab/edges.mjs";

const [root = resolve(import.meta.dirname, ".."), only = ""] = process.argv.slice(2);
const hall = await hallOf(resolve(root));
const list = cases(hall).filter(([title]) => title.startsWith(only));
let count = 0;
for (const one of list) {
  const line = [];
  for (const [name, shape] of Object.entries(SHAPES)) {
    const { found } = play(hall, one, shape);
    count += found.length;
    if (found.length) line.push([name, found]);
  }
  if (!line.length) continue;
  console.log(`\n${one[0]}`);
  for (const [name, found] of line) {
    const cut = found.filter(({ never }) => never === undefined).sort((a, b) => b.out - a.out);
    const never = found.filter((each) => each.never !== undefined);
    const say = ({ thing, from, to, out, way }) => `${thing} ${from.toFixed(1)}-${to.toFixed(1)} s ${Math.round(out * 50)}% ${way}`;
    console.log(
      `  ${name.padEnd(7)}${cut
        .slice(0, process.env.ALL ? 99 : 4)
        .map(say)
        .join(
          "; ",
        )}${cut.length > 4 && !process.env.ALL ? `; +${cut.length - 4}` : ""}${never.length ? ` | never whole: ${never.map(({ thing, never: time }) => `${thing} (${time.toFixed(1)} s)`).join(", ")}` : ""}`,
    );
  }
}
console.log(`\n${count} in ${list.length} moments on ${Object.keys(SHAPES).length} screens`);
