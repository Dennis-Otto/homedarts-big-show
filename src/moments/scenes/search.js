/*
 * All three darts missed, so they are missing: in the dark hall somebody looks for them with a torch and a dog, finds their poster,
 * and at last a hole in the wall, where they play cards. The second time a helicopter comes along, and they have moved in there. The
 * third time everybody helps, and the hole is empty: the missing ones are in the search party.
 */
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  ConeGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
} from "three";
import { dog, pfeil } from "../../engine/cast.js";
import { bubble, letters } from "../../engine/signs.js";
import { FLOOR, hit, land, mix, out, smooth } from "../kit.js";
import { helicopter } from "./ambulance.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
const { PI } = Math;
// When the torch goes on, when it is on the poster, when it leaves that, and when it finds the hole, in seconds.
const [CLICK, POSTER, LEAVES, FINDS] = [0.5, 1.3, 3, 4.1];
const TEAM = ["#ff4b4b", "#ffc21a", "#3a9bff"];
const WALL = -1; // how far behind the wall is

// The poster: the three of them, as somebody drew them.
function poster(toys, [title, note], [w, h]) {
  const one = new Group();
  const picture = toys.keep(`poster${title}`, () => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 512, height: 280 });
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#bcd9ea";
    c.fillRect(0, 0, 512, 280);
    TEAM.forEach((color, n) => {
      c.save();
      c.translate(106 + n * 150, 262);
      c.rotate((n - 1) * 0.12);
      const shape = (fill, ...points) => {
        c.fillStyle = fill;
        c.beginPath();
        c.moveTo(...points[0]);
        for (const p of points.slice(1)) c.quadraticCurveTo(...p);
        c.fill();
      };
      c.fillStyle = "#7f8794";
      c.fillRect(-3, -50, 6, 50);
      for (const side of [-1, 1]) shape(color, [0, -160], [side * 62, -190, side * 40, -246], [side * 14, -240, 0, -160]);
      shape("#fffaf0", [0, -26], [-52, -60, -50, -110], [-40, -170, 0, -170], [40, -170, 50, -110], [52, -60, 0, -26]);
      c.fillStyle = "#14151b";
      for (const side of [-1, 1]) {
        c.beginPath();
        c.arc(side * 17, -118, 8, 0, PI * 2);
        c.fill();
      }
      c.lineWidth = 5;
      c.beginPath();
      c.arc(0, -98, 15, 0.2, PI - 0.2);
      c.stroke();
      c.restore();
    });
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    const made = new MeshStandardMaterial({ map, roughness: 0.8 });
    made.addEventListener("dispose", () => map.dispose());
    return made;
  });
  one.add(toys.brick(w, h, 0.05, 0.04, toys.paint("#fdf3d7", { rough: 0.85 }), [0, 0, 0]));
  one.add(toys.box(w * 0.88, h * 0.42, 0.02, picture, [0, h * 0.06, 0.04]));
  const head = letters(toys, title, { w: w * 0.92, h: h * 0.24, inks: ["#d3202c"] });
  head.position.set(0, h * 0.375, 0.05);
  const words = letters(toys, note, { w: w * 0.92, h: h * 0.32 });
  words.position.set(0, -h * 0.325, 0.05);
  one.add(head, words);
  for (const side of [-1, 1]) one.add(toys.ball(0.07, toys.paint("#d3202c", { rough: 0.3 }), [side * w * 0.45, h * 0.46, 0.06]));
  return one;
}

