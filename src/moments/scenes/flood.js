/*
 * Too much again, and again, and again: the hall fills up. A fish with glasses comes by and finds that it is too deep. The second time
 * there comes a duck that is as large as the board, and the third time a submarine looks for points on the ground.
 */
import { AdditiveBlending, ConeGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial } from "three";
import { duck, pfeil } from "../../engine/cast.js";
import { Water } from "../../engine/water.js";
import { FLOOR, hit, into, mix, out, smooth, span } from "../kit.js";

const FOV = 28;
const HALF = Math.tan((FOV * Math.PI) / 360);
const { sin, cos, PI } = Math;

// It looks at us, with glasses to read.
function fish(toys) {
  const one = new Group();
  const skin = toys.paint("#ff6a10", { rough: 0.2, light: 1, glow: 0.3 });
  const white = toys.paint("#fff4e4", { rough: 0.25 });
  const dark = toys.paint("#15161b", { rough: 0.2 });
  const lip = toys.paint("#ff5f6d", { rough: 0.2 });
  one.add(toys.ball(0.8, skin, [0, 0, 0], [0.7, 0.95, 1.25]));
  for (const [z, thick] of [
    [0.28, 0.13],
    [-0.42, 0.12],
  ]) {
    const slim = Math.sqrt(1 - z ** 2);
    one.add(toys.ball(0.8, white, [0, 0, z], [0.71 * slim, 0.965 * slim, thick]));
  }
  const tail = new Group();
  tail.position.z = -0.95;
  const lobe = (s) => {
    s.moveTo(0, 0);
    s.bezierCurveTo(0.2, 0.3, 0.55, 0.45, 0.72, 0.72);
    s.bezierCurveTo(0.6, 0.2, 0.6, -0.2, 0.72, -0.72);
    s.bezierCurveTo(0.55, -0.45, 0.2, -0.3, 0, 0);
  };
  tail.add(toys.slab("fin of a fish", 0.1, 0.03, lobe, skin, [0, 0, 0], [0, PI / 2, 0]));
  const back = (s) => {
    s.moveTo(-0.5, 0);
    s.bezierCurveTo(-0.45, 0.4, 0.1, 0.5, 0.45, 0.42);
    s.bezierCurveTo(0.3, 0.3, 0.4, 0.1, 0.5, 0);
    s.lineTo(-0.5, 0);
  };
  one.add(tail, toys.slab("back of a fish", 0.1, 0.03, back, skin, [0, 0.66, -0.1], [0, PI / 2, 0]));
  const fins = [-1, 1].map((side) => {
    const fin = new Group();
    fin.position.set(side * 0.5, -0.18, 0.15);
    fin.add(toys.ball(0.34, skin, [side * 0.26, 0, 0], [1, 0.22, 0.62]));
    one.add(fin);
    return fin;
  });
  const eyes = toys.eyes(0.235, 0.56, { lid: skin });
  eyes.position.set(0, 0.28, 0.74);
  const glasses = new Group();
  glasses.position.set(0, 0.28, 0.98);
  for (const side of [-1, 1])
    glasses.add(toys.ring(0.27, 0.036, dark, [side * 0.29, 0, 0]), toys.rod(0.026, 0.8, dark, [side * 0.56, 0.03, -0.4], [PI / 2, 0, side * -0.06]));
  glasses.add(toys.rod(0.03, 0.12, dark, [0, 0.03, 0.02], [0, 0, PI / 2]));
  const mouth = new Group();
  mouth.position.set(0, -0.2, 0.96);
  mouth.add(toys.ring(0.13, 0.055, lip), toys.ball(0.12, dark, [0, 0, -0.03], [1, 1, 0.3]));
  one.add(eyes, glasses, mouth);
  return Object.assign(one, { tail, fins, eyes, glasses, mouth });
}

