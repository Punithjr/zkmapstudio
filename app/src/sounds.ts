// The sound of work and war, in step with the picture: a stroke is heard when the tool lands. All made here; no sound files are needed.
import type { Film, Line } from './film';

/** length of one round, where in it the stroke lands (see work() in jobs.ts) */
const BEAT: Record<string, [number, number]> = { sword: [1.5, 0.52], bow: [2.6, 0.7], spear: [1.3, 0.43], punch: [0.9, 0.5], dig: [1.9, 0.62], chop: [1.7, 0.61], hammer: [0.85, 0.69], cut: [Math.PI / 7, 0], sweep: [Math.PI / 3.4, 0.1], drum: [Math.PI / 10, 0.5], clap: [2 * Math.PI / 9, 0.5], cheer: [2.4, 0.1], cry: [1.5, 0.2], blaze: [2.8, 0.3], bolt: [2.4, 0.32], laser: [2.6, 0.26], guard: [2.4, 0], charge: [1.6, 0], force: [2.2, 0], soar: [1.4, 0], dash: [0.5, 0], holo: [1.3, 0.3] };
export interface Stroke { t: number; kind: string; loud: number }
export function strokes(f: Film, p: Line): Stroke[] {
  const o: Stroke[] = []; for (const it of p.items) { const from = p.spans[it.si].a; it.scene.on.forEach((q, i) => { const m = it.shot.acts[q.id]?.move || '', b = BEAT[m]; if (!b || f.cast.find((a) => a.id === q.id)?.kind !== 'man') return; const shift = (i + 1) * 1.37; for (let n = Math.ceil((it.t - from + shift) / b[0] - b[1]); ; n++) { const t = from + (n + b[1]) * b[0] - shift; if (t >= it.t + it.d - 0.05) break; if (t >= Math.max(0, it.t + 0.1)) o.push({ t, kind: m, loud: it.shot.text ? 0.45 : 0.8 }); } }); }
  return o.sort((a, b) => a.t - b.t).slice(0, 1200);
}
const rnd = (n: number) => { const x = Math.sin(n * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };
export async function working(buf: AudioBuffer, f: Film, p: Line): Promise<AudioBuffer> {
  const l = f.sfx ? strokes(f, p) : []; if (!l.length) return buf; const x = new OfflineAudioContext(2, buf.length, buf.sampleRate), out = x.createDynamicsCompressor(); out.threshold.value = -8; out.ratio.value = 10; out.attack.value = 0.002; out.connect(x.destination); const s = x.createBufferSource(); s.buffer = buf; s.connect(out); s.start();
  const noise = x.createBuffer(1, x.sampleRate, x.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd(i) * 2 - 1;
  const tone = (t: number, a: number, b: number, len: number, g: number, type: OscillatorType = 'sine') => { const o = x.createOscillator(), v = x.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.004); v.gain.exponentialRampToValueAtTime(0.0006, t + len); o.connect(v).connect(out); o.start(t); o.stop(t + len); };
  const hiss = (t: number, type: BiquadFilterType, a: number, b: number, len: number, g: number, q = 0.8, rise = 0.004) => { const n = x.createBufferSource(), k = x.createBiquadFilter(), v = x.createGain(); n.buffer = noise; n.loop = true; k.type = type; k.Q.value = q; k.frequency.setValueAtTime(a, t); k.frequency.exponentialRampToValueAtTime(b, t + len); v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + rise); v.gain.exponentialRampToValueAtTime(0.0006, t + len); n.connect(k).connect(v).connect(out); n.start(t, rnd(t) * 0.5); n.stop(t + len); };
  const ring = (t: number, hz: number, len: number, g: number) => [1, 1.51, 2.37, 3.3].forEach((k, i) => tone(t, hz * k, hz * k * 0.995, len / (1 + i * 0.5), g / (1 + i)));
  l.forEach(({ t, kind, loud: g }, i) => {
    const v = 0.9 + 0.2 * rnd(i);
    if (kind === 'sword') { ring(t, 1450 * v, 0.7, 0.13 * g); hiss(t, 'highpass', 5000, 3000, 0.09, 0.25 * g); } else if (kind === 'bow') { tone(t, 210, 120, 0.22, 0.3 * g, 'triangle'); hiss(t, 'bandpass', 2600, 700, 0.4, 0.22 * g, 1.5); } else if (kind === 'spear') hiss(t - 0.08, 'bandpass', 700, 1900, 0.24, 0.3 * g, 1.2, 0.08);
    else if (kind === 'punch') { tone(t, 150, 60, 0.13, 0.5 * g); hiss(t, 'lowpass', 1800, 400, 0.07, 0.4 * g); } else if (kind === 'dig') { tone(t, 120, 60, 0.14, 0.4 * g); hiss(t, 'lowpass', 1500, 500, 0.24, 0.45 * g); } else if (kind === 'chop') { tone(t, 330 * v, 160, 0.12, 0.5 * g, 'triangle'); hiss(t, 'bandpass', 1500, 700, 0.09, 0.5 * g); }
    else if (kind === 'hammer') { ring(t, 1050 * v, 0.5, 0.17 * g); tone(t, 300, 180, 0.06, 0.3 * g); } else if (kind === 'cut') { tone(t, 420 * v, 230, 0.05, 0.22 * g, 'triangle'); } else if (kind === 'sweep') hiss(t, 'bandpass', 2600, 1700, 0.55, 0.12 * g, 0.7, 0.2);
    else if (kind === 'drum') { if (i % 2) tone(t, 190, 95, 0.22, 0.45 * g); else { tone(t, 330, 210, 0.1, 0.25 * g); hiss(t, 'highpass', 2500, 2500, 0.03, 0.1 * g); } } else if (kind === 'clap') { hiss(t, 'bandpass', 1500 * v, 1100, 0.08, 0.6 * g, 1); hiss(t + 0.012, 'bandpass', 2300, 1500, 0.06, 0.4 * g, 1); }
    else if (kind === 'blaze') { hiss(t, 'lowpass', 300, 1500, 1.7, 0.75 * g, 0.7, 0.12); tone(t, 95, 45, 1.2, 0.35 * g); } else if (kind === 'bolt') { for (let k = 0; k < 9; k++) hiss(t + k * 0.1 + 0.03 * rnd(i + k), 'bandpass', 3800 * v, 1300, 0.09, 0.42 * g, 1.2); tone(t, 90, 62, 0.95, 0.28 * g, 'sawtooth'); } else if (kind === 'laser') { tone(t, 1500, 700, 0.3, 0.2 * g, 'sawtooth'); tone(t + 0.1, 620, 560, 1.3, 0.12 * g, 'square'); hiss(t + 0.15, 'highpass', 4200, 5200, 1.2, 0.1 * g); }
    else if (kind === 'guard') { tone(t, 196, 208, 2.2, 0.1 * g); tone(t, 392, 400, 2, 0.05 * g); } else if (kind === 'charge') { tone(t, 70, 260, 1.5, 0.2 * g, 'triangle'); hiss(t, 'bandpass', 400, 2200, 1.5, 0.16 * g, 1.5, 0.5); } else if (kind === 'force') { tone(t, 130, 150, 2, 0.16 * g); tone(t, 660, 620, 1.9, 0.03 * g); }
    else if (kind === 'soar') hiss(t, 'bandpass', 500, 900, 1.5, 0.26 * g, 0.8, 0.5); else if (kind === 'dash') { hiss(t, 'bandpass', 900, 2400, 0.4, 0.3 * g, 1.2, 0.1); tone(t, 110, 90, 0.4, 0.1 * g, 'sawtooth'); } else if (kind === 'holo') { tone(t, 1250 * v, 1300 * v, 0.09, 0.06 * g); tone(t + 0.11, 1700 * v, 1700 * v, 0.12, 0.05 * g); }
    else if (kind === 'cheer') for (let k = 0; k < 5; k++) hiss(t + k * 0.05, 'bandpass', 480 + k * 170, 620 + k * 190, 1.5, 0.12 * g, 6, 0.3); else if (kind === 'cry') hiss(t, 'bandpass', 900, 620, 0.35, 0.1 * g, 3, 0.12);
  });
  return x.startRendering();
}
/** changes when any stroke changes */
export const beatKey = (f: Film) => f.scenes.map((s) => s.on.map((o) => o.id).join() + s.shots.map((k) => Object.entries(k.acts).map(([i, a]) => i + a.move).join()).join(';')).join('|');
