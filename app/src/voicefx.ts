// What can be done to a voice: noise taken away, pitch moved without changing the speed, and special voices.
import { Filter, SR } from './synth';
const TAU = Math.PI * 2;

/** in place; n is a power of two */
export function fft(re: Float32Array, im: Float32Array, back = false) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let s = 2; s <= n; s <<= 1) { const a = (back ? TAU : -TAU) / s, h = s >> 1; for (let k = 0; k < h; k++) { const wr = Math.cos(a * k), wi = Math.sin(a * k); for (let i = k; i < n; i += s) { const j = i + h, xr = re[j] * wr - im[j] * wi, xi = re[j] * wi + im[j] * wr; re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi; } } }
  if (back) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
/** steady noise (a fan, hum, hiss) is learnt from the quietest moments and taken away */
export function clean(x: Float32Array): Float32Array {
  const N = 1024, H = 256, half = N / 2 + 1, frames = Math.ceil(x.length / H) + 3; if (x.length < N * 4) return x;
  const win = Float32Array.from({ length: N }, (_, i) => Math.sqrt(0.5 - 0.5 * Math.cos(TAU * i / N))), mags = new Float32Array(frames * half), re = new Float32Array(N), im = new Float32Array(N);
  const load = (f: number) => { const a = (f - 3) * H; for (let i = 0; i < N; i++) { const v = a + i; re[i] = v >= 0 && v < x.length ? x[v] * win[i] : 0; im[i] = 0; } fft(re, im); };
  for (let f = 0; f < frames; f++) { load(f); for (let k = 0; k < half; k++) mags[f * half + k] = Math.hypot(re[k], im[k]); }
  // the frames with the least sound tell what the noise is; a recording without quiet moments is left almost as it is
  const loud = Array.from({ length: frames - 6 }, (_, f) => { let s = 0; for (let k = 2; k < half; k++) s += mags[(f + 3) * half + k] ** 2; return [s, f + 3]; }).sort((a, b) => a[0] - b[0]), calm = loud.slice(0, Math.max(4, Math.floor(loud.length * 0.12))).filter(([s]) => s > 0), floor = new Float32Array(half); if (!calm.length) return x; for (const [, f] of calm) for (let k = 0; k < half; k++) floor[k] += mags[f * half + k] / calm.length;
  const out = new Float32Array(x.length), gain = new Float32Array(half).fill(1), g = new Float32Array(half);
  for (let f = 0; f < frames; f++) {
    load(f); for (let k = 0; k < half; k++) { const m = mags[f * half + k], w = Math.max(0.06, 1 - (2.1 * floor[k] / (m || 1e-9)) ** 1.5); g[k] = Math.min(1, Number.isFinite(w) ? w : 0.06); }
    for (let k = 0; k < half; k++) { const near = (g[Math.max(0, k - 1)] + g[k] * 2 + g[Math.min(half - 1, k + 1)]) / 4; gain[k] += (near - gain[k]) * (near > gain[k] ? 0.75 : 0.25); re[k] *= gain[k]; im[k] *= gain[k]; if (k && k < half - 1) { re[N - k] = re[k]; im[N - k] = -im[k]; } }
    fft(re, im, true); const a = (f - 3) * H; for (let i = 0; i < N; i++) { const v = a + i; if (v >= 0 && v < out.length) out[v] += re[i] * win[i] * 0.5; }
  }
  return out;
}
export function resample(x: Float32Array, step: number): Float32Array { const n = Math.floor(x.length / step), o = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * step, a = Math.floor(p), f = p - a, y0 = x[a - 1] || 0, y1 = x[a] || 0, y2 = x[a + 1] || 0, y3 = x[a + 2] || 0, c = (y2 - y0) / 2, v = y1 - y2, w = c + v, q = w + v + (y3 - y1) / 2; o[i] = ((q * f - (w + q)) * f + c) * f + y1; } return o; }
/** longer or shorter with the same pitch: pieces are laid over each other where they fit best */
export function stretch(x: Float32Array, k: number): Float32Array {
  const W = 1536, H = W / 2, look = 420; if (Math.abs(k - 1) < 0.01 || x.length < W * 2) return x; const o = new Float32Array(Math.floor(x.length * k)), w = Float32Array.from({ length: W }, (_, i) => 0.5 - 0.5 * Math.cos(TAU * i / W)); let last = 0;
  for (let out = 0; out < o.length; out += H) { const want = Math.round(out / k); let at = want; if (out) { const ref = last + H; let best = -Infinity; for (let s = -look; s <= look; s += 3) { const p = want + s; if (p < 0 || p + W > x.length) continue; let c = 0, e = 1e-6; for (let i = 0; i < H; i += 4) { const v = x[p + i]; c += v * (x[ref + i] || 0); e += v * v; } c /= Math.sqrt(e); if (c > best) { best = c; at = p; } } } for (let i = 0; i < W && out + i < o.length; i++) o[out + i] += (x[at + i] || 0) * (out || i >= H ? w[i] : 1); last = at; }
  return o;
}
export const pitch = (x: Float32Array, half: number) => (Math.abs(half) < 0.05 ? x : resample(stretch(x, 2 ** (half / 12)), 2 ** (half / 12)));

