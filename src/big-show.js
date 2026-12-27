/*
 * Big Show: a TV final for the scoreboard of HomeDarts. This file is on every page of a dashboard, so it only says that
 * the skin is there. The card loads the parts once somebody has chosen it.
 */
const label = (en, de, es, fr, nl) => ({ en, de, es, fr, nl });
(window.homedartsSkins ??= []).push({
  id: "big-show",
  name: "Big Show",
  version: VERSION, // that of package.json, see tools/build.mjs
  api: 1,
  issues: "https://github.com/Dennis-Otto/homedarts-big-show/issues",
  // For whoever chooses a look: what it is, who made it, and a picture beside this file.
  about: label(
    "A TV final in a 3D hall, with a crowd, fire and confetti.",
    "Ein TV-Finale in einer 3D-Halle, mit Publikum, Feuer und Konfetti.",
    "Una final de televisión en una sala 3D, con público, fuego y confeti.",
    "Une finale télévisée dans une salle en 3D, avec public, feu et confettis.",
    "Een tv-finale in een 3D-zaal, met publiek, vuur en confetti.",
  ),
  author: "Dennis Otto",
  picture: "homedarts-big-show.webp",
  settings: [
    {
      id: "world",
      type: "select",
      label: label("Colors of the hall", "Farben der Halle", "Colores de la sala", "Couleurs de la salle", "Kleuren van de zaal"),
      values: [
        { value: "gold", label: label("Gold and violet", "Gold und Violett", "Oro y violeta", "Or et violet", "Goud en violet") },
        { value: "neon", label: label("Neon", "Neon", "Neón", "Néon", "Neon") },
        { value: "ice", label: label("Ice", "Eis", "Hielo", "Glace", "IJs") },
        { value: "fire", label: label("Fire", "Feuer", "Fuego", "Feu", "Vuur") },
      ],
      default: "gold",
    },
    {
      id: "camera",
      type: "select",
      label: label("Camera", "Kamera", "Cámara", "Caméra", "Camera"),
      values: [
        { value: "calm", label: label("Calm", "Ruhig", "Tranquila", "Calme", "Rustig") },
        { value: "alive", label: label("Alive", "Lebendig", "Viva", "Vivante", "Levendig") },
        { value: "wild", label: label("Wild", "Wild", "Salvaje", "Sauvage", "Wild") },
      ],
      default: "alive",
    },
    {
      id: "crowd",
      type: "switch",
      label: label("The crowd can be heard", "Das Publikum ist zu hören", "Se oye al público", "On entend le public", "Het publiek is te horen"),
      default: true,
    },
    {
      id: "music",
      type: "switch",
      label: label(
        "Music that grows with the leg",
        "Musik, die mit dem Leg wächst",
        "Música que crece con la pierna",
        "Une musique qui monte avec le leg",
        "Muziek die met de leg meegroeit",
      ),
      default: true,
    },
  ],
  from: import.meta.url,
  file: "big-show-parts.js",
});
