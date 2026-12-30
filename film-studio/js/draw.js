// Backgrounds: sky, light and each place, drawn with plain canvas shapes.
(function () {
  const W = 1280, H = 720, GROUND = 560;
  FS.W = W; FS.H = H; FS.GROUND = GROUND;

  FS.rng = function (seed) {
    let s = seed >>> 0 || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  };

  const SKY = {
    morning: ['#ffcf9e', '#bfe4ff'], day: ['#6fc3f7', '#dff3ff'],
    evening: ['#ff7b54', '#ffc78a'], night: ['#0a1330', '#26386a']
  };
  const TINT = { morning: 'rgba(255,190,120,0.10)', day: null, evening: 'rgba(255,110,60,0.16)', night: 'rgba(10,20,60,0.45)' };

  function sky(ctx, time, t, r) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (time === 'night') {
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 90; i++) {
        const x = r() * W, y = r() * 380, tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
        ctx.globalAlpha = 0.4 + 0.6 * tw; ctx.fillRect(x, y, 2, 2);
      }
      ctx.globalAlpha = 1;
      disc(ctx, 1040, 110, 46, '#fff6d8'); disc(ctx, 1058, 98, 40, SKY.night[0]);
    } else {
      const sy = time === 'evening' ? 360 : time === 'morning' ? 250 : 110;
      const sx = time === 'evening' ? 980 : time === 'morning' ? 220 : 1030;
      ctx.fillStyle = 'rgba(255,240,180,0.35)'; circle(ctx, sx, sy, 90);
      disc(ctx, sx, sy, 56, time === 'evening' ? '#ffdf7a' : '#fff3b0');
      for (let i = 0; i < 4; i++) cloud(ctx, ((r() * W + t * (12 + i * 5)) % (W + 300)) - 150, 60 + r() * 170, 0.7 + r() * 0.6);
    }
  }
  function circle(ctx, x, y, rad) { ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); }
  function disc(ctx, x, y, rad, c) { ctx.fillStyle = c; circle(ctx, x, y, rad); }
  function cloud(ctx, x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (const [dx, dy, rr] of [[0, 0, 30], [32, -14, 36], [70, 0, 30], [36, 10, 30]]) circle(ctx, x + dx * s, y + dy * s, rr * s);
  }
  function hills(ctx, color, base, amp, seed, shift) {
    const r = FS.rng(seed);
    const ph = r() * 6;
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin((x + shift) / 170 + ph)) - amp * 0.4 * Math.sin((x + shift) / 61 + ph * 2));
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }
  function ground(ctx, c1, c2) {
    const g = ctx.createLinearGradient(0, GROUND - 20, 0, H);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(0, GROUND - 20, W, H);
  }
  function tree(ctx, x, y, s, r) {
    ctx.fillStyle = '#6b4325'; ctx.fillRect(x - 7 * s, y - 70 * s, 14 * s, 70 * s);
    const greens = ['#2f8a3a', '#3c9e45', '#25733a', '#4caf50'];
    ctx.fillStyle = greens[Math.floor(r() * 4)];
    if (r() < 0.5) { circle(ctx, x, y - 100 * s, 46 * s); circle(ctx, x - 30 * s, y - 80 * s, 32 * s); circle(ctx, x + 30 * s, y - 80 * s, 32 * s); }
    else { ctx.beginPath(); ctx.moveTo(x - 50 * s, y - 50 * s); ctx.lineTo(x, y - 170 * s); ctx.lineTo(x + 50 * s, y - 50 * s); ctx.fill(); }
  }
  function hut(ctx, x, y, s, c) {
    ctx.fillStyle = c; ctx.fillRect(x - 60 * s, y - 80 * s, 120 * s, 80 * s);
    ctx.fillStyle = '#8d5a2b'; ctx.beginPath(); ctx.moveTo(x - 80 * s, y - 75 * s); ctx.lineTo(x, y - 150 * s); ctx.lineTo(x + 80 * s, y - 75 * s); ctx.fill();
    ctx.fillStyle = '#4a2f1a'; ctx.fillRect(x - 15 * s, y - 50 * s, 30 * s, 50 * s);
  }
  function building(ctx, x, w, h, c, r) {
    ctx.fillStyle = c; ctx.fillRect(x, GROUND - h, w, h);
    ctx.fillStyle = 'rgba(255,240,170,0.85)';
    for (let yy = GROUND - h + 16; yy < GROUND - 30; yy += 34) for (let xx = x + 12; xx < x + w - 20; xx += 28) if (r() > 0.35) ctx.fillRect(xx, yy, 14, 18);
  }
  function water(ctx, top, t, c1, c2) {
    ctx.fillStyle = c1; ctx.fillRect(0, top, W, GROUND + 10 - top);
    ctx.strokeStyle = c2; ctx.lineWidth = 3;
    for (let row = 0; row < 5; row++) {
      ctx.beginPath();
      const y = top + 14 + row * ((GROUND - top) / 5);
      for (let x = 0; x <= W; x += 16) ctx.lineTo(x, y + 4 * Math.sin(x / 40 + t * 2 + row));
      ctx.stroke();
    }
  }

  const PLACES = {
    forest(ctx, t, r, cam) {
      hills(ctx, '#7fb78a', 430, 90, 11, cam * 0.2);
      for (let i = 0; i < 9; i++) tree(ctx, i * 150 + r() * 60 - cam * 0.5, 470, 0.8, r);
      ground(ctx, '#5aa04f', '#3d7a37');
      for (let i = 0; i < 6; i++) tree(ctx, i * 260 + r() * 80 - cam, GROUND + 30, 1.25, r);
    },
    village(ctx, t, r, cam) {
      hills(ctx, '#8fbf86', 440, 70, 21, cam * 0.2);
      ground(ctx, '#c8a46a', '#a98450');
      const walls = ['#f2d6a2', '#e8c38c', '#f5e3c0'];
      for (let i = 0; i < 4; i++) hut(ctx, 140 + i * 330 - cam * 0.6, GROUND - 10, 0.9, walls[i % 3]);
      for (let i = 0; i < 3; i++) tree(ctx, 300 + i * 360 - cam * 0.6, GROUND - 10, 0.9, r);
    },
    river(ctx, t, r, cam) {
      hills(ctx, '#7eae7f', 400, 80, 31, cam * 0.2);
      water(ctx, 440, t, '#3f8fd0', 'rgba(255,255,255,0.45)');
      ctx.fillStyle = '#6aa85a'; ctx.fillRect(0, GROUND + 10, W, H);
      for (let i = 0; i < 4; i++) tree(ctx, 120 + i * 340 - cam * 0.7, 445, 0.7, r);
    },
    sea(ctx, t, r, cam) {
      water(ctx, 380, t, '#1f7fbf', 'rgba(255,255,255,0.5)');
      ground(ctx, '#f0d9a0', '#dcc07f');
      for (let i = 0; i < 2; i++) {
        const x = 200 + i * 800 - cam * 0.6;
        ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x, GROUND); ctx.quadraticCurveTo(x + 30, GROUND - 120, x + 10, GROUND - 230); ctx.stroke();
        ctx.fillStyle = '#2e8b3e';
        for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(x + 10 + Math.cos(k * 1.3) * 60, GROUND - 230 + Math.sin(k * 1.3) * 18, 70, 16, k * 1.3, 0, 7); ctx.fill(); }
      }
    },
    house(ctx, t, r, cam) {
      ctx.fillStyle = '#f3dcb5'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e6c897'; ctx.fillRect(0, GROUND - 30, W, 14);
      ctx.fillStyle = '#9c6b3e'; ctx.fillRect(0, GROUND - 16, W, H);
      const wx = 840 - cam * 0.3;
      ctx.fillStyle = '#7a4b25'; ctx.fillRect(wx - 10, 140, 260, 220);
      ctx.fillStyle = SKY.day[0]; ctx.fillRect(wx, 150, 240, 200);
      ctx.fillStyle = '#7a4b25'; ctx.fillRect(wx + 115, 150, 10, 200);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(160 - cam * 0.3, 110, 120, 150);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(175 - cam * 0.3, 125, 90, 120);
    },
    school(ctx, t, r, cam) {
      ctx.fillStyle = '#e9f0e4'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#a4825c'; ctx.fillRect(0, GROUND - 16, W, H);
      const bx = 330 - cam * 0.3;
      ctx.fillStyle = '#6b4a2d'; ctx.fillRect(bx - 14, 90, 648, 300);
      ctx.fillStyle = '#244d3a'; ctx.fillRect(bx, 104, 620, 272);
      ctx.fillStyle = '#f4f4f4'; ctx.font = '600 44px "Noto Sans Kannada"'; ctx.fillText('ಅ ಆ ಇ ಈ  1 2 3', bx + 40, 200);
      ctx.fillText('A B C', bx + 40, 280);
    },
    city(ctx, t, r, cam) {
      const cols = ['#5d6d7e', '#7f8c8d', '#566573', '#85929e'];
      for (let i = 0; i < 9; i++) building(ctx, i * 150 - cam * 0.4, 130, 180 + r() * 220, cols[i % 4], r);
      ctx.fillStyle = '#3b3f45'; ctx.fillRect(0, GROUND - 20, W, H);
      ctx.fillStyle = '#f5f5f5'; for (let x = -((cam * 1.2) % 120); x < W; x += 120) ctx.fillRect(x, GROUND + 70, 60, 8);
    },
    temple(ctx, t, r, cam) {
      hills(ctx, '#93b98a', 450, 60, 41, cam * 0.2);
      ground(ctx, '#d9c29a', '#bfa576');
      const x = 640 - cam * 0.4;
      ctx.fillStyle = '#e8b66a';
      for (let k = 0; k < 6; k++) ctx.fillRect(x - 150 + k * 22, GROUND - 120 - k * 50, 300 - k * 44, 52);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(x - 6, GROUND - 440, 12, 40);
      ctx.fillStyle = '#5b3a1e'; ctx.fillRect(x - 40, GROUND - 110, 80, 110);
    },
    field(ctx, t, r, cam) {
      hills(ctx, '#8cc084', 420, 60, 51, cam * 0.2);
      ctx.fillStyle = '#7fbf3f'; ctx.fillRect(0, 430, W, H);
      ctx.strokeStyle = '#5f9e2c'; ctx.lineWidth = 6;
      for (let i = -10; i < 20; i++) { ctx.beginPath(); ctx.moveTo(640 + i * 20, 430); ctx.lineTo(640 + i * 140 - cam * 0.8, H); ctx.stroke(); }
      ctx.strokeStyle = '#8d5a2b'; ctx.lineWidth = 6;
      for (let x = -((cam) % 80); x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, GROUND - 40); ctx.lineTo(x, GROUND + 20); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, GROUND - 25); ctx.lineTo(W, GROUND - 25); ctx.stroke();
    },
    mountain(ctx, t, r, cam) {
      ctx.fillStyle = '#7d8fa3'; ctx.beginPath(); ctx.moveTo(-100 - cam * 0.2, 480);
      for (const [x, y] of [[200, 160], [420, 380], [640, 120], [900, 360], [1120, 200], [1400, 480]]) ctx.lineTo(x - cam * 0.2, y);
      ctx.fill();
      hills(ctx, '#6e9e6b', 470, 70, 61, cam * 0.4);
      ground(ctx, '#7aa35d', '#5c8346');
    },
    palace(ctx, t, r, cam) {
      ground(ctx, '#e3cfa4', '#c9b07f');
      const x = 640 - cam * 0.4;
      ctx.fillStyle = '#f4e2c1'; ctx.fillRect(x - 380, GROUND - 260, 760, 240);
      ctx.fillStyle = '#e0a84f';
      for (const dx of [-300, 0, 300]) { ctx.beginPath(); ctx.arc(x + dx, GROUND - 260, dx ? 60 : 100, Math.PI, 0); ctx.fill(); }
      ctx.fillStyle = '#b5651d';
      for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.arc(x + k * 62, GROUND - 120, 22, Math.PI, 0); ctx.rect(x + k * 62 - 22, GROUND - 120, 44, 100); ctx.fill(); }
    }
  };

  FS.drawBackground = function (ctx, scene, t, seed) {
    const r = FS.rng(seed);
    const indoor = scene.place === 'house' || scene.place === 'school';
    if (!indoor) sky(ctx, scene.time, t, FS.rng(seed + 1));
    (PLACES[scene.place] || PLACES.forest)(ctx, t, r, t * 6);
    const tint = TINT[scene.time];
    if (tint && !indoor) { ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); }
    if (tint && indoor && scene.time === 'night') { ctx.fillStyle = 'rgba(20,20,60,0.35)'; ctx.fillRect(0, 0, W, H); }
  };

  // Text helpers (Kannada-friendly wrapping by words).
  FS.wrap = function (ctx, text, maxW) {
    const words = text.split(/\s+/), out = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test;
    }
    if (line) out.push(line);
    return out;
  };
  FS.roundRect = function (ctx, x, y, w, h, rad) {
    ctx.beginPath(); ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
  };
  FS.circle = circle;
})();