// Yellow, with a lamp, and somebody at the window.
function submarine(toys, own) {
  const one = new Group();
  const yellow = toys.paint("#ffc21a", { rough: 0.2, light: 1 });
  const red = toys.paint("#e63329", { rough: 0.25 });
  const chrome = toys.paint("#dfe4ea", { metal: 1, rough: 0.15, light: 1.4 });
  const glass = toys.paint("#17425c", { rough: 0.15, glow: 0.6 });
  const crew = pfeil(toys, own);
  crew.scale.set(0.5, 0.5, 0.2);
  crew.position.set(-0.55, -0.44, 0.88);
  const screw = new Group();
  screw.position.set(1.95, 0, 0);
  for (let n = 0; n < 4; n += 1)
    screw.add(toys.ball(0.32, red, [0, sin((n * PI) / 2) * 0.32, cos((n * PI) / 2) * 0.32], [0.25, n % 2 ? 1 : 0.4, n % 2 ? 0.4 : 1]));
  one.add(
    toys.pill(0.85, 1.8, yellow, [0, 0, 0], [0, 0, PI / 2]),
    toys.brick(0.95, 0.75, 0.7, 0.2, yellow, [-0.1, 1.02, 0]),
    toys.rod(0.07, 0.75, chrome, [0.05, 1.7, 0]),
    toys.rod(0.07, 0.36, chrome, [-0.1, 2.05, 0], [0, 0, PI / 2]),
    toys.ring(0.86, 0.06, red, [0.75, 0, 0], [0, PI / 2, 0]),
    toys.rod(0.5, 0.06, glass, [-0.55, 0.05, 0.83], [PI / 2, 0, 0]),
    toys.ring(0.5, 0.08, chrome, [-0.55, 0.05, 0.88]),
    toys.rod(0.2, 0.06, glass, [0.42, 0.05, 0.83], [PI / 2, 0, 0]),
    toys.ring(0.2, 0.05, chrome, [0.42, 0.05, 0.87]),
    toys.rod(0.2, 0.3, chrome, [-1.75, -0.2, 0], [0, 0, 1.2], 0.12),
    crew,
    screw,
  );
  return Object.assign(one, { crew, screw });
}

function weed(toys, x, z, tall) {
  const one = new Group();
  one.position.set(x, FLOOR, z);
  let at = one;
  const joints = [];
  for (let n = 0; n < 5; n += 1) {
    const joint = new Group();
    joint.position.y = n ? tall / 5 : 0;
    joint.add(toys.ball(tall / 7, toys.paint(n % 2 ? "#1f9d57" : "#2cc46d", { rough: 0.35 }), [0, tall / 10, 0], [0.42, 1, 0.2]));
    at.add(joint);
    joints.push(joint);
    at = joint;
  }
  one.sway = (t) => joints.forEach((joint, n) => (joint.rotation.z = 0.16 * sin(t * 1.7 + x * 3 - n * 0.7)));
  return one;
}

