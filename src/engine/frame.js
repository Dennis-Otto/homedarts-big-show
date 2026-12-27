/*
 * The frame: what a moment is about stays in the picture, on a screen of any shape and during the whole move.
 *
 * A moment says once what counts, and since when: `show` is a list of things, or of { of, from, to } where a thing comes later or
 * goes, such as a letter that falls out of the roof; with `round`, it is a circle around the thing. It moves the camera as it likes.
 * The frame shifts that camera and takes it back by as little as is needed, never turning it, so the picture stays the one that the
 * moment wants. Before a moment begins, the frame goes through it once and knows what comes: so the camera is there in time, and
 * never jumps after something.
 */
import { Matrix4, Vector3 } from "three";

const EDGE = 0.035; // of half the picture, which stays free around what counts
const STEPS = [1 / 30, 1 / 10]; // of the rehearsal, in seconds: of a short moment, and of one longer than 6 seconds
const FINE = 1 / 50; // and where something happens at once
const SUDDEN = 0.03; // which is a change of the picture of so much, by how far the camera is away
const AHEAD = 0.4; // seconds that the camera begins before it has to be there
export const SWING = [0.02, 0.02, 0.014]; // how far a shake of 1 turns the camera, around each axis
const { abs, max, min, tan, PI } = Math;
const clamp = (value, low, high) => min(high, max(low, value));

// How far a shake turns the camera: on a narrow picture less to the sides, or it would throw everything out of it.
export function swingOf({ shake }, wide) {
  const slim = min(1, wide / 1.55);
  return [shake * SWING[0], shake * SWING[1] * slim, shake * SWING[2] * slim];
}

const turn = new Matrix4();

// Tells `see` each corner of a thing, in its own space and with its place in the hall. With `round`, the circle around it.
const CIRCLE = Array.from({ length: 24 }, (_, n) => [Math.cos((n * PI) / 12), Math.sin((n * PI) / 12), 0]);
const boxes = new WeakMap();
function boxOf(geometry) {
  if (!boxes.has(geometry)) {
    geometry.computeBoundingBox();
    const { min: a, max: b } = geometry.boundingBox;
    boxes.set(
      geometry,
      Array.from({ length: 8 }, (_, n) => [n & 1 ? a.x : b.x, n & 2 ? a.y : b.y, n & 4 ? a.z : b.z]),
    );
  }
  return boxes.get(geometry);
}
function corners(thing, round, see) {
  if (!thing.visible) return;
  if (round) return see(CIRCLE, thing.matrixWorld.elements, round);
  const { geometry, material } = thing;
  if (geometry && !material.isShaderMaterial) see(boxOf(geometry), thing.matrixWorld.elements, 1);
  for (const child of thing.children) corners(child, 0, see);
}

export class Frame {
  constructor(view, floor) {
    Object.assign(this, { view, floor, wide: 1, plan: [], show: [] });
    this.axes = [new Vector3(), new Vector3(), new Vector3()];
    this.up = new Vector3();
  }

