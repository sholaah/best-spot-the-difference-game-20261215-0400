// Synthesized gamelan-ish audio: no files, pentatonic plucks that climb with
// your combo, a soft thud for a miss, and a whoosh when the lamps blink.
let ctx = null;
let muted = false;
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function pluck(freq, when, dur = 0.5, gain = 0.16, type = 'triangle') {
  const ac = ensure(); if (!ac || muted) return;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + when);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + when); osc.stop(ac.currentTime + when + dur + 0.05);
  const shimmer = ac.createOscillator(), sg = ac.createGain();
  shimmer.type = 'sine'; shimmer.frequency.value = freq * 2.76;
  sg.gain.setValueAtTime(gain * 0.35, ac.currentTime + when);
  sg.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur * 0.6);
  shimmer.connect(sg).connect(ac.destination);
  shimmer.start(ac.currentTime + when); shimmer.stop(ac.currentTime + when + dur);
}
export function playEvent(type, combo = 1) {
  if (muted) return;
  if (type === 'find') { const base = Math.min(combo, 8); pluck(SCALE[base], 0); pluck(SCALE[Math.min(base + 2, 9)], 0.07, 0.55); }
  else if (type === 'miss') pluck(98, 0, 0.35, 0.22, 'sine');
  else if (type === 'blink') { pluck(880, 0, 0.18, 0.1, 'sine'); pluck(440, 0.1, 0.3, 0.14, 'sine'); pluck(220, 0.2, 0.4, 0.12, 'sine'); }
  else if (type === 'warn') pluck(659, 0, 0.16, 0.08, 'sine');
  else if (type === 'tool') pluck(523, 0, 0.3, 0.12);
  else if (type === 'clear') [0, 2, 4, 5, 7, 9].forEach((n, i) => pluck(SCALE[n], i * 0.11, 0.7, 0.16));
  else if (type === 'over') [4, 3, 1, 0].forEach((n, i) => pluck(SCALE[n], i * 0.16, 0.6, 0.14));
  else if (type === 'feat') { pluck(784, 0, 0.4, 0.12); pluck(1046, 0.09, 0.5, 0.12); }
  else if (type === 'click') pluck(392, 0, 0.18, 0.08);
}
