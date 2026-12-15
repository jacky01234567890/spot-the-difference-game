// Twinlight Atelier — game engine: menu, twin panels, markers, timer,
// hints, combo scoring, particles, keyboard cursor and screenshot staging.
'use strict';
(() => {
  const W = 1280, H = 720;
  const PANEL = { y: 118, w: 600, h: 480, xs: [25, 655] };
  const canvas = document.getElementById('game');
  const c = canvas.getContext('2d');
  const statusEl = document.getElementById('status');
  const params = new URLSearchParams(location.search);
  const SHOT = params.get('shot');

  // ---------- persistent progress ----------
  let save = { unlocked: 1, stars: {}, best: 0 };
  try { Object.assign(save, JSON.parse(localStorage.getItem('twinlight-atelier') || '{}')); } catch (e) { /* file:// */ }
  function persist() { try { localStorage.setItem('twinlight-atelier', JSON.stringify(save)); } catch (e) { /* ignore */ } }

  // ---------- state ----------
  let mode = 'menu';            // menu | play | win | lose
  let paused = false;
  let levelIdx = 0;
  let found = new Set();
  let score = 0, levelScore = 0, mistakes = 0, hintsLeft = 3, hintsUsed = 0;
  let timeLeft = 0, timeTotal = 1, combo = 0, comboT = 0, elapsed = 0;
  let message = '', messageT = 0;
  let particles = [], floaters = [], wrongMarks = [], hintPulse = null, recentFind = null;
  let buttons = [];
  let mouse = { x: -99, y: -99 };
  let cursor = { panel: 0, x: 300, y: 240, active: false };
  let winT = 0, lastTickSec = -1, shake = 0;

  const level = () => LEVELS[levelIdx];
  const remaining = () => level().diffs.length - found.size;

  function say(msg) { message = msg; messageT = 4; statusEl.textContent = msg; }

  function startLevel(i, keepScore = false) {
    levelIdx = i;
    found = new Set();
    mistakes = 0; hintsLeft = 3; hintsUsed = 0;
    combo = 0; comboT = 0; elapsed = 0;
    timeTotal = level().time; timeLeft = timeTotal;
    levelScore = 0;
    if (!keepScore) score = 0;
    particles = []; floaters = []; wrongMarks = []; hintPulse = null; recentFind = null;
    paused = false; mode = 'play'; winT = 0; lastTickSec = -1;
    cursor = { panel: 0, x: 300, y: 240, active: false };
    say(`Find ${level().diffs.length} differences in “${level().title}”. Click either picture.`);
  }

  function starsFor() {
    let s = 1;
    if (mistakes <= 3 && hintsUsed <= 1) s++;
    if (mistakes === 0 && hintsUsed === 0 && timeLeft > timeTotal * 0.25) s++;
    return s;
  }

  function finishWin() {
    const bonus = Math.round(timeLeft) * 5;
    levelScore += bonus; score += bonus;
    mode = 'win'; winT = 0;
    const st = starsFor();
    save.stars[level().id] = Math.max(save.stars[level().id] || 0, st);
    save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length, levelIdx + 2));
    save.best = Math.max(save.best, score);
    persist();
    Snd.win();
    for (let i = 0; i < 130; i++) {
      particles.push({
        x: 140 + Math.random() * 1000, y: -20 - Math.random() * 220,
        vx: (Math.random() - 0.5) * 60, vy: 90 + Math.random() * 150,
        r: 3 + Math.random() * 5, t: 0, life: 3.4,
        col: ['#ffd94d', '#ff7fa5', '#5cd6c9', '#c9a8ff', '#ffb35c'][i % 5], confetti: true,
        rot: Math.random() * 7, vr: (Math.random() - 0.5) * 9,
      });
    }
    say(`Level complete! Time bonus +${bonus}.`);
  }

  function burst(x, y, col = '#ffd94d') {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 150;
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, r: 2 + Math.random() * 3.6, t: 0, life: 0.85, col });
    }
  }

  function pick(panel, sx, sy) {
    if (mode !== 'play' || paused) return;
    const diffs = level().diffs;
    let best = -1, bestD = 1e9;
    diffs.forEach((df, i) => {
      if (found.has(i)) return;
      const dist = Math.hypot(sx - df.x, sy - df.y);
      if (dist < Math.max(df.r, 34) && dist < bestD) { best = i; bestD = dist; }
    });
    const px = PANEL.xs[panel] + sx, py = PANEL.y + sy;
    if (best >= 0) {
      found.add(best);
      combo = comboT > 0 ? combo + 1 : 0;
      comboT = 6;
      const pts = 100 + combo * 25;
      levelScore += pts; score += pts;
      recentFind = { idx: best, t: 0 };
      if (hintPulse && hintPulse.idx === best) hintPulse = null;
      burst(px, py, '#7dffb0'); burst(PANEL.xs[1 - panel] + diffs[best].x, PANEL.y + diffs[best].y, '#ffd94d');
      floaters.push({ x: px, y: py - 26, text: `+${pts}${combo ? '  COMBO ×' + (combo + 1) : ''}`, t: 0, col: '#a8ffc4' });
      Snd.found(combo);
      say(`Found it — ${diffs[best].label}. ${remaining()} to go.`);
      if (remaining() === 0) setTimeout(finishWin, SHOT ? 0 : 650);
    } else {
      mistakes++; combo = 0; comboT = 0; shake = 7;
      const penalty = Math.min(25, score);
      score -= penalty; levelScore -= penalty;
      timeLeft = Math.max(0, timeLeft - 3);
      wrongMarks.push({ panel, x: sx, y: sy, t: 0 });
      floaters.push({ x: px, y: py - 22, text: '−25 · −3s', t: 0, col: '#ff9d9d' });
      Snd.wrong();
      say('Not there — that detail is the same in both pictures.');
    }
  }

  function useHint() {
    if (mode !== 'play' || paused) return;
    if (hintsLeft <= 0) { say('No hints left this level.'); Snd.wrong(); return; }
    const open = level().diffs.map((_, i) => i).filter(i => !found.has(i));
    if (!open.length) return;
    const idx = open[(Math.random() * open.length) | 0];
    hintsLeft--; hintsUsed++;
    score = Math.max(0, score - 50); levelScore -= 50;
    hintPulse = { idx, t: 0 };
    Snd.hint();
    say('A hint glimmers on both pictures… (−50)');
  }

  // ---------- drawing ----------
  function bg(t) {
    c.fillStyle = A.grad(c, 0, 0, 0, H, [[0, '#221a3e'], [0.55, '#2e2150'], [1, '#1a1430']]);
    c.fillRect(0, 0, W, H);
    const R = A.rng(5);
    for (let i = 0; i < 90; i++) {
      const x = R() * W, y = R() * H, tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i * 1.7));
      A.circ(c, x, y, R() * 1.7 + 0.5, `rgba(255,238,200,${0.14 * tw})`);
    }
    A.glow(c, 180, 90, 260, 'rgba(124,92,214,0.20)');
    A.glow(c, 1120, 640, 280, 'rgba(232,79,111,0.14)');
  }

  function button(x, y, w, h, label, action, opts = {}) {
    const hov = mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
    c.fillStyle = opts.primary ? (hov ? '#ffb35c' : '#f59a3c') : (hov ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.10)');
    A.rr(c, x, y, w, h, h / 2); c.fill();
    c.strokeStyle = opts.primary ? '#ffd9a0' : 'rgba(255,235,200,0.45)';
    c.lineWidth = 1.8; A.rr(c, x, y, w, h, h / 2); c.stroke();
    A.text(c, label, x + w / 2, y + h / 2 + 1, opts.size || 17, opts.primary ? '#3a2410' : '#fdf3dd', 'center', 800, 'Verdana, sans-serif');
    buttons.push({ x, y, w, h, action });
  }

  function drawPanel(panel, t) {
    const x = PANEL.xs[panel], y = PANEL.y;
    // frame shadow + gold trim
    c.fillStyle = 'rgba(0,0,0,0.45)'; A.rr(c, x - 5, y - 3, PANEL.w + 10, PANEL.h + 14, 18); c.fill();
    c.save();
    A.rr(c, x, y, PANEL.w, PANEL.h, 14); c.clip();
    const altered = panel === 1 ? new Set(level().diffs.map((_, i) => i)) : new Set();
    c.translate(x, y);
    level().draw(c, altered);
    c.restore();
    c.strokeStyle = '#e8b64c'; c.lineWidth = 3.4; A.rr(c, x, y, PANEL.w, PANEL.h, 14); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.35)'; c.lineWidth = 1.4; A.rr(c, x + 5, y + 5, PANEL.w - 10, PANEL.h - 10, 11); c.stroke();
    // tag
    const tag = panel === 0 ? 'ORIGINAL' : 'THE TWIN';
    c.fillStyle = 'rgba(26,18,46,0.78)'; A.rr(c, x + 14, y + 12, 118, 28, 14); c.fill();
    c.strokeStyle = 'rgba(232,182,76,0.7)'; c.lineWidth = 1.4; A.rr(c, x + 14, y + 12, 118, 28, 14); c.stroke();
    A.text(c, tag, x + 73, y + 27, 13, '#ffe9b8', 'center', 800, 'Verdana, sans-serif');
    // found markers on both panels
    for (const i of found) {
      const df = level().diffs[i];
      const mx = x + df.x, my = y + df.y, r = Math.max(24, df.r * 0.82);
      const pulse = recentFind && recentFind.idx === i ? 1 + Math.sin(Math.min(1, recentFind.t) * Math.PI) * 0.35 : 1;
      A.glow(c, mx, my, r * 1.9, 'rgba(90,255,160,0.28)');
      c.strokeStyle = '#37e08b'; c.lineWidth = 4.4;
      c.beginPath(); c.arc(mx, my, r * pulse, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(mx, my, r * pulse + 4.5, 0, 7); c.stroke();
      A.sparkle(c, mx + r * 0.72, my - r * 0.72, 9, '#ffe873');
    }
    // hint pulse
    if (hintPulse) {
      const df = level().diffs[hintPulse.idx];
      const mx = x + df.x, my = y + df.y;
      const ph = (hintPulse.t % 1.1) / 1.1;
      c.strokeStyle = `rgba(255,217,77,${1 - ph})`; c.lineWidth = 4;
      c.beginPath(); c.arc(mx, my, 16 + ph * 46, 0, 7); c.stroke();
      A.sparkle(c, mx, my, 13 + Math.sin(hintPulse.t * 9) * 3.4, '#ffe873');
    }
    // reveal on lose
    if (mode === 'lose') {
      level().diffs.forEach((df, i) => {
        if (found.has(i)) return;
        const mx = x + df.x, my = y + df.y, r = Math.max(24, df.r * 0.82);
        c.strokeStyle = `rgba(255,120,140,${0.65 + 0.35 * Math.sin(t * 5)})`; c.lineWidth = 4;
        c.setLineDash([9, 7]); c.beginPath(); c.arc(mx, my, r, 0, 7); c.stroke(); c.setLineDash([]);
      });
    }
    // wrong marks
    for (const m of wrongMarks) {
      if (m.panel !== panel) continue;
      const mx = x + m.x, my = y + m.y, a = Math.max(0, 1 - m.t / 0.9);
      c.strokeStyle = `rgba(255,92,92,${a})`; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(mx - 13, my - 13); c.lineTo(mx + 13, my + 13);
      c.moveTo(mx + 13, my - 13); c.lineTo(mx - 13, my + 13);
      c.stroke();
    }
    // keyboard cursor
    if (cursor.active && cursor.panel === panel && mode === 'play') {
      const mx = x + cursor.x, my = y + cursor.y;
      c.strokeStyle = '#ffe873'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(mx, my, 17, 0, 7); c.stroke();
      A.line(c, mx - 26, my, mx - 10, my, '#ffe873', 2.6);
      A.line(c, mx + 10, my, mx + 26, my, '#ffe873', 2.6);
      A.line(c, mx, my - 26, mx, my - 10, '#ffe873', 2.6);
      A.line(c, mx, my + 10, mx, my + 26, '#ffe873', 2.6);
    }
  }

  function drawHUD(t) {
    // title block
    A.text(c, 'TWINLIGHT ATELIER', 28, 34, 21, '#ffe9b8', 'left', 800, 'Georgia, serif');
    A.text(c, `${levelIdx + 1} · ${level().title} — ${level().sub}`, 28, 62, 16.5, 'rgba(253,243,221,0.82)', 'left', 600, 'Verdana, sans-serif');
    // counter pill (the heart of the brief: found + remaining)
    const cw = 330, cx = W / 2 - cw / 2;
    c.fillStyle = 'rgba(255,255,255,0.10)'; A.rr(c, cx, 16, cw, 52, 26); c.fill();
    c.strokeStyle = 'rgba(232,182,76,0.75)'; c.lineWidth = 2; A.rr(c, cx, 16, cw, 52, 26); c.stroke();
    A.text(c, `FOUND ${found.size} / ${level().diffs.length}`, cx + cw / 2, 34, 20, '#a8ffc4', 'center', 800, 'Verdana, sans-serif');
    A.text(c, remaining() === 1 ? '1 difference remains' : `${remaining()} differences remain`, cx + cw / 2, 56, 14.5, '#fdf3dd', 'center', 700, 'Verdana, sans-serif');
    // progress dots
    const n = level().diffs.length, dw = n * 26;
    for (let i = 0; i < n; i++) {
      const x = W / 2 - dw / 2 + 13 + i * 26;
      if (i < found.size) { A.circ(c, x, 88, 8.5, '#37e08b'); A.text(c, '✓', x, 89, 11, '#123524', 'center', 800, 'Verdana, sans-serif'); }
      else { c.strokeStyle = 'rgba(255,240,210,0.55)'; c.lineWidth = 2; c.beginPath(); c.arc(x, 88, 8.5, 0, 7); c.stroke(); }
    }
    // timer + score right
    const secs = Math.max(0, Math.ceil(timeLeft));
    const mm = String(Math.floor(secs / 60)), ss = String(secs % 60).padStart(2, '0');
    const danger = timeLeft < 20 && mode === 'play';
    A.text(c, `⏱ ${mm}:${ss}`, 1252, 34, 24, danger && Math.sin(t * 8) > 0 ? '#ff8a8a' : '#fdf3dd', 'right', 800, 'Verdana, sans-serif');
    c.fillStyle = 'rgba(255,255,255,0.14)'; A.rr(c, 1052, 50, 200, 9, 4.5); c.fill();
    c.fillStyle = danger ? '#ff6b6b' : '#37e08b';
    A.rr(c, 1052, 50, 200 * Math.max(0, timeLeft / timeTotal), 9, 4.5); c.fill();
    A.text(c, `SCORE ${score}`, 1252, 80, 17, '#ffe9b8', 'right', 800, 'Verdana, sans-serif');
    A.text(c, `✗ ${mistakes}   💡 ${hintsLeft}`, 28, 90, 16, 'rgba(253,243,221,0.85)', 'left', 700, 'Verdana, sans-serif');
    if (combo > 0 && comboT > 0) {
      A.text(c, `COMBO ×${combo + 1}`, 1052, 88, 16, '#ffd94d', 'left', 800, 'Verdana, sans-serif');
    }
    // bottom bar: message + buttons
    c.fillStyle = 'rgba(255,255,255,0.07)'; A.rr(c, 25, 614, 790, 46, 23); c.fill();
    A.text(c, message, 48, 638, 16.5, '#fdf3dd', 'left', 600, 'Verdana, sans-serif');
    button(830, 614, 118, 46, `💡 Hint (${hintsLeft})`, useHint, { size: 15.5 });
    button(958, 614, 92, 46, paused ? '▶ Play' : '❚❚ Pause', () => { paused = !paused; Snd.click(); }, { size: 15.5 });
    button(1060, 614, 92, 46, '↻ Restart', () => { startLevel(levelIdx, true); score -= levelScore; levelScore = 0; Snd.click(); }, { size: 15.5 });
    button(1162, 614, 92, 46, '☰ Levels', () => { mode = 'menu'; Snd.click(); }, { size: 15.5 });
    A.text(c, 'Click either picture · H hint · P pause · R restart · F fullscreen · M mute · Arrows + Enter for keyboard play', 640, 690, 14, 'rgba(253,243,221,0.55)', 'center', 600, 'Verdana, sans-serif');
  }

  function overlayCard(w, h) {
    c.fillStyle = 'rgba(16,11,34,0.62)'; c.fillRect(0, 0, W, H);
    const x = W / 2 - w / 2, y = H / 2 - h / 2;
    c.fillStyle = 'rgba(0,0,0,0.5)'; A.rr(c, x - 4, y + 6, w + 8, h + 8, 26); c.fill();
    c.fillStyle = A.grad(c, 0, y, 0, y + h, [[0, '#3a2c63'], [1, '#2a1f4d']]);
    A.rr(c, x, y, w, h, 24); c.fill();
    c.strokeStyle = '#e8b64c'; c.lineWidth = 3; A.rr(c, x, y, w, h, 24); c.stroke();
    return { x, y };
  }

  function drawWin(t) {
    const { x, y } = overlayCard(560, 420);
    A.text(c, '✦ PICTURE COMPLETE ✦', W / 2, y + 52, 30, '#ffe9b8', 'center', 800, 'Georgia, serif');
    A.text(c, `Every difference in “${level().title}” found`, W / 2, y + 88, 17, 'rgba(253,243,221,0.85)', 'center', 600, 'Verdana, sans-serif');
    const st = starsFor();
    for (let i = 0; i < 3; i++) {
      const sx = W / 2 + (i - 1) * 92, sy = y + 152;
      const pop = Math.max(0, Math.min(1, (winT - 0.25 - i * 0.28) * 3.2));
      const r = 34 * (0.4 + 0.6 * pop) * (i === 1 ? 1.18 : 1);
      if (i < st && pop > 0) A.glow(c, sx, sy, 58, 'rgba(255,217,77,0.5)');
      A.star(c, sx, sy, r, i < st && pop > 0 ? '#ffd94d' : 'rgba(255,255,255,0.18)');
    }
    const rows = [
      ['Differences found', `${found.size} / ${level().diffs.length}`],
      ['Mistakes', String(mistakes)],
      ['Hints used', String(hintsUsed)],
      ['Time to spare', `${Math.max(0, Math.ceil(timeLeft))}s`],
      ['Level score', String(levelScore)],
      ['Total score', String(score)],
    ];
    rows.forEach(([k, v], i) => {
      const ry = y + 208 + i * 27;
      A.text(c, k, x + 92, ry, 16.5, 'rgba(253,243,221,0.75)', 'left', 600, 'Verdana, sans-serif');
      A.text(c, v, x + 468, ry, 16.5, '#fdf3dd', 'right', 800, 'Verdana, sans-serif');
    });
    const last = levelIdx >= LEVELS.length - 1;
    button(W / 2 - 258, y + 356, 160, 48, '↻ Replay', () => { score -= levelScore; startLevel(levelIdx, true); }, { size: 16 });
    button(W / 2 - 82, y + 356, 164, 48, '☰ Levels', () => { mode = 'menu'; }, { size: 16 });
    button(W / 2 + 98, y + 356, 160, 48, last ? '★ Finish' : 'Next ▶', () => {
      if (last) mode = 'menu'; else startLevel(levelIdx + 1, true);
    }, { primary: true, size: 16 });
    void t;
  }

  function drawLose() {
    const { x, y } = overlayCard(540, 330);
    A.text(c, '⏱ TIME’S UP', W / 2, y + 56, 32, '#ffb3b3', 'center', 800, 'Georgia, serif');
    A.text(c, `${remaining()} ${remaining() === 1 ? 'difference was' : 'differences were'} still hiding —`, W / 2, y + 100, 17.5, '#fdf3dd', 'center', 600, 'Verdana, sans-serif');
    A.text(c, 'they are ringed in pink on both pictures.', W / 2, y + 128, 17.5, '#fdf3dd', 'center', 600, 'Verdana, sans-serif');
    A.text(c, `Found ${found.size} / ${level().diffs.length} · Mistakes ${mistakes} · Score ${score}`, W / 2, y + 172, 17, '#ffe9b8', 'center', 700, 'Verdana, sans-serif');
    button(W / 2 - 176, y + 226, 164, 50, '☰ Levels', () => { mode = 'menu'; }, { size: 16 });
    button(W / 2 + 12, y + 226, 164, 50, '↻ Try again', () => { score -= levelScore; startLevel(levelIdx, true); }, { primary: true, size: 16 });
    void x;
  }

  function drawMenu(t) {
    A.text(c, '✦ TWINLIGHT ATELIER ✦', W / 2, 66, 46, '#ffe9b8', 'center', 800, 'Georgia, serif');
    A.text(c, 'Six pairs of pictures. One of each pair is lying. Find every difference before the light runs out.', W / 2, 104, 17.5, 'rgba(253,243,221,0.88)', 'center', 600, 'Verdana, sans-serif');
    const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
    A.text(c, `★ ${totalStars} / ${LEVELS.length * 3} stars${save.best ? `   ·   best score ${save.best}` : ''}`, W / 2, 132, 15.5, '#ffd94d', 'center', 700, 'Verdana, sans-serif');
    const cw = 396, ch = 238, gap = 22, x0 = (W - cw * 3 - gap * 2) / 2, y0 = 156;
    LEVELS.forEach((lv, i) => {
      const x = x0 + (i % 3) * (cw + gap), y = y0 + Math.floor(i / 3) * (ch + 18);
      const locked = i >= save.unlocked && !SHOT;
      const hov = mouse.x >= x && mouse.x <= x + cw && mouse.y >= y && mouse.y <= y + ch;
      c.fillStyle = 'rgba(0,0,0,0.45)'; A.rr(c, x - 3, y + 5, cw + 6, ch + 6, 18); c.fill();
      c.save();
      A.rr(c, x, y, cw, ch - 62, 16); c.clip();
      c.translate(x, y); c.scale(cw / 600, (ch - 62) / 480);
      lv.draw(c, new Set());
      c.restore();
      if (locked) { c.fillStyle = 'rgba(20,14,40,0.66)'; A.rr(c, x, y, cw, ch - 62, 16); c.fill(); }
      c.fillStyle = hov && !locked ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.08)';
      A.rr(c, x, y + ch - 62, cw, 62, 16); c.fill();
      c.strokeStyle = hov && !locked ? '#ffd94d' : 'rgba(232,182,76,0.55)';
      c.lineWidth = hov && !locked ? 3.2 : 2;
      A.rr(c, x, y, cw, ch, 16); c.stroke();
      A.text(c, `${i + 1}. ${lv.title}`, x + 18, y + ch - 40, 19, '#fdf3dd', 'left', 800, 'Georgia, serif');
      A.text(c, locked ? 'Finish the picture before this one' : `${lv.diffs.length} differences · ${Math.floor(lv.time / 60)}:${String(lv.time % 60).padStart(2, '0')}`, x + 18, y + ch - 16, 14.5, 'rgba(253,243,221,0.72)', 'left', 600, 'Verdana, sans-serif');
      const st = save.stars[lv.id] || 0;
      for (let s = 0; s < 3; s++) A.star(c, x + cw - 86 + s * 30, y + ch - 32, 12, s < st ? '#ffd94d' : 'rgba(255,255,255,0.22)');
      if (locked) A.text(c, '🔒', x + cw / 2, y + (ch - 62) / 2, 40, '#fff', 'center', 400, 'Verdana, sans-serif');
      if (!locked) buttons.push({ x, y, w: cw, h: ch, action: () => { Snd.unlock(); Snd.startAmbience(); startLevel(i); } });
    });
    A.text(c, 'How to play: click a difference on either picture · wrong clicks cost 25 points and 3 seconds · H for a hint · M to mute', W / 2, 696, 14.5, 'rgba(253,243,221,0.6)', 'center', 600, 'Verdana, sans-serif');
    void t;
  }

  // ---------- main loop ----------
  let lastTs = 0, clock = 0;
  function frame(ts) {
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts; clock += dt;
    buttons = [];
    // update
    if (mode === 'play' && !paused && !SHOT) {
      timeLeft -= dt; elapsed += dt;
      const sec = Math.ceil(timeLeft);
      if (sec !== lastTickSec) { lastTickSec = sec; if (sec <= 5 && sec > 0) Snd.tick(); }
      if (timeLeft <= 0) {
        timeLeft = 0;
        if (remaining() > 0) { mode = 'lose'; Snd.lose(); say('Time’s up — the remaining differences are ringed in pink.'); }
      }
    }
    if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
    if (messageT > 0) messageT -= dt;
    if (recentFind) { recentFind.t += dt; if (recentFind.t > 1.2) recentFind = null; }
    if (hintPulse) { hintPulse.t += dt; if (hintPulse.t > 3.4) hintPulse = null; }
    if (mode === 'win') winT += dt;
    shake = Math.max(0, shake - dt * 26);
    particles = particles.filter(p => (p.t += dt) < p.life);
    for (const p of particles) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += (p.confetti ? 130 : 260) * dt;
      if (p.confetti) { p.rot += p.vr * dt; p.x += Math.sin(clock * 3 + p.rot) * 26 * dt; }
    }
    floaters = floaters.filter(f => (f.t += dt) < 1.35);
    wrongMarks = wrongMarks.filter(m => (m.t += dt) < 0.95);
    // draw
    bg(clock);
    c.save();
    if (shake > 0) c.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    if (mode === 'menu') {
      drawMenu(clock);
    } else {
      drawHUD(clock);
      drawPanel(0, clock);
      drawPanel(1, clock);
      // centre divider sparkle
      A.sparkle(c, 640, 358, 13 + Math.sin(clock * 2.4) * 3, 'rgba(255,233,184,0.85)');
      if (paused && mode === 'play') {
        const { y } = overlayCard(420, 250);
        A.text(c, '❚❚ PAUSED', W / 2, y + 58, 30, '#ffe9b8', 'center', 800, 'Georgia, serif');
        A.text(c, 'The pictures are holding their breath.', W / 2, y + 96, 16, 'rgba(253,243,221,0.85)', 'center', 600, 'Verdana, sans-serif');
        button(W / 2 - 90, y + 140, 180, 50, '▶ Keep looking', () => { paused = false; }, { primary: true, size: 16 });
      }
      if (mode === 'win') drawWin(clock);
      if (mode === 'lose') drawLose();
    }
    c.restore();
    for (const p of particles) {
      const a = Math.max(0, 1 - p.t / p.life);
      c.globalAlpha = a;
      if (p.confetti) {
        c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
        c.fillStyle = p.col; c.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        c.restore();
      } else A.circ(c, p.x, p.y, p.r, p.col);
      c.globalAlpha = 1;
    }
    for (const f of floaters) {
      c.globalAlpha = Math.max(0, 1 - f.t / 1.35);
      A.text(c, f.text, f.x, f.y - f.t * 44, 19, f.col, 'center', 800, 'Verdana, sans-serif');
      c.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }

  // ---------- input ----------
  function toLogical(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  }
  canvas.addEventListener('pointermove', e => { mouse = toLogical(e); });
  canvas.addEventListener('pointerdown', e => {
    Snd.unlock(); Snd.startAmbience();
    const p = toLogical(e); mouse = p;
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { b.action(); return; }
    }
    if (mode !== 'play' || paused) return;
    for (let panel = 0; panel < 2; panel++) {
      const x = PANEL.xs[panel];
      if (p.x >= x && p.x <= x + PANEL.w && p.y >= PANEL.y && p.y <= PANEL.y + PANEL.h) {
        cursor.active = false;
        pick(panel, p.x - x, p.y - PANEL.y);
        return;
      }
    }
  });
  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'm') { say(Snd.toggle() ? 'Sound off.' : 'Sound on.'); return; }
    if (k === 'f') {
      // Fullscreen helps when hunting the smallest details.
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
      return;
    }
    if (mode === 'menu') {
      const n = parseInt(k, 10);
      if (n >= 1 && n <= LEVELS.length && n <= save.unlocked) { Snd.unlock(); startLevel(n - 1); }
      return;
    }
    if (k === 'h') useHint();
    else if (k === 'p' || k === 'escape') { if (mode === 'play') paused = !paused; }
    else if (k === 'r' && mode !== 'menu') { score -= levelScore; startLevel(levelIdx, true); }
    else if (k === 'tab') { e.preventDefault(); cursor.panel = 1 - cursor.panel; cursor.active = true; }
    else if (k.startsWith('arrow')) {
      e.preventDefault(); cursor.active = true;
      const step = e.shiftKey ? 3 : 15;
      if (k === 'arrowleft') cursor.x -= step;
      if (k === 'arrowright') cursor.x += step;
      if (k === 'arrowup') cursor.y -= step;
      if (k === 'arrowdown') cursor.y += step;
      cursor.x = Math.max(8, Math.min(PANEL.w - 8, cursor.x));
      cursor.y = Math.max(8, Math.min(PANEL.h - 8, cursor.y));
    } else if ((k === 'enter' || k === ' ') && mode === 'play') {
      e.preventDefault(); Snd.unlock();
      pick(cursor.panel, cursor.x, cursor.y);
    }
  });

  // ---------- screenshot staging (deterministic, ?shot=…) ----------
  function stage() {
    if (!SHOT) return;
    save.unlocked = LEVELS.length;
    save.stars = { harbor: 3, bakery: 2, meadow: 3, market: 2, greenhouse: 1 };
    save.best = 4850;
    const preset = (idx, foundIdx, sc, tl, msg) => {
      startLevel(idx);
      found = new Set(foundIdx);
      score = sc; levelScore = sc;
      timeLeft = tl; mistakes = 1; hintsLeft = 2; hintsUsed = 1;
      message = msg; messageT = 99;
      recentFind = { idx: foundIdx[foundIdx.length - 1], t: 0.45 };
    };
    if (SHOT === 'cover') preset(0, [0, 3, 5], 1250, 96, 'Found it — A dock lantern went missing. 4 to go.');
    else if (SHOT === 'bakery') preset(1, [0, 4, 6], 1150, 88, 'Found it — The bakery cat lost its bow. 5 to go.');
    else if (SHOT === 'market') preset(3, [1, 4, 6], 1725, 121, 'Found it — The market cat changed colour. 6 to go.');
    else if (SHOT === 'snow') preset(5, [1, 4, 5, 8], 2100, 134, 'Found it — The lamp post went out. 6 to go.');
    else if (SHOT === 'menu') { mode = 'menu'; }
    else if (SHOT === 'win') {
      preset(2, LEVELS[2].diffs.map((_, i) => i), 2650, 74, 'Level complete!');
      mistakes = 0; hintsUsed = 0; hintsLeft = 3;
      mode = 'win'; winT = 1.6;
    }
  }
  stage();
  requestAnimationFrame(frame);
})();
