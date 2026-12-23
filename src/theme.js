/* The color worlds of the show, and what users can set. A seat has one of eight colors; a team has that of its first player. */
const WORLDS = {
  gold: {
    second: "#4b2bff",
    seats: ["#ffb02e", "#27c4ff", "#ff3d81", "#7fe04b", "#a879ff", "#ff7a3c", "#2fe6c0", "#ff5d5d"],
    tile: "#14131f",
    ground: "radial-gradient(120% 90% at 25% 12%, #211a4e 0%, #0b0a1c 46%, #040409 100%)",
  },
  neon: {
    second: "#b400ff",
    seats: ["#ff2e9a", "#19e3ff", "#c6ff2e", "#ff9f1f", "#8f7bff", "#ff5a4f", "#20f0a8", "#f45bff"],
    tile: "#180d24",
    ground: "radial-gradient(120% 90% at 25% 12%, #3b0a55 0%, #130720 46%, #050308 100%)",
  },
  ice: {
    second: "#0a62ff",
    seats: ["#6fe0ff", "#ffffff", "#5b8dff", "#ffd36b", "#9ff5d5", "#c3a6ff", "#ff9bb8", "#a7c4e8"],
    tile: "#0d1826",
    ground: "radial-gradient(120% 90% at 25% 12%, #0c3560 0%, #071425 46%, #02060b 100%)",
  },
  fire: {
    second: "#b3001b",
    seats: ["#ff8a1f", "#ffd23f", "#ff4a3d", "#ffb3a1", "#e8ff5a", "#ff6fb1", "#ffe9c9", "#c98bff"],
    tile: "#1c0f0c",
    ground: "radial-gradient(120% 90% at 25% 12%, #521207 0%, #1a0806 46%, #070302 100%)",
  },
};
const made = new Map();
const make = (settings) => ({
  text: "#f5f7fc",
  muted: "#b3b8d4",
  camera: { calm: 0.35, wild: 1.7 }[settings.camera] ?? 1,
  crowd: settings.crowd !== false,
  music: settings.music !== false,
  ...(WORLDS[settings.world] ?? WORLDS.gold),
});
// The same settings give the same object, so that nothing changes its clothes for nothing.
export function themeOf({ world, camera, crowd, music } = {}) {
  const key = `${world} ${camera} ${crowd} ${music}`;
  if (!made.has(key)) made.set(key, make({ world, camera, crowd, music }));
  return made.get(key);
}
export { WORLDS };
