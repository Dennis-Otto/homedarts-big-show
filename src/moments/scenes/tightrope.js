/*
 * The last life of somebody holds for one more round: a heart with a helmet goes over a rope, and below it waits a shark with a
 * napkin. The second time there are two of them, and both have manners. The third time the table is laid.
 */
import { Group, SphereGeometry } from "three";
import { bubble, placard } from "../../engine/signs.js";
import { Water } from "../../engine/water.js";
import { hit, into, mix, out, smooth, span } from "../kit.js";

const FOV = 28;
const HALF = Math.tan((FOV * Math.PI) / 360);
const { sin, cos, PI, abs, atan2, hypot, max } = Math;
const LARGE = 1.15;

// A heart on two legs, its feet at 0.
function life(toys) {
  const one = new Group();
  const red = toys.paint("#ff2d46", { rough: 0.16, light: 1.1, glow: 0.12 });
  const dark = toys.paint("#17181d", { rough: 0.3 });
  const yellow = toys.paint("#ffc21a", { rough: 0.18, light: 1 });
  const shape = (s) => {
    s.moveTo(0, 0.26);
    s.bezierCurveTo(-0.4, 0.52, -0.6, 0.74, -0.5, 0.98);
    s.bezierCurveTo(-0.4, 1.2, -0.12, 1.16, 0, 0.96);
    s.bezierCurveTo(0.12, 1.16, 0.4, 1.2, 0.5, 0.98);
    s.bezierCurveTo(0.6, 0.74, 0.4, 0.52, 0, 0.26);
  };
  const body = new Group();
  const legs = [-1, 1].map((side) => {
    const leg = new Group();
    leg.position.set(side * 0.13, 0.42, 0);
    leg.add(toys.pill(0.035, 0.3, dark, [0, -0.2, 0]), toys.ball(0.085, dark, [0, -0.38, 0.05], [0.9, 0.6, 1.5]));
    one.add(leg);
    return leg;
  });
  const eyes = toys.eyes(0.11, 0.27, { lid: red });
  eyes.position.set(0, 0.82, 0.24);
  const smile = toys.ring(0.09, 0.02, dark, [0, 0.63, 0.29], [0.1, 0, PI], PI);
  const oh = toys.ball(0.07, dark, [0, 0.6, 0.27], [1, 1.2, 0.4]);
  const helmet = new Group();
  helmet.position.set(0, 1.06, 0);
  const spike = [
    [0, 0],
    [0.09, 0.02],
    [0, 0.34],
  ];
  const tooth = toys.turned("tooth of a shark", spike, toys.paint("#ffffff", { rough: 0.2 }), [0.2, 0.52, 0.12], [0.3, 0, 2.7]);
  tooth.visible = false;
  helmet.add(
    toys.ball(0.36, yellow, [0, 0.04, 0], [1, 0.82, 0.86]),
    toys.rod(0.45, 0.05, yellow, [0, -0.02, 0.04]),
    toys.brick(0.13, 0.24, 0.62, 0.06, yellow, [0, 0.24, 0]),
    tooth,
  );
  body.add(toys.slab("a life", 0.46, 0.13, shape, red), eyes, smile, oh, helmet);
  one.add(body);
  one.mouth = (open) => {
    oh.visible = open;
    smile.visible = !open;
  };
  one.mouth(false);
  return Object.assign(one, { body, legs, eyes, helmet, tooth });
}

