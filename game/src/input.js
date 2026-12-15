// Mouse and keyboard: click either panel, 1-5 for tools, arrows + Enter to
// hunt by crosshair, P pause, Esc back, M mute.
import { PANEL_L, PANEL_R, HOTBAR } from './hud.js';
import { PANEL_W, PANEL_H } from './scene-builder.js';
import { TOOLS } from './content.js';
import { clickPanel, useTool, startLevel } from './game-state.js';
import { screenButtons } from './screens.js';
import { clamp } from './random.js';

export function panelAt(x, y) {
  for (const [side, p] of [['left', PANEL_L], ['right', PANEL_R]])
    if (x >= p.x && x < p.x + PANEL_W && y >= p.y && y < p.y + PANEL_H)
      return { side, x: x - p.x, y: y - p.y };
  return null;
}
export function handleClick(state, x, y) {
  if (state.screen !== 'play') {
    for (const b of screenButtons(state)) {
      if (x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) continue;
      if (b.action === 'map') state.screen = 'map';
      else if (b.action === 'title') state.screen = 'title';
      else if (b.action === 'play0') startLevel(state, 0);
      else if (b.action.startsWith('level:')) startLevel(state, Number(b.action.slice(6)));
      state.onEvent('click');
      return;
    }
    return;
  }
  if (state.paused) { state.paused = false; return; }
  for (let i = 0; i < TOOLS.length; i++) {
    const hx = HOTBAR.x + i * (HOTBAR.slot + HOTBAR.gap);
    if (x >= hx && x < hx + HOTBAR.slot && y >= HOTBAR.y && y < HOTBAR.y + HOTBAR.h) {
      useTool(state, TOOLS[i].id); return;
    }
  }
  const hit = panelAt(x, y);
  if (hit) clickPanel(state, hit.side, hit.x, hit.y);
}
export function handleKey(state, key, toggleMute) {
  const k = key.toLowerCase();
  if (k === 'm') { toggleMute(); return; }
  if (state.screen !== 'play') {
    if (k === 'enter' || k === ' ') handleClick(state, 640, state.screen === 'title' ? 499 : 482);
    if (k === 'escape') state.screen = 'title';
    return;
  }
  const tool = TOOLS.find((t) => t.key === k);
  if (tool) { useTool(state, tool.id); return; }
  if (k === 'p') { state.paused = !state.paused; return; }
  if (k === 'escape') { state.screen = 'map'; return; }
  const ch = state.crosshair, step = 26;
  if (k === 'tab') { ch.side = ch.side === 'left' ? 'right' : 'left'; ch.active = true; }
  else if (k === 'arrowleft' || k === 'a') { ch.x = clamp(ch.x - step, 8, PANEL_W - 8); ch.active = true; }
  else if (k === 'arrowright' || k === 'd') { ch.x = clamp(ch.x + step, 8, PANEL_W - 8); ch.active = true; }
  else if (k === 'arrowup' || k === 'w') { ch.y = clamp(ch.y - step, 8, PANEL_H - 8); ch.active = true; }
  else if (k === 'arrowdown' || k === 's') { ch.y = clamp(ch.y + step, 8, PANEL_H - 8); ch.active = true; }
  else if (k === 'enter' || k === ' ') clickPanel(state, ch.side, ch.x, ch.y);
}
