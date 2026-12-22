"use strict";
/* Booth props: projector and beam, clock, reels, canister, bench, lamp, ledger. */
function drawReel(ctx, cx, cy, radius, angle, label) {
  const p = BOOTH.palette;
  ctx.fillStyle = "#120a1c";
  ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = "rgba(246,234,210,0.75)"; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const a = angle + i * Math.PI * 2 / 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (radius - 7), cy + Math.sin(a) * (radius - 7));
    ctx.stroke();
    ctx.fillStyle = p.cream;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (radius - 16), cy + Math.sin(a) * (radius - 16), 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = p.brass;
  ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
  if (label) boothLabel(ctx, label, cx, cy + radius + 15, 13, p.brassLight);
}
function drawProjector(ctx, state, t) {
  const p = BOOTH.palette;
  const spin = state.cranked ? t * 2.6 : t * 0.35;
  /* beam first, under the machine, over the wall */
  ctx.fillStyle = "rgba(255,236,180,0.38)";
  ctx.beginPath();
  ctx.moveTo(448, 260);
  ctx.lineTo(478, 104);
  ctx.lineTo(478, 356);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,236,180,0.13)";
  ctx.beginPath();
  ctx.moveTo(448, 260); ctx.lineTo(970, 96); ctx.lineTo(970, 364); ctx.closePath(); ctx.fill();
  drawReel(ctx, 258, 186, 52, spin, "");
  drawReel(ctx, 368, 172, 42, -spin * 1.25, "");
  ctx.fillStyle = "#1d2b33";
  boothRoundRect(ctx, 218, 226, 196, 82, 12); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = p.brass;
  ctx.beginPath();
  ctx.moveTo(414, 252); ctx.lineTo(452, 238); ctx.lineTo(452, 282); ctx.lineTo(414, 272);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff3cf";
  ctx.beginPath(); ctx.arc(446, 260, 11, 0, Math.PI * 2); ctx.fill();
  boothLabel(ctx, "PROJECTOR", 316, 252, 19, p.cream);
  boothLabel(ctx, hasItem(state, "crank") ? "CRANK FITTED" : "CRANK SOCKET EMPTY", 316, 280, 14,
    hasItem(state, "crank") ? p.good : p.bad);
  ctx.strokeStyle = p.brass; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(250, 308); ctx.lineTo(232, 356); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(382, 308); ctx.lineTo(400, 356); ctx.stroke();
  boothPlaque(ctx, state.cranked ? "FILM STOPPED ON FRAME 09" : "PROJECTOR — NEEDS ITS CRANK", 316, 374, 270);
}
function drawClockAndCanister(ctx, state, t) {
  const p = BOOTH.palette;
  const c = BOOTH.regions.clock;
  ctx.fillStyle = p.paper;
  ctx.beginPath(); ctx.arc(c.x + 62, c.y + 62, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.fillStyle = p.ink;
    ctx.beginPath();
    ctx.arc(c.x + 62 + Math.cos(a) * 47, c.y + 62 + Math.sin(a) * 47, i % 3 ? 2.5 : 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = p.ink; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(c.x + 62, c.y + 62); ctx.lineTo(c.x + 62, c.y + 24); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(c.x + 62, c.y + 62); ctx.lineTo(c.x + 92, c.y + 82); ctx.stroke();
  ctx.strokeStyle = p.red; ctx.lineWidth = 2.5;
  const sa = -Math.PI / 2 + (t % 60) / 60 * Math.PI * 2;
  ctx.beginPath(); ctx.moveTo(c.x + 62, c.y + 62);
  ctx.lineTo(c.x + 62 + Math.cos(sa) * 50, c.y + 62 + Math.sin(sa) * 50); ctx.stroke();
  boothLabel(ctx, "CLOCK 23:47", c.x + 62, c.y + 132, 13, p.brassLight);
  const k = BOOTH.regions.canister;
  ctx.fillStyle = state.waxMelted ? "#5a4632" : "#8a5a2b";
  boothRoundRect(ctx, k.x + 14, k.y + 22, 96, 84, 14); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = state.waxMelted ? "rgba(227,63,78,0.35)" : p.red;
  boothRoundRect(ctx, k.x + 14, k.y + 22, 96, 30, 14); ctx.fill();
  boothLabel(ctx, state.waxMelted ? "WAX MELTED" : "WAX SEAL", k.x + 62, k.y + 38, 15, "#ffffff");
  boothLabel(ctx, hasItem(state, "ironKey") ? "EMPTY" : "IRON KEY?", k.x + 62, k.y + 78, 16, p.cream);
  boothLabel(ctx, "WAX CANISTER", k.x + 62, k.y + 132, 13, p.brassLight);
}
function drawReelShelf(ctx, state) {
  const p = BOOTH.palette;
  const r = BOOTH.regions.reelShelf;
  ctx.fillStyle = "rgba(13,7,22,0.85)";
  boothRoundRect(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2; ctx.stroke();
  const names = ["MOON", "TRAIN", "DOOR"];
  names.forEach(function (name, i) {
    drawReel(ctx, r.x + 48 + i * 84, r.y + 38, 27, i * 1.3, name);
  });
  boothLabel(ctx, hasItem(state, "ticket") ? "TICKET ORDER: DOOR · MOON · TRAIN" : "REELS WAIT FOR AN ORDER",
    r.x + r.w / 2, r.y + r.h + 18, 14, p.brassLight);
}
function drawBenchAndLamp(ctx, state, t) {
  const p = BOOTH.palette;
  const b = BOOTH.regions.splicerBench;
  ctx.fillStyle = "#33203f";
  boothRoundRect(ctx, b.x, b.y, b.w, b.h, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2.5; ctx.stroke();
  boothLabel(ctx, "SPLICER BENCH", b.x + b.w / 2, b.y + 22, 18, p.cream);
  /* film strip with frame numbers */
  ctx.fillStyle = "#120a1c";
  boothRoundRect(ctx, b.x + 26, b.y + 42, 264, 40, 6); ctx.fill();
  const frames = state.spliced ? ["4", "7", "09"] : ["?", "?", "?"];
  frames.forEach(function (f, i) {
    ctx.fillStyle = state.spliced ? p.screenGlow : "#57456b";
    boothRoundRect(ctx, b.x + 40 + i * 86, b.y + 48, 70, 28, 4); ctx.fill();
    boothLabel(ctx, f, b.x + 75 + i * 86, b.y + 63, 20, p.ink);
  });
  boothLabel(ctx, state.spliced ? "FRAMES 4 AND 7 — LEDGER " + state.ledger.join("-") : "CUT THE STRIP, READ THE FRAMES",
    b.x + b.w / 2, b.y + 100, 14, p.brassLight);
  const l = BOOTH.regions.carbonLamp;
  ctx.fillStyle = "#1d2b33";
  boothRoundRect(ctx, l.x, l.y, l.w, l.h, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2.5; ctx.stroke();
  const glow = state.waxMelted ? 0.55 + Math.sin(t * 9) * 0.12 : 0.22;
  ctx.fillStyle = "rgba(255,170,60," + glow + ")";
  ctx.beginPath(); ctx.arc(l.x + l.w / 2, l.y + 48, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath(); ctx.arc(l.x + l.w / 2, l.y + 48, 15, 0, Math.PI * 2); ctx.fill();
  boothLabel(ctx, "CARBON LAMP", l.x + l.w / 2, l.y + 96, 15, p.cream);
}
function drawLedgerAndMarquee(ctx, state, t) {
  const p = BOOTH.palette;
  const r = BOOTH.regions.ledger;
  ctx.fillStyle = p.paper;
  boothRoundRect(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 3; ctx.stroke();
  boothLabel(ctx, "CLUE LEDGER", r.x + r.w / 2, r.y + 26, 20, p.ink);
  state.ledger.forEach(function (digit, i) {
    const x = r.x + 34 + i * 54;
    ctx.fillStyle = digit === "_" ? "#d8c49a" : "#fff7e0";
    boothRoundRect(ctx, x, r.y + 46, 44, 54, 7); ctx.fill();
    ctx.strokeStyle = digit === "_" ? "#a68d5f" : p.teal; ctx.lineWidth = 3; ctx.stroke();
    boothLabel(ctx, digit, x + 22, r.y + 74, 34, digit === "_" ? "#8a7350" : p.ink);
  });
  const sources = ["LENS", "FRAME", "CUT", "CUT"];
  sources.forEach(function (s, i) {
    boothLabel(ctx, s, r.x + 56 + i * 54, r.y + 116, 12, "#6b543a");
  });
  boothLabel(ctx, ledgerComplete(state) ? "COMPLETE — KEYPAD LISTENS" : "KEYPAD REFUSES GUESSING",
    r.x + r.w / 2, r.y + 138, 13, ledgerComplete(state) ? p.teal : p.red);
  const m = BOOTH.regions.marqueeLetters;
  ctx.fillStyle = "rgba(13,7,22,0.9)";
  boothRoundRect(ctx, m.x, m.y, m.w, m.h, 10); ctx.fill();
  ctx.strokeStyle = p.brass; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = (Math.floor(t * 3) + i) % 2 ? p.brassLight : "#7a5a20";
    ctx.beginPath(); ctx.arc(m.x + 16 + i * 20, m.y + 12, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(m.x + 16 + i * 20, m.y + m.h - 12, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  boothLabel(ctx, state.escaped ? "NOW LEAVING — BOOTH 9" : "NO EXIT UNTIL THE CREDITS", m.x + m.w / 2, m.y + m.h / 2, 16, p.brassLight);
}
function drawBoothProps(ctx, state, t) {
  drawProjector(ctx, state, t);
  drawClockAndCanister(ctx, state, t);
  drawReelShelf(ctx, state);
  drawBenchAndLamp(ctx, state, t);
  drawLedgerAndMarquee(ctx, state, t);
}
