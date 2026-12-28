/* Takes the pictures of the light version: npm run plates [-- toy …] */
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { build } from "esbuild";
import { studio } from "./studio.mjs";

const ROOT = resolve(import.meta.dirname, "..");
await build({
  entryPoints: [join(ROOT, "tools/lab/plates.js")],
  outfile: join(ROOT, "try/plates.js"),
  bundle: true,
  format: "esm",
  target: "chrome120",
  logLevel: "warning",
});
const { page, close } = await studio("/try/plates.js", { width: 800, height: 600 });
const wanted = process.argv.slice(2);
const toys = (await page.evaluate(() => window.toys)).map((name) => [`toy-${name}`, 0.62, "toy", name]);
let sum = 0;
for (const [file, quality, name, ...more] of [
  ["hall", 0.8, "hall"],
  ["board", 0.84, "board"],
  ["dart-body", 0.88, "dart", "body"],
  ["dart-flight", 0.88, "dart", "flight"],
  ...toys,
]) {
  if (wanted.length && !wanted.includes(file)) continue;
  const data = await page.evaluate(([one, q, args]) => window.give(one, q, ...args), [name, quality, more]);
  const bytes = Buffer.from(data.split(",")[1], "base64");
  writeFileSync(join(ROOT, "dist", `${file}.webp`), bytes);
  sum += bytes.length;
}
await close();
console.log("pictures of the light version:", Math.round(sum / 1000), "KB");
