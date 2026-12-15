// Twinlight Atelier — procedural WebAudio: chimes, thuds, fanfares, ambience.
// Everything is synthesised; the game ships no audio files.
'use strict';
const Snd = (() => {
  let ctx = null, master = null, muted = false, ambTimer = null;
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    } catch (e) { return false; }
    return true;
  }
  function tone(freq, dur, type = 'sine', vol = 0.22, when = 0, slide = 0) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol = 0.12, when = 0, freq = 900) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + when;
    const len = Math.max(1, (ctx.sampleRate * dur) | 0);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  return {
    unlock() { ensure(); },
    get muted() { return muted; },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; },
    click() { tone(660, 0.07, 'triangle', 0.10); },
    found(combo = 0) {
      const base = PENTA[Math.min(combo, PENTA.length - 1)];
      tone(base, 0.34, 'sine', 0.24);
      tone(base * 1.5, 0.4, 'sine', 0.16, 0.07);
      tone(base * 2, 0.5, 'triangle', 0.10, 0.14);
      noise(0.18, 0.05, 0, 5200);
    },
    wrong() { tone(196, 0.22, 'square', 0.07, 0, -70); tone(147, 0.28, 'triangle', 0.12, 0.02, -40); },
    hint() { tone(1174.66, 0.5, 'sine', 0.14); tone(1567.98, 0.6, 'sine', 0.10, 0.12); },
    tick() { tone(1046.5, 0.06, 'square', 0.045); },
    win() {
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) => {
        tone(f, 0.55, 'triangle', 0.20, i * 0.13);
        tone(f * 2, 0.4, 'sine', 0.07, i * 0.13);
      });
      noise(0.7, 0.05, 0.2, 6400);
    },
    lose() { [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, 0.5, 'triangle', 0.16, i * 0.2)); },
    startAmbience() {
      if (ambTimer || muted) return;
      const notes = [261.63, 329.63, 392, 493.88, 587.33];
      ambTimer = setInterval(() => {
        if (muted || !ctx) return;
        if (Math.random() < 0.72) tone(notes[(Math.random() * notes.length) | 0], 1.6, 'sine', 0.028);
      }, 2400);
    },
  };
})();
