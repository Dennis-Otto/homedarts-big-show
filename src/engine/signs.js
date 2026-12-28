/*
 * Words in the hall that somebody reads from three metres: a board with one to three lines, and the bubble of whoever says
 * something. The letters are painted once for each text, as large as they fit; a "|" begins a new line.
 */
import { CanvasTexture, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import { rounded } from "./props.js";

const FONT = (size) => `900 ${size}px "Big Show", "Arial Black", system-ui, sans-serif`;
// How many pixels one step of the hall has on a sign.
const SHARP = 190;

// The letters on a plate of glass, w wide and h high. `inks` are the colors of the lines, the last one is that of all others.
export function letters(toys, text, { w, h, inks = ["#14151b"], tight = 0.94, upper = false } = {}) {
  const key = `letters${text}|${w}|${h}|${inks.join()}`;
  const paint = toys.keep(key, () => {
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(w * SHARP), height: Math.round(h * SHARP) });
    const c = canvas.getContext("2d", { willReadFrequently: true });
    const lines = (upper ? text.toLocaleUpperCase() : text).split("|");
    c.font = FONT(100);
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    // Every line is as wide as it can be, and none is more than half as large again as another.
    const room = (canvas.height * tight) / lines.length;
    const fits = lines.map((line) => Math.min(room / 1.06, (canvas.width * tight * 100) / Math.max(1, c.measureText(line).width)));
    const most = Math.min(...fits) * 1.5;
    const sizes = fits.map((size) => Math.min(size, most));
    const high = sizes.reduce((sum, size) => sum + size * 1.06, 0);
    let y = (canvas.height - high) / 2;
    lines.forEach((line, n) => {
      c.font = FONT(sizes[n]);
      c.fillStyle = inks[Math.min(n, inks.length - 1)];
      c.fillText(line, canvas.width / 2, y + sizes[n] * 0.88);
      y += sizes[n] * 1.06;
    });
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.magFilter = LinearFilter;
    map.minFilter = LinearMipmapLinearFilter;
    map.anisotropy = 4;
    const made = new MeshStandardMaterial({
      map,
      transparent: true,
      roughness: 0.6,
      envMapIntensity: 0.4,
      emissive: "#ffffff",
      emissiveMap: map,
      emissiveIntensity: 0.12,
    });
    made.addEventListener("dispose", () => map.dispose());
    return made;
  });
  const one = new Mesh(
    toys.keep("glass", () => new PlaneGeometry(1, 1)),
    paint,
  );
  one.scale.set(w, h, 1);
  one.renderOrder = 2;
  return one;
}

// A board with words on it, its middle at 0. With `post` it stands on a pole of this length, and 0 is the floor.
export function placard(toys, text, { w = 3, h = 1.4, color = "#fff8e6", frame = "#8a5526", inks, post = 0, upper = false } = {}) {
  const one = new Group();
  const middle = post ? post + h / 2 : 0;
  if (post) one.add(toys.rod(0.07, post + h, toys.paint("#8f97a5", { metal: 1, rough: 0.3 }), [0, (post + h) / 2, -0.14]));
  if (frame) one.add(toys.brick(w + 0.2, h + 0.2, 0.14, 0.12, toys.paint(frame, { rough: 0.45 }), [0, middle, -0.05]));
  one.add(toys.brick(w, h, 0.12, 0.08, toys.paint(color, { rough: 0.5 }), [0, middle, 0.02]));
  const words = letters(toys, text, { w: w * 0.94, h: h * 0.9, inks, upper });
  words.position.set(0, middle, 0.09);
  one.add(words);
  return one;
}

// What somebody says: its tip points down to 0, `lean` says where the bubble is above it, from -1 on the left to 1 on the right.
export function bubble(toys, text, { w = 2.4, h = 0.9, lean = 0.4, inks } = {}) {
  const one = new Group();
  const [tip, x] = [0.34, lean * (w / 2 - 0.35)];
  const shape = (more) => (s) => {
    rounded(s, w + more, h + more, 0.24 + more / 2);
  };
  const beak = (more) => (s) => {
    s.moveTo(-0.24 - more, 0.1);
    s.lineTo(0.2 + more, 0.1);
    s.lineTo(0, -tip - more * 1.6);
    s.lineTo(-0.24 - more, 0.1);
  };
  const y = tip + h / 2;
  const [white, dark] = [toys.paint("#ffffff", { rough: 0.5, glow: 0.12 }), toys.paint("#14151b", { rough: 0.6 })];
  one.add(
    toys.slab(`bubble${w}|${h}`, 0.06, 0.01, shape(0), white, [x, y, 0]),
    toys.slab(`bubble${w}|${h}dark`, 0.06, 0.01, shape(0.12), dark, [x, y, -0.05]),
    toys.slab("beak", 0.06, 0.01, beak(0), white, [0, tip, 0.004]),
    toys.slab("beakdark", 0.06, 0.01, beak(0.06), dark, [0, tip, -0.05]),
  );
  const words = letters(toys, text, { w: w * 0.94, h: h * 0.9, inks });
  words.position.set(x, y, 0.05);
  one.add(words);
  return one;
}