export function flood({ d, toys, all, board, own, up, round, say, color }) {
  const { near } = d.stage;
  const water = new Water(2 * HALF * d.wide, 2 * HALF);
  water.mesh.position.z = -1;
  near.add(water.mesh);
  const [middle, away] = up ? [0.2, 12.6] : [-0.24, 12.4];
  // Where the line of the water is for something that swims at this depth of the hall.
  const line = (level, z) => middle + (level - 0.5) * 2 * (away - z) * HALF;
  const swimmer = pfeil(toys, own);
  const ring = new Group();
  for (let n = 0; n < 8; n += 1)
    ring.add(toys.ring(0.52, 0.17, toys.paint(n % 2 ? "#ffffff" : "#ff3b3b", { rough: 0.2 }), [0, 0, 0], [PI / 2, 0, (n * PI) / 4], PI / 4));
  ring.position.y = 0.62;
  swimmer.add(ring);
  swimmer.scale.setScalar(up ? 0.8 : 1);
  const home = up ? -0.95 : -2.5;
  all.add(swimmer);
  // Who swims in the water stays above the ground, and stands on it before and afterwards.
  const float = (one, level, z, sunk, t) => {
    const y = line(level, z) - sunk;
    const wet = y > FLOOR;
    one.position.y = Math.max(FLOOR, y) + (wet ? 0.05 * sin(t * 3.4) : 0);
    one.rotation.z = wet ? 0.12 * sin(t * 2.6) : 0;
  };
  const fill = (t, from, to, top) => smooth(t, from, to) * top;
  const seen = [[swimmer]];
  const act = [theFish, theDuck, theBoat][round - 1]();

  function theFish() {
    const [TURN, SAYS, DIVE, PLUG] = [2.35, 2.9, 4.25, 4.85];
    const one = fish(toys);
    const size = up ? 0.95 : 1.5;
    one.scale.setScalar(size);
    const z = 2.2;
    const [x0, y0] = up ? [0, -0.3] : [0.15, 0.05];
    // The plug of the hall, on its chain.
    const plug = new Group();
    const steel = toys.paint("#d4d9e2", { metal: 1, rough: 0.2, light: 1.3 });
    const px = up ? 0 : 0.6;
    plug.add(toys.rod(0.42, 0.2, toys.paint("#24262e", { rough: 0.5 }), [0, 0.08, 0], undefined, 0.34));
    for (let n = 0; n < 7; n += 1) plug.add(toys.ring(0.075, 0.022, steel, [0, 0.25 + n * 0.12, 0], [0, n % 2 ? PI / 2 : 0, 0]));
    plug.position.set(px, FLOOR, z + 0.2);
    all.add(one, plug);
    seen.push([one, 2.4, 4], [plug]);
    return {
      long: 6.9,
      sounds: [
        [0.15, "water"],
        [1.5, "boing", { volume: 0.4 }],
        [SAYS, "pop", { volume: 0.7 }],
        [SAYS + 0.55, "laugh", { volume: 0.75 }],
        [PLUG, "pop"],
        [PLUG + 0.05, "gurgle"],
        [5.75, "splat", { volume: 0.7 }],
        [6.1, "laugh", { volume: 0.7 }],
        [6.35, "splat", { volume: 0.35 }],
      ],
      level: (t) => fill(t, 0.2, 1.6, 1.15) - into(t, PLUG, 5.9, 1.5) * 1.3,
      at(t, level) {
        const swims = out(t, 1.45, TURN + 0.25, 2);
        const turns = smooth(t, TURN, TURN + 0.4);
        const dives = smooth(t, DIVE, DIVE + 0.45);
        const pulls = smooth(t, DIVE + 0.42, PLUG);
        const ground = FLOOR + 0.45 * size;
        const falls = into(t, PLUG + 0.2, 5.75, 2);
        const y = mix(y0, FLOOR + 1.9 * (size / 1.5), dives) + pulls * 0.5 + 0.09 * sin(t * 2.4);
        one.position.set(mix(up ? 3.4 : 6.4, x0, swims) + dives * (px - x0), mix(y, ground, falls), z);
        const flop = t > 5.75 ? Math.abs(sin((t - 5.75) * 9)) * hit(t, 5.75, 1.6) : 0;
        one.position.y += flop * 0.5;
        const lying = smooth(t, 5.35, 5.75);
        one.rotation.set(dives * 0.75 * (1 - pulls * 0.4) * (1 - lying), mix(-PI / 2, 0, turns) + 0.1 * sin(t * 2), lying * (PI / 2) * 0.92 + flop * 0.2);
        one.tail.rotation.y = 0.5 * sin(t * (t < TURN ? 16 : 7));
        one.fins.forEach((fin, n) => (fin.rotation.z = (n ? 1 : -1) * (0.3 + 0.35 * sin(t * 8))));
        const speaks = t > SAYS && t < SAYS + 1;
        const open = speaks ? 0.8 + 0.6 * Math.abs(sin(t * 13)) : 0.72 + 0.12 * sin(t * 4);
        one.mouth.scale.set(open, open * (speaks ? 1.15 : 1), 1);
        // It looks around first: is that really meant for me?
        one.eyes.look(t > TURN && t < SAYS - 0.25 ? 0.7 * sin((t - TURN) * 9) : 0, t > DIVE && t < PLUG ? -0.8 : 0);
        one.eyes.shut(t > SAYS + 1.05 && t < SAYS + 1.15 ? 1 : lying ? 0.35 : 0.12);
        one.glasses.rotation.z = lying * 0.35;
        one.glasses.position.y = 0.28 - lying * 0.12;
        const free = into(t, PLUG, PLUG + 0.5, 1.2);
        plug.position.set(px + free * (up ? 0.7 : 1.7), FLOOR + sin(free * PI) * 1.5, z + 0.2);
        plug.rotation.z = free * 1.45;
        return { title: t > SAYS && t < DIVE + 0.55 ? { text: say("flood_1"), color: "#ff8a35" } : null, shake: hit(t, PLUG, 6) * 0.4 };
      },
    };
  }

  function theDuck() {
    const { one, eyes } = duck(toys);
    const size = up ? 1.6 : 2.4;
    eyes.position.z = 0.52;
    eyes.scale.setScalar(1.35);
    one.scale.setScalar(size);
    all.add(one);
    seen.push([one, 1.9, 5.6]);
    const z = 1.6;
    const [QUACK, MEANS, PLUG] = [2.1, 3.55, 5.75];
    return {
      long: 7.1,
      sounds: [
        [0.15, "water"],
        [QUACK, "quack"],
        [MEANS, "ding", { volume: 0.5 }],
        [MEANS + 0.6, "laugh", { volume: 0.8 }],
        [PLUG, "pop"],
        [PLUG + 0.05, "gurgle", { volume: 0.8 }],
        [6.6, "squeak"],
      ],
      level: (t) => fill(t, 0.2, 1.8, up ? 0.4 : 0.46) - into(t, PLUG, 6.7, 1.5) * 0.6,
      at(t, level) {
        float(one, level, z, 0.12 * size, t);
        const comes = out(t, 0.5, 1.9);
        one.position.x = mix(up ? -3.4 : -6.5, up ? 0.25 : 1.1, comes);
        one.position.z = z;
        // It rocks as it comes, looks at the board, and then at us.
        one.rotation.y = mix(1.2, 0, smooth(t, 1.2, 2)) + 0.12 * sin(t * 1.3);
        one.rotation.x = -hit(t, QUACK, 5) * 0.28;
        eyes.look(t < 1.9 ? 0.5 : 0, 0);
        eyes.shut(t > 3 && t < 3.12 ? 1 : 0.05);
        const press = hit(t, QUACK, 8) * 0.08 + hit(t, 6.6, 6) * 0.2 * cos((t - 6.6) * 30);
        one.scale.set(size * (1 + press), size * (1 - press), size * (1 + press));
        const title = t > MEANS ? { text: say("flood_2_too"), color: "#ffffff" } : t > QUACK ? { text: say("flood_2"), color: "#ffffff" } : null;
        return { title };
      },
    };
  }

  function theBoat() {
    const one = submarine(toys, own);
    const size = up ? 0.7 : 1.15;
    one.scale.setScalar(size);
    // Light that gets less with its way.
    const cone = new ConeGeometry(1, 1, 40, 6, true).translate(0, -0.5, 0);
    const shine = Array.from(cone.attributes.position.array).map((_, n, all) => (1 + all[n - (n % 3) + 1]) ** 1.5);
    cone.setAttribute("color", new Float32BufferAttribute(shine, 3));
    const beam = new Mesh(
      cone,
      new MeshBasicMaterial({
        color: "#fff2b8",
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        blending: AdditiveBlending,
        depthWrite: false,
        side: DoubleSide,
      }),
    );
    beam.position.set(-1.85, -0.25, 0);
    beam.renderOrder = 19;
    one.add(beam);
    const places = up
      ? [
          [-1.35, 0.6, 1.5],
          [1.3, 1, 1.2],
          [0.95, -0.2, 1.8],
        ]
      : [
          [-4, 0.6, 1.9],
          [-3.4, 1.6, 1.2],
          [3.5, 0.4, 2.2],
          [4.1, 1.4, 1.4],
          [2.7, -0.2, 1.5],
        ];
    const weeds = places.map((place) => weed(toys, ...place));
    // All that there is to find: an old boot.
    const boot = new Group();
    const leather = toys.paint("#8b5a34", { rough: 0.5 });
    boot.add(
      toys.pill(0.2, 0.5, leather, [0, 0.5, 0]),
      toys.ball(0.24, leather, [-0.22, 0.2, 0], [1.6, 0.8, 0.9]),
      toys.ring(0.2, 0.05, toys.paint("#5d3a20", { rough: 0.6 }), [0, 0.86, 0], [PI / 2, 0, 0]),
    );
    boot.position.set(up ? -0.55 : -1.9, FLOOR, 1.7);
    boot.rotation.z = 0.12;
    all.add(one, boot, ...weeds);
    // On an upright screen the hull alone: the light reaches far, and would make it small.
    seen.push([one], [up ? one.children[0] : one, 2.3], ...weeds.map((plant) => [plant]), [boot]);
    const [LOOKS, NONE] = [1.9, 4.3];
    return {
      long: 7,
      sounds: [
        [0.15, "water"],
        [1.7, "ping", { volume: 0.8 }],
        [2.8, "ping", { volume: 0.6 }],
        [3.7, "ping", { volume: 0.5 }],
        [NONE, "down", { volume: 0.7 }],
        [NONE + 0.5, "laugh", { volume: 0.8 }],
      ],
      level: (t) => fill(t, 0.2, 1.5, 1.2),
      dark: (t) => smooth(t, 0.9, 1.7) * 0.72,
      at(t) {
        const comes = out(t, 1.2, 3.2, 2);
        const lean = smooth(t, NONE, NONE + 0.4);
        one.position.set(mix(up ? 4.2 : 7.4, up ? 0.3 : 1.05, comes) + 0.05 * sin(t), (up ? 0.1 : 0.45) + 0.12 * sin(t * 1.6), 1.9);
        one.rotation.set(0, 0, 0.07 * sin(t * 1.4) - (1 - comes) * 0.12);
        one.screw.rotation.x = t * 16 * (1.15 - comes);
        // The lamp goes over the ground, up to the board, and back to the boot.
        const search = t < NONE - 0.4 ? sin((t - LOOKS) * 2.4) : 0.55;
        beam.rotation.z = -0.85 + search * 0.45;
        beam.scale.set(0.95, 3.6, 0.95);
        one.crew.eyes.look(t < NONE ? sin(t * 5) : 0, t < NONE ? -0.3 : 0);
        one.crew.both(lean * 0.55, 0);
        one.crew.mouth(lean > 0.5 ? 1 : 0);
        weeds.forEach((plant) => plant.sway(t));
        for (const thing of [one, boot, ...weeds]) thing.visible = t > 0.9;
        const title = t > NONE ? { text: say("flood_3_none"), color } : t > LOOKS ? { text: say("flood_3"), color } : null;
        return { title };
      },
      end() {
        beam.geometry.dispose();
        beam.material.dispose();
      },
    };
  }

  return {
    long: act.long,
    seen,
    sounds: act.sounds,
    light: { people: 0.8, burst: 0.1 },
    at(t) {
      const level = act.level(t);
      const { uniforms, mesh } = water;
      uniforms.level.value = level - 0.05;
      uniforms.time.value = t;
      uniforms.slosh.value = 0.1 * sin(t * 4.2) * (hit(t, 0.2, 1.4) + 0.12);
      uniforms.dark.value = act.dark?.(t) ?? 0;
      mesh.visible = level > 0;
      const z = 0.5;
      float(swimmer, level, z, 0.62 * swimmer.scale.y, t);
      swimmer.position.x = home + 0.2 * sin(t * 1.1);
      swimmer.position.z = z;
      const deep = swimmer.position.y > FLOOR + 0.05;
      swimmer.both(deep ? 0.7 + 0.2 * sin(t * 9) : 0.15, 0);
      swimmer.mouth(deep ? 1 : 0);
      swimmer.eyes.look(deep ? 0 : 0.5, deep ? -0.6 : -0.3);
      board.rotation.z = 0.03 * sin(t * 2.2) * smooth(t, 0.6, 1.6) * span(level, 0, 0.5);
      return { fov: FOV, ...act.at(t, level) };
    },
    end() {
      water.destroy();
      act.end?.();
    },
  };
}
