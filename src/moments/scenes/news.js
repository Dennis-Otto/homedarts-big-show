/*
 * Breaking news: somebody hit something. The program is interrupted, a dart reports from the place, and the police fence it off. The
 * second time the board is a witness who wants to stay unknown, and the third time the tape gets the reporter as well.
 */
import { CanvasTexture, Group, LinearFilter, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace } from "three";
import { wallWords } from "../../engine/arena.js";
import { pfeil } from "../../engine/cast.js";
import { letters } from "../../engine/signs.js";
import { FLOOR, hit, into, land, mix, out, smooth } from "../kit.js";

const wave = (t, speed, off = 0) => Math.sin(t * speed + off);
// When the police are there, in seconds.
const POLICE = 3;

const worthOf = (bed) => (bed === "BULL" ? 50 : { D: 2, T: 3 }[bed[0]] * Number(bed.slice(1)));
// What is worth a report: the bull, or the best treble or double.
const reportOf = (darts) =>
  darts
    .map(({ bed }) => bed)
    .filter((bed) => /^(T|D|BULL)/.test(bed ?? ""))
    .sort((one, other) => worthOf(other) - worthOf(one))[0] ?? "BULL";

// The tape of the police: yellow, its words between black stripes, and so long that its ends are out of the picture.
const [WIDE, HIGH] = [1024, 112];
function tape(toys, text, long, high) {
  const paint = toys.keep(`tape${text}|${long}|${high}`, () => {
    const canvas = Object.assign(document.createElement("canvas"), { width: WIDE, height: HIGH });
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#ffd21f";
    c.fillRect(0, 0, WIDE, HIGH);
    const words = text.toLocaleUpperCase();
    const font = (size) => (c.font = `900 ${size}px "Big Show", "Arial Black", sans-serif`);
    font(84);
    const size = Math.min(84, (84 * 800) / c.measureText(words).width);
    font(size);
    const wide = c.measureText(words).width;
    c.fillStyle = "#15181f";
    c.fillText(words, (WIDE - wide) / 2, HIGH / 2 + size * 0.36);
    const rest = (WIDE - wide) / 2 - 24;
    for (const from of [0, WIDE - rest]) {
      c.save();
      c.beginPath();
      c.rect(from, 0, rest, HIGH);
      c.clip();
      for (let x = from - HIGH; x < from + rest; x += 56) {
        c.beginPath();
        c.moveTo(x, HIGH);
        c.lineTo(x + 28, HIGH);
        c.lineTo(x + 84, 0);
        c.lineTo(x + 56, 0);
        c.fill();
      }
      c.restore();
    }
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.wrapS = RepeatWrapping;
    map.minFilter = LinearFilter;
    map.generateMipmaps = false;
    // The words are in the middle of the picture.
    map.repeat.set((long * HIGH) / (high * WIDE), 1);
    map.offset.x = 0.5 - map.repeat.x / 2;
    // With `transparent` it has the shader of all other words: one of its own would hold up the picture when the tape comes.
    const made = new MeshStandardMaterial({
      map,
      transparent: true,
      roughness: 0.35,
      envMapIntensity: 0.5,
      emissive: "#ffffff",
      emissiveMap: map,
      emissiveIntensity: 0.16,
    });
    made.addEventListener("dispose", () => map.dispose());
    return made;
  });
  return toys.box(long, high, 0.02, paint);
}

function microphone(toys, text) {
  const one = new Group();
  const [dark, grey, red] = [toys.paint("#17181d", { rough: 0.4 }), toys.paint("#6d7686", { metal: 0.8, rough: 0.35 }), toys.paint("#e10f2b", { rough: 0.3 })];
  one.add(toys.rod(0.05, 0.5, dark, [0, 0, 0]), toys.ball(0.13, grey, [0, 0.36, 0], [1, 1.15, 1]), toys.brick(0.34, 0.24, 0.2, 0.04, red, [0, 0.16, 0]));
  const words = letters(toys, text, { w: 0.32, h: 0.2, inks: ["#ffffff"] });
  words.position.set(0, 0.16, 0.115);
  one.add(words);
  return one;
}

