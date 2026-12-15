// Title, the 12-stall night map, stall-clear, game-over and victory screens.
import { STALLS, CHARACTERS, FEATS, TRINKET_COUNT } from './content.js';
import { drawPortrait } from './sprites.js';
import { rr, text, drawFooter } from './hud.js';

export function screenButtons(state) {
  if (state.screen === 'title') return [
    { x: 440, y: 468, w: 400, h: 62, action: 'map', label: '▶  ENTER THE PASAR MALAM' },
    { x: 440, y: 544, w: 400, h: 50, action: 'play0', label: 'Quick start: Stall 1' },
  ];
  if (state.screen === 'map') return STALLS.map((stall, i) => ({
    x: 86 + (i % 4) * 292, y: 196 + Math.floor(i / 4) * 128, w: 264, h: 108,
    action: `level:${i}`, label: stall.name,
  })).concat([{ x: 490, y: 606, w: 300, h: 48, action: 'title', label: '← Title' }]);
  if (state.screen === 'clear') return [
    { x: 440, y: 452, w: 400, h: 60, action: `level:${state.levelIndex + 1}`, label: '▶  NEXT STALL' },
    { x: 440, y: 526, w: 400, h: 50, action: 'map', label: 'Stall map' },
  ];
  if (state.screen === 'over') return [
    { x: 440, y: 452, w: 400, h: 60, action: `level:${state.levelIndex}`, label: '↻  TRY THIS STALL AGAIN' },
    { x: 440, y: 526, w: 400, h: 50, action: 'map', label: 'Stall map' },
  ];
  if (state.screen === 'victory') return [
    { x: 440, y: 596, w: 400, h: 56, action: 'map', label: '▶  HUNT AGAIN' },
  ];
  return [];
}
function drawButtons(g, state) {
  for (const b of screenButtons(state)) {
    if (state.screen === 'map' && b.action.startsWith('level:')) continue;
    rr(g, b.x, b.y, b.w, b.h, 16, '#c73e54');
    g.strokeStyle = '#ffd60a'; g.lineWidth = 3; g.beginPath(); g.roundRect(b.x, b.y, b.w, b.h, 16); g.stroke();
    text(g, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 23, '#fff8e7', 'center');
  }
}

export function drawTitle(g, state, t) {
  text(g, 'PASAR MALAM', 640, 118, 92, '#ffd60a', 'center');
  text(g, 'B L I N K !', 640, 196, 84, '#ef476f', 'center');
  rr(g, 190, 238, 900, 46, 23, '#c1121f');
  text(g, 'Every blink, the pickpocket swaps one thing — catch what changed before he slips away!', 640, 262, 21.5, '#fff8e7', 'center');
  text(g, 'Two near-identical stalls. Click every difference. But the lamps blink every few seconds…', 640, 306, 20, '#cfc4e8', 'center');
  text(g, 'and each blink hides ONE MORE swap, so the counter can go UP. Freeze the blink, ask the regulars,', 640, 334, 20, '#cfc4e8', 'center');
  text(g, 'or find everything before Jaka strikes again.', 640, 362, 20, '#cfc4e8', 'center');
  CHARACTERS.forEach((ch, i) => {
    const x = 300 + i * 136, bob = Math.sin(t * 2.4 + i * 1.3) * 5;
    drawPortrait(g, ch.id, x, 416 + bob, 34);
    text(g, ch.name, x, 452, 15, ch.accent, 'center');
  });
  drawButtons(g, state);
  drawFooter(g, state);
}

