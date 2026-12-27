/*
 * Pictures of every moment and every surprise on one screen: npm run sheet -- after
 * SIZE=1080x1920 is the screen, ONLY=max,breakfast some of them, HALL=/try/hall-before.js another build of the hall. The pictures go
 * to try/<name>/, and with BESIDE=before the page try/<name>.html shows them beside those of another run.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { build } from "esbuild";
import { studio } from "./studio.mjs";
import { casesOf } from "./lab/cases.js";
import { TOYS } from "../src/tricks.js";

const ROOT = resolve(import.meta.dirname, "..");
const [name = "after"] = process.argv.slice(2);
const { SIZE = "1080x1920", ONLY = "", HALL = "/try/hall.js", BESIDE = "", SHRINK = "0.33" } = process.env;
const [width, height] = SIZE.split("x").map(Number);
const out = join(ROOT, "try", name);
mkdirSync(out, { recursive: true });
if (HALL === "/try/hall.js")
  await build({
    entryPoints: [join(ROOT, "tools/lab/hall.js")],
    outfile: join(ROOT, "try/hall.js"),
    bundle: true,
    format: "esm",
    target: "chrome120",
    logLevel: "warning",
  });
const wanted = ONLY.split(",").filter(Boolean);
const list = casesOf(TOYS).filter(([title, kind, { trick }]) => !wanted.length || wanted.some((one) => title.startsWith(one) || kind === one || trick === one));
const { page, close } = await studio(HALL, { width, height, scale: Number(SHRINK) });
const rows = [];
for (const [title, kind, about, times] of list) {
  await page.evaluate(([one, more]) => window.play(one, more), [kind === "trick" ? about.trick : kind, about]);
  const cells = [];
  for (const time of times) {
    await page.evaluate((t) => window.until(t), time);
    const file = `${title.replace(/[^a-z0-9]+/gi, "-")}-${time}.jpg`;
    await page.screenshot({ path: join(out, file), type: "jpeg", quality: 88 });
    cells.push([time, file]);
  }
  rows.push([title, cells]);
  console.log(title);
}
await close();
const figure = (folder, [time, file]) =>
  existsSync(join(ROOT, "try", folder, file)) ? `<figure><img src="${folder}/${file}"><figcaption>${time} s</figcaption></figure>` : "";
writeFileSync(
  join(ROOT, "try", `${name}.html`),
  `<!doctype html><meta charset="utf-8"><style>body{background:#111;color:#ddd;font:15px system-ui;margin:12px}section{display:flex;gap:6px;align-items:start;margin:0 0 14px}h2{width:120px;font-size:16px;margin:0}figure{margin:0}img{width:${width > height ? 260 : 170}px;display:block}figcaption{color:#888;font-size:12px}hr{border:0;width:16px}</style>${rows
    .map(
      ([title, cells]) =>
        `<section><h2>${title}</h2>${BESIDE ? `${cells.map((one) => figure(BESIDE, one)).join("")}<hr>` : ""}${cells.map((one) => figure(name, one)).join("")}</section>`,
    )
    .join("")}`,
);
console.log(join(ROOT, "try", `${name}.html`));
