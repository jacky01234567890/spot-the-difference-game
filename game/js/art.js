// Twinlight Atelier — shared procedural drawing helpers.
// Every scene is painted from code: gradients, shapes and seeded scatter.
// No images, fonts or network assets anywhere in the game.
'use strict';
const A = (() => {
  // Deterministic RNG so both panels (and every screenshot) match exactly.
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function grad(c, x0, y0, x1, y1, stops) {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    for (const [o, col] of stops) g.addColorStop(o, col);
    return g;
  }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function circ(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  function ell(c, x, y, rx, ry, col, rot = 0) {
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
  }
  function poly(c, pts, col) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fill();
  }
  function line(c, x1, y1, x2, y2, col, w = 2) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function glow(c, x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col;
    for (const [dx, dy, r] of [[0, 0, 26], [-28, 6, 19], [28, 6, 20], [-8, -10, 20], [14, -8, 17]]) {
      c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
    }
    rr(c, x - 44 * s, y - 2 * s, 88 * s, 18 * s, 9 * s); c.fill();
  }
  function bird(c, x, y, s, col) {
    c.strokeStyle = col; c.lineWidth = 2.2 * s; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
    c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
    c.stroke();
  }
  function star(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  }
  function sparkle(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r); c.fill();
  }
  function tree(c, x, y, s, leaf, trunk = '#6b4632') {
    c.fillStyle = trunk; rr(c, x - 4 * s, y - 34 * s, 8 * s, 36 * s, 3 * s); c.fill();
    for (const [dx, dy, r] of [[0, -62, 30], [-24, -44, 21], [24, -44, 21], [0, -38, 24]]) {
      circ(c, x + dx * s, y + dy * s, r * s, leaf);
    }
    circ(c, x - 10 * s, y - 70 * s, 13 * s, 'rgba(255,255,255,0.16)');
  }
  function pine(c, x, y, s, col, snow = false) {
    c.fillStyle = '#5d4030'; rr(c, x - 3.5 * s, y - 16 * s, 7 * s, 18 * s, 2 * s); c.fill();
    for (let i = 0; i < 3; i++) {
      const w = (34 - i * 8) * s, top = y - (86 - i * 24) * s, bot = y - (34 - i * 6) * s;
      poly(c, [[x - w, bot], [x + w, bot], [x, top]], col);
      if (snow) poly(c, [[x - w * 0.45, (top + bot) / 2 + 4 * s], [x + w * 0.45, (top + bot) / 2 + 4 * s], [x, top]], 'rgba(255,255,255,0.85)');
    }
  }
  function flower(c, x, y, s, petal, core = '#ffd94d') {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2;
      ell(c, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 4.6 * s, 3.4 * s, petal, a);
    }
    circ(c, x, y, 3 * s, core);
  }
  function lantern(c, x, y, s, col, glowCol) {
    if (glowCol) glow(c, x, y, 34 * s, glowCol);
    line(c, x, y - 26 * s, x, y - 13 * s, 'rgba(40,30,40,0.7)', 1.6 * s);
    ell(c, x, y, 13 * s, 15 * s, col);
    c.strokeStyle = 'rgba(120,40,30,0.45)'; c.lineWidth = 1.2 * s;
    for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) {
      c.beginPath(); c.ellipse(x, y, Math.abs(f) * 20 * s + 2 * s, 15 * s, 0, 0, 7); c.stroke();
    }
    c.fillStyle = '#8a5a2b';
    rr(c, x - 6 * s, y - 17 * s, 12 * s, 4 * s, 1.5 * s); c.fill();
    rr(c, x - 6 * s, y + 13 * s, 12 * s, 4 * s, 1.5 * s); c.fill();
    line(c, x, y + 17 * s, x, y + 26 * s, '#e8b64c', 2 * s);
    circ(c, x, y + 28 * s, 2.6 * s, '#e8b64c');
  }
  function house(c, x, y, w, h, wall, roof, opts = {}) {
    c.fillStyle = wall; rr(c, x, y - h, w, h, 3); c.fill();
    poly(c, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - w * 0.42]], roof);
    if (opts.snowRoof) {
      poly(c, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - w * 0.42]], 'rgba(255,255,255,0.0)');
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 6, y - h - 2); c.lineTo(x + w / 2, y - h - w * 0.42); c.lineTo(x + w + 6, y - h - 2); c.stroke();
    }
    // door
    c.fillStyle = opts.door || '#7a4a2e';
    rr(c, x + w / 2 - 11, y - 38, 22, 38, 9); c.fill();
    circ(c, x + w / 2 + 6, y - 19, 2.4, '#ffd94d');
    // windows
    for (const wx of [x + 14, x + w - 34]) {
      c.fillStyle = opts.win || '#ffe9a8'; rr(c, wx, y - h + 22, 20, 24, 3); c.fill();
      c.strokeStyle = 'rgba(90,60,40,0.8)'; c.lineWidth = 2;
      rr(c, wx, y - h + 22, 20, 24, 3); c.stroke();
      line(c, wx + 10, y - h + 22, wx + 10, y - h + 46, 'rgba(90,60,40,0.8)', 1.6);
      line(c, wx, y - h + 34, wx + 20, y - h + 34, 'rgba(90,60,40,0.8)', 1.6);
    }
    if (opts.chimney) {
      c.fillStyle = '#9a6a55'; rr(c, x + w - 26, y - h - w * 0.34, 14, 30, 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 3; i++) circ(c, x + w - 19 + i * 7, y - h - w * 0.34 - 10 - i * 13, 6 + i * 3.4, 'rgba(255,255,255,0.55)');
    }
  }
  function person(c, x, y, s, coat, skin = '#f2c49b', hat = null) {
    // legs, coat, head — a small storybook figure standing at (x, y)
    line(c, x - 5 * s, y, x - 4 * s, y - 20 * s, '#3c3a55', 5 * s);
    line(c, x + 5 * s, y, x + 4 * s, y - 20 * s, '#3c3a55', 5 * s);
    c.fillStyle = coat; rr(c, x - 11 * s, y - 52 * s, 22 * s, 36 * s, 9 * s); c.fill();
    line(c, x - 11 * s, y - 46 * s, x - 19 * s, y - 26 * s, coat, 6 * s);
    line(c, x + 11 * s, y - 46 * s, x + 19 * s, y - 26 * s, coat, 6 * s);
    circ(c, x, y - 62 * s, 11 * s, skin);
    c.fillStyle = '#4a3226';
    c.beginPath(); c.arc(x, y - 65 * s, 11 * s, Math.PI, 0); c.fill();
    if (hat) {
      ell(c, x, y - 70 * s, 16 * s, 4.5 * s, hat);
      c.fillStyle = hat; rr(c, x - 9 * s, y - 84 * s, 18 * s, 14 * s, 5 * s); c.fill();
    }
  }
  function cat(c, x, y, s, col) {
    ell(c, x, y - 10 * s, 17 * s, 11 * s, col);                    // body
    circ(c, x + 15 * s, y - 20 * s, 9.5 * s, col);                 // head
    poly(c, [[x + 8 * s, y - 27 * s], [x + 11 * s, y - 37 * s], [x + 15 * s, y - 28 * s]], col);
    poly(c, [[x + 17 * s, y - 28 * s], [x + 22 * s, y - 37 * s], [x + 24 * s, y - 26 * s]], col);
    c.strokeStyle = col; c.lineWidth = 4.5 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 15 * s, y - 12 * s);
    c.quadraticCurveTo(x - 30 * s, y - 22 * s, x - 26 * s, y - 36 * s); c.stroke();
    circ(c, x + 18 * s, y - 21 * s, 1.6 * s, '#26222e');
    line(c, x - 8 * s, y, x - 8 * s, y - 8 * s, col, 5 * s);
    line(c, x + 8 * s, y, x + 8 * s, y - 8 * s, col, 5 * s);
  }
  function bunting(c, x1, y1, x2, y2, sag, cols, n = 9, size = 11) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
    }
    c.strokeStyle = 'rgba(60,45,60,0.75)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) c.lineTo(p[0], p[1]);
    c.stroke();
    for (let i = 0; i < n; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      poly(c, [[ax, ay], [bx, by], [(ax + bx) / 2, Math.max(ay, by) + size]], cols[i % cols.length]);
    }
  }
  function text(c, str, x, y, size, col, align = 'center', weight = 700, font = 'Georgia, serif') {
    c.fillStyle = col;
    c.font = `${weight} ${size}px ${font}`;
    c.textAlign = align; c.textBaseline = 'middle';
    c.fillText(str, x, y);
  }
  return { rng, grad, rr, circ, ell, poly, line, glow, cloud, bird, star, sparkle, tree, pine, flower, lantern, house, person, cat, bunting, text };
})();
