"use strict";
/* Pure puzzle logic for Booth 9: a nine-step chain, no DOM, Node-testable.
   1 poster 23:47 -> 2 seat K9 ticket -> 3 dials DOOR-MOON-TRAIN (LOCK 1)
   -> 4 crank projector, frame 09 -> 5 splice film, frames 4 and 7
   -> 6 carbon lamp melts wax -> 7 iron key padlock (LOCK 2) + lens
   -> 8 lens reads fine print, ledger complete 0-9-4-7
   -> 9 keypad 0947 (LOCK 3), refused until the ledger is earned. */
function createBoothState() {
  return {
    step: 0,
    seenPoster: false,
    inventory: [],
    selected: null,
    dials: ["MOON", "MOON", "MOON"],
    locks: [false, false, false],
    cranked: false,
    spliced: false,
    waxMelted: false,
    lensRead: false,
    ledger: ["_", "_", "_", "_"],
    keypad: "",
    overlay: null,
    message: "The booth door slammed at 23:47. The film is still running.",
    objective: "Read the poster. Something is circled in red.",
    hintsUsed: 0,
    wrongCodes: 0,
    escaped: false,
    startedAt: 0,
    lastProgressAt: 0
  };
}
function hasItem(state, item) { return state.inventory.indexOf(item) >= 0; }
function giveItem(state, item) {
  if (!hasItem(state, item) && state.inventory.length < 6) state.inventory.push(item);
}
function progress(state, step, message, objective, now) {
  state.step = Math.max(state.step, step);
  state.message = message;
  state.objective = objective;
  state.lastProgressAt = now || 0;
  return { ok: true, message: message };
}
function refuse(state, message) {
  state.message = message;
  return { ok: false, message: message };
}
function ledgerComplete(state) { return state.ledger.indexOf("_") < 0; }
function actOnBooth(state, action, now) {
  now = now || 0;
  if (state.escaped && action.type !== "restart") return refuse(state, "You are already out. The audience stays for the credits.");
  switch (action.type) {
    case "restart": {
      const fresh = createBoothState();
      Object.keys(fresh).forEach(function (k) { state[k] = fresh[k]; });
      return { ok: true, message: state.message };
    }
    case "poster": {
      if (!state.seenPoster) {
        state.seenPoster = true;
        return progress(state, 1,
          "ONE SHOW ONLY — 23:47. On the screen, seat K9 is circled in red.",
          "Find seat K9. Something glints under it.", now);
      }
      if (hasItem(state, "lens") && !state.lensRead) {
        state.lensRead = true;
        state.ledger[0] = "0";
        return progress(state, 8,
          "Through the lens, fine print: BOOTH 09 · ROW 4 · LAST FRAME 47. Ledger complete: 0-9-4-7.",
          "The ledger is complete. Feed the keypad what you earned: 0947.", now);
      }
      return refuse(state, hasItem(state, "lens")
        ? "Fine print already read: BOOTH 09 · ROW 4 · LAST FRAME 47."
        : "The poster's fine print is too small. You need a lens.");
    }
    case "seat": {
      if (!state.seenPoster) return refuse(state, "A row of empty seats. One of them matters — the poster knows which.");
      if (!hasItem(state, "ticket")) {
        giveItem(state, "ticket");
        giveItem(state, "splicer");
        return progress(state, 2,
          "Under K9: a ticket stub — ROW 4, torn edge reads DOOR · MOON · TRAIN — and a splicer.",
          "The ticket names a reel order. Set the door dials: DOOR-MOON-TRAIN.", now);
      }
      return refuse(state, "Seat K9 is empty now. It was warm a minute ago.");
    }
    case "dialTurn": {
      if (state.locks[0]) return refuse(state, "LOCK 1 is open. The dials rest at DOOR-MOON-TRAIN.");
      const symbols = ["MOON", "TRAIN", "DOOR", "KEY", "STAR"];
      const i = action.index;
      const at = symbols.indexOf(state.dials[i]);
      state.dials[i] = symbols[(at + 1) % symbols.length];
      state.message = "Dial " + (i + 1) + " clicks to " + state.dials[i] + ".";
      return { ok: true, message: state.message };
    }
    case "dialTry": {
      if (state.locks[0]) return refuse(state, "LOCK 1 already hangs open.");
      if (!hasItem(state, "ticket")) return refuse(state, "Three symbol dials, no order known. Guessing is how booths keep people.");
      if (state.dials.join("-") === "DOOR-MOON-TRAIN") {
        state.locks[0] = true;
        giveItem(state, "crank");
        return progress(state, 3,
          "LOCK 1 opens. Inside its housing: the projector CRANK.",
          "Crank the projector. Watch where the film stops.", now);
      }
      return refuse(state, "The dials grind and reset. The ticket's order is DOOR · MOON · TRAIN.");
    }
    case "projector": {
      if (!hasItem(state, "crank")) return refuse(state, "The projector's crank socket is empty. The crank is locked away — LOCK 1.");
      if (!state.cranked) {
        state.cranked = true;
        giveItem(state, "film");
        state.ledger[1] = "9";
        return progress(state, 4,
          "The film runs, stutters, stops on FRAME 09 — your booth, filmed from inside. A strip tears free.",
          "Splice the film strip on the bench. Read its frame numbers.", now);
      }
      return refuse(state, "Frame 09 again. In it, you are already looking at the door.");
    }
    case "splicerBench": {
      if (!hasItem(state, "film")) return refuse(state, "A splicer bench, blades clean. It wants a film strip.");
      if (!state.spliced) {
        state.spliced = true;
        state.ledger[2] = "4";
        state.ledger[3] = "7";
        return progress(state, 5,
          "Two frames survive the cut: 4 and 7. Ledger now reads _-9-4-7. One fragment missing.",
          "The wax-sealed canister. Heat opens what keys cannot.", now);
      }
      return refuse(state, "Frames 4 and 7, already cut and read.");
    }
    case "carbonLamp": {
      if (!state.spliced) return refuse(state, "The carbon lamp hums. Not yet — finish the film first.");
      if (!state.waxMelted) {
        state.waxMelted = true;
        return progress(state, 6,
          "Carbon heat slumps the wax seal. The canister lid lifts a finger's width.",
          "Open the canister. Take what the wax was guarding.", now);
      }
      return refuse(state, "The lamp ticks as it cools. The wax is already melted.");
    }
    case "canister": {
      if (!state.waxMelted) return refuse(state, "A wax-sealed canister. No seam, no keyhole. Heat, then.");
      if (!hasItem(state, "ironKey")) {
        giveItem(state, "ironKey");
        return progress(state, 6,
          "Inside the canister: an IRON KEY, still warm.",
          "LOCK 2 is a padlock. It has been waiting for this key.", now);
      }
      return refuse(state, "The canister is empty, smelling of hot wax.");
    }
    case "padlock": {
      if (state.locks[1]) return refuse(state, "LOCK 2 hangs open on its chain.");
      if (!hasItem(state, "ironKey")) return refuse(state, "A heavy padlock. The iron key is sealed in wax somewhere.");
      state.locks[1] = true;
      giveItem(state, "lens");
      return progress(state, 7,
        "LOCK 2 opens. Behind the chain plate: a projection LENS.",
        "Read the poster's fine print through the lens.", now);
    }
    case "keypadDigit": {
      if (state.locks[2]) return refuse(state, "LOCK 3 is open. The lobby light is showing.");
      if (state.keypad.length < 4) state.keypad += String(action.digit);
      state.message = "Keypad: " + (state.keypad + "____").slice(0, 4).split("").join(" ");
      return { ok: true, message: state.message };
    }
    case "keypadClear": {
      state.keypad = "";
      state.message = "Keypad cleared.";
      return { ok: true, message: state.message };
    }
    case "keypadEnter": {
      if (!ledgerComplete(state)) {
        state.keypad = "";
        return refuse(state, "The keypad refuses: LEDGER INCOMPLETE. This booth won't let you guess your way out.");
      }
      if (!state.locks[0] || !state.locks[1]) {
        state.keypad = "";
        return refuse(state, "LOCK 3 will not turn while an earlier lock still holds.");
      }
      if (state.keypad === "0947") {
        state.locks[2] = true;
        state.escaped = true;
        state.overlay = null;
        return progress(state, 9,
          "0-9-4-7. LOCK 3 turns. Lobby light, cold air — you leave before the credits.",
          "Escaped. The audience stays seated, watching frame 09.", now);
      }
      state.wrongCodes += 1;
      state.keypad = "";
      return refuse(state, "Wrong code. The marquee dims — thirty seconds gone.");
    }
    case "hint": {
      if (now - state.lastProgressAt < 45) {
        return refuse(state, "No hint yet. The booth only helps once you have truly stalled.");
      }
      state.hintsUsed += 1;
      state.lastProgressAt = now;
      state.message = "Hint: " + state.objective;
      return { ok: true, message: state.message };
    }
    default:
      return refuse(state, "Nothing answers that.");
  }
}
const BoothPuzzles = { createBoothState, actOnBooth, hasItem, ledgerComplete };
if (typeof module !== "undefined" && module.exports) module.exports = BoothPuzzles;
