// The hunt itself: timer, hearts, combo, tools, feats — and the blink.
// Every blinkInterval the lamps flicker and Jaka swaps one MORE thing,
// so the remaining counter can go UP. Freeze it, outrun it, or catch it.
import { STALLS, TOOLS, FEATS, SWAP_KINDS, characterById } from './content.js';
import { buildScene, applySwap, remainingDiffs, foundDiffs, diffAt } from './scene-builder.js';
import { makeRng, clamp } from './random.js';

export function newGame(seed = 'pasar') {
  return {
    screen: 'title', seed, levelIndex: 0, scene: null, score: 0,
    hearts: 3, timeLeft: 0, blinkIn: 99, blinkFreeze: 0, blinkFlash: 0, warned: false,
    combo: 0, lastFindAt: -99, elapsed: 0, levelElapsed: 0, misses: 0, hintsUsed: 0,
    tools: {}, lensOn: false, hintId: null, hintUntil: 0, paused: false, shotMode: false,
    dialogue: { char: 'rani', text: 'When the lights blink, count everything.' },
    banner: '', bannerKind: '', toasts: [], particles: [], floaters: [], missMarks: [],
    stars: Array(STALLS.length).fill(0), unlocked: new Set(), onEvent: () => {},
    stats: { finds: 0, lensFinds: 0, blinksSeen: 0 }, mouse: { x: 640, y: 360 },
    crosshair: { side: 'left', x: 306, y: 226, active: false }, shake: 0, clearInfo: null,
  };
}

export function startLevel(state, index) {
  const stall = STALLS[index];
  state.levelIndex = index;
  state.scene = buildScene(stall, `${state.seed}-stall-${index}`);
  state.screen = 'play';
  state.hearts = 3; state.timeLeft = stall.time; state.blinkIn = stall.blinkEvery;
  state.blinkFreeze = 0; state.warned = false; state.combo = 0; state.lastFindAt = -99;
  state.levelElapsed = 0; state.misses = 0; state.hintsUsed = 0; state.lensOn = false;
  state.hintId = null; state.paused = false; state.missMarks = []; state.floaters = [];
  state.tools = Object.fromEntries(TOOLS.map((t) => [t.id, t.charges]));
  const vendor = characterById(stall.vendor);
  state.dialogue = { char: vendor.id, text: `${stall.name}: ${state.scene.diffs.length} swaps hid here. Watch the blink meter!` };
  state.banner = `NEXT: blink in ${stall.blinkEvery}s swaps +1  →  THEN: counter goes UP`;
  state.bannerKind = 'info';
  if (index === STALLS.length - 1) unlockFeat(state, 'jaka-stall');
  state.onEvent('click');
}

export function unlockFeat(state, id) {
  if (state.unlocked.has(id)) return;
  state.unlocked.add(id);
  const feat = FEATS.find((f) => f.id === id);
  state.toasts.push({ text: `FEAT: ${feat.name}`, until: state.elapsed + 3.2 });
  state.onEvent('feat');
  if (state.unlocked.size === FEATS.length - 1) unlockFeat(state, 'all-feats');
}

function say(state, charId, kind) {
  const ch = characterById(charId);
  state.dialogue = { char: charId, text: ch.lines[kind] };
}

export function clickPanel(state, side, x, y) {
  if (state.screen !== 'play' || state.paused) return;
  const diff = diffAt(state.scene, x, y);
  if (diff) {
    diff.found = true;
    state.combo = state.elapsed - state.lastFindAt < 6 ? state.combo + 1 : 1;
    state.lastFindAt = state.elapsed;
    const gained = 100 * state.combo + (diff.blinkAdded ? 150 : 0);
    state.score += gained;
    state.stats.finds++;
    if (state.lensOn) { state.stats.lensFinds++; if (state.stats.lensFinds >= 5) unlockFeat(state, 'magnifier'); }
    if (diff.blinkAdded && state.elapsed - diff.bornAt <= 10) unlockFeat(state, 'blink-catcher');
    if (state.stats.finds === 1) unlockFeat(state, 'first-find');
    if (state.combo >= 3) unlockFeat(state, 'combo-3');
    if (state.combo >= 5) unlockFeat(state, 'combo-5');
    if (state.combo >= 8) unlockFeat(state, 'combo-8');
    if (state.stats.finds >= 25) unlockFeat(state, 'finds-25');
    if (state.stats.finds >= 50) unlockFeat(state, 'finds-50');
    if (state.stats.finds >= 100) unlockFeat(state, 'finds-100');
    burst(state, side, diff.x, diff.y);
    state.floaters.push({ side, x: diff.x, y: diff.y - 34, text: `+${gained}`, until: state.elapsed + 1.1 });
    say(state, state.scene.stall.vendor, 'find');
    state.onEvent('find', state.combo);
    if (remainingDiffs(state.scene).length === 0) clearLevel(state);
  } else {
    state.misses++; state.hearts--; state.combo = 0; state.shake = 0.35;
    state.score = Math.max(0, state.score - 50);
    state.missMarks.push({ side, x, y, until: state.elapsed + 0.9 });
    say(state, state.scene.stall.vendor, 'miss');
    state.onEvent('miss');
    if (state.hearts <= 0) gameOver(state, 'Three wrong guesses — Jaka slips into the crowd.');
  }
}

function burst(state, side, x, y) {
  const rng = makeRng(Math.floor(state.elapsed * 1000) + state.stats.finds * 77);
  for (let i = 0; i < 26; i++) {
    const a = rng.range(0, Math.PI * 2), sp = rng.range(40, 190);
    state.particles.push({
      side, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      life: rng.range(0.45, 0.9), color: rng.pick(['#ffd60a', '#06d6a0', '#ef476f', '#fff8e7']),
    });
  }
}

