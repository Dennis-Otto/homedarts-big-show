/*
 * Two darts went to a neighbour of the number that they were thrown at. So a dart stands before three doors, as in a quiz, and takes
 * the wrong one, where the neighbour has a bath. The number that it is looking for has waited next door all the time. The second
 * time it wakes the other neighbour as well, and the third time the number has moved.
 */
import { Group, InstancedMesh, Matrix4 } from "three";
import { duck, pfeil } from "../../engine/cast.js";
import { bubble, placard } from "../../engine/signs.js";
import { clamp, FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const { PI } = Math;
// The numbers around the board.
const AROUND = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const COLORS = ["#1f9fb8", "#d9402f", "#3f9a4d"];
const [W, H, DEEP] = [1.95, 3, 1.3];
const NEVER = 99;

// The same thing at many places, drawn in one go.
function crowd(thing, places) {
  const all = new InstancedMesh(thing.geometry, thing.material, places.length);
  const { x, y, z } = thing.scale;
  places.forEach(([a, b, c], n) => all.setMatrixAt(n, new Matrix4().makeScale(x, y, z).setPosition(a, b, c)));
  return all;
}

// A number with eyes on top, for somebody who lives behind a door.
function somebody(toys, number, color) {
  const one = new Group();
  const skin = toys.paint(color, { rough: 0.25, light: 0.9, glow: 0.12 });
  const body = toys.sign(String(number), 1.15, skin, { deep: 0.34, edge: 0.04 });
  one.eyes = toys.eyes(0.21, 0.5, { lid: skin });
  one.eyes.position.set(0, 0.66, 0.3);
  one.add(body, one.eyes);
  return one;
}

// A door of a show: a thick frame with bulbs, and a room behind it.
function show(toys, number, color, walls, hinge) {
  const one = new Group();
  const paint = toys.paint(color, { rough: 0.25 });
  const bulb = toys.paint("#fff3c4", { glow: 1.6, rough: 0.3 });
  for (const side of [-1, 1]) one.add(toys.brick(0.3, H + 0.3, 0.42, 0.08, paint, [side * (W / 2 + 0.15), (H + 0.3) / 2, 0]));
  one.add(toys.brick(W + 0.6, 0.3, 0.42, 0.08, paint, [0, H + 0.15, 0]));
  one.add(
    crowd(toys.ball(0.07, bulb), [
      ...[-1, 1].flatMap((side) => Array.from({ length: 6 }, (_, n) => [side * (W / 2 + 0.15), 0.3 + n * 0.56, 0.22])),
      ...[-1.5, -0.5, 0.5, 1.5].map((n) => [n * 0.56, H + 0.15, 0.22]),
    ]),
  );
  const room = toys.paint(walls.color, { rough: 0.8, light: 0.5, glow: walls.glow });
  one.add(
    toys.box(W, H, 0.06, room, [0, H / 2, -DEEP]),
    toys.box(0.06, H, DEEP, room, [-W / 2, H / 2, -DEEP / 2]),
    toys.box(0.06, H, DEEP, room, [W / 2, H / 2, -DEEP / 2]),
    toys.box(W, 0.06, DEEP, room, [0, H, -DEEP / 2]),
    toys.box(W, 0.06, DEEP, room, [0, 0.03, -DEEP / 2]),
  );
  const leaf = new Group();
  leaf.position.set((hinge * W) / 2, 0, 0.08);
  leaf.add(
    toys.brick(W - 0.04, H - 0.06, 0.12, 0.05, paint, [(-hinge * W) / 2, H / 2, 0]),
    toys.ball(0.11, toys.paint("#ffc94d", { metal: 1, rough: 0.2 }), [-hinge * (W - 0.24), H * 0.42, 0.14]),
  );
  const sign = toys.sign(String(number), 1, toys.paint("#ffffff", { rough: 0.35, glow: 0.2 }));
  sign.position.set((-hinge * W) / 2, H * 0.66, 0.1);
  leaf.add(sign);
  one.add(leaf);
  one.open = (wide) => (leaf.rotation.y = hinge * wide * 1.8);
  return one;
}

function bathroom(toys, who) {
  const room = new Group();
  const white = toys.paint("#ffffff", { rough: 0.12, light: 0.9 });
  const foam = toys.paint("#eefaff", { rough: 0.7, light: 0.7, glow: 0.15 });
  const pink = toys.paint("#ff5fa8", { rough: 0.3 });
  who.position.set(0, 1.42, -0.55);
  who.add(toys.ball(0.62, pink, [0, 0.78, -0.02], [1, 0.62, 0.62]), toys.ring(0.56, 0.07, pink, [0, 0.72, 0], [PI / 2, 0, 0]));
  who.eyes.position.set(0, 0.56, 0.42);
  room.add(who, toys.brick(1.75, 0.8, 0.9, 0.26, white, [0, 0.45, -0.5]));
  for (let n = 0; n < 8; n += 1) room.add(toys.ball(0.17 + (n % 3) * 0.04, foam, [(n - 3.5) * 0.23, 0.92 + (n % 2) * 0.06, -0.2 - (n % 3) * 0.12]));
  const { one: bird, eyes } = duck(toys);
  bird.scale.setScalar(0.26);
  bird.position.set(0.62, 0.95, -0.08);
  eyes.look(-0.6, 0.6);
  room.add(bird);
  return room;
}

function bedroom(toys, who) {
  const room = new Group();
  const red = toys.paint("#e5383b", { rough: 0.5 });
  const white = toys.paint("#ffffff", { rough: 0.6 });
  who.position.set(-0.05, 1.32, -0.6);
  const cap = new Group();
  cap.add(
    toys.rod(0.46, 0.62, red, [0, 0.3, 0], [0, 0, 0], 0.05),
    toys.ring(0.45, 0.09, white, [0, 0, 0], [PI / 2, 0, 0]),
    toys.ball(0.13, white, [0, 0.66, 0]),
  );
  cap.position.set(-0.1, 0.78, 0);
  cap.rotation.z = 0.35;
  who.add(cap);
  who.eyes.position.set(0, 0.5, 0.32);
  room.add(
    who,
    toys.brick(1.6, 0.9, 0.14, 0.1, white, [0, 1.15, -1.1]),
    toys.brick(1.8, 0.95, 0.8, 0.3, toys.paint("#5b7bd5", { rough: 0.7, light: 0.7 }), [0, 0.5, -0.45]),
    toys.brick(1.82, 0.2, 0.84, 0.1, white, [0, 0.92, -0.45]),
    toys.ball(0.2, toys.paint("#ffe9a8", { glow: 1, rough: 0.6 }), [0.62, 2.5, -1.15], [1, 1, 0.2]),
  );
  return room;
}

// Nobody lives here any more: bricks, up to the frame.
function bricks(toys) {
  const room = new Group();
  const clay = ["#9c4a36", "#b5593f", "#8f4331"].map((color) => toys.paint(color, { rough: 0.8, light: 0.6 }));
  for (let row = 0; row < 9; row += 1)
    for (let n = 0; n < 3; n += 1)
      room.add(toys.brick(W / 3 - 0.03, H / 9 - 0.03, 0.2, 0.03, clay[(row + n * 2) % 3], [(n - 1) * (W / 3), (row + 0.5) * (H / 9), -0.2]));
  return room;
}

export function doors({ toys, all, board, darts, value, round, say, up, own }) {
  const aim = AROUND.includes(value) ? value : 20;
  const beside = [-1, 1].map((step) => AROUND[(AROUND.indexOf(aim) + step + 20) % 20]);
  // Whoever got the darts gets the visit.
  const first = darts.some(({ bed }) => bed?.replace(/\D/g, "") === String(beside[1])) ? 1 : 0;
  const [bather, sleeper] = [beside[first], beside[1 - first]];
  const gone = round > 2;
  // On an upright screen the doors are above each other, as in a tall house, and the first neighbour lives on the ground floor.
  const side = first ? 1 : -1;
  const storey = 2.2;
  const size = up ? 0.6 : 1;
  const places = up ? [0, 2, 1].map((level) => [0.72, FLOOR + level * storey, 0.6]) : [side, -side, 0].map((x) => [x * 3.15, FLOOR, 0.5]);
  const [bath, bed, target] = [
    [bather, "#ffc93c"],
    [sleeper, "#ffc93c"],
    [aim, "#e5304d"],
  ].map(([number, color]) => somebody(toys, number, color));
  const home = gone ? bricks(toys) : new Group();
  if (!gone) home.add(target);
  const rooms = [bathroom(toys, bath), bedroom(toys, bed), home];
  const arms = [-1, 1].map((one) => {
    const arm = new Group();
    arm.position.set(one * 0.55, 0, 0);
    arm.add(
      toys.pill(0.06, 0.4, toys.paint("#17181d", { rough: 0.35 }), [one * 0.24, 0, 0], [0, 0, PI / 2]),
      toys.ball(0.14, toys.paint("#ffffff"), [one * 0.52, 0, 0]),
    );
    target.add(arm);
    return arm;
  });
  const walls = [
    { color: "#9fdcf2", glow: 0.25 },
    { color: "#2a3570", glow: 0.12 },
    { color: "#ffd98a", glow: 0.7 },
  ];
  const list = [bather, sleeper, aim].map((number, n) => {
    // Each opens away from where the dart stands.
    const one = show(toys, number, COLORS[n], walls[n], up ? 1 : [side, -side, side][n]);
    one.add(rooms[n]);
    one.position.set(...places[n]);
    one.scale.setScalar(size);
    return one;
  });
  const words = up ? { w: 1.5, h: 0.62 } : { w: 2.5, h: 0.85 };
  const talk = [say("doors_busy"), say("doors_sleeps"), say("doors_here")].map((text) => bubble(toys, text, { ...words, lean: up ? -0.8 : 0.5 }));
  const above = (n) => (up ? [places[n][0] - 0.62, places[n][1] + 1.36, 2.1] : [places[n][0], FLOOR + H + 0.42, 0.9]);
  talk.forEach((one, n) => one.position.set(...above(n)));
  // What is written where the number was: it comes out on a spring.
  const note = placard(toys, say("doors_gone"), up ? { w: 2.7, h: 1.05 } : { w: 3.1, h: 1.25 });
  const hero = pfeil(toys, own);
  all.add(...list, ...talk.slice(0, round > 1 ? 2 : 1), gone ? note : talk[2], hero);
  if (up) {
    // The floors of the house.
    const wood = toys.paint("#6b4a34", { rough: 0.6 });
    for (const level of [1, 2]) all.add(toys.brick(3.3, 0.12, 1.5, 0.04, wood, [0, FLOOR + level * storey - 0.07, 0.9]));
  }
  // When it knocks at each door, when that opens, and when it slams.
  const visits = round > 1 ? [[1.15, 1.5, 2.45], [2.95, 3.3, 4.1]] : [[1.15, 1.5, 3.05]]; // prettier-ignore
  const OPENS = 4.6;
  const stand = (n, far = 0) => (up ? [-0.62 - far, places[n][1], 1.5] : [places[n][0] - (n === 2 ? 0 : Math.sign(places[n][0])) * (1.45 + far), FLOOR, 2.3]);
  // Its way: where it is at each time, and in how many hops it gets there.
  const way = [
    [0, up ? [-3, FLOOR, 1.5] : [-side * 7, FLOOR, 2.3], 0],
    [0.95, stand(0), up ? 2 : 4],
    [visits[0][2], stand(0), 0],
    [visits[0][2] + 0.4, stand(1), up ? 1 : 3],
  ];
  return {
    long: 6.6,
    low: 0,
    colors: ["#ffc93c", "#1f9fb8"],
    seen: [
      [board],
      ...list.map((one) => [one, 0, 1.1]),
      [hero, 0.95],
      ...visits.map(([, opens, shuts], n) => [talk[n], opens + 0.4, shuts]),
      gone ? [note, OPENS + 0.6] : [talk[2], OPENS + 0.6],
    ],
    sounds: [
      ...visits.flatMap(([knocks, opens, shuts], n) => [
        [knocks, "knock"],
        [opens, "squeak"],
        [opens + 0.25, n ? "snore" : "quack", n ? { until: shuts } : undefined],
        [shuts, "thud"],
      ]),
      ...(round > 1 ? [] : [[4.0, "knock"]]),
      [OPENS, "squeak"],
      [OPENS + 0.3, gone ? "boing" : "ding3"],
      [OPENS + 0.9, "laugh"],
    ],
    camera: { from: [-0.3, 0, 12.4], to: [0, 0.3, 0], fov: 28 },
    high: { from: [-0.2, 0.4, 12.6], to: [0, 1, 0], fov: 28 },
    light: { cool: 0, key: 4.4, keyWide: 0.8, words: 0, wall: 0.35, burst: 0.1, beams: 0.35, tubes: 0.7, people: 0.6, wild: 0.2 },
    at(t) {
      board.position.y = -14;
      let place = way[0][1];
      let hop = 0;
      for (let n = 1; n < way.length; n += 1) {
        const [begins, before] = way[n - 1];
        const [ends, after, hops] = way[n];
        if (t < begins) break;
        const k = clamp((t - begins) / (ends - begins));
        place = before.map((one, axis) => mix(one, after[axis], smooth(k, 0, 1)));
        hop = Math.abs(Math.sin(k * hops * PI)) * (up && after[1] !== before[1] ? 0.9 : 0.42);
      }
      const at = t < visits[0][2] + 0.1 ? 0 : 1;
      const found = smooth(t, OPENS + 0.35, OPENS + 0.6);
      hero.position.set(place[0], place[1] + hop, place[2]);
      hero.scale.setScalar(up ? 0.86 : 1.3);
      const facing = up ? 1 : Math.sign(places[at][0]);
      hero.rotation.y = mix(facing * 1.05, up ? 0.5 : -facing * 0.75, found);
      const knocks = [...visits.map(([one]) => one), ...(round > 1 ? [] : [4.0])];
      const knocking = knocks.reduce((sum, one) => sum + (t > one - 0.1 && t < one + 0.35 ? 1 : 0), 0);
      const shock = visits.reduce((sum, [, opens, shuts]) => sum + smooth(t, opens + 0.15, opens + 0.3) * (1 - smooth(t, shuts, shuts + 0.2)), 0);
      hero.arm(facing > 0 ? 1 : 0, knocking ? 0.5 : shock * 0.8 + found * 0.4, knocking ? 1.4 + wave(t, 30) * 0.3 : 0.1);
      hero.arm(facing > 0 ? 0 : 1, shock * 0.8 + found * 0.4, 0.1);
      hero.mouth(Math.max(shock, found) > 0.4 ? 1 : 0);
      hero.eyes.look(0.35 * facing * (1 - found) - found * 0.4 * facing, up ? mix(0.2, -0.9, found) : 0.2);
      hero.body.rotation.x = up ? found * 0.35 : 0;
      hero.body.rotation.z = -facing * visits.reduce((sum, [, , shuts]) => sum + hit(t, shuts, 5), 0) * 0.35;
      list.forEach((one, n) => {
        const [opens, shuts] = n === 2 ? [OPENS, NEVER] : (visits[n]?.slice(1) ?? [NEVER, NEVER]);
        const wide = out(t, opens, opens + 0.4) * (1 - into(t, shuts - 0.12, shuts, 2));
        one.open(wide + (wide ? hit(t, opens + 0.35, 5) * wave(t, 18) * 0.03 : 0));
        one.rotation.z = hit(t, shuts, 9) * wave(t, 50) * 0.012;
      });
      talk.forEach((one, n) => {
        const [opens, shuts] = n === 2 ? [OPENS + 0.15, NEVER] : (visits[n]?.slice(1) ?? [NEVER, NEVER]);
        const k = land(t, opens + 0.2, opens + 0.45, 0.2) * (1 - smooth(t, shuts - 0.05, shuts + 0.05));
        one.visible = k > 0.01;
        one.scale.setScalar(Math.max(0.01, k));
        one.rotation.z = wave(t, 5, n) * 0.03;
      });
      // It is not amused, this one sleeps on, and that one has waited for years.
      bath.eyes.look(facing * -0.5, 0.1);
      bath.eyes.shut(0.35, 0.3);
      bath.position.y = 1.42 + wave(t, 5) * 0.03;
      bed.eyes.shut(1);
      bed.position.y = 1.32 + wave(t, 3) * 0.05;
      bed.rotation.z = 0.12;
      const steps = out(t, OPENS + 0.15, OPENS + 0.55);
      target.position.set(0, 0.7 + Math.abs(wave(t, 8)) * 0.4 * steps, mix(-0.8, up ? 0.7 : 1.1, steps));
      target.scale.setScalar(mix(1, up ? 1.15 : 1.25, steps));
      target.eyes.look(up ? -0.6 : facing * 0.6, up ? 0.9 : 0.1);
      arms.forEach((arm, n) => (arm.rotation.z = (n ? 1 : -1) * (0.6 + wave(t, 13, n) * 0.5)));
      const springs = land(t, OPENS + 0.25, OPENS + 0.6, 0.25);
      note.visible = springs > 0.01;
      note.position.set(up ? 0 : side * 0.6, places[2][1] + (up ? 0.95 : 1.75), mix(0, 2.4, springs));
      note.scale.setScalar(Math.max(0.01, springs));
      note.rotation.z = -0.05 + hit(t, OPENS + 0.55, 3) * wave(t, 17) * 0.09;
      const quiet = round > 1 ? smooth(t, 3.2, 3.5) * (1 - smooth(t, 4.05, 4.2)) : 0;
      // The picture goes close to each door that opens.
      let [fx, fy, near] = [0, 0, 0];
      [...visits.map(([, opens, shuts]) => [opens, shuts]), [OPENS, NEVER]].forEach(([opens, shuts], n, all) => {
        const share = smooth(t, opens - 0.15, opens + 0.4) * (1 - smooth(t, shuts, shuts + 0.4));
        const [x, y] = places[n === all.length - 1 ? 2 : n];
        [fx, fy, near] = [fx + x * share, fy + (y - FLOOR) * share, near + share];
      });
      return {
        ...(up
          ? { from: [-0.2 + near * 0.2, mix(0.4, FLOOR + 1.15, near) + fy, mix(12.6, 9.2, near)], to: [0, mix(1, FLOOR + 1.15, near) + fy, 0] }
          : { from: [-0.3 + fx * 0.6, 0, mix(12.4, 9.6, near)], to: [fx * 0.72, mix(-0.08, 0.12, near), 0] }),
        light: { key: mix(4.4, 1.6, quiet), exposure: mix(1.05, 0.8, quiet) },
        shake: visits.reduce((sum, [, , shuts]) => sum + 0.8 * hit(t, shuts, 7), 0),
      };
    },
  };
}
