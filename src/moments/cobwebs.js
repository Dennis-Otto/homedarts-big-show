/*
 * Somebody takes aim for ages, and the hall grows over: webs in the corners of the picture, a spider on a thread, and in the free corner
 * beside the board a skeleton that waits for its turn. The second time it knits, and the third time it looks through a pair of field
 * glasses whether anything moves. This is no moment that takes the hall: the board and the scores stay as they are, everything hangs
 * right before the lens, and the next dart brings it down.
 */
import { Group } from "three";
import { bubble } from "../engine/signs.js";
import { restOf } from "../places.js";
import { sceneWords } from "../scene-words.js";
import { into, land, mix, out, smooth } from "./kit.js";

const { PI } = Math;
// The webs are there, the spider hangs, the skeleton sits, and it says something: in seconds.
const [GROWN, HANGS, SITS, SAYS] = [4.2, 2.4, 4.2, 5.4];
const FALLS = 0.45;
// How much of the shorter side a web takes at most, and in a corner of the screen with the scores.
const [LARGE, SMALL] = [0.3, 0.12];
// The skeleton is so wide and high, in its own measure, and takes this much of the shorter side at most.
const [WIDE, HIGH, SITTING] = [1.4, 2.4, 0.42];
// It says something for so long, right over the board where that is large.
const TALKS = 5;

// A web in the corner at 0, 0, one wide and high: drawn from the corner on, in one go.
function web(toys, paint, size) {
  const spokes = [3, 24, 45, 66, 87].map((degrees) => (degrees * PI) / 180);
  const parts = [];
  const thread = ([ax, ay], [bx, by]) => {
    const long = Math.hypot(bx - ax, by - ay);
    parts.push([
      Math.hypot((ax + bx) / 2, (ay + by) / 2),
      toys.rod(0.0045, long * size, paint, [((ax + bx) / 2) * size, (-(ay + by) / 2) * size, 0], [0, 0, Math.atan2(bx - ax, by - ay)]),
    ]);
  };
  const spot = (turn, far) => [Math.cos(turn) * far, Math.sin(turn) * far];
  [1, 0.88, 0.98, 0.85, 1].forEach((far, n) => {
    for (let k = 0; k < 6; k += 1) thread(spot(spokes[n], (far * k) / 6), spot(spokes[n], (far * (k + 1)) / 6));
  });
  [0.17, 0.31, 0.47, 0.64, 0.8].forEach((far, ring) => {
    for (let n = 0; n < 4; n += 1) {
      const [from, to] = [0, 1].map((one) => far * (1 + (((n + one + ring) % 3) - 1) * 0.05));
      // Each piece of the ring hangs through towards the corner.
      const at = (k) => spot(mix(spokes[n], spokes[n + 1], k), mix(from, to, k) * (1 - 0.62 * k * (1 - k)));
      for (let k = 0; k < 4; k += 1) thread(at(k / 4), at((k + 1) / 4));
    }
  });
  const [all] = toys.pack(
    parts.sort((one, two) => one[0] - two[0]).map(([, one]) => one),
    false,
  );
  return all;
}

function spiderOf(toys, paint, long) {
  const one = new Group();
  const fur = toys.paint("#6a4f94", { rough: 0.8 });
  const eyes = toys.eyes(0.05, 0.1);
  eyes.position.set(0, -0.02, 0.1);
  one.scale.setScalar(0.85);
  one.add(
    eyes,
    ...toys.pack([toys.ball(0.13, fur, [0, 0.03, 0]), toys.ball(0.09, fur, [0, -0.09, 0.03])], false),
    ...toys.pack(
      [-1, 1].flatMap((side) =>
        [0.1, 0.03, -0.04, -0.11].map((y, n) => toys.pill(0.013, 0.2, fur, [side * 0.18, y + 0.02, 0.02], [0, 0, side * (1 + n * 0.32)])),
      ),
      false,
    ),
    toys.rod(0.0045, long, paint, [0, long / 2 + 0.1, 0]),
  );
  return one;
}

