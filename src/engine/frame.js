/*
 * The frame: what a moment is about stays in the picture, on a screen of any shape and during the whole move.
 *
 * A moment says once what counts, and since when: `show` is a list of things, or of { of, from, to } where a thing comes later or
 * goes, such as a letter that falls out of the roof; with `round`, it is a circle around the thing. It moves the camera as it likes.
 * The frame shifts that camera and takes it back by as little as is needed, never turning it, so the picture stays the one that the
 * moment wants. Before a moment begins, the frame goes through it once and knows what comes: so the camera is there in time, and
 * never jumps after something.
 */
import { MathUtils, Matrix4, Vector3 } from "three";
import { RINGS } from "../places.js";

const EDGE = [0.01, 0.035]; // of half the picture, which stays free around what counts: on a wide screen and on an upright one
const STEPS = [1 / 12, 1 / 5]; // of the rehearsal, in seconds: of a short moment, and of one longer than 6 seconds. It costs time just as a moment begins
const FINE = 1 / 50; // and where something happens at once
const SUDDEN = 0.03; // which is a change of the picture of so much, by how far the camera is away
const LASTS = 0.25; // seconds that it takes to leave its way for a thing that needs it
const FIRST = 2.2; // seconds that it goes through before the first picture: the camera's way depends on 1.6 seconds from then on
const READY = 0.5; // and the rest while the moment runs already, until then
const AHEAD = 0.4; // seconds that the camera begins before it has to be there
export const SWING = [0.02, 0.02, 0.014]; // how far a shake of 1 turns the camera, around each axis
const { abs, hypot, max, min, tan, PI } = Math;
const clamp = (value, low, high) => min(high, max(low, value));

// How far a shake turns the camera: on a narrow picture less to the sides, or it would throw everything out of it.
export function swingOf({ shake }, wide) {
  const slim = min(1, wide / 1.55);
  return [shake * SWING[0], shake * SWING[1] * slim, shake * SWING[2] * slim];
}

// From 1 on an upright screen to 0 on a wide one. Upright, where all of a moment is made anew, there is some room around what counts,
// also for the title and for the light around the board. A wide picture has the things as large as they get: there the camera goes
// back only as far as something would be cut off.
export const slimOf = (wide) => 1 - MathUtils.smoothstep(wide, 0.66, 1.2);

const turn = new Matrix4();

// Which of what two steps want can move the camera there: not a side with room enough.
const tight = ({ wants: one }, { wants: two }) => [0, 1, 2, 3, 4].filter((n) => !n || (n % 2 ? max(one[n], two[n]) > -SUDDEN : min(one[n], two[n]) < SUDDEN));

// The middle of a thing and half its size along each of its axes, in its own space.
const boxes = new WeakMap();
function boxOf(geometry) {
  if (!boxes.has(geometry)) {
    geometry.computeBoundingBox();
    const { min: a, max: b } = geometry.boundingBox;
    boxes.set(geometry, [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, (b.x - a.x) / 2, (b.y - a.y) / 2, (b.z - a.z) / 2]);
  }
  return boxes.get(geometry);
}

// Tells `see` each part of a thing that has its place in the hall already, and moves the parts of it to theirs. With `round`, it is
// the circle around the thing.
function parts(thing, round, see) {
  if (!thing.visible) return;
  if (round) return see(null, thing.matrixWorld.elements, round);
  const { geometry, material } = thing;
  if (geometry && !material.isShaderMaterial) see(boxOf(geometry), thing.matrixWorld.elements);
  for (const child of thing.children) {
    if (!child.visible) continue;
    child.updateWorldMatrix(false, false);
    parts(child, 0, see);
  }
}

// Moves a thing to its place in the hall, and whatever it stands on. `done` has what is there already: letters share a word.
function settle(thing, done) {
  if (done.has(thing)) return;
  done.add(thing);
  if (thing.parent) settle(thing.parent, done);
  thing.updateWorldMatrix(false, false);
}

export class Frame {
  constructor(view, floor) {
    Object.assign(this, { view, floor, wide: 1, plan: [], show: [], left: [] });
    this.axes = [new Vector3(), new Vector3(), new Vector3()];
    this.up = new Vector3();
  }