function clearLevel(state) {
  const stall = state.scene.stall;
  const timeBonus = Math.round(state.timeLeft) * 10;
  const cleanBonus = state.misses === 0 ? 500 : 0;
  state.score += timeBonus + cleanBonus;
  const stars = state.misses === 0 && state.timeLeft > stall.time * 0.3 ? 3 : state.misses <= 1 ? 2 : 1;
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], stars);
  state.clearInfo = { stars, timeBonus, cleanBonus, finds: foundDiffs(state.scene).length };
  if (state.misses === 0) unlockFeat(state, 'no-miss');
  if (state.hintsUsed === 0) unlockFeat(state, 'hintless');
  if (state.stats.blinksSeen > 0 && state.scene.diffs.some((d) => d.blinkAdded)) unlockFeat(state, 'blink-survivor');
  if (state.levelElapsed < 60) unlockFeat(state, 'speed-60');
  if (state.timeLeft < 10) unlockFeat(state, 'last-second');
  if (stars === 3) unlockFeat(state, 'three-stars');
  const nightDone = STALLS.every((s, i) => s.night !== stall.night || state.stars[i] > 0);
  if (nightDone) unlockFeat(state, `night-${stall.night}`);
  state.screen = state.levelIndex === STALLS.length - 1 ? 'victory' : 'clear';
  state.onEvent('clear');
}

function gameOver(state, reason) {
  state.clearInfo = { reason };
  state.screen = 'over';
  state.onEvent('over');
}

export function useTool(state, id) {
  if (state.screen !== 'play' || state.paused) return;
  if (id === 'lens') { state.lensOn = !state.lensOn; state.onEvent('tool'); return; }
  if (!state.tools[id]) { say(state, 'jaka', 'miss'); return; }
  state.tools[id]--;
  state.onEvent('tool');
  if (id === 'hint') {
    const left = remainingDiffs(state.scene);
    if (left.length) { state.hintId = left[0].id; state.hintUntil = state.elapsed + 3; state.hintsUsed++; }
  } else if (id === 'freeze') {
    state.blinkFreeze = 15; unlockFeat(state, 'freeze');
    state.banner = 'HOLD BREATH — the blink is frozen for 15s'; state.bannerKind = 'good';
  } else if (id === 'tea') {
    state.timeLeft += 15; unlockFeat(state, 'tea');
    state.banner = 'TEH MANIS +15s — sweet, warm, back to hunting'; state.bannerKind = 'good';
  } else if (id === 'ask') {
    const left = remainingDiffs(state.scene);
    if (left.length) {
      const kind = SWAP_KINDS.find((k) => k.id === left[0].kind);
      state.dialogue = { char: state.scene.stall.vendor, text: `One swap ${kind.label}. Look again, slowly.` };
      unlockFeat(state, 'ask');
    }
  }
}

function doBlink(state) {
  const stall = state.scene.stall;
  state.blinkFlash = 0.5; state.warned = false;
  state.blinkIn = stall.blinkEvery;
  state.stats.blinksSeen++;
  state.onEvent('blink');
  if (remainingDiffs(state.scene).length === 0) return;
  if (state.scene.diffs.length >= stall.diffs + 4) {
    state.banner = 'BLINK! Jaka\'s hands are full — no new swap this time';
    state.bannerKind = 'good';
    return;
  }
  const rng = makeRng(`${state.seed}-blink-${state.levelIndex}-${state.stats.blinksSeen}`);
  const diff = applySwap(state.scene, rng, true);
  if (diff) {
    diff.bornAt = state.elapsed;
    state.banner = `BLINK! Jaka swapped one more thing — ${remainingDiffs(state.scene).length} REMAINING`;
    state.bannerKind = 'danger';
    say(state, 'jaka', 'blink');
  }
}

export function tick(state, dt) {
  state.elapsed += dt;
  state.toasts = state.toasts.filter((t) => t.until > state.elapsed);
  state.missMarks = state.missMarks.filter((m) => m.until > state.elapsed);
  state.floaters = state.floaters.filter((f) => f.until > state.elapsed);
  state.shake = Math.max(0, state.shake - dt);
  state.blinkFlash = Math.max(0, state.blinkFlash - dt);
  for (const p of state.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt; }
  state.particles = state.particles.filter((p) => p.life > 0);
  if (state.screen !== 'play' || state.paused) return;
  state.levelElapsed += dt;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) { state.timeLeft = 0; gameOver(state, 'The lamps went out. The market closes at midnight.'); return; }
  if (state.blinkFreeze > 0) state.blinkFreeze -= dt;
  else {
    state.blinkIn -= dt;
    if (state.blinkIn <= 3 && !state.warned) {
      state.warned = true;
      state.banner = '⚠ BLINK IN 3… Jaka is reaching for a stall — freeze him or find fast!';
      state.bannerKind = 'danger';
      say(state, state.scene.stall.vendor, 'blink');
      state.onEvent('warn');
    }
    if (state.blinkIn <= 0) doBlink(state);
  }
  if (state.hintId && state.elapsed > state.hintUntil) state.hintId = null;
}

export const remainingCount = (state) => (state.scene ? remainingDiffs(state.scene).length : 0);
export const foundCount = (state) => (state.scene ? foundDiffs(state.scene).length : 0);
export const blinkMeter = (state) => clamp(1 - state.blinkIn / state.scene.stall.blinkEvery, 0, 1);