// A wall of bricks, and a hole in it: [x, y, half its width, half its height].
function wall(toys, [hx, hy, hw, hh], [wide, high]) {
  const one = new Group();
  const [w, h] = [0.66, 0.31];
  const list = [];
  for (let row = 0; row * h < high; row += 1)
    for (let n = 0; n <= wide / w; n += 1) {
      const [x, y] = [-wide / 2 + (n + (row % 2) / 2) * w, FLOOR + (row + 0.5) * h];
      if (((x - hx) / (hw + 0.18)) ** 2 + ((y - hy) / (hh + 0.08)) ** 2 > 1) list.push([x, y, (row * 7 + n * 5) % 4, ((row * 3 + n * 11) % 5) * 0.02]);
    }
  const brick = toys.box(1, 1, 1, toys.paint("#ffffff", { rough: 0.85, light: 0.5 }));
  const bricks = new InstancedMesh(brick.geometry, brick.material, list.length);
  const clay = ["#8a4a3c", "#a05644", "#7a3f35", "#935142"].map((color) => new Color(color));
  list.forEach(([x, y, tone, deep], n) => {
    bricks.setMatrixAt(n, new Matrix4().makeScale(w - 0.035, h - 0.035, 0.34).setPosition(x, y, WALL - 0.17 + deep));
    bricks.setColorAt(n, clay[tone]);
  });
  bricks.castShadow = bricks.receiveShadow = true;
  const mortar = toys.slab(
    `mortar${[hx, hy, hw, hh, wide, high]}`,
    0.1,
    0.01,
    (s, hole) => {
      s.moveTo(-wide / 2, FLOOR);
      s.lineTo(wide / 2, FLOOR);
      s.lineTo(wide / 2, FLOOR + high);
      s.lineTo(-wide / 2, FLOOR + high);
      s.lineTo(-wide / 2, FLOOR);
      hole().absellipse(hx, hy, hw + 0.02, hh - 0.02, 0, PI * 2);
    },
    toys.paint("#4b4440", { rough: 0.95, light: 0.4 }),
    [0, 0, WALL - 0.2],
  );
  one.add(bricks, mortar);
  one.end = () => bricks.dispose();
  return one;
}

// The beam of a torch: from its glass, 1 long, to a spot 1 in radius.
function beam(toys) {
  const one = new Mesh(
    toys.keep("beam", () => new ConeGeometry(1, 1, 40, 1, true).translate(0, -0.5, 0).rotateX(-PI / 2)),
    toys.keep(
      "beamlight",
      () =>
        new MeshBasicMaterial({
          color: "#ffe9a6",
          transparent: true,
          opacity: 0.075,
          blending: AdditiveBlending,
          depthWrite: false,
          side: DoubleSide,
          fog: false,
        }),
    ),
  );
  one.renderOrder = 5;
  return one;
}

function torch(toys) {
  const one = new Group();
  const [dark, glass] = [toys.paint("#5d6b85", { rough: 0.35 }), toys.paint("#fff6c9", { glow: 2, rough: 0.3 })];
  one.add(
    toys.rod(0.06, 0.34, dark, [0, 0, -0.1], [PI / 2, 0, 0]),
    toys.rod(0.12, 0.16, dark, [0, 0, 0.14], [PI / 2, 0, 0], 0.07),
    toys.rod(0.105, 0.02, glass, [0, 0, 0.23], [PI / 2, 0, 0]),
  );
  return one;
}

const fan = (toys) => {
  const one = new Group();
  const [white, red] = [toys.paint("#ffffff", { rough: 0.5, glow: 0.1 }), toys.paint("#d3202c", { rough: 0.5 })];
  for (const n of [-1, 0, 1]) {
    const card = new Group();
    card.add(toys.box(0.2, 0.3, 0.012, white, [0, 0.13, n * 0.012]), toys.box(0.09, 0.09, 0.014, red, [0, 0.14, n * 0.012 + 0.002], [0, 0, PI / 4]));
    card.rotation.z = -n * 0.35;
    one.add(card);
  }
  return one;
};

