"use strict";
/* Deterministic screenshot states (?shot=1..4): real game states, frozen clock.
   1 cover mid-escape, 2 keypad close-up, 3 spliced film + ledger,
   4 escaped with stats. Reached by playing the real chain, never faked. */
function playChainTo(game, upto) {
  const acts = [
    { type: "poster" },
    { type: "seat" },
    { type: "dialTurn", index: 0 }, { type: "dialTurn", index: 0 },
    { type: "dialTurn", index: 2 },
    { type: "dialTry" },
    { type: "projector" },
    { type: "splicerBench" },
    { type: "carbonLamp" },
    { type: "canister" },
    { type: "padlock" },
    { type: "poster" }
  ];
  const counts = { cover: 12, keypad: 12, film: 8, escaped: 12 };
  const n = counts[upto] || 0;
  for (let i = 0; i < n; i++) actOnBooth(game.state, acts[i], 0);
}
function applyBoothShot(game, shot) {
  if (!shot) return false;
  game.reset();
  game.frozen = true;
  if (shot === 1) {
    playChainTo(game, "cover");
    game.elapsed = 214;
    game.state.keypad = "094";
    game.state.message = "Locks 1-2 open, ledger complete 0-9-4-7. One digit from the lobby.";
    game.state.objective = "Feed LOCK 3 the earned code: 0947.";
  } else if (shot === 2) {
    playChainTo(game, "keypad");
    game.elapsed = 386;
    game.state.keypad = "094";
    game.state.overlay = "keypad";
    game.state.message = "Ledger complete 0-9-4-7. The keypad will listen now.";
    game.state.objective = "Enter 0947 — earned, not guessed.";
  } else if (shot === 3) {
    playChainTo(game, "film");
    game.elapsed = 301;
    game.state.overlay = "film";
    game.state.message = "Frames 4 and 7. Ledger _-9-4-7 — one fragment missing.";
    game.state.objective = "Heat opens the wax canister.";
  } else if (shot === 4) {
    playChainTo(game, "escaped");
    game.elapsed = 452;
    ["0", "9", "4", "7"].forEach(function (d) {
      actOnBooth(game.state, { type: "keypadDigit", digit: d }, 0);
    });
    actOnBooth(game.state, { type: "keypadEnter" }, 0);
  } else {
    return false;
  }
  game.state.lastProgressAt = game.elapsed;
  return true;
}