// Its mouth is at 0, and it stands upright in the water, as a guest does.
function shark(toys) {
  const one = new Group();
  const blue = toys.paint("#4f86c6", { rough: 0.22, light: 1 });
  const white = toys.paint("#f3f7fc", { rough: 0.3 });
  const maw = toys.paint("#7a1230", { rough: 0.5 });
  const tooth = toys.paint("#ffffff", { rough: 0.15 });
  const spike = [
    [0.075, 0],
    [0.055, 0.06],
    [0, 0.2],
  ];
  const skin = [
    [0, -4.6],
    [0.55, -4.2],
    [0.76, -3],
    [0.9, -1.6],
    [0.9, -0.6],
    [0.84, 0.1],
    [0.7, 0.62],
    [0.44, 0.96],
    [0.2, 1.1],
    [0, 1.14],
  ];
  one.add(toys.turned("shark", skin, blue), toys.ball(1, white, [0, -2.1, 0.3], [0.7, 1.75, 0.72]), toys.ball(0.56, blue, [0, 0.62, 0.5], [1.08, 0.5, 0.98]));
  const mouth = new Group();
  mouth.position.set(0, 0.02, 0.56);
  const hole = toys.ball(0.6, maw, [0, 0, 0]);
  const tongue = toys.ball(0.3, toys.paint("#ff6f8d", { rough: 0.3 }), [0, 0, 0.16], [1, 0.4, 0.9]);
  mouth.add(hole, tongue);
  const rows = [1, -1].map((side) => {
    const row = new Group();
    for (let n = -3; n <= (side > 0 ? 3 : 2); n += 1) {
      const turn = (n + (side < 0 ? 0.5 : 0)) * 0.36;
      row.add(toys.turned("spike of a shark", spike, tooth, [sin(turn) * 0.62, 0, cos(turn) * 0.5], [side > 0 ? PI : 0, 0, 0]));
    }
    // The lip that they grow out of.
    row.add(toys.ring(0.6, 0.075, side > 0 ? blue : white, [0, side * 0.03, -0.06], [PI / 2, 0, 0], PI));
    mouth.add(row);
    return row;
  });
  const eyes = toys.eyes(0.19, 0.74, { lid: blue });
  eyes.position.set(0, 0.92, 0.52);
  const cloth = (s) => {
    s.moveTo(-0.5, 0);
    s.lineTo(0.5, 0);
    s.lineTo(0, -0.95);
    s.lineTo(-0.5, 0);
  };
  const napkin = new Group();
  napkin.position.set(0, -0.72, 1.02);
  napkin.add(toys.slab("napkin", 0.05, 0.015, cloth, toys.paint("#ffffff", { rough: 0.6 })));
  for (const [y, wide] of [
    [-0.16, 0.76],
    [-0.44, 0.46],
  ])
    napkin.add(toys.box(wide, 0.1, 0.07, toys.paint("#ff3b3b", { rough: 0.6 }), [0, y, 0]));
  const fins = [-1, 1].map((side) => {
    const fin = new Group();
    fin.position.set(side * 0.78, -0.95, 0.3);
    fin.add(toys.ball(0.55, blue, [side * 0.42, -0.1, 0], [1, 0.4, 0.3]));
    one.add(fin);
    return fin;
  });
  one.add(mouth, eyes, napkin);
  // From 0, where it grins, to 1.
  one.open = (much) => {
    const high = 0.05 + 0.52 * much;
    mouth.position.y = 0.02 - 0.16 * much;
    hole.scale.set(0.6, 1.14 * high, 0.3);
    rows[0].position.y = high;
    rows[1].position.y = -high;
    tongue.visible = much > 0.35;
    tongue.position.y = -high * 0.55;
  };
  one.fin = (n, up) => (fins[n].rotation.z = (n ? 1 : -1) * up);
  one.open(0);
  return Object.assign(one, { eyes });
}

function finOf(toys) {
  const shape = (s) => {
    s.moveTo(-0.6, -0.5);
    s.bezierCurveTo(-0.45, 0.2, -0.1, 0.62, 0.42, 0.72);
    s.bezierCurveTo(0.22, 0.3, 0.26, -0.1, 0.5, -0.5);
    s.lineTo(-0.6, -0.5);
  };
  return toys.slab("fin of a shark", 0.16, 0.05, shape, toys.paint("#4f86c6", { rough: 0.22 }));
}

