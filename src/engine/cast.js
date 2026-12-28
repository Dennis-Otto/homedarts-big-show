/*
 * The cast of the small surprises. Their star is Pfeil, a little dart with a face: a white body, a tip of steel, a
 * flight as hair. The tricks of the card have him as a drawing, here he is a toy of vinyl.
 */
import { Group } from "three";
import { rounded } from "./props.js";

const TAU = Math.PI * 2;
const wave = (t, speed, off = 0) => Math.sin(t * speed + off);

// Pfeil stands on his tip at 0, 1.75 high, and looks at us.
// What somebody can wear.
export function hat(toys, kind, color = "#ff3b3b") {
  const one = new Group();
  const tint = toys.paint(color, { rough: 0.3 });
  const dark = toys.paint("#17181d", { rough: 0.25 });
  const gold = toys.paint("#ffb52e", { metal: 1, rough: 0.14, light: 1.4 });
  if (kind === "top") one.add(toys.rod(0.5, 0.06, dark, [0, 0, 0]), toys.rod(0.3, 0.5, dark, [0, 0.27, 0]), toys.rod(0.31, 0.1, tint, [0, 0.08, 0]));
  if (kind === "cap")
    one.add(toys.ball(0.32, tint, [0, 0, 0], [1, 0.75, 1]), toys.brick(0.42, 0.5, 0.05, 0.18, tint, [0, 0, 0.36], [Math.PI / 2 - 0.12, 0, 0]));
  if (kind === "party")
    one.add(
      toys.turned(
        "cone",
        [
          [0.28, 0],
          [0, 0.72],
        ],
        tint,
      ),
      toys.ball(0.09, toys.paint("#ffffff"), [0, 0.72, 0]),
    );
  if (kind === "chef") one.add(toys.rod(0.27, 0.26, toys.paint("#ffffff"), [0, 0.1, 0]), toys.ball(0.36, toys.paint("#ffffff"), [0, 0.36, 0], [1, 0.62, 1]));
  if (kind === "crown") {
    one.add(
      toys.turned(
        "band",
        [
          [0.3, 0],
          [0.33, 0],
          [0.36, 0.24],
          [0.33, 0.24],
          [0.3, 0],
        ],
        toys.paint("#ffb52e", { metal: 1, rough: 0.14, light: 1.4, double: true }),
      ),
    );
    for (let n = 0; n < 6; n += 1) {
      const a = (n / 6) * TAU;
      one.add(
        toys.turned(
          "spike",
          [
            [0.1, 0],
            [0, 0.24],
          ],
          gold,
          [Math.sin(a) * 0.33, 0.2, Math.cos(a) * 0.33],
        ),
        toys.ball(0.05, tint, [Math.sin(a) * 0.35, 0.12, Math.cos(a) * 0.35]),
      );
    }
  }
  return one;
}

