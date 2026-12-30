// Characters: every person and animal is drawn from shapes, so no images or AI
// are needed. One function draws any cast member in any pose.
(function () {
  const SKIN = ['#8d5524', '#a8693c', '#c68642', '#b5763f', '#9c6232'];
  const C = FS.circle;
  const HUMAN = {
    boy:     { h: 0.78, hair: '#1b1b1b', style: 'short' },
    girl:    { h: 0.78, hair: '#1b1b1b', style: 'braid', dress: true },
    man:     { h: 1, hair: '#1b1b1b', style: 'short', mous: '#1b1b1b' },
    woman:   { h: 0.96, hair: '#1b1b1b', style: 'bun', dress: true },
    grandpa: { h: 0.95, hair: '#e8e8e8', style: 'bald', mous: '#e8e8e8', stick: true },
    grandma: { h: 0.9, hair: '#e8e8e8', style: 'bun', dress: true },
    king:    { h: 1.04, hair: '#1b1b1b', style: 'short', mous: '#1b1b1b', crown: true },
    queen:   { h: 1, hair: '#1b1b1b', style: 'bun', dress: true, crown: true },
    farmer:  { h: 1, hair: '#1b1b1b', style: 'short', mous: '#1b1b1b', turban: true },
    teacher: { h: 1, hair: '#1b1b1b', style: 'short', glasses: true }
  };
  const ANIMAL = {
    elephant: { col: '#8e9aa6', s: 1.55 }, fox: { col: '#e07a2f', s: 0.85 }, rabbit: { col: '#ece6de', s: 0.6 },
    tortoise: { col: '#7a8f4a', s: 0.75 }, tiger: { col: '#f08a24', s: 1.1 }, lion: { col: '#d9a548', s: 1.15 },
    monkey: { col: '#8b5a2b', s: 0.75 }, dog: { col: '#b07a45', s: 0.8 }, cat: { col: '#9aa0a6', s: 0.62 },
    cow: { col: '#f4f1ea', s: 1.2 }, crow: { col: '#2b2b33', s: 0.8 }
  };
  FS.isAnimal = k => k in ANIMAL;

  function line(ctx, x1, y1, x2, y2, w, c) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  function ell(ctx, x, y, rx, ry, c, rot) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 7); ctx.fill(); }

  function eyes(ctx, x, y, gap, rad, face, t, seed, white) {
    const blink = ((t + (seed % 7) * 0.37) % 3.4) < 0.12;
    for (const dx of [-gap, gap]) {
      if (white) ell(ctx, x + dx, y, rad * 1.5, rad * 1.5, '#fff');
      if (blink) line(ctx, x + dx - rad, y, x + dx + rad, y, 2, '#111');
      else ell(ctx, x + dx + face * rad * 0.4, y, rad, rad, '#111');
    }
  }
  function mouth(ctx, x, y, w, st, t) {
    if (st.talk) { const o = 2 + 7 * Math.abs(Math.sin(t * 17)); ell(ctx, x, y + o / 2, w * 0.45, o, '#5a1a1a'); return; }
    ctx.strokeStyle = '#5a1a1a'; ctx.lineWidth = 3; ctx.beginPath();
    if (st.mood === 'happy') ctx.arc(x, y - 4, w * 0.5, 0.15 * Math.PI, 0.85 * Math.PI);
    else if (st.mood === 'sad') ctx.arc(x, y + 8, w * 0.45, 1.2 * Math.PI, 1.8 * Math.PI);
    else if (st.mood === 'scared') { ell(ctx, x, y + 2, 5, 6, '#5a1a1a'); return; }
    else { ctx.moveTo(x - w * 0.35, y); ctx.quadraticCurveTo(x, y + 5, x + w * 0.35, y); }
    ctx.stroke();
  }
  function brows(ctx, x, y, gap, st) {
    if (st.mood !== 'angry' && st.mood !== 'sad') return;
    const a = st.mood === 'angry' ? 6 : -6;
    line(ctx, x - gap - 8, y - a, x - gap + 8, y + a, 3, '#222');
    line(ctx, x + gap - 8, y + a, x + gap + 8, y - a, 3, '#222');
  }

  function human(ctx, a, t, st) {
    const p = HUMAN[a.kind] || HUMAN.man;
    const skin = SKIN[FS.hash(a.name) % SKIN.length];
    const sw = st.walk ? Math.sin(t * 9) * 0.5 : 0;
    const bob = st.walk ? Math.abs(Math.sin(t * 9)) * 4 : Math.sin(t * 2) * 1.5;
    ctx.save(); ctx.scale(p.h, p.h); ctx.translate(0, -bob);
    // legs
    line(ctx, -12, -92, -12 + Math.sin(sw) * 40, -4, 13, '#3a2c25');
    line(ctx, 12, -92, 12 - Math.sin(sw) * 40, -4, 13, '#3a2c25');
    // body
    if (p.dress) {
      ctx.fillStyle = a.color; ctx.beginPath(); ctx.moveTo(-30, -170); ctx.lineTo(30, -170); ctx.lineTo(46, -30); ctx.lineTo(-46, -30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-46, -52, 92, 10);
    } else {
      FS.roundRect(ctx, -32, -172, 64, 90, 16); ctx.fillStyle = a.color; ctx.fill();
      ctx.fillStyle = '#f2efe6'; ctx.fillRect(-30, -98, 60, 16);
    }
    // arms
    line(ctx, -30, -160, -30 - 18 - Math.sin(-sw) * 20, -100, 11, skin);
    line(ctx, 30, -160, 30 + (st.talk ? 46 : 18 + Math.sin(sw) * 20), st.talk ? -205 + Math.sin(t * 6) * 10 : -100, 11, skin);
    if (p.stick) line(ctx, -52, -100, -60, 0, 6, '#7a4b25');
    // head
    ell(ctx, 0, -205, 32, 34, skin);
    if (p.style !== 'bald') { ctx.fillStyle = p.hair; ctx.beginPath(); ctx.arc(0, -210, 34, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); }
    else { ctx.fillStyle = p.hair; ell(ctx, -30, -205, 6, 12, p.hair); ell(ctx, 30, -205, 6, 12, p.hair); }
    if (p.style === 'bun') C(ctx, -26 * st.face, -228, 14);
    if (p.style === 'braid') { line(ctx, -30, -212, -36, -150, 9, p.hair); line(ctx, 30, -212, 36, -150, 9, p.hair); ell(ctx, 24, -238, 7, 7, '#f06292'); }
    if (p.turban) { ell(ctx, 0, -236, 36, 15, '#f7f3e8'); ell(ctx, 0, -226, 34, 10, '#e9e1cc'); }
    if (p.crown) { ctx.fillStyle = '#f2b632'; ctx.beginPath(); ctx.moveTo(-26, -236); for (const [x, y] of [[-26, -262], [-13, -246], [0, -268], [13, -246], [26, -262], [26, -236]]) ctx.lineTo(x, y); ctx.fill(); }
    eyes(ctx, st.face * 4, -210, 11, 4, st.face, t, FS.hash(a.name), false);
    if (p.glasses) { ctx.strokeStyle = '#222'; ctx.lineWidth = 2; for (const dx of [-11, 11]) { ctx.beginPath(); ctx.arc(st.face * 4 + dx, -210, 9, 0, 7); ctx.stroke(); } }
    brows(ctx, st.face * 4, -224, 11, st);
    if (p.mous) { ctx.fillStyle = p.mous; ell(ctx, st.face * 4 - 8, -191, 9, 4, p.mous); ell(ctx, st.face * 4 + 8, -191, 9, 4, p.mous); }
    mouth(ctx, st.face * 4, -186, 20, st, t);
    ctx.restore();
  }

  function bird(ctx, a, t, st) {
    const p = ANIMAL.crow, f = st.face;
    const hover = st.walk ? Math.sin(t * 6) * 10 - 20 : Math.sin(t * 3) * 3;
    ctx.save(); ctx.translate(0, hover);
    line(ctx, -6, -18, -10, 0, 3, '#e0a106'); line(ctx, 6, -18, 8, 0, 3, '#e0a106');
    ell(ctx, 0, -48, 40, 30, p.col);
    ctx.save(); ctx.translate(-f * 6, -52); ctx.rotate(-f * (0.3 + (st.walk || st.talk ? Math.sin(t * 14) * 0.5 : 0)));
    ell(ctx, -f * 10, 0, 32, 14, '#1a1a20'); ctx.restore();
    ell(ctx, -f * 44, -40, 18, 7, '#1a1a20', f * 0.4);
    ell(ctx, f * 32, -82, 22, 22, p.col);
    const open = st.talk ? 4 + 5 * Math.abs(Math.sin(t * 17)) : 0;
    ctx.fillStyle = '#e0a106';
    ctx.beginPath(); ctx.moveTo(f * 50, -86); ctx.lineTo(f * 74, -82 - open / 2); ctx.lineTo(f * 50, -80); ctx.fill();
    ctx.beginPath(); ctx.moveTo(f * 50, -80); ctx.lineTo(f * 70, -76 + open); ctx.lineTo(f * 50, -76); ctx.fill();
    eyes(ctx, f * 38, -88, 0.01, 4, f, t, FS.hash(a.name), true);
    ell(ctx, f * 6, -28, 14, 5, a.color);
    ctx.restore();
  }

  function animal(ctx, a, t, st) {
    if (a.kind === 'crow') return bird(ctx, a, t, st);
    const p = ANIMAL[a.kind], f = st.face, col = p.col, k = a.kind;
    const sw = st.walk ? Math.sin(t * 9) * 0.45 : 0;
    const hop = k === 'rabbit' && st.walk ? Math.abs(Math.sin(t * 7)) * 30 : 0;
    const bob = Math.sin(t * 2) * 1.5;
    ctx.save(); ctx.scale(p.s, p.s); ctx.translate(0, -hop - bob);
    const dark = k === 'cow' ? '#d8d2c6' : 'rgba(0,0,0,0.25)';
    if (k === 'tortoise') {
      for (const dx of [-36, 36]) line(ctx, dx, -26, dx + Math.sin(sw) * 10, -2, 16, '#8fa45a');
      ell(ctx, f * 70, -38, 18, 16, '#8fa45a');
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -30, 62, 44, 0, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#4d5e2a'; ctx.lineWidth = 4; for (const dx of [-30, 0, 30]) { ctx.beginPath(); ctx.arc(dx, -46, 14, 0, 7); ctx.stroke(); }
      eyes(ctx, f * 76, -42, 0.01, 3, f, t, FS.hash(a.name), true);
      const o = st.talk ? 2 + 4 * Math.abs(Math.sin(t * 17)) : 0; ell(ctx, f * 84, -30, 6, 1 + o / 2, '#4a2a1a');
      ctx.restore(); return;
    }
    // tail
    if (k === 'fox') { ell(ctx, -f * 86, -82, 40, 18, col, f * 0.6); ell(ctx, -f * 118, -100, 12, 10, '#fff'); }
    else if (k === 'monkey') { ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-f * 60, -70); ctx.bezierCurveTo(-f * 130, -70, -f * 120, -170, -f * 80, -150); ctx.stroke(); }
    else if (k === 'rabbit') ell(ctx, -f * 66, -66, 14, 14, '#fff');
    else line(ctx, -f * 66, -80, -f * (100 + Math.sin(t * 4) * 8), k === 'cat' ? -150 : -40, k === 'elephant' ? 6 : 8, k === 'lion' ? '#a0621e' : col);
    // legs
    for (const [dx, ph] of [[-44, 1], [-24, -1], [28, -1], [48, 1]]) line(ctx, dx, -50, dx + Math.sin(sw) * 22 * ph, -2, k === 'elephant' ? 26 : 14, col);
    // body
    ell(ctx, 0, -70, 72, 38, col);
    if (k === 'tiger') { ctx.strokeStyle = '#222'; ctx.lineWidth = 6; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 18, -104); ctx.lineTo(i * 18 + 8, -70); ctx.stroke(); } }
    if (k === 'cow') for (const [x, y, r] of [[-30, -78, 16], [14, -60, 12], [40, -86, 10]]) ell(ctx, x, y, r, r * 0.8, '#2b2b2b');
    ell(ctx, f * 22, -46, 34, 12, 'rgba(255,255,255,0.15)');
    // scarf in the character's colour, so two of a kind look different
    ell(ctx, f * 46, -92, 12, 24, a.color, f * 0.5);
    // head
    const hx = f * 74, hy = k === 'elephant' ? -96 : -104;
    if (k === 'lion') ell(ctx, hx, hy, 46, 46, '#a0621e');
    if (k === 'elephant') ell(ctx, hx - f * 22, hy + 4, 30, 40, '#7d8894');
    if (k === 'fox' || k === 'cat' || k === 'tiger') for (const dx of [-16, 16]) { ctx.fillStyle = k === 'tiger' ? '#222' : col; ctx.beginPath(); ctx.moveTo(hx + dx - 11, hy - 20); ctx.lineTo(hx + dx, hy - (k === 'tiger' ? 38 : 50)); ctx.lineTo(hx + dx + 11, hy - 20); ctx.fill(); }
    if (k === 'rabbit') for (const dx of [-10, 10]) { ell(ctx, hx + dx, hy - 54, 10, 34, col); ell(ctx, hx + dx, hy - 54, 5, 24, '#f4b6c2'); }
    if (k === 'monkey' || k === 'dog') for (const dx of [-28, 28]) ell(ctx, hx + dx, hy + (k === 'dog' ? 6 : -4), 11, k === 'dog' ? 20 : 12, k === 'dog' ? '#7a4f28' : '#e0b98b');
    if (k === 'cow') for (const dx of [-22, 22]) line(ctx, hx + dx * 0.6, hy - 22, hx + dx, hy - 40, 7, '#d9c9a3');
    ell(ctx, hx, hy, 32, 30, col);
    if (k === 'monkey') ell(ctx, hx + f * 4, hy + 4, 22, 20, '#e0b98b');
    if (k === 'fox') ell(ctx, hx + f * 18, hy + 10, 18, 12, '#fff');
    if (k === 'elephant') { ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + f * 22, hy + 6); ctx.quadraticCurveTo(hx + f * 50, hy + 50 + (st.talk ? Math.sin(t * 8) * 10 : 0), hx + f * 40, hy + 80); ctx.stroke(); }
    eyes(ctx, hx + f * 8, hy - 8, 11, 4, f, t, FS.hash(a.name), true);
    brows(ctx, hx + f * 8, hy - 20, 11, st);
    if (k !== 'elephant') { ell(ctx, hx + f * 26, hy + 4, 6, 5, '#222'); mouth(ctx, hx + f * 16, hy + 16, 16, st, t); }
    else if (st.talk) ell(ctx, hx + f * 6, hy + 20, 6, 3 + 4 * Math.abs(Math.sin(t * 17)), '#5a1a1a');
    ctx.restore();
  }

  // x,y = feet position. s = scale. st = {face:1|-1, talk, walk, mood}
  FS.drawActor = function (ctx, a, x, y, s, t, st) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, FS.isAnimal(a.kind) ? 80 * (ANIMAL[a.kind].s) : 44, 9, 'rgba(0,0,0,0.18)');
    if (FS.isAnimal(a.kind)) animal(ctx, a, t, st); else human(ctx, a, t, st);
    ctx.restore();
  };
  // Approximate top of the head (for speech bubbles), relative to the feet.
  FS.actorHeight = function (a) {
    if (a.kind === 'crow') return 120 * ANIMAL.crow.s;
    if (FS.isAnimal(a.kind)) return (a.kind === 'rabbit' ? 190 : a.kind === 'tortoise' ? 80 : 150) * ANIMAL[a.kind].s;
    return 270 * (HUMAN[a.kind] || HUMAN.man).h;
  };
})();
