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
import { BPM } from "./band.mjs";
import { PARTS } from "./house.mjs";

// The files play faster than the band does, see src/band.js, and leave out how the last bar rings behind the next one: so many seconds
// of it stay, and a melody and the end of a leg need more of them.
const RATES = { hook: 24_000, part: 32_000 };
const RINGS = { hook: 1.3, break: 1.2, win: Infinity, part: 0.9 };
const FADE = 0.3;
const of = (table, name) => table[Object.keys(table).find((kind) => name.includes(kind))] ?? table.part;

// The same sound with another number of samples, and nothing of what they can't hold.
function resample(data, rate) {
  const cut = (rate / SR) * 0.985;
  const reach = Math.ceil(40 / cut);
  const window = (d) => 0.42 + 0.5 * Math.cos((Math.PI * d) / reach) + 0.08 * Math.cos((2 * Math.PI * d) / reach);
  return Float32Array.from({ length: Math.round((data.length * rate) / SR) }, (_, n) => {
    const at = (n * SR) / rate;
    let sum = 0;
    for (let k = Math.max(0, Math.ceil(at - reach)); k <= Math.min(data.length - 1, at + reach); k += 1) {
      const d = at - k;
      sum += data[k] * window(d) * (Math.abs(d) < 1e-9 ? cut : Math.sin(Math.PI * d * cut) / (Math.PI * d));
    }
    return sum;
  });
}

// What goes into the file of a part.
function quick(name, bus) {
  const { bars, rings = of(RINGS, name), from = 0, long: whole = bars * 4 * (60 / BPM) + rings } = PARTS[name];
  const first = Math.round(from * SR);
  const long = Math.min(bus.length - first, Math.round(whole * SR));
  // What goes round is as loud at its ends as anywhere.
  const fade = (from ? 0.01 : FADE) * SR;
  const sides = bus.sides.map((side) =>
    resample(
      side.slice(first, first + long).map((x, n) => x * Math.min(1, (long - n) / fade)),
      of(RATES, name),
    ),
  );
  return { length: sides[0].length, sides };
}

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
    const track = finish(piece, { target: piece.target, ceiling: piece.ceiling, say: (text) => says.push(text) });
    writeFileSync(files[name], wav(track));
    writeFileSync(join(WAVS, `${name}.quick.wav`), wav(quick(name, track)));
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
    const data = await page.evaluate((address) => window.pack(address, 96000, { loop: true }), `/try/wav/${name}.quick.wav`);
    writeFileSync(join(OUT, `${name}.m4a`), Buffer.from(data, "base64"));
    sum += statSync(join(OUT, `${name}.m4a`)).size;
  }
  await close();
  console.log(names.length, "parts,", Math.round(sum / 1000), "KB");
}