  // Goes through a moment once, for a picture of this shape: up to a little after `now`, and through the rest with `more`.
  rehearse(moment, wide, now = 0) {
    this.wide = wide;
    this.slim = slimOf(wide);
    this.show = (moment.show ?? []).map((one) => ({ from: 0, to: Infinity, ...(one.of ? one : { of: one }) }));
    this.plan = [];
    this.left = [];
    if (!this.show.length) return;
    const step = moment.long > 6 ? STEPS[1] : STEPS[0];
    const times = [...Array(Math.ceil(moment.long / step) + 1).keys()].map((n) => n * step);
    // Whatever counts from now on has to be in the picture now, and where it bangs, things jump: just behind that as well.
    const bangs = (moment.sounds ?? []).map(([at]) => at + 1 / 60);
    for (const time of [...this.show.map(({ from }) => from), ...bangs])
      if (time > 0 && time < moment.long && times.every((one) => abs(one - time) > 1 / 200)) times.push(time);
    this.moment = moment;
    this.steps = [];
    this.halves = [];
    this.judged = 0;
    this.left = times.sort((a, b) => a - b);
    this.go(this.left.filter((time) => time <= now + FIRST).length);
  }

  // Whether there is more of it to go through.
  get open() {
    return this.left.length > 0;
  }

  // The next part of it: as much for each picture as it takes to be ready in time.
  more(time, delta) {
    const { length } = this.left;
    this.go(time + delta < READY ? Math.ceil((length * delta) / (READY - time)) : length);
  }

  // Goes through the next steps. Before the last of them there is no new plan: up to then, the one there is reaches far enough.
  go(count) {
    const { view, moment, steps, halves } = this;
    const look = (time) => {
      this.ready();
      moment.at(time, 0);
      const far = view.from.distanceTo(view.to);
      const needs = this.needs(time);
      return { time, shot: view.shot ?? 0, far, needs, wants: needs ? this.wants(needs).map((one) => one / far) : null };
    };
    for (const time of this.left.splice(0, count)) {
      const next = look(time);
      if (steps.length) this.between(steps.at(-1), next, look, steps);
      steps.push(next);
    }
    if (this.plan.length && this.open) return;
    this.peaks(steps, look, halves);
    this.lay([...steps, ...halves].sort((a, b) => a.time - b.time));
  }

  // The way of the camera through all of these steps.
  lay(list) {
    // What is around a step in time, in the same shot.
    const around = (n, tell) => {
      const { time, shot } = list[n];
      const close = (k) => list[k] && Math.abs(list[k].time - time) <= AHEAD;
      for (let k = n; close(k); k -= 1) if (list[k].shot === shot) tell(list[k], k);
      for (let k = n + 1; close(k); k += 1) if (list[k].shot === shot) tell(list[k], k);
    };
    const spans = list.map((_, n) => ((list[n + 1] ?? list[n]).time - (list[n - 1] ?? list[n]).time) / 2 + 1e-4);
    const soft = (n, values) => {
      let [sum, all] = [0, 0];
      around(n, ({ time }, k) => {
        const weight = (AHEAD + 1e-3 - abs(time - list[n].time)) * spans[k];
        sum += weight * values[k];
        all += weight;
      });
      return sum / all;
    };
    // As far back as the furthest of the steps around it, and there smoothly.
    const most = list.map((_, n) => {
      let back = 0;
      around(n, ({ wants }) => (back = max(back, wants?.[0] ?? 0)));
      return back;
    });
    const backs = list.map((_, n) => soft(n, most));
    // And as little to a side as all of these steps allow.
    const sides = [0, 1].map((axis) => {
      const rooms = list.map(({ far, needs }, n) =>
        needs ? this.room(needs, axis, backs[n] * far).map((one) => one / (far * (1 + backs[n]))) : [-Infinity, Infinity],
      );
      const calm = list.map((_, n) => {
        let [low, high] = [-Infinity, Infinity];
        around(n, (_step, k) => {
          low = max(low, rooms[k][0]);
          high = min(high, rooms[k][1]);
        });
        return low > high ? (low + high) / 2 : clamp(0, low, high);
      });
      const way = list.map((_, n) => soft(n, calm));
      return rooms.every(([low, high], n) => way[n] >= low - 1e-4 && way[n] <= high + 1e-4) ? way : this.relax(list, way, rooms, spans);
    });
    this.plan = list.map(({ time, shot }, n) => ({ time, shot, back: backs[n], x: sides[0][n], y: sides[1][n] }));
  }

