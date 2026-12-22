"use strict";
/* Live game state: wraps the pure puzzle state with clock and feedback. */
const BoothGame = {
  state: createBoothState(),
  elapsed: 0,
  frozen: false,
  shake: 0,
  flash: 0,
  hover: null,
  toastUntil: 0,
  reset: function () {
    this.state = createBoothState();
    this.elapsed = 0;
    this.shake = 0;
    this.flash = 0;
  },
  secondsLeft: function () {
    const penalty = this.state.wrongCodes * BOOTH.wrongCodePenaltySeconds;
    return Math.max(0, BOOTH.midnightSeconds - this.elapsed - penalty);
  },
  hintReady: function () {
    return !this.state.escaped &&
      (this.elapsed - this.state.lastProgressAt) >= BOOTH.hintStallSeconds;
  },
  act: function (action) {
    const before = this.state.step;
    const result = actOnBooth(this.state, action, this.elapsed);
    if (result.ok && this.state.step > before) {
      this.flash = 1;
      BoothAudio.good();
    } else if (!result.ok) {
      this.shake = 1;
      BoothAudio.buzz();
    } else {
      BoothAudio.click();
    }
    this.toastUntil = this.elapsed + 4;
    return result;
  },
  tick: function (dt) {
    if (this.frozen) return;
    if (!this.state.escaped) this.elapsed += dt;
    this.shake = Math.max(0, this.shake - dt * 3);
    this.flash = Math.max(0, this.flash - dt * 2);
  }
};
