/*
 * A sheet of pictures of a moment, to judge it: npm run look -- max 0.2,1,1.4,3 '{"version":1}'
 * or of a surprise:                              npm run look -- breakfast 0.2,0.8,1.6 '{"times":3}'
 * SIZE=390x844 for a phone. The sheet is try/look.html, its pictures lie beside it.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { build } from "esbuild";
import { studio } from "./studio.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "try");
mkdirSync(OUT, { recursive: true });
const [name = "max", times = "0.2,0.6,1,1.4,2,3", about = "{}"] = process.argv.slice(2);
const [width, height] = (process.env.SIZE ?? "1280x720").split("x").map(Number);
await build({
  entryPoints: [join(ROOT, "tools/lab/hall.js")],
  outfile: join(OUT, "hall.js"),
  bundle: true,
  format: "esm",
  target: "chrome120",
  logLevel: "warning",
});
const { page, close } = await studio("/try/hall.js", { width, height });
await page.evaluate(([one, more]) => window.play(one, JSON.parse(more)), [name, about]);
const pictures = [];
for (const time of times.split(",").map(Number)) {
  await page.evaluate((t) => window.until(t), time);
  const file = `look-${name}-${time}.jpg`;
  await page.screenshot({ path: join(OUT, file), type: "jpeg", quality: 90 });
  pictures.push(`<figure><img src="${file}"><figcaption>${time} s</figcaption></figure>`);
}
await close();
writeFileSync(
  join(OUT, "look.html"),
  `<!doctype html><style>body{background:#111;color:#ccc;font:14px system-ui;display:flex;flex-wrap:wrap;gap:12px}figure{margin:0}img{width:560px;display:block}</style>${pictures.join("")}`,
);
console.log(join(OUT, "look.html"));