// Somebody has waited here for some time.
function skeleton(toys, round) {
  const [one, head, foot, hands] = [new Group(), new Group(), new Group(), new Group()];
  const [bone, dark, wood, red, white] = [
    toys.paint("#f3ead2", { rough: 0.55, glow: 0.08 }),
    toys.paint("#15131a", { rough: 0.6 }),
    toys.paint("#a3673a", { rough: 0.5 }),
    toys.paint("#e5383b", { rough: 0.8 }),
    toys.paint("#ffffff", { rough: 0.7 }),
  ];
  const limb = ([ax, ay, az = 0], [bx, by, bz = 0], r = 0.05) => {
    const long = Math.hypot(bx - ax, by - ay, bz - az);
    const flat = Math.hypot(by - ay, bz - az) * (by < ay ? -1 : 1);
    return toys.pill(
      r,
      long,
      bone,
      [(ax + bx) / 2, (ay + by) / 2, (az + bz) / 2],
      [Math.atan2((bz - az) * Math.sign(flat || 1), Math.abs(by - ay) || 1e-6), 0, Math.atan2(ax - bx, flat)],
    );
  };
  const way = (...places) => places.slice(1).map((to, n) => limb(places[n], to));
  const knob = (x, y, z = 0, r = 0.075) => toys.ball(r, bone, [x, y, z]);
  one.add(
    ...toys.pack([
      toys.rod(0.42, 0.1, wood, [0, 0.72, 0]),
      ...[-1, 1].map((side) => toys.rod(0.045, 0.72, wood, [side * 0.27, 0.36, 0.05], [0, 0, side * 0.12])),
      toys.rod(0.03, 0.5, wood, [0, 0.3, 0.05], [0, 0, PI / 2]),
    ]),
    ...toys.pack([
      ...way([0, 0.84], [0, 1.5]),
      ...[1.4, 1.26, 1.12].map((y, n) => toys.ring(0.25 - n * 0.03, 0.035, bone, [0, y, 0.05], [PI / 2 - 0.25, 0, 0])),
      toys.ball(0.2, bone, [0, 0.86, 0], [1.15, 0.55, 0.8]),
      ...way([-0.3, 1.46], [0.3, 1.46]),
      ...[-1, 1].map((side) => knob(side * 0.32, 1.46)),
      ...way([-0.14, 0.84, 0.05], [-0.42, 0.8, 0.34]),
      ...way([0.14, 0.84, 0.05], [0.42, 0.8, 0.34]),
      ...way([-0.42, 0.8, 0.34], [-0.4, 0.07, 0.3], [-0.52, 0.05, 0.5]),
      ...[-1, 1].map((side) => knob(side * 0.42, 0.8, 0.34)),
    ]),
    head,
    foot,
    hands,
  );
  foot.position.set(0.42, 0.8, 0.34);
  foot.add(...toys.pack(way([0, 0, 0], [0, -0.73, -0.04], [0.13, -0.75, 0.16])));
  head.position.set(0, 1.62, 0.04);
  head.add(
    ...toys.pack([toys.ball(0.36, bone, [0, 0.36, 0], [1, 0.95, 0.9]), toys.brick(0.4, 0.24, 0.3, 0.09, bone, [0, 0.08, 0.08])]),
    ...toys.pack([
      ...[-1, 1].map((side) => toys.ball(0.115, dark, [side * 0.15, 0.32, 0.27], [1, 1.1, 0.5])),
      toys.ball(0.04, dark, [0, 0.19, 0.33], [1, 1.2, 0.5]),
      ...[-1, 0, 1].map((n) => toys.box(0.022, 0.13, 0.03, dark, [n * 0.09, 0.05, 0.23])),
    ]),
  );
  const looks = new Group();
  looks.add(...[-1, 1].map((side) => toys.ball(0.036, toys.paint("#ffffff", { glow: 1.2 }), [side * 0.15, 0.32, 0.335])));
  head.add(looks);
  const arms = (...places) =>
    one.add(...toys.pack([...places.flatMap((list) => way(...list)), ...places.flatMap((list) => [knob(...list[1], 0.06), knob(...list[2], 0.08)])]));
  if (round === 1)
    arms(
      [
        [-0.32, 1.46],
        [-0.56, 1.1, 0.2],
        [-0.44, 0.9, 0.38],
      ],
      [
        [0.32, 1.46],
        [0.52, 1.02, 0.34],
        [0.2, 1.52, 0.36],
      ],
    );
  else if (round === 2) {
    arms(
      [
        [-0.32, 1.46],
        [-0.56, 1.12, 0.2],
        [-0.24, 1.14, 0.5],
      ],
      [
        [0.32, 1.46],
        [0.56, 1.12, 0.2],
        [0.24, 1.14, 0.5],
      ],
    );
    hands.position.set(0, 1.16, 0.56);
    const steel = toys.paint("#d5dbe6", { metal: 1, rough: 0.2 });
    hands.add(
      ...[-1, 1].map((side) => toys.rod(0.018, 0.72, steel, [side * 0.12, 0.06, 0], [0, 0, side * 0.95])),
      ...toys.pack([toys.brick(0.3, 0.62, 0.16, 0.07, red, [0, -0.33, 0.02]), toys.brick(0.5, 0.24, 0.17, 0.1, red, [0.11, -0.66, 0.03])]),
      ...toys.pack([-0.16, -0.32, -0.48].map((y) => toys.brick(0.31, 0.055, 0.175, 0.025, white, [0, y, 0.02]))),
    );
  } else {
    arms(
      [
        [-0.32, 1.46],
        [-0.66, 1.5, 0.3],
        [-0.24, 1.92, 0.56],
      ],
      [
        [0.32, 1.46],
        [0.66, 1.5, 0.3],
        [0.24, 1.92, 0.56],
      ],
    );
    looks.visible = false;
    const glass = toys.paint("#8fdcff", { rough: 0.05, glow: 0.5 });
    head.add(
      ...toys.pack([
        ...[-1, 1].map((side) => toys.rod(0.12, 0.34, dark, [side * 0.15, 0.32, 0.46], [PI / 2, 0, 0], 0.15)),
        toys.box(0.2, 0.08, 0.12, dark, [0, 0.32, 0.44]),
      ]),
      ...toys.pack([-1, 1].map((side) => toys.ball(0.115, glass, [side * 0.15, 0.32, 0.63], [1, 1, 0.2]))),
      ...toadstool(toys, [0.2, 0.68, 0], -0.4, 0.8),
    );
    one.add(...toadstool(toys, [-0.34, 1.5, 0], 0.3, 1), ...toadstool(toys, [0.44, 0.86, 0.34], -0.2, 1.15));
  }
  return { one, head, foot, hands, looks };
}

