// Twinlight Atelier — scenes 1–3. Each draw(c, d) paints a 600×480 picture;
// d is the set of difference indexes that are "altered" in this panel
// (empty for the left picture, full for the right). Marker coordinates in
// `diffs` sit exactly on the changed details.
'use strict';
const LEVELS = [];

/* ---------------- 1 · Lantern Harbor at Dusk ---------------- */
LEVELS.push({
  id: 'harbor', title: 'Lantern Harbor', sub: 'Dusk over the fishing boats',
  time: 150, accent: '#ffb35c',
  diffs: [
    { x: 508, y: 66, r: 36, label: 'The moon changed its face' },
    { x: 252, y: 92, r: 30, label: 'An extra bird joined the flock' },
    { x: 78, y: 262, r: 34, label: 'The lighthouse band changed colour' },
    { x: 168, y: 292, r: 42, label: 'The big sail changed colour' },
    { x: 452, y: 214, r: 28, label: 'The little flag changed colour' },
    { x: 452, y: 352, r: 30, label: 'A dock lantern went missing' },
    { x: 318, y: 424, r: 34, label: 'The harbour cat wandered off' },
  ],
  draw(c, d) {
    const R = A.rng(11);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#2c2a5e'], [0.42, '#7a4470'], [0.66, '#e2703a'], [0.78, '#f7a54b'], [1, '#2e4a6b']]);
    c.fillRect(0, 0, 600, 480);
    for (let i = 0; i < 70; i++) A.circ(c, R() * 600, R() * 190, R() * 1.6 + 0.5, `rgba(255,240,210,${0.25 + R() * 0.6})`);
    // moon (diff 0: crescent vs full)
    A.glow(c, 508, 66, 74, 'rgba(255,230,170,0.35)');
    if (d.has(0)) {
      A.circ(c, 508, 66, 27, '#ffeec2');
      A.circ(c, 498, 58, 6, '#f3d9a0'); A.circ(c, 518, 76, 4.5, '#f3d9a0'); A.circ(c, 512, 54, 3.4, '#f3d9a0');
    } else {
      A.circ(c, 508, 66, 27, '#ffeec2');
      A.circ(c, 522, 56, 23, '#3a3168');
    }
    A.cloud(c, 120, 74, 0.9, 'rgba(70,52,105,0.85)');
    A.cloud(c, 360, 52, 0.7, 'rgba(90,60,115,0.8)');
    A.cloud(c, 452, 128, 0.62, 'rgba(150,80,105,0.75)');
    // birds (diff 1: one extra)
    A.bird(c, 210, 86, 1, '#2c2447'); A.bird(c, 252, 104, 0.85, '#2c2447'); A.bird(c, 292, 80, 0.95, '#2c2447');
    if (d.has(1)) A.bird(c, 252, 66, 1.05, '#2c2447');
    // far mountains + shore town
    A.poly(c, [[0, 300], [90, 222], [180, 286], [270, 232], [370, 296], [470, 240], [600, 300], [600, 330], [0, 330]], '#4a3568');
    A.poly(c, [[0, 322], [140, 272], [300, 318], [450, 276], [600, 320], [600, 345], [0, 345]], '#382a56');
    for (let i = 0; i < 26; i++) {
      const x = 350 + R() * 240, y = 292 + R() * 34;
      c.fillStyle = R() > 0.4 ? '#ffd98a' : '#ffb35c';
      c.fillRect(x, y, 4, 5);
    }
    // sea
    c.fillStyle = A.grad(c, 0, 330, 0, 480, [[0, '#b45a4a'], [0.25, '#5a4a7d'], [1, '#22355c']]);
    c.fillRect(0, 330, 600, 150);
    for (let i = 0; i < 90; i++) {
      const y = 338 + R() * 128, w = 8 + R() * 34;
      c.fillStyle = `rgba(255,${170 + R() * 60 | 0},110,${0.10 + R() * 0.30})`;
      A.rr(c, R() * 600, y, w, 2.4, 1.2); c.fill();
    }
    A.glow(c, 508, 392, 90, 'rgba(255,220,160,0.20)');
    // lighthouse on rocks (diff 2: band colour)
    A.poly(c, [[18, 356], [52, 318], [104, 318], [138, 356], [128, 372], [28, 372]], '#2e2a4a');
    c.fillStyle = '#f3ead8'; A.poly(c, [[58, 322], [98, 322], [92, 210], [64, 210]], '#f3ead8');
    A.poly(c, [[61, 282], [95, 282], [93, 248], [63, 248]], d.has(2) ? '#2e8b8b' : '#d94f4f');
    A.poly(c, [[64, 224], [92, 224], [92, 210], [64, 210]], d.has(2) ? '#2e8b8b' : '#d94f4f');
    c.fillStyle = '#3a3358'; A.rr(c, 58, 188, 40, 24, 4); c.fill();
    A.glow(c, 78, 200, 46, 'rgba(255,225,150,0.55)');
    A.circ(c, 78, 200, 9, '#fff3c4');
    A.poly(c, [[52, 188], [104, 188], [78, 164]], '#d94f4f');
    A.circ(c, 78, 302, 5, '#ffe9a8');
    // light beam
    c.fillStyle = 'rgba(255,232,170,0.13)';
    A.poly(c, [[86, 196], [330, 150], [330, 196], [86, 208]], 'rgba(255,232,170,0.13)');
    // big sailboat (diff 3: sail colour)
    A.line(c, 168, 368, 168, 238, '#4a3226', 5);
    A.poly(c, [[174, 244], [174, 356], [238, 356]], d.has(3) ? '#2e9db4' : '#fdf3dd');
    A.poly(c, [[162, 256], [162, 356], [112, 356]], d.has(3) ? '#7fd1dd' : '#f6dfba');
    c.strokeStyle = 'rgba(120,80,60,0.5)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(174, 290); c.lineTo(214, 356); c.stroke();
    c.beginPath(); c.moveTo(174, 322); c.lineTo(228, 356); c.stroke();
    A.poly(c, [[104, 362], [248, 362], [228, 392], [126, 392]], '#8a4a34');
    c.fillStyle = '#a85f40'; c.fillRect(104, 362, 144, 8);
    A.person(c, 196, 362, 0.72, '#2e7d8b');
    A.lantern(c, 122, 336, 0.8, '#ffcf6e', 'rgba(255,190,90,0.5)');
    // small boat + flag (diff 4)
    A.line(c, 452, 372, 452, 268, '#4a3226', 4);
    A.poly(c, [[452, 268], [452, 290], [484, 279]], d.has(4) ? '#7c5cd6' : '#e84f6f');
    A.poly(c, [[458, 296], [458, 364], [506, 364]], '#fdf3dd');
    A.poly(c, [[446, 306], [446, 364], [408, 364]], '#f0c9a0');
    A.poly(c, [[398, 368], [518, 368], [500, 394], [416, 394]], '#5d6e9e');
    c.fillStyle = '#7488b5'; c.fillRect(398, 368, 120, 7);
    A.person(c, 478, 368, 0.66, '#c94f6d', '#f2c49b', '#ffd94d');
    // dock foreground
    c.fillStyle = '#5d4030'; c.fillRect(0, 424, 600, 56);
    c.fillStyle = '#6f4c38';
    for (let x = 0; x < 600; x += 46) c.fillRect(x + 2, 424, 42, 56);
    c.strokeStyle = 'rgba(40,24,16,0.55)'; c.lineWidth = 2;
    for (let x = 0; x <= 600; x += 46) { c.beginPath(); c.moveTo(x, 424); c.lineTo(x, 480); c.stroke(); }
    c.fillStyle = 'rgba(255,170,90,0.14)'; c.fillRect(0, 424, 600, 7);
    for (const px of [36, 288, 556]) { c.fillStyle = '#4a3226'; A.rr(c, px, 398, 13, 34, 4); c.fill(); }
    // crates & barrels
    c.fillStyle = '#9a6a42'; A.rr(c, 226, 388, 52, 38, 3); c.fill();
    c.strokeStyle = '#6f4c2c'; c.lineWidth = 3; A.rr(c, 226, 388, 52, 38, 3); c.stroke();
    A.line(c, 226, 388, 278, 426, '#6f4c2c', 3); A.line(c, 278, 388, 226, 426, '#6f4c2c', 3);
    c.fillStyle = '#b07a4a'; A.rr(c, 520, 384, 40, 44, 9); c.fill();
    c.strokeStyle = '#7a5230'; c.lineWidth = 3;
    for (const yy of [396, 414]) { c.beginPath(); c.moveTo(520, yy); c.lineTo(560, yy); c.stroke(); }
    // cat on the crate (diff 6: present vs gone)
    if (!d.has(6)) A.cat(c, 308, 426, 1.05, '#2e2a3e');
    // dock lantern post (diff 5: lantern missing)
    A.line(c, 428, 428, 428, 322, '#3a2c3e', 6);
    A.line(c, 428, 326, 452, 326, '#3a2c3e', 5);
    if (!d.has(5)) A.lantern(c, 452, 352, 1.05, '#ff9d5c', 'rgba(255,170,80,0.55)');
    else A.line(c, 452, 326, 452, 338, 'rgba(40,30,40,0.7)', 2);
    // string of lanterns across the dock
    A.bunting(c, 42, 402, 288, 396, 16, ['#e84f6f', '#ffb35c', '#2e9db4', '#ffd94d'], 8, 10);
    A.lantern(c, 90, 424, 0.72, '#e84f6f', 'rgba(255,120,140,0.45)');
    A.lantern(c, 168, 430, 0.72, '#ffd94d', 'rgba(255,210,90,0.45)');
    A.lantern(c, 246, 424, 0.72, '#2e9db4', 'rgba(90,200,220,0.45)');
    // fisher silhouette
    A.person(c, 540, 426, 0.95, '#31456e', '#e8b48c', '#e8b64c');
    A.line(c, 556, 396, 598, 356, '#2c2447', 3);
    A.line(c, 598, 356, 598, 404, 'rgba(255,255,255,0.5)', 1.4);
  },
});

