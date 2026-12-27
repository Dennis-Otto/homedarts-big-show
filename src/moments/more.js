/* The moments between the small and the great: a leg, a high finish, a hundred, a bust, somebody goes out, a score is cut in half. */
import { Plane, Vector3 } from "three";
import { wallWords } from "../engine/arena.js";
import { across, beside, clamp, FLOOR, hit, into, jets, mix, out, PLATE, smooth } from "./kit.js";
import { thrown } from "../engine/props.js";

// The board stands behind, the darts are in it, and the words stand on the floor before it: on an upright screen below it, both as
// wide as the picture. `far` is how far away the camera is.
function behind(d, { darts, color, colors, y = 1.35, z = -2.4, size = 1.08, far = 12 }) {
  const { board } = d.stage;
  const place = { y: mix(y, 1.72, d.tall), z, size: mix(size, Math.min(1.32, across(d, far - z) / 3.24), d.tall) };
  board.group.position.set(0, place.y, z);
  board.group.scale.setScalar(place.size);
  board.glow({});
  d.pose(darts, color, 3);
  d.desk.colors(...colors, true);
  return place;
}
// Where a dart is in the hall.
const spotOf = ({ y, z, size }, dart) => (dart && dart.x !== null && dart.x !== undefined ? [dart.x * size, y + dart.y * size, z] : [0, y, z]);
// Each letter counts from when it has landed, and the board as soon as the camera has left the dart.
const showOf = (d, words, since, { board = since, to = Infinity } = {}) => [
  ...words.flatMap((word) => word.letters.map((of, n) => ({ of, from: typeof since === "function" ? since(n) : since, to }))),
  { ...d.stage.board.whole, from: typeof board === "function" ? board(0) : board },
];
const metalOf = (d, metal, color) => (metal === "own" ? d.set.metals.own(color) : [d.set.metals[metal], d.set.metals[`${metal}Side`]]);
function stand(d, text, metal, color, { room = 8, high = 2, z = 1.8, far = 12 } = {}) {
  const [front, side] = metalOf(d, metal, color);
  const word = d.set.word(String(text).toLocaleUpperCase(), "gold", { front, side });
  word.fill(Math.min(room, across(d, far - z)), high, d.tall);
  word.group.position.set(0, FLOOR, z);
  d.stage.props.add(word.group);
  return word;
}
const shock = (d, t, at, y = 0.4, power = 0.045) => {
  const after = t - at;
  d.stage.film.set.shock.value = after > 0 && after < 0.6 ? [0.5, y, 0.05 + out(after, 0, 0.6, 2) * 1.2, power * (1 - after / 0.6)] : [0, 0, 0, 0];
  d.stage.floor.uniforms.wave.value = [0, 1.6, Math.max(0, after) * 9, after > 0 ? 2.2 * Math.exp(-after * 2) : 0];
};

// A word that falls out of the roof, with as much of a party as it deserves.
export function word(d, { darts = [], text, metal = "silver", color, name = "", more = [], sound = "sting", big = false, record = null }) {
  const { set, stage, desk } = d;
  behind(d, { darts, color, colors: [color, d.theme.second] });
  const made = stand(d, text, metal, color, { room: 8.4, high: big ? 2.2 : 1.8, far: 11.8 });
  set.colors(color, "#ffffff", d.theme.second, "#ffd98a");
  const LAND = 0.34;
  return {
    show: showOf(d, [made], (n) => LAND + n * 0.03 - 0.2, { board: LAND }),
    long: big ? 4.6 : 3.2,
    sounds: [
      [0.05, "whoosh"],
      [LAND, sound],
    ],
    at(t) {
      const { view } = stage;
      made.letters.forEach((one, n) => {
        const when = LAND + n * 0.03;
        const k = into(t, when - 0.3, when, 2);
        one.visible = t > when - 0.3;
        one.position.y = (1 - k) * (8 / made.rise) + 0.014 * hit(t, when, 7) * Math.sin((t - when) * 40);
        one.rotation.x = (1 - k) * -0.8;
      });
      const after = Math.max(0, t - LAND);
      view.from.set(Math.sin(after * 0.25) * mix(1.4, 0.6, d.tall), 0.1 + after * 0.12, 12.6 - out(t, 0, 1) * 0.8);
      view.to.set(0, 0.25, 0);
      view.low = PLATE * d.tall;
      view.fov = 27 + 4 * hit(t, LAND, 5);
      view.roll = 0;
      view.shake = 1.6 * hit(t, LAND, 5);
      set.metals.shine(0.8 + t * 0.6);
      desk.cue("party", { pace: 14, more: big ? {} : { burst: 0.3, beams: 0.5, people: 0.8, wild: 0.5, cool: 0.6 }, mode: "up" });
      shock(d, t, LAND);
      set.smoke.uniforms.from.value.set(0, FLOOR, 1.9);
      set.smoke.at(t - LAND);
      if (big) set.paper.at(t - LAND);
      if (t > 0.6) d.titles.third("word", name || more[0] || "", color, name ? more : more.slice(1), record);
    },
    end: () => made.group.removeFromParent(),
  };
}