// What is behind the hole: three of them around a table, with a lamp over it, and what they have brought along.
function hideout(toys, round, k) {
  const one = new Group();
  const [w, h, deep] = [4.4, 2.9, 2.2];
  const paper = toys.paint(round === 2 ? "#5f8f6a" : "#7b5a44", { rough: 0.9, light: 0.5 });
  const boards = toys.paint("#6b4a34", { rough: 0.7 });
  one.add(
    toys.box(w, h, 0.05, paper, [0, h / 2 - 0.1, -deep]),
    toys.box(0.05, h, deep, paper, [-w / 2, h / 2 - 0.1, -deep / 2]),
    toys.box(0.05, h, deep, paper, [w / 2, h / 2 - 0.1, -deep / 2]),
  );
  one.add(toys.box(w, 0.08, deep, boards, [0, -0.04, -deep / 2]), toys.box(w, 0.05, deep, paper, [0, h - 0.1, -deep / 2]));
  const wood = toys.paint("#a8703f", { rough: 0.5 });
  if (round !== 2) one.add(toys.rod(0.52, 0.07, wood, [0, 0.62, -0.85]), toys.rod(0.07, 0.6, wood, [0, 0.3, -0.85]));
  const lamp = new Group();
  lamp.add(
    toys.rod(0.012, 0.6, toys.paint("#17181d"), [0, 0.42, 0]),
    toys.rod(0.34, 0.24, toys.paint("#1f8a4c", { rough: 0.3, double: true }), [0, 0.04, 0], [0, 0, 0], 0.08),
    toys.ball(0.1, toys.paint("#fff3b0", { glow: 1.8 }), [0, -0.08, 0]),
  );
  lamp.position.set(0, 2.1, -0.85);
  one.add(lamp);
  one.lamp = lamp;
  one.mates = [];
  if (round === 2) {
    const red = toys.paint("#c23b5a", { rough: 0.7 });
    // An armchair, a plant, a picture of the board, and somebody who fries an egg.
    one.add(
      toys.brick(1, 0.45, 0.7, 0.14, red, [0, 0.3, -1]),
      toys.brick(1, 1, 0.24, 0.12, red, [0, 0.75, -1.35]),
      toys.brick(0.22, 0.62, 0.7, 0.1, red, [-0.56, 0.42, -0.95]),
      toys.brick(0.22, 0.62, 0.7, 0.1, red, [0.56, 0.42, -0.95]),
    );
    one.add(
      toys.brick(0.86, 0.7, 0.05, 0.03, toys.paint("#d9a036", { metal: 0.6, rough: 0.3 }), [-1.15, 1.75, -deep + 0.06]),
      toys.box(0.7, 0.54, 0.02, toys.paint("#dff1fb", { rough: 0.7 }), [-1.15, 1.75, -deep + 0.1]),
    );
    for (const [r, color] of [[0.22, "#17181d"], [0.15, "#f2ead9"], [0.06, "#d3202c"]]) one.add(toys.rod(r, 0.02 + (0.3 - r) * 0.1, toys.paint(color, { rough: 0.6 }), [-1.15, 1.75, -deep + 0.12], [PI / 2, 0, 0])); // prettier-ignore
    one.add(
      toys.rod(0.14, 0.24, toys.paint("#d9773f", { rough: 0.6 }), [1.55, 0.12, -0.5], [0, 0, 0], 0.18),
      toys.ball(0.3, toys.paint("#35a653", { rough: 0.6 }), [1.55, 0.5, -0.5], [1, 1.2, 1]),
    );
  }
  if (round < 3)
    TEAM.forEach((hair, n) => {
      const mate = pfeil(toys, round === 2 && n === 0 ? { hair, hat: "chef" } : { hair });
      const cards = round === 2 ? null : fan(toys);
      if (cards) mate.body.add(cards);
      if (round === 2 && n === 0) {
        const pan = new Group();
        const iron = toys.paint("#22242c", { rough: 0.4 });
        pan.add(
          toys.rod(0.22, 0.05, iron, [0, 0, 0]),
          toys.rod(0.02, 0.32, iron, [-0.32, 0, 0], [0, 0, PI / 2]),
          toys.rod(0.14, 0.02, toys.paint("#ffffff", { rough: 0.5 }), [0, 0.035, 0]),
          toys.ball(0.05, toys.paint("#ffc21a"), [0, 0.05, 0]),
        );
        pan.position.set(0.62, 0.62, 0.32);
        mate.body.add(pan);
        one.pan = pan;
      }
      mate.cards = cards;
      mate.scale.setScalar(k);
      mate.at = round === 2 ? [[-1.05, 0, -0.6], [0, 0.42, -0.8], [0.98, 0, -0.5]][n] : [[-0.92, 0, -0.7], [0, 0.12, -1.45], [0.92, 0, -0.7]][n]; // prettier-ignore
      mate.position.set(...mate.at);
      mate.rotation.y = round === 2 ? 0 : [1, 0, -1][n];
      one.add(mate);
      one.mates.push(mate);
    });
  return one;
}

