// The size of the place: as the card says it, or as it is.
export const roomOf = (ui, root) => ui.room ?? { width: root.clientWidth, height: root.clientHeight };

// A row of a table with twelve numbers is lower than 22 pixels on a screen that is lower than this: then there are two blocks.
const LOW = 316;

/*
 * Where everything stands, in a room of so many pixels, for both versions alike: the picture is `high` units high at the
 * board, and one unit is the outer edge of the double ring. So the 3D hall comes to life in the very picture that the light
 * version has shown before.
 *
 * A game with many rows or columns has a `shape`: "table" for more numbers than Cricket has, "card" for the innings of
 * Baseball and the holes of Golf. In a small room, such as the one beside the keypad, its screen gets what it needs, and the
 * board makes do with less.
 */
export function placesOf(width, height, sides = 2, shape = null) {
  const wide = width / height;
  const beside = shape === "table" || (shape === "card" && sides > 3) ? 0.72 : 1.12;
  if (wide >= beside) {
    const low = height < 330;
    const high = low ? 3.1 : height < 520 ? 3.4 : 3.72;
    const across = high * wide;
    const one = low ? 2.86 : 3.5;
    // The screen gets at least 54 of 100, and for a table or a card as much as it needs, or the board a smaller place.
    const need = shape === "card" ? 1.15 : shape === "table" ? (height < LOW ? 1.05 : 0.56 + sides * 0.12) : 0;
    const share = Math.min(0.46, Math.max(shape === "table" && height < LOW ? 0.35 : 0.3, 0.94 - (need * 0.86) / wide));
    const scale = Math.min(1, (across * share) / one);
    const edge = low ? 0.08 : 0.17;
    const x = -across / 2 + edge + (one * scale) / 2;
    const left = x + (one * scale) / 2 + (low ? 0.08 : 0.2);
    const right = across / 2 - edge * 1.3;
    const [top, bottom] = [high / 2 - edge, -high / 2 + (low ? 0.08 : 0.36)];
    return {
      high,
      tall: false,
      blocks: shape === "table" && ((top - bottom) / high) * height < LOW ? 2 : 1,
      board: { x, y: low ? 0 : 0.08, scale },
      panel: { x: (left + right) / 2, y: (top + bottom) / 2, w: right - left, h: top - bottom, z: -0.3, turn: -0.045 },
    };
  }
  // Upright: the board above, the screen below.
  const across = 3.62;
  const high = across / wide;
  const many = (sides > 4 ? 0.36 : sides > 2 ? 0.42 : 0.48) * (shape === "table" ? 0.8 : 1);
  // On a screen that is broad for an upright one, such as a turned monitor, the board takes what the scores don't fill.
  const need = sides > 4 ? 3.1 : sides > 2 ? 2.8 : 2.45;
  const share = Math.min(wide > 0.62 ? Math.max(many, 1 - (need + 0.16) / high) : many, 3.35 / high);
  const scale = Math.min(1, (high * share) / 3.3);
  const line = high / 2 - high * share;
  return {
    high,
    tall: true,
    blocks: shape === "table" && ((line + high / 2 - 0.18) / high) * height < LOW ? 2 : 1,
    board: { x: 0, y: high / 2 - (high * share) / 2, scale },
    panel: { x: 0, y: (line - high / 2 + 0.08) / 2 + 0.04, w: across - 0.24, h: line + high / 2 - 0.18, z: -0.2, turn: 0 },
  };
}

/*
 * Where a small sticker of the card rests over the hall, in parts of its room: in the corner below and left of the board, where no
 * dart sticks, as large as it gets there without lying on the doubles or on the screen. The flights of the darts point up and right.
 */