// A leg, or a set: the dart that did it once more, then the name in the color of the player.
export function leg(d, { darts, name, color, more = [], text, big, record = null }) {
  const { set, stage, desk } = d;
  const { board } = stage;
  const place = behind(d, { darts, color, colors: [color, d.theme.second] });
  const made = stand(d, name, "own", color, { room: 8.2, high: big ? 2.1 : 1.7 });
  set.colors(color, "#ffffff", color, "#ffd98a");
  wallWords(stage.wall, record ?? text, record ? "#ffb63d" : "#ffffff");
  const last = darts.at(-1);
  const at = spotOf(place, last);
  const TURN = 0.62;
  const LAND = 0.98;
  set.fire.set(
    big
      ? beside(d, [
          [-5, -1.4, LAND],
          [5, -1.4, LAND + 0.05],
          [-3.5, -3.2, LAND + 0.2],
          [3.5, -3.2, LAND + 0.25],
        ])
      : [],
  );
  return {
    show: showOf(d, [made], LAND + 0.15),
    long: big ? 5 : 3.9,
    sounds: [
      [0, "dart1"],
      [0.1, "whoosh", { volume: 0.7 }],
      [LAND - 0.02, "leg"],
    ],
    at(t) {
      const { view } = stage;
      if (last) d.fly(darts.length - 1, last, { part: clamp(t / 0.11), after: Math.max(0, t - 0.11), near: true });
      const k = smooth(t, 0.42, LAND + 0.1);
      const after = Math.max(0, t - LAND);
      // Down from the dart to the name, and a little around both.
      const side = mix(1, 0.3, d.tall);
      view.from.set(
        mix(at[0] + 0.5 * side, (-2.6 + after * 0.9) * side, k),
        mix(at[1] - 0.3, mix(-0.9, -0.3, d.tall) + after * 0.25, k),
        mix(at[2] + 1.7, 12 - after * 0.25, k),
      );
      view.low = PLATE * d.tall * k;
      view.to.set(mix(at[0], 0, k), mix(at[1], 0.3, k), mix(at[2], 0, k));
      view.fov = mix(34, 26, k) + 3 * hit(t, LAND, 5);
      view.roll = mix(-0.1, 0, k);
      view.shake = 0.4 * hit(t, 0.11, 9) + 1.4 * hit(t, LAND, 5);
      made.letters.forEach((one, n) => {
        // The letters turn out of the floor, one after the other.
        const when = TURN + n * Math.min(0.05, 0.4 / made.letters.length);
        const up = out(t, when, when + 0.42, 3);
        one.visible = t > when;
        one.position.y = (1 - up) * -1.1;
        one.rotation.set(0, (1 - up) * 2.6, 0);
      });
      set.metals.shine(0.5 + t * 0.8);
      desk.cue(t < 0.45 ? "leg" : "party", {
        pace: t < 0.45 ? 8 : 9,
        more: { cool: 0.35, words: 0.5, burst: big ? 0.7 : 0.3, wild: big ? 1 : 0.7, env: 0.5 },
        mode: "up",
      });
      board.crown.uniforms.hit.value = [0, t % 0.95, 1.4, 0];
      stage.tubes.uniforms.kick.value = 2 * hit(t, LAND, 1.8);
      shock(d, t, LAND);
      if (t < TURN) set.sparks.burst(at[0], at[1], at[2] + 0.06, { fast: 3.4, wide: 1.1, fall: 3, life: 0.6, size: 0.7 }).at(t - 0.11);
      else set.sparks.burst(0, FLOOR + 0.05, 1.9, { fast: 8, wide: 1.8, fall: 7, life: 1.1, way: [0, 0.7, 0.3], heat: color }).at(t - LAND);
      set.fire.at(t);
      set.paper.uniforms.spread.value = 1;
      set.paper.at(big ? t - LAND : -1);
      set.more
        .fountain(
          jets(d, [
            [-5.6, FLOOR, 0.2],
            [5.6, FLOOR, 0.2],
          ]),
          { long: 1.4, fast: 8 },
        )
        .at(t - LAND);
      if (record) set.rain.at(t - LAND);
      if (t > LAND + 0.15) d.titles.third("leg", text, color, more, record);
    },
    end: () => made.group.removeFromParent(),
  };
}

