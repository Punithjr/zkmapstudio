// 4D effects: moments that shake the camera, sound deep, mark the glass of the camera and, on a phone, vibrate.
// Everything follows from the plan and the time, so the preview and the MP4 are the same.
import type { Plan } from './film';

export const LEVELS: Record<string, string> = { none: 'ಬೇಡ', soft: 'ಹಗುರ', strong: 'ಬಲವಾಗಿ' };
export const JOLTS: Record<string, string> = { none: 'ಇಲ್ಲ', hit: 'ಹೊಡೆತ', blast: 'ಸ್ಫೋಟ', quake: 'ಭೂಕಂಪ', heart: 'ಎದೆಬಡಿತ' };
const FORCE: Record<string, number> = { none: 0, soft: 0.75, strong: 1.4 };
export interface Cue { t: number; d: number; kind: string }

const made = new WeakMap<Plan, Cue[]>();
/** the moments of a film in order; thunder falls exactly where js/audio.js and world.ts put it */
export function cues(p: Plan): Cue[] {
  const old = made.get(p); if (old) return old; const o: Cue[] = [];
  if (p.film.four !== 'none') {
    for (const x of p.parts) if (x.scene.fx === 'storm') for (let t = Math.ceil(x.a / 3.2) * 3.2; t < x.b - 1.5; t += 3.2) o.push({ t, d: 1.3, kind: 'thunder' });
    for (const s of p.shots) if (s.line.jolt !== 'none') { const t = s.a + Math.max(0.1, s.lead - 0.25), left = s.a + s.d - t; if (s.line.jolt === 'heart') for (let q = t; q < s.a + s.d - 0.5; q += 0.9) o.push({ t: q, d: 0.5, kind: 'heart' }); else o.push({ t, d: s.line.jolt === 'quake' ? left : Math.min(left, s.line.jolt === 'blast' ? 1.8 : 0.6), kind: s.line.jolt }); }
  }
  o.sort((a, b) => a.t - b.t); made.set(p, o); return o;
}
const SIZE: Record<string, number> = { thunder: 0.5, hit: 1, blast: 1.6, quake: 1.1, heart: 0 };
/** how hard one moment is felt at time t, 0 to about 1.5 */
function power(c: Cue, t: number) { const u = t - c.t; if (u < 0 || u > c.d) return 0; return SIZE[c.kind] * (c.kind === 'quake' ? Math.min(1, u / 0.35, (c.d - u) / 0.5) * (0.75 + 0.25 * Math.sin(u * 5.3)) : (1 - u / c.d) ** 2); }
/** camera shift in metres (x, y) and roll in radians */
export function shake(p: Plan, t: number): [number, number, number] {
  let k = 0; for (const c of cues(p)) k = Math.max(k, power(c, t)); k *= FORCE[p.film.four]; if (!k) return [0, 0, 0];
  return [k * 0.045 * (Math.sin(t * 47) + 0.6 * Math.sin(t * 71 + 2)), k * 0.05 * (Math.sin(t * 53 + 1) + 0.6 * Math.sin(t * 83)), k * 0.012 * Math.sin(t * 41 + 0.5)];
}

