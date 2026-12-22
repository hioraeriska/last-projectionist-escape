"use strict";
/* Synthesised booth sounds: clicks with weight, a good chime, a refusal buzz. */
const BoothAudio = {
  ctx: null,
  ensure: function () {
    if (!this.ctx && typeof window !== "undefined" && window.AudioContext) {
      this.ctx = new window.AudioContext();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  tone: function (freq, seconds, type, gain) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain || 0.08, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + seconds);
  },
  click: function () { this.tone(620, 0.07, "triangle", 0.06); },
  dialClick: function () { this.tone(340, 0.09, "square", 0.04); },
  keyBeep: function () { this.tone(880, 0.08, "sine", 0.06); },
  good: function () {
    this.tone(523, 0.16, "triangle", 0.09);
    const self = this;
    setTimeout(function () { self.tone(784, 0.22, "triangle", 0.09); }, 110);
  },
  buzz: function () { this.tone(140, 0.24, "sawtooth", 0.05); },
  win: function () {
    const notes = [523, 659, 784, 1046];
    const self = this;
    notes.forEach(function (n, i) {
      setTimeout(function () { self.tone(n, 0.3, "triangle", 0.09); }, i * 140);
    });
  }
};
