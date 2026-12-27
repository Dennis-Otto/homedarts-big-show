/*
 * The last picture of the evening: the figures that were in it come back onto the stage, stand in a row with the winner in
 * the middle, and take a bow. Who had no surprises brings a few friends.
 */
import { Group } from "three";
import { balloon, bull, chili, dog, duck, pfeil, snail, toaster, TAU, turtle, twenty } from "../engine/cast.js";
import { across, clamp, into, out, smooth } from "./kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// Each figure: how large it stands in the row, how much room it needs, and what it does while it waits.
const CAST = {
  breakfast: (toys) => {
    const { one, eyes, lever } = toaster(toys);
    return { one, size: 0.62, room: 1.75, idle: (t) => (eyes.look(0, 0.2), (lever.position.y = 0.8 + 0.3 * Math.max(0, wave(t, 5)))) };
  },
  lonely_one: (toys) => {
    const { one, stalks, eyes } = snail(toys);
    return {
      one,
      size: 0.66,
      room: 2,
      turn: -0.9,
      idle: (t) => (stalks.forEach((stalk, n) => (stalk.rotation.z = wave(t, 4, n * 2) * 0.16)), eyes.forEach((eye) => eye.look(0.3, 0.2))),
    };
  },
  serial_bust: (toys) => {
    const { one, eyes } = duck(toys);
    const stand = new Group().add(one);
    one.position.y = 0.3;
    return { one: stand, size: 0.95, room: 1.7, idle: (t) => (eyes.look(0, 0), (one.rotation.z = wave(t, 6) * 0.1)) };
  },
  cheer_up: (toys) => {
    const { one, tail, hero, eyes } = dog(toys, {});
    hero.visible = false;
    return { one, size: 0.78, room: 1.6, idle: (t) => (eyes.look(0, 0.1), tail.rotation.set(-0.5, 0, wave(t, 24) * 0.7)) };
  },
  both_bulls: (toys) => {
    const { one, eyes } = bull(toys);
    return { one, size: 0.62, room: 1.6, idle: () => eyes.shut(0.3, 0.2) };
  },
  overtake: (toys) => {
    const { one, move } = turtle(toys);
    return { one, size: 0.72, room: 1.9, turn: -0.7, idle: (t) => move(t * 0.5) };
  },
  all_red: (toys) => {
    const one = chili(toys);
    return { one, size: 0.8, room: 1.2, idle: (t) => (one.shades.rotation.z = wave(t, 3) * 0.05) };
  },
  three_twenties: (toys) => {
    const { one, legs, arms, eyes } = twenty(toys, "#ff7ab8");
    return {
      one,
      size: 0.66,
      room: 1.7,
      idle: (t) => (
        legs.forEach((leg, n) => (leg.rotation.z = Math.max(0, wave(t, 6, n * Math.PI)) * 0.4)),
        arms.forEach((arm, n) => (arm.rotation.z = (n ? 1 : -1) * (0.3 + 0.2 * wave(t, 6)))),
        eyes.shut(0)
      ),
    };
  },
  best_so_far: (toys) => {
    const inside = balloon(toys, "#ff3b52");
    const eyes = toys.eyes(0.17, 0.46);
    eyes.position.set(0, 0.25, 0.93);
    inside.add(eyes);
    inside.position.y = 1.6;
    return { one: new Group().add(inside), size: 0.78, room: 1.5, idle: (t) => (inside.position.y = 1.6 + wave(t, 2.4) * 0.12) };
  },
};
Object.assign(CAST, { comeback: CAST.overtake, crash: CAST.best_so_far, sandwich: null });

const dart = (toys, own, size = 1) => {
  const one = pfeil(toys, own);
  return { one, size, room: 1.15, hero: one, idle: (t, n) => (one.both(0.85 + wave(t, 11, n) * 0.18), one.eyes.look(wave(t, 1.3, n) * 0.4, 0.1)) };
};

// `at` is the height and the depth of the place where they stand.
export function encore(d, { guests = [], color, own, at: [foot, deep] }) {
  const { toys, stage, theme } = d;
  toys.golden = false;
  const seen = new Set();
  const list = [];
  for (const name of guests) {
    const make = CAST[name];
    if (!make || seen.has(make)) continue;
    seen.add(make);
    list.push(make(toys));
  }
  // A quiet evening: the darts of the others come along.
  for (const hair of theme.seats) {
    if (list.length >= 4) break;
    if (hair !== color) list.push(dart(toys, { hair }));
  }
  const star = dart(toys, { ...own, hair: color, hat: "crown" }, 1.32);
  const most = d.wide > 1.5 ? 6 : d.wide > 0.9 ? 4 : 2;
  const others = list.slice(0, most);
  const half = Math.ceil(others.length / 2);
  // As wide as the picture is where they stand, see winner.js. Where only three have room, the winner stands taller than his guests.
  const total = others.reduce((sum, one) => sum + one.room, 0);
  const scale = Math.min(1, across(d, 11.4 - deep, 26) / (total + star.room * (most > 2 ? 1 : 1.35)));
  if (most < 3) star.size *= 1.3;
  const row = [...others.slice(0, half), star, ...others.slice(half)];
  let x = -row.reduce((sum, one) => sum + one.room, 0) / 2;
  row.forEach((one, n) => {
    one.x = x + one.room / 2;
    x += one.room;
    one.side = one === star ? 0 : n < half ? -1 : 1;
    one.z = deep - Math.abs(one.x) * 0.12 * scale + (one === star ? 0.35 * scale : 0);
    one.start = one === star ? 0.9 : 0.12 * Math.abs(n - half) + 0.1;
    one.one.scale.setScalar(one.size);
    one.one.visible = false;
    stage.props.add(one.one);
  });
  return {
    show: row.map(({ one, start }) => ({ of: one, from: start + 1.15 })),
    // `t` begins as the first one comes in; two bows, on the last chord and once more.
    at(t) {
      row.forEach((guest, n) => {
        const { one, side, start } = guest;
        // The guests come from the sides, and the winner falls out of the roof.
        const come = side ? out(t, start, start + 1.15, 1.5) : into(t, start + 0.55, start + 1, 1.6);
        one.visible = t > start + (side ? 0 : 0.55);
        const going = come < 1;
        const hop = going ? Math.abs(wave(t, 13, n)) * 0.28 : Math.abs(wave(t, 5, n)) * 0.04;
        const bow = smooth(t, 2.3, 2.55) - smooth(t, 3.0, 3.3) + smooth(t, 3.95, 4.2) - smooth(t, 4.7, 5);
        one.position.set(
          guest.x * scale + side * (1 - come) * Math.max(8, d.wide * 6.6),
          foot + hop * scale * (1 - bow) + (side ? 0 : (1 - come) * 7),
          guest.z,
        );
        one.scale.setScalar(guest.size * scale);
        one.rotation.set(guest.hero ? 0 : bow * 0.42, going ? -side * 1.1 : (guest.turn ?? 0) + wave(t, 1.6, n) * 0.08, 0);
        guest.idle(t, n);
        if (guest.hero) {
          one.body.rotation.x = bow * 0.8;
          if (bow > 0.1) one.both(0.3, 0.5);
          one.eyes.shut(bow * 0.8);
        }
      });
      return clamp(t / 1.2);
    },
    end() {
      for (const { one } of row) one.removeFromParent();
    },
  };
}
export { TAU };
