/* What every moment is made of: curves of time, the set, and the things that fly. */
import { Vector3 } from "three";
import { Fire, Paper, Rays, Smoke, Sparks } from "../engine/effects.js";
import { Metals, Word } from "../engine/words3d.js";
import { FLOOR } from "../engine/arena.js";

export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const span = (t, from, to) => clamp((t - from) / (to - from));
export const smooth = (t, from = 0, to = 1) => {
  const k = span(t, from, to);
  return k * k * (3 - 2 * k);
};
export const out = (t, from = 0, to = 1, power = 3) => 1 - Math.pow(1 - span(t, from, to), power);
export const into = (t, from = 0, to = 1, power = 3) => Math.pow(span(t, from, to), power);
export const mix = (a, b, k) => a + (b - a) * k;
// Something that hits and rings out.
export const hit = (t, at, fade = 6) => (t < at ? 0 : Math.exp(-(t - at) * fade));
// Lands, and gives way a little.
export const land = (t, from, to, bounce = 0.12) => {
  const k = span(t, from, to);
  if (k < 0.7) return Math.pow(k / 0.7, 2);
  const after = (k - 0.7) / 0.3;
  return 1 - Math.sin(after * Math.PI) * bounce;
};

// How wide the picture is `far` in front of a camera with this angle, less a little room at both sides.
export const across = ({ wide }, far, fov = 27) => 2 * far * Math.tan((fov * Math.PI) / 360) * wide * 0.93;
// Fire and fountains stand at both sides of the stage, on an upright screen close to the middle of it.
export const beside = ({ tall }, list) =>
  list.map(([x, z, at]) => [mix(x, Math.sign(x) * Math.min(1.75, 0.55 + Math.abs(x) * 0.22), tall), mix(z, 0.7, tall), at]);
export const jets = ({ tall }, list) => list.map(([x, y, z]) => [mix(x, x * 0.32, tall), y, mix(z, z * 0.6 - 0.8, tall)]);
// The lower part of an upright picture belongs to the plate with the name, or to the title of a surprise.
export const PLATE = 0.125;
export const TITLE = 0.18;

export class Set {
  constructor(stage) {
    this.stage = stage;
    this.metals = new Metals(stage.world);
    this.paper = new Paper(stage.quality > 2 ? 1800 : 900);
    this.rain = new Paper(stage.quality > 2 ? 1300 : 600);
    this.rain.uniforms.mode.value = 1;
    this.sparks = new Sparks(stage.quality > 2 ? 1000 : 500, 8);
    this.more = new Sparks(stage.quality > 2 ? 900 : 500, 31);
    this.fire = new Fire(8);
    this.rays = new Rays();
    this.smoke = new Smoke();
    this.things = [this.paper, this.rain, this.sparks, this.more, this.fire, this.rays, this.smoke];
    for (const one of this.things) stage.scene.add(one.mesh);
    this.from = new Vector3();
    this.to = new Vector3();
  }

  word(text, metal = "gold", more = {}) {
    return new Word(this.stage.letters, text, { front: this.metals[metal], side: this.metals[`${metal}Side`], ...more });
  }

  colors(...list) {
    for (const one of [this.paper, this.rain]) one.uniforms.colors.value.forEach((color, n) => color.set(list[n % list.length]));
    this.smoke.uniforms.color.value.set(list[0]);
  }

  // Everything that flies is gone.
  clear() {
    for (const one of this.things) one.mesh.visible = false;
  }

  destroy() {
    for (const { mesh } of this.things) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.metals.destroy();
  }
}
export { FLOOR };
