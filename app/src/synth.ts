// The instruments of the audio engine. Every sample is calculated here: no sound files, nothing to pay for, and the same numbers always give the same sound.
export const SR = 44100;
export interface Sound { l: Float32Array; r: Float32Array }
export const sound = (secs: number): Sound => { const n = Math.max(1, Math.ceil(secs * SR)); return { l: new Float32Array(n), r: new Float32Array(n) }; };
export const dice = (seed: number) => { let s = (Math.floor(Math.abs(seed)) * 48271 + 11) % 2147483647 || 1; return () => (s = (s * 48271) % 2147483647) / 2147483647; };
const TAU = Math.PI * 2, clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/** a filter whose pitch may move while it works */
export class Filter { a = 0; b = 0; constructor(public kind: 'low' | 'high' | 'band', public q = 0.8) {}
  run(x: number, f: number) { const g = Math.tan(Math.PI * Math.min(f, SR * 0.45) / SR), k = 1 / this.q, h = 1 / (1 + g * (g + k)), v3 = x - this.b, v1 = h * (this.a + g * v3), v2 = this.b + g * v1; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; return this.kind === 'low' ? v2 : this.kind === 'band' ? v1 * k : x - k * v1 - v2; } }

/** what one note needs: start, pitch in Hz, length, loudness, place from -1 to 1 */
export type Note = (o: Sound, t: number, f: number, d: number, g: number, pan?: number, from?: number) => void;
function each(o: Sound, t: number, secs: number, pan: number, make: (i: number, s: number) => number) {
  const a = Math.round(t * SR), n = Math.min(Math.floor(secs * SR), o.l.length - a), p = (clamp(pan, -1, 1) + 1) * Math.PI / 4, gl = Math.cos(p) * 1.2, gr = Math.sin(p) * 1.2;
  for (let i = 0; i < n; i++) { const v = make(i, i / SR); if (a + i >= 0) { o.l[a + i] += v * gl; o.r[a + i] += v * gr; } }
}
const noise = (seed: number) => { let s = (Math.floor(seed) * 7919 + 1) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 2147483648 - 1; }; };
/** short ends, so that no note clicks */
const soft = (s: number, d: number, up: number, down: number) => Math.min(1, s / up) * clamp((d - s) / down, 0, 1);

/** a string that is plucked: the wave runs round a loop and slowly loses its high tones */
function string(o: Sound, t: number, f: number, d: number, g: number, pan: number, bright: number, ring: number, buzz: number) {
  const len = SR / f - 0.5, n = Math.floor(len), frac = len - n, loop = new Float32Array(n + 1), z = noise(f * 13 + t * 97); let q = 0; for (let i = 0; i <= n; i++) { q += (z() - q) * bright; loop[i] = q; } let m = 0; for (const v of loop) m = Math.max(m, Math.abs(v)); for (let i = 0; i <= n; i++) loop[i] /= m || 1;
  const keep = 0.001 ** (1 / (f * ring)); let p = 0, old = 0, hp = 0; const secs = Math.min(d + 0.25, ring * 1.1);
  each(o, t, secs, pan, (_, s) => { const a = loop[p], nx = p + 1 > n ? 0 : p + 1, b = loop[nx], x = b + (a - b) * frac, y = (x + old) * 0.5 * keep; old = x; loop[p] = y; p = nx; let v = x; if (buzz) { const w = Math.tanh(x * 6) - x * 1.6; hp += (w - hp) * 0.25; v += (w - hp) * buzz * Math.min(1, s * 30 + 0.2); } return v * g * soft(s, secs, 0.001, 0.2); });
}
const saw = (ph: number, dt: number) => { const p = ph % 1; let v = 2 * p - 1; if (p < dt) { const x = p / dt; v -= x + x - x * x - 1; } else if (p > 1 - dt) { const x = (p - 1) / dt; v -= x * x + x + x + 1; } return v; };
const bell = (list: [number, number, number][]): Note => (o, t, f, d, g, pan = 0) => { const top = Math.max(d, ...list.map((x) => x[2])) , live = list.filter(([k]) => f * k < 16000); each(o, t, top, pan, (_, s) => { let v = 0; for (const [k, a, w] of live) if (s < w * 1.3) v += Math.sin(TAU * f * k * s) * a * Math.exp(-5 * s / w); return v * g * soft(s, top, 0.002, 0.05); }); };