// A yellow tent with a number, as the police put it beside every trace.
function mark(toys, number) {
  const one = new Group();
  const yellow = toys.paint("#ffd21f", { rough: 0.35 });
  one.add(toys.box(0.62, 0.8, 0.03, yellow, [0, 0.38, 0.16], [-0.4, 0, 0]), toys.box(0.62, 0.8, 0.03, yellow, [0, 0.38, -0.16], [0.4, 0, 0]));
  const words = letters(toys, String(number), { w: 0.6, h: 0.72 });
  words.position.set(0, 0.38, 0.185);
  words.rotation.x = -0.4;
  one.add(words);
  return one;
}

export function news({ d, toys, all, on, board, darts, name, round, say, up, own }) {
  const bed = reportOf(darts);
  const found = say(`news_${bed[0]}`, { n: bed.slice(1) });
  const who = name || say("news_who");
  const said = (key) => say(`news_${key}`, { name: who });
  wallWords(d.stage.wall, `${said("title")} +++`, "#ffffff");
  // The board is a witness: it has seen everything.
  const eyes = toys.eyes(0.3, 0.8, { lid: toys.paint("#3a2f22", { rough: 0.6 }) });
  eyes.position.set(0, 0.1, 0.24);
  const mouth = toys.ball(0.1, toys.paint("#14151b", { rough: 0.4 }), [0, -0.42, 0.2]);
  // What a witness wears who wants to stay unknown.
  const bar = toys.brick(1.9, 0.56, 0.08, 0.03, toys.paint("#08080a", { rough: 0.9, light: 0.05 }), [0, 0.1, 0.5]);
  on(board, eyes, mouth, bar);
  const hero = pfeil(toys, own);
  const mic = microphone(toys, "HD");
  mic.position.set(0.2, 0.52, 0.5);
  mic.rotation.set(-0.35, 0, 0.25);
  hero.body.add(mic);
  const tapes = [
    { turn: -0.1, y: up ? 0.42 : 0.12, z: 1, from: 1 },
    { turn: 0.13, y: up ? 2.3 : 2.02, z: 0.8, from: -1 },
    ...(round > 2 ? [{ turn: 0.06, y: up ? -1.02 : -0.72, z: 3.05, from: 1 }] : []),
  ].map((one) => ({ ...one, one: tape(toys, said("tape"), 16, up ? 0.36 : 0.44) }));
  const marks = [1, 2, 3].map((number) => mark(toys, number));
  const places = up ? [[0.02, 1], [0.68, 0.7], [1.26, 1.1]] : [[0.5, 0.9], [2, 0.5], [3.5, 1]]; // prettier-ignore
  const marked = (n) => POLICE + 1 + n * 0.2;
  all.add(hero, ...tapes.map(({ one }) => one), ...marks);
  const stand = up ? [-0.72, 2.4] : [-2.9, 2.2];
  return {
    long: 6.4,
    colors: ["#ff2438", "#2f6bff"],
    seen: [[bar], ...tapes.map(({ one }) => [one]), [hero, 0.8], ...marks.map((one, n) => [one, marked(n)])],
    sounds: [
      [0, "sting"],
      [0.12, "drum"],
      [POLICE - 0.3, "siren", { volume: 0.7 }],
      ...tapes.map((_, n) => [POLICE + n * 0.26, "whoosh"]),
      ...marks.map((_, n) => [marked(n), "tick"]),
      [POLICE + 1.5, "laugh"],
    ],
    camera: { from: [-0.5, -0.1, 12], to: [-0.2, 0.05, 0], fov: 28 },
    high: { from: [-0.2, 0, 12.6], to: [0, 0.3, 0], fov: 28 },
    // The lamps are those of the police: red and blue, and they turn. Nothing flashes.
    light: { cool: 0, words: 1.1, wall: 0.75, burst: 0, calm: 0.5, tubes: 1.1, chase: 1, people: 0.5, wild: 0.2, beams: 0.9, speed: 2.6 },
    at(t) {
      const police = smooth(t, POLICE - 0.3, POLICE);
      const caught = round > 2 ? smooth(t, POLICE + 0.5, POLICE + 0.7) : 0;
      hero.position.set(stand[0], mix(FLOOR - 3, FLOOR, land(t, 0.35, 0.85, 0.12)), stand[1]);
      hero.scale.setScalar(up ? 1.15 : 1.5);
      hero.rotation.y = 0.2 + 0.35 * smooth(t, POLICE + 0.5, POLICE + 0.8) * (1 - caught);
      // It talks as long as the news are new, and then it only stares.
      const talks = t > 0.9 && t < POLICE + 0.1;
      hero.mouth(talks ? 0.5 + 0.5 * Math.abs(wave(t, 11)) : caught);
      hero.body.rotation.z = talks ? wave(t, 5.5) * 0.07 : 0;
      hero.arm(1, 0.18, 1.15);
      hero.arm(0, talks ? 0.35 + 0.25 * wave(t, 4) : 0.05 + caught * 0.9, 0.2);
      hero.eyes.look(0.9 * police * (1 - caught), 0.5 * police * (1 - caught));
      // The board looks at the dart in it, and then at the police.
      eyes.look(mix(0.1, -0.8, police), mix(0.95, -0.4, police));
      eyes.shut(police * 0.12 + hit(t, 1.7, 12));
      // The second time it is the witness that speaks.
      const tells = round === 2 && t > POLICE + 0.6 && t < POLICE + 2.6 ? Math.abs(wave(t, 12)) * 0.12 : 0;
      mouth.scale.set(0.15, 0.11 + 0.07 * police + tells, 0.05);
      const hides = round > 1 ? land(t, POLICE + 0.5, POLICE + 0.8, 0.1) : 0;
      bar.visible = hides > 0;
      bar.position.y = mix(2.6, 0.1, hides);
      tapes.forEach(({ one, turn, y, z, from }, n) => {
        const far = from * (1 - out(t, POLICE + n * 0.26, POLICE + n * 0.26 + 0.4)) * 17;
        one.visible = t > POLICE + n * 0.26;
        one.rotation.z = turn;
        one.position.set(far, y + far * turn, z);
      });
      marks.forEach((one, n) => {
        const k = into(t, marked(n) - 0.18, marked(n), 2);
        one.visible = k > 0;
        one.position.set(places[n][0], mix(4, FLOOR, k) + hit(t, marked(n), 9) * 0.06, places[n][1]);
        one.scale.setScalar(up ? 0.85 : 1.25);
        one.rotation.y = (1 - n) * 0.2;
      });
      let title = null;
      if (t > POLICE + 0.45) title = { text: said(`end_${round}`), color: "#ffd21f", below: said(round) };
      else if (t > 1.15) title = { text: said(`head_${round}`), color: "#ffffff", below: found };
      else if (t > 0.25) title = { text: said("title"), color: "#ff3048" };
      // The picture goes slowly to where it has happened.
      const near = smooth(t, POLICE + 0.6, 6.6);
      const [from, to] = up
        ? [
            [-0.2, mix(0, 0.3, near), mix(12.6, 11.8, near)],
            [0, mix(0.3, 0.45, near), 0],
          ]
        : [
            [mix(-0.5, 0.1, near), mix(-0.1, 0.1, near), mix(12, 10.6, near)],
            [mix(-0.2, 0, near), mix(-0.33, -0.15, near), 0],
          ];
      return { from, to, title, shake: 0.7 * hit(t, 0.12, 6) + 0.5 * hit(t, POLICE + 0.35, 8), mode: police > 0.5 ? "cross" : "fan" };
    },
  };
}
