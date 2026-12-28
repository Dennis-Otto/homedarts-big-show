/*
 * Over with the first dart already: it wants to pay, and the card terminal thinks about it for a long time. Then it is too many points.
 * The second time the terminal likes the card so much that it keeps it. The third time it prints the receipt, and prints, and prints.
 */
import { CanvasTexture, CylinderGeometry, Group, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import { cloud, pfeil } from "../../engine/cast.js";
import { letters } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, mix, out, smooth, span } from "../kit.js";

const [COMES, TAPS] = [0.8, 1.05]; // when the dart has come, and when its card is at the terminal
const [WIDE, JAW, HEAD, DEEP] = [2.7, 1.55, 2.25, 0.9]; // of the terminal: how wide it is, how high its keys and its display are
const PAGE = [2.36, 1.5]; // of the display
const LCD = ["#a9ecc0", "#0c2b22"];
const hops = (t, count) => Math.abs(Math.sin(clamp(t) * count * Math.PI));

// The terminal, 0 on the floor. Its lower half with the keys is a jaw as well, which nobody sees before it opens.
function terminalOf(toys, pages) {
  const one = new Group();
  const shell = toys.paint("#4d5872", { rough: 0.3 });
  const dark = toys.paint("#14171f", { rough: 0.4 });
  const jaw = new Group();
  const head = new Group();
  head.position.y = JAW;
  jaw.add(toys.brick(WIDE, JAW, DEEP, 0.2, shell, [0, JAW / 2, 0]));
  const tones = ["#e4392f", "#ffc22e", "#2fb344"];
  for (let n = 0; n < 12; n += 1) {
    const [column, row] = [n % 4, Math.floor(n / 4)];
    const color = column === 3 ? tones[row] : "#e6eaf2";
    jaw.add(toys.brick(0.5, 0.32, 0.14, 0.08, toys.paint(color, { rough: 0.35 }), [(column - 1.5) * 0.6, JAW - 0.4 - row * 0.42, DEEP / 2 + 0.03]));
  }
  head.add(
    toys.brick(WIDE, HEAD, DEEP, 0.2, shell, [0, HEAD / 2, 0]),
    toys.brick(PAGE[0] + 0.16, PAGE[1] + 0.16, 0.08, 0.1, dark, [0, 1.12, DEEP / 2 + 0.01]),
    // Where the receipt comes out.
    toys.box(WIDE - 0.2, 0.05, 0.3, dark, [0, HEAD + 0.005, 0]),
  );
  // What is in it: teeth, a tongue, and nothing behind them.
  const mouth = new Group();
  mouth.position.y = JAW;
  mouth.add(
    toys.box(WIDE - 0.3, 1.1, 0.3, toys.paint("#3a0d14", { rough: 0.8, light: 0.3 }), [0, 0.2, -0.2]),
    toys.ball(0.5, toys.paint("#ff6d7e", { rough: 0.3 }), [0, 0.02, 0.05], [1.5, 0.36, 0.8]),
  );
  const tooth = toys.paint("#ffffff", { rough: 0.2 });
  for (let n = 0; n < 6; n += 1) {
    const x = (n - 2.5) * 0.4;
    head.add(toys.brick(0.34, 0.34, 0.12, 0.07, tooth, [x, -0.02, DEEP / 2 - 0.12]));
    jaw.add(toys.brick(0.34, 0.3, 0.12, 0.07, tooth, [x, JAW + 0.02, DEEP / 2 - 0.16]));
  }
  // The pages of the display; `blocks` are what goes on while it thinks.
  const shown = Object.fromEntries(
    Object.entries(pages).map(([name, { text, ground = LCD[0], ink = LCD[1], blocks = 0 }]) => {
      const page = new Group();
      page.position.set(0, 1.12, DEEP / 2 + 0.07);
      const high = blocks ? PAGE[1] - 0.36 : PAGE[1];
      page.add(toys.brick(...PAGE, 0.08, 0.07, toys.paint(ground, { rough: 0.5, light: 0.4, glow: 0.45 })));
      const words = letters(toys, text, { w: PAGE[0] - 0.14, h: high - 0.1, inks: [ink] });
      words.position.set(0, blocks ? 0.17 : 0, 0.05);
      page.add(words);
      page.blocks = Array.from({ length: blocks }, (_, n) =>
        toys.box(0.32, 0.2, 0.04, toys.paint(ink, { rough: 0.5 }), [(n - (blocks - 1) / 2) * 0.44, -0.53, 0.05]),
      );
      if (blocks) page.add(...page.blocks);
      head.add(page);
      return [name, page];
    }),
  );
  one.add(mouth, jaw, head);
  one.head = head;
  one.show = (name) => {
    for (const [key, page] of Object.entries(shown)) page.visible = key === name;
    return shown[name];
  };
  // `open` from 0 to 1.
  one.bite = (open) => {
    mouth.visible = open > 0.01;
    head.position.y = JAW + open * 0.72;
    head.rotation.x = -open * 0.2;
  };
  one.bite(0);
  return one;
}