/* ---------------- 2 · The Corner Bakery ---------------- */
LEVELS.push({
  id: 'bakery', title: 'The Corner Bakery', sub: 'Warm bread, morning light',
  time: 150, accent: '#e88ca0',
  diffs: [
    { x: 492, y: 84, r: 32, label: 'The clock tells a different time' },
    { x: 118, y: 150, r: 34, label: 'The window awning changed colour' },
    { x: 300, y: 100, r: 30, label: 'A pendant lamp changed colour' },
    { x: 392, y: 210, r: 34, label: 'A loaf vanished from the shelf' },
    { x: 196, y: 300, r: 32, label: 'The cake lost its cherry' },
    { x: 452, y: 316, r: 32, label: 'The jam jar changed flavour' },
    { x: 96, y: 392, r: 34, label: 'The bakery cat lost its bow' },
    { x: 532, y: 404, r: 32, label: 'The plant bloomed a new colour' },
  ],
  draw(c, d) {
    const R = A.rng(23);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#f7e3c8'], [0.7, '#f3d3ae'], [1, '#d9a878']]);
    c.fillRect(0, 0, 600, 480);
    // wallpaper dots + wainscot
    for (let x = 18; x < 600; x += 44) for (let y = 20; y < 330; y += 44) A.circ(c, x, y, 3, 'rgba(200,140,90,0.25)');
    c.fillStyle = '#b07a52'; c.fillRect(0, 356, 600, 124);
    c.fillStyle = '#9a6844';
    for (let x = 0; x < 600; x += 60) c.fillRect(x + 3, 356, 54, 124);
    c.fillStyle = '#8a5a3a'; c.fillRect(0, 350, 600, 9);
    // window with awning (diff 1) and street view
    c.fillStyle = '#a8d8e8'; A.rr(c, 44, 96, 148, 168, 8); c.fill();
    A.circ(c, 84, 138, 19, '#fff0b0'); A.glow(c, 84, 138, 44, 'rgba(255,240,170,0.6)');
    A.cloud(c, 140, 132, 0.5, 'rgba(255,255,255,0.95)');
    A.poly(c, [[44, 264], [44, 216], [96, 188], [148, 216], [192, 196], [192, 264]], '#7fb069');
    A.tree(c, 160, 252, 0.62, '#5d9c59');
    c.strokeStyle = '#7a4a2e'; c.lineWidth = 7; A.rr(c, 44, 96, 148, 168, 8); c.stroke();
    A.line(c, 118, 96, 118, 264, '#7a4a2e', 5); A.line(c, 44, 180, 192, 180, '#7a4a2e', 5);
    const awn = d.has(1) ? ['#2e9db4', '#fdf6e8'] : ['#e84f6f', '#fdf6e8'];
    for (let i = 0; i < 6; i++) {
      c.fillStyle = awn[i % 2];
      A.poly(c, [[36 + i * 28, 96], [64 + i * 28, 96], [70 + i * 28, 128], [30 + i * 28, 128]], awn[i % 2]);
      A.circ(c, 50 + i * 28, 128, 14, awn[i % 2]);
    }
    c.fillStyle = '#fdf6e8'; A.rr(c, 78, 222, 80, 30, 6); c.fill();
    A.text(c, 'OPEN', 118, 238, 19, '#c94f6d', 'center', 800, 'Verdana, sans-serif');
    // pendant lamps (diff 2: middle lamp colour)
    for (const [lx, col] of [[238, '#e8b64c'], [300, d.has(2) ? '#7c5cd6' : '#e8b64c'], [362, '#e8b64c']]) {
      A.line(c, lx, 0, lx, 74, '#6b4a35', 3);
      A.glow(c, lx, 108, 52, 'rgba(255,215,140,0.45)');
      A.poly(c, [[lx - 27, 112], [lx + 27, 112], [lx + 12, 74], [lx - 12, 74]], col);
      A.circ(c, lx, 114, 8, '#fff3c4');
    }
    // clock (diff 0: hands)
    A.circ(c, 492, 84, 40, '#fdf6e8');
    c.strokeStyle = '#7a4a2e'; c.lineWidth = 6; c.beginPath(); c.arc(492, 84, 40, 0, 7); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      A.line(c, 492 + Math.cos(a) * 31, 84 + Math.sin(a) * 31, 492 + Math.cos(a) * 36, 84 + Math.sin(a) * 36, '#7a4a2e', 2.4);
    }
    const ha = d.has(0) ? -0.5 : -2.2, ma = d.has(0) ? 2.6 : 0.4;
    A.line(c, 492, 84, 492 + Math.cos(ha) * 20, 84 + Math.sin(ha) * 20, '#3c2c22', 5);
    A.line(c, 492, 84, 492 + Math.cos(ma) * 29, 84 + Math.sin(ma) * 29, '#3c2c22', 3.4);
    A.circ(c, 492, 84, 4, '#c94f6d');
    // menu board
    c.fillStyle = '#3e4a42'; A.rr(c, 428, 150, 128, 96, 7); c.fill();
    c.strokeStyle = '#7a4a2e'; c.lineWidth = 5; A.rr(c, 428, 150, 128, 96, 7); c.stroke();
    A.text(c, 'TODAY', 492, 170, 16, '#ffe9a8', 'center', 800, 'Verdana, sans-serif');
    for (let i = 0; i < 4; i++) {
      c.fillStyle = 'rgba(255,255,255,0.75)';
      A.rr(c, 444, 188 + i * 15, 62 - (i % 2) * 16, 5, 2.5); c.fill();
      A.rr(c, 526, 188 + i * 15, 16, 5, 2.5); c.fill();
    }
    // bread shelves (diff 3: a loaf missing)
    const loaf = (x, y, s, col = '#e0a458') => {
      A.ell(c, x, y, 26 * s, 15 * s, col);
      c.strokeStyle = 'rgba(150,90,40,0.7)'; c.lineWidth = 2.4 * s;
      for (const dx of [-13, 0, 13]) { c.beginPath(); c.moveTo(x + dx * s - 5 * s, y - 9 * s); c.lineTo(x + dx * s + 3 * s, y - 3 * s); c.stroke(); }
    };
    for (const sy of [238, 300]) {
      c.fillStyle = '#8a5a3a'; A.rr(c, 226, sy, 196, 9, 4); c.fill();
      A.line(c, 240, sy + 9, 240, sy + 24, '#6f452a', 5); A.line(c, 408, sy + 9, 408, sy + 24, '#6f452a', 5);
    }
    loaf(262, 222, 1); loaf(324, 222, 1.05, '#d18a3e');
    if (!d.has(3)) loaf(392, 222, 1);
    loaf(258, 284, 0.92, '#c97e3a'); loaf(318, 284, 1); loaf(382, 284, 0.95, '#e8b06a');
    // croissants row
    for (let i = 0; i < 4; i++) {
      const x = 240 + i * 46;
      A.ell(c, x, 330, 17, 9, '#e8a84c', -0.25);
      A.ell(c, x, 328, 9, 7, '#f2c06a', -0.25);
    }
    // counter
    c.fillStyle = '#7a4a2e'; A.rr(c, 120, 356, 360, 20, 6); c.fill();
    c.fillStyle = '#96603c'; A.rr(c, 132, 376, 336, 104, 5); c.fill();
    c.strokeStyle = 'rgba(90,55,30,0.6)'; c.lineWidth = 3;
    for (const px of [170, 262, 354]) { A.rr(c, px, 390, 72, 74, 5); c.stroke(); }
    // glass dome cake (diff 4: cherry)
    A.ell(c, 196, 352, 52, 10, '#d9e6ec');
    c.fillStyle = '#8a5a3a'; A.rr(c, 190, 336, 12, 16, 3); c.fill();
    A.ell(c, 196, 336, 40, 8, '#fdf6e8');
    c.fillStyle = '#f7c8d8'; A.rr(c, 162, 300, 68, 34, 7); c.fill();
    c.fillStyle = '#fdf0f4';
    for (let i = 0; i < 6; i++) A.circ(c, 168 + i * 12, 302, 8, '#fdf0f4');
    c.fillStyle = '#e88ca0'; c.fillRect(162, 316, 68, 6);
    if (!d.has(4)) {
      A.circ(c, 196, 290, 9, '#d92b4f'); A.circ(c, 193, 287, 3, 'rgba(255,255,255,0.7)');
      A.line(c, 196, 282, 204, 272, '#5d7a3a', 2.4);
    }
    c.fillStyle = 'rgba(190,225,240,0.20)';
    c.beginPath(); c.arc(196, 352, 56, Math.PI, 0); c.fill();
    c.strokeStyle = 'rgba(160,200,220,0.65)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(196, 352, 56, Math.PI, 0); c.stroke();
    A.circ(c, 196, 292, 5, '#b8d4e0');
    // jars on counter (diff 5: jam colour)
    const jar = (x, col, label) => {
      c.fillStyle = col; A.rr(c, x - 17, 306, 34, 48, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.35)'; A.rr(c, x - 12, 312, 8, 36, 4); c.fill();
      c.fillStyle = '#c94f6d'; A.rr(c, x - 18, 296, 36, 12, 4); c.fill();
      c.fillStyle = '#fdf6e8'; A.rr(c, x - 12, 322, 24, 17, 3); c.fill();
      A.text(c, label, x, 331, 8.5, '#7a4a2e', 'center', 800, 'Verdana, sans-serif');
    };
    jar(300, '#e8a84c', 'HONEY');
    jar(356, '#7fb069', 'MINT');
    jar(452, d.has(5) ? '#7c5cd6' : '#d92b4f', d.has(5) ? 'GRAPE' : 'BERRY');
    // till + baker
    c.fillStyle = '#4a5a6b'; A.rr(c, 496, 316, 52, 40, 5); c.fill();
    c.fillStyle = '#cfe8d8'; A.rr(c, 504, 324, 36, 15, 3); c.fill();
    A.text(c, '12.50', 522, 332, 12, '#2e4a3a', 'center', 800, 'Verdana, sans-serif');
    // cat with bow (diff 6)
    A.cat(c, 84, 428, 1.25, '#e8913a');
    A.ell(c, 84, 416, 15, 8, '#f7c8a0');
    if (!d.has(6)) {
      A.poly(c, [[96, 392], [82, 384], [84, 400]], '#e84f6f');
      A.poly(c, [[96, 392], [110, 384], [108, 400]], '#e84f6f');
      A.circ(c, 96, 392, 4.4, '#c92b4f');
    }
    // potted plant (diff 7: bloom colour)
    c.fillStyle = '#c96a4a'; A.poly(c, [[508, 428], [556, 428], [548, 472], [516, 472]], '#c96a4a');
    c.fillStyle = '#a85438'; A.rr(c, 504, 418, 56, 13, 4); c.fill();
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42;
      A.ell(c, 532 + Math.cos(a) * 30, 404 + Math.sin(a) * 30, 17, 8, i % 2 ? '#5d9c59' : '#4a8a4e', a);
    }
    const bloom = d.has(7) ? '#7c5cd6' : '#e84f6f';
    A.flower(c, 532, 384, 1.5, bloom); A.flower(c, 506, 402, 1.15, bloom); A.flower(c, 558, 402, 1.15, bloom);
    // hanging sign + bunting
    A.bunting(c, 210, 26, 420, 20, 20, ['#e84f6f', '#ffb35c', '#7fb069', '#2e9db4'], 8, 12);
    void R;
  },
});

