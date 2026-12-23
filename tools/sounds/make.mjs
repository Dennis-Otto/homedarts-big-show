/*
 * Makes the sounds of Big Show: npm run sounds [-- name …]. The Chrome of this computer packs them as AAC, as it has the
 * encoder; everything else happens here. With LOOK=1 it says how loud each one is, where it begins, and its colors.
 */
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { studio } from "../studio.mjs";
import { filter, loudness, master, RATE, spectrum } from "./dsp.mjs";
import { FUNNY } from "./funny.mjs";
import { GREAT } from "./great.mjs";
import { LAYERS } from "./layers.mjs";

const SOUNDS = { ...GREAT, ...LAYERS, ...FUNNY };
const ROOT = resolve(import.meta.dirname, "../..");
const OUT = resolve(ROOT, process.env.OUT ?? "dist");
const TRY = join(ROOT, "try/wav");
mkdirSync(TRY, { recursive: true });

function wav({ left, right }) {
  const out = Buffer.alloc(44 + left.length * 4);
  out.write("RIFF", 0);
  out.writeUInt32LE(36 + left.length * 4, 4);
  out.write("WAVEfmt ", 8);
  out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20);
  out.writeUInt16LE(2, 22);
  out.writeUInt32LE(RATE, 24);
  out.writeUInt32LE(RATE * 4, 28);
  out.writeUInt16LE(4, 32);
  out.writeUInt16LE(16, 34);
  out.write("data", 36);
  out.writeUInt32LE(left.length * 4, 40);
  for (let n = 0; n < left.length; n += 1)
    for (const [k, side] of [left, right].entries()) out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, side[n])) * 32767), 44 + n * 4 + k * 2);
  return out;
}

// A window of the exact length of a loop goes round without a seam, wherever it lies: so a loop gets a little of itself on both ends.
function around(track) {
  const [more, from] = [Math.round(0.12 * RATE), track.length];
  for (const key of ["left", "right"]) {
    const side = track[key];
    track[key] = Float64Array.from({ length: from + more * 2 }, (_, n) => side[(n - more + from) % from]);
  }
  track.length = track.left.length;
}

function look(track) {
  const begins = track.left.findIndex((x, n) => Math.abs(x) + Math.abs(track.right[n]) > 0.02);
  const power = spectrum(track.left);
  const band = (low, high) => {
    let total = 0;
    for (let k = Math.floor((low / RATE) * power.length * 2); k < (high / RATE) * power.length * 2; k += 1) total += power[k];
    return 10 * Math.log10(total + 1e-9);
  };
  const all = band(20, 20000);
  const colors = [
    [20, 200],
    [200, 2000],
    [2000, 16000],
  ].map(([low, high]) => (band(low, high) - all).toFixed(0));
  // What is left of it on a phone, which has nothing below 250 Hz.
  const phone = {
    left: filter(filter(track.left, "high", 250), "high", 250),
    right: filter(filter(track.right, "high", 250), "high", 250),
    length: track.length,
  };
  return `${loudness(track).toFixed(1)} LUFS (${loudness(phone).toFixed(1)} on a phone), peak ${(20 * Math.log10(track.peak)).toFixed(1)} dB, begins ${((begins / RATE) * 1000).toFixed(1)} ms, low/mid/high ${colors.join("/")}`;
}

const wanted = process.argv.slice(2);
const names = Object.keys(SOUNDS).filter((name) => !wanted.length || wanted.includes(name));
const { page, close } = await studio("/tools/sounds/pack.mjs");
let sum = 0;
for (const name of names) {
  const { level, loop, make } = SOUNDS[name];
  const track = master(make(), level);
  const says = process.env.LOOK ? look(track) : "";
  if (loop) around(track);
  writeFileSync(join(TRY, `${name}.wav`), wav(track));
  const data = await page.evaluate(([address, rate]) => window.pack(address, rate), [`/try/wav/${name}.wav`, loop || track.seconds > 3 ? 128000 : 96000]);
  const file = join(OUT, `${name}.m4a`);
  writeFileSync(file, Buffer.from(data, "base64"));
  sum += statSync(file).size;
  console.log(name.padEnd(11), `${track.seconds.toFixed(2)} s`, `${Math.round(statSync(file).size / 1000)} KB`.padStart(7), says);
}
await close();
console.log(names.length, "sounds,", Math.round(sum / 1000), "KB");