// Its card: with a strip on it and a chip.
function cardOf(toys) {
  const one = new Group();
  one.add(
    toys.brick(1.05, 0.68, 0.06, 0.09, toys.paint("#2f7bff", { rough: 0.2 })),
    toys.box(1.04, 0.13, 0.07, toys.paint("#14151b"), [0, 0.16, 0]),
    toys.brick(0.2, 0.16, 0.08, 0.03, toys.paint("#ffc83d", { metal: 1, rough: 0.25 }), [-0.32, -0.12, 0]),
    toys.box(0.4, 0.05, 0.07, toys.paint("#ffffff"), [0.2, -0.18, 0]),
  );
  return one;
}

// The receipt: a row for each thing, the first one on top, and each of them bends on the one below it. `rows` are [what, worth].
const [PAPER, ROW] = [2.3, 0.44];
function receiptOf(toys, text) {
  const words = text.split("|");
  const rows = [[words[0]], ...Array.from({ length: (words.length - 2) / 2 }, (_, n) => words.slice(1 + n * 2, 3 + n * 2)), [words.at(-1)]];
  const count = rows.length;
  const paint = toys.keep(`receipt${text}`, () => {
    const [w, h] = [600, 115];
    const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h * count });
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#fffdf4";
    c.fillRect(0, 0, w, h * count);
    c.textBaseline = "alphabetic";
    rows.forEach(([what, worth = ""], n) => {
      const last = n === count - 2;
      const y = n * h;
      let size = last ? 104 : n ? 76 : 84;
      c.font = `900 ${size}px "Big Show", "Arial Black", system-ui, sans-serif`;
      const long = c.measureText(what).width + (worth ? c.measureText(worth).width + 34 : 0);
      size *= Math.min(1, (w - 44) / long);
      c.font = `900 ${size}px "Big Show", "Arial Black", system-ui, sans-serif`;
      const base = y + h / 2 + size * 0.36;
      c.fillStyle = "#15161c";
      c.textAlign = worth ? "left" : "center";
      c.fillText(what, worth ? 22 : w / 2, base);
      if (worth) {
        c.fillStyle = last ? "#d9261c" : "#15161c";
        c.textAlign = "right";
        c.fillText(worth, w - 22, base);
      }
      c.fillStyle = "#15161c";
      if (last) c.fillRect(18, y, w - 36, 7);
    });
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    const made = new MeshStandardMaterial({
      map,
      side: 2,
      roughness: 0.8,
      envMapIntensity: 0.5,
      emissive: "#ffffff",
      emissiveMap: map,
      emissiveIntensity: 0.16,
    });
    made.addEventListener("dispose", () => map.dispose());
    return made;
  });
  const one = new Group();
  const joints = [];
  let on = one;
  for (let n = count - 1; n >= 0; n -= 1) {
    const joint = new Group();
    joint.position.y = on === one ? 0 : ROW;
    const row = toys.mesh(
      toys.keep(`row${n}|${count}`, () => {
        const made = new PlaneGeometry(PAPER, ROW);
        const uv = made.attributes.uv;
        for (let k = 0; k < uv.count; k += 1) uv.setY(k, 1 - (n + 1 - uv.getY(k)) / count);
        return made;
      }),
      paint,
      [0, ROW / 2, 0],
    );
    joint.add(row);
    on.add(joint);
    joints.push(joint);
    on = joint;
  }
  one.count = count;
  one.bend = (angle) => {
    for (const joint of joints) joint.rotation.x = angle / count;
  };
  return one;
}