  // Goes through a moment once, for a picture of this shape.
  rehearse(moment, wide) {
    const { view } = this;
    this.wide = wide;
    this.show = (moment.show ?? []).map((one) => ({ from: 0, to: Infinity, ...(one.of ? one : { of: one }) }));
    this.plan = [];
    if (!this.show.length) return;
    const look = (time) => {
      this.ready();
      moment.at(time, 0);
      const far = view.from.distanceTo(view.to);
      const needs = this.needs(time);
      return { time, shot: view.shot ?? 0, far, needs, wants: needs ? this.wants(needs).map((one) => one / far) : null };
    };
    const step = moment.long > 6 ? STEPS[1] : STEPS[0];
    const times = [...Array(Math.ceil(moment.long / step) + 1).keys()].map((n) => n * step);
    // Whatever counts from now on has to be in the picture now.
    for (const { from } of this.show) if (from > 0 && from < moment.long) times.push(from);
    const list = [];
    for (const time of times.sort((a, b) => a - b)) {
      const next = look(time);
      if (list.length) this.between(list.at(-1), next, look, list);
      list.push(next);
    }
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
      const calm = list.map((_, n) => {
        let [low, high] = [-Infinity, Infinity];
        around(n, ({ far, needs }, k) => {
          if (!needs) return;
          const room = this.room(needs, axis, backs[k] * far).map((one) => one / (far * (1 + backs[k])));
          [low, high] = [max(low, room[0]), min(high, room[1])];
        });
        return low > high ? (low + high) / 2 : clamp(0, low, high);
      });
      return list.map((_, n) => soft(n, calm));
    });
    this.plan = list.map(({ time, shot }, n) => ({ time, shot, back: backs[n], x: sides[0][n], y: sides[1][n] }));
  }

  // Between two steps where the picture changes at once, or is cut, there are some more.
  between(one, two, look, list) {
    if (two.time - one.time < FINE * 1.5) return;
    const calm = one.shot === two.shot && (one.wants && two.wants ? one.wants.every((each, n) => abs(each - two.wants[n]) < SUDDEN) : one.wants === two.wants);
    if (calm) return;
    const half = look((one.time + two.time) / 2);
    this.between(one, half, look, list);
    list.push(half);
    this.between(half, two, look, list);
  }

  // Where the camera would be for this alone: back, to its right, up.
  wants(needs) {
    return [needs.back, ...[0, 1].map((axis) => this.room(needs, axis, needs.back).reduce((low, high) => (low + high) / 2))];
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
      const part = one === two ? 0 : (time - one.time) / (two.time - one.time);
      const mix = (key) => one[key] + (two[key] - one[key]) * part;
      const far = view.from.distanceTo(view.to);
      const back = mix("back");
      this.look();
      this.move(mix("x") * far * (1 + back), mix("y") * far * (1 + back), back * far);
    }
    // To be sure: between two steps something can be a little further out.
    const needs = this.needs(time);
    if (!needs) return;
    const { back } = needs;
    const [x, y] = [0, 1].map((axis) => {
      const [low, high] = this.room(needs, axis, back);
      return clamp(0, low, high);
    });
    this.move(x, y, back);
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
  needs(time) {
    const { view, wide, axes } = this;
    this.look();
    const [right, up, behind] = axes;
    const half = tan((view.fov * PI) / 360);
    const [rx, ry, rz] = swingOf(view, wide);
    // What a shake takes of each side.
    const across = half * wide * (1 - EDGE) - ry * (1 + (half * wide) ** 2) - rz * half;
    const high = half * (1 - EDGE) - rx * (1 + half ** 2) - rz * half * wide;
    const low = min(high, high - 2 * half * (view.low ?? 0) + half * EDGE);
    const over = [-Infinity, -Infinity, -Infinity, -Infinity];
    const { x: cx, y: cy, z: cz } = view.from;
    const see = (list, m, size) => {
      for (const [a, b, c] of list) {
        const px = (m[0] * a + m[4] * b) * size + m[8] * c + m[12] - cx;
        // Nobody sees what is below the floor.
        const py = max((m[1] * a + m[5] * b) * size + m[9] * c + m[13], this.floor) - cy;
        const pz = (m[2] * a + m[6] * b) * size + m[10] * c + m[14] - cz;
        const x = px * right.x + py * right.y + pz * right.z;
        const y = px * up.x + py * up.y + pz * up.z;
        const far = -(px * behind.x + py * behind.y + pz * behind.z);
        over[0] = max(over[0], x - across * far);
        over[1] = max(over[1], -x - across * far);
        over[2] = max(over[2], y - high * far);
        over[3] = max(over[3], -y - low * far);
      }
    };
    for (const { of, from, to, round } of this.show) {
      if (time < from || time > to || !seen(of)) continue;
      of.updateWorldMatrix(true, true);
      corners(of, round, see);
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