export function drawMap(g, state, t) {
  text(g, 'THE NIGHT MARKET MAP', 640, 78, 52, '#ffd60a', 'center');
  text(g, '12 stalls · 4 nights · Jaka gets faster every stall — pick where to hunt', 640, 122, 20, '#cfc4e8', 'center');
  for (let night = 1; night <= 4; night++)
    text(g, `NIGHT ${night}`, 86 + (night - 1) * 0, 0, 1, 'rgba(0,0,0,0)');
  STALLS.forEach((stall, i) => {
    const b = screenButtons(state)[i];
    const cleared = state.stars[i] > 0;
    rr(g, b.x, b.y, b.w, b.h, 16, cleared ? 'rgba(27,122,77,.9)' : 'rgba(22,10,46,.92)');
    g.strokeStyle = stall.awning[0]; g.lineWidth = 3.5;
    g.beginPath(); g.roundRect(b.x, b.y, b.w, b.h, 16); g.stroke();
    for (let s = 0; s < 6; s++) { g.fillStyle = stall.awning[s % 2]; g.fillRect(b.x + 10 + s * 41, b.y + 8, 38, 13); }
    drawPortrait(g, stall.vendor, b.x + 42, b.y + 62, 27);
    text(g, `${i + 1}. ${stall.name}`, b.x + 72, b.y + 40, 16.5, '#fff8e7');
    text(g, `Night ${stall.night} · ${stall.diffs} swaps · blink ${stall.blinkEvery}s`, b.x + 72, b.y + 66, 13.5, '#cfc4e8');
    text(g, cleared ? '★'.repeat(state.stars[i]) + '☆'.repeat(3 - state.stars[i]) : 'not cleared yet', b.x + 72, b.y + 90, 16, '#ffd60a');
  });
  drawButtons(g, state);
  drawFooter(g, state);
}

function panel(g, title, color) {
  rr(g, 290, 120, 700, 470, 24, 'rgba(16,6,36,.94)');
  g.strokeStyle = color; g.lineWidth = 4; g.beginPath(); g.roundRect(290, 120, 700, 470, 24); g.stroke();
  text(g, title, 640, 186, 54, color, 'center');
}
export function drawClear(g, state) {
  const info = state.clearInfo || {};
  panel(g, 'STALL SAVED!', '#06d6a0');
  text(g, '★'.repeat(info.stars || 1) + '☆'.repeat(3 - (info.stars || 1)), 640, 252, 64, '#ffd60a', 'center');
  text(g, `${state.scene.stall.name} — all ${info.finds} swaps caught`, 640, 306, 23, '#fff8e7', 'center');
  text(g, `Time bonus +${info.timeBonus}    Clean-stall bonus +${info.cleanBonus}`, 640, 344, 20, '#cfc4e8', 'center');
  text(g, `Score ${state.score.toLocaleString()} · feats ${state.unlocked.size}/${FEATS.length}`, 640, 382, 22, '#ffd60a', 'center');
  drawPortrait(g, state.scene.stall.vendor, 640, 420, 26);
  drawButtons(g, state);
}
export function drawOver(g, state) {
  panel(g, 'JAKA SLIPS AWAY…', '#ef476f');
  drawPortrait(g, 'jaka', 640, 268, 44);
  text(g, (state.clearInfo && state.clearInfo.reason) || '', 640, 348, 21, '#fff8e7', 'center');
  text(g, `Score ${state.score.toLocaleString()} · the stall resets, the night goes on`, 640, 388, 19, '#cfc4e8', 'center');
  drawButtons(g, state);
}
export function drawVictory(g, state, t) {
  text(g, '🏮 MARKET SAVED! 🏮', 640, 84, 62, '#ffd60a', 'center');
  text(g, "Jaka's Last Stall is clean. Every regular can count their trinkets again.", 640, 132, 21, '#fff8e7', 'center');
  const totalStars = state.stars.reduce((a, b) => a + b, 0);
  text(g, `★ ${totalStars}/36 stars   ·   Score ${state.score.toLocaleString()}   ·   ${state.stats.finds} swaps caught   ·   feats ${state.unlocked.size}/${FEATS.length}`, 640, 172, 24, '#06d6a0', 'center');
  CHARACTERS.forEach((ch, i) => {
    const x = 300 + i * 136, bob = Math.sin(t * 3 + i) * 6;
    drawPortrait(g, ch.id, x, 228 + bob, 36);
    text(g, ch.name, x, 266, 15, ch.accent, 'center');
  });
  // The feat wall: every feat, lit when earned.
  FEATS.forEach((feat, i) => {
    const x = 116 + (i % 4) * 272, y = 300 + Math.floor(i / 4) * 46;
    const got = state.unlocked.has(feat.id);
    rr(g, x, y, 256, 38, 10, got ? 'rgba(27,122,77,.92)' : 'rgba(40,26,70,.8)');
    text(g, `${got ? '★' : '☆'} ${feat.name}`, x + 128, y + 20, 16.5, got ? '#fff8e7' : '#9a8c98', 'center');
  });
  drawButtons(g, state);
}
export { TRINKET_COUNT };