// A high finish, nine marks, a training that is done: the way there dart by dart, then its number in gold.
export function finish(d, { darts, name, color, text, more = [], record = null, metal = "gold" }) {
  const { set, stage, desk } = d;
  const { board } = stage;
  const place = behind(d, { darts, color, colors: ["#ffa51f", d.theme.second], y: 1.2, z: -1.6, size: 1.15 });
  const made = stand(d, text, metal, color, { room: 7, high: 2.3, z: 1.9 });
  set.colors("#ffb52e", "#fff4d6", color, "#ffd98a");
  wallWords(stage.wall, record ?? text, record ? "#ffb63d" : "#ffffff");
  const way = darts.filter((dart) => dart.x !== null && dart.x !== undefined);
  const STEP = 0.52;
  const RISE = way.length * STEP + 0.05;
  const LAND = RISE + 0.5;
  set.fire.set(
    beside(d, [
      [-4.8, -1.4, LAND],
      [4.8, -1.4, LAND + 0.04],
      [-3.3, -3.2, LAND + 0.18],
      [3.3, -3.2, LAND + 0.22],
    ]),
  );
  const spot = (n) => spotOf(place, way[n]);
  return {
    show: showOf(d, [made], RISE + 0.1, { board: LAND }),
    long: LAND + 4.4,
    sounds: [...way.map((_, n) => [n * STEP + 0.08, `dart${1 + n}`]), [Math.max(0, LAND - 0.86), "rise"], [LAND, "leg"], [LAND, "boom"]],
    at(t) {
      const { view } = stage;
      const n = Math.min(way.length - 1, Math.floor(t / STEP));
      const after = Math.max(0, t - LAND);
      if (t < RISE && n >= 0) {
        const own = t - n * STEP;
        way.forEach((dart, k) => {
          const index = darts.indexOf(dart);
          if (k < n) d.fly(index, dart, { part: 1, after: 9 });
          else if (k > n) stage.darts[index].group.visible = false;
          else d.fly(index, dart, { part: clamp(own / 0.1), after: Math.max(0, own - 0.1), near: true });
        });
        const [x, y, z] = spot(n);
        view.shot = n + 1;
        view.from.set(x + (n % 2 ? -0.7 : 0.7) * mix(1, 0.4, d.tall) + own * 0.2, y - mix(0.4, 0.7, d.tall), z + 1.9 - own * 0.3);
        view.to.set(x, y, z);
        view.fov = 34;
        view.roll = n % 2 ? 0.1 : -0.1;
        view.shake = 0.5 * hit(own, 0.1, 9);
        set.sparks.burst(x, y, z + 0.06, { fast: 3.2, wide: 1.1, fall: 3, life: 0.5, size: 0.7 }).at(own - 0.1);
        d.titles.third(`way ${n}`, d.ui.bed(way[n].bed), color);
      } else {
        if (t < LAND) d.titles.off();
        const k = out(t, RISE, LAND + 0.3, 2);
        const side = mix(1, 0.35, d.tall);
        view.from.set(mix(1.6, -1.2 + after * 0.5, k) * side, mix(-1.1, 0.1 + after * 0.1, k), mix(7.5, 12.4, k) - after * 0.15);
        view.low = PLATE * d.tall;
        view.to.set(0, mix(-0.4, 0.2, k), mix(1.6, 0, k));
        view.fov = 27 + 4 * hit(t, LAND, 5);
        view.roll = 0;
        view.shake = 0.5 * smooth(t, RISE, LAND) * (t < LAND ? 1 : 0) + 2 * hit(t, LAND, 5);
        set.sparks.burst(0, FLOOR + 0.1, 2.1, { fast: 10, wide: 1.6, fall: 7, life: 1.4, way: [0, 0.8, 0.3], size: 1.4 }).at(t - LAND);
      }
      // It comes up out of the floor, out of its own light.
      const up = into(t, RISE, LAND, 1.6);
      made.group.visible = t > RISE;
      made.group.position.y = FLOOR - (1 - up) * made.rise * 1.05 + 0.04 * hit(t, LAND, 7) * Math.sin(t * 40);
      set.metals.shine(0.9 + t * 0.4);
      desk.cue(t < LAND ? "leg" : "party", {
        pace: t < LAND ? 10 : 15,
        more: t < LAND ? { key: 6, keyWide: 0.5, close: 0, dark: 0.9 } : { words: 0.55 },
        mode: after < 2 ? "up" : "cross",
      });
      desk.white = 0.2 * hit(t, LAND, 9);
      board.crown.uniforms.hit.value = [0, t < RISE ? t % STEP : after % 0.95, 1.5, 0];
      stage.tubes.uniforms.kick.value = 2.2 * hit(t, LAND, 1.8);
      shock(d, t, LAND);
      set.rays.uniforms.color.value.set("#7aa2ff");
      set.rays.set(0, 0.6, -2.6, 17, 0.2 * smooth(t, LAND, LAND + 0.2), 1);
      set.smoke.uniforms.from.value.set(0, FLOOR, 2);
      set.smoke.at(t - LAND);
      set.fire.at(t);
      set.paper.at(t - LAND);
      set.more
        .fountain(
          jets(d, [
            [-5.6, FLOOR, 0.2],
            [5.6, FLOOR, 0.2],
          ]),
          { long: 2.4 },
        )
        .at(t - LAND - 0.2);
      if (record) set.rain.at(t - LAND - 0.6);
      if (t > LAND + 0.5) d.titles.third("finish", name, color, more, record);
    },
    end: () => made.group.removeFromParent(),
  };
}

