// The film engine: turns scenes into frames, plays music, reads the story aloud
// and records the canvas into a video file. All in the browser.
(function () {
  const { W, H, GROUND } = FS;
  const FONT = '"Noto Sans Kannada", "Baloo Tamma 2", sans-serif';
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

  FS.timeline = function (film) {
    const segs = [{ type: 'title', dur: 3 }];
    film.scenes.forEach((s, i) => segs.push({ type: 'scene', i, dur: Math.max(2, +s.dur || 5) }));
    segs.push({ type: 'end', dur: 3 });
    let at = 0;
    for (const s of segs) { s.at = at; at += s.dur; }
    return { segs, total: at };
  };

  function lineWindows(scene) {
    const n = scene.lines.length;
    if (!n) return [];
    const span = (scene.dur - 1.2) / n;
    return scene.lines.map((l, i) => ({ ...l, from: 0.8 + i * span, to: 0.8 + i * span + Math.min(span, Math.max(1.8, l.text.length / 9)) }));
  }

  function bubble(ctx, text, x, y) {
    ctx.font = `600 30px ${FONT}`;
    const lines = FS.wrap(ctx, text, 380).slice(0, 4);
    const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 40, h = lines.length * 40 + 26;
    let bx = Math.min(W - w - 16, Math.max(16, x - w / 2)), by = Math.max(12, y - h - 30);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#222'; ctx.lineWidth = 3;
    FS.roundRect(ctx, bx, by, w, h, 22); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 14, by + h - 2); ctx.lineTo(x, by + h + 26); ctx.lineTo(x + 14, by + h - 2); ctx.fill();
    ctx.fillStyle = '#1d1615'; ctx.textBaseline = 'top';
    lines.forEach((l, i) => ctx.fillText(l, bx + 20, by + 14 + i * 40));
  }

  function subtitle(ctx, text, lt, dur) {
    ctx.font = `500 30px ${FONT}`;
    const lines = FS.wrap(ctx, text, 1120);
    const chunks = [];
    for (let i = 0; i < lines.length; i += 2) chunks.push(lines.slice(i, i + 2));
    const k = Math.min(chunks.length - 1, Math.floor((lt / dur) * chunks.length));
    const show = chunks[Math.max(0, k)] || [];
    if (!show.length) return;
    const h = show.length * 40 + 20;
    ctx.fillStyle = 'rgba(0,0,0,0.62)'; FS.roundRect(ctx, 60, H - h - 18, W - 120, h, 14); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
    show.forEach((l, i) => ctx.fillText(l, W / 2, H - h - 12 + i * 40));
    ctx.textAlign = 'left';
  }

  function card(ctx, big, small) {
    ctx.fillStyle = '#7d1118'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 12; i++) ctx.fillRect(i * 120, 0, 60, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f2b632'; ctx.font = `700 84px "Baloo Tamma 2", ${FONT}`;
    FS.wrap(ctx, big, 1100).slice(0, 2).forEach((l, i, a) => ctx.fillText(l, W / 2, H / 2 - 30 - (a.length - 1) * 45 + i * 90));
    ctx.fillStyle = '#fff'; ctx.font = `500 30px ${FONT}`; ctx.fillText(small, W / 2, H / 2 + 90);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  FS.drawScene = function (ctx, film, i, lt, opts = {}) {
    const scene = film.scenes[i], prev = film.scenes[i - 1];
    const cast = id => film.cast.find(c => c.id === id);
    const actors = scene.chars.map(cast).filter(Boolean);
    const z = 1 + 0.05 * (lt / scene.dur);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    FS.drawBackground(ctx, scene, lt, FS.hash(scene.text) + i);
    const wins = lineWindows(scene);
    const speaking = wins.find(w => lt >= w.from && lt < w.to);
    const n = actors.length;
    const spots = actors.map((a, k) => {
      const tx = W * (k + 1) / (n + 1);
      const isNew = !prev || !prev.chars.includes(a.id);
      const p = isNew ? ease(lt / 1.6) : 1;
      const from = tx < W / 2 ? -160 : W + 160;
      const x = from + (tx - from) * p;
      const air = a.kind === 'crow' && (scene.place === 'forest' || scene.place === 'river') ? -170 : 0;
      return { a, x, y: GROUND + 18 + air, walk: p < 1, air };
    });
    const sp = speaking && spots.find(s => s.a.id === speaking.who);
    for (const s of spots) {
      let face = s.x < W / 2 ? 1 : -1;
      if (s.walk) face = s.x < W / 2 ? 1 : -1;
      if (sp && sp !== s) face = sp.x > s.x ? 1 : -1;
      if (sp === s && n > 1) { const other = spots.find(o => o !== s); face = other.x > s.x ? 1 : -1; }
      if (s.air) { ctx.strokeStyle = '#6b4325'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s.x - 140 * face, s.y + 4); ctx.lineTo(s.x + 70 * face, s.y - 2); ctx.stroke(); }
      FS.drawActor(ctx, s.a, s.x, s.y, 1, lt + s.x * 0.001, { face, walk: s.walk, talk: sp === s, mood: scene.mood });
    }
    ctx.restore();
    if (sp) bubble(ctx, speaking.text, sp.x, sp.y - FS.actorHeight(sp.a) * z - 10);
    else if (speaking) bubble(ctx, speaking.text, W / 2, 200);
    if (!opts.noSubs) subtitle(ctx, scene.text, lt, scene.dur);
    const fade = Math.max(0, 1 - lt / 0.4, 1 - (scene.dur - lt) / 0.4);
    if (fade > 0 && !opts.noFade) { ctx.fillStyle = `rgba(0,0,0,${Math.min(1, fade)})`; ctx.fillRect(0, 0, W, H); }
  };

  FS.drawFrame = function (ctx, film, T) {
    const tl = FS.timeline(film);
    const seg = tl.segs.find(s => T < s.at + s.dur) || tl.segs[tl.segs.length - 1];
    const lt = Math.min(seg.dur, T - seg.at);
    ctx.clearRect(0, 0, W, H);
    if (seg.type === 'title') card(ctx, film.title || 'ZKMAP', 'ZKMAP Film Studio');
    else if (seg.type === 'end') card(ctx, FS.isKn(film.title + film.scenes.map(s => s.text).join('')) ? 'ಮುಗಿಯಿತು' : 'The End', film.title || '');
    else FS.drawScene(ctx, film, seg.i, lt);
    return seg;
  };

  // ---- Music (generated, no files) ----
  const SCALES = { calm: [0, 2, 4, 7, 9], happy: [0, 2, 4, 7, 9, 12], sad: [0, 3, 5, 7, 10], angry: [0, 1, 5, 7, 8], scared: [0, 1, 6, 7, 11] };
  class Music {
    constructor() { this.ac = null; }
    ensure() {
      if (this.ac) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ac = new AC();
      this.master = this.ac.createGain(); this.master.gain.value = 0.22;
      this.master.connect(this.ac.destination);
      this.dest = this.ac.createMediaStreamDestination ? this.ac.createMediaStreamDestination() : null;
      if (this.dest) this.master.connect(this.dest);
    }
    note(freq, at, len, type, vol) {
      const o = this.ac.createOscillator(), g = this.ac.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      o.connect(g); g.connect(this.master); o.start(at); o.stop(at + len + 0.05);
    }
    start(getMood) {
      this.ensure(); if (!this.ac) return;
      this.ac.resume();
      let next = this.ac.currentTime + 0.1, step = 0;
      const r = FS.rng(42);
      this.timer = setInterval(() => {
        while (next < this.ac.currentTime + 0.4) {
          const mood = getMood() || 'calm';
          const sc = SCALES[mood] || SCALES.calm, base = mood === 'sad' || mood === 'scared' ? 196 : 262;
          const beat = mood === 'happy' ? 0.3 : mood === 'sad' ? 0.6 : 0.42;
          const deg = sc[Math.floor(r() * sc.length)];
          if (r() > 0.18) this.note(base * Math.pow(2, deg / 12), next, beat * 1.8, 'triangle', 0.5);
          if (step % 8 === 0) this.note(base / 2 * Math.pow(2, sc[0] / 12), next, beat * 8, 'sine', 0.35);
          if (step % 8 === 4) this.note(base / 2 * Math.pow(2, sc[2 % sc.length] / 12), next, beat * 4, 'sine', 0.25);
          next += beat; step++;
        }
      }, 120);
    }
    stop() { clearInterval(this.timer); this.timer = null; }
  }

  // ---- Narration with the browser's built-in voices ----
  function pickVoice(text) {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    if (FS.isKn(text)) return vs.find(v => /^kn/i.test(v.lang)) || null;
    return vs.find(v => /^en-IN/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  FS.voiceStatus = function (film) {
    if (!window.speechSynthesis) return 'none';
    const sample = film.scenes.map(s => s.text).join(' ');
    return pickVoice(sample) ? 'ok' : (FS.isKn(sample) ? 'no-kannada' : 'none');
  };
  function speak(text) {
    if (!window.speechSynthesis) return;
    const v = pickVoice(text);
    if (!v) return;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v; u.lang = v.lang; u.rate = 0.95;
    speechSynthesis.speak(u);
  }

  FS.Engine = class {
    constructor(canvas) { this.cv = canvas; this.ctx = canvas.getContext('2d'); this.music = new Music(); this.T = 0; this.playing = false; }
    setFilm(f) { this.film = f; if (!this.playing) this.draw(this.T); }
    draw(T) { this.T = T; return FS.drawFrame(this.ctx, this.film, T); }
    total() { return FS.timeline(this.film).total; }
    play({ music = true, voice = true, record = false, from = 0 } = {}) {
      this.stop();
      this.playing = true; this.spoken = -1; this.seg = null;
      const start = performance.now() - from * 1000;
      if (music || record) {
        this.music.ensure();
        if (music) this.music.start(() => this.seg && this.seg.type === 'scene' ? this.film.scenes[this.seg.i].mood : 'calm');
      }
      if (record) this.startRecording();
      const tick = () => {
        if (!this.playing) return;
        const T = (performance.now() - start) / 1000;
        if (T >= this.total()) { this.finish(); return; }
        this.seg = this.draw(T);
        if (voice && this.seg.type === 'scene' && this.spoken !== this.seg.i) { this.spoken = this.seg.i; window.speechSynthesis && speechSynthesis.cancel(); speak(this.film.scenes[this.seg.i].text); }
        this.onTick && this.onTick(T, this.seg);
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }
    finish() {
      this.draw(this.total() - 0.01);
      this.stop();
      this.onTick && this.onTick(this.total(), null);
      this.onEnd && this.onEnd();
    }
    stop() {
      this.playing = false; cancelAnimationFrame(this.raf);
      this.music.stop();
      if (window.speechSynthesis) speechSynthesis.cancel();
      if (this.rec && this.rec.state !== 'inactive') this.rec.stop();
    }
    startRecording() {
      const stream = this.cv.captureStream(30);
      const d = this.music.dest;
      if (d && d.stream.getAudioTracks()[0]) stream.addTrack(d.stream.getAudioTracks()[0]);
      const types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
      const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
      const chunks = [];
      this.rec = new MediaRecorder(stream, type ? { mimeType: type, videoBitsPerSecond: 5e6 } : undefined);
      this.rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      this.rec.onstop = () => {
        const mime = this.rec.mimeType || type || 'video/webm';
        const blob = new Blob(chunks, { type: mime });
        this.onRecorded && this.onRecorded(blob, /mp4/.test(mime) ? 'mp4' : 'webm');
      };
      this.rec.start(500);
    }
  };
})();