const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** what lands on the glass: rain drops, frost, a burst of light, a beating dark edge */
export function glass(g: CanvasRenderingContext2D, w: number, h: number, p: Plan, t: number, dry: boolean, calm: boolean) {
  const part = p.parts.find((x) => t < x.b) || p.parts[p.parts.length - 1], F = FORCE[p.film.four]; if (!F || !part) return; const fx = part.scene.fx, m = Math.min(w, h); g.save();
  if (!dry && (fx === 'rain' || fx === 'storm')) {
    const n = Math.round((fx === 'storm' ? 34 : 22) * (0.5 + F * 0.5));
    for (let i = 0; i < n; i++) {
      const life = 2.6 + rnd(i) * 3, q = t / life + rnd(i + 50), turn = Math.floor(q), u = q - turn, s = i * 13.7 + turn * 3.1, r = m * (0.008 + 0.022 * rnd(s + 1) ** 2), x = rnd(s + 2) * w, y = rnd(s + 3) * h * 0.95 + (r > m * 0.016 ? Math.max(0, u - 0.45) ** 2 * h * 0.7 : 0), a = Math.min(1, u * 14) * Math.min(1, (1 - u) * 4);
      g.globalAlpha = a; const k = g.createRadialGradient(x - r * 0.2, y + r * 0.35, r * 0.1, x, y, r); k.addColorStop(0, 'rgba(255,255,255,.62)'); k.addColorStop(0.65, 'rgba(200,218,238,.24)'); k.addColorStop(0.92, 'rgba(15,25,40,.55)'); k.addColorStop(1, 'rgba(15,25,40,0)'); g.fillStyle = k; g.beginPath(); g.ellipse(x, y, r, r * 1.18, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.45, r * 0.15, 0, 7); g.fill();
    }
  }
  const edge = (c: string, a: number, from: number) => { const k = g.createRadialGradient(w / 2, h / 2, Math.hypot(w, h) * from, w / 2, h / 2, Math.hypot(w, h) * 0.56); k.addColorStop(0, `rgba(${c},0)`); k.addColorStop(1, `rgba(${c},${a})`); g.globalAlpha = 1; g.fillStyle = k; g.fillRect(0, 0, w, h); };
  if (!dry && fx === 'snow') edge('235,244,255', Math.min(0.85, 0.75 * F) * Math.min(1, (t - part.a) / 3), 0.33);
  for (const c of cues(p)) { const u = t - c.t; if (u < 0 || u > c.d) continue; if (c.kind === 'heart') edge('90,0,12', 0.85 * Math.min(1, F) * Math.sin(Math.min(1, u / 0.45) * Math.PI), 0.16); else if (c.kind === 'quake') edge('70,48,28', 0.45 * Math.min(1, power(c, t)), 0.28); else if (c.kind === 'blast' && !calm && u < 0.7) { g.globalAlpha = 0.8 * Math.min(1, F) * (1 - u / 0.7) ** 2; g.fillStyle = '#fff0d0'; g.fillRect(0, 0, w, h); } }
  g.restore();
}

/** adds the deep sounds of the moments to the finished mix */
export async function deepen(buf: AudioBuffer, p: Plan): Promise<AudioBuffer> {
  const l = cues(p), F = FORCE[p.film.four]; if (!l.length || !p.film.sfx) return buf; const x = new OfflineAudioContext(2, buf.length, buf.sampleRate), out = x.createDynamicsCompressor(); out.threshold.value = -8; out.ratio.value = 12; out.attack.value = 0.002; out.connect(x.destination); const s = x.createBufferSource(); s.buffer = buf; s.connect(out); s.start();
  const noise = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd(i) * 2 - 1;
  const thump = (t: number, f0: number, f1: number, len: number, g: number) => { const o = x.createOscillator(), a = x.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * 0.6); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + 0.008); a.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(a).connect(out); o.start(t); o.stop(t + len); };
  const rush = (t: number, f0: number, f1: number, len: number, g: number, hold = false) => { const n = x.createBufferSource(), f = x.createBiquadFilter(), a = x.createGain(); n.buffer = noise; n.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + (hold ? 0.35 : 0.01)); if (hold) a.gain.setValueAtTime(g, Math.max(t + 0.35, t + len - 0.5)); a.gain.exponentialRampToValueAtTime(0.001, t + len); n.connect(f).connect(a).connect(out); n.start(t); n.stop(t + len); };
  for (const c of l) { const k = Math.min(1, 0.4 + F * 0.5); if (c.kind === 'thunder') thump(c.t, 70, 32, 1.3, 0.5 * k); else if (c.kind === 'hit') { thump(c.t, 150, 45, 0.4, 0.9 * k); rush(c.t, 2600, 200, 0.18, 0.5 * k); } else if (c.kind === 'blast') { thump(c.t, 110, 26, 1.7, 1 * k); rush(c.t, 4200, 90, 1.8, 0.9 * k); } else if (c.kind === 'quake') { rush(c.t, 130, 90, c.d, 1.3 * k, true); thump(c.t, 48, 30, Math.min(2, c.d), 0.5 * k); } else { thump(c.t, 68, 42, 0.16, 0.85 * k); thump(c.t + 0.24, 58, 38, 0.2, 0.6 * k); } }
  return x.startRendering();
}
/** what a phone does at a moment */
export function buzz(c: Cue, level: string): number[] { const k = level === 'strong' ? 1.5 : 1, n = (x: number) => Math.round(x * k); return c.kind === 'heart' ? [n(50), 150, n(40)] : c.kind === 'hit' ? [n(140)] : c.kind === 'blast' ? [n(320), 60, n(160), 80, n(80)] : c.kind === 'quake' ? Array.from({ length: Math.min(60, Math.floor(c.d / 0.16)) * 2 - 1 }, (_, i) => (i % 2 ? 50 : 110)) : [n(180), 70, n(90)]; }