function toadstool(toys, [x, y, z], lean, size) {
  const one = new Group();
  one.position.set(x, y, z);
  one.rotation.z = lean;
  one.scale.setScalar(size);
  one.add(
    toys.rod(0.04, 0.16, toys.paint("#f3ead2", { rough: 0.6 }), [0, 0.08, 0]),
    toys.ball(0.14, toys.paint("#e5383b", { rough: 0.4 }), [0, 0.17, 0], [1, 0.72, 1]),
    ...toys.pack(
      [
        [-0.06, 0.22, 0.09],
        [0.07, 0.2, 0.1],
        [0.01, 0.26, 0.05],
      ].map((at) => toys.ball(0.028, toys.paint("#ffffff"), at)),
    ),
  );
  return [one];
}

export class Cobwebs {
  constructor(director, round) {
    Object.assign(this, { director, round, time: 0, falls: null });
    this.all = new Group();
    this.place();
  }

  // Everything where it belongs in this room: in parts of the picture, half as far away as the board.
  place() {
    const { director, all, round } = this;
    const { places, far, width, height, model, toys, stage } = director;
    this.clear();
    const { high, board, panel } = places;
    const across = (high * width) / height;
    const [right, top] = [across / 2, high / 2];
    const short = Math.min(across, high);
    const paint = toys.paint("#dfe7f7", { rough: 0.45, glow: 0.35 });
    all.position.z = -far / 2;
    all.scale.setScalar(0.5);
    // The camera stands before the middle of the picture, so what is said of the hall holds here too, but for how high it all stands.
    const lift = director.home.to.y;
    const [bx, by] = [board.x, board.y - lift];
    this.webs = [-1, 1].flatMap((x) =>
      [1, -1].map((y) => {
        const scores = Math.abs(panel.x + (x * panel.w) / 2 - x * right) < 0.3 && Math.abs(panel.y - lift + (y * panel.h) / 2 - y * top) < 0.45;
        const free = Math.hypot(x * right - bx, y * top - by) - board.scale;
        const one = web(toys, paint, scores ? SMALL * short : Math.min(LARGE * short, Math.max(0.2, free)));
        one.position.set(x * right, y * top, 0);
        one.scale.set(-x, y, 1);
        all.add(one);
        return { one, size: one.count, y: y * top };
      }),
    );
    // The spider comes down where the board is round and the picture isn't, and stays above its numbers.
    const x = Math.min(right - 0.26, bx + 1.36 * board.scale);
    this.long = Math.min(0.62, 0.17 * high);
    this.spider = spiderOf(toys, paint, 1.4);
    this.hangs = [x, top];
    // And the skeleton sits in the corner below the board, as large as it gets there without a finger on its numbers.
    const rest = restOf(width, height, model.sides.length, model.shape);
    const floor = (0.5 - rest.y - rest.height) * high;
    let size = (SITTING * short) / HIGH;
    const away = () => Math.hypot(Math.max(0, bx + right - WIDE * size), Math.max(0, by - floor - HIGH * size));
    while (size > 0.05 && away() < 1.22 * board.scale) size -= 0.01;
    this.seat = [-right + 0.72 * size, floor, size];
    this.sits = skeleton(toys, round);
    // In two lines, so that one reads it from where one throws.
    const words = sceneWords(director.ui?.language ?? "en")(`cobwebs_${round}`);
    this.word = bubble(toys, words.includes("|") ? words : words.replace(/ (?=\S*$)/, "|"), { w: 2.5, h: 1.1, lean: 0.5 });
    all.add(this.spider, this.sits.one, this.word);
    // The shadows of the hall stand still while nobody throws, and those of something that goes again would stay.
    all.traverse((one) => (one.castShadow = false));
    stage.near.add(all);
    this.move(0);
  }

