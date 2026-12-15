// PASAR MALAM BLINK — conductor: canvas, loop, lens, blink flash, screens.
// Every blink, the pickpocket swaps one thing. Catch what changed.
import { newGame, tick } from './game-state.js';
import { paintPanel } from './painter.js';
import {
  paintBackdrop, drawTopBar, drawBanner, drawMarkers, drawHotbar,
  drawDialogueAndLegend, drawFooter, drawToasts, rr, text, PANEL_L, PANEL_R,
} from './hud.js';
import { drawTitle, drawMap, drawClear, drawOver, drawVictory } from './screens.js';
import { handleClick, handleKey, panelAt } from './input.js';
import { applyShot } from './shots.js';
import { playEvent, setMuted, isMuted } from './audio-synth.js';
import { PANEL_W, PANEL_H } from './scene-builder.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const state = newGame(params.get('seed') || 'pasar');
state.onEvent = (type, combo) => playEvent(type, combo);
if (params.get('shot')) applyShot(state, params.get('shot'));

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}
canvas.addEventListener('mousemove', (e) => { state.mouse = toGameCoords(e); });
canvas.addEventListener('click', (e) => { const p = toGameCoords(e); handleClick(state, p.x, p.y); });
window.addEventListener('keydown', (e) => {
  if ([' ', 'Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
  handleKey(state, e.key, () => setMuted(!isMuted()));
});

function drawLens(t) {
  if (!state.lensOn || state.screen !== 'play') return;
  const hit = panelAt(state.mouse.x, state.mouse.y);
  if (!hit) return;
  const panel = hit.side === 'left' ? PANEL_L : PANEL_R;
  const R = 104, zoom = 2.25;
  g.save();
  g.beginPath(); g.arc(state.mouse.x, state.mouse.y, R, 0, Math.PI * 2); g.clip();
  g.translate(state.mouse.x, state.mouse.y);
  g.scale(zoom, zoom);
  g.translate(-hit.x, -hit.y);
  paintPanel(g, state.scene, hit.side, t);
  for (const d of state.scene.diffs) {
    if (!d.found) continue;
    g.strokeStyle = '#06d6a0'; g.lineWidth = 3;
    g.beginPath(); g.arc(d.x, d.y, 30, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
  g.strokeStyle = '#ffd60a'; g.lineWidth = 6;
  g.beginPath(); g.arc(state.mouse.x, state.mouse.y, R, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 13; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(state.mouse.x + R * 0.72, state.mouse.y + R * 0.72);
  g.lineTo(state.mouse.x + R * 1.22, state.mouse.y + R * 1.22);
  g.stroke();
  text(g, '◎ 2.25x', state.mouse.x, state.mouse.y - R - 16, 17, '#ffd60a', 'center');
  void panel;
}

function drawCrosshair() {
  if (!state.crosshair.active || state.screen !== 'play') return;
  const p = state.crosshair.side === 'left' ? PANEL_L : PANEL_R;
  const x = p.x + state.crosshair.x, y = p.y + state.crosshair.y;
  g.strokeStyle = '#fff8e7'; g.lineWidth = 3;
  g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.stroke();
  g.beginPath();
  g.moveTo(x - 32, y); g.lineTo(x - 10, y); g.moveTo(x + 10, y); g.lineTo(x + 32, y);
  g.moveTo(x, y - 32); g.lineTo(x, y - 10); g.moveTo(x, y + 10); g.lineTo(x, y + 32);
  g.stroke();
}

function drawPlay(t) {
  drawTopBar(g, state, t);
  drawBanner(g, state, t);
  const shakeX = state.shake > 0 ? Math.sin(t * 70) * state.shake * 14 : 0;
  for (const [side, panel] of [['left', PANEL_L], ['right', PANEL_R]]) {
    g.save(); g.translate(panel.x + shakeX, panel.y);
    paintPanel(g, state.scene, side, t);
    g.restore();
  }
  drawMarkers(g, state, t);
  drawLens(t);
  drawCrosshair();
  drawHotbar(g, state);
  drawDialogueAndLegend(g, state);
  drawFooter(g, state);
  drawToasts(g, state);
  if (state.blinkFlash > 0) {
    g.fillStyle = `rgba(4,0,14,${Math.min(0.82, state.blinkFlash * 1.7)})`;
    g.fillRect(PANEL_L.x, PANEL_L.y, PANEL_W, PANEL_H);
    g.fillRect(PANEL_R.x, PANEL_R.y, PANEL_W, PANEL_H);
    text(g, '— BLINK —', 640, 330, 54, '#ffd60a', 'center');
  }
  if (state.paused) {
    g.fillStyle = 'rgba(8,2,20,.72)'; g.fillRect(0, 0, 1280, 720);
    rr(g, 440, 280, 400, 150, 20, 'rgba(16,6,36,.96)');
    text(g, 'PAUSED', 640, 335, 48, '#ffd60a', 'center');
    text(g, 'The lamps hold their breath. Click or press P.', 640, 385, 18, '#cfc4e8', 'center');
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  if (!state.shotMode) tick(state, dt);
  paintBackdrop(g, state.shotMode ? 7.3 : t);
  if (state.screen === 'play') drawPlay(state.shotMode ? 7.3 : t);
  else if (state.screen === 'title') drawTitle(g, state, t);
  else if (state.screen === 'map') drawMap(g, state, t);
  else if (state.screen === 'clear') { drawPlay(t); drawClear(g, state); }
  else if (state.screen === 'over') { if (state.scene) drawPlay(t); drawOver(g, state); }
  else if (state.screen === 'victory') drawVictory(g, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
