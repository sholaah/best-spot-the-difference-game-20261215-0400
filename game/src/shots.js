// Staged screenshot scenes (?shot=cover|map|lens|victory): real game states,
// frozen mid-hunt, so the cover shows markers, unfound swaps and the counter.
import { startLevel } from './game-state.js';
import { STALLS, FEATS } from './content.js';
import { applySwap } from './scene-builder.js';
import { makeRng } from './random.js';

function stageFinds(state, count) {
  state.scene.diffs.slice(0, count).forEach((d) => { d.found = true; });
}
export function applyShot(state, name) {
  state.shotMode = true;
  state.elapsed = 42;
  if (name === 'map') {
    state.stars = [3, 3, 2, 3, 2, 0, 0, 0, 0, 0, 0, 0];
    state.screen = 'map';
    return;
  }
  if (name === 'victory') {
    startLevel(state, STALLS.length - 1);
    state.stars = [3, 3, 2, 3, 3, 2, 3, 2, 3, 2, 3, 3];
    state.score = 18450; state.stats.finds = 104;
    FEATS.slice(0, 19).forEach((f) => state.unlocked.add(f.id));
    state.screen = 'victory';
    return;
  }
  if (name === 'lens') {
    startLevel(state, STALLS.length - 1);
    stageFinds(state, 4);
    state.score = 3200; state.combo = 4; state.timeLeft = 64; state.blinkIn = 2.4; state.warned = true;
    state.lensOn = true;
    const target = state.scene.diffs.find((d) => !d.found);
    state.mouse = { x: 652 + target.x, y: 104 + target.y };
    state.banner = '⚠ BLINK IN 3… Jaka is reaching for a stall — freeze him or find fast!';
    state.bannerKind = 'danger';
    state.dialogue = { char: 'jaka', text: 'Every blink, I swap one thing…' };
    state.toasts = [{ text: 'FEAT: Hawk Streak', until: 999 }];
    return;
  }
  // cover: Ferris Wheel Foot, mid-hunt, blink about to strike.
  startLevel(state, 10);
  // One blink already added a swap, so the hunt shows 12 total: 5 found, 7 left.
  const blinkDiff = applySwap(state.scene, makeRng('cover-blink'), true);
  if (blinkDiff) blinkDiff.bornAt = 30;
  stageFinds(state, 5);
  state.score = 2750; state.combo = 5; state.timeLeft = 78; state.blinkIn = 2.6; state.warned = true;
  state.hearts = 3; state.tools.hint = 2; state.tools.freeze = 2;
  state.banner = '⚠ NEXT: BLINK IN 3 swaps +1  →  THEN: 7 REMAINING becomes 8 — freeze him [3]!';
  state.bannerKind = 'danger';
  FEATS.slice(0, 9).forEach((f) => state.unlocked.add(f.id));
  state.dialogue = { char: 'rani', text: 'Five caught, seven hiding. Hold your breath when it blinks!' };
  state.toasts = [{ text: 'FEAT: Hawk Streak', until: 999 }];
}