const STICKER = 1.26; // its width by its height
export function restOf(width, height, sides, shape) {
  const { board, panel, high, tall } = placesOf(width, height, sides, shape);
  const across = (high * width) / height;
  const [gap, near] = [0.05, 1.04 * board.scale];
  const [left, right] = [-across / 2 + gap, tall ? across / 2 - gap : panel.x - panel.w / 2 - gap];
  const [bottom, top] = [(tall ? panel.y + panel.h / 2 : -high / 2) + gap, high / 2 - gap];
  let size = Math.min(top - bottom, (right - left) / STICKER);
  // As far as the board is away from the place's own corner, or from its side.
  const away = () => Math.hypot(Math.max(0, board.x - left - size * STICKER), Math.max(0, board.y - bottom - size));
  while (size > 0 && away() < near) size -= 0.02;
  return { x: left / across + 0.5, y: 0.5 - (bottom + size) / high, width: (size * STICKER) / across, height: size / high };
}

export const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
export const RINGS = { bull: 6.35 / 170, outer: 15.9 / 170, treble: [99 / 170, 107 / 170], double: [162 / 170, 1], edge: 225 / 170 };

// The middle of a bed, for a dart that nobody measured and for a light.
export function middleOf(bed) {
  if (!bed || bed === "BULL") return [0, 0];
  if (bed === "25") return [0, 0.065];
  if (bed === "MISS") return [0.86, -0.86];
  const angle = (ORDER.indexOf(Number(bed.slice(1))) * Math.PI) / 10;
  const r = { D: 0.976, T: 0.606, S: 0.79 }[bed[0]];
  return [r * Math.sin(angle), r * Math.cos(angle)];
}

// Where a dart sticks; one that nobody measured gets a place of its own in its bed.
export const placeOf = (dart, n) =>
  dart.x === null || dart.x === undefined ? middleOf(dart.bed).map((value, k) => value + (((n * 37 + k * 17) % 9) - 4) * 0.004) : [dart.x, dart.y];

// In the bull-off everybody has one dart, the first that stays in the board: which of the visit it is, from 0, and -1 where there is none
// yet. Every other one counts for nobody. A HomeDarts that does not say it yet leaves them as they are.
export const NOBODY = "#7b808c";
export const firstOf = ({ game }) => (game.mode === "bull_off" && game.dart ? game.dart - 1 : -1);
export const colorOf = ({ game }, dart, color) => (game.mode === "bull_off" && dart.dead ? NOBODY : color);

// How many millimetres a dart is beside the nearest of some beds; 0 in one of them, null where that says nothing.
export function beside(beds, x, y) {
  const r = Math.hypot(x, y);
  const list = beds
    .filter((bed) => bed !== "MISS" && bed !== "25")
    .map((bed) => {
      if (bed === "BULL") return Math.max(0, r - RINGS.bull);
      const at = (ORDER.indexOf(Number(bed.slice(1))) * Math.PI) / 10;
      const off = Math.abs(((Math.atan2(x, y) - at + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      const aside = off > Math.PI / 20 ? r * Math.sin(Math.min(Math.PI / 2, off - Math.PI / 20)) : 0;
      const [from, to] = { D: RINGS.double, T: RINGS.treble, S: [RINGS.outer, RINGS.double[0]] }[bed[0]];
      return Math.hypot(aside, Math.max(0, from - r, r - to));
    });
  return list.length ? Math.min(...list) * 170 : null;
}

// The board counts no darts now, and nobody enters them by hand: then nothing here may ask for a dart.
export const pausedOf = ({ board, room }) => ["stopped", "problem", "offline", "calibrating"].includes(board?.status) && !board.byHand && !room?.keypad;

// What the next dart can win, and with which beds. A HomeDarts that doesn't name the beds leaves those of the game.
export function stakesOf(state) {
  const { game, match } = state;
  if (pausedOf(state)) return null;
  const decides = match?.stakes?.decides ?? match?.stakes ?? null;
  if (!decides) return null;
  const beds = (match.stakesBeds ?? match.stakes.beds ?? []).filter((bed) => bed !== "MISS");
  return { decides, beds: beds.length ? beds : (game.aim ?? []) };
}

// The beds that count now: those that win, or those that the game asks for.
export const bedsOf = (state) => (pausedOf(state) ? [] : (stakesOf(state)?.beds ?? state.game.aim ?? []));
