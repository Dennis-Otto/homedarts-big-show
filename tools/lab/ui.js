// A stand-in for `ui`, in German.
const T = {
  score_legs: "Legs",
  score_sets: "Sätze",
  winner: "Sieger",
  out: "Raus",
  bust: "Überworfen – der Stand bleibt",
  bust_short: "Überworfen",
  game_shot: "Game shot!",
  average: "Average",
  playoff: "Verlängerung",
  drill_hits: "Treffer",
  next_player: "Nächster",
  gotcha_ahead: "{points} vor dir",
};
export const labUi = (over = {}) => ({
  language: "de",
  motion: "full",
  effects: "full",
  scheme: "dark",
  settings: {},
  t: (k, v = {}) => (T[k] ?? k).replace(/\{(\w+)\}/g, (all, name) => v[name] ?? all),
  bed: (b) => (b === null ? "–" : ({ BULL: "Bull", MISS: "Daneben" }[b] ?? b)),
  target: (t) =>
    t === null
      ? "–"
      : ({ any_double: "Beliebiges Double", any_treble: "Beliebiges Triple", any_bull: "Bull (25/50)", BULL: "Bull", three_in_a_bed: "Three in a Bed" }[t] ??
        t),
  number: (v, d = 0) => (v === null || v === undefined ? "–" : v.toLocaleString("de", { minimumFractionDigits: d, maximumFractionDigits: d })),
  percent: (v, d = 0) => (v === null ? "–" : v.toFixed(d).replace(".", ",") + " %"),
  ...over,
});