export const VOICEFX: Record<string, string> = { none: 'ಇದ್ದಂತೆ', deep: 'ಗಂಭೀರ', child: 'ಮಗು', giant: 'ರಾಕ್ಷಸ', divine: 'ದೈವವಾಣಿ', robot: 'ರೋಬೋಟ್', phone: 'ಫೋನ್', radio: 'ಹಳೆಯ ರೇಡಿಯೋ', cave: 'ಗುಹೆ', dream: 'ಕನಸು', ghost: 'ಭೂತ', tiny: 'ಪುಟ್ಟ ಪ್ರಾಣಿ' };
const add = (a: Float32Array, b: Float32Array, g: number, late = 0) => { const n = Math.floor(late * SR), o = new Float32Array(Math.max(a.length, b.length + n)); o.set(a); for (let i = 0; i < b.length; i++) o[i + n] += b[i] * g; return o; };
const pass = (x: Float32Array, lo: number, hi: number, drive = 1) => { const a = new Filter('high', 0.9), b = new Filter('low', 0.9), c = new Filter('high', 0.7); return x.map((v) => Math.tanh(b.run(c.run(a.run(v, lo), lo), hi) * drive) / Math.min(drive, 1.8)); };
const echoes = (x: Float32Array, gap: number, keep: number, many: number, dark = 3000) => { const f = new Filter('low', 0.7), d = x.map((v) => f.run(v, dark)); let o = x; for (let i = 1, g = keep; i <= many; i++, g *= keep) o = add(o, d, g, gap * i); return o; };
export function shape(x: Float32Array, fx: string): Float32Array {
  switch (fx) {
    case 'deep': return pitch(x, -3); case 'child': return pitch(x, 4.5); case 'tiny': return pitch(x, 9);
    case 'giant': { const a = pitch(x, -7), f = new Filter('low', 0.8), low = pitch(x, -12).map((v) => f.run(v, 900)); return echoes(add(a.map((v) => Math.tanh(v * 2.2) * 0.6), low, 0.7), 0.09, 0.3, 2, 1200); }
    case 'divine': return echoes(add(add(x.map((v) => v * 0.8), pitch(x, -5), 0.45), pitch(x, 0.18), 0.4, 0.018), 0.31, 0.42, 4, 2600);
    case 'robot': { const d = Math.round(SR / 110), o = new Float32Array(x.length); for (let i = 0; i < x.length; i++) o[i] = (x[i] * Math.sin(TAU * 55 * i / SR) * 1.1 + x[i] * 0.45 + (o[i - d] || 0) * 0.55); return pass(o, 140, 5200, 1.4); }
    case 'phone': return pass(x, 420, 3100, 2.2);
    case 'radio': { let s = 7; const h = pass(x, 260, 3800, 3); for (let i = 0; i < h.length; i++) { s = (s * 16807) % 2147483647; h[i] += (s / 2147483647 - 0.5) * 0.025 + (s % 9001 === 0 ? 0.25 : 0); } return h; }
    case 'cave': return echoes(x, 0.24, 0.5, 6, 1900); case 'dream': return echoes(add(x.map((v) => v * 0.75), pitch(x, 0.25), 0.5, 0.024), 0.36, 0.5, 5, 2200);
    case 'ghost': { const a = pitch(x, -2).map((v, i) => v * (0.72 + 0.28 * Math.sin(TAU * 6 * i / SR))), r = Float32Array.from(a).reverse(), w = echoes(r, 0.13, 0.55, 5, 1800).reverse(); return echoes(add(w.map((v) => v * 0.45), a, 0.8, (w.length - a.length) / SR), 0.27, 0.42, 4, 2000); }
    default: return x;
  }
}
