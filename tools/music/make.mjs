/*
 * Makes the music of Big Show: npm run music [-- name …], each part as a WAV in try/wav, which takes the computer some minutes, and
 * then as AAC in dist, which only PACK=1 does from the WAVs that are there. NOPACK=1 leaves that out. It says how loud each one is.
 */
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import { join, resolve } from "node:path";
import { studio } from "../studio.mjs";
import { finish } from "./master.mjs";
import { SR } from "./engine.mjs";
import { PARTS } from "./house.mjs";

function wav(bus) {
  const out = Buffer.alloc(44 + bus.length * 4);
  out.write("RIFF", 0);
  out.writeUInt32LE(36 + bus.length * 4, 4);
  out.write("WAVEfmt ", 8);
  out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20);
  out.writeUInt16LE(2, 22);
  out.writeUInt32LE(SR, 24);
  out.writeUInt32LE(SR * 4, 28);
  out.writeUInt16LE(4, 32);
  out.writeUInt16LE(16, 34);
  out.write("data", 36);
  out.writeUInt32LE(bus.length * 4, 40);
  // A little noise of one step, so that what is quiet fades and doesn't crackle.
  let seed = 1;
  const grain = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296;
  for (let n = 0; n < bus.length; n += 1)
    bus.sides.forEach((side, k) => out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, side[n])) * 32766 + grain() - grain()), 44 + n * 4 + k * 2));
  return out;
}

const ROOT = resolve(import.meta.dirname, "../..");
const [WAVS, OUT] = [join(ROOT, "try/wav"), join(ROOT, "dist")];
mkdirSync(WAVS, { recursive: true });
os.setPriority(os.constants.priority.PRIORITY_LOW);

const wanted = process.argv.slice(2);
const names = Object.keys(PARTS).filter((name) => !wanted.length || wanted.some((one) => name.startsWith(one)));
const files = Object.fromEntries(names.map((name) => [name, join(WAVS, `${name}.wav`)]));
if (!process.env.PACK)
  for (const name of names) {
    const begin = performance.now();
    const piece = PARTS[name].make(Object.keys(PARTS).indexOf(name) + 1);
    const says = [];
    const track = finish(piece, { target: piece.target, say: (text) => says.push(text) });
    writeFileSync(files[name], wav(track));
    console.log(
      name.padEnd(16),
      `${(track.length / SR).toFixed(2)} s,`,
      `${((track.length / SR / 60) * (122 / 4)).toFixed(2)} bars,`,
      says.join(" "),
      `(${((performance.now() - begin) / 1000).toFixed(0)} s)`,
    );
  }
if (!process.env.NOPACK) {
  const { page, close } = await studio("/tools/sounds/pack.mjs");
  let sum = 0;
  for (const name of names.filter((one) => existsSync(files[one]))) {
    const data = await page.evaluate((address) => window.pack(address, 96000), `/try/wav/${name}.wav`);
    writeFileSync(join(OUT, `${name}.m4a`), Buffer.from(data, "base64"));
    sum += statSync(join(OUT, `${name}.m4a`)).size;
  }
  await close();
  console.log(names.length, "parts,", Math.round(sum / 1000), "KB");
}
