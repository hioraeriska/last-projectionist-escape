"use strict";
/* Room shell: wall, curtains, screen with frame 09, poster, seat rows. */
function boothRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function boothLabel(ctx, text, x, y, size, color, align) {
  ctx.fillStyle = color || BOOTH.palette.cream;
  ctx.font = "bold " + (size || 15) + "px Georgia, serif";
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}
function boothPlaque(ctx, text, x, y, w) {
  ctx.fillStyle = "rgba(18,8,28,0.88)";
  boothRoundRect(ctx, x - w / 2, y - 13, w, 26, 6);
  ctx.fill();
  ctx.strokeStyle = BOOTH.palette.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  boothLabel(ctx, text, x, y + 1, 14, BOOTH.palette.brassLight);
}
function drawBoothWall(ctx, t) {
  const p = BOOTH.palette;
  const grad = ctx.createLinearGradient(0, 0, 0, 720);
  grad.addColorStop(0, p.wall);
  grad.addColorStop(0.72, p.wallDeep);
  grad.addColorStop(1, p.floor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.strokeStyle = "rgba(217,164,65,0.16)";
  ctx.lineWidth = 2;
  for (let x = 64; x < 1280; x += 128) {
    ctx.beginPath(); ctx.moveTo(x, 64); ctx.lineTo(x - 30, 624); ctx.stroke();
  }
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(0, 596, 1280, 28);
  ctx.fillStyle = "rgba(217,164,65,0.10)";
  for (let i = 0; i < 26; i++) {
    const dx = (i * 173 + Math.sin(t * 0.4 + i) * 9) % 1280;
    const dy = 90 + ((i * 97 + t * 7) % 500);
    ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, Math.PI * 2); ctx.fill();
  }
}
function drawCurtain(ctx, x, w, flip) {
  const p = BOOTH.palette;
  ctx.fillStyle = p.curtainDark;
  ctx.fillRect(x, 64, w, 560);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? p.curtain : p.curtainDark;
    const cx = x + (flip ? w - (i + 1) * (w / 6) : i * (w / 6));
    ctx.beginPath();
    ctx.moveTo(cx, 64);
    ctx.quadraticCurveTo(cx + w / 12, 340, cx + (flip ? -8 : 8), 624);
    ctx.lineTo(cx + w / 6, 624);
    ctx.quadraticCurveTo(cx + w / 12, 340, cx + w / 6, 64);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = p.brass;
  ctx.fillRect(x, 64, w, 8);
}
function drawScreen(ctx, state, t) {
  const p = BOOTH.palette;
  const r = BOOTH.regions.screen;
  ctx.fillStyle = "#0d0716";
  boothRoundRect(ctx, r.x - 10, r.y - 10, r.w + 20, r.h + 20, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  const flicker = 0.94 + Math.sin(t * 23) * 0.03 + Math.sin(t * 7.3) * 0.03;
  ctx.save();
  ctx.globalAlpha = flicker;
  const g = ctx.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, 40, r.x + r.w / 2, r.y + r.h / 2, 360);
  g.addColorStop(0, p.screenGlow);
  g.addColorStop(1, "#cbb98f");
  ctx.fillStyle = g;
  ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.restore();
  /* the film: an empty theatre, one seat circled */
  ctx.fillStyle = "rgba(42,26,18,0.85)";
  boothLabel(ctx, "THE EMPTY THEATRE", r.x + r.w / 2, r.y + 34, 25, "#3a2415");
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 7; col++) {
      const sx = r.x + 56 + col * 58;
      const sy = r.y + 92 + row * 52;
      ctx.fillStyle = row === 1 && col === 3 ? p.red : "#4a2c1c";
      boothRoundRect(ctx, sx, sy, 44, 36, 9); ctx.fill();
      ctx.fillStyle = "rgba(246,234,210,0.55)";
      ctx.fillRect(sx + 5, sy + 5, 34, 6);
    }
  }
  ctx.strokeStyle = p.red; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(r.x + 56 + 3 * 58 + 22, r.y + 92 + 52 + 18, 40, 32, -0.12, 0, Math.PI * 2);
  ctx.stroke();
  boothLabel(ctx, "K9", r.x + 56 + 3 * 58 + 22, r.y + 92 + 52 + 18, 21, "#ffffff");
  boothPlaque(ctx, state.cranked ? "FRAME 09 — THE BOOTH, FROM INSIDE" : "SEAT K9 CIRCLED IN RED", r.x + r.w / 2, r.y + r.h - 24, 330);
  boothLabel(ctx, "09", r.x + r.w - 38, r.y + 34, 30, p.red);
}
function drawPoster(ctx, state) {
  const p = BOOTH.palette;
  const r = BOOTH.regions.poster;
  ctx.fillStyle = p.paper;
  boothRoundRect(ctx, r.x, r.y, r.w, r.h, 6); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  boothLabel(ctx, "ONE SHOW", r.x + r.w / 2, r.y + 34, 26, p.ink);
  boothLabel(ctx, "ONLY", r.x + r.w / 2, r.y + 66, 26, p.ink);
  ctx.fillStyle = p.curtain;
  ctx.beginPath(); ctx.arc(r.x + r.w / 2, r.y + 122, 34, 0, Math.PI * 2); ctx.fill();
  boothLabel(ctx, "9", r.x + r.w / 2, r.y + 124, 40, p.cream);
  boothLabel(ctx, "23:47", r.x + r.w / 2, r.y + 178, 34, p.red);
  ctx.strokeStyle = p.red; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + 178, 58, 27, -0.06, 0, Math.PI * 2); ctx.stroke();
  boothLabel(ctx, state.lensRead ? "BOOTH 09 · ROW 4" : "fine print: need a lens", r.x + r.w / 2, r.y + 208, 13, p.ink);
  boothPlaque(ctx, "CLUE IN PLAIN SIGHT", r.x + r.w / 2, r.y + r.h + 20, 190);
}
function drawSeatRows(ctx, state) {
  const p = BOOTH.palette;
  function seat(x, y, hot, label) {
    ctx.fillStyle = hot ? p.red : "#5a2340";
    boothRoundRect(ctx, x, y, 104, 58, 14); ctx.fill();
    ctx.strokeStyle = hot ? p.brassLight : "rgba(217,164,65,0.55)";
    ctx.lineWidth = hot ? 3 : 1.5; ctx.stroke();
    ctx.fillStyle = "rgba(246,234,210,0.4)";
    ctx.fillRect(x + 10, y + 9, 84, 9);
    boothLabel(ctx, label, x + 52, y + 38, hot ? 21 : 15,
      hot ? "#ffffff" : "rgba(246,234,210,0.75)");
  }
  seat(24, 552, false, "K7");
  seat(140, 552, false, "K8");
  seat(356, 552, true, "K9");
  seat(800, 552, false, "K10");
  seat(916, 552, false, "K11");
  if (!hasItem(state, "ticket")) {
    ctx.fillStyle = p.brassLight;
    ctx.beginPath(); ctx.arc(442, 566, 6 + Math.sin(performance.now() / 240) * 2, 0, Math.PI * 2); ctx.fill();
    boothPlaque(ctx, "SOMETHING GLINTS UNDER K9", 408, 536, 220);
  }
}
function drawBoothRoom(ctx, state, t) {
  drawBoothWall(ctx, t);
  drawCurtain(ctx, 0, 18, false);
  drawCurtain(ctx, 1262, 18, true);
  drawScreen(ctx, state, t);
  drawPoster(ctx, state);
  drawSeatRows(ctx, state);
}
