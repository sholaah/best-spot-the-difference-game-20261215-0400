// Headless proof the hunt works: every stall builds, diffs are real and
// spaced, the blink adds a swap up to its cap, clicks find, misses cost.
import { STALLS, TRINKET_COUNT, FEATS, CHARACTERS } from '../game/src/content.js';
import { buildScene, applySwap, remainingDiffs } from '../game/src/scene-builder.js';
import { newGame, startLevel, clickPanel, tick, useTool } from '../game/src/game-state.js';
import { makeRng } from '../game/src/random.js';

let failures = 0;
const check = (name, ok) => { console.log(`${ok ? 'ok' : 'FAIL'}  ${name}`); if (!ok) failures++; };

check('12 stalls', STALLS.length === 12);
check('63 trinkets', TRINKET_COUNT === 63);
check('24 feats, 6 regulars', FEATS.length === 24 && CHARACTERS.length === 6);

for (let i = 0; i < STALLS.length; i++) {
  const scene = buildScene(STALLS[i], `test-stall-${i}`);
  check(`stall ${i + 1} ${STALLS[i].name}: ${STALLS[i].diffs} diffs`, scene.diffs.length === STALLS[i].diffs);
  const spaced = scene.diffs.every((a, j) => scene.diffs.every((b, k) => j === k || Math.hypot(a.x - b.x, a.y - b.y) >= 66));
  check(`stall ${i + 1} diffs spaced`, spaced);
  const changed = scene.diffs.every((d) => {
    const l = scene.left.find((o) => o.id === d.objId), r = scene.right.find((o) => o.id === d.objId);
    return JSON.stringify(l) !== JSON.stringify(r);
  });
  check(`stall ${i + 1} every diff really changes the right panel`, changed);
  const again = buildScene(STALLS[i], `test-stall-${i}`);
  check(`stall ${i + 1} deterministic`, JSON.stringify(again.diffs) === JSON.stringify(scene.diffs));
}

// The blink twist: counter goes UP, capped at initial + 4.
{
  const state = newGame('test');
  startLevel(state, 0);
  const before = remainingDiffs(state.scene).length;
  state.blinkIn = 0.01;
  tick(state, 0.05);
  check('blink adds a swap (remaining goes up)', remainingDiffs(state.scene).length === before + 1);
  for (let i = 0; i < 8; i++) { state.blinkIn = 0.01; tick(state, 0.05); }
  check('blink swaps capped at initial+4', state.scene.diffs.length === STALLS[0].diffs + 4);
}
// Clicks: find scores and combos, a miss costs a heart.
{
  const state = newGame('test');
  startLevel(state, 2);
  const d = state.scene.diffs[0];
  clickPanel(state, 'right', d.x, d.y);
  check('click finds a swap', d.found && state.score > 0 && state.combo === 1);
  clickPanel(state, 'left', 4, 440);
  check('miss costs a heart and the combo', state.hearts === 2 && state.combo === 0);
  useTool(state, 'freeze');
  const blinkIn = state.blinkIn;
  tick(state, 1);
  check('hold breath freezes the blink', state.blinkIn === blinkIn);
  useTool(state, 'hint');
  check('hint rings an unfound swap', state.hintId !== null);
  // Clearing every diff wins the stall.
  for (const diff of state.scene.diffs) if (!diff.found) clickPanel(state, 'left', diff.x, diff.y);
  check('finding all swaps clears the stall', state.screen === 'clear' && state.stars[2] > 0);
}
console.log(failures ? `\n${failures} FAILURES` : '\nall checks passed');
process.exit(failures ? 1 : 0);
