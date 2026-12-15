// Builds one stall scene twice (left panel, right panel) and hides the swaps
// in the right copy. A blink can add one more swap mid-hunt: that is the twist.
import { makeRng } from './random.js';
import { CHARACTERS } from './content.js';

export const PANEL_W = 612;
export const PANEL_H = 452;
const PALETTE = ['#e63946', '#ffd60a', '#06d6a0', '#118ab2', '#ef476f', '#ff9770', '#9d4edd', '#f1fa8c', '#4cc9f0', '#ffcf56'];
const FLIPPABLE = new Set(['kite', 'fan', 'mask', 'bird', 'cat', 'umbrella', 'doll', 'top']);
const LABELED = new Set(['jar', 'box', 'bottle', 'sign', 'pricetag']);
let nextId = 1;

function obj(kind, x, y, s, rng, extra = {}) {
  return {
    id: nextId++, kind, x, y, s,
    c1: rng.pick(PALETTE), c2: rng.pick(PALETTE),
    pattern: rng.int(0, 2), flip: rng.chance(0.5), hidden: false,
    label: LABELED.has(kind) ? rng.pick(['5rb', '8rb', '10rb', '2rb', '15rb']) : '',
    variant: rng.int(0, 2), ...extra,
  };
}

export function buildScene(stall, seed) {
  nextId = 1;
  const rng = makeRng(seed);
  const objects = [];
  // Festoon string lights across the top of the panel.
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 11; i++)
      objects.push(obj(row ? 'star' : 'bulb', 34 + i * 55, 26 + row * 34 + Math.sin(i * 1.3 + row) * 9, 13, rng));
  // Hanging row under the awning.
  for (let i = 0; i < 7; i++)
    objects.push(obj(rng.pick(['lantern', 'kite', 'fan', 'mask']), 74 + i * 78, 128 + (i % 2) * 14, 24, rng));
  // The stall sign and its price tags.
  objects.push(obj('sign', PANEL_W / 2, 92, 30, rng, { label: stall.sign }));
  for (let i = 0; i < 5; i++) objects.push(obj('pricetag', 108 + i * 100, 176, 15, rng));
  // Three stocked shelves: the dense heart of the scene.
  for (let shelf = 0; shelf < 3; shelf++)
    for (let i = 0; i < 9; i++)
      objects.push(obj(rng.pick(stall.kinds), 66 + i * 60 + rng.range(-7, 7), 222 + shelf * 58, rng.range(19, 26), rng));
  // Counter row, crates, balloons, plants and the stall cat.
  for (let i = 0; i < 7; i++)
    objects.push(obj(rng.pick(stall.kinds), 82 + i * 76, 404, rng.range(17, 23), rng));
  objects.push(obj('balloon', 40, 250, 30, rng), obj('balloon', 574, 238, 30, rng));
  objects.push(obj('cat', 548, 416, 22, rng), obj('bird', 58, 150, 18, rng));
  objects.push(obj('umbrella', 96, 330, 30, rng), obj('hat', 520, 330, 24, rng));
  // People: the vendor behind the counter, two regulars, Jaka at the edge.
  const vendor = CHARACTERS.find((c) => c.id === stall.vendor);
  const others = rng.shuffle(CHARACTERS.filter((c) => c.id !== stall.vendor && c.id !== 'jaka'));
  objects.push(obj('person', 196, 352, 46, rng, { char: vendor.id }));
  objects.push(obj('person', 408, 360, 42, rng, { char: others[0].id }));
  objects.push(obj('person', 492, 368, 38, rng, { char: others[1].id }));
  objects.push(obj('person', 566, 372, 40, rng, { char: 'jaka' }));
  // Spares that only an "appear" swap can reveal.
  const spares = [];
  for (let i = 0; i < 8; i++) {
    const spare = obj(rng.pick(stall.kinds), rng.range(70, 540), rng.pick([222, 280, 338, 404]) + rng.range(-6, 6), 21, rng, { hidden: true, spare: true });
    spares.push(spare); objects.push(spare);
  }
  const scene = {
    stall, seed, left: objects,
    right: objects.map((o) => ({ ...o })), diffs: [], used: new Set(), rngState: rng,
  };
  for (let i = 0; i < stall.diffs; i++) applySwap(scene, rng, false);
  return scene;
}

function swapKindsFor(o) {
  if (o.spare) return ['appear'];
  const kinds = ['recolor', 'vanish', 'resize', 'pattern', 'move'];
  if (FLIPPABLE.has(o.kind)) kinds.push('flip');
  if (LABELED.has(o.kind)) kinds.push('label');
  if (o.kind === 'person') return ['recolor', 'pattern', 'resize'];
  if (o.kind === 'sign') return ['label', 'recolor'];
  return kinds;
}

export function applySwap(scene, rng, blinkAdded) {
  const candidates = rng.shuffle(scene.left.filter((o) => !scene.used.has(o.id) && o.kind !== 'bulb'));
  for (const target of candidates) {
    if (scene.diffs.some((d) => Math.hypot(d.x - target.x, d.y - target.y) < 66)) continue;
    const kind = rng.pick(swapKindsFor(target));
    const right = scene.right.find((o) => o.id === target.id);
    if (kind === 'recolor') right.c1 = PALETTE[(PALETTE.indexOf(right.c1) + rng.int(3, 6)) % PALETTE.length];
    if (kind === 'vanish') right.hidden = true;
    if (kind === 'appear') right.hidden = false;
    if (kind === 'resize') right.s = Math.round(right.s * (rng.chance(0.5) ? 1.5 : 0.62));
    if (kind === 'flip') right.flip = !right.flip;
    if (kind === 'pattern') right.pattern = (right.pattern + rng.int(1, 2)) % 3;
    if (kind === 'move') { right.x += rng.pick([-38, 38]); right.y += rng.pick([-24, 0, 18]); }
    if (kind === 'label') right.label = right.kind === 'sign'
      ? right.label.replace(/[AEIOU]/, (m) => (m === 'A' ? 'E' : 'A'))
      : rng.pick(['3rb', '7rb', '12rb', '20rb'].filter((p) => p !== right.label));
    scene.used.add(target.id);
    const diff = {
      id: scene.diffs.length + 1, objId: target.id, kind,
      x: kind === 'move' ? (target.x + right.x) / 2 : target.x,
      y: kind === 'move' ? (target.y + right.y) / 2 : target.y,
      r: 40, found: false, blinkAdded: !!blinkAdded, bornAt: 0,
    };
    scene.diffs.push(diff);
    return diff;
  }
  return null;
}

export const remainingDiffs = (scene) => scene.diffs.filter((d) => !d.found);
export const foundDiffs = (scene) => scene.diffs.filter((d) => d.found);
export function diffAt(scene, x, y) {
  return remainingDiffs(scene).find((d) => Math.hypot(d.x - x, d.y - y) <= d.r) || null;
}