// `hair`, `face` and `hat` make him everybody's own.
export function pfeil(toys, { hair = "#ff3b3b", glasses = false, cheeks = true, face = "happy", hat: wears = null, skin: tone = "#f4f1ea" } = {}) {
  const one = new Group();
  const body = new Group();
  one.add(body);
  const skin = toys.paint(tone, { rough: 0.24, light: 0.75 });
  const dark = toys.paint("#17181d", { rough: 0.3 });
  const steel = toys.paint("#c9ced8", { metal: 1, rough: 0.18, light: 1.2 });
  const tint = toys.paint(hair, { rough: 0.3 });
  body.add(
    toys.turned(
      "tip",
      [
        [0, 0],
        [0.035, 0.1],
        [0.05, 0.34],
        [0.08, 0.36],
        [0.08, 0.4],
        [0, 0.4],
      ],
      steel,
    ),
    toys.turned(
      "body",
      [
        [0, 0.36],
        [0.12, 0.38],
        [0.24, 0.5],
        [0.33, 0.7],
        [0.36, 0.92],
        [0.32, 1.12],
        [0.2, 1.26],
        [0.1, 1.31],
        [0, 1.32],
      ],
      skin,
    ),
    toys.rod(0.075, 0.14, dark, [0, 1.36, 0]),
  );
  // The flight: four leaves, as on every dart.
  const leaf = (s) => {
    s.moveTo(0, 0);
    s.bezierCurveTo(0.3, 0.06, 0.4, 0.28, 0.3, 0.56);
    s.bezierCurveTo(0.2, 0.62, 0.06, 0.52, 0, 0.4);
    s.lineTo(0, 0);
  };
  const crest = new Group();
  crest.position.y = 1.38;
  for (const turn of [0.35, Math.PI - 0.35, Math.PI / 2 + 0.2, -Math.PI / 2 - 0.2])
    crest.add(toys.slab("leaf", 0.05, 0.02, leaf, tint, [0, 0, 0], [0, turn, 0]));
  body.add(crest);
  const eyes = toys.eyes(0.115, 0.27, { lid: skin });
  eyes.position.set(0, 0.98, 0.31);
  body.add(eyes);
  const smile = toys.ring(0.1, 0.022, dark, [0, 0.8, 0.335], [0.1, 0, Math.PI], Math.PI);
  const oh = toys.ball(0.07, dark, [0, 0.76, 0.33], [1, 1.25, 0.4]);
  oh.visible = false;
  body.add(smile, oh);
  if (face === "proud") smile.scale.set(0.13, 0.08, 0.1);
  if (face === "flat") smile.scale.set(0.09, 0.008, 0.1);
  if (wears) {
    const worn = hat(toys, wears, hair);
    worn.position.y = wears === "cap" ? 1.22 : 1.3;
    crest.visible = wears === "cap";
    body.add(worn);
    one.hat = worn;
  }
  if (cheeks) for (const side of [-1, 1]) body.add(toys.ball(0.055, toys.paint("#ff9d9d", { rough: 0.5 }), [side * 0.225, 0.82, 0.27], [1, 0.7, 0.4]));
  if (glasses) for (const side of [-1, 1]) body.add(toys.ring(0.14, 0.022, dark, [side * 0.135, 0.98, 0.4]));
  // Arms with a shoulder and a hand; at 0 they hang, at 1 they are up.
  const arms = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(side * 0.31, 0.88, 0);
    arm.add(toys.pill(0.045, 0.24, skin, [0, -0.16, 0]), toys.ball(0.075, skin, [0, -0.35, 0]));
    arm.side = side;
    body.add(arm);
    return arm;
  });
  // Somebody who sulks, until the mouth opens.
  one.sulk = (does = true) => {
    smile.position.set(0, does ? 0.71 : 0.8, does ? 0.345 : 0.335);
    smile.rotation.set(does ? -0.1 : 0.1, 0, does ? 0 : Math.PI);
  };
  one.body = body;
  one.crest = crest;
  one.eyes = eyes;
  one.arm = (n, up, front = 0) => arms[n].rotation.set(-front, 0, arms[n].side * (0.25 + up * 2.5));
  one.both = (up, front) => [0, 1].forEach((n) => one.arm(n, up, front));
  one.mouth = (open) => {
    oh.visible = open > 0.3;
    smile.visible = !oh.visible;
    oh.scale.set(0.07, 0.09 * Math.max(0.6, open), 0.03);
  };
  // Pressed flat by p, long and thin below 0.
  one.press = (p) => body.scale.set(1 + p * 0.45, 1 - p * 0.5, 1 + p * 0.45);
  one.both(0);
  return one;
}

export const wheel = (toys, r, at, color = "#22242c") => {
  const one = new Group();
  one.add(
    toys.ring(r * 0.78, r * 0.24, toys.paint(color, { rough: 0.55 })),
    toys.rod(r * 0.42, r * 0.3, toys.paint("#e8ebf0", { metal: 1, rough: 0.2 }), [0, 0, 0], [Math.PI / 2, 0, 0]),
  );
  for (let n = 0; n < 3; n += 1)
    one.add(toys.box(r * 1.3, r * 0.1, r * 0.1, toys.paint("#e8ebf0", { metal: 1, rough: 0.2 }), [0, 0, 0], [0, 0, (n * Math.PI) / 3]));
  one.position.set(...at);
  return one;
};