// A hundred and more: the number comes in like a train; from 140 on, it burns.
export function ton(d, { darts, name, color, text, hot, record = null }) {
  const { set, stage, desk } = d;
  behind(d, { darts, color, colors: [color, d.theme.second], y: 1.1, z: -1.8, size: 1.12, far: 11.6 });
  const made = stand(d, text, "silver", color, { room: 6.6, high: 2.1, z: 1.7, far: 11.6 });
  const STOP = 0.3;
  if (record) wallWords(stage.wall, record, "#ffb63d");
  const wide = (made.width * made.size) / 2;
  if (hot)
    set.fire.set(
      [-0.8, -0.4, 0, 0.4, 0.8]
        .map((k, n) => [k * wide, 1.1, STOP + 0.05 + Math.abs(n - 2) * 0.05])
        .concat([
          [-wide - 0.9, 1.4, STOP + 0.35],
          [wide + 0.9, 1.4, STOP + 0.4],
        ]),
    );
  return {
    show: showOf(d, [made], STOP, { board: 0 }),
    long: record ? 3.4 : hot ? 2.9 : 2.3,
    sounds: [
      [0, "whoosh"],
      [STOP, hot ? "fire" : "sting"],
      [STOP, "boom", { volume: hot ? 0.8 : 0.45 }],
    ],
    at(t) {
      const { view } = stage;
      const k = out(t, 0, STOP, 1.6);
      const lean = 0.3 * hit(t, STOP, 5) * Math.cos((t - STOP) * 16);
      made.group.position.x = -(1 - k) * 15;
      made.letters.forEach((one, n) => one.rotation.set(0, 0, t < STOP ? 0.12 : -lean * (1 + n * 0.2)));
      view.from.set((1.4 - t * 0.5) * mix(1, 0.5, d.tall), -0.5 + t * 0.15, 11.6);
      view.to.set(0, 0.15, 0);
      view.low = PLATE * d.tall;
      view.fov = 27 + 3 * hit(t, STOP, 5);
      view.roll = 0;
      view.shake = 1.5 * hit(t, STOP, 5);
      set.metals.shine(0.4 + t);
      const more = hot ? { cool: 0.25, people: 1.1 } : { burst: 0.2, beams: 0.5, people: 0.7, wild: 0.45, cool: 0.6 };
      desk.cue("party", { pace: 14, more: record ? { ...more, words: 0.5 } : more, mode: "fan" });
      set.sparks.burst(wide * 0.6, FLOOR + 0.04, 1.9, { fast: 9, wide: 0.7, fall: 6, life: 0.8, way: [1, 0.45, 0.4], size: 1.1 }).at(t - STOP + 0.08);
      shock(d, t, STOP);
      set.fire.mesh.material.uniforms.tall.value = 3.4;
      set.fire.at(hot ? t : -1);
      if (record) set.rain.at(t - STOP);
      if (t > 0.45) d.titles.third("ton", name, color, [], record);
    },
    end: () => {
      made.group.removeFromParent();
      set.fire.mesh.material.uniforms.tall.value = 4.2;
    },
  };
}