export const PLAY: Record<string, Note> = {
  sitar: (o, t, f, d, g, pan = 0) => string(o, t, f, d, g * 0.62, pan, 0.75, 2.6, 0.22),
  veena: (o, t, f, d, g, pan = 0) => string(o, t, f, d, g * 0.8, pan, 0.4, 3.2, 0.09),
  tanpura: (o, t, f, d, g, pan = 0) => string(o, t, f, d, g * 0.5, pan, 0.5, 5.5, 0.3),
  guitar: (o, t, f, d, g, pan = 0) => string(o, t, f, d, g * 0.85, pan, 0.45, 2.6, 0),
  harp: (o, t, f, d, g, pan = 0) => string(o, t, f, d, g * 0.85, pan, 0.28, 2.2, 0),
  /** a bamboo flute; it may slide from the note before */
  flute: (o, t, f, d, g, pan = 0, from) => { const z = noise(t * 131 + f), b = new Filter('band', 3); let ph = 0; each(o, t, d + 0.12, pan, (_, s) => { const k = from ? f * (from / f) ** Math.exp(-s * 22) : f * (1 - 0.03 * Math.exp(-s * 40)), vib = 1 + 0.0065 * Math.sin(TAU * 5.1 * s) * Math.min(1, Math.max(0, s - 0.18) * 4); ph += k * vib / SR; const e = soft(s, d + 0.12, 0.055, 0.12) * (0.92 + 0.08 * Math.sin(TAU * 5.1 * s + 1)); return (Math.sin(TAU * ph) + 0.24 * Math.sin(TAU * ph * 2 + 0.4) + 0.1 * Math.sin(TAU * ph * 3) + b.run(z(), f * 2) * (0.1 + 0.5 * Math.exp(-s * 30))) * e * g * 0.5; }); },
  /** a double reed, bright and nasal */
  shehnai: (o, t, f, d, g, pan = 0, from) => { const a = new Filter('band', 2.2), b = new Filter('band', 2.6), c = new Filter('low', 0.7); let ph = 0; each(o, t, d + 0.08, pan, (_, s) => { const k = (from ? f * (from / f) ** Math.exp(-s * 26) : f * (1 - 0.05 * Math.exp(-s * 35))) * (1 + 0.009 * Math.sin(TAU * 5.6 * s) * Math.min(1, s * 4)); ph += k / SR; const x = saw(ph, k / SR); return c.run(a.run(x, 1250) + b.run(x, 2700) * 0.7 + x * 0.1, 5200) * soft(s, d + 0.08, 0.03, 0.08) * g * 0.75; }); },
  strings: (o, t, f, d, g, pan = 0) => { for (const [k, side] of [[0.9965, -0.5], [1.0035, 0.5], [1.0008, 0]]) { const q = new Filter('low', 0.6), r = (f * 7.13 + k * 31) % 1; let ph = r; each(o, t, d + 0.5, clamp(pan + side, -1, 1), (_, s) => { const h = f * k * (1 + 0.003 * Math.sin(TAU * (4.7 + k) * s)); ph += h / SR; const e = Math.min(1, s / Math.min(0.35, d * 0.4)) * clamp((d + 0.5 - s) / 0.5, 0, 1); return q.run(saw(ph, h / SR), 700 + f * 2.2 + 900 * e) * e * g * 0.24; }); } },
  brass: (o, t, f, d, g, pan = 0) => { const q = new Filter('low', 0.9); let ph = 0, p2 = 0.3; each(o, t, d + 0.15, pan, (_, s) => { const h = f * (1 - 0.02 * Math.exp(-s * 30)); ph += h / SR; p2 += h * 1.004 / SR; const e = soft(s, d + 0.15, 0.06, 0.15); return q.run(saw(ph, h / SR) + saw(p2, h / SR), 300 + 2600 * e * e + f) * e * g * 0.28; }); },
  pad: (o, t, f, d, g, pan = 0) => { for (const [k, side, a] of [[1, -0.6, 1], [1.004, 0.6, 1], [2.002, 0, 0.3], [0.5, 0, 0.5]]) each(o, t, d + 1, clamp(pan + side, -1, 1), (_, s) => Math.sin(TAU * f * k * s + 0.25 * Math.sin(TAU * 0.3 * s)) * Math.min(1, s / 0.8) * clamp((d + 1 - s) / 1, 0, 1) * a * g * 0.2); },
  piano: bell([[1, 0.6, 2.4], [2.001, 0.28, 1.7], [3.005, 0.14, 1.2], [4.012, 0.08, 0.8], [5.02, 0.05, 0.5], [7.06, 0.02, 0.25], [11.3, 0.03, 0.05]]),
  marimba: bell([[1, 0.8, 0.7], [3.98, 0.2, 0.25], [9.2, 0.08, 0.08]]),
  chime: bell([[1, 0.4, 2.4], [2.76, 0.25, 1.6], [5.4, 0.14, 0.9], [8.93, 0.08, 0.5]]),
  bass: (o, t, f, d, g, pan = 0) => each(o, t, d + 0.08, pan, (_, s) => Math.tanh((Math.sin(TAU * f * s) + 0.35 * Math.sin(TAU * f * 2 * s) * Math.exp(-s * 5)) * 1.3) * soft(s, d + 0.08, 0.006, 0.08) * (0.55 + 0.45 * Math.exp(-s * 4)) * g * 0.6),
  synth: (o, t, f, d, g, pan = 0) => { for (const [k, side] of [[0.994, -0.7], [1.006, 0.7], [1, 0]]) { const q = new Filter('low', 1.6); let ph = k * 3.7 % 1; each(o, t, d + 0.1, clamp(pan + side, -1, 1), (_, s) => { ph += f * k / SR; return q.run(saw(ph, f * k / SR), 500 + 5200 * Math.exp(-s * 5)) * soft(s, d + 0.1, 0.004, 0.1) * g * 0.24; }); } },
  drone: (o, t, f, d, g, pan = 0) => { const q = new Filter('low', 0.8), z = noise(f * 3); each(o, t, d, pan, (_, s) => (Math.sin(TAU * f * s) + 0.7 * Math.sin(TAU * f * 1.012 * s) + 0.5 * Math.sin(TAU * f * 1.498 * s) + q.run(z(), 180) * 2.4) * soft(s, d, 1.2, 1.2) * (0.8 + 0.2 * Math.sin(TAU * 0.17 * s)) * g * 0.3); }
};

