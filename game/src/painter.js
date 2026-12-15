// Paints one panel of the night market: dusk sky, ferris wheel, rooftops,
// the striped stall, its shelves and counter, then every object in the scene.
import { drawObject } from './sprites.js';
import { PANEL_W, PANEL_H } from './scene-builder.js';

function rr(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }

function paintSky(g, stall, t) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, stall.sky[0]); grad.addColorStop(0.62, stall.sky[1]); grad.addColorStop(1, '#2b1608');
  g.fillStyle = grad; g.fillRect(0, 0, PANEL_W, PANEL_H);
  g.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 46; i++) {
    const x = (i * 137) % PANEL_W, y = (i * 61) % 150;
    g.globalAlpha = 0.35 + ((i * 29) % 10) / 16;
    g.fillRect(x, y, 2.4, 2.4);
  }
  g.globalAlpha = 1;
  // Moon with a bite, top-left.
  g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(52, 44, 21, 0, Math.PI * 2); g.fill();
  g.fillStyle = stall.sky[0]; g.beginPath(); g.arc(63, 38, 18, 0, Math.PI * 2); g.fill();
  paintFerrisWheel(g, stall, t);
  // Rooftops and tent silhouettes along the horizon.
  g.fillStyle = 'rgba(18,8,32,.82)';
  g.beginPath(); g.moveTo(0, 196);
  const roofs = [[0, 168], [70, 146], [128, 172], [205, 140], [282, 166], [360, 144], [438, 170], [512, 148], [612, 174]];
  for (const [x, y] of roofs) { g.lineTo(x + 34, y); g.lineTo(x + 68, 196); }
  g.lineTo(PANEL_W, PANEL_H); g.lineTo(0, PANEL_H); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,214,10,.9)';
  for (let i = 0; i < 16; i++) g.fillRect(18 + ((i * 83) % 570), 176 + ((i * 37) % 16), 7, 9);
}

function paintFerrisWheel(g, stall, t) {
  const cx = 516, cy = 118, r = 86;
  g.save(); g.globalAlpha = 0.9;
  g.strokeStyle = 'rgba(255,243,214,.75)'; g.lineWidth = 4;
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.62, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 8; i++) {
    const a = t * 0.05 + (i / 8) * Math.PI * 2;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    g.lineWidth = 2.4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke();
    rr(g, x - 11, y - 4, 22, 17, 5, ['#e63946', '#ffd60a', '#06d6a0', '#4cc9f0'][i % 4]);
  }
  g.lineWidth = 6; g.strokeStyle = 'rgba(30,16,48,.9)';
  g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - 44, 232); g.moveTo(cx, cy); g.lineTo(cx + 44, 232); g.stroke();
  g.fillStyle = stall.glow; g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.fill();
  g.restore();
}

function paintStall(g, stall) {
  // Back wall glow so shelf trinkets pop against the dusk.
  const glow = g.createRadialGradient(306, 300, 60, 306, 300, 360);
  glow.addColorStop(0, 'rgba(255,190,80,.5)'); glow.addColorStop(1, 'rgba(255,190,80,0)');
  g.fillStyle = glow; g.fillRect(0, 90, PANEL_W, PANEL_H - 90);
  rr(g, 44, 150, 524, 302, 14, 'rgba(43,22,8,.88)');
  rr(g, 52, 158, 508, 286, 10, 'rgba(84,44,16,.92)');
  // Striped awning with a scalloped hem.
  for (let i = 0; i < 12; i++) {
    g.fillStyle = stall.awning[i % 2];
    g.beginPath();
    g.moveTo(28 + i * 46.5, 150); g.lineTo(52 + i * 46.5, 108);
    g.lineTo(98 + i * 46.5, 108); g.lineTo(74 + i * 46.5, 150);
    g.closePath(); g.fill();
    g.beginPath(); g.arc(51 + i * 46.5, 150, 23, 0, Math.PI); g.fill();
  }
  g.fillStyle = '#3a2410'; g.fillRect(36, 150, 9, 302); g.fillRect(567, 150, 9, 302);
  // Shelf boards under each stocked row.
  for (const y of [248, 306, 364]) {
    rr(g, 52, y, 508, 11, 4, '#6f4518');
    rr(g, 52, y, 508, 4, 2, '#a9713a');
  }
  // Patterned rug on the ground.
  g.fillStyle = '#5c1a2e'; g.fillRect(0, 428, PANEL_W, 24);
  g.fillStyle = '#ffd60a';
  for (let i = 0; i < 18; i++) {
    g.save(); g.translate(18 + i * 34, 440); g.rotate(Math.PI / 4); g.fillRect(-6, -6, 12, 12); g.restore();
  }
}

function paintCounter(g, stall) {
  rr(g, 36, 392, 540, 60, 8, '#4a2a10');
  rr(g, 36, 392, 540, 14, 6, stall.awning[0]);
  g.fillStyle = 'rgba(255,243,214,.92)';
  g.font = 'bold 15px system-ui,sans-serif'; g.textAlign = 'center';
  g.fillText('· ' + stall.name.toUpperCase() + ' ·', PANEL_W / 2, 434);
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? stall.awning[1] : stall.glow; g.fillRect(52 + i * 60, 412, 34, 7); }
}

export function paintPanel(g, scene, side, t) {
  const objects = side === 'left' ? scene.left : scene.right;
  g.save();
  g.beginPath(); g.roundRect(0, 0, PANEL_W, PANEL_H, 14); g.clip();
  paintSky(g, scene.stall, t);
  paintStall(g, scene.stall);
  const sorted = objects.slice().sort((a, b) => a.y - b.y);
  for (const o of sorted) if (o.y <= 388) drawObject(g, o);
  paintCounter(g, scene.stall);
  for (const o of sorted) if (o.y > 388) drawObject(g, o);
  // Warm vignette: the market glows, the corners fall to night.
  const v = g.createRadialGradient(306, 226, 240, 306, 226, 520);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,0,16,.42)');
  g.fillStyle = v; g.fillRect(0, 0, PANEL_W, PANEL_H);
  g.restore();
  g.strokeStyle = 'rgba(255,214,10,.55)'; g.lineWidth = 3;
  g.beginPath(); g.roundRect(1.5, 1.5, PANEL_W - 3, PANEL_H - 3, 14); g.stroke();
}