export function cloud(toys, size = 1) {
  const one = new Group();
  const white = toys.paint("#f4f6fb", { rough: 0.7, light: 0.6 });
  for (const [x, y, r] of [
    [-0.75, 0, 0.42],
    [-0.25, 0.2, 0.6],
    [0.35, 0.12, 0.52],
    [0.85, -0.04, 0.36],
    [0, -0.12, 0.5],
  ])
    one.add(toys.ball(r, white, [x, y, 0]));
  one.scale.setScalar(size);
  return one;
}

// A sign on a post, or a plate alone.
export function plate(toys, text, { w = 1.6, h = 0.9, color = "#ffffff", ink = "#14151b", post = 0, size = 0.56 } = {}) {
  const one = new Group();
  if (post) one.add(toys.rod(0.06, post, toys.paint("#9aa1ad", { metal: 1, rough: 0.3 }), [0, post / 2, -0.06]));
  one.add(toys.brick(w, h, 0.12, 0.14, toys.paint(color, { rough: 0.35 }), [0, post + h / 2, 0]));
  const sign = toys.sign(text, h * size, toys.paint(ink, { rough: 0.5 }), { deep: 0.06, edge: 0.01 });
  sign.position.set(0, post + h / 2, 0.09);
  one.add(sign);
  return one;
}

export function door(toys, color, number, { w = 1.7, h = 3 } = {}) {
  const one = new Group();
  const frame = toys.paint("#f2ead9", { rough: 0.5 });
  one.add(
    toys.box(0.18, h + 0.2, 0.3, frame, [-w / 2 - 0.09, h / 2, 0]),
    toys.box(0.18, h + 0.2, 0.3, frame, [w / 2 + 0.09, h / 2, 0]),
    toys.box(w + 0.36, 0.2, 0.3, frame, [0, h + 0.1, 0]),
  );
  one.add(toys.box(w, h, 0.05, toys.paint("#060608", { rough: 0.9 }), [0, h / 2, -0.12]));
  const leaf = new Group();
  leaf.position.set(-w / 2, 0, 0.04);
  leaf.add(toys.brick(w - 0.04, h - 0.04, 0.12, 0.06, toys.paint(color, { rough: 0.3 }), [w / 2, h / 2, 0]));
  leaf.add(toys.ball(0.09, toys.paint("#ffc94d", { metal: 1, rough: 0.2 }), [w - 0.22, h * 0.46, 0.12]));
  const sign = toys.sign(number, 0.5, toys.paint("#ffffff", { rough: 0.4 }));
  sign.position.set(w / 2, h * 0.76, 0.1);
  leaf.add(sign);
  one.add(leaf);
  one.leaf = leaf;
  return one;
}

export function balloon(toys, color, text) {
  const one = new Group();
  const skin = toys.paint(color, { rough: 0.12, light: 1.1 });
  one.skin = toys.turned(
    "balloon",
    [
      [0, -1.02],
      [0.1, -0.98],
      [0.5, -0.72],
      [0.9, -0.2],
      [0.98, 0.25],
      [0.8, 0.72],
      [0.45, 0.96],
      [0, 1.04],
    ],
    skin,
  );
  one.add(
    one.skin,
    toys.turned(
      "knot",
      [
        [0, -1.2],
        [0.14, -1.18],
        [0.05, -1.04],
        [0.06, -0.98],
        [0, -0.98],
      ],
      skin,
    ),
  );
  if (text) {
    const sign = toys.sign(text, 0.7, toys.paint("#ffffff", { rough: 0.4 }));
    sign.position.set(0, 0.2, 0.96);
    one.add(sign);
  }
  return one;
}

