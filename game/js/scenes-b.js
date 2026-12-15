// Twinlight Atelier — scenes 4–6 (night market, greenhouse, snow village).
'use strict';

/* ---------------- 4 · Lantern Night Market ---------------- */
LEVELS.push({
  id: 'market', title: 'Lantern Night Market', sub: 'Steam & paper moons',
  time: 180, accent: '#ff9d5c',
  diffs: [
    { x: 118, y: 62, r: 38, label: 'A star appeared beside the moon' },
    { x: 300, y: 96, r: 34, label: 'The great lantern changed colour' },
    { x: 118, y: 238, r: 34, label: 'The noodle sign changed its mark' },
    { x: 482, y: 280, r: 34, label: 'The sweet stall awning changed' },
    { x: 212, y: 274, r: 30, label: 'A steamer basket vanished' },
    { x: 392, y: 300, r: 32, label: 'The balloon bunch lost one' },
    { x: 96, y: 428, r: 32, label: 'The market cat changed colour' },
    { x: 512, y: 420, r: 34, label: 'The drum changed its pattern' },
    { x: 300, y: 438, r: 30, label: 'A paper umbrella appeared' },
  ],
  draw(c, d) {
    const R = A.rng(53);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#191436'], [0.55, '#33204f'], [0.82, '#5c2a52'], [1, '#2c1e42']]);
    c.fillRect(0, 0, 600, 480);
    for (let i = 0; i < 90; i++) A.circ(c, R() * 600, R() * 210, R() * 1.7 + 0.5, `rgba(255,240,210,${0.3 + R() * 0.65})`);
    // moon + star (diff 0)
    A.glow(c, 84, 70, 78, 'rgba(255,230,170,0.4)');
    A.circ(c, 84, 70, 30, '#ffeec2');
    A.circ(c, 98, 60, 25, '#201a44');
    if (d.has(0)) { A.star(c, 140, 52, 13, '#ffe873'); A.sparkle(c, 140, 52, 22, 'rgba(255,232,140,0.5)'); }
    // pagoda silhouette
    c.fillStyle = '#241a42';
    let pw = 96;
    for (let i = 0; i < 4; i++) {
      const y = 300 - i * 52;
      A.poly(c, [[500 - pw / 2 - 16, y], [500 + pw / 2 + 16, y], [500 + pw / 2 - 8, y - 20], [500 - pw / 2 + 8, y - 20]], '#1c1436');
      c.fillRect(500 - pw / 2 + 12, y - 46, pw - 24, 28);
      for (let wx = -1; wx <= 1; wx++) { c.fillStyle = '#ffd98a'; c.fillRect(500 + wx * 22 - 4, y - 40, 8, 11); c.fillStyle = '#241a42'; }
      pw -= 18;
    }
    A.line(c, 500, 92, 500, 66, '#1c1436', 4); A.circ(c, 500, 62, 5, '#ffd98a');
    // rooftops left
    A.poly(c, [[0, 300], [0, 238], [70, 208], [150, 238], [150, 300]], '#2c1e4e');
    A.poly(c, [[-8, 242], [158, 242], [75, 202]], '#1c1436');
    for (const [wx, wy] of [[30, 258], [66, 258], [104, 258], [48, 282], [90, 282]]) {
      c.fillStyle = '#ffcf8a'; c.fillRect(wx, wy, 13, 16);
    }
    // strings of lanterns
    const string = (x1, y1, x2, y2, sag, n) => {
      c.strokeStyle = 'rgba(20,14,36,0.9)'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(x1, y1);
      c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2); c.stroke();
      const cols = ['#ff5c5c', '#ffb35c', '#ffd94d', '#ff7fa5', '#5cd6c9'];
      for (let i = 1; i < n; i++) {
        const t = i / n;
        const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
        const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
        A.lantern(c, x, y + 24, 0.82, cols[i % 5], 'rgba(255,180,90,0.35)');
      }
    };
    string(8, 118, 300, 84, 26, 6);
    string(300, 84, 592, 126, 26, 6);
    string(30, 196, 330, 176, 20, 6);
    // great centre lantern (diff 1: colour)
    A.line(c, 300, 84, 300, 66, '#1c1436', 3);
    A.lantern(c, 300, 112, 1.9, d.has(1) ? '#5cd6c9' : '#ff5c5c', 'rgba(255,170,90,0.55)');
    A.text(c, '祭', 300, 112, 26, 'rgba(90,20,20,0.75)', 'center', 800, 'serif');
    // street
    c.fillStyle = A.grad(c, 0, 392, 0, 480, [[0, '#4a2c52'], [1, '#2c1e42']]);
    c.fillRect(0, 392, 600, 88);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(255,190,120,${0.05 + R() * 0.12})`;
      A.ell(c, R() * 600, 400 + R() * 72, 16 + R() * 30, 4.5, `rgba(255,190,120,${0.05 + R() * 0.12})`);
    }
    // ---- noodle stall (left) ----
    c.fillStyle = '#6b3a2e'; A.rr(c, 36, 300, 188, 96, 5); c.fill();
    c.fillStyle = '#8a4f38'; A.rr(c, 28, 288, 204, 18, 6); c.fill();
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#fdf0d8' : '#d94f4f';
      A.poly(c, [[24 + i * 36, 252], [60 + i * 36, 252], [66 + i * 36, 282], [18 + i * 36, 282]], c.fillStyle);
      A.circ(c, 42 + i * 36, 282, 18, c.fillStyle);
    }
    A.line(c, 44, 252, 44, 396, '#4a2c22', 7); A.line(c, 216, 252, 216, 396, '#4a2c22', 7);
    // sign (diff 2: mark)
    c.fillStyle = '#fdf0d8'; A.rr(c, 84, 212, 68, 44, 7); c.fill();
    c.strokeStyle = '#c94f4f'; c.lineWidth = 4; A.rr(c, 84, 212, 68, 44, 7); c.stroke();
    if (d.has(2)) A.text(c, '茶', 118, 235, 30, '#2e7d5b', 'center', 800, 'serif');
    else A.text(c, '麺', 118, 235, 30, '#c92b2b', 'center', 800, 'serif');
    // steamer baskets (diff 4: one missing) + steam
    const steamer = (x, y) => {
      c.fillStyle = '#d9b078'; A.rr(c, x - 30, y - 14, 60, 16, 6); c.fill();
      c.strokeStyle = '#b08a52'; c.lineWidth = 2.4; A.rr(c, x - 30, y - 14, 60, 16, 6); c.stroke();
      A.line(c, x - 30, y - 6, x + 30, y - 6, '#b08a52', 2);
    };
    steamer(104, 300); steamer(104, 284); steamer(104, 268);
    steamer(212, 300); steamer(212, 284);
    if (!d.has(4)) steamer(212, 268);
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3.4; c.lineCap = 'round';
    for (const sx of [92, 116, 200, 224]) {
      c.beginPath(); c.moveTo(sx, 252);
      c.bezierCurveTo(sx - 8, 236, sx + 8, 226, sx, 208); c.stroke();
    }
    // bowls + cook
    for (const bx of [150, 182]) {
      A.poly(c, [[bx - 15, 288], [bx + 15, 288], [bx + 9, 300], [bx - 9, 300]], '#fdf6e8');
      A.ell(c, bx, 288, 15, 4.6, '#e8a84c');
    }
    A.person(c, 160, 396, 0.92, '#2e7d8b', '#f2c49b', '#fdf6e8');
    // ---- sweet stall (right, diff 3: awning) ----
    c.fillStyle = '#5d3468'; A.rr(c, 404, 304, 168, 92, 5); c.fill();
    c.fillStyle = '#7a4684'; A.rr(c, 396, 292, 184, 18, 6); c.fill();
    const awn2 = d.has(3) ? ['#2e9db4', '#fdf0d8'] : ['#7c5cd6', '#fdf0d8'];
    for (let i = 0; i < 6; i++) {
      c.fillStyle = awn2[i % 2];
      A.poly(c, [[392 + i * 32, 258], [424 + i * 32, 258], [430 + i * 32, 286], [386 + i * 32, 286]], awn2[i % 2]);
      A.circ(c, 408 + i * 32, 286, 16, awn2[i % 2]);
    }
    A.line(c, 412, 258, 412, 396, '#3e2448', 7); A.line(c, 564, 258, 564, 396, '#3e2448', 7);
    c.fillStyle = '#fdf0d8'; A.rr(c, 448, 216, 68, 40, 7); c.fill();
    c.strokeStyle = '#7c5cd6'; c.lineWidth = 4; A.rr(c, 448, 216, 68, 40, 7); c.stroke();
    A.text(c, '飴', 482, 237, 28, '#7c3aed', 'center', 800, 'serif');
    // candy jars + skewers
    for (let i = 0; i < 3; i++) {
      const x = 432 + i * 40;
      c.fillStyle = ['#ff7fa5', '#ffd94d', '#5cd6c9'][i]; A.rr(c, x - 14, 258, 28, 34, 6); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.4)'; A.rr(c, x - 9, 262, 7, 26, 3); c.fill();
      c.fillStyle = '#8a5a2e'; A.rr(c, x - 15, 250, 30, 9, 3); c.fill();
    }
    for (let i = 0; i < 4; i++) {
      const x = 540 + (i % 2) * 18, y = 268 + Math.floor(i / 2) * 6;
      A.line(c, x, y + 26, x, y - 16, '#d9b078', 2.6);
      A.circ(c, x, y - 8, 7.5, '#e84f4f'); A.circ(c, x, y + 6, 7.5, '#ff9d5c');
    }
    // balloon seller centre (diff 5: one balloon gone)
    A.person(c, 372, 440, 1.02, '#c94f6d', '#f2c49b', '#ffd94d');
    const balloons = [[352, 306, '#ff5c5c'], [392, 292, '#ffd94d'], [424, 318, '#5cd6c9'], [372, 330, '#ff7fa5'], [406, 352, '#7c5cd6']];
    balloons.forEach(([bx, by, col], i) => {
      if (d.has(5) && i === 1) return;
      A.line(c, 388, 402, bx, by + 24, 'rgba(255,255,255,0.5)', 1.4);
      A.ell(c, bx, by, 21, 26, col);
      A.ell(c, bx - 7, by - 9, 6, 10, 'rgba(255,255,255,0.5)', -0.4);
      A.poly(c, [[bx - 4, by + 25], [bx + 4, by + 25], [bx, by + 32]], col);
    });
    // crowd
    A.person(c, 262, 446, 0.98, '#2e6b8b', '#e8b48c');
    A.person(c, 448, 452, 0.9, '#3e8a52', '#f2c49b', '#e84f6f');
    A.person(c, 180, 456, 0.78, '#e8873a', '#f2c49b');
    // paper umbrella (diff 8: appears)
    if (d.has(8)) {
      A.line(c, 300, 470, 300, 402, '#6b4a35', 4);
      for (let i = 0; i < 6; i++) {
        const a1 = Math.PI + i * Math.PI / 6, a2 = Math.PI + (i + 1) * Math.PI / 6;
        c.fillStyle = i % 2 ? '#fdf0d8' : '#e84f6f'; c.beginPath();
        c.moveTo(300, 430); c.arc(300, 430, 58, a1, a2); c.closePath(); c.fill();
      }
      A.circ(c, 300, 368, 5, '#e8b64c');
    }
    // cat (diff 6: colour)
    A.cat(c, 88, 452, 1.15, d.has(6) ? '#e8913a' : '#f3ead8');
    // festival drum (diff 7: pattern)
    A.ell(c, 512, 448, 44, 13, '#8a4a34');
    c.fillStyle = '#c94f4f'; A.rr(c, 468, 404, 88, 46, 8); c.fill();
    A.ell(c, 512, 404, 44, 13, '#fdf0d8');
    c.strokeStyle = '#8a2e2e'; c.lineWidth = 3;
    A.rr(c, 468, 404, 88, 46, 8); c.stroke();
    if (d.has(7)) {
      A.star(c, 512, 428, 15, '#ffd94d');
    } else {
      c.strokeStyle = '#ffd94d'; c.lineWidth = 4;
      c.beginPath(); c.arc(512, 428, 13, 0, 7); c.stroke();
      A.circ(c, 512, 428, 4.5, '#ffd94d');
    }
    A.line(c, 478, 452, 468, 472, '#6b4a35', 6); A.line(c, 546, 452, 556, 472, '#6b4a35', 6);
    A.line(c, 492, 396, 470, 366, '#d9b078', 5); A.circ(c, 468, 364, 6, '#fdf0d8');
    A.line(c, 532, 396, 554, 366, '#d9b078', 5); A.circ(c, 556, 364, 6, '#fdf0d8');
  },
});

/* ---------------- 5 · The Glass Greenhouse ---------------- */
LEVELS.push({
  id: 'greenhouse', title: 'The Glass Greenhouse', sub: 'Orchids under a glass sky',
  time: 180, accent: '#5cd6a9',
  diffs: [
    { x: 300, y: 66, r: 32, label: 'The hanging fern vanished' },
    { x: 118, y: 150, r: 32, label: 'A butterfly appeared' },
    { x: 478, y: 142, r: 32, label: 'The orchid changed colour' },
    { x: 168, y: 262, r: 34, label: 'The cactus bloomed' },
    { x: 282, y: 372, r: 36, label: 'The fountain fish changed colour' },
    { x: 448, y: 306, r: 32, label: 'The watering can changed colour' },
    { x: 92, y: 424, r: 32, label: 'A terracotta pot vanished' },
    { x: 516, y: 424, r: 34, label: 'The bench cat woke up' },
    { x: 300, y: 452, r: 30, label: 'The stepping stone gained a flower' },
  ],
  draw(c, d) {
    const R = A.rng(71);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#cdeeda'], [0.6, '#e8f6dc'], [1, '#b8ddb0']]);
    c.fillRect(0, 0, 600, 480);
    // glass dome arches
    c.strokeStyle = 'rgba(90,150,140,0.55)'; c.lineWidth = 5;
    for (const rx of [150, 235, 320]) {
      c.beginPath(); c.ellipse(300, 400, rx, 372, 0, Math.PI, 0); c.stroke();
    }
    c.lineWidth = 3.4;
    for (const yy of [110, 190, 272]) {
      c.beginPath(); c.ellipse(300, 400, 320, 372, 0, Math.PI * (1 + (400 - yy) / 900), Math.PI * (2 - (400 - yy) / 900)); c.stroke();
    }
    // sun rays through glass
    c.fillStyle = 'rgba(255,246,190,0.20)';
    A.poly(c, [[90, 0], [210, 0], [330, 480], [170, 480]], 'rgba(255,246,190,0.20)');
    A.poly(c, [[300, 0], [370, 0], [520, 480], [420, 480]], 'rgba(255,246,190,0.14)');
    A.glow(c, 96, 60, 80, 'rgba(255,244,180,0.7)');
    A.circ(c, 96, 60, 27, '#ffec9e');
    // distant trees through glass
    for (let i = 0; i < 7; i++) A.tree(c, 40 + i * 88, 372, 0.9 + (i % 3) * 0.22, 'rgba(90,160,100,0.5)');
    // floor + path
    c.fillStyle = '#a8d49a'; c.fillRect(0, 368, 600, 112);
    c.fillStyle = '#e8dcc0';
    A.poly(c, [[252, 480], [348, 480], [322, 368], [278, 368]], '#e8dcc0');
    for (let i = 0; i < 5; i++) {
      A.ell(c, 300, 392 + i * 20, 20 + i * 4, 7 + i, '#d8c8a8');
    }
    // flower on stepping stone (diff 8)
    if (d.has(8)) A.flower(c, 300, 452, 1.5, '#ff7fa5');
    // hanging fern (diff 0: missing)
    A.line(c, 176, 40, 176, 96, '#7a6a52', 2.6);
    A.line(c, 424, 40, 424, 96, '#7a6a52', 2.6);
    const hang = (x, y) => {
      c.fillStyle = '#c96a4a'; A.poly(c, [[x - 24, y], [x + 24, y], [x + 16, y + 30], [x - 16, y + 30]], '#c96a4a');
      for (let i = 0; i < 9; i++) {
        const a = Math.PI * (0.08 + i * 0.105);
        const ex = x + Math.cos(a) * 46, ey = y + Math.sin(a) * 30 - 6;
        c.strokeStyle = i % 2 ? '#3e8a52' : '#5da84e'; c.lineWidth = 3.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, y + 2); c.quadraticCurveTo(x + Math.cos(a) * 30, y - 18, ex, ey); c.stroke();
      }
    };
    hang(176, 98); hang(424, 98);
    if (!d.has(0)) { A.line(c, 300, 8, 300, 52, '#7a6a52', 2.6); hang(300, 54); }
    else A.line(c, 300, 8, 300, 40, '#7a6a52', 2.6);
    // butterfly (diff 1: appears) + permanent
    const bf = (x, y, col) => {
      A.ell(c, x - 13, y - 7, 14, 9.5, col, -0.6); A.ell(c, x + 13, y - 7, 14, 9.5, col, 0.6);
      A.ell(c, x - 10, y + 8, 10, 7, col, 0.5); A.ell(c, x + 10, y + 8, 10, 7, col, -0.5);
      A.ell(c, x, y, 3.6, 12, '#3c2c3e');
      A.line(c, x, y - 11, x - 9, y - 22, '#3c2c3e', 1.8); A.line(c, x, y - 11, x + 9, y - 22, '#3c2c3e', 1.8);
    };
    bf(392, 190, '#ffb35c');
    if (d.has(1)) bf(118, 150, '#5c8ad6');
    // orchid stand right (diff 2: colour)
    c.fillStyle = '#7a5a42'; A.rr(c, 440, 196, 76, 9, 4); c.fill();
    A.line(c, 452, 205, 452, 268, '#7a5a42', 6); A.line(c, 504, 205, 504, 268, '#7a5a42', 6);
    c.fillStyle = '#5c8ad6'; A.poly(c, [[460, 168], [496, 168], [490, 198], [466, 198]], '#5c8ad6');
    c.strokeStyle = '#3e8a52'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(478, 168); c.quadraticCurveTo(470, 128, 492, 108); c.stroke();
    c.beginPath(); c.moveTo(478, 168); c.quadraticCurveTo(458, 140, 448, 122); c.stroke();
    const orchid = d.has(2) ? '#ffb35c' : '#e86fc9';
    A.flower(c, 492, 106, 1.7, orchid, '#fff3c4');
    A.flower(c, 478, 124, 1.45, orchid, '#fff3c4');
    A.flower(c, 448, 120, 1.35, orchid, '#fff3c4');
    A.ell(c, 462, 166, 17, 7, '#3e8a52', -0.5); A.ell(c, 494, 166, 17, 7, '#5da84e', 0.5);
    // cactus left (diff 3: bloom)
    c.fillStyle = '#c96a4a'; A.poly(c, [[138, 336], [198, 336], [188, 380], [148, 380]], '#c96a4a');
    c.fillStyle = '#a85438'; A.rr(c, 134, 326, 68, 13, 4); c.fill();
    c.fillStyle = '#3e9c5e'; A.rr(c, 154, 238, 30, 92, 15); c.fill();
    A.rr(c, 128, 272, 18, 44, 9); c.fill(); A.rr(c, 128, 262, 34, 17, 8); c.fill();
    A.rr(c, 192, 258, 18, 50, 9); c.fill(); A.rr(c, 178, 258, 32, 17, 8); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const x = 160 + (i % 3) * 9, y = 252 + Math.floor(i / 3) * 26;
      A.line(c, x, y, x + 4, y - 6, 'rgba(255,255,255,0.7)', 1.8);
    }
    if (d.has(3)) { A.flower(c, 169, 230, 1.7, '#ff5c7a'); A.flower(c, 137, 256, 1.2, '#ff5c7a'); }
    // fountain centre (diff 4: fish colour)
    A.ell(c, 300, 384, 86, 20, '#b8cdd4');
    A.ell(c, 300, 378, 86, 20, '#7ec8d8');
    A.ell(c, 300, 376, 70, 15, '#a8e0ec');
    c.fillStyle = '#9ab8c0'; A.rr(c, 290, 316, 20, 56, 6); c.fill();
    A.ell(c, 300, 318, 42, 11, '#b8cdd4');
    A.ell(c, 300, 314, 42, 11, '#7ec8d8');
    A.circ(c, 300, 292, 10, '#9ab8c0');
    c.strokeStyle = 'rgba(140,210,235,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
    for (const dx of [-30, -14, 14, 30]) {
      c.beginPath(); c.moveTo(300, 290);
      c.quadraticCurveTo(300 + dx * 1.5, 268, 300 + dx * 1.7, 314); c.stroke();
    }
    for (const dx of [-52, 52]) {
      c.beginPath(); c.moveTo(300 + dx * 0.6, 314);
      c.quadraticCurveTo(300 + dx * 1.3, 330, 300 + dx * 1.45, 376); c.stroke();
    }
    const fish = (x, y, col, flip) => {
      A.ell(c, x, y, 15, 7, col);
      A.poly(c, [[x - 14 * flip, y], [x - 24 * flip, y - 8], [x - 24 * flip, y + 8]], col);
      A.circ(c, x + 8 * flip, y - 1.5, 2, '#22303a');
    };
    fish(268, 378, d.has(4) ? '#7c5cd6' : '#ff8a3a', 1);
    fish(336, 384, '#ff8a3a', -1);
    for (let i = 0; i < 10; i++) A.circ(c, 238 + R() * 124, 368 + R() * 16, 2 + R() * 2.4, 'rgba(255,255,255,0.65)');
    // watering can (diff 5: colour)
    const can = d.has(5) ? '#e84f6f' : '#2e9db4';
    c.fillStyle = can; A.rr(c, 424, 292, 52, 40, 9); c.fill();
    A.poly(c, [[424, 306], [396, 282], [404, 272], [430, 294]], can);
    A.ell(c, 400, 278, 11, 7, can, -0.7);
    c.strokeStyle = can; c.lineWidth = 7;
    c.beginPath(); c.arc(484, 312, 17, -1.2, 1.2); c.stroke();
    c.beginPath(); c.arc(450, 292, 18, Math.PI, 0); c.stroke();
    c.strokeStyle = 'rgba(140,210,235,0.85)'; c.lineWidth = 2.6;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(394, 284 + i * 3); c.quadraticCurveTo(378, 300 + i * 6, 372, 326 + i * 5); c.stroke(); }
    // flower beds
    const bed = (x, y, w, cols) => {
      A.ell(c, x, y, w, 20, '#6f9c52');
      for (let i = 0; i < 12; i++) A.flower(c, x - w + 12 + R() * (w * 2 - 24), y - 12 + R() * 22, 0.95, cols[i % cols.length]);
    };
    bed(120, 404, 92, ['#ff7fa5', '#ffd94d', '#ffffff']);
    bed(486, 392, 88, ['#c9a8ff', '#ff9d5c', '#ffffff']);
    // terracotta pots (diff 6: one missing)
    const pot = (x, y, s, col) => {
      c.fillStyle = '#c96a4a'; A.poly(c, [[x - 20 * s, y], [x + 20 * s, y], [x + 14 * s, y + 32 * s], [x - 14 * s, y + 32 * s]], '#c96a4a');
      c.fillStyle = '#a85438'; A.rr(c, x - 23 * s, y - 9 * s, 46 * s, 11 * s, 3 * s); c.fill();
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i - 2.5) * 0.45;
        A.ell(c, x + Math.cos(a) * 22 * s, y - 14 * s + Math.sin(a) * 22 * s, 14 * s, 6.5 * s, i % 2 ? '#3e8a52' : '#5da84e', a);
      }
      A.flower(c, x, y - 36 * s, 1.15 * s, col);
    };
    pot(52, 428, 1, '#ff7fa5');
    if (!d.has(6)) pot(108, 440, 0.88, '#ffd94d');
    pot(168, 446, 0.8, '#c9a8ff');
    // bench + cat (diff 7: asleep vs awake)
    c.fillStyle = '#8a6a4a';
    for (const yy of [404, 420]) { A.rr(c, 452, yy, 128, 9, 4); c.fill(); }
    A.rr(c, 452, 440, 128, 10, 4); c.fill();
    A.line(c, 466, 450, 466, 472, '#6b4a35', 7); A.line(c, 566, 450, 566, 472, '#6b4a35', 7);
    if (d.has(7)) {
      A.cat(c, 512, 440, 1.05, '#4a4458');
    } else {
      A.ell(c, 512, 430, 34, 13, '#4a4458');
      A.circ(c, 544, 426, 12, '#4a4458');
      A.poly(c, [[536, 418], [538, 406], [544, 416]], '#4a4458');
      A.poly(c, [[546, 416], [552, 406], [554, 418]], '#4a4458');
      c.strokeStyle = '#4a4458'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(482, 434); c.quadraticCurveTo(462, 438, 466, 424); c.stroke();
      A.text(c, 'z', 562, 404, 17, '#5a7a8a', 'center', 800, 'Georgia, serif');
      A.text(c, 'z', 574, 388, 13, '#5a7a8a', 'center', 800, 'Georgia, serif');
    }
    // gardener with shears
    A.person(c, 226, 452, 0.95, '#3e8a52', '#f2c49b', '#e8dcc0');
  },
});

/* ---------------- 6 · Snowy Village Square ---------------- */
LEVELS.push({
  id: 'snow', title: 'Snowy Village Square', sub: 'Carols & cocoa',
  time: 195, accent: '#a8c8ec',
  diffs: [
    { x: 484, y: 58, r: 38, label: 'The moon gained a star' },
    { x: 300, y: 120, r: 34, label: 'The tree-topper changed' },
    { x: 60, y: 294, r: 32, label: 'A cottage window went dark' },
    { x: 505, y: 292, r: 32, label: 'The wreath vanished' },
    { x: 168, y: 360, r: 36, label: 'The snowman scarf changed colour' },
    { x: 300, y: 330, r: 30, label: 'A red ornament vanished' },
    { x: 420, y: 392, r: 32, label: 'The gift box changed colour' },
    { x: 84, y: 436, r: 32, label: 'The sled vanished' },
    { x: 540, y: 418, r: 32, label: 'The lamp post went out' },
    { x: 386, y: 452, r: 30, label: 'The little dog appeared' },
  ],
  draw(c, d) {
    const R = A.rng(97);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#1e2a52'], [0.55, '#3a4a7d'], [0.8, '#7a8fc0'], [1, '#dfeaf8']]);
    c.fillRect(0, 0, 600, 480);
    for (let i = 0; i < 80; i++) A.circ(c, R() * 600, R() * 220, R() * 1.7 + 0.5, `rgba(255,255,255,${0.35 + R() * 0.6})`);
    // moon + star (diff 0)
    A.glow(c, 516, 66, 82, 'rgba(230,240,255,0.45)');
    A.circ(c, 516, 66, 30, '#f4f8ff');
    A.circ(c, 504, 56, 6, '#d8e4f2'); A.circ(c, 528, 78, 4.6, '#d8e4f2');
    if (d.has(0)) { A.star(c, 452, 48, 13, '#ffe873'); A.sparkle(c, 452, 48, 22, 'rgba(255,232,140,0.5)'); }
    A.cloud(c, 130, 76, 0.8, 'rgba(70,86,140,0.85)');
    A.cloud(c, 380, 130, 0.6, 'rgba(90,106,160,0.8)');
    // mountains
    A.poly(c, [[0, 300], [110, 196], [220, 300]], '#54689c');
    A.poly(c, [[72, 232], [148, 232], [110, 196]], '#eef4fc');
    A.poly(c, [[380, 300], [500, 188], [600, 282], [600, 300]], '#4c6094');
    A.poly(c, [[458, 228], [542, 228], [500, 188]], '#eef4fc');
    // snow ground
    c.fillStyle = A.grad(c, 0, 330, 0, 480, [[0, '#f4f9ff'], [1, '#c9dcf2']]);
    c.beginPath(); c.moveTo(0, 348);
    c.quadraticCurveTo(180, 326, 360, 344); c.quadraticCurveTo(500, 356, 600, 344);
    c.lineTo(600, 480); c.lineTo(0, 480); c.closePath(); c.fill();
    for (let i = 0; i < 50; i++) A.sparkle(c, R() * 600, 356 + R() * 116, 3 + R() * 3.4, 'rgba(255,255,255,0.8)');
    // cottages
    A.house(c, 36, 356, 118, 96, '#8a5a6b', '#5d3a52', { snowRoof: true, chimney: true, win: '#ffe9a8', door: '#5d3a2e' });
    // dark window overlay (diff 2)
    if (d.has(2)) { c.fillStyle = '#3a4460'; A.rr(c, 50, 282, 20, 24, 3); c.fill(); }
    A.house(c, 446, 356, 118, 104, '#5d6e9e', '#3e4a72', { snowRoof: true, chimney: true, win: '#ffe9a8', door: '#7a2e3a' });
    // wreath on right cottage door (diff 3)
    if (!d.has(3)) {
      c.strokeStyle = '#2e7d4f'; c.lineWidth = 9;
      c.beginPath(); c.arc(505, 292, 15, 0, 7); c.stroke();
      for (let i = 0; i < 7; i++) {
        const a = i * Math.PI * 2 / 7;
        A.circ(c, 505 + Math.cos(a) * 15, 292 + Math.sin(a) * 15, 3.2, '#e84f4f');
      }
      A.poly(c, [[505, 274], [492, 264], [494, 278]], '#e84f6f');
      A.poly(c, [[505, 274], [518, 264], [516, 278]], '#e84f6f');
    }
    // pines with snow
    A.pine(c, 196, 372, 1.05, '#2e5d4f', true);
    A.pine(c, 410, 378, 0.95, '#2e5d4f', true);
    A.pine(c, 24, 420, 0.85, '#35705c', true);
    A.pine(c, 584, 416, 0.8, '#35705c', true);
    // great tree centre
    A.line(c, 300, 448, 300, 392, '#6b4a35', 13);
    const tiers = [[86, 448, 348], [70, 392, 292], [54, 340, 240], [38, 292, 196], [24, 248, 152]];
    for (const [w, bot, top] of tiers) {
      A.poly(c, [[300 - w, bot], [300 + w, bot], [300, top]], '#2e7d5b');
      A.poly(c, [[300, top], [300 + w, bot], [300 + w * 0.34, bot]], 'rgba(20,70,50,0.35)');
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(300 - w * 0.55, (top + bot) / 2 + 6); c.lineTo(300, top + 4); c.lineTo(300 + w * 0.55, (top + bot) / 2 + 6); c.stroke();
    }
    // garland swags + lights
    const R2 = A.rng(7);
    for (let row = 0; row < 4; row++) {
      const y = 420 - row * 52, w = 74 - row * 15;
      c.strokeStyle = 'rgba(255,215,120,0.85)'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(300 - w, y - 18);
      c.quadraticCurveTo(300, y + 16, 300 + w, y - 18); c.stroke();
      for (let i = 0; i <= 8; i++) {
        const t = i / 8, x = 300 - w + 2 * w * t;
        const yy = y - 18 + Math.sin(t * Math.PI) * 26;
        const cols = ['#ff5c5c', '#ffd94d', '#5cd6c9', '#ff7fa5'];
        A.glow(c, x, yy, 13, 'rgba(255,220,150,0.5)');
        A.circ(c, x, yy, 4.2, cols[(i + row) % 4]);
      }
    }
    // ornaments (diff 5: the big red one at centre)
    const orn = [[262, 392, '#5c8ad6'], [338, 386, '#ffd94d'], [278, 310, '#ff7fa5'], [326, 300, '#5cd6c9'], [300, 252, '#c9a8ff'], [252, 436, '#ff9d5c'], [350, 434, '#e86fc9']];
    for (const [x, y, col] of orn) { A.circ(c, x, y, 8, col); A.circ(c, x - 2.6, y - 2.6, 2.6, 'rgba(255,255,255,0.8)'); }
    if (!d.has(5)) { A.circ(c, 300, 330, 11, '#e83a3a'); A.circ(c, 296, 326, 3.6, 'rgba(255,255,255,0.85)'); A.line(c, 300, 319, 300, 310, '#c9a84c', 3); }
    // tree-topper (diff 1: star vs angel-ish moon)
    if (d.has(1)) {
      A.glow(c, 300, 128, 40, 'rgba(200,225,255,0.55)');
      A.circ(c, 300, 128, 17, '#f4f8ff');
      A.circ(c, 310, 120, 14, '#33477a');
    } else {
      A.glow(c, 300, 126, 46, 'rgba(255,225,140,0.6)');
      A.star(c, 300, 126, 21, '#ffd94d');
      A.star(c, 300, 126, 12, '#ffe873');
    }
    // gifts under tree (diff 6: colour)
    const gift = (x, y, s, box, rib) => {
      c.fillStyle = box; A.rr(c, x - 20 * s, y - 26 * s, 40 * s, 26 * s, 3 * s); c.fill();
      c.fillStyle = rib; c.fillRect(x - 4 * s, y - 26 * s, 8 * s, 26 * s);
      c.fillStyle = box; A.rr(c, x - 23 * s, y - 34 * s, 46 * s, 10 * s, 3 * s); c.fill();
      c.fillStyle = rib; c.fillRect(x - 4 * s, y - 34 * s, 8 * s, 10 * s);
      A.ell(c, x - 8 * s, y - 38 * s, 8 * s, 4.6 * s, rib, -0.5);
      A.ell(c, x + 8 * s, y - 38 * s, 8 * s, 4.6 * s, rib, 0.5);
    };
    gift(238, 470, 0.95, '#2e9db4', '#ffd94d');
    gift(420, 428, 1.05, d.has(6) ? '#7c5cd6' : '#e84f6f', '#fdf6e8');
    gift(352, 472, 0.8, '#3e9c5e', '#ff5c5c');
    // snowman (diff 4: scarf colour)
    A.ell(c, 168, 448, 40, 12, 'rgba(140,170,210,0.5)');
    A.circ(c, 168, 420, 34, '#ffffff');
    A.circ(c, 168, 368, 25, '#ffffff');
    A.circ(c, 168, 330, 18, '#ffffff');
    A.circ(c, 161, 326, 2.8, '#2c2a3e'); A.circ(c, 175, 326, 2.8, '#2c2a3e');
    A.poly(c, [[168, 332], [192, 336], [168, 340]], '#ff8a3a');
    c.strokeStyle = '#2c2a3e'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(168, 338, 9, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
    for (const by of [362, 380, 414, 432]) A.circ(c, 168, by, 3.4, '#2c2a3e');
    A.line(c, 146, 366, 112, 336, '#7a5230', 5);
    A.line(c, 190, 366, 224, 340, '#7a5230', 5);
    A.line(c, 112, 336, 102, 326, '#7a5230', 3.4); A.line(c, 224, 340, 234, 330, '#7a5230', 3.4);
    const scarf = d.has(4) ? '#2e9db4' : '#e83a4f';
    c.fillStyle = scarf; A.rr(c, 146, 344, 44, 13, 6); c.fill();
    A.rr(c, 178, 352, 13, 34, 5); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.fillRect(178, 362, 13, 4); c.fillRect(178, 374, 13, 4);
    // top hat
    c.fillStyle = '#2c2a3e'; A.rr(c, 152, 292, 32, 26, 4); c.fill();
    A.ell(c, 168, 318, 27, 6, '#2c2a3e');
    c.fillStyle = '#e83a4f'; c.fillRect(152, 308, 32, 7);
    // sled (diff 7: missing)
    if (!d.has(7)) {
      c.strokeStyle = '#8a5a3a'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(38, 452); c.lineTo(118, 452); c.quadraticCurveTo(138, 452, 136, 434); c.stroke();
      c.fillStyle = '#c94f4f';
      for (let i = 0; i < 4; i++) { A.rr(c, 46 + i * 20, 428, 15, 9, 3); c.fill(); }
      A.line(c, 52, 437, 52, 452, '#8a5a3a', 4); A.line(c, 104, 437, 104, 452, '#8a5a3a', 4);
      A.line(c, 130, 440, 158, 452, '#c94f4f', 3);
    }
    // lamp post (diff 8: lit vs dark)
    A.line(c, 540, 472, 540, 382, '#2c3550', 7);
    A.line(c, 540, 386, 540, 372, '#2c3550', 5);
    if (!d.has(8)) A.glow(c, 540, 408, 58, 'rgba(255,220,150,0.6)');
    c.fillStyle = d.has(8) ? '#5a6a8a' : '#ffe9a8';
    A.poly(c, [[526, 430], [554, 430], [548, 394], [532, 394]], d.has(8) ? '#5a6a8a' : '#ffe9a8');
    c.strokeStyle = '#2c3550'; c.lineWidth = 4;
    A.poly(c, [[522, 394], [558, 394], [540, 376]], '#2c3550');
    A.ell(c, 540, 376, 12, 5, '#ffffff');
    // carolers + child
    A.person(c, 452, 470, 0.95, '#7a2e4f', '#f2c49b', '#e8eef8');
    A.person(c, 492, 474, 0.88, '#2e5d8b', '#e8b48c', '#c94f4f');
    c.fillStyle = '#fdf6e8'; A.rr(c, 438, 424, 28, 20, 3); c.fill();
    A.line(c, 452, 424, 452, 444, '#c9b8a0', 2);
    // little dog (diff 9: appears)
    if (d.has(9)) {
      A.ell(c, 386, 456, 20, 12, '#b07a4a');
      A.circ(c, 404, 444, 11, '#b07a4a');
      A.ell(c, 398, 436, 6, 10, '#8a5a34', 0.4);
      A.ell(c, 412, 450, 8, 6, '#d9b078');
      A.circ(c, 407, 442, 2, '#2c2a3e');
      c.strokeStyle = '#b07a4a'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(368, 450); c.quadraticCurveTo(352, 438, 358, 426); c.stroke();
      A.line(c, 376, 468, 376, 456, '#b07a4a', 6); A.line(c, 396, 468, 396, 456, '#b07a4a', 6);
      c.fillStyle = '#e83a4f'; A.rr(c, 394, 450, 16, 7, 3); c.fill();
    }
    // falling snow
    for (let i = 0; i < 110; i++) A.circ(c, R() * 600, R() * 480, 1.4 + R() * 2.6, `rgba(255,255,255,${0.45 + R() * 0.5})`);
  },
});