// Too much: the power fails, and the letters fall over like dominoes.
export function bust(d, { darts, name, color, text }) {
  const { set, stage, desk } = d;
  behind(d, { darts, color, colors: ["#ff3b2e", "#5a0d16"], y: 1.15, z: -1.8, size: 1.12, far: 11.4 });
  const made = stand(d, text, "red", color, { room: 7.4, high: 1.9, z: 1.7, far: 11.4 });
  const DROP = 0.2;
  const FALL = 0.95;
  return {
    show: showOf(d, [made], (n) => DROP + n * 0.02, { board: 0 }),
    long: 2.1,
    sounds: [
      [0, "bust1"],
      [FALL, "bust2", { volume: 0.7 }],
    ],
    at(t) {
      const { view } = stage;
      made.letters.forEach((one, n) => {
        const k = into(t, DROP - 0.2, DROP + n * 0.02, 2);
        const start = FALL + n * 0.1;
        const over = clamp((t - start) / 0.34);
        const bounce = over >= 1 ? 0.09 * hit(t, start + 0.34, 6) * Math.abs(Math.sin((t - start) * 20)) : 0;
        one.position.y = (1 - k) * (5 / made.rise);
        one.rotation.set((Math.PI / 2) * (over * over - bounce) * (over > 0 ? 1 : 0), 0, 0.05 * (n % 2 ? 1 : -1) * over);
        one.position.z = over * 0.3;
      });
      view.from.set((-1.8 + t * 0.5) * mix(1, 0.5, d.tall), 0.5, 11.4);
      view.to.set(0, mix(0, 0.3, d.tall), 0);
      view.low = PLATE * d.tall;
      view.fov = 27;
      view.roll = -0.03 + 0.02 * t;
      view.shake = 1.1 * hit(t, DROP, 6) + 0.7 * hit(t, FALL + 0.5, 5);
      desk.cue("night", {
        pace: t < 0.1 ? 40 : 6,
        more: { key: 2.4, keyWide: 0.6, env: 0.75, rim: 1.6, ring: 0.6, crown: 0.5, rings: 0.6, people: 0.25, dark: 0.35, edge: 0.95 },
      });
      stage.tubes.uniforms.kick.value = 1.4 * hit(t, 0.02, 9);
      shock(d, t, DROP, 0.4, 0.03);
      if (t > 0.5) d.titles.third("bust", name, color);
    },
    end: () => made.group.removeFromParent(),
  };
}

