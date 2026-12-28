/* Joins the sources into the files of dist/: the entry, what every scoreboard needs, and the hall with three.js. npm run build */
import { build } from "esbuild";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { tightShaders } from "./tight.mjs";

const at = (path) => resolve(import.meta.dirname, "..", path);
const versionOf = (path) => JSON.parse(readFileSync(at(path), "utf8")).version;
const OUT = process.env.OUT ?? "dist";
const own = "/*! Big Show for HomeDarts, MIT License, https://github.com/Dennis-Otto/homedarts-big-show */";
// The licence of three.js goes wherever its code goes: into the file itself, and beside the sources.
const licence = readFileSync(at("node_modules/three/LICENSE"), "utf8").replaceAll("\r", "").trim();
const three = `/*! with three.js r${versionOf("node_modules/three/package.json").split(".")[1]}, https://threejs.org\n\n${licence}\n*/`;
// The oldest browsers that HomeDarts is made for.
const shared = {
  bundle: true,
  minify: !process.env.PLAIN,
  format: "esm",
  legalComments: "none",
  logLevel: "warning",
  define: { VERSION: JSON.stringify(versionOf("package.json")) },
  target: ["chrome111", "safari16.4", "firefox121"],
  plugins: [
    {
      name: "tight shaders",
      setup: (on) => on.onLoad({ filter: /three\.module\.js$/ }, ({ path }) => ({ contents: tightShaders(readFileSync(path, "utf8")) })),
    },
  ],
};
for (const [from, to, banner] of [
  ["src/big-show.js", "homedarts-big-show.js", own],
  ["src/parts.js", "big-show-parts.js", own],
  ["src/hall.js", "big-show-hall.js", `${own}\n${three}`],
]) {
  await build({ ...shared, entryPoints: [at(from)], outfile: at(`${OUT}/${to}`), banner: { js: banner } });
  console.log(to, `${Math.round(statSync(at(`${OUT}/${to}`)).size / 1000)} KB`);
}
writeFileSync(at("licences/three.js-MIT.txt"), `${licence}\n`);