// The paper that lies about: loops of it with something printed on them.
function loopsOf(toys, places) {
  const paint = toys.keep("printed", () => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 512, height: 64 });
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#fffdf4";
    c.fillRect(0, 0, 512, 64);
    c.fillStyle = "#5d6270";
    for (let n = 0; n < 32; n += 1) {
      c.fillRect(n * 16 + 5, 5, 6, 14 + ((n * 17) % 16));
      c.fillRect(n * 16 + 5, 48, 6, 11);
    }
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    const made = new MeshStandardMaterial({ map, side: 2, roughness: 0.8, envMapIntensity: 0.55 });
    made.addEventListener("dispose", () => map.dispose());
    return made;
  });
  const shape = toys.keep("loop", () => new CylinderGeometry(1, 1, 1, 40, 1, true).rotateX(Math.PI / 2));
  return places.map(([x, y, z, wide, high, turn, roll]) => {
    const one = new Group();
    one.position.set(x, y, z);
    one.rotation.set(0, turn, roll);
    one.add(toys.mesh(shape, paint, [0, 0, 0], [0, 0, 0], [wide, high, 0.95]));
    return one;
  });
}

export function terminal({ d, toys, all, on, board, own, up, round, say }) {
  const pages = {
    card: { text: say("terminal_card") },
    checks: { text: say("terminal_checks"), blocks: 4 },
    ...(round === 1 ? { no: { text: say("terminal_1"), ground: "#e02b22", ink: "#ffffff" } } : {}),
    ...(round === 2 ? { tasty: { text: say("terminal_2"), ground: "#ffd23f", ink: "#14151b" } } : {}),
    ...(round === 3 ? { prints: { text: say("terminal_prints") }, bye: { text: say("terminal_bye"), ground: "#ffd23f", ink: "#14151b" } } : {}),
  };
  const device = terminalOf(toys, pages);
  const hero = pfeil(toys, own);
  const card = cardOf(toys);
  // Where both stand, and how large the dart is.
  const [tx, tz, turn] = up ? [-0.25, 0.2, 0.12] : [-1.75, 1.3, 0.24];
  const [hx, hz, size] = up ? [1.12, 1.7, 1.2] : [1.05, 2.1, 1.5];
  device.position.set(tx, FLOOR, tz);
  device.rotation.y = turn;
  hero.scale.setScalar(size);
  hero.body.add(card);
  board.position.set(up ? 0.1 : 1.5, up ? 3.6 : 0.95, up ? -6 : -3.4);
  all.add(device, hero);
  const stage = { say, d, toys, all, on, own, up, tx, tz, turn, hx, hz, size, device, hero, card };
  const { at, seen = [], ...made } = [declines, eats, prints][round - 1](stage);
  return {
    colors: ["#2b5cff", "#ffd23f"],
    camera: { from: [0.7, 0.5, 12.4], to: [0, 0.1, 0], fov: 28 },
    high: { from: [0.5, 0.6, 13], to: [0, 0.4, 0], fov: 28 },
    low: 0,
    ...made,
    light: { wall: 0.45, ...made.light },
    sounds: [[0.05, "walk", { volume: 0.4 }], [TAPS, "ping"], ...made.sounds],
    seen: [[board], [hero, COMES - 0.2, made.leaves ?? Infinity], ...seen],
    at(t) {
      // It comes in a hurry, and holds its card to the terminal.
      const comes = clamp(t / COMES);
      hero.position.set(hx + (1 - comes) * (up ? 3.4 : 6), FLOOR + hops(comes, 4) * 0.45, hz);
      hero.rotation.set(0, -0.5, 0);
      hero.press(0.16 * hit(t, COMES, 7));
      const holds = smooth(clamp((t - COMES) / 0.2));
      hero.arm(0, mix(0.1, 0.42, holds), 0.25);
      hero.arm(1, 0.12, 0);
      hero.eyes.look(-0.6, 0.4);
      hero.eyes.shut(0);
      hero.mouth(0);
      card.position.set(-0.86, mix(0.62, 0.98, holds), 0.2);
      card.rotation.set(0, 0.35, mix(-0.3, 0.08, holds));
      card.scale.setScalar(0.72);
      const page = device.show(t < TAPS ? "card" : "checks");
      page.blocks.forEach((one, n) => (one.visible = t > TAPS + 0.12 + n * 0.27));
      return at(t);
    },
  };
}

