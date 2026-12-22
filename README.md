# THE LAST PROJECTIONIST — Booth 9 Escape

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/hioraeriska/last-projectionist-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/hioraeriska/last-projectionist-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

A complete one-room escape game in a single frame. The booth door slammed
at 23:47; the film is still running, and seat K9 is circled in red.

- One room: projector and beam, screen showing frame 09, poster clue in
  plain sight, splicer bench, carbon lamp, wax-sealed canister, clue ledger.
- Three locks on the exit door itself: symbol dials (LOCK 1), iron padlock
  (LOCK 2), keypad (LOCK 3).
- A nine-step chain where each step answers the next: poster, seat K9
  ticket, dial order, crank, spliced frames, melted wax, iron key, lens
  fine print, earned code. The keypad refuses an incomplete ledger, so the
  final lock rewards understanding, not guessing.
- Six-slot inventory, objective strip, midnight countdown, wrong-code
  penalty, hint only after a 45-second stall, synthesised booth audio.

Play: open `game/index.html` in a desktop browser. Click props, turn the
dials, use the keypad. Keys: H hint (after a stall), R restart, 1-6 select
inventory, Esc closes a close-up.

Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` out and writes `dossier.json`.