  // Where one thing pulls to the left and the next one to the right, the middle is too little for both: there the way goes from one to
  // the other as calmly as each step has room for it.
  relax(list, way, rooms, spans) {
    const { length } = list;
    const pull = (n, k) => (list[k]?.shot === list[n].shot ? 1 / max(FINE, abs(list[k].time - list[n].time)) : 0);
    const steps = list.map((_, n) => {
      const [before, after] = [pull(n, n - 1), pull(n, n + 1)];
      const all = before + after + spans[n] / LASTS ** 2;
      return { before: before / all, after: after / all, low: rooms[n][0] - way[n], high: rooms[n][1] - way[n] };
    });
    const more = new Float64Array(length);
    for (let turn = 0; turn < 40; turn += 1)
      for (let m = 0; m < length; m += 1) {
        const n = turn % 2 ? length - 1 - m : m;
        const { before, after, low, high } = steps[n];
        const own = (n ? before * more[n - 1] : 0) + (n < length - 1 ? after * more[n + 1] : 0);
        more[n] = min(high, max(low, own));
      }
    return way.map((one, n) => one + more[n]);
  }

  // Between two steps where the picture changes at once, or is cut, there are some more.
  between(one, two, look, list) {
    if (two.time - one.time < FINE * 1.5) return;
    const calm =
      one.shot === two.shot && (one.wants && two.wants ? tight(one, two).every((n) => abs(one.wants[n] - two.wants[n]) < SUDDEN) : one.wants === two.wants);
    if (calm) return;
    const half = look((one.time + two.time) / 2);
    this.between(one, half, look, list);
    list.push(half);
    this.between(half, two, look, list);
  }

  // A thing that hits the floor between two steps, which both look alike: the ways to them and from them tell it.
  // Each two are judged once, as soon as the step behind them is known.
  peaks(steps, look, halves) {
    const slope = (one, two, n) => (one?.wants && two?.wants && one.shot === two.shot ? (two.wants[n] - one.wants[n]) / max(FINE, two.time - one.time) : null);
    for (; this.judged < steps.length - 2; this.judged += 1) {
      const n = this.judged;
      const [before, one, two, after] = [steps[n - 1], steps[n], steps[n + 1], steps[n + 2]];
      const half = (two.time - one.time) / 2;
      if (half < FINE / 2 || slope(one, two, 0) === null) continue;
      const sharp = tight(one, two).some((k) => {
        const own = slope(one, two, k);
        return [slope(before, one, k), slope(two, after, k)].every((way) => way !== null && abs(way - own) * half > SUDDEN / 3);
      });
      if (sharp) halves.push(look(one.time + half));
    }
  }

  // How far back the camera has to be for this alone, and from where to where it can be then: to its right, and up.
  wants(needs) {
    return [needs.back, ...this.room(needs, 0, needs.back), ...this.room(needs, 1, needs.back)];
  }

  // What a moment may leave out where it has nothing to say.
  ready() {
    Object.assign(this.view, { shot: 0, low: 0, shake: 0 });
  }

  // After the moment has set its camera.
  hold(time) {
    const { view, plan } = this;
    if (!this.show.length) return;
    const { shot = 0 } = view;
    const next = plan.findIndex((one) => one.time > time);
    const near = [plan[next < 0 ? plan.length - 1 : next - 1], plan[next]].map((one) => (one?.shot === shot ? one : null));
    const [one, two] = [near[0] ?? near[1], near[1] ?? near[0]];
    if (one) {
      const mix = (key) => this.along(next, time, key, one, two);
      const far = view.from.distanceTo(view.to);
      const back = mix("back");
      this.look();
      this.move(mix("x") * far * (1 + back), mix("y") * far * (1 + back), back * far);
    }
    // To be sure: between two steps something can be a little further out.
    const needs = this.needs(time, 1);
    if (!needs) return;
    const { back } = needs;
    const [x, y] = [0, 1].map((axis) => {
      const [low, high] = this.room(needs, axis, back);
      return clamp(0, low, high);
    });
    this.move(x, y, back);
  }

  // Between two steps of the plan, on a curve without a corner, which never goes further than the two.
  along(next, time, key, one, two) {
    if (one === two) return one[key];
    const { plan } = this;
    const slope = (a, b) => (b[key] - a[key]) / (b.time - a.time);
    const mean = slope(one, two);
    // How steep it is at a step: flat where the way turns around.
    const steep = (other, own) => {
      if (other?.shot !== one.shot) return own;
      const before = other.time < one.time ? slope(other, one) : slope(two, other);
      return before * own <= 0 ? 0 : (2 * before * own) / (before + own);
    };
    const long = two.time - one.time;
    const part = (time - one.time) / long;
    const [from, to] = [steep(plan[next - 2], mean) * long, steep(plan[next + 1], mean) * long];
    const all = two[key] - one[key];
    return one[key] + part * (from + part * (3 * all - 2 * from - to + part * (from + to - 2 * all)));
  }