export const wedge = (s, w, h) => {
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(w / 2, h);
  s.lineTo(-w / 2, 0);
};
export function toaster(toys) {
  const chrome = toys.paint("#dfe4ea", { metal: 1, rough: 0.12, light: 1.5 });
  const dark = toys.paint("#17181d", { rough: 0.35 });
  const red = toys.paint("#e8332a", { rough: 0.22 });
  const one = new Group();
  one.add(
    toys.brick(2.5, 1.55, 1.3, 0.5, red, [0, 0.95, 0]),
    toys.brick(2.62, 0.3, 1.42, 0.14, chrome, [0, 0.28, 0]),
    toys.brick(1.9, 0.2, 0.86, 0.1, chrome, [0, 1.68, 0]),
    toys.box(1.7, 0.03, 0.2, dark, [0, 1.785, 0.2]),
    toys.box(1.7, 0.03, 0.2, dark, [0, 1.785, -0.2]),
    toys.box(0.08, 0.7, 0.12, dark, [1.26, 1.05, 0]),
    toys.rod(0.1, 0.12, dark, [-0.9, 0.08, 0.45]),
    toys.rod(0.1, 0.12, dark, [0.9, 0.08, 0.45]),
  );
  const lever = toys.brick(0.34, 0.16, 0.3, 0.07, chrome, [1.42, 0.8, 0]);
  const eyes = toys.eyes(0.25, 0.62, { lid: red });
  eyes.position.set(0, 1.14, 0.68);
  one.add(lever, eyes, toys.ring(0.22, 0.035, dark, [0, 0.8, 0.67], [0, 0, Math.PI], Math.PI));
  return { one, lever, eyes };
}

export function dog(toys, own) {
  const one = new Group();
  const fur = toys.paint("#d99a52", { rough: 0.5 });
  const dark = toys.paint("#17181d", { rough: 0.3 });
  const brown = toys.paint("#8a5526", { rough: 0.5 });
  const head = new Group();
  const eyes = toys.eyes(0.17, 0.46, { lid: fur });
  eyes.position.set(0, 0.2, 0.52);
  const ears = [-1, 1].map((side) => {
    const ear = toys.pill(0.17, 0.42, brown, [side * 0.62, 0.02, 0], [0, 0, side * 0.35]);
    head.add(ear);
    return ear;
  });
  const hero = pfeil(toys, own);
  hero.scale.setScalar(0.62);
  hero.position.set(-0.55, -0.28, 0.86);
  hero.rotation.z = -Math.PI / 2;
  head.add(
    toys.ball(0.66, fur, [0, 0.08, 0], [1, 0.95, 0.9]),
    toys.ball(0.36, toys.paint("#f3dcb8", { rough: 0.5 }), [0, -0.18, 0.5], [1, 0.78, 0.9]),
    toys.ball(0.12, dark, [0, -0.02, 0.84], [1.2, 0.85, 0.8]),
    eyes,
    hero,
  );
  head.position.set(0, 1.5, 0.75);
  const tail = new Group();
  tail.position.set(0, 1.15, -0.95);
  tail.add(toys.pill(0.09, 0.6, fur, [0, 0.35, 0]));
  const legs = [
    [-0.36, 0.55],
    [0.36, 0.55],
    [-0.36, -0.6],
    [0.36, -0.6],
  ].map(([x, z]) => {
    const leg = toys.pill(0.15, 0.4, fur, [x, 0.36, z]);
    one.add(leg);
    return leg;
  });
  one.add(toys.pill(0.52, 1, fur, [0, 0.95, -0.1], [Math.PI / 2, 0, 0]), toys.ring(0.42, 0.07, toys.paint("#ff3b3b"), [0, 1.22, 0.5], [1.1, 0, 0]), head, tail);
  return { one, head, eyes, ears, hero, tail, legs };
}

export function bull(toys) {
  const one = new Group();
  const brown = toys.paint("#6b3b1f", { rough: 0.45 });
  const horn = toys.paint("#f4ead2", { rough: 0.25 });
  const pink = toys.paint("#ff9db0", { rough: 0.3 });
  const dark = toys.paint("#17181d", { rough: 0.4 });
  const head = new Group();
  const eyes = toys.eyes(0.17, 0.52, { lid: brown });
  eyes.position.set(0, 0.24, 0.6);
  head.add(
    toys.ball(0.72, brown, [0, 0, 0], [1, 1.05, 0.9]),
    toys.ball(0.46, pink, [0, -0.42, 0.42], [1.1, 0.72, 0.7]),
    toys.ball(0.09, dark, [-0.18, -0.38, 0.72], [1, 1.2, 0.6]),
    toys.ball(0.09, dark, [0.18, -0.38, 0.72], [1, 1.2, 0.6]),
    toys.ring(0.17, 0.035, toys.paint("#ffc933", { metal: 1, rough: 0.15 }), [0, -0.62, 0.7]),
    eyes,
  );
  for (const side of [-1, 1]) {
    head.add(
      toys.turned(
        "horn2",
        [
          [0, 0.95],
          [0.07, 0.7],
          [0.14, 0.3],
          [0.16, 0],
          [0, 0],
        ],
        horn,
        [side * 0.56, 0.5, 0],
        [0.1, 0, side * -0.95],
      ),
    );
    head.add(toys.ball(0.2, brown, [side * 0.82, 0.2, 0], [1.5, 0.7, 0.6]));
  }
  head.position.set(0, 1.55, 1.25);
  const legs = [
    [-0.5, 0.75],
    [0.5, 0.75],
    [-0.5, -0.85],
    [0.5, -0.85],
  ].map(([x, z]) => {
    const leg = new Group();
    leg.position.set(x, 0.85, z);
    leg.add(toys.pill(0.2, 0.55, brown, [0, -0.35, 0]), toys.rod(0.21, 0.18, dark, [0, -0.76, 0]));
    one.add(leg);
    return leg;
  });
  one.add(toys.ball(1, brown, [0, 1.45, -0.1], [0.92, 0.85, 1.35]), head);
  return { one, head, eyes, legs };
}