/** drums; the pitch is given for the tuned ones only */
export type Hit = (o: Sound, t: number, g: number, sa: number) => void;
const skin = (o: Sound, t: number, g: number, pan: number, a: number, b: number, fall: number, len: number, click = 0, over: number[] = []) => { const z = noise(t * 311 + a), q = new Filter('low', 0.7); let ph = 0; each(o, t, len, pan, (_, s) => { ph += (b + (a - b) * Math.exp(-s * fall)) / SR; let v = Math.sin(TAU * ph) * Math.exp(-5 * s / len); for (const [i, k] of over.entries()) v += Math.sin(TAU * ph * k) * (0.5 / (i + 1)) * Math.exp(-(9 + i * 5) * s / len); return (v + q.run(z(), 4200) * click * Math.exp(-s * 160)) * g * soft(s, len, 0.0008, 0.02); }); };
const brush = (o: Sound, t: number, g: number, pan: number, kind: 'low' | 'high' | 'band', f: number, q: number, len: number, up = 0.001) => { const z = noise(t * 577 + f), k = new Filter(kind, q); each(o, t, len, pan, (_, s) => k.run(z(), f) * Math.min(1, s / up) * Math.exp(-5.5 * s / len) * g * soft(s, len, 0.0008, 0.01)); };
export const HIT: Record<string, Hit> = {
  // tabla: the small drum rings in tune, the big one bends
  na: (o, t, g, sa) => { skin(o, t, g * 0.5, 0.25, sa * 2.02, sa * 2, 40, 0.34, 0.8, [2, 3.01, 4.02]); brush(o, t, g * 0.2, 0.25, 'high', 3000, 0.8, 0.03); },
  tin: (o, t, g, sa) => skin(o, t, g * 0.45, 0.25, sa * 2, sa * 2, 30, 0.6, 0.35, [2.01, 3.02]),
  te: (o, t, g) => { skin(o, t, g * 0.3, 0.2, 420, 260, 60, 0.07, 1.4); },
  ge: (o, t, g) => skin(o, t, g * 0.95, -0.25, 74, 104, 9, 0.5, 0.5, [1.6]),
  ke: (o, t, g) => { skin(o, t, g * 0.4, -0.2, 170, 110, 60, 0.07, 1.2); },
  dha: (o, t, g, sa) => { HIT.na(o, t, g, sa); HIT.ge(o, t, g * 0.9, sa); },
  // dhol
  dhum: (o, t, g) => { skin(o, t, g * 1.05, -0.15, 150, 66, 26, 0.36, 0.7, [1.7]); }, tak: (o, t, g) => { skin(o, t, g * 0.4, 0.2, 520, 330, 40, 0.12, 1.4, [1.6, 2.3]); brush(o, t, g * 0.35, 0.2, 'band', 2300, 0.8, 0.07); },
  kick: (o, t, g) => skin(o, t, g * 1.1, 0, 170, 46, 34, 0.32, 0.6), snare: (o, t, g) => { skin(o, t, g * 0.45, 0.05, 260, 180, 30, 0.14); brush(o, t, g * 0.55, 0.05, 'band', 2600, 0.45, 0.2); },
  hat: (o, t, g) => brush(o, t, g * 0.32, 0.3, 'high', 8000, 0.8, 0.055), open: (o, t, g) => brush(o, t, g * 0.3, 0.3, 'high', 7000, 0.8, 0.3), shake: (o, t, g) => brush(o, t, g * 0.25, -0.35, 'band', 6200, 1.2, 0.09, 0.02),
  clap: (o, t, g) => { for (const k of [0, 0.011, 0.024]) brush(o, t + k, g * 0.42, -0.1, 'band', 1500, 1.1, k ? 0.13 : 0.03); },
  taiko: (o, t, g) => { skin(o, t, g * 1.25, 0, 105, 47, 16, 0.95, 0.7, [1.59, 2.14]); brush(o, t, g * 0.25, 0, 'low', 700, 0.7, 0.12); },
  tom: (o, t, g) => skin(o, t, g * 0.8, 0.3, 190, 98, 18, 0.4, 0.5, [1.5]), cymbal: (o, t, g) => { brush(o, t, g * 0.3, -0.3, 'high', 4800, 0.6, 1.9); brush(o, t, g * 0.2, 0.3, 'band', 8800, 0.8, 1.6); },
  manjira: (o, t, g) => PLAY.chime(o, t, 2350, 0.5, g * 0.22, 0.4), heart: (o, t, g) => { skin(o, t, g, 0, 62, 42, 20, 0.24); skin(o, t + 0.24, g * 0.7, 0, 56, 38, 20, 0.24); }, tick: (o, t, g) => skin(o, t, g * 0.22, 0.2, 2100, 1700, 40, 0.03, 0.8)
};
