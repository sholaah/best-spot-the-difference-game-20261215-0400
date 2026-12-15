// The frame around the hunt: huge counters, the blink meter and banner,
// the tool hotbar, the regular who is talking, the stall map legend,
// and the footer strip that quantifies the whole market.
import { STALLS, TOOLS, characterById, TRINKET_COUNT, FEATS, CHARACTERS, SWAP_KINDS } from './content.js';
import { drawPortrait } from './sprites.js';
import { remainingCount, foundCount, blinkMeter } from './game-state.js';
import { PANEL_W, PANEL_H } from './scene-builder.js';

export const PANEL_L = { x: 16, y: 104 };
export const PANEL_R = { x: 652, y: 104 };
export const HOTBAR = { x: 16, y: 568, slot: 108, gap: 8, h: 66 };
export const W = 1280, H = 720;

export function rr(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
export function text(g, s, x, y, size, color = '#fff8e7', align = 'left', weight = 'bold') {
  g.fillStyle = color; g.font = `${weight} ${size}px system-ui,sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
export function paintBackdrop(g, t) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#160a2e'); grad.addColorStop(0.55, '#2b1055'); grad.addColorStop(1, '#12081f');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.8)';
  for (let i = 0; i < 90; i++) { g.globalAlpha = 0.25 + ((i * 31) % 10) / 14; g.fillRect((i * 173) % W, (i * 67) % 420, 2.4, 2.4); }
  g.globalAlpha = 1;
  // Festoon lights strung across the whole frame.
  for (let row = 0; row < 2; row++) {
    g.strokeStyle = 'rgba(255,243,214,.35)'; g.lineWidth = 2; g.beginPath();
    for (let x = 0; x <= W; x += 32) {
      const y = 8 + row * 26 + Math.sin(x / 190 + row * 2) * 13 + Math.sin(t * 1.4 + x / 90) * 2;
      x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
    for (let i = 0; i < 24; i++) {
      const x = 26 + i * 53, y = 14 + row * 26 + Math.sin(x / 190 + row * 2) * 13;
      g.save(); g.shadowColor = ['#ffd60a', '#ef476f', '#06d6a0', '#4cc9f0'][i % 4]; g.shadowBlur = 13;
      g.fillStyle = ['#ffd60a', '#ef476f', '#06d6a0', '#4cc9f0'][i % 4];
      g.beginPath(); g.arc(x, y + 7, 5.5, 0, Math.PI * 2); g.fill(); g.restore();
    }
  }
}

function bigCounter(g, x, label, value, color) {
  rr(g, x, 8, 168, 54, 12, 'rgba(10,4,24,.78)');
  g.strokeStyle = color; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x, 8, 168, 54, 12); g.stroke();
  text(g, String(value), x + 40, 36, 40, color, 'center');
  text(g, label, x + 114, 36, 15, '#fff8e7', 'center');
}

export function drawTopBar(g, state, t) {
  text(g, 'PASAR MALAM', 18, 22, 21, '#ffd60a');
  text(g, 'BLINK!', 18, 49, 21, '#ef476f');
  const stall = state.scene.stall;
  text(g, `Night ${stall.night} · Stall ${state.levelIndex + 1}/12`, 206, 22, 14.5, '#cfc4e8');
  text(g, stall.name, 206, 48, 16.5, '#fff8e7');
  bigCounter(g, 392, 'FOUND', foundCount(state), '#06d6a0');
  bigCounter(g, 572, 'REMAINING', remainingCount(state), '#ef476f');
  // Timer, score, hearts.
  const urgent = state.timeLeft < 20;
  rr(g, 756, 8, 150, 54, 12, urgent && Math.sin(t * 8) > 0 ? 'rgba(193,18,31,.9)' : 'rgba(10,4,24,.78)');
  text(g, `⏱ ${Math.ceil(state.timeLeft)}s`, 831, 36, 34, urgent ? '#fff' : '#ffd60a', 'center');
  rr(g, 918, 8, 188, 54, 12, 'rgba(10,4,24,.78)');
  text(g, `★ ${state.score.toLocaleString()}`, 1012, 28, 26, '#ffd60a', 'center');
  text(g, state.combo > 1 ? `COMBO x${state.combo} 🔥` : 'combo x1', 1012, 51, 15, state.combo > 1 ? '#ff9770' : '#9a8c98', 'center');
  text(g, '♥'.repeat(state.hearts) + '♡'.repeat(Math.max(0, 3 - state.hearts)), 1196, 36, 34, '#ef476f', 'center');
}

export function drawBanner(g, state, t) {
  const colors = { danger: '#c1121f', good: '#1b7a4d', info: '#3a2a6b' };
  const flash = state.bannerKind === 'danger' && Math.sin(t * 7) > 0.3;
  rr(g, 16, 66, 1248, 32, 10, flash ? '#e63946' : colors[state.bannerKind] || colors.info);
  text(g, state.banner, 640, 83, 19, '#fff8e7', 'center');
  // Blink meter: fills toward the next blink; frozen turns to ice.
  const meter = state.blinkFreeze > 0 ? 0 : blinkMeter(state);
  rr(g, 16, 98, 1248, 5, 3, 'rgba(255,255,255,.16)');
  rr(g, 16, 98, 1248 * meter, 5, 3, state.blinkFreeze > 0 ? '#90e0ef' : meter > 0.85 ? '#e63946' : '#ffd60a');
  if (state.blinkFreeze > 0) text(g, `❄ blink frozen ${Math.ceil(state.blinkFreeze)}s`, 1252, 83, 15, '#caf0f8', 'right');
}

export function drawMarkers(g, state, t) {
  for (const panel of [PANEL_L, PANEL_R]) {
    g.save(); g.translate(panel.x, panel.y);
    for (const d of state.scene.diffs) {
      if (!d.found) continue;
      const pulse = 30 + Math.sin(t * 4 + d.id) * 3;
      g.strokeStyle = '#06d6a0'; g.lineWidth = 5;
      g.beginPath(); g.arc(d.x, d.y, pulse, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#06d6a0'; g.beginPath(); g.arc(d.x + pulse * 0.72, d.y - pulse * 0.72, 13, 0, Math.PI * 2); g.fill();
      text(g, '✓', d.x + pulse * 0.72, d.y - pulse * 0.72 + 1, 17, '#06281d', 'center');
    }
    if (state.hintId) {
      const d = state.scene.diffs.find((x) => x.id === state.hintId);
      if (d && !d.found) {
        g.strokeStyle = '#ffd60a'; g.lineWidth = 5; g.setLineDash([12, 9]);
        g.beginPath(); g.arc(d.x, d.y, 52 + Math.sin(t * 6) * 7, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
        text(g, '◉ HINT', d.x, d.y - 72, 17, '#ffd60a', 'center');
      }
    }
    for (const m of state.missMarks) {
      if ((panel === PANEL_L) !== (m.side === 'left')) continue;
      g.strokeStyle = '#e63946'; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(m.x - 17, m.y - 17); g.lineTo(m.x + 17, m.y + 17);
      g.moveTo(m.x + 17, m.y - 17); g.lineTo(m.x - 17, m.y + 17); g.stroke();
    }
    for (const p of state.particles) {
      if ((panel === PANEL_L) !== (p.side === 'left')) continue;
      g.globalAlpha = Math.min(1, p.life * 2); g.fillStyle = p.color;
      g.beginPath(); g.arc(p.x, p.y, 4.4, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    }
    for (const f of state.floaters) {
      if ((panel === PANEL_L) !== (f.side === 'left')) continue;
      text(g, f.text, f.x, f.y - (1.1 - (f.until - state.elapsed)) * 26, 27, '#ffd60a', 'center');
    }
    g.restore();
  }
  text(g, 'BEFORE THE BLINK', PANEL_L.x + 14, PANEL_L.y + 20, 16, 'rgba(255,248,231,.92)');
  text(g, 'AFTER JAKA PASSED', PANEL_R.x + PANEL_W - 14, PANEL_R.y + 20, 16, 'rgba(255,248,231,.92)', 'right');
}

export function drawHotbar(g, state) {
  TOOLS.forEach((tool, i) => {
    const x = HOTBAR.x + i * (HOTBAR.slot + HOTBAR.gap), y = HOTBAR.y;
    const charges = state.tools[tool.id];
    const active = tool.id === 'lens' && state.lensOn;
    const empty = charges === 0;
    rr(g, x, y, HOTBAR.slot, HOTBAR.h, 12, active ? '#7b2d8b' : 'rgba(16,6,36,.88)');
    g.strokeStyle = active ? '#ffd60a' : empty ? '#554a6b' : '#9d4edd'; g.lineWidth = active ? 3.5 : 2;
    g.beginPath(); g.roundRect(x, y, HOTBAR.slot, HOTBAR.h, 12); g.stroke();
    text(g, tool.icon, x + HOTBAR.slot / 2, y + 21, 27, empty ? '#776d8f' : '#ffd60a', 'center');
    text(g, tool.name, x + HOTBAR.slot / 2, y + 52, 13.5, empty ? '#776d8f' : '#fff8e7', 'center');
    rr(g, x + HOTBAR.slot - 36, y + 6, 30, 19, 9, empty ? '#3a3350' : '#1b7a4d');
    text(g, tool.id === 'lens' ? (state.lensOn ? 'ON' : 'OFF') : `x${charges}`, x + HOTBAR.slot - 21, y + 16, 13, '#fff8e7', 'center');
    rr(g, x + 6, y + 6, 20, 17, 5, '#2b1055');
    text(g, tool.key, x + 16, y + 15, 13, '#cfc4e8', 'center');
  });
}

export function drawDialogueAndLegend(g, state) {
  const ch = characterById(state.dialogue.char);
  rr(g, 596, 568, 668, 66, 12, 'rgba(16,6,36,.88)');
  g.strokeStyle = ch.accent; g.lineWidth = 2; g.beginPath(); g.roundRect(596, 568, 668, 66, 12); g.stroke();
  g.save(); g.beginPath(); g.roundRect(600, 572, 76, 58, 10); g.clip();
  drawPortrait(g, ch.id, 638, 604, 25); g.restore();
  text(g, `${ch.name} · ${ch.role}`, 682, 584, 16, ch.accent);
  text(g, `“${state.dialogue.text}”`, 682, 610, 18.5, '#fff8e7');
  // Stall map legend: 12 stalls, cleared ones lit, current one ringed.
  text(g, 'STALL MAP', 18, 652, 14, '#cfc4e8');
  STALLS.forEach((stall, i) => {
    const x = 118 + i * 38, y = 652;
    g.fillStyle = state.stars[i] ? '#06d6a0' : i === state.levelIndex ? '#ffd60a' : '#4a3a6b';
    g.beginPath(); g.arc(x, y, i === state.levelIndex ? 14 : 11, 0, Math.PI * 2); g.fill();
    text(g, String(i + 1), x, y + 1, 13, '#160a2e', 'center');
    if (i < 11) { g.strokeStyle = 'rgba(255,248,231,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 13, y); g.lineTo(x + 25, y); g.stroke(); }
  });
  text(g, `feats ${state.unlocked.size}/${FEATS.length} · click either panel · keys 1-5 tools · arrows+Enter hunt · P pause`, 1264, 652, 14.5, '#cfc4e8', 'right');
}

export function drawFooter(g, state) {
  const tiles = [
    ['12', 'STALLS'], ['4', 'NIGHTS'], [String(TRINKET_COUNT), 'TRINKETS'],
    [String(CHARACTERS.length), 'REGULARS'], [String(FEATS.length), 'FEATS'],
    [String(SWAP_KINDS.length), 'SWAP KINDS'], ['+1', 'PER BLINK'],
  ];
  const w = 1248 / tiles.length;
  tiles.forEach(([big, label], i) => {
    const x = 16 + i * w;
    rr(g, x + 3, 676, w - 6, 38, 9, i === tiles.length - 1 ? '#c1121f' : 'rgba(16,6,36,.88)');
    text(g, big, x + w / 2 - 40, 696, 26, '#ffd60a', 'center');
    text(g, label, x + w / 2 + 28, 696, 13.5, '#fff8e7', 'center');
  });
}

export function drawToasts(g, state) {
  state.toasts.forEach((toast, i) => {
    rr(g, 452, 116 + i * 42, 376, 36, 18, 'rgba(27,122,77,.95)');
    text(g, `★ ${toast.text}`, 640, 135 + i * 42, 18, '#fff8e7', 'center');
  });
}
export { PANEL_W, PANEL_H };