// Out: the dart of whoever did it goes through the name like a ball through the pins.
export function out3(d, { name, color, by, killer, out: word1 }) {
  const { set, stage, desk } = d;
  const { size, y } = behind(d, { darts: [], color, colors: ["#ff3b2e", d.theme.second], y: 1.5, z: -3.4, far: 11.2 });
  const made = stand(d, name, "silver", color, { room: 7.8, high: 1.8, z: 1.2, far: 11.2 });
  const HIT = 0.62;
  const dart = stage.darts[0];
  dart.tint(killer);
  dart.group.visible = true;
  const half = (made.width * made.size) / 2;
  // The letters fly to the side that the dart flies to, but none out of the picture: on an upright screen they fly high instead.
  const edge = across(d, 9.6) / 2;
  const throws = made.letters.map((one, n) => {
    const own = { from: [0, 0, 0], floor: 0, fall: 11, bounce: 0.4, times: 4 };
    const up = 5 + (n % 2) * 1.6 + d.tall * 2.4;
    const { turn } = thrown(99, { ...own, speed: [0, up, 0] });
    const [x, wide] = [one.home.x * made.size, Math.max(one.wide * made.size, made.rise) * 0.6];
    const goal = Math.min(edge - wide, x + mix(2.2 + (n % 3), 0.25 * ((n % 3) - 1), d.tall) * turn);
    return { ...own, speed: [(Math.max(goal, -edge + wide) - x) / turn, up, mix(1.4 - n * 0.6, 0.8 - (n % 4) * 1.1, d.tall)] };
  });
  return {
    show: showOf(d, [made], 0),
    long: 3.7,
    sounds: [
      [0, "whoosh"],
      [HIT, "boom"],
      [HIT, "bust2"],
    ],
    at(t) {
      const { view } = stage;
      const go = t / HIT;
      const x = mix(-half - 7, half + 7, go * 0.62);
      dart.group.position.set(x / size, (FLOOR + made.rise * 0.45 - y) / size, (1.2 + 3.4) / size);
      dart.group.rotation.set(0, -Math.PI / 2, 0);
      dart.group.scale.setScalar(2.8 / size);
      dart.body.rotation.z = t * 16;
      for (const one of dart.trails) {
        one.visible = true;
        one.material.uniforms.power.value = 1.4;
      }
      made.letters.forEach((one, n) => {
        const share = (one.home.x * made.size + half) / (2 * half);
        const when = HIT * (0.52 + 0.3 * share);
        const p = thrown(t - when, throws[n]);
        one.position.set(one.home.x + p.x / made.size, p.y / made.rise, p.z / made.size);
        const spin = clamp((t - when) * 1.4, 0, 1.9);
        one.rotation.set(spin * (n % 2 ? 2 : -1.6), spin * 1.2, p.rest ? -Math.PI / 2 : -spin * 2.2);
      });
      view.from.set((2.6 - t * 0.7) * mix(1, 0.4, d.tall), -0.6 + t * 0.2, 11.2);
      view.to.set(0, mix(-0.1, 0.25, d.tall), 0);
      view.low = PLATE * d.tall;
      view.fov = 27 + 4 * hit(t, HIT, 4);
      view.roll = 0;
      view.shake = 1.9 * hit(t, HIT, 5);
      set.metals.shine(0.5 + t * 0.5);
      desk.cue("party", { pace: 14, more: { cool: 0.3, wall: 0.3, tubes: 0.7, people: 0.8 }, mode: "fan" });
      set.sparks.burst(0, -0.9, 1.4, { fast: 9, wide: 1.2, fall: 6, life: 0.9, way: [1, 0.5, 0.4], size: 1.2 }).at(t - HIT * 0.6);
      shock(d, t, HIT * 0.7);
      if (t > 0.9) d.titles.third("out", by, killer, [`▶ ${name}`], word1);
    },
    end: () => {
      made.group.removeFromParent();
      dart.group.scale.setScalar(1);
    },
  };
}