const ticks = [0, 1, 2, 3].map((n) => [TAPS + 0.12 + n * 0.27, "tick", { volume: 0.8 }]);
// The light when the terminal says what it thinks, and the picture from close by.
const closer = ({ up, tx }, t, since) => {
  if (t < since) return { shot: 0 };
  const near = (t - since) * 0.07;
  return {
    shot: 1,
    ...(up ? { from: [0.6, 0.9, 11.4 - near], to: [0.1, 0.55, 0] } : { from: [tx + 1.9, 0.7, 10.9 - near], to: [tx + 1.6, 0.4, 0] }),
  };
};

// Those behind it are in a hurry.
function declines({ toys, all, d, up, hx, hz, size, device, hero, card }) {
  const NO = 2.85;
  const colors = (d.model?.sides ?? []).slice(1, 3).map((side) => side.color);
  const queue = ["#3b82ff", "#2fb344"].map((color, n) => {
    const one = pfeil(toys, { hair: colors[n] ?? color, glasses: n === 1 });
    one.scale.setScalar(size * 0.94);
    all.add(one);
    return one;
  });
  return {
    long: NO + 3.1,
    light: { wall: 0.45 },
    sounds: [...ticks, [NO, "bust1"], [NO, "boing", { volume: 0.5 }], [NO + 0.95, "aww", { volume: 0.7 }], [NO + 1.35, "laugh"]],
    seen: queue.map((one) => (up ? [one] : [one, 1.9, NO])),
    at(t) {
      const no = t - NO;
      const page = no >= 0 ? device.show("no") : null;
      if (page) {
        // The refusal jumps out of the display.
        const jumps = 1 - Math.exp(-no * 7) * Math.cos(no * 19);
        page.scale.setScalar(1 + 0.16 * jumps);
        page.position.z = DEEP / 2 + 0.07 + 0.5 * jumps;
        page.rotation.z = -0.05 * jumps;
        hero.mouth(1);
        hero.position.x += (up ? 0 : 0.35) * out(no, 0, 0.25);
        hero.position.y += 0.35 * hops(clamp(no / 0.3), 1);
        // The card hangs its head, and so does whoever holds it.
        const droops = 1 - Math.exp(-Math.max(0, no - 0.5) * 5) * Math.cos(Math.max(0, no - 0.5) * 9);
        card.rotation.z = 0.08 - 1.75 * droops;
        card.position.y = 0.98 - 0.42 * droops;
        hero.arm(0, mix(0.42, 0.2, droops), 0.25);
        hero.eyes.shut(0.45 * clamp((no - 0.5) * 3) + 0.5 * hit(t, NO + 1.7, 9), 0.4);
        hero.eyes.look(mix(-0.6, 0.5, clamp((no - 0.9) * 5)), mix(0.4, 0, clamp((no - 0.9) * 5)));
        hero.press(0.12 * droops);
      }
      queue.forEach((one, n) => {
        const comes = clamp((t - 0.95 - n * 0.25) / 0.7);
        const x = up ? hx + 0.25 + n * 0.5 : hx + 1.75 + n * 1.35;
        const waits = comes === 1 ? Math.max(0, Math.sin(t * 9 + n * 2)) : 0;
        one.position.set(x + (1 - comes) * 5, FLOOR + hops(comes, 3) * 0.4 + waits * 0.1, up ? hz - 1.6 - n * 0.9 : hz - 0.5 - n * 0.3);
        one.rotation.set(0, -0.55, no > 0 ? 0.12 * Math.sin(Math.min(1, no * 3) * Math.PI * 0.5) : 0);
        one.both(no > 0 ? 0.85 : 0.2 + waits * 0.2, no > 0 ? 0.2 : 0.4);
        one.eyes.look(-0.6, 0.2);
        one.eyes.shut(no > 0 ? 0.1 : 0.35);
        one.mouth(no > 0 ? 1 : 0);
      });
      return {
        ...closer({ up, tx: device.position.x }, t, NO),
        shake: 0.35 * hit(t, NO, 5),
        light: no >= 0 ? { tint: [1.12, 0.86, 0.84] } : {},
        pace: no >= 0 && no < 0.2 ? 60 : 10,
      };
    },
  };
}

