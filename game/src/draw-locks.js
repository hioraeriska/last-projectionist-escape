"use strict";
/* The hero exit door wearing all three locks, plus lock close-up overlays. */
function drawLockBadge(ctx, open, x, y) {
  ctx.fillStyle = open ? BOOTH.palette.good : BOOTH.palette.red;
  boothRoundRect(ctx, x - 38, y - 12, 76, 24, 12); ctx.fill();
  boothLabel(ctx, open ? "OPEN" : "LOCKED", x, y + 1, 13, "#ffffff");
}
function drawExitDoor(ctx, state, t) {
  const p = BOOTH.palette;
  const d = BOOTH.regions.exitDoor;
  if (state.escaped) {
    const g = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.h);
    g.addColorStop(0, "#fff3cf");
    g.addColorStop(1, "#f4b95e");
    ctx.fillStyle = g;
    boothRoundRect(ctx, d.x, d.y, d.w, d.h, 12); ctx.fill();
    boothLabel(ctx, "LOBBY", d.x + d.w / 2, d.y + 70, 34, "#6b4210");
    boothLabel(ctx, "cold air · dawn", d.x + d.w / 2, d.y + 108, 17, "#6b4210");
    boothLabel(ctx, "YOU LEAVE BEFORE", d.x + d.w / 2, d.y + 150, 18, "#6b4210");
    boothLabel(ctx, "THE CREDITS", d.x + d.w / 2, d.y + 176, 18, "#6b4210");
  } else {
    ctx.fillStyle = "#173f3a";
    boothRoundRect(ctx, d.x, d.y, d.w, d.h, 12); ctx.fill();
    ctx.strokeStyle = p.brass; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = "rgba(246,234,210,0.28)"; ctx.lineWidth = 2;
    boothRoundRect(ctx, d.x + 16, d.y + 52, d.w - 32, d.h - 68, 9); ctx.stroke();
    ctx.fillStyle = p.red;
    boothRoundRect(ctx, d.x + 46, d.y + 10, d.w - 92, 34, 7); ctx.fill();
    boothLabel(ctx, "EXIT", d.x + d.w / 2, d.y + 28, 25, "#ffffff");
    /* LOCK 1 dials */
    boothLabel(ctx, "LOCK 1 DIALS", d.x + 18, d.y + 60, 12, p.brassLight, "left");
    drawLockBadge(ctx, state.locks[0], d.x + d.w - 52, d.y + 60);
    state.dials.forEach(function (symbol, i) {
      const x = d.x + 18 + i * 68;
      ctx.fillStyle = "#0d2a27";
      boothRoundRect(ctx, x, d.y + 74, 60, 34, 8); ctx.fill();
      ctx.strokeStyle = p.brass; ctx.lineWidth = 2; ctx.stroke();
      boothLabel(ctx, symbol, x + 30, d.y + 92, symbol.length > 4 ? 13 : 16, p.cream);
    });
    /* LOCK 2 padlock */
    boothLabel(ctx, "LOCK 2 PADLOCK", d.x + 18, d.y + 124, 12, p.brassLight, "left");
    drawLockBadge(ctx, state.locks[1], d.x + d.w - 52, d.y + 124);
    ctx.strokeStyle = p.brassLight; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(d.x + 48, d.y + 152, 15, Math.PI, state.locks[1] ? Math.PI * 1.65 : Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = p.brass;
    boothRoundRect(ctx, d.x + 26, d.y + 150, 44, 36, 8); ctx.fill();
    ctx.fillStyle = "#3a2415";
    ctx.beginPath(); ctx.arc(d.x + 48, d.y + 164, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(d.x + 45, d.y + 164, 6, 12);
    boothLabel(ctx, hasItem(state, "ironKey") ? "IRON KEY READY" : "IRON KEY IN WAX", d.x + 84, d.y + 168, 15,
      hasItem(state, "ironKey") ? p.good : p.cream, "left");
    /* LOCK 3 keypad */
    boothLabel(ctx, "LOCK 3 KEYPAD", d.x + 18, d.y + 204, 12, p.brassLight, "left");
    ctx.fillStyle = "#0d0716";
    boothRoundRect(ctx, d.x + 128, d.y + 188, 86, 30, 7); ctx.fill();
    ctx.strokeStyle = ledgerComplete(state) ? p.good : p.red; ctx.lineWidth = 2; ctx.stroke();
    boothLabel(ctx, (state.keypad + "____").slice(0, 4).split("").join(" "),
      d.x + 171, d.y + 204, 19, p.cream);
  }
  boothPlaque(ctx, "EXIT DOOR — 3 LOCKS ON THE DOOR", d.x + d.w / 2, d.y - 16, 290);
}
function drawOverlayPanel(ctx, title, subtitle) {
  ctx.fillStyle = "rgba(10,4,18,0.72)";
  ctx.fillRect(0, 64, 1280, 560);
  ctx.fillStyle = "#241233";
  boothRoundRect(ctx, 390, 130, 500, 430, 18); ctx.fill();
  ctx.strokeStyle = BOOTH.palette.brass; ctx.lineWidth = 4; ctx.stroke();
  boothLabel(ctx, title, 640, 172, 30, BOOTH.palette.cream);
  boothLabel(ctx, subtitle, 640, 206, 16, BOOTH.palette.brassLight);
  boothLabel(ctx, "ESC / click outside to close", 640, 532, 13, "rgba(246,234,210,0.65)");
}
function drawKeypadOverlay(ctx, state) {
  const p = BOOTH.palette;
  drawOverlayPanel(ctx, "LOCK 3 — KEYPAD",
    ledgerComplete(state) ? "Ledger complete: " + state.ledger.join("-") + " · locks 1-2 " +
      (state.locks[0] && state.locks[1] ? "open" : "still holding")
      : "Ledger incomplete — this booth won't let you guess");
  ctx.fillStyle = "#0d0716";
  boothRoundRect(ctx, 520, 226, 240, 52, 10); ctx.fill();
  ctx.strokeStyle = ledgerComplete(state) ? p.good : p.red; ctx.lineWidth = 3; ctx.stroke();
  boothLabel(ctx, (state.keypad + "____").slice(0, 4).split("").join("   "), 640, 253, 32, p.cream);
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "ENTER"];
  keys.forEach(function (key, i) {
    const x = 520 + (i % 3) * 84;
    const y = 296 + Math.floor(i / 3) * 56;
    ctx.fillStyle = key === "ENTER" ? p.teal : "#33203f";
    boothRoundRect(ctx, x, y, 72, 44, 9); ctx.fill();
    ctx.strokeStyle = p.brass; ctx.lineWidth = 2; ctx.stroke();
    boothLabel(ctx, key, x + 36, y + 23, key.length > 1 ? 15 : 22, "#ffffff");
  });
}
function drawDialOverlay(ctx, state) {
  const p = BOOTH.palette;
  drawOverlayPanel(ctx, "LOCK 1 — REEL DIALS",
    hasItem(state, "ticket") ? "Ticket stub order: DOOR · MOON · TRAIN" : "No order known yet — find the ticket");
  state.dials.forEach(function (symbol, i) {
    const x = 452 + i * 136;
    ctx.fillStyle = "#0d2a27";
    boothRoundRect(ctx, x, 252, 112, 92, 14); ctx.fill();
    ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
    boothLabel(ctx, symbol, x + 56, 290, symbol.length > 4 ? 24 : 30, p.cream);
    boothLabel(ctx, "click to turn", x + 56, 322, 13, p.brassLight);
    boothLabel(ctx, "DIAL " + (i + 1), x + 56, 366, 14, p.brassLight);
  });
  ctx.fillStyle = state.locks[0] ? p.good : p.teal;
  boothRoundRect(ctx, 540, 404, 200, 54, 12); ctx.fill();
  boothLabel(ctx, state.locks[0] ? "LOCK 1 OPEN" : "TRY THE DIALS", 640, 432, 20, "#ffffff");
  boothLabel(ctx, "Wrong order grinds and resets. No brute force.", 640, 488, 15, "rgba(246,234,210,0.8)");
}
function drawFilmOverlay(ctx, state) {
  const p = BOOTH.palette;
  drawOverlayPanel(ctx, "THE SPLICED FILM",
    state.spliced ? "Frames 4 and 7 survive the cut" : "Cut the strip to read its frames");
  ctx.fillStyle = "#120a1c";
  boothRoundRect(ctx, 440, 248, 400, 118, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  const frames = state.spliced ? ["4", "7", "09"] : ["?", "?", "?"];
  frames.forEach(function (f, i) {
    ctx.fillStyle = p.screenGlow;
    boothRoundRect(ctx, 462 + i * 126, 268, 104, 78, 7); ctx.fill();
    boothLabel(ctx, f, 514 + i * 126, 308, 44, p.ink);
  });
  boothLabel(ctx, "LEDGER  " + state.ledger.join(" · "), 640, 410, 28, p.cream);
  boothLabel(ctx, ledgerComplete(state)
    ? "Complete. The keypad will listen now."
    : "One fragment still missing — the lens knows where.",
    640, 452, 17, ledgerComplete(state) ? p.good : p.brassLight);
}
function drawBoothOverlay(ctx, state) {
  if (state.overlay === "keypad") drawKeypadOverlay(ctx, state);
  else if (state.overlay === "dials") drawDialOverlay(ctx, state);
  else if (state.overlay === "film") drawFilmOverlay(ctx, state);
}
