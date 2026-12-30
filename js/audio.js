// ಧ್ವನಿ (eSpeak NG, browser ಒಳಗೇ), ಸಂಗೀತ ಮತ್ತು ಶಬ್ದ effects. ಎಲ್ಲವೂ ಉಚಿತ.
let engine = null;
const cache = new Map();
export async function loadVoice() {
  if (!engine) engine = (async () => {
    const [m, d] = await Promise.all([import('../lib/espeak-ng.js'), import('../lib/voice-data.js')]);
    const bin = atob(d.default), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const mod = await m.default({ getPreloadedPackage: () => u.buffer }); return new mod.eSpeakNGWorker();
  })();
  return engine;
}
export async function speak(text, voice, pitch, rate) {
  const key = [text, voice, pitch, rate].join('|'); if (cache.has(key)) return cache.get(key);
  const w = await loadVoice(), parts = []; w.set_voice(voice); w.set_pitch(pitch); w.set_rate(rate); w.set_range(62);
  w.synthesize(text.replace(/["“”‘’*_#]/g, ' '), (a) => { if (a && a.length) parts.push(Int16Array.from(a)); return 0; });
  const n = parts.reduce((s, p) => s + p.length, 0), out = new Float32Array(n); let o = 0; for (const p of parts) { for (let i = 0; i < p.length; i++) out[o + i] = p[i] / 32768; o += p.length; }
  const clip = { data: trim(out), sr: 22050 }; cache.set(key, clip); return clip;
}
export function trim(d) { let a = 0, b = d.length; while (a < b && Math.abs(d[a]) < 0.012) a++; while (b > a && Math.abs(d[b - 1]) < 0.012) b--; return d.slice(Math.max(0, a - 400), Math.min(d.length, b + 900)); }
export function envelope(clip) { const st = clip.sr / 24, out = []; let mx = 0.001; for (let i = 0; i < clip.data.length; i += st) { let s = 0, n = 0; for (let j = Math.floor(i); j < Math.min(clip.data.length, i + st); j += 3) { s += clip.data[j] ** 2; n++; } const v = Math.sqrt(s / Math.max(1, n)); out.push(v); mx = Math.max(mx, v); } return out.map((v) => Math.min(1, (v / mx) * 1.15)); }

const RAGA = { calm: [0, 2, 4, 7, 9], happy: [0, 2, 4, 7, 9], sad: [0, 2, 3, 7, 9], scared: [0, 1, 4, 7, 8], angry: [0, 1, 4, 7, 8], wow: [0, 4, 5, 9, 11] };
const hz = (n) => 146.83 * 2 ** (n / 12);
export async function mixFilm(film, opt) {
  const total = film.total, SR = 44100, ctx = new OfflineAudioContext(2, Math.ceil(total * SR), SR), out = ctx.createDynamicsCompressor(); out.threshold.value = -10; out.ratio.value = 4; out.connect(ctx.destination);
  const noise = ctx.createBuffer(1, SR * 2, SR), nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const music = ctx.createGain(); music.gain.value = 0; music.connect(out);
  const vol = opt.music === 'none' ? 0 : opt.musicVol;
  for (const it of film.items) {
    if (it.clip) { const b = ctx.createBuffer(1, it.clip.data.length, it.clip.sr); b.copyToChannel(it.clip.data, 0); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = it.clip.own ? 1.15 : 0.95; s.connect(g).connect(out); s.start(it.t + it.lead); }
    const v = vol * (it.clip ? 0.42 : 1); music.gain.setTargetAtTime(v, Math.max(0, it.t - 0.1), 0.25);
  }
  if (vol > 0) {
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const tone = (f, t, d, g, type) => { if (t >= total) return; const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + 0.012); a.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(a).connect(music); o.start(t); o.stop(t + d + 0.02); };
    const drum = (t, f, g) => { if (t >= total) return; const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.06); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.001, t + 0.24); o.connect(a).connect(music); o.start(t); o.stop(t + 0.26); };
    let t = 0, step = 0, deg = 5; // plucked melody in a raga that follows the mood
    while (t < total) {
      const it = film.items.find((x) => t < x.t + x.d) || film.items.at(-1), emo = opt.music !== 'auto' ? opt.music : it.beat ? it.beat.emo : 'happy', sc = RAGA[emo] || RAGA.calm, beat = { happy: 0.3, wow: 0.34, angry: 0.26, scared: 0.42, sad: 0.6, calm: 0.44 }[emo] || 0.4;
      if (step % 8 === 0) { tone(hz(-12), t, 3.4, 0.1, 'triangle'); tone(hz(-5), t + beat, 3, 0.06, 'triangle'); tone(hz(0), t + beat * 2, 3, 0.05, 'triangle'); }
      if (rnd() < (emo === 'sad' || emo === 'scared' ? 0.6 : 0.78)) { deg = Math.max(2, Math.min(12, deg + Math.floor(rnd() * 5) - 2)); const f = hz(12 * Math.floor(deg / 5) + sc[deg % 5]); tone(f, t, 1.1, 0.13, 'triangle'); tone(f * 2, t, 0.5, 0.045, 'sine'); tone(f * 3, t, 0.22, 0.02, 'sine'); }
      if (emo === 'happy' || emo === 'angry' || emo === 'wow') { if (step % 4 === 0) drum(t, emo === 'angry' ? 58 : 84, 0.3); if (step % 4 === 2 || step % 8 === 7) drum(t, 190, 0.13); }
      t += beat; step++;
    }
  }
  if (opt.sfx) for (const s of film.spans) {
    const loop = (type, f, q, g) => { const n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), a = ctx.createGain(); n.buffer = noise; n.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; a.gain.setValueAtTime(0, s.a); a.gain.linearRampToValueAtTime(g, s.a + 0.5); a.gain.setValueAtTime(g, Math.max(s.a + 0.5, s.b - 0.4)); a.gain.linearRampToValueAtTime(0, s.b); n.connect(fl).connect(a).connect(out); n.start(s.a); n.stop(s.b); return fl; };
    if (s.fx === 'rain' || s.fx === 'storm') loop('highpass', 1600, 0.4, 0.045);
    if (s.fx === 'wind' || s.fx === 'snow') { const f = loop('bandpass', 420, 1.4, 0.13); for (let t = s.a; t < s.b; t += 1.3) f.frequency.setTargetAtTime(300 + Math.random() * 500, t, 0.5); }
    if (s.fx === 'fire') loop('bandpass', 900, 0.5, 0.06); if (s.time === 'night' && !['home', 'palace'].includes(s.bg)) for (let t = s.a + 0.4; t < s.b - 0.3; t += 0.9) for (let k = 0; k < 3; k++) { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = 4300; a.gain.setValueAtTime(0, t + k * 0.07); a.gain.linearRampToValueAtTime(0.012, t + k * 0.07 + 0.015); a.gain.linearRampToValueAtTime(0, t + k * 0.07 + 0.05); o.connect(a).connect(out); o.start(t + k * 0.07); o.stop(t + k * 0.07 + 0.06); }
    if (s.fx === 'storm') for (let t = Math.ceil(s.a / 3.2) * 3.2; t < s.b - 1.5; t += 3.2) { const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain(); n.buffer = noise; n.loop = true; f.type = 'lowpass'; f.frequency.value = 170; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(0.6, t + 0.15); a.gain.exponentialRampToValueAtTime(0.002, t + 2); n.connect(f).connect(a).connect(out); n.start(t); n.stop(t + 2.1); }
  }
  return ctx.startRendering();
}