// A score is cut in half, or sent back to nothing: a line of light, and what is above it slides off.
export function half(d, { darts, name, color, from, to, more = [] }) {
  const { set, stage, desk } = d;
  behind(d, { darts, color, colors: ["#ff5a3c", d.theme.second], y: 1.2, z: -2, far: 11.6 });
  stage.renderer.localClippingEnabled = true;
  const way = new Vector3(0.24, 1, 0).normalize();
  const planes = [new Plane(way.clone(), 0), new Plane(way.clone().negate(), 0)];
  const parts = planes.map((plane) => {
    const front = set.metals.silver.clone();
    const side = set.metals.silverSide.clone();
    front.onBeforeCompile = set.metals.silver.onBeforeCompile;
    front.clippingPlanes = side.clippingPlanes = [plane];
    const [w] = [set.word(from, "gold", { front, side })];
    w.fill(Math.min(6.6, across(d, 9.9)), 2, d.tall);
    w.group.position.set(0, FLOOR, 1.7);
    stage.props.add(w.group);
    return { w, plane, front, side };
  });
  const cut = FLOOR + parts[0].w.rise * 0.5;
  const fresh = stand(d, to, "red", color, { room: 5, high: 2, z: 1.7, far: 11.6 });
  const CUT = 0.42;
  const wide = parts[0].w.width * parts[0].w.size;
  return {
    // The upper half slides out of the picture.
    show: [...showOf(d, [parts[1].w], 0, { board: 0, to: 1.05 }), ...showOf(d, [fresh], 1.5)],
    long: 2.9,
    sounds: [
      [CUT - 0.1, "whoosh"],
      [CUT, "bust1"],
      [1.5, "boom", { volume: 0.6 }],
    ],
    at(t) {
      const { view } = stage;
      const slide = Math.max(0, t - CUT - 0.12);
      const gone = [slide * slide * 9, slide * slide * -2.16 - Math.max(0, slide - 0.35) ** 2 * 8, 0];
      parts[0].w.group.position.set(gone[0], FLOOR + gone[1], 1.7);
      parts[0].w.group.rotation.z = -slide * slide * 0.9;
      parts[0].plane.normal.copy(way).applyAxisAngle(new Vector3(0, 0, 1), parts[0].w.group.rotation.z);
      parts[0].plane.constant = -parts[0].plane.normal.dot(new Vector3(gone[0], cut + gone[1], 0));
      parts[1].plane.constant = way.y * cut;
      const sink = into(t, 1.05, 1.4, 2);
      parts[1].w.group.position.y = FLOOR - sink * 2.4;
      parts[0].w.group.visible = slide < 1.1;
      const k = into(t, 1.2, 1.5, 2);
      fresh.group.visible = t > 1.2;
      fresh.group.position.y = FLOOR + (1 - k) * 6;
      view.from.set((-1.4 + t * 0.4) * mix(1, 0.5, d.tall), 0, 11.6);
      view.to.set(0, mix(0.1, 0.25, d.tall), 0);
      view.low = PLATE * d.tall;
      view.fov = 27;
      view.roll = 0;
      view.shake = 0.8 * hit(t, CUT, 6) + 1.4 * hit(t, 1.5, 6);
      set.metals.shine(0.5 + t * 0.7);
      desk.cue("party", { pace: 12, more: { cool: 0.3, burst: 0, wall: 0.3, beams: 0.4, people: 0.6, wild: 0.3 }, mode: "fan" });
      set.sparks
        .burst(wide * (clamp((t - CUT + 0.1) / 0.14) - 0.5), cut, 2, { fast: 6, wide: 1.2, fall: 7, life: 0.7, way: [0.6, 0.5, 0.6] })
        .at(t - CUT + 0.1);
      shock(d, t, 1.5, 0.4, 0.03);
      if (t > 0.6) d.titles.third("half", name, color, more);
    },
    end: () => {
      for (const { w, front, side } of parts) {
        w.group.removeFromParent();
        front.dispose();
        side.dispose();
      }
      fresh.group.removeFromParent();
    },
  };
}
