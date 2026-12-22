"use strict";
/* Booth 9 entry: canvas loop, mouse regions, keyboard, overlay routing. */
(function bootBooth() {
  const canvas = document.getElementById("booth");
  const ctx = canvas.getContext("2d");
  const params = new URLSearchParams(window.location.search);
  const shot = parseInt(params.get("shot") || "0", 10);
  applyBoothShot(BoothGame, shot);
  let last = performance.now();
  let shotTime = 12.5;

  function regionAt(x, y) {
    const names = Object.keys(BOOTH.regions);
    for (let i = names.length - 1; i >= 0; i--) {
      const r = BOOTH.regions[names[i]];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return { name: names[i], rect: r };
      }
    }
    return null;
  }
  function canvasPoint(event) {
    const box = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - box.left) * BOOTH.width / box.width,
      y: (event.clientY - box.top) * BOOTH.height / box.height
    };
  }
  function clickOverlay(x, y) {
    const state = BoothGame.state;
    if (x < 390 || x > 890 || y < 130 || y > 560) {
      state.overlay = null;
      return;
    }
    if (state.overlay === "keypad") {
      const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "ENTER"];
      keys.forEach(function (key, i) {
        const kx = 520 + (i % 3) * 84;
        const ky = 296 + Math.floor(i / 3) * 56;
        if (x >= kx && x <= kx + 72 && y >= ky && y <= ky + 44) {
          if (key === "C") BoothGame.act({ type: "keypadClear" });
          else if (key === "ENTER") {
            const wasEscaped = state.escaped;
            BoothGame.act({ type: "keypadEnter" });
            if (!wasEscaped && state.escaped) BoothAudio.win();
          } else {
            BoothAudio.keyBeep();
            BoothGame.act({ type: "keypadDigit", digit: key });
          }
        }
      });
    } else if (state.overlay === "dials") {
      for (let i = 0; i < 3; i++) {
        const dx = 452 + i * 136;
        if (x >= dx && x <= dx + 112 && y >= 252 && y <= 344) {
          BoothAudio.dialClick();
          BoothGame.act({ type: "dialTurn", index: i });
        }
      }
      if (x >= 540 && x <= 740 && y >= 404 && y <= 458) {
        BoothGame.act({ type: "dialTry" });
        if (state.locks[0]) state.overlay = null;
      }
    }
  }
  function clickRegion(name, x, y) {
    const state = BoothGame.state;
    if (name === "poster") BoothGame.act({ type: "poster" });
    else if (name === "seatK9") BoothGame.act({ type: "seat" });
    else if (name === "projector") BoothGame.act({ type: "projector" });
    else if (name === "splicerBench") {
      BoothGame.act({ type: "splicerBench" });
      if (state.spliced) state.overlay = "film";
    } else if (name === "carbonLamp") BoothGame.act({ type: "carbonLamp" });
    else if (name === "canister") BoothGame.act({ type: "canister" });
    else if (name === "screen") {
      BoothGame.act({ type: state.seenPoster ? "seat" : "poster" });
    } else if (name === "exitDoor") {
      const d = BOOTH.regions.exitDoor;
      if (y < d.y + 128) state.overlay = "dials";
      else if (x < d.x + 96 && y < d.y + 212) BoothGame.act({ type: "padlock" });
      else state.overlay = "keypad";
    } else if (name === "ledger") {
      state.overlay = state.spliced ? "film" : null;
      if (!state.spliced) BoothGame.act({ type: "hint" });
    } else if (name === "reelShelf" || name === "clock" || name === "marqueeLetters") {
      BoothGame.act({ type: "poster" });
    }
  }
  canvas.addEventListener("click", function (event) {
    BoothAudio.ensure();
    const pt = canvasPoint(event);
    if (pt.y < 64 && pt.x >= 1064) {
      BoothGame.act({ type: "hint" });
      return;
    }
    if (BoothGame.state.overlay) {
      clickOverlay(pt.x, pt.y);
      return;
    }
    const hit = regionAt(pt.x, pt.y);
    if (hit) clickRegion(hit.name, pt.x, pt.y);
  });
  canvas.addEventListener("mousemove", function (event) {
    const pt = canvasPoint(event);
    const hit = regionAt(pt.x, pt.y);
    BoothGame.hover = hit ? hit.rect : null;
  });
  window.addEventListener("keydown", function (event) {
    const state = BoothGame.state;
    if (event.key === "Escape") state.overlay = null;
    else if (event.key === "h" || event.key === "H") BoothGame.act({ type: "hint" });
    else if (event.key === "r" || event.key === "R") BoothGame.reset();
    else if (/^[0-9]$/.test(event.key) && state.overlay === "keypad") {
      BoothAudio.keyBeep();
      BoothGame.act({ type: "keypadDigit", digit: event.key });
    } else if (event.key === "Enter" && state.overlay === "keypad") {
      BoothGame.act({ type: "keypadEnter" });
      if (state.escaped) BoothAudio.win();
    } else if (/^[1-6]$/.test(event.key)) {
      const item = state.inventory[parseInt(event.key, 10) - 1];
      if (item) {
        state.selected = item;
        state.message = "Selected " + BOOTH.itemNames[item] + ". Click where it belongs.";
      }
    }
  });
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    BoothGame.tick(dt);
    const t = BoothGame.frozen ? shotTime : now / 1000;
    ctx.save();
    if (BoothGame.shake > 0) {
      ctx.translate(Math.sin(now / 18) * 5 * BoothGame.shake, 0);
    }
    drawBoothRoom(ctx, BoothGame.state, t);
    drawBoothProps(ctx, BoothGame.state, t);
    drawExitDoor(ctx, BoothGame.state, t);
    drawBoothOverlay(ctx, BoothGame.state);
    ctx.restore();
    drawBoothHud(ctx, BoothGame, t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