  move(delta) {
    const t = (this.time += delta);
    const down = this.falls === null ? 0 : into(t, this.falls, this.falls + FALLS);
    for (const [n, { one, size, y }] of this.webs.entries()) {
      one.count = Math.round(size * smooth(t, n * 0.35, GROWN - (3 - n) * 0.3));
      one.position.y = y - down * 5;
    }
    const comes = land(t, HANGS, HANGS + 0.8, 0.12);
    this.spider.position.set(this.hangs[0] + 0.03 * Math.sin(t * 1.3), this.hangs[1] + mix(0.3, -this.long, comes) + 0.05 * Math.sin(t * 1.9) - down * 5, 0.05);
    this.spider.rotation.z = 0.06 * Math.sin(t * 1.3);
    const { one, head, foot, hands, looks } = this.sits;
    const [x, y, size] = this.seat;
    const sits = land(t, SITS, SITS + 0.35, 0.18);
    one.visible = sits > 0.01;
    one.position.set(x, y - down * 5, 0.1);
    one.scale.setScalar(Math.max(0.01, size * sits));
    one.rotation.y = 0.22;
    // It has time. Its foot has none.
    foot.rotation.x = -0.24 * Math.max(0, Math.sin(t * 9)) * (Math.sin(t * 1.4) > -0.3 ? 1 : 0);
    hands.rotation.z = 0.09 * Math.sin(t * 13);
    hands.position.y = 1.16 + 0.02 * Math.sin(t * 26);
    head.rotation.set(
      0.06 * Math.sin(t * 1.1),
      this.round === 3 ? 0.65 * Math.sin(t * 0.9) : 0.12 * Math.sin(t * 0.7),
      this.round === 1 ? 0.14 : 0.04 * Math.sin(t * 1.7),
    );
    looks.position.x = 0.03 * Math.sin(t * 0.8);
    const says = out(t, SAYS, SAYS + 0.25) * (1 - into(t, SAYS + TALKS, SAYS + TALKS + 0.2));
    this.word.visible = says > 0.01;
    this.word.position.set(x + 0.2 * size, y + 2.3 * size - down * 5, 0.2);
    this.word.scale.setScalar(Math.max(0.01, 0.72 * size * says));
    if (down >= 1) this.end();
  }

  // Somebody has thrown at last.
  sweep() {
    this.falls ??= this.time;
  }

  clear() {
    this.all.traverse((one) => one.isInstancedMesh && one.dispose());
    this.all.clear();
  }

  end() {
    this.clear();
    this.all.removeFromParent();
    if (this.director.webs === this) this.director.webs = null;
  }
}