// It wants its card back, and the terminal wants it as well.
function eats({ d, toys, all, up, hx, device, hero, card, size, turn, tx, tz }) {
  const [SNAPS, GONE, LANDS, BURPS] = [1.6, 2.65, 3.1, 4.55];
  const chews = [3.15, 3.45, 3.75, 4.05];
  const puffs = [0, 1, 2].map(() => cloud(toys, 0.3));
  // A corner of the card comes back.
  const rest = toys.brick(0.3, 0.24, 0.06, 0.06, toys.paint("#2f7bff", { rough: 0.2 }));
  // The card between its teeth.
  const bitten = cardOf(toys);
  all.add(...puffs, rest, bitten);
  const mouth = [tx + 0.5 * Math.sin(turn), FLOOR + JAW * 1.05, tz + 0.5];
  const { more } = d.set;
  const crumbs = more.burst(mouth[0], mouth[1], mouth[2] + 0.2, {
    fast: 3.4,
    wide: 1.5,
    fall: 7,
    life: 0.7,
    way: [0.1, 0.5, 0.6],
    heat: 0.12,
    power: 0.8,
    size: 0.7,
  });
  return {
    long: BURPS + 2.6,
    sounds: [
      ...ticks.slice(0, 2),
      [SNAPS, "knock"],
      [SNAPS + 0.12, "squeak", { volume: 0.5 }],
      [SNAPS + 0.42, "squeak", { volume: 0.5 }],
      [SNAPS + 0.72, "squeak", { volume: 0.5 }],
      [GONE, "pop"],
      [LANDS, "thud"],
      ...chews.map((time) => [time + 0.12, "knock", { volume: 0.8 }]),
      [BURPS, "burp"],
      [BURPS + 0.75, "clink", { volume: 0.7 }],
      [BURPS + 0.6, "laugh"],
    ],
    seen: [...puffs.map((one) => [one]), [rest], [bitten]],
    at(t) {
      const tugs = t > SNAPS && t < GONE ? Math.sin((t - SNAPS) * 15) * clamp((t - SNAPS) * 6) : 0;
      const gone = t - GONE;
      const back = up ? -0.05 : 0.9;
      // It opens, snaps, pulls, chews, and says what it thinks of it.
      let open = 0.75 * smooth(clamp((t - SNAPS + 0.28) / 0.18));
      if (t > SNAPS - 0.06) open = mix(0.75, 0.3, clamp((t - SNAPS + 0.06) / 0.06));
      if (gone > 0) open = 0.8 * hit(t, GONE, 9);
      const chew = chews.findLast((time) => t >= time);
      if (chew !== undefined && t < BURPS - 0.3) open = 0.5 * Math.sin(clamp((t - chew) / 0.27) * Math.PI);
      if (t > BURPS) open = out(t, BURPS, BURPS + 0.08) * mix(1, 0, smooth(clamp((t - BURPS - 0.6) / 0.25)));
      device.bite(open);
      device.rotation.set(0, turn, 0.05 * tugs + (chew !== undefined && t < BURPS - 0.3 ? 0.035 * Math.sin((t - chew) * 11) : 0));
      const swells = t > BURPS - 0.35 && t < BURPS ? smooth((t - BURPS + 0.35) / 0.35) : 0;
      device.scale.set(1 + 0.07 * swells, 1 + 0.04 * swells, 1 + 0.12 * swells);
      const tasty = t > BURPS + 0.05;
      const page = device.show(tasty ? "tasty" : t < TAPS ? "card" : "checks");
      if (tasty) page.scale.setScalar(1 + 0.1 * hit(t, BURPS + 0.05, 5));
      else page.scale.setScalar(1);
      // The dart holds on to its card as long as it can.
      const near = smooth(clamp((t - SNAPS + 0.3) / 0.25));
      bitten.visible = near > 0.5 && gone < 0;
      card.visible = near <= 0.5;
      bitten.position.set(tx + (up ? 0.85 : 1.25) + 0.13 * tugs, FLOOR + JAW + 0.16 + 0.03 * tugs, tz + (up ? 0.8 : 0.62));
      bitten.rotation.set(-0.25, turn, 0.12 - 0.1 * tugs);
      const lean = 0.3 * near;
      if (gone < 0) {
        hero.position.x -= (up ? -0.1 : 0.05) * near - 0.12 * tugs;
        hero.position.y += 0.14 * near;
        hero.rotation.z = lean - 0.16 * tugs;
        hero.arm(0, mix(0.42, 0.52, near), 0.25);
        hero.arm(1, 0.12 + near * 0.3, 0.6 * near);
        hero.mouth(near);
        hero.eyes.shut(0.6 * near * (tugs ? 1 : 0), -0.5);
      } else {
        // And then it flies back.
        const flies = clamp(gone / (LANDS - GONE));
        const lies = smooth(clamp((t - LANDS - 0.55) / 0.3));
        hero.position.x += mix(-0.3, back, flies);
        hero.position.y += Math.sin(flies * Math.PI) * 0.8 + 0.3 * size * flies * (1 - lies);
        hero.rotation.z = -1.35 * flies * (1 - lies);
        hero.press(0.2 * hit(t, LANDS, 8));
        hero.arm(0, 0.3 * (1 - lies), 0.3);
        hero.mouth(1);
        // What comes out of the terminal blows its flight back.
        const blown = t > BURPS && t < BURPS + 0.65 ? smooth(clamp((t - BURPS) / 0.1)) : 0;
        hero.crest.rotation.z = -blown * (0.75 + 0.1 * Math.sin(t * 40));
        hero.rotation.z -= blown * 0.22;
        hero.eyes.shut(blown * 0.75 + 0.95 * hit(t, BURPS + 1.3, 9));
        hero.eyes.look(t > BURPS + 1 ? 0.5 : -0.6, t > BURPS + 1 ? 0 : 0.2);
        hero.both(blown * 0.4, 0.3);
      }
      crumbs.at(chew === undefined ? 0 : t - chew - 0.1);
      puffs.forEach((one, n) => {
        const k = clamp((t - BURPS - n * 0.09) / 0.8);
        one.visible = k > 0 && k < 1;
        one.position.set(mix(mouth[0] + 0.2, hx + back + 0.3, k ** 0.7), mouth[1] + 0.2 + k * 0.5, mouth[2] + 0.5);
        one.scale.setScalar(0.12 + 0.42 * Math.sin(k * Math.PI) ** 0.7 + 0.001);
      });
      const falls = clamp((t - BURPS) / 0.75);
      rest.visible = t > BURPS;
      rest.position.set(
        mix(mouth[0], tx + (up ? 0.75 : 1.5), falls),
        mix(mouth[1], FLOOR + 0.05, falls) + Math.sin(falls * Math.PI) * 1.1,
        mouth[2] + mix(0.2, 1.4, falls),
      );
      rest.rotation.set(-falls * 7.85, 0, falls * 5);
      return { ...closer({ up, tx }, t, BURPS - 0.4), shake: 0.12 * Math.abs(tugs) + 0.4 * hit(t, LANDS, 8) + (t > BURPS && t < BURPS + 0.6 ? 0.3 : 0) };
    },
  };
}

