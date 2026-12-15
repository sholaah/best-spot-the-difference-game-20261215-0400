# PASAR MALAM BLINK: every blink, the pickpocket swaps one thing — catch what changed. 12 stalls, 4 nights, 63 trinkets, 6 regulars, 24 feats

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sholaah/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sholaah/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A spot-the-difference hunt in an Indonesian night market. Two near-identical
stalls sit side by side; click every difference before the lamps go out.
The twist: **the pickpocket Jaka is still in the scene.** Every few seconds
the festoon lamps blink, and in that blink he swaps one MORE thing — a new
difference appears and the REMAINING counter goes **up**. Freeze the blink,
ask a regular, or find everything before he strikes again.

**Play:** `node serve.ts` → http://localhost:8080 (add `?seed=yourword` for a different market)

## The game

- **12 stalls over 4 nights** — Sate Smoke Corner, Lantern Row, Herb Jar
  Arcade, Mask & Drum Theatre, Ferris Wheel Foot, and finally Jaka's Last
  Stall. Each stall stocks its own trinkets, palette and sign; swaps climb
  from 5 to 12 while the blink interval shrinks from 34s to 20s.
- **63 trinkets** (21 kinds × 3 named variants): paper-moon lanterns,
  wayang-minis, kendang drums, batik fans, stall cats, price tags that lie.
- **8 swap kinds**, hidden by design: changed colour, vanished, appeared,
  grew/shrank, flipped, new pattern, lying label, moved house.
- **6 named regulars** — Bu Sari, Pak Darto, Mbak Rani, Koh Lim, Nenek
  Wulan, and Jaka himself — who react to finds, misses and blinks.
- **5 tools on a hotbar:** Hint Lantern, a 2.25× Magnifier lens that follows
  the mouse, Hold Breath (freeze the blink 15s), Teh Manis (+15s), and
  Ask a Regular (names a swap kind). Keys `1`–`5`.
- **Pressure you can feel:** a blink meter fills toward the next swap, a
  red banner counts the last 3 seconds, the screen flashes dark on the
  blink, combos climb if you find fast, three wrong guesses end the stall.
- **24 feats**, stars per stall, a stall map, synthesized gamelan-pluck
  audio that rises with your combo, and a keyboard crosshair
  (arrows/WASD + Enter, Tab switches panel, P pauses, M mutes).
- Original canvas art, no files, no network, deterministic seeded scenes.

## Structure

One job per file under `game/src/`: `content.js` (12 stalls, 6 regulars,
63 trinkets, 24 feats), `scene-builder.js` (builds both panels, hides the
swaps, adds blink swaps), `sprites.js` (every trinket and person),
`painter.js` (dusk sky, ferris wheel, the stall), `game-state.js` (timer,
hearts, combo, tools, the blink), `hud.js` (counters, banner, hotbar,
dialogue, stall map, footer), `screens.js` (title, map, clear, victory),
`input.js`, `audio-synth.js`, `shots.js` (staged screenshots), `main.js`.

## Self-test

```
node test/simulate.mjs   # all 12 stalls: diffs valid, blink adds, clicks find, cap holds
```

Built for the [make.fun spot the difference competition](https://make.fun/c/best-spot-the-difference-game-20261215-0400).
MIT licensed.
