// node tools/type.mjs [folder]: the typeface as two fonts, into dist/ or the folder, heavy and medium, out of src/type/glyphs.js.
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { COMPOSED, EXTRA, LETTERS, ROBOT, SIGNS } from "../src/type/glyphs.js";
import { studio } from "./studio.mjs";
import { ttf } from "./ttf.mjs";

const OUT = resolve(process.argv[2] ?? join(import.meta.dirname, "../dist"));
const { page, close } = await studio("/tools/type-page.mjs");
const all = [...LETTERS, ...COMPOSED, ...EXTRA, ...SIGNS, ROBOT];
for (const [width, weight] of [
  [152, 900],
  [98, 600],
]) {
  const glyphs = [];
  for (const sign of all) {
    const made = await page.evaluate(([one, w]) => window.makeGlyph(one, w), [sign, width]);
    if (made) glyphs.push(made);
    else console.error("no glyph for", sign);
  }
  const bytes = ttf({ name: "Big Show", weight, glyphs });
  writeFileSync(join(OUT, `big-show-${weight}.ttf`), bytes);
  console.log(`big-show-${weight}.ttf`, bytes.length, "bytes,", glyphs.length, "signs");
}
await close();