/* ---------------- 3 · Alpine Meadow Picnic ---------------- */
LEVELS.push({
  id: 'meadow', title: 'Alpine Meadow Picnic', sub: 'Kites, sheep and lemonade',
  time: 165, accent: '#7fb069',
  diffs: [
    { x: 96, y: 78, r: 34, label: 'The sun put on sunglasses' },
    { x: 448, y: 96, r: 36, label: 'The kite changed colour' },
    { x: 300, y: 208, r: 30, label: 'A butterfly appeared' },
    { x: 128, y: 330, r: 36, label: 'The black sheep wandered off' },
    { x: 484, y: 238, r: 34, label: 'The tent flag changed colour' },
    { x: 250, y: 322, r: 34, label: 'The umbrella stripes changed' },
    { x: 368, y: 456, r: 30, label: 'An apple vanished from the blanket' },
    { x: 540, y: 420, r: 32, label: 'The flower patch changed colour' },
  ],
  draw(c, d) {
    const R = A.rng(37);
    c.fillStyle = A.grad(c, 0, 0, 0, 480, [[0, '#7ec8e8'], [0.5, '#bfe8f2'], [0.72, '#e8f6d8'], [1, '#8fce6e']]);
    c.fillRect(0, 0, 600, 480);
    // sun (diff 0: sunglasses)
    A.glow(c, 96, 78, 92, 'rgba(255,240,170,0.65)');
    A.circ(c, 96, 78, 38, '#ffd94d');
    A.circ(c, 96, 78, 31, '#ffe873');
    if (d.has(0)) {
      c.fillStyle = '#2e2a3e';
      A.rr(c, 68, 68, 24, 16, 7); c.fill(); A.rr(c, 100, 68, 24, 16, 7); c.fill();
      A.line(c, 92, 74, 100, 74, '#2e2a3e', 4);
      c.strokeStyle = '#b8860b'; c.lineWidth = 3;
      c.beginPath(); c.arc(96, 92, 13, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    } else {
      A.circ(c, 84, 72, 3.4, '#8a6a1a'); A.circ(c, 108, 72, 3.4, '#8a6a1a');
      c.strokeStyle = '#b8860b'; c.lineWidth = 3;
      c.beginPath(); c.arc(96, 84, 13, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      A.circ(c, 74, 86, 6, 'rgba(255,150,130,0.65)'); A.circ(c, 118, 86, 6, 'rgba(255,150,130,0.65)');
    }
    A.cloud(c, 250, 70, 0.85, 'rgba(255,255,255,0.95)');
    A.cloud(c, 540, 150, 0.66, 'rgba(255,255,255,0.9)');
    A.cloud(c, 170, 150, 0.55, 'rgba(255,255,255,0.85)');
    A.bird(c, 330, 120, 0.9, '#3a5a7a'); A.bird(c, 368, 140, 0.75, '#3a5a7a');
    // kite (diff 1: colour) with tail bows
    const kite = d.has(1) ? ['#2e9db4', '#7fd1dd'] : ['#e84f6f', '#ffb35c'];
    A.poly(c, [[448, 58], [486, 96], [448, 140], [410, 96]], kite[0]);
    A.poly(c, [[448, 58], [486, 96], [448, 96]], kite[1]);
    A.poly(c, [[448, 140], [410, 96], [448, 96]], kite[1]);
    A.line(c, 448, 140, 392, 300, 'rgba(70,60,80,0.55)', 1.6);
    for (let i = 0; i < 5; i++) {
      const t = i / 5, x = 448 - 30 * t + Math.sin(t * 9) * 10, y = 146 + 66 * t;
      A.poly(c, [[x, y], [x - 11, y - 6], [x - 9, y + 7]], i % 2 ? '#ffd94d' : '#7c5cd6');
      A.poly(c, [[x, y], [x + 11, y - 6], [x + 9, y + 7]], i % 2 ? '#7c5cd6' : '#ffd94d');
    }
    // mountains with snow caps
    const mtn = (x, y, w, h, col) => {
      A.poly(c, [[x - w, y], [x + w, y], [x, y - h]], col);
      A.poly(c, [[x - w * 0.24, y - h * 0.76], [x + w * 0.24, y - h * 0.76], [x, y - h]], '#ffffff');
      A.poly(c, [[x, y - h], [x + w, y], [x + w * 0.3, y]], 'rgba(40,70,110,0.18)');
    };
    mtn(150, 300, 170, 168, '#7a9cc4');
    mtn(330, 306, 200, 196, '#6888b5');
    mtn(520, 300, 160, 150, '#84a8cc');
    // pine forest band
    for (let i = 0; i < 15; i++) {
      const x = 12 + i * 42 + (i % 3) * 7;
      A.pine(c, x, 322 + (i % 2) * 10, 0.72 + (i % 3) * 0.13, i % 2 ? '#2e6b4f' : '#35795a');
    }
    // meadow
    c.fillStyle = A.grad(c, 0, 318, 0, 480, [[0, '#9ede7e'], [1, '#5da84e']]);
    c.beginPath(); c.moveTo(0, 330);
    c.quadraticCurveTo(200, 306, 400, 328); c.quadraticCurveTo(520, 340, 600, 330);
    c.lineTo(600, 480); c.lineTo(0, 480); c.closePath(); c.fill();
    for (let i = 0; i < 130; i++) {
      const x = R() * 600, y = 336 + R() * 138;
      A.line(c, x, y, x + 2, y - 7 - R() * 6, `rgba(46,120,52,${0.35 + R() * 0.4})`, 1.8);
    }
    const cols = ['#ffffff', '#ffd94d', '#ff9db4', '#c9a8ff'];
    for (let i = 0; i < 42; i++) A.flower(c, R() * 600, 348 + R() * 122, 0.62 + R() * 0.5, cols[i % 4]);
    // big tree left
    A.tree(c, 56, 392, 1.5, '#3e8a52');
    for (let i = 0; i < 8; i++) A.circ(c, 22 + R() * 70, 292 + R() * 58, 4.4, '#e84f4f');
    // sheep (diff 3: black sheep)
    const sheep = (x, y, s, wool, face) => {
      A.line(c, x - 14 * s, y, x - 14 * s, y - 16 * s, face, 5 * s);
      A.line(c, x + 14 * s, y, x + 14 * s, y - 16 * s, face, 5 * s);
      for (const [dx, dy, r] of [[-18, -30, 16], [0, -38, 19], [18, -30, 16], [-8, -22, 15], [10, -22, 15]]) {
        A.circ(c, x + dx * s, y + dy * s, r * s, wool);
      }
      A.ell(c, x + 32 * s, y - 34 * s, 10 * s, 8 * s, face);
      A.ell(c, x + 26 * s, y - 42 * s, 7 * s, 4 * s, face, -0.5);
      A.circ(c, x + 35 * s, y - 36 * s, 1.8 * s, '#fff');
    };
    sheep(196, 368, 0.92, '#fdfaf2', '#4a4038');
    if (!d.has(3)) sheep(118, 356, 0.8, '#4a4458', '#2c2838');
    sheep(86, 402, 0.66, '#fdfaf2', '#4a4038');
    // tent (diff 4: flag colour)
    A.poly(c, [[404, 356], [536, 356], [470, 252]], '#e8873a');
    A.poly(c, [[470, 252], [536, 356], [486, 356]], '#d1742e');
    A.poly(c, [[444, 356], [496, 356], [470, 292]], '#7a4526');
    A.poly(c, [[456, 356], [484, 356], [470, 316]], '#5d3419');
    A.line(c, 470, 252, 470, 226, '#6b4a35', 3.4);
    A.poly(c, [[470, 226], [470, 244], [498, 235]], d.has(4) ? '#2e9db4' : '#e84f6f');
    A.line(c, 404, 356, 384, 372, 'rgba(90,60,40,0.6)', 2);
    A.line(c, 536, 356, 556, 372, 'rgba(90,60,40,0.6)', 2);
    // picnic blanket + umbrella (diff 5: stripe colour)
    A.line(c, 250, 452, 250, 330, '#8a8a9a', 5);
    const umb = d.has(5) ? ['#7c5cd6', '#fdf6e8'] : ['#e84f6f', '#fdf6e8'];
    for (let i = 0; i < 6; i++) {
      const a1 = Math.PI + i * Math.PI / 6, a2 = Math.PI + (i + 1) * Math.PI / 6;
      c.fillStyle = umb[i % 2]; c.beginPath();
      c.moveTo(250, 356);
      c.arc(250, 356, 96, a1, a2);
      c.closePath(); c.fill();
    }
    A.circ(c, 250, 256, 6, '#e8b64c');
    // blanket checks
    c.save();
    A.poly(c, [[196, 470], [452, 470], [420, 404], [228, 404]], '#fdf6e8');
    c.clip();
    for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(232,79,111,0.55)'; c.fillRect(196 + i * 38, 400, 19, 74); }
    for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(232,79,111,0.40)'; c.fillRect(190, 404 + i * 24, 270, 12); }
    c.restore();
    // basket, lemonade, cake, apples (diff 6: one apple missing)
    c.fillStyle = '#b07a42'; A.poly(c, [[262, 446], [322, 446], [314, 476], [270, 476]], '#b07a42');
    c.strokeStyle = '#8a5a2e'; c.lineWidth = 3; c.beginPath(); c.arc(292, 446, 26, Math.PI, 0); c.stroke();
    c.fillStyle = '#fdf6e8'; A.rr(c, 258, 438, 68, 11, 5); c.fill();
    c.fillStyle = 'rgba(255,240,180,0.9)'; A.rr(c, 336, 414, 24, 34, 5); c.fill();
    A.circ(c, 348, 414, 12, '#ffd94d'); A.line(c, 352, 414, 364, 396, '#e84f6f', 4);
    A.ell(c, 404, 452, 30, 8, '#fdf6e8');
    c.fillStyle = '#f7c8d8'; A.rr(c, 382, 428, 44, 22, 5); c.fill();
    A.circ(c, 404, 424, 6, '#d92b4f');
    const apple = (x, y) => { A.circ(c, x, y, 10, '#e83a3a'); A.line(c, x, y - 9, x + 3, y - 16, '#6b4a2e', 2.4); A.ell(c, x + 8, y - 13, 6, 3.4, '#5da84e', -0.5); A.circ(c, x - 3.5, y - 3.5, 3, 'rgba(255,255,255,0.65)'); };
    apple(344, 462);
    if (!d.has(6)) apple(372, 458);
    apple(230, 452);
    // people on the blanket
    A.person(c, 212, 452, 0.8, '#2e7d8b', '#f2c49b', '#ffd94d');
    // butterfly (diff 2: appears) + a permanent one
    const bf = (x, y, col) => {
      A.ell(c, x - 11, y - 6, 12, 8, col, -0.6); A.ell(c, x + 11, y - 6, 12, 8, col, 0.6);
      A.ell(c, x - 9, y + 7, 9, 6.4, col, 0.5); A.ell(c, x + 9, y + 7, 9, 6.4, col, -0.5);
      A.ell(c, x, y, 3.4, 11, '#3c2c3e');
      A.line(c, x, y - 10, x - 8, y - 20, '#3c2c3e', 1.8); A.line(c, x, y - 10, x + 8, y - 20, '#3c2c3e', 1.8);
    };
    bf(150, 240, '#ffb35c');
    if (d.has(2)) bf(300, 208, '#c95cd6');
    // flower patch bottom-right (diff 7: colour)
    const patch = d.has(7) ? '#5c8ad6' : '#ff7fa5';
    for (let i = 0; i < 9; i++) {
      A.flower(c, 508 + (i % 3) * 32 + (i > 5 ? 8 : 0), 404 + Math.floor(i / 3) * 26, 1.25, patch);
    }
  },
});
