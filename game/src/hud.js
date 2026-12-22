"use strict";
/* Marquee HUD, objective strip, inventory bar and message toast. */
function formatBoothClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function drawMarqueeHud(ctx, game, t) {
  const p = BOOTH.palette;
  const state = game.state;
  ctx.fillStyle = "#160a24";
  ctx.fillRect(0, 0, 1280, 64);
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 64); ctx.lineTo(1280, 64); ctx.stroke();
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = (Math.floor(t * 4) + i) % 2 ? p.brassLight : "#6e5018";
    ctx.beginPath(); ctx.arc(12 + i * 20, 7, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  boothLabel(ctx, BOOTH.title, 24, 38, 27, p.cream, "left");
  boothLabel(ctx, BOOTH.subtitle, 24, 56, 11, p.brassLight, "left");
  const open = state.locks.filter(Boolean).length;
  boothLabel(ctx, "LOCKS " + open + "/3", 612, 30, 21, open === 3 ? p.good : p.cream);
  state.locks.forEach(function (isOpen, i) {
    ctx.fillStyle = isOpen ? p.good : p.red;
    ctx.beginPath(); ctx.arc(578 + i * 34, 52, 8, 0, Math.PI * 2); ctx.fill();
    boothLabel(ctx, String(i + 1), 578 + i * 34, 53, 11, "#ffffff");
  });
  boothLabel(ctx, "CHAIN " + state.step + "/9", 756, 30, 21, p.cream);
  boothLabel(ctx, "nine steps, each answers the next", 756, 52, 11, p.brassLight);
  const left = game.secondsLeft();
  boothLabel(ctx, "MIDNIGHT " + formatBoothClock(left), 938, 30, 21, left < 120 ? p.bad : p.cream);
  boothLabel(ctx, "wrong code costs 0:30", 938, 52, 11, p.brassLight);
  const hint = game.hintReady();
  ctx.fillStyle = hint ? p.teal : "#33203f";
  boothRoundRect(ctx, 1064, 16, 190, 40, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2; ctx.stroke();
  boothLabel(ctx, hint ? "HINT READY (H)" : "HINT AFTER STALL", 1159, 37, 15, "#ffffff");
}
function drawInventoryBar(ctx, game) {
  const p = BOOTH.palette;
  const state = game.state;
  ctx.fillStyle = "#160a24";
  ctx.fillRect(0, 624, 1280, 96);
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 624); ctx.lineTo(1280, 624); ctx.stroke();
  boothLabel(ctx, "OBJECTIVE", 24, 642, 13, p.brassLight, "left");
  boothLabel(ctx, state.objective, 24, 664, 16, p.cream, "left");
  boothLabel(ctx, state.message, 24, 694, 14, "rgba(246,234,210,0.78)", "left");
  boothLabel(ctx, "INVENTORY", 700, 642, 13, p.brassLight, "left");
  for (let i = 0; i < BOOTH.inventorySlots; i++) {
    const x = 700 + i * 92;
    const item = state.inventory[i];
    ctx.fillStyle = item ? "#33203f" : "rgba(255,255,255,0.05)";
    boothRoundRect(ctx, x, 654, 84, 52, 9); ctx.fill();
    ctx.strokeStyle = item ? p.brass : "rgba(217,164,65,0.35)";
    ctx.lineWidth = 2; ctx.stroke();
    if (item) {
      boothLabel(ctx, BOOTH.itemNames[item], x + 42, 674, 13, p.cream);
      boothLabel(ctx, "key " + (i + 1), x + 42, 694, 11, p.brassLight);
    } else {
      boothLabel(ctx, "empty", x + 42, 681, 12, "rgba(246,234,210,0.4)");
    }
  }
}
function drawHoverAndToast(ctx, game) {
  const p = BOOTH.palette;
  if (game.hover && !game.state.overlay) {
    const r = game.hover;
    ctx.strokeStyle = "rgba(244,207,125,0.9)";
    ctx.lineWidth = 3;
    boothRoundRect(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 12);
    ctx.stroke();
    boothPlaque(ctx, r.label.toUpperCase(), Math.min(1120, Math.max(160, r.x + r.w / 2)), Math.max(84, r.y - 18), 300);
  }
  if (game.flash > 0) {
    ctx.fillStyle = "rgba(87,217,119," + (game.flash * 0.13) + ")";
    ctx.fillRect(0, 64, 1280, 560);
  }
}
function drawEscapedStats(ctx, game) {
  if (!game.state.escaped) return;
  const p = BOOTH.palette;
  ctx.fillStyle = "#0d1520";
  boothRoundRect(ctx, 806, 392, 450, 154, 14); ctx.fill();
  ctx.strokeStyle = p.good; ctx.lineWidth = 3; ctx.stroke();
  boothLabel(ctx, "ESCAPED — BOOTH 9", 1031, 422, 24, p.good);
  boothLabel(ctx, "chain 9/9 · locks 3/3 · ledger 0-9-4-7", 1031, 456, 17, p.cream);
  boothLabel(ctx, "time left " + formatBoothClock(game.secondsLeft()) +
    " · hints " + game.state.hintsUsed + " · wrong codes " + game.state.wrongCodes,
    1031, 486, 16, p.brassLight);
  boothLabel(ctx, "Press R to run the booth again", 1031, 518, 14, "rgba(246,234,210,0.75)");
}
function drawBoothHud(ctx, game, t) {
  drawMarqueeHud(ctx, game, t);
  drawInventoryBar(ctx, game);
  drawHoverAndToast(ctx, game);
  drawEscapedStats(ctx, game);
}