export function snail(toys) {
  const one = new Group();
  const skin = toys.paint("#e2b070", { rough: 0.25 });
  const house = toys.paint("#a8552b", { rough: 0.2 });
  const stalks = [-1, 1].map((side) => {
    const stalk = new Group();
    stalk.position.set(1.25, 0.85, side * 0.2);
    stalk.add(toys.pill(0.06, 0.6, skin, [0, 0.3, 0]));
    one.add(stalk);
    return stalk;
  });
  const eyes = stalks.map((stalk) => {
    const eye = toys.eyes(0.17, 0.001, { lid: skin });
    eye.children[1].visible = false;
    eye.position.set(0, 0.7, 0.05);
    eye.rotation.y = 0.6;
    stalk.add(eye);
    return eye;
  });
  one.add(
    toys.pill(0.34, 2, skin, [0, 0.3, 0], [0, 0, Math.PI / 2]),
    toys.ball(0.42, skin, [1.15, 0.6, 0], [0.9, 1.1, 0.8]),
    toys.ball(0.95, house, [-0.25, 1.15, 0], [1, 1, 0.62]),
  );
  for (let n = 0; n < 3; n += 1) one.add(toys.ring(0.72 - n * 0.24, 0.07, toys.paint("#6e3216", { rough: 0.3 }), [-0.25, 1.15, 0.42 + n * 0.07]));
  return { one, stalks, eyes };
}

export function duck(toys) {
  const yellow = toys.paint("#ffd21f", { rough: 0.16, light: 1 });
  const bird = new Group();
  const eyes = toys.eyes(0.13, 0.36, { lid: yellow });
  eyes.position.set(0.08, 1.12, 0.36);
  bird.add(
    toys.ball(0.72, yellow, [-0.1, 0.35, 0], [1.2, 0.8, 0.95]),
    toys.ball(0.46, yellow, [0.05, 1, 0.1]),
    toys.brick(0.42, 0.14, 0.4, 0.07, toys.paint("#ff7a1a", { rough: 0.25 }), [0.06, 0.92, 0.58]),
    eyes,
    toys.ball(0.26, yellow, [-0.95, 0.62, 0], [1, 0.7, 0.8]),
  );
  return { one: bird, eyes };
}

export function chili(toys) {
  const red = toys.paint("#ff2412", { rough: 0.12, light: 1.1 });
  const one = new Group();
  const eyes = toys.eyes(0.15, 0.36, { lid: red });
  eyes.position.set(0, 1.45, 0.42);
  const shades = new Group();
  const dark = toys.paint("#101116", { rough: 0.05, light: 1.8 });
  shades.add(
    toys.brick(0.42, 0.26, 0.08, 0.1, dark, [-0.24, 0, 0]),
    toys.brick(0.42, 0.26, 0.08, 0.1, dark, [0.24, 0, 0]),
    toys.box(0.2, 0.05, 0.05, dark, [0, 0.05, 0]),
  );
  shades.position.set(0, 1.45, 0.62);
  one.add(
    toys.turned(
      "chili",
      [
        [0, 0],
        [0.12, 0.16],
        [0.3, 0.6],
        [0.46, 1.2],
        [0.5, 1.6],
        [0.36, 1.95],
        [0, 2.02],
      ],
      red,
    ),
    toys.turned(
      "stem",
      [
        [0.3, 0],
        [0.12, 0.1],
        [0.07, 0.4],
        [0, 0.42],
      ],
      toys.paint("#2fa34a"),
      [0, 1.95, 0],
      [0, 0, 0.2],
    ),
    eyes,
    shades,
    toys.ring(0.14, 0.026, dark, [0, 1.12, 0.46], [0, 0, Math.PI], Math.PI),
  );
  one.shades = shades;
  one.eyes = eyes;
  return one;
}