export function search({ d, toys, all, board, round, say, up }) {
  const { key } = d.stage;
  const was = key.position.clone();
  const flies = round === 2;
  const helps = round > 2;
  // On an upright screen the poster hangs above the hole.
  const hole = up ? [0, 0.42, 1.5, 0.95] : [2.35, 0.02, 1.9, 1.22];
  const paper = up ? [2.5, 2.35] : [2.9, 2.75];
  const place = up ? [-0.1, 2.72] : [-2.35, helps ? 2 : 0.75];
  const bricks = wall(toys, hole, up ? [8, 9] : [17, 8]);
  const home = hideout(toys, round, 0.98);
  home.scale.setScalar(up ? 0.8 : 1);
  home.position.set(hole[0], hole[1] - hole[3] + 0.12, WALL - 0.45);
  const sheet = poster(toys, [say("search_missing"), say(`search_poster_${round}`)], paper);
  sheet.position.set(...place, WALL + 0.08);
  sheet.rotation.z = 0.04;
  const words = say(`search_${round}`);
  const lines = words.split("|").length;
  const talk = bubble(
    toys,
    words,
    up ? { w: 2.5, h: lines > 1 ? 0.95 : 0.7, lean: helps ? 0.3 : -0.2 } : { w: 3, h: lines > 1 ? 1.15 : 0.85, lean: helps ? 0.4 : -0.3 },
  );
  // Who looks for them. The third time it is all of them, with caps as a disguise.
  const team = (helps ? TEAM : ["#5b7bd5"]).map((hair) => {
    const one = pfeil(toys, { hair, hat: "cap" });
    one.light = torch(toys);
    one.body.add(one.light);
    return one;
  });
  const nose = dog(toys, { hair: "#ffffff" });
  nose.hero.removeFromParent();
  const ray = beam(toys);
  const copter = flies ? helicopter(toys) : null;
  all.add(bricks, home, sheet, talk, ...team, nose.one, ray, ...(copter ? [copter] : []));
  // What toys mirror doesn't follow the lamps of the hall, so it is made dark here, and is as it was at the end.
  const paints = new Map();
  all.traverse(({ material }) => material?.envMapIntensity !== undefined && paints.set(material, material.envMapIntensity));
  const mirrors = (share) => paints.forEach((light, paint) => (paint.envMapIntensity = light * share));
  const size = up ? 0.8 : helps ? 1 : 1.12;
  const spots = up ? (helps ? [-1.15, -0.25, 0.65] : [-1.05]) : helps ? [-3.9, -2.75, -1.6] : [-3.5];
  const [front, dogs] = up ? [2.9, helps ? 1.35 : 0.55] : [2.7, helps ? -0.2 : -1.6];
  const [aim, from, flat] = [new Vector3(), new Vector3(), new Vector3()];
  // What the light looks at, one after the other: x, y, and how wide it is.
  const looks = [
    [0, [place[0] + (up ? 1 : 2.2), FLOOR + 0.6, 0.55]],
    [0.75, [place[0] + (up ? 1 : 2.2), FLOOR + 0.6, 0.55]],
    [POSTER, [place[0], place[1], up ? 1.5 : 1.75]],
    [LEAVES, [place[0], place[1], up ? 1.5 : 1.75]],
    [LEAVES + 0.45, up ? [1.2, 1.2, 0.7] : [0, -0.6, 0.8]],
    [LEAVES + 0.8, up ? [-1, 0.3, 0.7] : [0.7, 0.9, 0.8]],
    [FINDS, [hole[0], hole[1], up ? 1.35 : 1.75]],
  ];
  return {
    long: 7,
    low: 0,
    seen: [
      [board],
      [bricks],
      [ray],
      [home, 99],
      [nose.one, 1.4, LEAVES],
      [sheet, POSTER - 0.2, LEAVES],
      [talk, FINDS + 0.6],
      ...team.map((one) => [one, 0.6, 99]),
      ...(copter ? [[copter, 1.3, 99]] : []),
    ],
    sounds: [
      [CLICK, "tick"],
      ...(flies ? [[0.4, "motor", { volume: 0.5, until: FINDS }]] : []),
      [POSTER + 0.15, "ohh", { volume: 0.4 }],
      [LEAVES + 0.1, "bark"],
      [FINDS, helps ? "ding3" : "pop"],
      [FINDS + 0.35, helps ? "boing" : "squeak"],
      [FINDS + 0.75, "laugh"],
    ],
    camera: { from: [-0.4, -0.1, 12.4], to: [0, 0.2, 0], fov: 28 },
    high: { from: [-0.2, 0.6, 12.8], to: [0, 1, 0], fov: 28 },
    at(t) {
      const on = t > CLICK ? 1 : 0;
      const found = smooth(t, FINDS + 0.1, FINDS + 0.4);
      // The third time there is nobody in the hole, and the light turns to those who hold it.
      const turned = helps ? smooth(t, FINDS + 0.5, FINDS + 0.8) : 0;
      let look = looks[0][1];
      for (let n = 1; n < looks.length; n += 1)
        if (t >= looks[n - 1][0]) look = looks[n - 1][1].map((one, k) => mix(one, looks[n][1][k], smooth(t, looks[n - 1][0], looks[n][0])));
      const shaky = (1 - found) * 0.04;
      aim.set(look[0] + wave(t, 5) * shaky, look[1] + wave(t, 6.3, 1) * shaky, WALL);
      const wide = look[2] + found * (up ? 0.25 : 0.35);
      team.forEach((one, n) => {
        const go = out(t, 0, 1.1 + n * 0.1, 2);
        one.position.set(
          mix(-7, spots[n], go) + smooth(t, LEAVES, FINDS) * (up || helps ? 0 : 0.9),
          FLOOR + Math.abs(Math.sin(go * PI * 3)) * 0.25,
          front - n * 0.15,
        );
        one.scale.setScalar(size);
        one.rotation.y = mix(up ? 2.75 : 2.3, 0.15, turned) - (up ? 0 : 0.2 * smooth(t, LEAVES, FINDS));
        one.arm(0, mix(0.35, 0.5, turned), mix(1.2, 0.1, turned));
        one.arm(1, 0.1 + turned * 0.3, 0.2);
        one.light.position.set(-0.36, 0.92, mix(0.42, 0.3, turned));
        one.light.rotation.x = -0.35;
        one.light.visible = t > CLICK + n * 0.12;
        one.eyes.look(turned ? wave(t, 5, n) * 0.8 : 0.3, 0.1);
        one.mouth(turned > 0.5 ? 1 : 0);
      });
      // The dog has its nose on the ground, until it has found something.
      const runs = out(t, 0.2, 1.5, 2);
      nose.one.position.set(mix(-8, dogs, runs) + (helps || up ? 0 : smooth(t, LEAVES, FINDS) * 1.2), FLOOR, front - (up ? 0.6 : 0.5));
      nose.one.scale.setScalar(up ? 0.5 : 0.72);
      nose.one.rotation.y = mix(1.5, up ? 2.6 : 1.9, found);
      nose.head.rotation.x = mix(0.55 + wave(t, 12) * 0.07, -0.25, found);
      nose.head.position.y = mix(1.15, 1.5, found);
      nose.tail.rotation.z = wave(t, 8 + found * 12) * 0.5;
      nose.eyes.look(0, 0.2);
      if (copter) {
        const come = out(t, 0.3, 1.4, 2);
        const over = smooth(t, LEAVES, FINDS);
        copter.position.set(mix(up ? 4 : 8, mix(0.4, 0.6, over), come), (up ? mix(3.9, 3.1, over) : 2.2) + wave(t, 4) * 0.06, up ? 4.2 : 3.2);
        copter.scale.setScalar(up ? 0.4 : 0.56);
        copter.rotation.set(0.1, PI, 0);
        copter.blades.rotation.y = t * 17;
        copter.back.rotation.z = t * 19;
        from.copy(copter.position).y -= up ? 0.35 : 0.5;
      } else {
        const first = team[0];
        first.updateMatrixWorld(true);
        first.light.getWorldPosition(from);
        // The mirror of the picture may stand on another side: only the place in the hall counts.
      }
      // The key light of the hall is the torch: it stands where that is, and looks where that looks.
      const far = from.distanceTo(aim);
      if (turned > 0) {
        aim.lerp(flat.set(spots[1] ?? spots[0], FLOOR + 1.1, front), turned);
        key.position.set(mix(from.x, 1, turned), mix(from.y, 2.5, turned), mix(from.z, 10, turned));
      } else key.position.copy(from);
      // The hall points this light at the board, as deep as the middle of the stage: there the board is, too small to see.
      board.position.lerpVectors(from, aim, turned > 0 ? 1 : from.z / (from.z - WALL));
      board.scale.setScalar(0.0001);
      const spread = turned > 0 ? mix(Math.atan(wide / far), 0.26, turned) : Math.atan(wide / far);
      ray.position.copy(from);
      ray.lookAt(aim);
      ray.scale.set(wide, wide, far);
      ray.visible = on > 0 && turned < 0.3;
      home.lamp.rotation.z = wave(t, 2) * 0.06;
      home.visible = t > FINDS - 0.5;
      home.mates.forEach((one, n) => {
        // They play on until the light finds them, and then nobody moves.
        const busy = 1 - found;
        const start = hit(t, FINDS + 0.12, 5);
        one.position.y = one.at[1] + start * 0.18 * Math.abs(wave(t, 14, n));
        one.eyes.look(mix(0, [-0.5, 0, 0.5][n] * (flies ? 0 : 1), found), mix(-0.6, 0, found));
        one.eyes.shut(Math.max(0, hit(t, FINDS + 1.2 + n * 0.12, 14)));
        one.rotation.y = mix(flies ? [0.5, 0, -0.5][n] : [1, 0, -1][n], [0.25, 0, -0.25][n], found);
        one.mouth(found > 0.5 && !flies ? 1 : 0);
        one.both(flies ? 0.25 + (n === 2 ? found * (0.55 + wave(t, 11) * 0.2) : 0) : 0.3 + busy * wave(t, 6, n * 2) * 0.05, flies ? 0.3 : 1);
        if (one.cards) {
          one.cards.position.set(0.02, 0.62 + (n === 1 ? found * 0.35 : 0), 0.52);
          one.cards.rotation.set(-0.2, n === 1 ? PI * (1 - found) : PI, 0);
        }
      });
      if (home.pan) home.pan.position.y = 0.62 + Math.max(0, wave(t, 6)) * 0.08;
      const says = land(t, FINDS + (helps ? 0.9 : 0.4), FINDS + (helps ? 1.2 : 0.7), 0.2);
      talk.visible = says > 0.01;
      talk.scale.setScalar(Math.max(0.01, says));
      if (helps) talk.position.set(spots[1] + 0.1, FLOOR + 1.95 * size + 0.05, front);
      else talk.position.set(hole[0] + (flies ? (up ? 0.75 : 0.95) : 0), hole[1] + (up ? 0.75 : 0.95), WALL + 0.9);
      talk.rotation.z = wave(t, 4) * 0.02;
      const dusk = smooth(t, 0, 0.45);
      mirrors(mix(0.8, 0.055, dusk) + found * 0.12);
      // The picture goes along with the light, and close to what it finds.
      const near = helps ? turned : smooth(t, FINDS - 0.3, FINDS + 0.45);
      const read = smooth(t, 0.9, POSTER + 0.2) * (1 - smooth(t, LEAVES, LEAVES + 0.5));
      const [x, y, z] = up ? [0, helps ? 0.1 : 0.7, 9.6] : helps ? [-1.7, -0.1, 9.4] : [1.55, 0.1, 9.2];
      return {
        from: [mix(mix(-0.4, -1.1, read), x * 0.8, near), mix(up ? 0.6 : -0.1, y, near), mix(mix(up ? 12.8 : 12.4, up ? 11.8 : 10.8, read), z, near)],
        to: [mix(mix(0, up ? 0 : -1.4, read), x, near), mix(mix(up ? 1 : 0.2, up ? 1.5 : 0.35, read), y, near), 0],
        cue: "black",
        pace: t < 0.1 ? 30 : 14,
        light: {
          key: on * mix(8.5, 5.2, turned),
          keyWide: spread,
          env: mix(0.3, 0.015, dusk) + found * 0.03,
          rim: mix(0.8, 0.05, dusk) + found * 0.05,
          people: 0.04,
          phones: 0.5,
          rings: 0.04,
          exposure: 1.05,
          bloom: 0.16,
          contrast: 0.35,
        },
      };
    },
    end() {
      mirrors(1);
      key.position.copy(was);
      bricks.end();
    },
  };
}