// Line by line by line, and at the end of it stands what the visit was worth.
function prints({ toys, all, up, hx, hz, tx, tz, turn, device, hero, card, say, size }) {
  const receipt = receiptOf(toys, say("terminal_3"));
  const PRINTS = 1.6;
  const { count } = receipt;
  // The sum lets everybody wait.
  const rows = Array.from({ length: count }, (_, n) => PRINTS + n * 0.24 + (n >= count - 2 ? 0.3 : 0) + (n === count - 1 ? 0.35 : 0));
  const [FALLS, BURIED] = [rows.at(-1) + 0.65, rows.at(-1) + 0.95];
  const top = JAW + HEAD;
  device.add(receipt);
  const [px, pz] = [hx - (up ? 0.22 : 0.3), hz];
  const [s, lift] = up ? [0.72, -0.12] : [1, 0.3];
  const loops = loopsOf(
    toys,
    [
      [-0.9, 0.42, 0.5, 0.62, 0.42, 0.5, 0.2],
      [0.15, 0.5, 0.95, 0.75, 0.5, -0.2, -0.15],
      [1.1, 0.4, 0.55, 0.6, 0.4, -0.6, 0.3],
      [-0.35, 1.05, 0.55, 0.6, 0.48, 0.3, -0.4],
      [0.75, 1.1, 0.6, 0.66, 0.46, -0.3, 0.5],
      [-1.5, 0.3, 0.1, 0.45, 0.3, 0.9, 0],
      [1.75, 0.3, 0.2, 0.5, 0.3, -0.9, 0.1],
      [0.2, 1.4, 0.35, 0.55, 0.36, 0.1, 0.2],
      [-0.75, 1.35, -0.3, 0.5, 0.4, 0.7, 0.6],
      [1.15, 1.4, -0.25, 0.5, 0.36, -0.7, -0.5],
    ].map(([x, y, z, ...more]) => [px + x * s, FLOOR + y * s, pz + z * s, more[0] * s, more[1] * s, more[2], more[3]]),
  );
  // The paper from the terminal down to the heap, and the piece that falls on the head last.
  const [over] = loopsOf(toys, [[px, FLOOR + (1.65 + lift) * size, pz + 0.1, 0.42 * s, 0.24 * s, -0.4, 0.15]]);
  all.add(...loops, over);
  return {
    long: BURIED + 2.7,
    leaves: PRINTS + 0.3,
    sounds: [
      ...ticks.slice(0, 2),
      ...rows.map((time, n) => [time, n === count - 2 ? "coin2" : "tick", n === count - 2 ? {} : { volume: 0.9 }]),
      [FALLS, "whoosh", { volume: 0.7 }],
      [BURIED, "thud"],
      [BURIED + 0.55, "pop"],
      [BURIED + 0.7, "ding"],
      [BURIED + 0.8, "laugh"],
      [BURIED + 1.65, "splat", { volume: 0.4 }],
    ],
    seen: [[receipt, PRINTS + 0.3, FALLS], ...loops.map((one) => [one, BURIED + 0.1]), [over, BURIED + 1.65], [device, 0, PRINTS], [device, BURIED]],
    at(t) {
      const buried = t - BURIED;
      const came = rows.reduce((sum, time) => sum + smooth(clamp((t - time) / 0.13)), 0);
      receipt.visible = t > PRINTS && buried < 0;
      receipt.position.set(0, top - ROW * (count - came), 0);
      receipt.bend(0.12 * Math.sin(t * 2.1) * clamp(came / count) + 2.6 * into(t, FALLS, BURIED + 0.05));
      if (t > PRINTS) device.show(buried > 0.7 ? "bye" : "prints");
      // The hall has a roof: under all that paper, the terminal goes down a little.
      const climbs = buried < 0 ? smooth(span(t, PRINTS + 0.3, rows.at(-3))) : 0;
      device.position.y = FLOOR - 1.35 * climbs + 0.02 * Math.sin(t * 60) * (came > 0 && came < count && came % 1 > 0 ? 1 : 0);
      if (t > PRINTS) {
        hero.eyes.look(-0.4, -0.6);
        hero.mouth(1);
        card.visible = buried < 0;
      } else card.visible = true;
      for (const one of [...loops, over]) one.visible = false;
      if (buried >= 0) {
        // Only its flight is there, and then its eyes.
        const peeks = 1 - Math.exp(-Math.max(0, buried - 0.55) * 9) * Math.cos(Math.max(0, buried - 0.55) * 14);
        hero.position.set(px, FLOOR + (lift + (peeks - 1) * 0.85) * size, pz - 0.25);
        hero.rotation.set(0, 0.05, 0);
        hero.both(0.1, 0);
        hero.mouth(0);
        hero.eyes.look(buried > 1.7 ? 0 : -0.5, buried > 1.7 ? 0.5 : 0);
        hero.eyes.shut(0.35 + 0.6 * hit(t, BURIED + 1.2, 9) + 0.6 * hit(t, BURIED + 2.05, 9));
        loops.forEach((one, n) => {
          const lands = 1 - Math.exp(-Math.max(0, buried - n * 0.03) * 12) * Math.cos(Math.max(0, buried - n * 0.03) * 16);
          one.visible = true;
          one.scale.setScalar(0.4 + 0.6 * lands);
        });
        const last = clamp((buried - 1.35) / 0.3);
        over.visible = last > 0;
        over.position.y = FLOOR + (1.65 + lift) * size + (1 - last * last) * 3 - 0.05 * hit(t, BURIED + 1.65, 8);
      }
      if (t > PRINTS + 0.3 && buried < 0) {
        // The picture goes up with the paper.
        const y = FLOOR + top + mix(-0.2, 0.4, climbs);
        return up ? { shot: 1, from: [tx + 0.3, y + 0.2, 11.5], to: [tx, y - 0.4, tz] } : { shot: 1, from: [tx + 1.3, y - 0.5, 10.6], to: [tx + 0.1, y, tz] };
      }
      return { shot: buried >= 0 ? 2 : 0, shake: 0.4 * hit(t, BURIED, 6) };
    },
  };
}