export function twenty(toys, color) {
  const dark = toys.paint("#17181d", { rough: 0.35 });
  const one = new Group();
  const skin = toys.paint(color, { rough: 0.22 });
  const body = new Group();
  const sign = toys.sign("20", 0.92, toys.paint("#17181d", { rough: 0.4 }));
  sign.position.set(0, 0.24, 0.26);
  const eyes = toys.eyes(0.13, 0.36, { lid: skin });
  eyes.position.set(0, -0.42, 0.24);
  body.add(toys.rod(0.98, 0.42, skin, [0, 0, 0], [Math.PI / 2, 0, 0]), sign, eyes, toys.ring(0.13, 0.024, dark, [0, -0.6, 0.24], [0, 0, Math.PI], Math.PI));
  body.position.y = 1.55;
  const legs = [-1, 1].map((side) => {
    const leg = new Group();
    leg.position.set(side * 0.4, -0.86, 0);
    leg.add(toys.pill(0.07, 0.42, dark, [0, -0.24, 0]), toys.ball(0.17, dark, [0, -0.52, 0.07], [1, 0.62, 1.5]));
    body.add(leg);
    return leg;
  });
  const arms = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(side * 0.94, 0, 0);
    arm.add(toys.pill(0.06, 0.4, dark, [side * 0.26, 0, 0], [0, 0, Math.PI / 2]), toys.ball(0.13, toys.paint("#ffffff"), [side * 0.56, 0, 0]));
    body.add(arm);
    return arm;
  });
  one.add(body);
  return { one, body, legs, arms, eyes };
}

export function turtle(toys, { rocket = false } = {}) {
  const one = new Group();
  const green = toys.paint("#5fae3f", { rough: 0.35 });
  const shell = toys.paint("#2e7d4f", { rough: 0.2 });
  const head = new Group();
  const eyes = toys.eyes(0.15, 0.36, { lid: green });
  eyes.position.set(0.2, 0.22, 0);
  eyes.rotation.y = Math.PI / 2 - 0.5;
  head.add(toys.ball(0.34, green, [0, 0, 0], [1.1, 0.95, 1]), eyes);
  head.position.set(1.35, 0.72, 0);
  const feet = [
    [-0.7, 0.55],
    [0.7, 0.55],
    [-0.7, -0.55],
    [0.7, -0.55],
  ].map(([x, z]) => toys.ball(0.24, green, [x, 0.2, z], [1, 0.85, 1]));
  one.add(toys.ball(1, shell, [0, 0.42, 0], [1.15, 0.85, 0.95]), toys.ring(1.04, 0.1, green, [0, 0.42, 0], [Math.PI / 2, 0, 0]), head, ...feet);
  if (rocket)
    one.add(
      toys.pill(0.28, 1.4, toys.paint("#e9edf4", { rough: 0.2 }), [-0.2, 1.5, 0], [0, 0, Math.PI / 2]),
      toys.turned(
        "nose",
        [
          [0.28, 0],
          [0.2, 0.3],
          [0, 0.6],
        ],
        toys.paint("#ff3b3b"),
        [0.72, 1.5, 0],
        [0, 0, -Math.PI / 2],
      ),
    );
  return {
    one,
    move(t, shock = 0) {
      feet.forEach((foot, n) => (foot.position.x = (n % 2 ? 0.7 : -0.7) + wave(t, 6, n * 1.6) * 0.12));
      head.position.y = 0.72 + wave(t, 3) * 0.04;
      head.rotation.y = shock * 0.9;
      eyes.shut(0.45 - shock * 0.45);
    },
  };
}

export { rounded, TAU };