function splash(toys) {
  const one = new Group();
  const wet = toys.paint("#c9f1ff", { rough: 0.1, light: 1.3, glow: 0.25 });
  const drops = Array.from({ length: 15 }, (_, n) => {
    const drop = toys.ball(0.09 + 0.036 * ((n * 7) % 5), wet);
    one.add(drop);
    return { drop, side: ((n * 11) % 15) / 7 - 1, high: 3 + ((n * 5) % 7) * 0.45, far: ((n * 3) % 5) / 5 };
  });
  one.at = (t) => {
    one.visible = t > 0 && t < 1.2;
    for (const { drop, side, high, far } of drops) drop.position.set(side * (0.6 + t * 2.2), high * t - 5.2 * t * t, 0.4 + far * t);
  };
  one.at(-1);
  return one;
}

const pops = (t, at) => max(0.01, out(t, at, at + 0.22, 2) * (1 + 0.12 * hit(t, at + 0.2, 9)));

export function tightrope({ d, toys, all, up, round, say }) {
  const water = new Water(2 * HALF * d.wide, 2 * HALF);
  water.mesh.position.z = -1;
  d.stage.near.add(water.mesh);
  const level = 0.25;
  const [middle, away] = up ? [0.2, 12.6] : [-0.24, 12.4];
  const Z = 1.2;
  // Where the line of the water is, as deep in the hall as the rope.
  const sea = middle + (level - 0.5) * 2 * (away - Z) * HALF;
  const [end, top] = up ? [1.62, 0.15] : [4.3, 0.75];
  const size = up ? 0.78 : 1;
  const white = toys.paint("#ffffff", { rough: 0.35 });
  const posts = [-1, 1].map((side) => {
    const post = new Group();
    post.add(toys.rod(0.13, 3.6, toys.paint("#c98a4b", { rough: 0.5 }), [0, -1.7, 0]), toys.ball(0.19, toys.paint("#ff3b3b", { rough: 0.2 }), [0, 0.18, 0]));
    for (let n = 0; n < 4; n += 1) post.add(toys.rod(0.137, 0.2, white, [0, -0.35 - n * 0.55, 0]));
    post.position.set(side * end, top, Z);
    return post;
  });
  const halves = [-1, 1].map(() => toys.rod(0.035, 1, toys.paint("#f0d9a8", { rough: 0.8, glow: 0.1 })));
  const between = (half, x1, y1, x2, y2) => {
    half.position.set((x1 + x2) / 2, (y1 + y2) / 2, Z);
    half.rotation.z = -atan2(x2 - x1, y2 - y1);
    half.scale.y = hypot(x2 - x1, y2 - y1);
  };
  const heart = life(toys);
  heart.scale.setScalar(size);
  const pole = new Group();
  const long = up ? 1.7 : 3;
  pole.add(toys.rod(0.035, long, toys.paint("#e2a55f", { rough: 0.4 }), [0, 0, 0], [0, 0, PI / 2]));
  for (const side of [-1, 1]) pole.add(toys.ball(0.09, white, [(side * long) / 2, 0, 0]));
  const wets = [splash(toys), splash(toys)];
  all.add(...posts, ...halves, heart, pole, ...wets);
  const seen = [...[...posts, ...halves, ...wets, pole].map((one) => [one]), [heart, up ? 1.2 : 0.6]];

  // How deep the rope hangs under somebody who stands there.
  const sag = (x) => top - 0.26 * (1 - (x / end) ** 2);
  const stand = (x) => {
    heart.position.set(x, sag(x), Z);
    pole.position.set(x, sag(x) + 0.52 * size, Z + 0.38 * size);
    between(halves[0], -end, top, x, sag(x));
    between(halves[1], x, sag(x), end, top);
  };
  // From the post to the middle, with less and less hope.
  const walk = (t, until) => {
    const share = smooth(t, 0.05, until);
    stand(mix(-end + 0.35, 0, share));
    heart.rotation.z = (0.09 + 0.1 * share) * sin(t * 6.2) * (t < until ? 1 : 0.35);
    pole.rotation.z = -heart.rotation.z * 1.6;
    const steps = t < until ? sin(t * 9) : 0;
    heart.legs.forEach((leg, n) => (leg.position.y = 0.42 + max(0, steps * (n ? 1 : -1)) * 0.12));
    heart.body.rotation.y = mix(0.55, 0, smooth(t, until - 0.2, until + 0.1));
  };
  const add = (one, ...when) => {
    all.add(one);
    seen.push([one, ...when]);
    return one;
  };
  const steps = (...times) => times.map((at) => [at, "tick", { volume: 0.6 }]);
  const act = [oneShark, twoSharks, theTable][round - 1]();

  // One bite, and only the pole stays outside.
  function oneShark() {
    const [DIVE, JUMP, SNAP, STOPS, SLIPS, ORDERS] = [1.75, 2.25, 2.5, 3.7, 4.05, 4.95];
    const fin = add(finOf(toys));
    const guest = add(shark(toys));
    const says = add(bubble(toys, say("tightrope_1"), { w: up ? 1.6 : 3.1, h: up ? 0.85 : 1.4, lean: 0.75 }), ORDERS + 0.5);
    const bite = sag(0) + 0.62 * size;
    const [tall, deep] = [size * LARGE, sea - 2];
    return {
      long: 7.1,
      sounds: [
        [0.15, "water", { volume: 0.5 }],
        ...steps(0.5, 0.85, 1.2, 1.5),
        [0.9, "rise", { volume: 0.7 }],
        [JUMP, "whoosh"],
        [SNAP, "thud"],
        [SNAP, "knock", { volume: 0.7 }],
        [SNAP + 0.5, "squeak", { volume: 0.4 }],
        [SLIPS, "down", { volume: 0.7 }],
        [ORDERS, "pop"],
        [ORDERS + 0.35, "laugh"],
      ],
      at(t) {
        walk(t, 1.7);
        fin.position.set(mix(end + 1.4, 0.1, smooth(t, 0.2, DIVE)), sea + 0.12 + 0.06 * sin(t * 5) - into(t, DIVE, DIVE + 0.25) * 1.6, Z + 0.7);
        fin.visible = t < DIVE + 0.3;
        if (t < SLIPS + 0.62) {
          const jumps = out(t, JUMP, SNAP, 2);
          const slips = into(t, SLIPS, SLIPS + 0.6, 2);
          const bitten = t > SNAP ? 1 : 0;
          guest.position.set(0.05 * sin(t * 3) * bitten, mix(deep, bite, jumps) - slips * (bite - deep), Z - 0.62 * tall);
          const press = hit(t, SNAP, 6) * cos((t - SNAP) * 22) * 0.16;
          guest.scale.set(tall * (1 + press), tall * (1 - press + slips * 0.08), tall);
          guest.rotation.z = bitten * 0.09 * sin((t - SNAP) * 4);
          // It has it. It chews. It stops.
          const chews = t > SNAP + 0.35 && t < STOPS - 0.35;
          const open = bitten ? smooth(t, STOPS, STOPS + 0.12) * 0.95 : 1.15 * (1 - span(t, SNAP - 0.05, SNAP));
          guest.open(open + (chews ? 0.12 * abs(sin(t * 11)) : 0));
          guest.eyes.look(chews ? 0.5 * sin(t * 6) : 0, t < SNAP ? 0.3 : t > STOPS - 0.2 ? -0.7 : 0);
          guest.eyes.shut(chews ? 0.4 : 0);
          for (const n of [0, 1]) guest.fin(n, 0.4 + jumps * 0.6 - slips);
        } else {
          const back = out(t, ORDERS - 0.25, ORDERS + 0.15, 2);
          guest.scale.setScalar(tall);
          guest.rotation.z = 0;
          guest.position.set(up ? -0.82 : -2.35, mix(deep, up ? -0.95 : -0.3, back) + 0.05 * sin(t * 3), Z);
          guest.open(0.16 + (t > ORDERS && t < ORDERS + 1.1 ? 0.14 * abs(sin((t - ORDERS) * 9)) : 0));
          guest.eyes.look(0.4, t > ORDERS + 1.2 ? 0.5 : 0);
          guest.eyes.shut(0.42, -0.25);
          guest.fin(0, 0.15);
          guest.fin(1, back * 0.5);
        }
        heart.visible = t < SNAP || t >= STOPS;
        heart.mouth(t > 1.55 && t < SLIPS + 0.8);
        heart.eyes.look(t > ORDERS ? -0.6 : 0, t > 1 && t < SNAP ? -0.8 : t > ORDERS ? -0.5 : 0);
        heart.tooth.visible = t > SNAP;
        if (t > STOPS) {
          heart.rotation.z = 0.12 * sin(t * 26) * hit(t, STOPS, 1.6);
          pole.rotation.z = -heart.rotation.z;
        }
        says.visible = t > ORDERS;
        says.scale.setScalar(pops(t, ORDERS));
        says.position.set(up ? 0.12 : -1, up ? -1.3 : -1.4, Z + 1.7);
        wets[0].at(t < ORDERS - 0.2 ? t - JUMP : t - ORDERS + 0.2);
        wets[0].position.set(t < ORDERS - 0.2 ? 0 : guest.position.x, sea, Z);
        return { shake: hit(t, SNAP, 7) * 0.9, title: t > SNAP && t < SLIPS + 0.1 ? { text: say("tightrope_snap"), color: "#ffc21a" } : null };
      },
    };
  }

  // They stop in the air, with their mouths open.
  function twoSharks() {
    const [JUMP, STOP, FIRST, SECOND, LEAVES, FALLS] = [1.85, 2.2, 3, 4, 5.1, 6.1];
    const side = up ? 0.95 : 1.75;
    const high = up ? -0.5 : 0.35;
    const guests = [-1, 1].map((n) => {
      const one = add(shark(toys), STOP, FALLS);
      one.scale.setScalar(size * (up ? 0.72 : 1));
      one.side = n;
      return one;
    });
    const fins = [add(finOf(toys)), add(finOf(toys))];
    const signs = [
      add(bubble(toys, say("tightrope_2"), { w: up ? 1.5 : 2.3, h: up ? 0.5 : 0.75, lean: up ? 0.1 : -0.5 }), FIRST + 0.3),
      add(bubble(toys, say("tightrope_2_too"), { w: up ? 1.7 : 2.4, h: up ? 0.8 : 1.15, lean: up ? -0.15 : 0.5 }), SECOND + 0.3),
    ];
    return {
      long: 6.9,
      low: 0,
      sounds: [
        [0.15, "water", { volume: 0.5 }],
        [0.6, "rise", { volume: 0.7 }],
        ...steps(0.5, 0.95, 1.3),
        [JUMP, "whoosh"],
        [STOP + 0.35, "boing", { volume: 0.5 }],
        [FIRST, "pop"],
        [SECOND, "pop"],
        [SECOND + 0.5, "laugh", { volume: 0.8 }],
        ...steps(LEAVES + 0.1, LEAVES + 0.4, LEAVES + 0.7),
        [FALLS + 0.3, "splat"],
      ],
      at(t) {
        walk(t, 1.6);
        if (t > LEAVES) {
          // On tiptoe, while the two are still so polite.
          stand(smooth(t, LEAVES, FALLS + 0.5) * (end - 0.45));
          heart.position.y += abs(sin(t * 12)) * 0.05;
          heart.body.rotation.y = 0.8 * smooth(t, LEAVES, LEAVES + 0.2);
        }
        heart.eyes.look(t < STOP ? 0 : t < FIRST ? 0.8 * sin((t - STOP) * 8) : t < SECOND ? -0.7 : t < LEAVES ? 0.7 : 0.5, t < STOP ? -0.7 : 0);
        heart.mouth(t > 1.5 && t < LEAVES);
        const jumps = out(t, JUMP, STOP, 2);
        const falls = into(t, FALLS, FALLS + 0.45, 2);
        guests.forEach((one, n) => {
          const talks = n ? t > SECOND && t < SECOND + 0.8 : t > FIRST && t < FIRST + 0.6;
          one.position.set(one.side * side, mix(sea - 2.2, high, jumps) + 0.05 * sin(t * 5 + n) - falls * 3.4, Z - 0.2);
          one.rotation.z = one.side * (0.24 * jumps * (1 - smooth(t, STOP + 0.4, STOP + 0.7)) + (talks ? 0.05 * sin(t * 12) : 0));
          one.rotation.y = -one.side * 0.35 * smooth(t, STOP + 0.2, STOP + 0.5) * (1 - span(t, FALLS - 0.35, FALLS - 0.2));
          const wide = 1.1 * (1 - span(t, STOP + 0.35, STOP + 0.45)) + 0.8 * span(t, FALLS - 0.25, FALLS - 0.1);
          one.open(wide + (talks ? 0.3 * abs(sin(t * 14)) : 0));
          // First at each other, then at the empty rope, and at us.
          one.eyes.look(t > STOP + 0.2 && t < FALLS - 0.6 ? -one.side * 0.8 : 0, t > FALLS - 0.6 && t < FALLS - 0.3 ? 0.4 : 0);
          one.eyes.shut(t > STOP + 0.6 && t < FALLS - 0.6 ? 0.25 : 0);
          one.fin(n, 0.5 + (talks ? 0.5 : 0));
          one.fin(1 - n, 0.5 + (talks ? 0.9 : 0));
          const fin = fins[n];
          fin.position.set(one.side * mix(end + 1.2, side, smooth(t, 0.2, 1.5)), sea + 0.12 + 0.06 * sin(t * 5 + n) - into(t, 1.55, 1.8) * 1.6, Z + 0.7);
          fin.rotation.y = n ? 0 : PI;
          fin.visible = t < 1.85;
          wets[n].at(t < FALLS ? t - JUMP : t - FALLS - 0.3);
          wets[n].position.set(one.side * side, sea, Z + 0.5);
          const [sign, when] = [signs[n], [FIRST, SECOND][n]];
          sign.visible = t > when && t < (up && !n ? SECOND : FALLS);
          sign.scale.setScalar(pops(t, when));
          sign.position.set(one.side * side * (up ? 0.62 : 1.05), high + (up ? 1.6 : 1.15), Z + 1);
        });
        return {};
      },
    };
  }

  // The rope breaks right above the plate, and what is under the cover afterwards has changed its trade.
  function theTable() {
    const [BREAKS, LANDS, COVER, LIFTS] = [1.65, 2.05, 2.55, 3.95];
    const side = up ? 1.02 : 2.55;
    const steel = toys.paint("#e3e8ef", { metal: 1, rough: 0.12, light: 1.4 });
    const red = toys.paint("#ff3b3b", { rough: 0.5 });
    const gold = toys.paint("#ffb52e", { metal: 1, rough: 0.15 });
    const ground = sea + (up ? 0.8 : 0.95);
    const near = Z + 0.7;
    const dish = near - 0.45;
    const guests = [-1, 1].map((n) => {
      const one = add(shark(toys));
      one.scale.setScalar(size * (up ? 0.62 : 0.9));
      one.side = n;
      const [fork, knife] = [new Group(), new Group()];
      fork.add(toys.rod(0.05, 0.9, steel, [0, 0.2, 0]), toys.box(0.34, 0.07, 0.06, steel, [0, 0.66, 0]));
      for (const x of [-0.14, 0, 0.14]) fork.add(toys.rod(0.035, 0.34, steel, [x, 0.84, 0]));
      knife.add(toys.rod(0.06, 0.5, steel, [0, 0, 0]), toys.brick(0.2, 0.75, 0.05, 0.09, steel, [0.03, 0.6, 0]));
      fork.position.set(-1.25, 0, 0.75);
      knife.position.set(1.25, 0, 0.75);
      one.add(fork, knife);
      one.tools = [fork, knife];
      return one;
    });
    const table = add(new Group());
    const [wide, many] = up ? [2.9, 6] : [7, 14];
    table.add(toys.brick(wide, 1.5, 0.3, 0.1, white, [0, -0.86, 0]), toys.brick(wide, 0.16, 1.5, 0.07, white, [0, -0.1, -0.3]));
    for (let n = 0; n < many; n += 1) table.add(toys.box((wide / many) * 0.5, 0.17, 0.32, red, [(wide / many) * (n + 0.5) - wide / 2, -0.26, 0]));
    table.add(
      toys.rod(0.95 * size, 0.07, toys.paint("#fdfdfd", { rough: 0.12, light: 1.2 }), [0, 0.03, -0.45], undefined, 1.05 * size),
      toys.ring(0.72 * size, 0.03, gold, [0, 0.075, -0.45], [PI / 2, 0, 0]),
    );
    table.position.set(0, ground, near);
    const menu = placard(toys, say("tightrope_menu"), { w: up ? 2.3 : 3.6, h: up ? 0.36 : 0.42, frame: null, color: "#1f2a24", inks: ["#ffe9b0"] });
    menu.position.set(0, -0.55, 0.24);
    table.add(menu);
    const cover = add(new Group());
    const half = toys.keep("cover of a dish", () => new SphereGeometry(1, 36, 14, 0, PI * 2, 0, PI / 2));
    const dome = toys.mesh(half, steel, [0, 0, 0], undefined, [0.92 * size, 1.5 * size, 0.92 * size]);
    cover.add(dome, toys.ball(0.13, gold, [0, 1.6 * size, 0]), toys.ring(0.92 * size, 0.06, steel, [0, 0.03, 0], [PI / 2, 0, 0]));
    const closed = add(placard(toys, say("tightrope_3"), { w: up ? 2.2 : 3.1, h: up ? 0.95 : 1.25 }), LIFTS + 0.4);
    const hat = new Group();
    hat.add(toys.rod(0.27, 0.26, white, [0, 0.1, 0]), toys.ball(0.36, white, [0, 0.36, 0], [1, 0.62, 1]));
    hat.position.set(0, 1.06, 0);
    heart.body.add(hat);
    const plate = ground + 0.07;
    return {
      long: 7,
      low: 0,
      sounds: [
        [0.15, "water", { volume: 0.4 }],
        [0.3, "rattle", { volume: 0.7 }],
        [1, "rattle", { volume: 0.7 }],
        [BREAKS, "boing"],
        [LANDS, "clink", { volume: 0.8 }],
        [COVER, "bell", { volume: 0.7 }],
        [COVER + 0.1, "drum", { volume: 0.7 }],
        [LIFTS, "ding2"],
        [LIFTS + 0.45, "pop"],
        [LIFTS + 0.75, "aww", { volume: 0.7 }],
        [LIFTS + 1.1, "laugh", { volume: 0.8 }],
      ],
      at(t) {
        walk(Math.min(t, BREAKS), 1.5);
        heart.scale.setScalar(size);
        if (t > BREAKS) {
          const falls = into(t, BREAKS + 0.05, LANDS, 2);
          const from = sag(0);
          heart.rotation.z = 0;
          heart.position.set(0, mix(from, plate, falls), mix(Z, dish, falls));
          const press = 0.2 * hit(t, LANDS, 7) * cos((t - LANDS) * 24);
          heart.scale.set(size * (1 + press), size * (1 - press), size * (1 + press));
          const gone = span(t, BREAKS, BREAKS + 1.1);
          pole.position.set(gone * (up ? 1.5 : 3.4), from + 0.5 * size + 1.6 * gone - 5 * gone * gone, Z + 0.4);
          pole.rotation.z = -gone * 5;
          // The ends of the rope swing down to their posts.
          const swing = 1.35 * (1 - hit(t, BREAKS, 5) * cos((t - BREAKS) * 7));
          halves.forEach((half, n) => {
            const way = n ? 1 : -1;
            between(half, way * end, top, way * (end - cos(swing) * end * 0.8), top - sin(swing) * end * 0.8);
          });
        }
        pole.visible = t < BREAKS + 1.1;
        const lifts = into(t, LIFTS, LIFTS + 0.7, 2);
        const down = into(t, COVER - 0.35, COVER, 2);
        cover.visible = t > COVER - 0.35 && t < LIFTS + 0.7;
        // Somebody knocks from inside.
        const knocks = t > COVER + 0.4 && t < LIFTS ? 0.05 * sin(t * 40) * hit((t * 1.6) % 1, 0, 5) : 0;
        cover.position.set(lifts * (up ? 1.6 : 2.2), plate + (1 - down) * 4.5 + lifts * 4 + hit(t, COVER, 8) * 0.06, dish);
        cover.rotation.z = knocks - lifts * 0.9;
        const cook = t > COVER + 0.05;
        hat.visible = cook;
        heart.helmet.visible = !cook;
        heart.visible = t < COVER || t > LIFTS + 0.02;
        heart.mouth(t > 1.3 && !cook);
        heart.eyes.look(0, t > 1 && t < BREAKS ? -0.8 : 0);
        heart.eyes.shut(cook ? 0.35 : 0);
        closed.visible = t > LIFTS + 0.4;
        closed.scale.setScalar(pops(t, LIFTS + 0.4));
        closed.position.set(0, plate + (up ? 1.87 + 0.5 : 2.4), near + 0.1);
        closed.rotation.z = -0.03 + 0.02 * sin(t * 3);
        const sad = smooth(t, LIFTS + 0.7, LIFTS + 0.9);
        guests.forEach((one, n) => {
          const beats = t < BREAKS ? 7 : t > LANDS && t < COVER ? 12 : 0;
          const beat = abs(sin(t * beats + n * 0.8));
          one.position.set(one.side * side, ground + (up ? 0.63 : 0.85) + 0.04 * sin(t * 3 + n) - sad * 0.18, Z - 0.6);
          one.rotation.y = -one.side * 0.35;
          one.open(mix(0.12 + (beats ? 0.12 * beat : 0) + (t > LANDS ? 0.3 : 0), 1, sad));
          one.eyes.look(-one.side * 0.6 * (1 - sad), t < BREAKS ? 0.4 : sad ? 0 : -0.3);
          one.eyes.shut(0, sad * -0.3);
          one.tools.forEach((tool, k) => {
            tool.position.y = -0.95 + (beats ? 0.28 * (k ? beat : 1 - beat) : 0) - sad * 0.5;
            tool.rotation.z = (k ? -1 : 1) * sad * 0.9;
          });
          for (const k of [0, 1]) one.fin(k, 0.2);
        });
        return { shake: hit(t, COVER, 8) * 0.4 };
      },
    };
  }

  return {
    long: act.long,
    low: act.low,
    seen,
    sounds: act.sounds,
    at(t) {
      const { uniforms } = water;
      uniforms.level.value = level * smooth(t, -0.4, 0.4) - 0.05;
      uniforms.time.value = t;
      uniforms.slosh.value = 0.03 * sin(t * 2.6);
      return { fov: FOV, ...act.at(t) };
    },
    end: () => water.destroy(),
  };
}
