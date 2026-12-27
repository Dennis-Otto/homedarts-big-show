/*
 * Every moment and every surprise, with what makes it as large as it gets: long names, the third time, a whole evening of guests.
 * tools/sheet.mjs takes pictures of them, and test/frame.test.mjs looks whether all that matters is in the picture. `at` are the
 * seconds that tell the story of each.
 */
const NAME = "Maximilian";
const T20 = [
  { bed: "T20", x: 0.03, y: 0.61 },
  { bed: "T20", x: -0.02, y: 0.6 },
  { bed: "T20", x: 0.0, y: 0.63 },
];
const OUT = [
  { bed: "T20", x: 0.01, y: 0.6 },
  { bed: "T19", x: -0.19, y: -0.58 },
  { bed: "D12", x: -0.57, y: 0.79 },
];
const WIDE = [
  { bed: "S11", x: -0.79, y: 0.02 },
  { bed: "S6", x: 0.8, y: 0.01 },
  { bed: "D3", x: 0.02, y: -0.97 },
];
const SIDES = ["Alex", NAME, "Sam", "Kim", "Lea", "Charlotte", "Jo", "Noah"].map((name, n) => ({
  name,
  color: ["#ffb02e", "#27c4ff", "#ff5c9d", "#7ee04a", "#b884ff", "#ff7a45", "#35e0c2", "#f2e14c"][n],
}));
const big = { max: [0.2, 0.9, 1.6, 2.4, 3.4, 5.2], winner: [0.4, 1.5, 3.6, 6, 8.6, 11] };

export const MOMENTS = [
  ["180, falls", "max", { darts: T20, version: 0, count: 1 }, big.max],
  ["180, stroke by stroke", "max", { darts: T20, version: 1, count: 2 }, [0.25, 0.7, 1.15, 1.6, 3.6, 5.4]],
  ["180, time stands still", "max", { darts: T20, version: 2, count: 3, record: "Best" }, [0.5, 1.1, 1.9, 2.8, 4, 6]],
  [
    "match",
    "winner",
    { darts: OUT, names: ["Alex"], line: "3 : 1 · Ø 61.4", guests: ["breakfast", "cheer_up", "both_bulls", "overtake", "all_red", "three_twenties"] },
    big.winner,
  ],
  ["match, a long name", "winner", { darts: OUT, names: [NAME], line: "3 : 1 · Ø 61.4", record: "Best: 14 darts" }, big.winner],
  [
    "match, two names",
    "winner",
    { darts: OUT, names: [NAME, "Charlotte"], line: "3 : 1", guests: ["serial_bust", "best_so_far", "lonely_one"] },
    [0.4, 1.8, 4.2, 6.5, 9.2, 11.4],
  ],
  ["leg", "leg", { darts: OUT, name: NAME, text: "Leg", more: ["Checkout 72", "In 18 darts"] }, [0.2, 0.7, 1.1, 1.8, 3.4]],
  ["set", "leg", { darts: OUT, name: "Alex", text: "Sets", big: true, record: "Best", more: ["14"] }, [0.2, 0.7, 1.1, 1.8, 3.4]],
  ["checkout", "finish", { darts: OUT, name: NAME, text: "141", more: ["Checkout", "In 15 darts"] }, [0.3, 0.8, 1.3, 2.2, 3.4, 5]],
  ["nine marks", "finish", { darts: T20, name: "Alex", text: "9 marks", record: "Best" }, [0.3, 0.8, 1.3, 2.2, 3.4, 5]],
  ["ton", "ton", { darts: WIDE, name: NAME, text: "125" }, [0.15, 0.35, 0.8, 1.6, 2.2]],
  ["ton, hot", "ton", { darts: T20, name: "Alex", text: "7 marks", hot: true, record: "Best" }, [0.15, 0.35, 0.8, 1.6, 2.8]],
  ["bust", "bust", { darts: WIDE, name: NAME, text: "Überworfen" }, [0.25, 0.8, 1.2, 1.6, 2]],
  ["out", "out", { name: NAME, by: "Alex", killer: "#27c4ff", out: "Out" }, [0.2, 0.45, 0.8, 1.6, 3]],
  ["half", "half", { darts: WIDE, name: NAME, from: "1284", to: "642", more: ["Halved"] }, [0.3, 0.7, 1.1, 1.6, 2.6]],
  ["draw", "word", { darts: OUT, text: "Unentschieden", metal: "silver", name: "" }, [0.3, 0.6, 1.4, 2.8]],
  ["walk-on, two", "walkon", { sides: SIDES.slice(0, 2), title: "501" }, [0.6, 1.3, 2.4, 3.2, 4.2, 5]],
  ["walk-on, eight", "walkon", { sides: SIDES, title: "Killer" }, [0.6, 1.4, 2.0, 3.6, 5.2, 6]],
];

// The surprises, some with their third time, which has the most on the stage.
const AGAIN = { breakfast: 3, sandwich: 4, cheer_up: 3, lonely_one: 5, serial_bust: 3 };
const VALUES = { three_of_a_kind: 60, repdigit: 111, ton: 100, counter: 140, landing: 40, best_so_far: 85, bogey: 169, echo: 45 };
const STRAIGHT = [18, 19, 20].map((number, n) => ({ bed: `S${number}`, number, x: (n - 1) * 0.3, y: 0.75 }));
export const TITLES = {
  breakfast: "Breakfast buffet!",
  three_doubles: "Triple loop!",
  sandwich: "Sandwich with everything!",
  closed_shop: "Sorry, we are closed!",
  same_bed: "Knock, knock, knock!",
};
export const surprise = (trick, more = {}) => [
  `${trick}${more.times > 1 ? `, ${more.times}` : ""}${more.golden ? ", gold" : ""}`,
  "trick",
  {
    trick,
    darts: trick === "straight" ? STRAIGHT : trick === "three_twenties" || trick === "same_bed" ? T20 : WIDE,
    title: TITLES[trick] ?? trick.replaceAll("_", " "),
    by: `${NAME} · 60`,
    value: VALUES[trick] ?? null,
    dice: 0.2,
    ...more,
  },
  [0.3, 0.7, 1.2, 1.8, 2.6],
];
export const casesOf = (tricks) => [
  ...MOMENTS,
  ...tricks.map((trick) => surprise(trick)),
  ...Object.entries(AGAIN).map(([trick, times]) => surprise(trick, { times, dice: 0.8 })),
  surprise("premiere", { golden: true }),
];
