"use strict";
/* Booth 9 layout, palette and copy. One room, one frame, 1280x720. */
const BOOTH = {
  width: 1280,
  height: 720,
  title: "THE LAST PROJECTIONIST",
  subtitle: "BOOTH 9 · ONE SHOW ONLY · 23:47",
  midnightSeconds: 13 * 60,
  hintStallSeconds: 45,
  wrongCodePenaltySeconds: 30,
  dialSymbols: ["MOON", "TRAIN", "DOOR", "KEY", "STAR"],
  dialAnswer: ["DOOR", "MOON", "TRAIN"],
  finalCode: "0947",
  inventorySlots: 6,
  palette: {
    wall: "#241233",
    wallDeep: "#170b26",
    floor: "#2e1a3d",
    curtain: "#7a1226",
    curtainDark: "#520c1b",
    brass: "#d9a441",
    brassLight: "#f4cf7d",
    cream: "#f6ead2",
    paper: "#efe0bd",
    ink: "#2a1a12",
    red: "#e33f4e",
    teal: "#2e8f86",
    screenGlow: "#f8eed3",
    beam: "rgba(255,236,180,0.20)",
    good: "#57d977",
    bad: "#ff5a5a"
  },
  regions: {
    poster: { x: 24, y: 84, w: 152, h: 224, label: "Poster — ONE SHOW ONLY 23:47" },
    projector: { x: 196, y: 128, w: 238, h: 210, label: "Projector — crank it" },
    screen: { x: 478, y: 84, w: 492, h: 292, label: "Screen — seat K9 circled" },
    clock: { x: 992, y: 84, w: 124, h: 124, label: "Booth clock — 23:47" },
    reelShelf: { x: 992, y: 222, w: 264, h: 86, label: "Reel shelf — MOON · TRAIN · DOOR" },
    canister: { x: 1132, y: 84, w: 124, h: 124, label: "Wax-sealed canister" },
    splicerBench: { x: 24, y: 428, w: 316, h: 118, label: "Splicer bench — cut the film" },
    carbonLamp: { x: 360, y: 428, w: 132, h: 118, label: "Carbon lamp — melt the wax" },
    seatK9: { x: 356, y: 552, w: 128, h: 72, label: "Seat K9 — something glints" },
    exitDoor: { x: 548, y: 392, w: 232, h: 232, label: "EXIT DOOR — three locks" },
    ledger: { x: 1004, y: 392, w: 252, h: 154, label: "Clue ledger — fragments" },
    marqueeLetters: { x: 1004, y: 556, w: 252, h: 68, label: "Marquee letters" }
  },
  itemNames: {
    ticket: "TICKET K9",
    crank: "CRANK",
    film: "FILM STRIP",
    splicer: "SPLICER",
    ironKey: "IRON KEY",
    lens: "LENS"
  }
};
if (typeof module !== "undefined" && module.exports) module.exports = BOOTH;