  // The camera as it stands: to its right, up, and back.
  look() {
    const { view, axes, up } = this;
    turn.lookAt(view.from, view.to, up.set(Math.sin(view.roll), Math.cos(view.roll), 0));
    turn.extractBasis(...axes);
  }

  move(x, y, back) {
    const [right, up, behind] = this.axes;
    for (const one of [this.view.from, this.view.to]) one.addScaledVector(right, x).addScaledVector(up, y).addScaledVector(behind, back);
  }

  /*
   * How far the camera has to go back, and what is over which edge. With its direction as it is, a point in front of it at (x, y) and
   * `far` away is in the picture as long as |x| is at most wide × far: so for the camera itself, the furthest point over each edge is
   * enough to know.
   */
  needs(time, free = 1 - MathUtils.lerp(...EDGE, this.slim)) {
    const { view, wide, slim, axes } = this;
    this.look();
    const [right, up, behind] = axes;
    const half = tan((view.fov * PI) / 360);
    const [rx, ry, rz] = swingOf(view, wide);
    // What a shake takes of each side.
    const across = half * wide * free - ry * (1 + (half * wide) ** 2) - rz * half;
    const high = half * free - rx * (1 + half ** 2) - rz * half * wide;
    const low = min(high, high - (2 * half * (view.low ?? 0) - half * (1 - free)) * slim);
    const over = [-Infinity, -Infinity, -Infinity, -Infinity];
    const { x: cx, y: cy, z: cz } = view.from;
    const floor = this.floor - cy;
    // How far a point is over an edge is its way in the direction of that edge: so of a box, the furthest corner is known at once.
    const edges = [
      [right, 1, across],
      [right, -1, across],
      [up, 1, high],
      [up, -1, low],
    ].map(([axis, way, slope]) => [axis.x * way + behind.x * slope, axis.y * way + behind.y * slope, axis.z * way + behind.z * slope]);
    const see = (box, m, round) => {
      const [a, b, c, wide, tall, deep] = box ?? [0, 0, 0, round, round, 0];
      const x = m[0] * a + m[4] * b + m[8] * c + m[12] - cx;
      const y = m[1] * a + m[5] * b + m[9] * c + m[13] - cy;
      const z = m[2] * a + m[6] * b + m[10] * c + m[14] - cz;
      if (!round && y - abs(m[1]) * wide - abs(m[5]) * tall - abs(m[9]) * deep < floor) {
        // Nobody sees what is below the floor: there, each corner counts by itself.
        for (let n = 0; n < 8; n += 1) {
          const [i, j, k] = [n & 1 ? wide : -wide, n & 2 ? tall : -tall, n & 4 ? deep : -deep];
          const [px, py, pz] = [x + m[0] * i + m[4] * j + m[8] * k, max(floor, y + m[1] * i + m[5] * j + m[9] * k), z + m[2] * i + m[6] * j + m[10] * k];
          edges.forEach(([ex, ey, ez], edge) => (over[edge] = max(over[edge], px * ex + py * ey + pz * ez)));
        }
        return;
      }
      for (let edge = 0; edge < 4; edge += 1) {
        const [ex, ey, ez] = edges[edge];
        const [one, two] = [(m[0] * ex + m[1] * ey + m[2] * ez) * wide, (m[4] * ex + m[5] * ey + m[6] * ez) * tall];
        const far = round ? hypot(one, two) : abs(one) + abs(two) + abs(m[8] * ex + m[9] * ey + m[10] * ez) * deep;
        over[edge] = max(over[edge], x * ex + y * ey + z * ez + far);
      }
    };
    const done = new Set();
    for (const { of, from, to, round } of this.show) {
      if (time < from || time > to || !seen(of)) continue;
      settle(of, done);
      parts(of, round && RINGS.edge + (round - RINGS.edge) * slim, see);
    }
    if (over[0] === -Infinity) return null;
    return { over, slopes: [across, across, high, low], back: max(0, (over[0] + over[1]) / (2 * across), (over[2] + over[3]) / (high + low)) };
  }

  // Where the camera can be on an axis, from its place, once it is so far back.
  room({ over, slopes }, axis, back) {
    const [one, two] = [axis * 2, axis * 2 + 1];
    return [over[one] - slopes[one] * back, slopes[two] * back - over[two]];
  }
}

const seen = (thing) => {
  for (let one = thing; one; one = one.parent) if (!one.visible) return false;
  return true;
};
