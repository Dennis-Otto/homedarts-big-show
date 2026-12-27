// DRY=1 node tools/music/dry.mjs: reads every score without a sound, to find a bar that is too short.
import { PARTS } from "./house.mjs";
let bad = 0;
for (const [name, part] of Object.entries(PARTS))
  try {
    part.make(1);
  } catch (error) {
    bad += 1;
    console.log(name, error.stack.split("\n").slice(0, 2).join(" ").slice(0, 260));
  }
console.log(Object.keys(PARTS).length, "parts,", bad, "that don't read well");
