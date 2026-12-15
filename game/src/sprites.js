// Every trinket and person, drawn as bold vector shapes: readable at thumbnail
// size, asymmetric where a flip swap must show, patterned where pattern matters.
import { characterById } from './content.js';

const TAU = Math.PI * 2;
function circle(g, x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function rr(g, x, y, w, h, r, fill) {
  g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}
function poly(g, pts, fill) {
  g.fillStyle = fill; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath(); g.fill();
}
function patternMarks(g, o) {
  if (o.pattern === 0) return;
  g.save(); g.beginPath(); g.arc(0, 0, o.s * 0.92, 0, TAU); g.clip();
  g.fillStyle = o.c2;
  if (o.pattern === 1) for (let i = -2; i <= 2; i++) g.fillRect(-o.s, i * o.s * 0.42 - 3, o.s * 2, 6);
  else for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) circle(g, i * o.s * 0.55, j * o.s * 0.55, 4.5, o.c2);
  g.restore();
}
function labelText(g, o, y = 4, size = 13) {
  if (!o.label) return;
  g.fillStyle = '#fff8e7'; g.font = `bold ${size}px system-ui,sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.label, 0, y);
}

const DRAW = {
  lantern(g, o) {
    g.strokeStyle = '#2b2b2b'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -o.s - 12); g.lineTo(0, -o.s * 0.8); g.stroke();
    g.save(); g.shadowColor = o.c1; g.shadowBlur = 18;
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, 0, o.s * 0.78, o.s, 0, 0, TAU); g.fill(); g.restore();
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2;
    for (const k of [-0.45, 0, 0.45]) { g.beginPath(); g.ellipse(k * o.s, 0, o.s * 0.34, o.s * 0.96, 0, 0, TAU); g.stroke(); }
    rr(g, -9, -o.s - 4, 18, 8, 3, '#8a5a2b'); rr(g, -9, o.s - 3, 18, 8, 3, '#8a5a2b');
    poly(g, [[-3, o.s + 5], [3, o.s + 5], [0, o.s + 18]], o.c2);
  },
  balloon(g, o) {
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(0, o.s); g.quadraticCurveTo(8, o.s + 22, -4, o.s + 42); g.stroke();
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, 0, o.s * 0.82, o.s, 0, 0, TAU); g.fill();
    circle(g, -o.s * 0.32, -o.s * 0.38, o.s * 0.2, 'rgba(255,255,255,.75)');
    poly(g, [[-5, o.s - 2], [5, o.s - 2], [0, o.s + 8]], o.c2);
  },
  jar(g, o) {
    rr(g, -o.s * 0.72, -o.s * 0.55, o.s * 1.44, o.s * 1.5, 9, 'rgba(255,248,231,.92)');
    rr(g, -o.s * 0.62, -o.s * 0.28, o.s * 1.24, o.s * 1.12, 7, o.c1);
    rr(g, -o.s * 0.78, -o.s * 0.92, o.s * 1.56, o.s * 0.42, 6, o.c2);
    rr(g, -o.s * 0.58, -o.s * 0.05, o.s * 1.16, o.s * 0.55, 4, '#fff8e7');
    g.fillStyle = '#3a2410'; g.font = `bold ${Math.max(11, o.s * 0.52)}px system-ui`; g.textAlign = 'center';
    g.fillText(o.label, 0, o.s * 0.34);
  },
  bottle(g, o) {
    rr(g, -o.s * 0.42, -o.s * 0.25, o.s * 0.84, o.s * 1.25, 8, o.c1);
    rr(g, -o.s * 0.2, -o.s, o.s * 0.4, o.s * 0.8, 5, o.c1);
    rr(g, -o.s * 0.26, -o.s * 1.14, o.s * 0.52, o.s * 0.24, 4, o.c2);
    rr(g, -o.s * 0.42, o.s * 0.18, o.s * 0.84, o.s * 0.5, 3, '#fff8e7');
    g.fillStyle = '#3a2410'; g.font = `bold ${Math.max(10, o.s * 0.44)}px system-ui`; g.textAlign = 'center';
    g.fillText(o.label, 0, o.s * 0.56);
  },
  top(g, o) {
    poly(g, [[-o.s, -o.s * 0.35], [o.s, -o.s * 0.35], [0, o.s]], o.c1);
    rr(g, -o.s, -o.s * 0.62, o.s * 2, o.s * 0.3, 6, o.c2);
    rr(g, -4, -o.s * 1.15, 8, o.s * 0.55, 4, '#8a5a2b'); circle(g, 0, -o.s * 1.18, 8, o.c2);
    circle(g, o.s * 0.42, -o.s * 0.05, 6, '#fff8e7');
  },
  kite(g, o) {
    poly(g, [[0, -o.s * 1.15], [o.s * 0.85, 0], [0, o.s * 1.25], [-o.s * 0.85, 0]], o.c1);
    poly(g, [[0, -o.s * 1.15], [o.s * 0.85, 0], [0, 0]], o.c2);
    circle(g, o.s * 0.3, -o.s * 0.42, 6, '#fff8e7');
    g.strokeStyle = o.c2; g.lineWidth = 3; g.beginPath();
    g.moveTo(0, o.s * 1.25); g.quadraticCurveTo(o.s * 0.7, o.s * 1.6, o.s * 0.25, o.s * 1.95); g.stroke();
    poly(g, [[o.s * 0.45, o.s * 1.5], [o.s * 0.75, o.s * 1.62], [o.s * 0.4, o.s * 1.72]], o.c2);
  },
  doll(g, o) {
    circle(g, 0, -o.s * 0.72, o.s * 0.42, '#d9a066');
    poly(g, [[-o.s * 0.62, o.s], [0, -o.s * 0.35], [o.s * 0.62, o.s]], o.c1);
    rr(g, -o.s * 0.62, o.s * 0.42, o.s * 1.24, o.s * 0.22, 4, o.c2);
    circle(g, o.s * 0.72, -o.s * 0.1, 7, '#d9a066');
    poly(g, [[-o.s * 0.42, -o.s * 1.05], [o.s * 0.42, -o.s * 1.05], [0, -o.s * 1.45]], o.c2);
  },
  drum(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, 0, o.s * 0.95, o.s * 0.72, 0, 0, TAU); g.fill();
    g.fillStyle = '#fff3d6'; g.beginPath(); g.ellipse(0, -o.s * 0.28, o.s * 0.82, o.s * 0.42, 0, 0, TAU); g.fill();
    g.strokeStyle = o.c2; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -o.s * 0.28, o.s * 0.82, o.s * 0.42, 0, 0, TAU); g.stroke();
    g.strokeStyle = '#8a5a2b'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-o.s * 0.9, -o.s * 1.05); g.lineTo(-o.s * 0.25, -o.s * 0.42); g.stroke();
    g.beginPath(); g.moveTo(o.s * 0.95, -o.s * 0.9); g.lineTo(o.s * 0.3, -o.s * 0.38); g.stroke();
  },
  mask(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, 0, o.s * 0.82, o.s, 0, 0, TAU); g.fill();
    circle(g, -o.s * 0.36, -o.s * 0.22, o.s * 0.17, '#fff8e7'); circle(g, o.s * 0.36, -o.s * 0.22, o.s * 0.17, '#fff8e7');
    circle(g, -o.s * 0.36, -o.s * 0.22, 5, '#141414'); circle(g, o.s * 0.36, -o.s * 0.22, 5, '#141414');
    g.strokeStyle = o.c2; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.arc(0, o.s * 0.22, o.s * 0.46, 0.25, Math.PI - 0.25); g.stroke();
    poly(g, [[-o.s * 0.7, -o.s * 0.75], [-o.s * 0.25, -o.s * 1.25], [-o.s * 0.1, -o.s * 0.7]], o.c2);
    poly(g, [[o.s * 0.7, -o.s * 0.75], [o.s * 0.25, -o.s * 1.25], [o.s * 0.1, -o.s * 0.7]], o.c2);
  },
  fan(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.moveTo(0, o.s * 0.75);
    g.arc(0, o.s * 0.75, o.s * 1.25, Math.PI * 1.12, Math.PI * 1.88); g.closePath(); g.fill();
    g.strokeStyle = o.c2; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      const a = Math.PI * (1.14 + i * 0.18);
      g.beginPath(); g.moveTo(0, o.s * 0.75);
      g.lineTo(Math.cos(a) * o.s * 1.22, o.s * 0.75 + Math.sin(a) * o.s * 1.22); g.stroke();
    }
    circle(g, o.s * 0.45, -o.s * 0.28, 8, o.c2);
  },
  hat(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, o.s * 0.42, o.s * 1.05, o.s * 0.3, 0, 0, TAU); g.fill();
    g.fillStyle = o.c1; g.beginPath(); g.arc(0, o.s * 0.42, o.s * 0.62, Math.PI, 0); g.fill();
    rr(g, -o.s * 0.62, o.s * 0.12, o.s * 1.24, o.s * 0.3, 4, o.c2);
    circle(g, o.s * 0.62, -o.s * 0.05, 7, o.c2);
  },
  fruit(g, o) {
    circle(g, -o.s * 0.42, o.s * 0.35, o.s * 0.52, o.c1); circle(g, o.s * 0.42, o.s * 0.35, o.s * 0.52, o.c2);
    circle(g, 0, -o.s * 0.28, o.s * 0.56, o.c1);
    g.fillStyle = '#386641'; g.beginPath(); g.ellipse(o.s * 0.3, -o.s * 0.88, o.s * 0.4, o.s * 0.18, -0.6, 0, TAU); g.fill();
    circle(g, -o.s * 0.18, -o.s * 0.46, 6, 'rgba(255,255,255,.8)');
  },
  flower(g, o) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      g.fillStyle = o.c1; g.beginPath();
      g.ellipse(Math.cos(a) * o.s * 0.55, Math.sin(a) * o.s * 0.55, o.s * 0.42, o.s * 0.26, a, 0, TAU); g.fill();
    }
    circle(g, 0, 0, o.s * 0.34, o.c2);
  },
  cup(g, o) {
    poly(g, [[-o.s * 0.62, -o.s * 0.6], [o.s * 0.62, -o.s * 0.6], [o.s * 0.45, o.s * 0.85], [-o.s * 0.45, o.s * 0.85]], 'rgba(255,248,231,.9)');
    poly(g, [[-o.s * 0.55, -o.s * 0.28], [o.s * 0.55, -o.s * 0.28], [o.s * 0.45, o.s * 0.85], [-o.s * 0.45, o.s * 0.85]], o.c1);
    g.strokeStyle = o.c2; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(o.s * 0.2, -o.s * 0.55); g.lineTo(o.s * 0.62, -o.s * 1.25); g.stroke();
    circle(g, -o.s * 0.2, o.s * 0.25, 6, 'rgba(255,255,255,.85)');
  },
  box(g, o) {
    rr(g, -o.s * 0.85, -o.s * 0.55, o.s * 1.7, o.s * 1.35, 6, o.c1);
    rr(g, -o.s * 0.92, -o.s * 0.85, o.s * 1.84, o.s * 0.42, 6, o.c2);
    rr(g, -o.s * 0.5, -o.s * 0.1, o.s, o.s * 0.55, 4, '#fff8e7');
    g.fillStyle = '#3a2410'; g.font = `bold ${Math.max(11, o.s * 0.5)}px system-ui`; g.textAlign = 'center';
    g.fillText(o.label, 0, o.s * 0.3);
  },
  skewer(g, o) {
    g.strokeStyle = '#c98a5a'; g.lineWidth = 4; g.lineCap = 'round';
    for (const dx of [-0.55, 0, 0.55]) {
      g.beginPath(); g.moveTo(dx * o.s, o.s * 1.05); g.lineTo(dx * o.s, -o.s); g.stroke();
      for (let i = 0; i < 3; i++) rr(g, dx * o.s - 10, -o.s + i * o.s * 0.52, 20, o.s * 0.44, 7, i % 2 ? o.c2 : o.c1);
    }
  },
  star(g, o) {
    g.save(); g.shadowColor = o.c1; g.shadowBlur = 14;
    g.fillStyle = o.c1; g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * TAU, r = i % 2 ? o.s * 0.48 : o.s;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill(); g.restore(); circle(g, 0, 0, 5, o.c2);
  },
  bulb(g, o) {
    g.save(); g.shadowColor = o.c1; g.shadowBlur = 16; circle(g, 0, 0, o.s * 0.72, o.c1); g.restore();
    rr(g, -6, -o.s * 1.05, 12, 10, 3, '#3a3a3a');
    circle(g, -4, -4, 4, 'rgba(255,255,255,.9)');
  },
  umbrella(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.arc(0, o.s * 0.25, o.s * 1.15, Math.PI, 0); g.fill();
    g.fillStyle = o.c2; g.beginPath(); g.moveTo(0, o.s * 0.25);
    g.arc(0, o.s * 0.25, o.s * 1.15, Math.PI * 1.5, Math.PI * 1.78); g.closePath(); g.fill();
    g.strokeStyle = '#5a3a1a'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, -o.s * 0.9); g.lineTo(0, o.s * 0.95); g.stroke();
    g.beginPath(); g.arc(o.s * 0.22, o.s * 0.95, o.s * 0.22, Math.PI, 0, true); g.stroke();
  },
  cat(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, o.s * 0.35, o.s * 0.85, o.s * 0.58, 0, 0, TAU); g.fill();
    circle(g, -o.s * 0.55, -o.s * 0.28, o.s * 0.48, o.c1);
    poly(g, [[-o.s * 0.92, -o.s * 0.55], [-o.s * 0.78, -o.s * 1.05], [-o.s * 0.45, -o.s * 0.68]], o.c1);
    poly(g, [[-o.s * 0.42, -o.s * 0.68], [-o.s * 0.2, -o.s * 1.05], [-o.s * 0.08, -o.s * 0.5]], o.c1);
    circle(g, -o.s * 0.68, -o.s * 0.3, 4, '#141414'); circle(g, -o.s * 0.4, -o.s * 0.3, 4, '#141414');
    g.strokeStyle = o.c2; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(o.s * 0.78, o.s * 0.5); g.quadraticCurveTo(o.s * 1.3, o.s * 0.1, o.s * 1.05, -o.s * 0.55); g.stroke();
  },
  bird(g, o) {
    g.fillStyle = o.c1; g.beginPath(); g.ellipse(0, 0, o.s * 0.85, o.s * 0.62, -0.3, 0, TAU); g.fill();
    circle(g, o.s * 0.62, -o.s * 0.45, o.s * 0.42, o.c1);
    poly(g, [[o.s * 0.95, -o.s * 0.5], [o.s * 1.4, -o.s * 0.32], [o.s * 0.95, -o.s * 0.18]], '#ffb703');
    circle(g, o.s * 0.7, -o.s * 0.52, 4.5, '#141414');
    g.fillStyle = o.c2; g.beginPath(); g.ellipse(-o.s * 0.1, 0, o.s * 0.5, o.s * 0.3, -0.5, 0, TAU); g.fill();
    poly(g, [[-o.s * 0.75, o.s * 0.1], [-o.s * 1.35, -o.s * 0.25], [-o.s * 1.2, o.s * 0.45]], o.c2);
  },
  sign(g, o) {
    rr(g, -150, -26, 300, 52, 12, '#2b1608');
    rr(g, -144, -20, 288, 40, 9, o.c1);
    g.fillStyle = '#fff8e7'; g.font = 'bold 25px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(o.label, 0, 2);
    circle(g, -132, 0, 7, o.c2); circle(g, 132, 0, 7, o.c2);
  },
  pricetag(g, o) {
    poly(g, [[-26, -15], [16, -15], [30, 0], [16, 15], [-26, 15]], '#fff8e7');
    circle(g, -17, 0, 4.5, o.c1);
    g.fillStyle = '#c1121f'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(o.label, 3, 1);
  },
  person(g, o) {
    const ch = characterById(o.char);
    const s = o.s;
    // Body in the character's cloth; the scarf carries the swap-able colour.
    poly(g, [[-s * 0.62, s * 1.25], [-s * 0.45, -s * 0.1], [s * 0.45, -s * 0.1], [s * 0.62, s * 1.25]], ch.cloth);
    rr(g, -s * 0.5, s * 0.42, s, s * 0.2, 5, ch.accent);
    circle(g, 0, -s * 0.52, s * 0.44, ch.skin);
    g.fillStyle = ch.hair; g.beginPath(); g.arc(0, -s * 0.6, s * 0.46, Math.PI * 1.02, Math.PI * 1.98); g.fill();
    if (o.char === 'jaka') { // hood + mask: the villain reads at a glance
      g.strokeStyle = '#14142b'; g.lineWidth = 11;
      g.beginPath(); g.arc(0, -s * 0.5, s * 0.52, Math.PI * 0.95, Math.PI * 2.05); g.stroke();
      rr(g, -s * 0.34, -s * 0.48, s * 0.68, s * 0.3, 8, '#e63946');
    }
    if (o.char === 'wulan') circle(g, 0, -s * 1.02, s * 0.24, ch.hair);
    if (o.char === 'lim') { g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(-s * 0.34, -s * 0.68, s * 0.28, s * 0.24); g.strokeRect(s * 0.06, -s * 0.68, s * 0.28, s * 0.24); }
    circle(g, -s * 0.16, -s * 0.54, 3.6, '#141414'); circle(g, s * 0.16, -s * 0.54, 3.6, '#141414');
    g.strokeStyle = '#7a3b1e'; g.lineWidth = 3.4; g.lineCap = 'round';
    g.beginPath(); g.arc(0, -s * 0.4, s * 0.2, 0.3, Math.PI - 0.3); g.stroke();
    // Scarf: c1 is the swap colour, pattern marks stripe it.
    rr(g, -s * 0.42, -s * 0.16, s * 0.84, s * 0.26, 8, o.c1);
    if (o.pattern === 1) { g.fillStyle = o.c2; for (let i = -2; i <= 2; i++) g.fillRect(i * s * 0.18 - 3, -s * 0.16, 6, s * 0.26); }
    if (o.pattern === 2) { for (let i = -2; i <= 2; i++) circle(g, i * s * 0.18, -s * 0.03, 4.5, o.c2); }
    poly(g, [[s * 0.3, s * 0.08], [s * 0.52, s * 0.08], [s * 0.44, s * 0.62]], o.c1);
    circle(g, -s * 0.58, s * 0.55, s * 0.16, ch.skin); circle(g, s * 0.58, s * 0.55, s * 0.16, ch.skin);
  },
};

export function drawObject(g, o) {
  if (o.hidden) return;
  g.save();
  g.translate(o.x, o.y);
  // Only asymmetric, text-free kinds flip; a mirrored price label is a bug, not a swap.
  if (o.flip && ['kite', 'fan', 'mask', 'bird', 'cat', 'umbrella', 'doll', 'top'].includes(o.kind)) g.scale(-1, 1);
  (DRAW[o.kind] || DRAW.star)(g, o);
  if (!['person', 'sign', 'pricetag', 'jar', 'bottle', 'box'].includes(o.kind)) patternMarks(g, o);
  g.restore();
}
export function drawPortrait(g, charId, x, y, s) {
  drawObject(g, { kind: 'person', char: charId, x, y, s, c1: '#ffd60a', c2: '#e63946', pattern: 1, flip: false, hidden: false, label: '' });
}
