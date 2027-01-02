// A 3D person built in the browser from the CC0 MakeHuman data in lib/humans (see tools/humans).
// Every body shape is one mesh plus small stored changes, so face, age and clothes always fit together.
import { lit } from './look';
import { GESTURES, gesture, isGesture } from './gesture';
import { HANDS, carry, isJob, JOBS, work, type Rig } from './jobs';
import { bend, faceMap, mapNow, PATCH, unpackBend, veilOf } from './facemap';
import { inPair, PAIR, pairFace, pairPose, type Mate } from './pairs';
import { coat, lines, Skin3, swept, trimmings, uniform } from './officer';
import * as THREE from 'three';

export interface Spec { /** the face of a photo, see photoface.ts: the bend of the head and the skin */ photo?: { w: string; skin?: string; tone?: string }; /** a skin of another colour, as gods have it */ tint?: string;
  id: string; name: string; sex: number; age: number; height: number; weight: number; muscle: number; race: [number, number, number]; face: Record<string, number>;
  skin: number; eyes: string; brows: number; lips: number; hair: string; hairColor: string; beard: string; outfit: string; cloth: Record<string, Paint>; extras: string[]; feet: string; /** a cartoon figure instead of a lifelike one */ toon?: boolean; /** a drawn figure in flat colours; never together with toon */ anime?: boolean; /** a cartoon with matte clay skin, combed hair, woven cloth, leather shoes and glassy eyes */ clay?: boolean /* only false turns it off */; /** grey hair beside the ears, 0..1 */ grey?: number; /** the lines of a grown face, 0..1 */ lines?: number;
}
export interface Paint { color: string; edge?: string; print?: string }
export interface Pack { meta: Record<string, any>; a: Record<string, any> }
type V3 = THREE.Vector3;

const HERE = () => new URL('lib/humans/', document.baseURI).href;
const packs = new Map<string, Promise<Pack>>(), pics = new Map<string, Promise<ImageBitmap>>();
const once = <T,>(m: Map<string, Promise<T>>, k: string, f: () => Promise<T>) => { let p = m.get(k); if (!p) { p = f(); p.catch(() => m.delete(k)); m.set(k, p); } return p; };
async function get(file: string) { const r = await fetch(HERE() + file); if (!r.ok) throw new Error(file); return r; }
export const pack = (n: string) => once(packs, n, async () => {
  const r = await get(n + '.bin'), b = await new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), hl = new DataView(b).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), a: Record<string, any> = {};
  const K: Record<string, any> = { f4: Float32Array, u2: Uint16Array, i2: Int16Array, u1: Uint8Array };
  for (const [k, [t, o, c]] of Object.entries(meta.arrays as Record<string, [string, number, number]>)) a[k] = new K[t](b, 4 + hl + o, c);
  return { meta, a };
});
const pic = (n: string) => once(pics, n, async () => createImageBitmap(await (await get(n + '.webp')).blob()));

/* ---------- body shape ---------- */
export function shapeOf(base: Pack, s: Spec): Float32Array {
  const v = new Float32Array(base.a.v), T = base.meta.targets as Record<string, [number, number]>, ti = base.a.ti as Uint16Array, tx = base.a.tx as Int16Array;
  const add = (k: string, w: number) => { const t = T[k]; if (!t || Math.abs(w) < 1e-4) return; w *= 0.002; for (let i = t[0], e = t[0] + t[1]; i < e; i++) { const j = ti[i] * 3; v[j] += tx[i * 3] * w; v[j + 1] += tx[i * 3 + 1] * w; v[j + 2] += tx[i * 3 + 2] * w; } };
  const y = Math.max(4, Math.min(85, s.age)), A: [string, number][] = y < 10 ? [['baby', (10 - y) / 9], ['child', (y - 1) / 9]] : y < 22 ? [['child', (22 - y) / 12], ['young', (y - 10) / 12]] : [['young', 1 - Math.max(0, (y - 26) / 54)], ['old', Math.max(0, (y - 26) / 54)]];
  const sum = s.race[0] + s.race[1] + s.race[2] || 1, side = (x: number) => (x < 0 ? 'min' : 'max');
  for (const [g, gw] of [['male', 1 - s.sex], ['female', s.sex]] as [string, number][]) for (const [a, aw] of A) {
    const w = gw * aw; if (w <= 0) continue; ['caucasian', 'asian', 'african'].forEach((r, i) => add(`race/${r}/${g}/${a}`, w * s.race[i] / sum));
    if (a === 'baby') { add(`avg/${g}/${a}`, w); continue; }
    const m = Math.abs(s.muscle), f = Math.abs(s.weight); add(`avg/${g}/${a}`, w * (1 - m - f)); add(`mus/${side(s.muscle)}/${g}/${a}`, w * m * 1.5); add(`wei/${side(s.weight)}/${g}/${a}`, w * f * (s.weight > 0 ? 3.4 : 1.8)); add(`hei/${side(s.height)}/${g}/${a}`, w * Math.abs(s.height) * 0.24); // about 17 cm taller or shorter
  }
  const face: Record<string, number> = { ...s.face }, fem = s.sex * (s.age < 15 ? 0.4 : 1); for (const [k, x] of [['jaw', -0.5], ['chinWide', -0.45], ['noseWidth', -0.25], ['noseHump', -0.35], ['eyeSize', 0.35], ['lipFull', 0.25], ['faceLong', -0.2], ['eyeTilt', 0.2]] as [string, number][]) face[k] = (face[k] || 0) + x * fem; face.faceFat = (face.faceFat || 0) + s.weight * 0.55;
  for (const [k, x] of Object.entries(face)) if (x) add(`face/${k}${x < 0 ? '-' : '+'}`, Math.abs(x));
  const map = s.photo && mapNow(), b = map && unpackBend(s.photo!.w); if (map && b) bend(v, map, b); return v;
}
const plains: Float32Array[] = [];
const plain = (base: Pack, g: number) => (plains[g] ||= shapeOf(base, { sex: g, age: 24, height: 0, weight: 0, muscle: 0, race: [0.5, 0.15, 0.35], face: {} } as unknown as Spec));
function normals(v: Float32Array, tri: Uint16Array, src?: Uint16Array) {
  const n = new Float32Array(v.length);
  for (let i = 0; i < tri.length; i += 3) {
    let a = tri[i], b = tri[i + 1], c = tri[i + 2]; if (src) { a = src[a]; b = src[b]; c = src[c]; } a *= 3; b *= 3; c *= 3;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2], wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
    for (const k of [a, b, c]) { n[k] += x; n[k + 1] += y; n[k + 2] += z; }
  }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
  return n;
}
const spread = (x: Float32Array, src: Uint16Array) => { const o = new Float32Array(src.length * 3); for (let i = 0; i < src.length; i++) { const j = src[i] * 3; o[i * 3] = x[j]; o[i * 3 + 1] = x[j + 1]; o[i * 3 + 2] = x[j + 2]; } return o; };
function hang(p: Pack, v: Float32Array, off = true) {
  const { ref, bary, off: o } = p.a, n = ref.length / 3, r = new Float32Array(n * 3), sc = p.meta.scale as [number, number, number][], k = [0, 1, 2].map((i) => (off ? (sc[i] ? Math.abs(v[sc[i][0] * 3 + i] - v[sc[i][1] * 3 + i]) / sc[i][2] : 1) : 0));
  for (let i = 0; i < n * 3; i++) { const q = Math.floor(i / 3) * 3, a = i % 3; r[i] = v[ref[q] * 3 + a] * bary[q] + v[ref[q + 1] * 3 + a] * bary[q + 1] + v[ref[q + 2] * 3 + a] * bary[q + 2] + o[i] * k[a]; }
  return r;
}

/* ---------- pictures ---------- */
const canvas = (w: number, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const lin = (x: number) => (x /= 255, x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const TONES = ['#f0cfb4', '#ddb08c', '#c8946c', '#ab7650', '#8d5a3a', '#6b4129', '#4a2c1d'];
/** the colour of the skin: a natural tone, or the blue, golden or red of the gods */
export const skinOf = (s: { skin: number; tint?: string }) => (s.tint ? new THREE.Color(s.tint) : toneOf(s.skin));
export const toneOf = (x: number) => { const p = Math.max(0, Math.min(1, x)) * (TONES.length - 1), i = Math.min(TONES.length - 2, Math.floor(p)); return new THREE.Color(TONES[i]).lerp(new THREE.Color(TONES[i + 1]), p - i); };
export function texture(c: HTMLCanvasElement | ImageBitmap, srgb = true, tile = 0) {
  const t = new THREE.Texture(c as never); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = tile ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; if (tile) t.repeat.set(1 / tile, 1 / tile); if (c instanceof ImageBitmap) t.flipY = false; t.needsUpdate = true; return t;
}
// image bitmaps cannot be flipped by WebGL, a canvas can
function flat(im: ImageBitmap) { const c = canvas(im.width, im.height); c.getContext('2d')!.drawImage(im, 0, 0); return c; }
/** the suit in a chosen colour: its picture is almost black, so the colour is laid on by hand; collar and cuffs stay white, the shoes stay leather */
function suitPic(im: ImageBitmap, suit: string, tie?: Paint) {
  const c = flat(im) as HTMLCanvasElement, W = c.width, H = c.height, g = c.getContext('2d')!, m = g.getImageData(0, 0, W, H), d = m.data, rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), own = suit.toLowerCase() !== '#ffffff', S = rgb(suit), A = tie && rgb(tie.color), B = tie && rgb(tie.edge || '#ffffff');
  const LEFT = [[84, 402], [105, 390], [120, 386], [139, 377], [170, 371], [188, 367]], RIGHT = [[84, 418], [100, 421], [108, 417], [128, 409], [150, 399], [165, 389], [177, 379], [188, 370]], edge = (l: number[][], v: number) => { let j = 0; while (j < l.length - 2 && v > l[j + 1][0]) j++; return l[j][1] + (l[j + 1][1] - l[j][1]) * (v - l[j][0]) / (l[j + 1][0] - l[j][0]); }; // the outline of the tie in the picture
  for (let i = 0; i < d.length; i += 4) { const x = (i / 4 % W) / W, y = Math.floor(i / 4 / W) / H, l = (d[i] + d[i + 1] + d[i + 2]) / 3; if (x > 0.727 && y > 0.465 && y < 0.71) continue;
    const px = x * 1024, py = y * 1024, inTie = py > 84 && py < 188 && px > edge(LEFT, py) && px < edge(RIGHT, py); if (inTie) { if (A && B) { const q = smooth((l - 115) / 60); for (let j = 0; j < 3; j++) d[i + j] = A[j] + (B[j] - A[j]) * q; } continue; }
    if (own) { const white = smooth((l - 70) / 60), q = l / 43, k = q < 0.8 ? q : q > 1.2 ? 1.12 : 1 + (q - 1) * 0.6 - (q < 1 ? (1 - q) * (1 - q) * 2 : 0); /* its small stains stay faint */ for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, S[j] * k) * (1 - white) + d[i + j] * white; } }
  g.putImageData(m, 0, 0); return c;
}
/** the skin of the photo over the painted one, in the tone of the person, so that the slider of the skin colour still works */
async function worn2(x: CanvasRenderingContext2D, N: number, s: Spec, want: number[]) {
  const im = new Image(); im.src = s.photo!.skin!; try { await im.decode(); } catch { return; } const base = await pack('base'), map = await faceMap(), veil = veilOf(base, map, plain(base, 0)), P = Math.sqrt(veil.length), [u0, v0, du, dv] = PATCH, X = Math.round(u0 * N), Y = Math.round(v0 * N), W = Math.round(du * N), H = Math.round(dv * N), c = canvas(W, H), g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, W, H);
  const a = g.getImageData(0, 0, W, H).data, D = x.getImageData(X, Y, W, H), d = D.data, mid = [1, 3, 5].map((k) => Math.max(0.01, lin(parseInt((s.photo!.tone || '#c8946c').slice(k, k + 2), 16)))), L = (c: number[]) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2], even = Math.max(0.3, Math.min(3, L(want) / L(mid))), gain = want.map((w, k) => Math.max(0.3, Math.min(3, w / mid[k]))), red = Math.max(0.1, 1 - mid[2] / mid[0]), out = Uint8ClampedArray.from({ length: 4096 }, (_, i) => { const l = i / 4095; return 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055); }), into = Float32Array.from({ length: 256 }, (_, i) => lin(i));
  for (let y = 0; y < H; y++) for (let u = 0; u < W; u++) { const fx = Math.max(0, Math.min(P - 1.001, (u + 0.5) / W * P - 0.5)), fy = Math.max(0, Math.min(P - 1.001, (y + 0.5) / H * P - 0.5)), A = Math.floor(fx), B = Math.floor(fy), p = fx - A, q = fy - B, w = (veil[B * P + A] * (1 - p) + veil[B * P + A + 1] * p) * (1 - q) + (veil[(B + 1) * P + A] * (1 - p) + veil[(B + 1) * P + A + 1] * p) * q; if (w < 0.004) continue; const i = (y * W + u) * 4; const R = into[a[i]], m = smooth(Math.max(0, 1 - into[a[i + 2]] / Math.max(0.004, R)) / red * 1.15); /* grey hair stays grey, skin takes the tone */ for (let k = 0; k < 3; k++) d[i + k] += (out[Math.min(4095, Math.round(into[a[i + k]] * (even + (gain[k] - even) * m) * 4095))] - d[i + k]) * w; }
  x.putImageData(D, X, Y);
}
async function skinPic(s: Spec, mark?: (x: CanvasRenderingContext2D, N: number) => void) {
  const g = s.sex > 0.5 ? 'female' : 'male', a = s.age < 38 ? 'young' : s.age < 58 ? 'middle' : 'old', N = 2048, [light, dark, mask, lips] = await Promise.all([pic(`skin-light-${a}-${g}`), pic(`skin-dark-${a}-${g}`), pic('mask'), pic('lips')]), worn = s.lines && a !== 'old' ? await Promise.all([pic(`skin-light-old-${g}`), pic(`skin-dark-old-${g}`)]) : null;
  const c = canvas(N), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(light, 0, 0, N, N); x.globalAlpha = Math.max(0, Math.min(1, (s.skin - 0.35) * 1.1)); x.drawImage(dark, 0, 0, N, N); if (worn) { const k = Math.min(1, s.lines!), q = x.globalAlpha; x.globalAlpha = k; x.drawImage(worn[0], 0, 0, N, N); x.globalAlpha = q * k; x.drawImage(worn[1], 0, 0, N, N); } /* photographed older skin */ x.globalAlpha = 1;
  const d = x.getImageData(0, 0, N, N), p = d.data, m = canvas(N), mx = m.getContext('2d', { willReadFrequently: true })!; mx.drawImage(mask, 0, 0, N, N); const mk = mx.getImageData(0, 0, N, N).data; mx.globalCompositeOperation = 'copy'; mx.drawImage(lips, 0, 0, N, N); const lk = mx.getImageData(0, 0, N, N).data;
  // bring the average of the cheeks and body to the chosen tone, keep all the detail
  let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < p.length; i += 4 * 997) { if (p[i] < 20) continue; r += lin(p[i]); gg += lin(p[i + 1]); b += lin(p[i + 2]); n++; }
  const t = skinOf(s), hair = new THREE.Color(s.hairColor), want = [t.r, t.g, t.b], have = [r / n, gg / n, b / n], hc = [hair.r, hair.g, hair.b], lut = want.map((w, k) => { const o = new Uint8ClampedArray(256), e = Math.min(3, w / have[k]); for (let i = 0; i < 256; i++) { const l = lin(i) * e; o[i] = 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055); } return o; });
  /* the photographed face is paler than the body: bring its cheeks to the tone of the person too */
  const box = [0.8, 0.95, 0.4, 0.66].map((q) => Math.round(q * N)), fm = [0, 0, 0]; let fn = 0; for (let y = box[2]; y < box[3]; y += 5) for (let u = box[0]; u < box[1]; u += 5) { const i = (y * N + u) * 4; if (p[i] < 90) continue; for (let k = 0; k < 3; k++) fm[k] += lin(p[i + k]) * Math.min(3, want[k] / have[k]); fn++; }
  const fg = want.map((w, k) => Math.max(0.6, Math.min(1.25, (w * 1.05 / (fm[k] / Math.max(1, fn))))) ** (1 / 2.3)); for (let y = Math.round(0.26 * N); y < 0.8 * N; y++) for (let u = Math.round(0.62 * N); u < N; u++) { const e = Math.hypot((u / N - 0.88) * 1.15, y / N - 0.53), w = 1 - smooth((e - 0.12) / 0.13); if (w <= 0) continue; const i = (y * N + u) * 4; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (1 + (fg[k] - 1) * w)); }
  const kid = s.age < 15, tb = kid ? 0 : s.beard === 'none' ? (g === 'male' ? 0.1 : 0) : s.beard === 'stubble' ? 0.34 : 0.72, bb = kid ? 0 : s.beard.startsWith('beard') ? 0.72 : s.beard === 'stubble' ? 0.3 : g === 'male' ? 0.07 : 0, sb = s.hair === 'none' ? 0.08 : 0.8, lipC = [150, 32, 44], ls = s.lips * 0.55;
  const hs = hc.map((q) => 255 * (q <= 0.0031308 ? q * 12.92 : 1.055 * q ** (1 / 2.4) - 0.055));
  for (let i = 0; i < p.length; i += 4) { const h = Math.max(mk[i] / 255 * tb, mk[i + 1] / 255 * bb, mk[i + 2] / 255 * sb), l = lk[i] / 255 * ls; for (let k = 0; k < 3; k++) { let q = lut[k][p[i + k]]; q += (lipC[k] * (0.55 + q / 510) - q) * l; p[i + k] = q + (hs[k] * 0.8 - q) * h; } }
  x.putImageData(d, 0, 0); if (s.photo?.skin) await worn2(x, N, s, want); mark?.(x, N); return c;
}
async function tinted(n: string, color: string, gain = 1) { // light and shade from the picture, colour from the person
  const im = await pic(n), c = canvas(im.width, im.height), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data, k = new THREE.Color(color).convertLinearToSRGB(), o = [k.r, k.g, k.b];
  for (let i = 0; i < p.length; i += 4) for (let j = 0; j < 3; j++) p[i + j] = Math.min(255, p[i + j] * o[j] * gain + 6); x.putImageData(d, 0, 0); return c;
}
let weave: HTMLCanvasElement | null = null;
function weavePic() { if (weave) return weave; const c = canvas(128), x = c.getContext('2d')!, d = x.createImageData(128, 128); for (let i = 0; i < 128 * 128; i++) { const a = i % 128, b = i >> 7, q = 128 + 60 * Math.sin(a * Math.PI / 4) * (((b >> 3) + (a >> 3)) % 2 ? 1 : 0.2) + 60 * Math.sin(b * Math.PI / 4) * (((b >> 3) + (a >> 3)) % 2 ? 0.2 : 1) + (Math.random() - 0.5) * 40; d.data.set([q, q, q, 255], i * 4); } x.putImageData(d, 0, 0); return (weave = c); }
export const PRINTS: Record<string, string> = { plain: 'ಸರಳ', stripes: 'ಗೆರೆ', checks: 'ಚೌಕಳಿ', butta: 'ಬುಟ್ಟಾ', flowers: 'ಹೂವು', dots: 'ಚುಕ್ಕೆ' };
export function print(kind: string, color: string, edge: string) { // one tile is 2 dm wide
  const N = 512, c = canvas(N * 2), x = c.getContext('2d')!; x.scale(2, 2); x.fillStyle = color; x.fillRect(0, 0, N, N); x.fillStyle = edge; x.strokeStyle = edge;
  const at = (f: (a: number, b: number) => void, n: number) => { for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) f((i + (j & 1 ? 0.5 : 0)) * N / n, (j + 0.5) * N / n); };
  if (kind === 'stripes') for (let i = 0; i < 8; i++) { x.globalAlpha = 0.75; x.fillRect(i * 64 + 26, 0, 9, N); }
  if (kind === 'checks') { x.globalAlpha = 0.4; for (let i = 0; i < 4; i++) { x.fillRect(i * 128 + 30, 0, 44, N); x.fillRect(0, i * 128 + 30, N, 44); } }
  if (kind === 'dots') at((a, b) => { x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); }, 8);
  if (kind === 'butta') at((a, b) => { x.save(); x.translate(a, b); for (let k = 0; k < 8; k++) { x.rotate(Math.PI / 4); x.beginPath(); x.ellipse(0, -17, 6, 13, 0, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, 6, 0, 7); x.fill(); x.restore(); }, 4);
  if (kind === 'flowers') at((a, b) => { const z = 0.7 + ((a * 7 + b * 13) % 60 + 60) % 60 / 100; x.save(); x.translate(a, b); x.rotate(a + b); x.scale(z, z); x.globalAlpha = 0.9; for (let k = 0; k < 5; k++) { x.rotate(Math.PI * 0.4); x.beginPath(); x.ellipse(0, -20, 13, 19, 0, 0, 7); x.fill(); } x.fillStyle = color; x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fill(); x.fillStyle = edge; x.globalAlpha = 0.5; x.beginPath(); x.ellipse(38, 26, 7, 20, 0.9, 0, 7); x.fill(); x.restore(); }, 4);
  return c;
}
function zari(edge: string) { const N = 256, c = canvas(N), x = c.getContext('2d')!; x.fillStyle = edge; x.fillRect(0, 0, N, N); x.globalAlpha = 0.3; x.fillStyle = '#000'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.moveTo(i * 32 + 16, j * 32 + 4); x.lineTo(i * 32 + 28, j * 32 + 16); x.lineTo(i * 32 + 16, j * 32 + 28); x.lineTo(i * 32 + 4, j * 32 + 16); x.fill(); } x.globalAlpha = 0.35; x.fillStyle = '#fff'; for (let i = 0; i < 64; i++) x.fillRect(0, i * 4, N, 1); return c; }

/* ---------- what people can wear ---------- */
export interface Outfit { t: string; for: 'm' | 'f' | 'mf'; wear: string[]; slots: Record<string, [string, Paint]>; bare?: boolean }
const G = '#d4a02c', slot = (t: string, color: string, edge?: string, print?: string): [string, Paint] => [t, { color, edge, print }];
export const OUTFITS: Record<string, Outfit> = {
  panche: { t: 'ಅಂಗಿ, ಪಂಚೆ', for: 'm', wear: ['shirt', 'panche'], slots: { shirt: slot('ಅಂಗಿ', '#e9e4d6', undefined, 'plain'), panche: slot('ಪಂಚೆ', '#f4f0e4', G, 'plain') } },
  raitha: { t: 'ಅಂಗಿ, ಪಂಚೆ, ಶಲ್ಯ', for: 'm', wear: ['shirt', 'panche', 'towel'], slots: { shirt: slot('ಅಂಗಿ', '#9db7c9', undefined, 'plain'), panche: slot('ಪಂಚೆ', '#efe9da', '#1f6b3a', 'plain'), towel: slot('ಶಲ್ಯ', '#2f7d43', '#e9d9a0', 'plain') } },
  divya: { t: 'ರೇಷ್ಮೆ ಪಂಚೆ, ಶಲ್ಯ (ರಾಜ, ದೇವರು)', for: 'm', wear: ['kurta', 'panche', 'towel'], slots: { kurta: slot('ರೇಷ್ಮೆ ಅಂಗಿ', '#e3a21c', G, 'butta'), panche: slot('ಪಂಚೆ', '#e8ab22', G, 'plain'), towel: slot('ಶಲ್ಯ', '#c8321e', G, 'plain') } },
  kurta: { t: 'ಕುರ್ತಾ, ಪೈಜಾಮ', for: 'm', wear: ['kurta', 'pyjama'], slots: { kurta: slot('ಕುರ್ತಾ', '#c46a1d', G, 'plain'), pyjama: slot('ಪೈಜಾಮ', '#f1ece0', undefined, 'plain') } },
  jeans: { t: 'ಅಂಗಿ, ಜೀನ್ಸ್', for: 'm', wear: ['shirt', 'jeans'], slots: { shirt: slot('ಅಂಗಿ', '#8c2f39', undefined, 'stripes'), jeans: slot('ಜೀನ್ಸ್', '#ffffff') } },
  tee: { t: 'T-shirt, ಜೀನ್ಸ್', for: 'm', wear: ['tee', 'jeans'], slots: { tee: slot('T-shirt', '#2a6f6b'), jeans: slot('ಜೀನ್ಸ್', '#ffffff') } },
  school: { t: 'ಅಂಗಿ, ಚಡ್ಡಿ', for: 'm', wear: ['shirt', 'shorts'], slots: { shirt: slot('ಅಂಗಿ', '#eef2f6', undefined, 'plain'), shorts: slot('ಚಡ್ಡಿ', '#26345c', undefined, 'plain') } },
  suit: { t: 'ಸೂಟು', for: 'm', wear: ['suit', 'suit-legs'], slots: { suit: slot('ಸೂಟು', '#ffffff'), tie: slot('Tie', '#a8431f', '#5b6fa8') } },
  officer: { t: 'ಸೇನಾಧಿಕಾರಿ uniform', for: 'm', wear: ['suit', 'suit-legs'], slots: { officer: slot('Uniform', '#171b28', '#a8854c'), inner: slot('ಒಳ ಅಂಗಿ', '#18233f') } },
  saree: { t: 'ಸೀರೆ', for: 'f', wear: ['blouse', 'saree', 'pallu'], slots: { saree: slot('ಸೀರೆ', '#8e1330', G, 'butta'), blouse: slot('ರವಿಕೆ', '#1d5b45', G, 'plain') } },
  kameez: { t: 'ಸಲ್ವಾರ್ ಕಮೀಜ್', for: 'f', wear: ['churidar', 'kameez', 'dupatta'], slots: { kameez: slot('ಕಮೀಜ್', '#1f6f8b', '#f0c75e', 'flowers'), churidar: slot('ಚೂಡಿದಾರ್', '#f0e6d2', '#f0c75e', 'plain'), dupatta: slot('ದುಪಟ್ಟಾ', '#f0c75e', '#1f6f8b', 'plain') } },
  langa: { t: 'ಲಂಗ ದಾವಣಿ', for: 'f', wear: ['blouse', 'langa', 'pallu'], slots: { langa: slot('ಲಂಗ', '#1b7a4b', G, 'butta'), blouse: slot('ರವಿಕೆ', '#b01e4f', G, 'plain'), pallu: slot('ದಾವಣಿ', '#c92a5e', G, 'plain') } },
  frock: { t: 'ಫ್ರಾಕ್', for: 'f', wear: ['frock', 'churidar'], slots: { frock: slot('ಫ್ರಾಕ್', '#e0567a', '#ffffff', 'dots'), churidar: slot('ಲೆಗಿಂಗ್ಸ್', '#ffffff', '#ffffff', 'plain') } },
  teef: { t: 'T-shirt, ಜೀನ್ಸ್', for: 'f', wear: ['tee-f', 'jeans-f'], slots: { 'tee-f': slot('T-shirt', '#b3476a'), 'jeans-f': slot('ಜೀನ್ಸ್', '#ffffff') } }
};
export const HAIR: Record<string, [string, 'm' | 'f' | 'mf']> = { short02: ['ಸಣ್ಣ ಕೂದಲು', 'm'], swept: ['ಹಿಂದಕ್ಕೆ ಬಾಚಿದ ಕೂದಲು', 'm'], short04: ['ಬೈತಲೆ ಕೂದಲು', 'm'], short01: ['ದಟ್ಟ ಕೂದಲು', 'm'], afro01: ['ಗುಂಗುರು', 'mf'], braid01: ['ಜಡೆ', 'f'], bun: ['ತುರುಬು', 'f'], long01: ['ಉದ್ದ ಕೂದಲು', 'f'], ponytail01: ['Ponytail', 'f'], bob02: ['Bob', 'f'], none: ['ಬೋಳು ತಲೆ', 'mf'] };
export const BEARD: Record<string, string> = { none: 'ಇಲ್ಲ', stubble: 'ಕುರುಚಲು', tache1: 'ಮೀಸೆ', tache2: 'ದೊಡ್ಡ ಮೀಸೆ', beard1: 'ಗಡ್ಡ', beard2: 'ಉದ್ದ ಗಡ್ಡ' };
export const EXTRAS: Record<string, [string, 'm' | 'f' | 'mf']> = { bindi: ['ಬಿಂದಿ', 'f'], tilaka: ['ತಿಲಕ', 'mf'], vibhuti: ['ವಿಭೂತಿ', 'mf'], necklace: ['ಸರ', 'f'], earrings: ['ಜುಮುಕಿ', 'f'], bangles: ['ಬಳೆ', 'f'], flowers: ['ಮಲ್ಲಿಗೆ ಹೂವು', 'f'], turban: ['ಪೇಟ', 'm'], cape: ['ಹೀರೋ ಮೇಲಂಗಿ (cape)', 'mf'], jetpack: ['Jet pack', 'mf'] };
export const EYES: Record<string, string> = { brown: 'ಕಂದು', brownlight: 'ತಿಳಿ ಕಂದು', green: 'ಹಸಿರು', blue: 'ನೀಲಿ', grey: 'ಬೂದು' };
/** how a person is drawn */
export type Style = 'toon' | 'anime' | 'real';
export const STYLES: Record<Style, string> = { toon: 'Cartoon', anime: 'Anime', real: 'ನಿಜ ಮನುಷ್ಯ' };
export const styleOf = (s: { toon?: boolean; anime?: boolean }): Style => (s.toon ? 'toon' : s.anime ? 'anime' : 'real');
export const flags = (k: Style) => ({ toon: k === 'toon' || undefined, anime: k === 'anime' || undefined });
export const LOOKS = ['calm', 'blink', 'smile', 'sad', 'angry', 'surprise', 'fear', 'disgust', 'aa', 'ee', 'oo', 'oh', 'mm', 'ff'];
const ON_FACE = new Set(['teeth', 'tongue', 'lashes', 'brows1', 'brows2', 'brows3', 'brows4', 'tache1', 'tache2', 'beard1', 'beard2', 'bindi', 'tilaka', 'vibhuti']);
const STYLE: Record<string, string[]> = { braid01: ['hair-cap', 'hair-braid'], bun: ['hair-cap', 'hair-knot'] }, HAIRPIC: Record<string, string> = { 'hair-cap': 'hair-ponytail01', 'hair-braid': 'hair-braid01', 'hair-knot': 'hair-braid01' };
const UNDER: Record<string, string> = { pyjama: 'kurta', churidar: 'kameez' };

/** pushes an outer garment out so that the one below never shows through */
function clear(P: Float32Array, inner: Float32Array, gap: number) {
  const N = 40, S = 0.3, cz = 0.2, m = new Map<number, number>(); let top = -1e9; const key = (a: number, y: number) => Math.round(y / S) * 1000 + ((a % N) + N) % N;
  for (let i = 0; i < inner.length; i += 3) { const x = inner[i], z = inner[i + 2] - cz, a = Math.round(Math.atan2(x, z) / 2 / Math.PI * N), R = Math.hypot(x, z); top = Math.max(top, inner[i + 1]); for (const d of [-1, 0, 1]) for (const e of [-S, 0, S]) { const k = key(a + d, inner[i + 1] + e); m.set(k, Math.max(m.get(k) || 0, R)); } }
  for (let i = 0; i < P.length; i += 3) { const x = P[i], y = P[i + 1], z = P[i + 2] - cz, up = Math.max(0, y - top); if (up > 0.8) continue; const R = Math.hypot(x, z), t = m.get(key(Math.round(Math.atan2(x, z) / 2 / Math.PI * N), Math.min(y, top))); if (!t || R > t + 0.6) continue; const g = Math.max(R, t + gap - up * 0.35) / R; P[i] = x * g; P[i + 2] = z * g + cz; if (z > 0.5 && Math.abs(P[i]) < 0.6) { const w = smooth((top + 0.8 - y) / 0.5) * 0.14, q = Math.abs(P[i]); P[i] = Math.sign(x) * (q - w * (1 - q / 0.6)); } } // and keeps its front closed
}
/** how many decimetres of cloth one step of the pattern covers on this body */
function stretch(P: Float32Array, tri: Uint16Array, src: Uint16Array, uv: Float32Array) {
  let a = 0, u = 0, w = 0; for (let i = 0; i < tri.length; i += 3) {
    const [p, q, r] = [src[tri[i]] * 3, src[tri[i + 1]] * 3, src[tri[i + 2]] * 3], [k, l, m] = [tri[i] * 2, tri[i + 1] * 2, tri[i + 2] * 2], a1 = uv[l] - uv[k], b1 = uv[l + 1] - uv[k + 1], a2 = uv[m] - uv[k], b2 = uv[m + 1] - uv[k + 1], det = a1 * b2 - a2 * b1; if (Math.abs(det) < 1e-5) continue;
    let du = 0, dv = 0; for (let c = 0; c < 3; c++) { const e = P[q + c] - P[p + c], f = P[r + c] - P[p + c]; du += ((e * b2 - f * b1) / det) ** 2; dv += ((f * a1 - e * a2) / det) ** 2; } const A = Math.abs(det); a += A; u += A * Math.min(3, Math.sqrt(du)); w += A * Math.min(3, Math.sqrt(dv));
  } return a ? [u / a, w / a] : [1, 1];
}

/* ---------- the person ---------- */
export class Human {
  /** a baby eats, laughs and greets sitting on the floor */ low = false; /** on the way through the air, not hovering */ going = false; /** metres a second of the body's own size, when it is not the usual walk or run */ pace = 0; /** the other one of two, see pairs.ts */ mate?: Mate; /** the arms are longer than they were made */ arms = false; /** used once for the arms behind the shoulders, see myth.ts */ posing?: (r: Rig) => void; /** the words of the mantra of this line */ chant = '';
  root = new THREE.Group(); bones: Record<string, THREE.Bone> = {}; rest: Record<string, V3> = {}; meshes: THREE.SkinnedMesh[] = []; tall = 1.7; floor = 0; eye = new THREE.Vector3();
  private n = 0; private skin: { k: string; t: THREE.Texture } | null = null;
  constructor(public spec: Spec) {}

  /** builds everything again for the spec; a later call wins over an earlier one */
  async build(spec: Spec): Promise<boolean> {
    const me = ++this.n, base = await pack('base').then(async (b) => { if (spec.photo) await faceMap(); return b; }), o = OUTFITS[spec.outfit] || OUTFITS.panche, wear = [...o.wear], worn = [...wear];
    if (spec.feet === 'sandals') worn.push('sandals'); if (spec.feet === 'shoes') worn.push('shoes');
    const kid = spec.age < 15, head = ['eyes', 'teeth', 'tongue', 'lashes', ...(spec.photo?.skin ? [] /* the photo has its own */ : ['brows' + spec.brows])]; const comb = spec.hair === 'swept', army = spec.outfit === 'officer', old1 = spec.lines || 0; if (spec.hair !== 'none') head.push(...(comb ? ['hair-short04'] : STYLE[spec.hair] || ['hair-' + spec.hair])); if (!kid && /^(tache|beard)/.test(spec.beard)) head.push(spec.beard); head.push(...spec.extras.filter((e) => EXTRAS[e] && !/^(flowers|cape|jetpack)$/.test(e)));
    const names = [...worn, ...head], ps = await Promise.all(names.map(pack)), v = shapeOf(base, spec), sk = JSON.stringify([spec.sex > 0.5, spec.age < 38 ? 0 : spec.age < 58 ? 1 : 2, kid, spec.skin, spec.hairColor, spec.beard, spec.hair === 'none', spec.lips, spec.photo?.skin, old1 && [old1, spec.age, spec.sex, spec.weight, spec.height, spec.muscle, spec.race, spec.face]]);
    const skin = this.skin?.k === sk ? this.skin : { k: sk, t: texture(await skinPic(spec, old1 ? (x, N) => { const T = hang(ps[names.indexOf('teeth')], v), eb = base.meta.bones.length, [ea, ec] = base.meta.joints[eb], e = new THREE.Vector3(); for (let i = ea; i < ea + ec; i++) e.add(new THREE.Vector3(v[base.a.jv[i] * 3], v[base.a.jv[i] * 3 + 1], v[base.a.jv[i] * 3 + 2])); let my = 0; for (let i = 1; i < T.length; i += 3) my += T[i]; lines(x, N, v, base.a.tri, base.a.src, Float32Array.from(base.a.uv as Uint16Array, (q) => q / 65535), e.divideScalar(ec * 10).setX(Math.abs(e.x)), my / (T.length / 3) / 10, old1); } : undefined)) }, mats = await Promise.all(names.map((k) => this.paint(k, spec))), hairMat = comb ? (await this.paint('hair-swept', spec))[0] : null!; if (me !== this.n) return false;
    // bones, all unturned at rest
    const J = base.a.jv as Uint16Array, js = base.meta.joints as [number, number][], bn = [...(base.meta.bones as [string, number][])], hi = bn.findIndex((b) => b[0] === 'head'); bn.push(['eye_l', hi], ['eye_r', hi]);
    const pos = js.map(([a, c]) => { const p = new THREE.Vector3(); for (let i = a; i < a + c; i++) p.add(new THREE.Vector3(v[J[i] * 3], v[J[i] * 3 + 1], v[J[i] * 3 + 2])); return p.divideScalar(c * 10); });
    let low = 1e9, high = -1e9; for (let i = 1; i < 13380 * 3; i += 3) { low = Math.min(low, v[i]); high = Math.max(high, v[i]); } this.floor = low / 10 - (spec.feet === 'sandals' ? 0.018 : spec.feet === 'shoes' ? 0.02 : 0); this.tall = (high - low) / 10;
    const list = bn.map(([k], i) => { const b = new THREE.Bone(); b.name = k; this.rest[k] = pos[i]; return b; }); bn.forEach(([, p], i) => { list[i].position.copy(pos[i]); if (p >= 0) { list[i].position.sub(pos[p]); list[p].add(list[i]); } });
    const skel = new THREE.Skeleton(list, pos.map((p) => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z))), old = this.meshes, group: THREE.SkinnedMesh[] = [];
    const looks = LOOKS.map((k) => { const d = new Float32Array(v.length), [a, c] = base.meta.targets['look/' + k]; for (let i = a; i < a + c; i++) for (let q = 0; q < 3; q++) d[base.a.ti[i] * 3 + q] = base.a.tx[i * 3 + q] * 0.002; return d; });
    const make = (name: string, P: Float32Array, tri: Uint16Array, src: Uint16Array, uv: Float32Array, si: Uint8Array, sw: Uint8Array, groups: number[], mat: THREE.Material[], morph?: (d: Float32Array) => Float32Array, all?: boolean) => {
      const g = new THREE.BufferGeometry(), p = spread(P, src); for (let i = 0; i < p.length; i++) p[i] /= 10; g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(spread(normals(P, tri, src), src), 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(si), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(sw), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(tri), 1));
      let at = 0; groups.forEach((c, i) => { g.addGroup(at * 3, c * 3, i); at += c; });
      if (morph) { g.morphTargetsRelative = true; g.morphAttributes.position = looks.map((d) => { const m = spread(morph(d), src); for (let i = 0; i < m.length; i++) m[i] /= 10; return new THREE.BufferAttribute(m, 3); }); g.morphAttributes.normal = looks.map((d) => { const m = morph(d), Q = new Float32Array(P.length); for (let i = 0; i < Q.length; i++) Q[i] = P[i] + m[i]; const a = normals(Q, tri, src), b = normals(P, tri, src); for (let i = 0; i < a.length; i++) a[i] -= b[i]; return new THREE.BufferAttribute(spread(a, src), 3); }); }
      const s = new THREE.SkinnedMesh(g, mat.length > 1 || all ? mat : mat[0]); s.name = name; s.bind(skel, new THREE.Matrix4()); s.castShadow = s.receiveShadow = true; s.frustumCulled = false; if (morph) { s.updateMorphTargets(); LOOKS.forEach((k, i) => { s.morphTargetDictionary![k] = i; }); } group.push(s); return s;
    };
    // skin under the clothes is left out
    const gone = new Uint8Array(19158); for (const h of base.a.core as Uint16Array) gone[h] = 1; /* chest and hips are never made */ worn.forEach((_, i) => { for (const h of ps[i].a.hide as Uint16Array) gone[h] = 1; });
    const src = base.a.src as Uint16Array, all = base.a.tri as Uint16Array, keep: number[] = []; for (let i = 0; i < all.length; i += 3) if (!(gone[src[all[i]]] && gone[src[all[i + 1]]] && gone[src[all[i + 2]]])) keep.push(all[i], all[i + 1], all[i + 2]);
    const buv = Float32Array.from(base.a.uv as Uint16Array, (x) => x / 65535), bsi = new Uint8Array(src.length * 4), bsw = new Uint8Array(src.length * 4); for (let i = 0; i < src.length; i++) for (let k = 0; k < 4; k++) { bsi[i * 4 + k] = base.a.si[src[i] * 4 + k]; bsw[i * 4 + k] = base.a.sw[src[i] * 4 + k]; }
    const sm = new THREE.MeshPhysicalMaterial({ map: skin.t, roughness: 0.52, bumpMap: skin.t, bumpScale: 0.6 + old1 * 0.9, specularIntensity: 0.45, sheen: 0.25, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ff9a7a').multiply(toneOf(spec.skin)) });
    lit(sm, 'skin'); const skinned = make('body', v, new Uint16Array(keep), src, buv, bsi, bsw, [], [sm], (d) => d);
    { const d = looks[LOOKS.indexOf('blink')], c = new Float32Array(src.length * 3).fill(1); for (let i = 0; i < src.length; i++) { const w = smooth((-d[src[i] * 3 + 1] - 0.008) / 0.03); if (w > 0) { c[i * 3] = 1 + 0.75 * w; c[i * 3 + 1] = 1 + 1.15 * w; c[i * 3 + 2] = 1 + 1.3 * w; } } skinned.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3)); sm.vertexColors = true; } // the skin picture is dark where the lid folds in; a shut eye must look like skin
    const shapes = ps.map((p) => hang(p, v)), at = (k: string) => (names.includes(k) ? shapes[names.indexOf(k)] : null);
    { const T = at('teeth')!, d = hang(ps[names.indexOf('teeth')], looks[LOOKS.indexOf('aa')], false); for (let j = 1; j < T.length; j += 3) { T[j] -= 0.054 - 0.012 * smooth(-d[j] / 0.05); T[j - 1] *= 1 - 0.08 * smooth((Math.abs(T[j - 1]) - 0.06) / 0.14); T[j + 1] -= 0.02; } } // the upper teeth show below the lip, the lower ones stay behind it
    // sewn clothes: spread the change from the body they were sewn on, so that no edge shows where they hang on different parts
    ps.forEach((p, i) => { const g = p.meta.sewn; if (g === undefined) return; const P = shapes[i], O = hang(p, plain(base, g)), n = P.length / 3, cnt = new Float32Array(n), t = p.a.tri as Uint16Array, sr = p.a.src as Uint16Array; let D = new Float32Array(P.length); for (let j = 0; j < D.length; j++) D[j] = P[j] - O[j]; for (let j = 0; j < t.length; j++) cnt[sr[t[j]]] += 2; for (let z = 0; z < 14; z++) { const E = new Float32Array(D.length); for (let j = 0; j < t.length; j += 3) { const a = sr[t[j]] * 3, b = sr[t[j + 1]] * 3, c = sr[t[j + 2]] * 3; for (let q = 0; q < 3; q++) { const x = D[a + q], y = D[b + q], w = D[c + q]; E[a + q] += y + w; E[b + q] += x + w; E[c + q] += x + y; } } for (let j = 0; j < D.length; j++) { const c = cnt[(j / 3) | 0]; if (c) D[j] = E[j] / c; } } for (let j = 0; j < P.length; j++) P[j] = O[j] + D[j]; });
    for (const [a, b] of [['shirt', 'panche'], ['shirt', 'shorts'], ['kurta', 'panche']]) if (at(a) && at(b)) clear(at(a)!, at(b)!, 0.16);
    for (const k of ['pyjama', 'churidar']) { const P = at(k), O = P && (at(UNDER[k]) || at('frock')); if (!P || !O) continue; const p = ps[names.indexOf(k)], nn = normals(P, p.a.tri, p.a.src); let hem = 1e9; for (let j = 1; j < O.length; j += 3) hem = Math.min(hem, O[j]); for (let j = 0; j < P.length; j += 3) { const w = 0.16 * smooth((P[j + 1] - hem - 0.2) / 0.8); for (let c = 0; c < 3; c++) P[j + c] -= nn[j + c] * w; } }
    const suitUv: { uv: Float32Array; i: number } = { uv: new Float32Array(0), i: -1 };
    names.forEach((k, i) => {
      const p = ps[i], P = shapes[i], [u0, v0, u1, v1] = p.meta.uv, q = p.a.uv as Uint16Array, uv = new Float32Array(q.length); for (let j = 0; j < q.length; j += 2) { uv[j] = u0 + q[j] / 65535 * (u1 - u0); uv[j + 1] = v0 + q[j + 1] / 65535 * (v1 - v0); }
      let si = p.a.si as Uint8Array, sw = p.a.sw as Uint8Array;
      if (k === 'eyes') { si = new Uint8Array(si.length); sw = new Uint8Array(sw.length); for (let j = 0; j < p.a.src.length; j++) { si[j * 4] = bn.length - (P[p.a.src[j] * 3] > 0 ? 2 : 1); sw[j * 4] = 255; } }
if (/^(panche|raitha|saree|langa|pallu|dupatta|towel|kurta|kameez|frock|blouse|churidar|pyjama|shorts|turban)$/.test(k)) { const [a, b] = stretch(P, p.a.tri, p.a.src, uv); for (let j = 0; j < uv.length; j += 2) { uv[j] *= a; uv[j + 1] *= b; } }
      if (comb && k === 'hair-short04') { const c = this.rest.head, e = this.rest.eye_l; for (let j = 0; j < P.length; j += 3) { const x = P[j] / 10, y = P[j + 1] / 10 - c.y - 0.075, z = P[j + 2] / 10 - c.z, l = Math.hypot(x, y, z) || 1, g = 0.12 * smooth((P[j + 1] / 10 - e.y - 0.07) / 0.05); P[j] += x / l * g * 0.5; P[j + 1] += y / l * g; P[j + 2] += z / l * g * 0.6; } } // fuller on top
      if (k === 'suit' && army) { for (let j = 0; j < P.length; j += 3) { const S = this.tall / 1.75, w = this.rest.upperarm_l, q = Math.hypot(Math.abs(P[j]) / 10 - w.x * 0.94, P[j + 1] / 10 - w.y - 0.03 * S, (P[j + 2] / 10 - w.z) * 0.7) / S, g = smooth(1 - q / 0.13) * 0.21 * S; P[j] += Math.sign(P[j]) * g * 0.95; P[j + 1] += g * 0.55; } /* padded shoulders */ suitUv.uv = uv; suitUv.i = i; const [cl, inn] = this.army(spec); mats[i] = [coat(this.mat, P, p.a.tri, p.a.src, uv, this.rest, cl.color, inn.color, cl.edge || G)]; }
      const made = make(k, P, p.a.tri, p.a.src, uv, si, sw, p.meta.groups.length > 1 ? p.meta.groups : [], p.meta.groups.length > 1 ? mats[i] : [mats[i][0]], ON_FACE.has(k) ? (d) => hang(p, d, false) : undefined, p.meta.groups.length > 1);
      if (k === 'teeth') { let z = -1e9; for (let j = 2; j < P.length; j += 3) z = Math.max(z, P[j]); const sr = p.a.src as Uint16Array, c = new Float32Array(sr.length * 3); for (let j = 0; j < sr.length; j++) c.fill(1 - 0.94 * smooth((z - P[sr[j] * 3 + 2] - 0.05) / 0.13), j * 3, j * 3 + 3); made.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3)); } // the back teeth lie in the dark of the mouth
      if (/^hair-(?!braid|knot)/.test(k)) { const s = group[group.length - 1], n = s.geometry.attributes.normal as THREE.BufferAttribute, q = s.geometry.attributes.position, c = this.rest.head, d = new THREE.Vector3(), e = new THREE.Vector3(); for (let j = 0; j < n.count; j++) { d.fromBufferAttribute(q, j); d.x -= c.x; d.z -= c.z; d.y = Math.max(0, d.y - c.y - 0.05); d.normalize(); e.fromBufferAttribute(n, j); if (e.dot(d) < 0) e.negate(); e.addScaledVector(d, k === 'hair-long01' ? 2 : 0.7).normalize(); n.setXYZ(j, e.x, e.y, e.z); } } // strands shaded as one round head of hair
    });
    if (suitUv.i >= 0) { // the parts of the uniform move with the cloth below them
      const p = ps[suitUv.i], P = shapes[suitUv.i], body = new Skin3(v, all, src), arm = new Set(bn.flatMap(([k], i) => (/arm|hand|thumb|index|middle|ring|pinky/.test(k) ? [i] : []))), n = P.length / 3, own = new Int32Array(n).fill(-1), sr = p.a.src as Uint16Array; for (let j = 0; j < sr.length; j++) own[sr[j]] = j; const far = (q: number) => { let w = 0; for (let k = 0; k < 4; k++) if (arm.has(p.a.si[own[q] * 4 + k])) w += p.a.sw[own[q] * 4 + k]; return w < 120; };
      const [cl, inn] = this.army(spec), tm = trimmings(this.mat, cl.color, inn.color, cl.edge || G), bits = uniform({ suit: new Skin3(P, p.a.tri, sr), torso: new Skin3(P, p.a.tri, sr, 0.1, far), body, rest: this.rest, tall: this.tall }), used = new Set<string>();
      for (const b of bits) { if (!b.tri.length) continue; used.add(b.mat); const m = b.pos.length / 3, Q = Float32Array.from(b.pos, (x) => x * 10), si = new Uint8Array(m * 4), sw = new Uint8Array(m * 4), id = Uint16Array.from({ length: m }, (_, i) => i); for (let j = 0; j < m; j++) { if (b.bone) { si[j * 4] = bn.findIndex((q) => q[0] === b.bone); sw[j * 4] = 255; continue; } let at = 0, best = 1e9; for (let q = 0; q < n; q++) { if (own[q] < 0) continue; const d = (P[q * 3] - Q[j * 3]) ** 2 + (P[q * 3 + 1] - Q[j * 3 + 1]) ** 2 + (P[q * 3 + 2] - Q[j * 3 + 2]) ** 2; if (d < best) { best = d; at = own[q]; } } for (let k = 0; k < 4; k++) { si[j * 4 + k] = p.a.si[at * 4 + k]; sw[j * 4 + k] = p.a.sw[at * 4 + k]; } } make('uniform-' + b.mat, Q, Uint16Array.from(b.tri), id, Float32Array.from(b.uv), si, sw, [], [tm[b.mat].clone()]); }
      for (const m of Object.values(tm)) m.dispose();
    }
    if (comb) {
      const h = swept(new Skin3(v, all, src), this.rest), m = h.pos.length / 3, hb = new Uint8Array(m * 4), hw = new Uint8Array(m * 4); for (let j = 0; j < m; j++) { hb[j * 4] = hi; hw[j * 4] = 255; } const mesh = make('hair-swept', Float32Array.from(h.pos, (x) => x * 10), Uint16Array.from(h.tri), Uint16Array.from({ length: m }, (_, i) => i), Float32Array.from(h.uv), hb, hw, [], [hairMat]); mesh.geometry.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(h.nor), 3));
    }
    if (spec.extras.includes('flowers') && spec.hair !== 'none') { // a string of jasmine in the hair at the back of the head
      const hs = names.flatMap((k, i) => (/^hair-/.test(k) ? [shapes[i]] : [])), kn = at('hair-knot'), b = new THREE.Box3(), P: number[] = [], T: number[] = [], ball = new THREE.IcosahedronGeometry(1, 1), bp = ball.attributes.position, c = this.rest.head;
      const bud = (x: number, y: number, z: number, r: number) => { const s0 = P.length / 3; for (let j = 0; j < bp.count; j++) { P.push((x + bp.getX(j) * r) * 10, (y + bp.getY(j) * r) * 10, (z + bp.getZ(j) * r) * 10); T.push(s0 + j); } };
      if (kn) { for (let j = 0; j < kn.length; j += 3) b.expandByPoint(new THREE.Vector3(kn[j] / 10, kn[j + 1] / 10, kn[j + 2] / 10)); const o = b.getCenter(new THREE.Vector3()), q = b.getSize(new THREE.Vector3()); for (let i = 0; i < 64; i++) { const a = i / 32 * Math.PI, w = i % 2; bud(o.x + Math.cos(a) * (q.x / 2 + 0.002 + w * 0.004), o.y + Math.sin(a) * (q.y / 2 + 0.002 + w * 0.004), o.z + q.z * 0.12 + w * 0.009, 0.0062); } }
      else for (let i = 0; i < 66; i++) { const a = (i / 65 * 2 - 1) * 1.15, w = (i % 3) - 1, d = new THREE.Vector3(Math.sin(a), 0.28 * Math.cos(a) + 0.42 + w * 0.045, -Math.cos(a)).normalize(), o = new THREE.Vector3(c.x, c.y + 0.06, c.z), u = new THREE.Vector3(); let far = 0; for (const H of hs) for (let j = 0; j < H.length; j += 3) { u.set(H[j] / 10, H[j + 1] / 10, H[j + 2] / 10).sub(o); const t = u.dot(d); if (t > far && u.lengthSq() - t * t < 0.00016) far = t; } if (far > 0.05) { o.addScaledVector(d, far + 0.003); bud(o.x, o.y, o.z, 0.0064); } }
      const m = P.length / 3, hb = new Uint8Array(m * 4), hw = new Uint8Array(m * 4); for (let j = 0; j < m; j++) { hb[j * 4] = hi; hw[j * 4] = 255; } if (m) make('flowers', Float32Array.from(P), Uint16Array.from(T), Uint16Array.from(T), new Float32Array(m * 2), hb, hw, [], [this.mat({ color: '#fffbee', roughness: 0.7 })]); ball.dispose();
    }
    if (spec.grey) for (const s of group) if (s.name.startsWith('hair-')) { const q = s.geometry.attributes.position, c = new Float32Array(q.count * 3), e = this.rest.eye_l, d = new THREE.Color(spec.hairColor), to = [0.42 / Math.max(0.02, d.r), 0.43 / Math.max(0.02, d.g), 0.45 / Math.max(0.02, d.b)]; for (let j = 0; j < q.count; j++) { const n = Math.abs(Math.sin(j * 12.99) * 437.5) % 1, g = spec.grey * smooth((e.y + 0.052 - q.getY(j)) / 0.035) * smooth((Math.abs(q.getX(j)) - 0.05) / 0.015) * (0.35 + 0.65 * n); for (let k = 0; k < 3; k++) c[j * 3 + k] = 1 + (Math.min(60, to[k]) - 1) * g * 0.8; } s.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3)); for (const m of [s.material].flat()) { (m as THREE.MeshStandardMaterial).vertexColors = true; m.needsUpdate = true; } }
    for (const m of old) { this.root.remove(m); m.geometry.dispose(); for (const x of [m.material].flat() as THREE.MeshStandardMaterial[]) { if (m.name !== 'body') { x.map?.dispose(); x.normalMap?.dispose(); } x.dispose(); } }
    if (this.skin && this.skin !== skin) this.skin.t.dispose(); this.skin = skin; if (this.bones.Root) this.root.remove(this.bones.Root); this.bones = Object.fromEntries(list.map((b) => [b.name, b])); this.root.add(list[0], ...group); this.meshes = group; this.spec = spec; this.eye.copy(this.rest.eye_l).setX(0); return true;
  }

  private mat = (o: THREE.MeshPhysicalMaterialParameters) => lit(new THREE.MeshPhysicalMaterial({ roughness: 0.8, side: THREE.DoubleSide, ...o }), 'cloth');
  private army(s: Spec): [Paint, Paint] { const o = OUTFITS.officer.slots; return [{ ...o.officer[1], ...s.cloth.officer }, { ...o.inner[1], ...s.cloth.inner }]; }
  private async paint(k: string, s: Spec): Promise<THREE.Material[]> {
    const M = (o: THREE.MeshPhysicalMaterialParameters) => lit(new THREE.MeshPhysicalMaterial({ roughness: 0.8, side: THREE.DoubleSide, ...o }), /^(hair-|tache|beard)/.test(k) ? 'hair' : 'cloth'), T = async (n: string) => texture(flat(await pic(n)));
    const cards = (map: THREE.Texture, o = {}) => M({ map, alphaTest: 0.32, roughness: 0.6, specularIntensity: 0.22, ...o });
    if (k === 'hair-swept') return [cards(texture(await tinted('strands', s.hairColor, 1.6)), { alphaToCoverage: true, alphaTest: 0.24, roughness: 0.5, sheen: 0.3, sheenRoughness: 0.35, sheenColor: new THREE.Color(s.hairColor).lerp(new THREE.Color('#ffffff'), 0.2) })];
    if (k.startsWith('hair-')) return [cards(texture(await tinted(HAIRPIC[k] || k, s.hairColor, 1.45)), { alphaToCoverage: true, sheen: 0.12, sheenRoughness: 0.5, sheenColor: new THREE.Color(s.hairColor).lerp(new THREE.Color('#ffffff'), 0.25) })];
    if (/^(tache|beard)/.test(k)) return [cards(texture(await tinted('strands', s.hairColor, 1.4)), { alphaToCoverage: true, alphaTest: 0.2, roughness: 0.75 })];
    if (k.startsWith('brows')) return [cards(texture(await brow(k, s.hairColor, s.sex < 0.5 && !!s.lines)), { transparent: true, alphaTest: 0.02, depthWrite: false, roughness: 0.8 })];
    if (k === 'lashes') return [cards(await T(k), { transparent: true, alphaTest: 0.05, depthWrite: false })];
    if (k === 'eyes') return [M({ map: await T('eye-' + s.eyes), roughness: 0.4, specularIntensity: 0.35, side: THREE.FrontSide }), M({ transparent: true, blending: THREE.AdditiveBlending, opacity: 0.2, roughness: 0.03, color: '#000000', side: THREE.FrontSide, depthWrite: false })];
    if (k === 'teeth') { const mix = THREE.MathUtils.lerp; // the picture has dark stains between the teeth; make them clean and even
      const src = flat(await pic(k)) as HTMLCanvasElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d')!; g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { const px = i / 4 % c.width / c.width, py = Math.floor(i / 4 / c.width) / c.height; if (px < 0.375 && py > 0.36) { d[i] = 128; d[i + 1] = 44; d[i + 2] = 46; continue; } /* the roof of the mouth */ const gum = smooth((d[i] / Math.max(1, d[i + 1]) - 1.35) / 0.4) * smooth((d[i] - 60) / 40), y = 0.86 + 0.14 * d[i + 1] / 255; d[i] = mix(238 * y, d[i], gum); d[i + 1] = mix(229 * y, d[i + 1], gum); d[i + 2] = mix(211 * y, d[i + 2], gum); } g.putImageData(im, 0, 0); const map = texture(c); return [M({ map, roughness: 0.35, color: '#ece3d6', vertexColors: true })];
    }
    if (k === 'tongue') return [M({ roughness: 0.6, color: '#8e3438', specularIntensity: 0.3 })];
    if (k === 'bindi') return [M({ color: '#9c0f1c', roughness: 0.5 })]; if (k === 'tilaka') return [M({ color: '#b3121d', roughness: 0.9 })]; if (k === 'vibhuti') return [M({ color: '#dcd8cf', roughness: 1 })];
    if (k === 'necklace' || k === 'earrings' || k === 'bangles') return [M({ color: '#e0a526', metalness: 1, roughness: 0.28 })];
    if (k === 'sandals') return [M({ color: '#5a3a24', roughness: 0.7 })]; if (k === 'shoes') return [M({ map: await T('shoes'), color: '#ffffff', roughness: 0.45 })];
    const o = OUTFITS[s.outfit] || OUTFITS.panche, sl = k === 'pallu' && !o.slots.pallu ? 'saree' : k === 'suit-legs' ? 'suit' : k, d = o.slots[sl]?.[1] || { color: '#d8602a', edge: G, print: 'plain' }, c = { ...d, ...s.cloth[sl] };
    if (k === 'turban') { const q = s.cloth.turban || { color: '#d8602a' }; return [M({ map: texture(print(q.print || 'plain', q.color, q.edge || G), true, 1), bumpMap: texture(weavePic(), false, 0.06), bumpScale: 0.4, roughness: 0.85 })]; }
    const cloth = { sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color(c.color).lerp(new THREE.Color('#fff'), 0.4) };
    if (['shirt', 'tee', 'tee-f'].includes(k)) { const st = k === 'shirt' && c.print === 'stripes'; return [M({ map: st ? await T('shirt-stripe') : texture(await soft(k + '-shade')), normalMap: texture(flat(await pic(k + '-bump')), false), color: c.color, roughness: 0.88, ...cloth })]; }
    if (s.outfit === 'officer') { if (k === 'suit') return []; const w = texture(weavePic(), false, 0.12); return [M({ color: this.army(s)[0].color, bumpMap: w, bumpScale: 0.3, roughness: 0.62 })]; }
    if (k.startsWith('suit') && (c.color.toLowerCase() !== '#ffffff' || s.cloth.tie)) return [M({ map: texture(suitPic(await pic('suit'), c.color, s.cloth.tie)), roughness: 0.9 })];
    if (k === 'jeans' || k === 'jeans-f' || k.startsWith('suit')) return [M({ map: await T(k.startsWith('suit') ? 'suit' : k), color: c.color, roughness: 0.9 })];
    const silk = /^(saree|pallu|langa|blouse)$/.test(k), w = texture(weavePic(), false, 0.12), main = M({ map: texture(print(c.print || 'plain', c.color, c.edge || G), true, 2), bumpMap: w, bumpScale: 0.35, roughness: silk ? 0.55 : 0.88, ...cloth, sheen: silk ? 0.7 : 0.3 });
    return [main, M({ map: texture(zari(c.edge || c.color), true, 0.7), bumpMap: w, bumpScale: 0.35, roughness: 0.42, metalness: silk || k === 'panche' ? 0.55 : 0.1 })];
  }
  look(w: Record<string, number>) { for (const m of this.meshes) if (m.morphTargetInfluences) LOOKS.forEach((k, i) => { m.morphTargetInfluences![i] = w[k] || 0; }); }
  dispose() { this.n++; for (const m of this.meshes) { m.geometry.dispose(); for (const x of [m.material].flat() as THREE.MeshStandardMaterial[]) { x.map?.dispose(); x.dispose(); } } this.root.removeFromParent(); }
}
async function soft(n: string) { const c = flat(await pic(n)), x = c.getContext('2d')!; x.globalCompositeOperation = 'lighten'; x.fillStyle = '#b0b0b0'; x.fillRect(0, 0, c.width, c.height); return c; }
async function brow(k: string, color: string, full = false) { const im = await pic(k), c = canvas(im.width, im.height), x = c.getContext('2d')!; x.drawImage(im, 0, 0); if (full) { x.drawImage(im, 0, 0); x.drawImage(im, 0, 3); } x.globalCompositeOperation = 'source-in'; x.fillStyle = '#' + new THREE.Color(color).multiplyScalar(0.7).getHexString(); x.fillRect(0, 0, c.width, c.height); return c; }

/* ---------- movement ---------- */
export const MOVES: Record<string, string> = { stand: 'ನಿಂತಿರು', walk: 'ನಡಿಗೆ', run: 'ಓಟ', talk: 'ಮಾತು', namaste: 'ನಮಸ್ಕಾರ', wave: 'ಕೈ ಬೀಸು', sad: 'ದುಃಖ', sit: 'ಕುಳಿತಿರು', jump: 'ಜಿಗಿತ', dance: 'ಕುಣಿತ', sleep: 'ಮಲಗು', lean: 'ಮೇಜಿನ ಮೇಲೆ ಬಾಗು', point: 'ಬೆರಳು ತೋರಿಸು', idea: 'ಐಡಿಯಾ, ಬೆರಳು ಮೇಲೆ', laugh: 'ಜೋರಾಗಿ ನಗು', eat: 'ತಿನ್ನು', floor: 'ನೆಲದ ಮೇಲೆ ಕುಳಿತಿರು', crawl: 'ಅಂಬೆಗಾಲು', faint: 'ಮೂರ್ಛೆ ಬೀಳು', ...GESTURES, ...PAIR, ...JOBS };
export const FEEL: Record<string, string> = { none: 'ಸಹಜ', smile: 'ನಗು', sad: 'ದುಃಖ', angry: 'ಕೋಪ', surprise: 'ಆಶ್ಚರ್ಯ', fear: 'ಭಯ', disgust: 'ಅಸಹ್ಯ', side: 'ಓರೆ ನೋಟ', doubt: 'ಅನುಮಾನ', sly: 'ಕುತಂತ್ರ ನಗು', shy: 'ನಾಚಿಕೆ', think: 'ಯೋಚನೆ', bored: 'ಬೇಸರ', sleepy: 'ನಿದ್ದೆಗಣ್ಣು', shut: 'ಕಣ್ಣು ಮುಚ್ಚಿ ನಗು', awe: 'ಹೊಳೆಯುವ ಕಣ್ಣು' };
/** feelings that the eyes tell: what the face does, and where the eyes look (x to the side, y down) */
export const GAZE: Record<string, { w: Record<string, number>; x?: number; y?: number }> = {
  side: { w: {}, x: 0.42 }, doubt: { w: { angry: 0.35, blink: 0.38 }, x: 0.38 }, sly: { w: { smile: 0.45, angry: 0.5, blink: 0.28 }, x: 0.36 }, shy: { w: { smile: 0.5, sad: 0.25, blink: 0.25 }, x: 0.16, y: 0.26 }, think: { w: { surprise: 0.14, mm: 0.3 }, x: 0.3, y: -0.26 },
  bored: { w: { blink: 0.5, sad: 0.15 } }, sleepy: { w: { blink: 0.7, sad: 0.25 }, y: 0.12 }, shut: { w: { smile: 0.6, blink: 1 } }, awe: { w: { surprise: 0.2, smile: 0.6, star: 1 }, y: -0.06 }
};
/** puts a feeling on the face, k how much of it */
export function feelOn(w: Record<string, number>, feel: string, k = 0.9, lid = 1) { const g = GAZE[feel]; if (!g) w[feel] = (w[feel] || 0) + k; else for (const n in g.w) w[n] = n === 'blink' ? Math.max(w.blink || 0, (g.w.blink < 1 ? g.w.blink * lid : 1) * Math.min(1, k / 0.9)) : (w[n] || 0) + g.w[n] * k / 0.9; }
/** the lids of a lifelike face come down sooner than the drawn ones */
export const lidOf = (h: Human) => (h.spec.toon || h.spec.anime ? 1 : 0.55);
/** eyes that wander a little, or look where the feeling sends them */
export function lookTo(h: Human, t: number, feel: string, k = 1) { const g = GAZE[feel], n = Math.floor(t * 0.7), x = Math.sin(n * 12.9) * 0.09, y = Math.sin(n * 7.1) * 0.03, a = g?.x === undefined ? x : x + (g.x + x * 0.3 - x) * k, b = g?.y === undefined ? y : y + (g.y - y) * k, T = h.spec.toon ? 0.92 : 1; for (const n of ['eye_l', 'eye_r']) { const e = h.bones[n]; if (!e) continue; e.quaternion.setFromAxisAngle(Y, a * T).multiply(q2.setFromAxisAngle(X, b * T)); if (h.spec.toon) e.scale.setScalar(1 + 0.17 * Math.min(0.42, Math.hypot(a, b) * T)); /* the ball is narrower than deep: the iris must not sink into it */ } }
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();
/** how high the cloth lies over the knee of a sitting person */
const LAP: Record<string, number> = { frock: 0.185, school: 0.165, kurta: 0.155, kameez: 0.155, panche: 0.118, raitha: 0.118, divya: 0.155, saree: 0.118, langa: 0.135, suit: 0.108 };
const LAP_T: Record<string, number> = { saree: 0.265, langa: 0.255, frock: 0.17, kurta: 0.265, kameez: 0.265, panche: 0.25, raitha: 0.25, divya: 0.265 }; // the same for cartoon people
const smooth = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

/** steps in radians a second */
export const PACE = (toon: boolean, run: boolean) => (toon ? (run ? 11.5 : 7.6) : run ? 9.5 : 5.4);
/** arms back to their own length */
export const unstretch = (h: Human) => { if (!h.bones.Root || !h.arms) return; h.arms = false; for (const s of ['l', 'r']) { h.bones['lowerarm_' + s].position.copy(h.rest['lowerarm_' + s]).sub(h.rest['upperarm_' + s]); h.bones['hand_' + s].position.copy(h.rest['hand_' + s]).sub(h.rest['lowerarm_' + s]); } };
export function pose(h: Human, move: string, t: number, feel = 'none', talk: number | Record<string, number> = 0, grip: '' | 'one' | 'two' | 'fist' | 'head' | 'book' | 'belly' = '', hold = '') {
  const B = h.bones, R = h.rest; if (!B.Root) return; for (const b of Object.values(B)) b.quaternion.identity(); B.Root.position.copy(R.Root); h.root.position.y = 0; h.root.scale.setScalar(1); unstretch(h); const ext: Record<string, number> = { l: 1, r: 1 };
  const turn = (b: string, ax: V3, a: number) => B[b].quaternion.premultiply(q1.setFromAxisAngle(ax, a)), dir = (a: string, b: string) => R[b].clone().sub(R[a]).normalize(), wide = /panche|saree|langa|frock|raitha|divya/.test(h.spec.outfit), br = Math.sin(t * 1.7);
  const both = (f: (s: string, k: number) => void) => { f('l', 1); f('r', -1); };
  // arms hang, elbows and fingers a little bent
  const arm = (s: string, k: number, swing: number, bend: number, out = 0.17) => {
    const d = dir('upperarm_' + s, 'lowerarm_' + s), down = Math.atan2(Math.abs(d.x), -d.y) - out; turn('upperarm_' + s, Z, -k * down); turn('upperarm_' + s, X, swing); const e = dir('lowerarm_' + s, 'hand_' + s), ax = e.clone().cross(Z).normalize(); turn('lowerarm_' + s, ax, bend);
  };
  /** c: how much the fingers bend, near: how far they come together (1: side by side) */
  const fingers = (s: string, c: number, near = 0.55) => {
    const m = dir('hand_' + s, 'middle_01_' + s), pr = R['index_01_' + s].clone().sub(R['pinky_01_' + s]).normalize(), palm = m.clone().cross(pr).multiplyScalar(s === 'l' ? 1 : -1).normalize();
    for (const [f, k] of [['index', 0.8], ['middle', 1], ['ring', 1.1], ['pinky', 1.2]] as [string, number][]) { const d = dir(`${f}_01_${s}`, `${f}_02_${s}`), ax = d.clone().cross(palm).normalize(); for (const j of ['01', '02', '03']) turn(`${f}_${j}_${s}`, ax, c * k); const mid = dir(`middle_01_${s}`, `middle_02_${s}`), flat = (v: V3) => v.addScaledVector(palm, -v.dot(palm)).normalize(), a = flat(d), b = flat(mid); turn(`${f}_01_${s}`, palm, Math.atan2(a.clone().cross(b).dot(palm), a.dot(b)) * near); } turn(`thumb_02_${s}`, dir(`thumb_01_${s}`, `thumb_02_${s}`).cross(palm).normalize(), c * 0.5);
  };
  /** the thumb of a hanging hand lies near the forefinger */
  const thumbIn = (s: string) => { const m = dir('hand_' + s, 'middle_01_' + s), palm = m.clone().cross(R['index_01_' + s].clone().sub(R['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(), a = dir('thumb_01_' + s, 'thumb_02_' + s); a.addScaledVector(palm, -a.dot(palm)).normalize(); turn('thumb_01_' + s, palm, Math.atan2(a.clone().cross(m).dot(palm), a.dot(m)) * 0.5); };
  /** straight fingers side by side along the hand, as when two palms meet */
  const straight = (s: string) => {
    const m = dir('hand_' + s, 'middle_01_' + s); for (const [f, k] of [['index', 1], ['middle', 0], ['ring', -1], ['pinky', -2]] as [string, number][]) { const side = R['index_01_' + s].clone().sub(R['pinky_01_' + s]).normalize(), to = m.clone().addScaledVector(side, k * 0.02).normalize(), one = new THREE.Quaternion().setFromUnitVectors(dir(`${f}_01_${s}`, `${f}_02_${s}`), to), two = new THREE.Quaternion().setFromUnitVectors(dir(`${f}_02_${s}`, `${f}_03_${s}`), to); B[`${f}_01_${s}`].quaternion.copy(one); B[`${f}_02_${s}`].quaternion.copy(one.clone().invert().multiply(two)); B[`${f}_03_${s}`].quaternion.identity(); }
    const palm = m.clone().cross(R['index_01_' + s].clone().sub(R['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(), th = dir('thumb_01_' + s, 'thumb_02_' + s), flat = (v: V3) => v.addScaledVector(palm, -v.dot(palm)).normalize(), a = flat(th), b = m.clone(); B['thumb_01_' + s].quaternion.setFromAxisAngle(palm, Math.atan2(a.clone().cross(b).dot(palm), a.dot(b)) * 0.55); B['thumb_02_' + s].quaternion.identity();
  };
  if (move === 'dash') { pose(h, 'run', t * 1.5, feel, talk); turn('spine_01', X, 0.16); turn('spine_02', X, 0.14); turn('neck_01', X, -0.12); turn('head', X, -0.12); return; }
  const world = (b: string) => B[b].getWorldPosition(new THREE.Vector3()), turnW = (b: string, q: THREE.Quaternion) => { B[b].parent!.getWorldQuaternion(q2); B[b].quaternion.copy(q2.invert().multiply(q)); };
  /** puts a wrist at a place (metres, person's own space) with the elbow towards a side */
  const reach = (s: string, to: V3, pole: V3, fing?: V3, palmTo?: V3) => {
    h.root.updateMatrixWorld(true); h.root.localToWorld(to); const a = world('upperarm_' + s), l1 = R['lowerarm_' + s].distanceTo(R['upperarm_' + s]) * ext[s], l2 = R['hand_' + s].distanceTo(R['lowerarm_' + s]) * ext[s], d = to.clone().sub(a), L = Math.min(d.length(), (l1 + l2) * 0.995); d.normalize(); const rq = h.root.getWorldQuaternion(new THREE.Quaternion()); pole = pole.clone().applyQuaternion(rq);
    const n = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), c = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), el = a.clone().addScaledVector(d, l1 * c).addScaledVector(n, l1 * Math.sqrt(Math.max(0, 1 - c * c))), end = a.clone().addScaledVector(d, L);
    const iq = rq.clone().invert(), aim = (p: string, q: string, d2: V3) => rq.clone().multiply(new THREE.Quaternion().setFromUnitVectors(dir(p, q), d2.normalize().applyQuaternion(iq))); /* turned in the person's own space, so that facing another way never twists the arm */
    turnW('upperarm_' + s, aim('upperarm_' + s, 'lowerarm_' + s, el.clone().sub(a))); B['upperarm_' + s].updateMatrixWorld(true); turnW('lowerarm_' + s, aim('lowerarm_' + s, 'hand_' + s, end.sub(el))); B['lowerarm_' + s].updateMatrixWorld(true);
    if (fing && palmTo) { const f0 = dir('hand_' + s, 'middle_01_' + s), p0 = f0.clone().cross(R['index_01_' + s].clone().sub(R['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(), basis = (m: THREE.Matrix4, f: V3, p: V3) => { const c2 = f.clone().cross(p).normalize(); return m.makeBasis(f, c2.clone().cross(f), c2); }; basis(m1, f0, p0); basis(m2, fing.clone().normalize(), palmTo.clone()); turnW('hand_' + s, rq.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(m2.multiply(m1.transpose())))); }
  };
  const T = !!h.spec.toon, S = T ? h.tall * 0.62 : h.tall, sh = R.upperarm_l, chest = R.spine_03.y + 0.02 * S, long = R.lowerarm_l.distanceTo(R.upperarm_l) + R.hand_l.distanceTo(R.lowerarm_l);
  both((s, k) => turn('clavicle_' + s, Z, -k * 0.1)); /* shoulders down, so that the upper arm turns less */
  const down = move === 'floor' || h.low && /eat|laugh|point|namaste|wave|sad/.test(move); // sits on the floor
  /** an arm hanging from the shoulder, swung forward by an angle */
  const loose = (s: string, k: number, a: number, len = 0.985) => { h.root.updateMatrixWorld(true); const p = h.root.worldToLocal(world('upperarm_' + s)), L = long * len; reach(s, new THREE.Vector3(p.x + k * L * (h.spec.outfit === 'frock' ? 0.25 : wide ? 0.21 : 0.19), p.y - L * Math.cos(a) * 0.99, p.z + L * Math.sin(a)), new THREE.Vector3(k * 0.45, 0, -1), new THREE.Vector3(-k * 0.02, -Math.cos(a + 0.12), Math.sin(a + 0.12)), new THREE.Vector3(-k, 0, -0.25).normalize()); };
  both((s, k) => { turn('thigh_' + s, Z, -k * 0.055); turn('foot_' + s, Z, k * 0.055); }); turn('spine_02', X, 0.012 * br); turn('spine_03', X, 0.018 * br); const out = wide ? 0.2 : 0.15;
  /** the legs of someone who walks: a foot that is down stays on its place while the body goes over it, the heel comes up, the foot swings to the front */
  let sink: number | null = null; const steps = (w: number, run: boolean) => {
    const l1 = R.calf_l.distanceTo(R.thigh_l), l2 = R.foot_l.distanceTo(R.calf_l), L = l1 + l2, v = h.pace || (run ? 3 : 1.2) * (h.tall / 1.7) * (T ? 0.6 : 1), most = (run ? 0.5 : 0.46) * L, f = Math.max(0.22, Math.min(run ? 0.42 : 0.53, most * w / Math.PI / v)), A = Math.min(most * 1.15, v * f * Math.PI / w), mid = -(run ? 0.05 : 0.1) * A, high = R.foot_l.y - h.floor, tip = R.ball_l.clone().sub(R.foot_l), hip = R.thigh_l.y - R.foot_l.y, reachY = (z: number) => Math.sqrt(Math.max(0.2, (L * 0.992) ** 2 - z * z)), c = Math.cos(2 * t * w), far = hip - reachY(A * (run ? 0.86 : 0.96));
    sink = run ? Math.max(0.03 * L, far) + 0.05 * L * c : 0.008 * L + Math.max(0, far) * (0.5 - 0.5 * c); h.root.updateMatrixWorld(true); const rq = h.root.getWorldQuaternion(new THREE.Quaternion()), iq = rq.clone().invert();
    both((s, k) => {
      const p = (((t * w + (k > 0 ? 0 : Math.PI)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), u = (p - Math.PI) / (2 * Math.PI * f) + 0.5, down = u >= 0 && u <= 1; let z: number, tilt: number, up = 0, toe = 1; const off = run ? 0.95 : 0.62, on = run ? -0.12 : -0.3;
      if (down) { z = mid + A * (1 - 2 * u); tilt = u < 0.2 ? on * (1 - smooth(u / 0.2)) : off * smooth((u - (run ? 0.45 : 0.55)) / (run ? 0.55 : 0.45)) * (run ? 1 : 1); }
      else { const q = ((p - Math.PI - Math.PI * f + 4 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI * (1 - f)), q3 = q * q * q, m = -2 * A * (1 - f) / f * (run ? 0.35 : 1); z = mid - A * (2 * q3 - 3 * q * q + 1) + m * (q3 - 2 * q * q + q) + A * (3 * q * q - 2 * q3) + m * (q3 - q * q); toe = 1 - 0.7 * smooth(q / 0.3); tilt = q < 0.6 ? off * (1 - smooth(q / 0.6)) : on * smooth((q - 0.6) / 0.4); up = (run ? 0.36 : 0.075) * L * Math.sin(Math.PI * Math.pow(q, run ? 0.75 : 0.85)); }
      // the foot turns on its ball when the heel is up, on its heel when the toes are up
      const to = new THREE.Vector3(R['foot_' + s].x * (run ? 0.72 : 0.82), h.floor + high + up + sink!, R['foot_' + s].z + z); if (tilt > 0) { const y = tip.y * Math.cos(tilt) - tip.z * Math.sin(tilt), z1 = tip.y * Math.sin(tilt) + tip.z * Math.cos(tilt); to.y += tip.y - y; to.z += tip.z - z1; }
      h.root.localToWorld(to); const a = world('thigh_' + s), d = to.clone().sub(a), D = Math.min(d.length(), L * 0.998); d.normalize(); const pole = new THREE.Vector3(k * 0.1, 0, 1).applyQuaternion(rq), n = pole.addScaledVector(d, -pole.dot(d)).normalize(), c1 = (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), knee = a.clone().addScaledVector(d, l1 * c1).addScaledVector(n, l1 * Math.sqrt(Math.max(0, 1 - c1 * c1))), end = a.clone().addScaledVector(d, D);
      const aim = (x: string, y: string, d2: V3) => rq.clone().multiply(new THREE.Quaternion().setFromUnitVectors(dir(x, y), d2.normalize().applyQuaternion(iq))); turnW('thigh_' + s, aim('thigh_' + s, 'calf_' + s, knee.clone().sub(a))); B['thigh_' + s].updateMatrixWorld(true); turnW('calf_' + s, aim('calf_' + s, 'foot_' + s, end.sub(knee))); B['calf_' + s].updateMatrixWorld(true); turnW('foot_' + s, rq.clone().multiply(new THREE.Quaternion().setFromAxisAngle(X, tilt))); if (tilt > 0) B['ball_' + s].quaternion.setFromAxisAngle(X, -tilt * toe);
    });
  };
  if (move === 'walk' || move === 'run') {
    const run = move === 'run', kid = h.spec.age < 13, w = T ? PACE(T, run) : run ? 8.4 : wide ? (kid ? 5.1 : 6.6) : 5.4; turn('spine_01', X, run ? 0.2 : 0.04); turn('spine_02', Y, Math.sin(t * w) * 0.09); turn('pelvis', Y, -Math.sin(t * w) * 0.07); turn('pelvis', Z, Math.cos(t * w) * 0.03); turn('neck_01', X, run ? -0.12 : -0.02); steps(w, run);
    both((s, k) => { const a = -Math.sin(t * w + (k > 0 ? 0 : Math.PI)); if (run) arm(s, k, -a * 0.8, 1.45, out); else loose(s, k, 0.08 + a * 0.4, 0.975 - 0.03 * Math.max(0, a)); fingers(s, run ? 0.75 : 0.25); });
  } else if (move === 'sit') { both((s, k) => { turn('thigh_' + s, X, -1.5); turn('thigh_' + s, Y, k * 0.05); turn('calf_' + s, X, 1.5); fingers(s, 0.2); }); turn('spine_01', X, -0.03); } else {
    const sw = Math.sin(t * 0.8) * 0.02; turn('pelvis', Z, sw); both((s) => turn('thigh_' + s, Z, -sw)); turn('spine_02', Z, -sw); if (move === 'sad') { turn('spine_02', X, 0.1); turn('spine_03', X, 0.16); turn('neck_01', X, 0.24); turn('head', X, 0.18 + 0.02 * br); }
    both((s, k) => { loose(s, k, 0.06 + 0.01 * br); fingers(s, 0.24); if (!h.spec.toon) thumbIn(s); });
  }
  if (move === 'namaste') { const o = 0.012 * S / 1.7, z = sh.z + 0.19 * S; both((s, k) => { reach(s, new THREE.Vector3(k * o * (T ? (HANDS(h.spec) > 1 ? 4.2 : 2.1) : 1.6), chest - 0.02 * S, z), new THREE.Vector3(k, -0.55, -0.1), new THREE.Vector3(0, 1, 0.18), new THREE.Vector3(-k, 0, 0)); if (T) fingers(s, HANDS(h.spec) > 1 ? 0.06 : -0.46); else straight(s); }); turn('neck_01', X, 0.1 + 0.08 * smooth(Math.sin(t * 1.3))); }
  if (move === 'lean') { const c = T ? 0.5 : 1; turn('spine_01', X, 0.2 * c); turn('spine_02', X, 0.17 * c + 0.015 * br); turn('spine_03', X, 0.1 * c); turn('neck_01', X, -0.2 * c); turn('head', X, -0.12 * c); both((s, k) => { reach(s, new THREE.Vector3(k * (sh.x + 0.19 * S / 1.7), h.floor + (T ? 0.52 * h.tall : 0.985), sh.z + (T ? 0.34 : 0.4) * S / 1.7), new THREE.Vector3(k, 0.25, -0.5), new THREE.Vector3(-k * 0.25, -0.12, 1), new THREE.Vector3(0, -1, 0)); fingers(s, 0.12); }); }
  if (move === 'wave') { const a = Math.sin(t * 7) * 0.28; reach('r', new THREE.Vector3(-sh.x - (T ? 0.3 : 0.1) * S - a * 0.09 * S, sh.y + (T ? 0.1 : 0.17) * S, sh.z + 0.1 * S), new THREE.Vector3(-0.8, -1, 0), new THREE.Vector3(-a, 1, 0.05), new THREE.Vector3(0, 0, 1)); B.lowerarm_r.updateMatrixWorld(true); for (const f of ['index', 'middle', 'ring', 'pinky']) for (const j of ['01', '02', '03']) B[`${f}_${j}_r`].quaternion.identity(); }
  if (move === 'talk') { const g = 0.5 + 0.5 * Math.sin(t * 1.9), u = 0.5 + 0.5 * Math.sin(t * 1.3 + 1); reach('r', new THREE.Vector3(-sh.x * 0.95 - 0.05 * S * g, chest - 0.13 * S + 0.07 * S * g, sh.z + 0.2 * S), new THREE.Vector3(-0.6, -1, -0.5), new THREE.Vector3(0.35 - 0.3 * g, 0.45, 1), new THREE.Vector3(0.6, 0.5 * g + 0.2, -0.1).normalize()); if (u > 0.02) reach('l', new THREE.Vector3(sh.x * 0.9 + 0.04 * S * u, chest - 0.2 * S + 0.05 * S * u, sh.z + 0.17 * S), new THREE.Vector3(0.6, -1, -0.5), new THREE.Vector3(-0.3, 0.3, 1), new THREE.Vector3(-0.6, 0.4, -0.1).normalize()); turn('head', Y, Math.sin(t * 0.9) * 0.1); turn('head', X, Math.sin(t * 2.3) * 0.04); }
  if (move === 'sit') both((s, k) => { h.root.updateMatrixWorld(true); const kn = h.root.worldToLocal(world('calf_' + s)); reach(s, new THREE.Vector3(kn.x + k * 0.01, kn.y + (T ? LAP_T[h.spec.outfit] ?? 0.075 : LAP[h.spec.outfit] ?? 0.086) * S / 1.7 + 0.015, kn.z - (T && LAP_T[h.spec.outfit] ? 0.02 : 0.11) * S / 1.7), new THREE.Vector3(k, -0.3, -0.8), new THREE.Vector3(-k * 0.12, -0.12, 1), new THREE.Vector3(0, -1, 0)); });
  if (move === 'jump') { // crouch with the arms back, spring up with the arms, knees drawn up in the air, land softly
    const p = (t * 0.95) % 1, c = p < 0.24 ? smooth(p / 0.24) : p < 0.38 ? 1 - smooth((p - 0.24) / 0.14) : p < 0.7 ? 0.32 * Math.sin((p - 0.38) / 0.32 * Math.PI) : 0.75 * smooth((p - 0.7) / 0.09) * (1 - smooth((p - 0.8) / 0.2)), air = smooth((p - 0.3) / 0.08) * (1 - smooth((p - 0.62) / 0.09)), a = smooth((p - 0.24) / 0.18) * (1 - smooth((p - 0.6) / 0.28)), back = p < 0.5 ? smooth(p / 0.2) * (1 - a) : 0;
    both((s) => { turn('thigh_' + s, X, -0.85 * c); turn('calf_' + s, X, 1.5 * c); turn('foot_' + s, X, -0.65 * c * (1 - air) + 0.5 * air); }); turn('spine_02', X, 0.35 * c); h.root.updateMatrixWorld(true);
    both((s, k) => { const g = -0.75 * back + 0.3 * a, q = h.root.worldToLocal(world('upperarm_' + s)), to = new THREE.Vector3(q.x + k * long * (wide ? 0.21 : 0.19), q.y - long * Math.cos(g) * 0.96, q.z + long * Math.sin(g)).lerp(new THREE.Vector3(k * (sh.x + (T ? 0.32 : 0.13) * S), sh.y + (T ? 0.1 : 0.2) * S, sh.z + 0.1 * S), a); to.x += k * 0.16 * S * Math.sin(Math.PI * a); to.z += 0.1 * S * Math.sin(Math.PI * a); const o = g + (Math.PI - 0.1 - g) * a, f = new THREE.Vector3(0, -Math.cos(o), Math.sin(o)) /* the hand swings up by way of the front */, pm = new THREE.Vector3(-k, 0, -0.25 + 0.45 * a); pm.addScaledVector(f, -pm.dot(f)).normalize(); reach(s, to, new THREE.Vector3(k * (0.45 + 0.55 * a), -0.4 * a, -1 + 0.5 * a), f, pm); });
  }
  if (move === 'dance') { const w = t * 5.2, a = Math.sin(w), b = Math.sin(w / 2); turn('pelvis', Z, 0.09 * a); turn('pelvis', Y, 0.16 * b); turn('spine_02', Z, -0.13 * a); turn('spine_03', Y, -0.2 * b); turn('head', Z, 0.1 * a); both((s, k) => { const u = Math.max(0, k * a); turn('thigh_' + s, X, -0.5 * u); turn('thigh_' + s, Z, k * 0.1); turn('calf_' + s, X, 0.95 * u); const q = 0.5 + 0.5 * Math.sin(w / 2 + (k > 0 ? 0 : Math.PI)); reach(s, new THREE.Vector3(k * (sh.x + (T ? 0.3 : 0.2 - 0.06 * q) * S), sh.y - 0.1 * S + (T ? 0.18 : 0.3) * S * q, sh.z + 0.14 * S), new THREE.Vector3(k, -0.7, -0.3), new THREE.Vector3(-k * 0.4 * q, 1, 0.2), new THREE.Vector3(-k * 0.2, 0.1, 1).normalize()); }); }
  if (move === 'idea') { const p = Math.sin(t * 2.2) * 0.012 * S; reach('r', new THREE.Vector3(-sh.x - (T ? 0.24 : 0.07) * S, sh.y + (T ? 0.11 : 0.1) * S + p, sh.z + (T ? 0.13 : 0.2) * S), new THREE.Vector3(-0.7, -1, -0.1), new THREE.Vector3(-0.08, 1, 0.06), new THREE.Vector3(0.12, 0, 1).normalize()); fingers('r', T ? 1.5 : 1.35); if (T) for (const f of ['middle', 'ring', 'pinky']) B[f + '_03_r'].quaternion.identity(); for (const j of ['01', '02', '03']) B[`index_${j}_r`].quaternion.identity(); turn('head', Z, 0.05); turn('head', X, -0.04 + 0.015 * br); turn('spine_03', Z, 0.03); }
  if (move === 'point') { reach('r', new THREE.Vector3(-sh.x * 0.8, sh.y - 0.02 * S, sh.z + long * 0.93), new THREE.Vector3(-0.7, -1, 0), new THREE.Vector3(0.1, 0.06 * Math.sin(t * 8), 1), new THREE.Vector3(0.7, -0.7, 0).normalize()); fingers('r', 1.1); for (const j of ['01', '02', '03']) B[`index_${j}_r`].quaternion.identity(); turn('spine_02', X, 0.08); }
  if (move === 'laugh') { const a = Math.sin(t * 17) * 0.5 + 0.5; turn('spine_01', X, -0.05); turn('spine_03', X, 0.05 * a); turn('neck_01', X, -0.12 - 0.05 * a); turn('head', Z, 0.05 * Math.sin(t * 2.3)); both((s, k) => { turn('clavicle_' + s, Z, k * 0.07 * a); reach(s, new THREE.Vector3(k * 0.06 * S, R.pelvis.y + 0.1 * S + 0.006 * a * S, sh.z + 0.15 * S), new THREE.Vector3(k, -0.3, -0.3), new THREE.Vector3(-k, 0, 0.3), new THREE.Vector3(0, 0, -1)); }); }
  if (down) { both((s, k) => { turn('thigh_' + s, X, -1.53); turn('thigh_' + s, Y, k * (T ? 0.32 : 0.07)); turn('calf_' + s, X, 0.06); turn('foot_' + s, X, -0.15); }); turn('spine_01', X, 0.06); if (move === 'floor' && !grip) both((s, k) => { reach(s, new THREE.Vector3(k * (T ? sh.x + 0.03 * S : 0.13 * S), R.pelvis.y + (T ? 0.05 : 0.108) * S, sh.z + (T ? 0.2 : 0.25) * S), new THREE.Vector3(k, -0.2, -0.6), new THREE.Vector3(-k * 0.1, -0.35, 1), new THREE.Vector3(0, -1, -0.2).normalize()); }); }
  if (move === 'eat') { const p = (t * 0.55) % 1, c = smooth(p / 0.25) * (1 - smooth((p - 0.5) / 0.25)), e = h.eye, low2 = new THREE.Vector3(-sh.x * 0.8, chest - 0.08 * S, sh.z + 0.2 * S), up = new THREE.Vector3(-0.035 * S, e.y - (T ? 0.17 : 0.085) * S - (grip ? (T ? 0.08 : 0.085) : 0), /* the thing stands above the hand */ e.z + (T ? 0.1 : 0.055) * S); reach('r', low2.lerp(up, c), new THREE.Vector3(-1, -0.7, 0), new THREE.Vector3(0.45, 0.6, 0.5 - 0.5 * c), new THREE.Vector3(0.5, 0.4, -0.7).normalize()); fingers('r', 0.55); }
  if (move === 'crawl') { // on hands and knees; the hips stay where the person stands
    const w = 6.2, leg = R.thigh_l.distanceTo(R.calf_l), tilt = Math.max(0.95, Math.min(1.5, 1.32 + (leg - long) / S)); turn('pelvis', X, tilt); turn('pelvis', Z, 0.05 * Math.sin(t * w)); turn('neck_01', X, -tilt * 0.42); turn('head', X, -tilt * 0.42); turn('head', Z, 0.05 * Math.sin(t * w));
    both((s, k) => { const a = Math.sin(t * w + (k > 0 ? 0 : Math.PI)) * 0.26; turn('thigh_' + s, X, -tilt - a); turn('calf_' + s, X, 1.5 + a * 0.6); turn('foot_' + s, X, 0.9); }); h.root.updateMatrixWorld(true); const fl = Math.min(...['l', 'r'].map((s) => h.root.worldToLocal(world('calf_' + s)).y)) - 0.045 * S;
    both((s, k) => { const a = Math.sin(t * w + (k > 0 ? Math.PI : 0)), p = h.root.worldToLocal(world('upperarm_' + s)); reach(s, new THREE.Vector3(p.x + k * 0.02 * S, fl + (0.05 + 0.05 * Math.max(0, Math.cos(t * w + (k > 0 ? Math.PI : 0)))) * S, p.z + 0.05 * S + a * 0.09 * S), new THREE.Vector3(k * 0.5, 0, -1), new THREE.Vector3(-k * 0.1, -0.12, 1), new THREE.Vector3(0, -1, 0)); fingers(s, 0.05); });
  }
  const rig: Rig = { h, t, turn, reach, fingers, straight, sh, L: long, toon: T }; h.posing?.(rig); if (isJob(move)) work(move, rig, hold); else if (isGesture(move) && (!grip || grip === 'one')) gesture(move, rig, !!grip); else if (grip && grip !== 'one' && grip !== 'two') { if (!/crawl|sleep|faint/.test(move)) carry(grip, rig, move !== 'walk' && move !== 'run'); }
  else if (grip && !/crawl|sleep|faint|eat/.test(move)) { const b = 0.006 * S * br; if (grip === 'two') both((s, k) => { reach(s, new THREE.Vector3(k * 0.128 * S, chest - 0.07 * S + b, sh.z + 0.25 * S), new THREE.Vector3(k, -0.8, -0.3), new THREE.Vector3(-k * 0.15, 0.1, 1), new THREE.Vector3(-k, 0.15, 0).normalize()); fingers(s, 0.22); }); else { reach('r', new THREE.Vector3(-sh.x * 0.75, chest - 0.02 * S + b, sh.z + 0.23 * S), new THREE.Vector3(-0.8, -1, -0.2), new THREE.Vector3(0.35, 0.15, 1), new THREE.Vector3(0.25, 1, -0.1).normalize()); fingers('r', 0.4); } }
  const two = inPair(move), kneel = move === 'tickle' && !!h.mate?.kneel; if (two) pairPose(move, { t, T, S, sh, long, turn, reach, fingers, longer: (s, to) => { h.root.updateMatrixWorld(true); const k = Math.max(1, Math.min(T ? 1.7 : 1.15, h.root.worldToLocal(world('upperarm_' + s)).distanceTo(to) / (long * 0.96))); if (k === 1) return; ext[s] = k; h.arms = true; for (const b of ['lowerarm_', 'hand_']) B[b + s].position.multiplyScalar(k); } }, h.mate);
  if (move === 'faint') { // sways, the knees give way, falls back and lies
    const a = smooth((t - 0.45) / 0.85), b = Math.sin(Math.PI * smooth((t - 0.3) / 1)), s0 = Math.sin(Math.min(t, 0.5) * 12) * 0.06 * (1 - a); turn('spine_02', Z, s0); turn('head', X, -0.3 * Math.min(1, t / 0.4) * (1 - a)); turn('head', Y, 0.3 * a); both((s, k) => { turn('thigh_' + s, X, -0.75 * b); turn('calf_' + s, X, 1.25 * b); turn('foot_' + s, X, 0.5 * a - 0.5 * b * (1 - a)); turn('upperarm_' + s, Z, k * 0.5 * Math.max(b, 0.55 * a)); }); turn('Root', X, -Math.PI / 2 * a); if (T) turn('neck_01', X, 0.42 * a);
    h.root.updateMatrixWorld(true); const y0 = h.root.getWorldPosition(new THREE.Vector3()).y, g = (n: string, q: number) => world(n).y - q * S; h.root.position.y = y0 - Math.min(g('pelvis', T ? 0.125 : 0.068), g('spine_03', 0.05), ...['l', 'r'].map((s) => world('foot_' + s).y - (R['foot_' + s].y - h.floor) * (1 - a) - 0.03 * S * a)); if (t > 1.15 && t < 1.45) h.root.position.y += 0.035 * S * Math.sin((t - 1.15) / 0.3 * Math.PI); h.look(t < 0.45 ? { [feel === 'none' ? 'surprise' : feel]: 0.9 } : { blink: Math.min(1, (t - 0.45) / 0.2), aa: 0.25 }); return; }
  if (move === 'sleep') { turn('Root', X, -Math.PI / 2); turn('head', Y, 0.25); both((s, k) => { turn('thigh_' + s, Z, k * 0.05); turn('foot_' + s, X, 0.5); }); h.root.updateMatrixWorld(true); const y0 = h.root.getWorldPosition(new THREE.Vector3()).y; h.root.position.y = y0 + (T ? 0.125 : 0.068) * S - world('pelvis').y; if (T) { turn('neck_01', X, 0.42); turn('head', X, 0.1); } h.look({ blink: 1 }); return; }
  // stand on the floor
  h.root.updateMatrixWorld(true); const ground = h.root.getWorldPosition(new THREE.Vector3()).y; let low = 1e9; if (two && !kneel) low = h.floor + ground; else if (move === 'crawl' || kneel) both((s) => { low = Math.min(low, world('calf_' + s).y - 0.045 * S); }); else if (down || move === 'tapas') low = world('pelvis').y - (T ? 0.074 : 0.075) * S; else both((s) => { const f = world('foot_' + s).y - (R['foot_' + s].y - h.floor), b = world('ball_' + s).y - (R['ball_' + s].y - h.floor); low = Math.min(low, f, b); }); if (!/sit|crawl|tapas/.test(move) && !down && !two) low = Math.min(low, ground + h.floor + (move === 'run' ? 0.085 : 0.045) * S / 1.7); h.root.position.y = move === 'soar' ? 0.3 * S / 1.7 - h.floor : sink !== null ? -h.floor - sink : ground - low; if (move === 'jump') { const p = (t * 0.95) % 1; if (p > 0.36 && p < 0.72) h.root.position.y += 0.4 * S / 1.7 * Math.sin((p - 0.36) / 0.36 * Math.PI); }
  // face
  const w: Record<string, number> = {}, bl = t % 3.7; w.blink = bl < 0.16 ? Math.sin(bl / 0.16 * Math.PI) : 0; const fe = move === 'sad' && feel === 'none' ? 'sad' : feel; if (fe !== 'none') feelOn(w, fe, 0.9, lidOf(h)); if (fe === 'surprise' || fe === 'fear') w.blink *= 0.8; if (fe === 'none' || fe === 'side') w.calm = 1; // a calm face, not a stern one
  if (move === 'laugh') { w.smile = 1; w.aa = 0.45 + 0.35 * Math.sin(t * 17); w.blink = 0.85; delete w.calm; } if (move === 'eat') { const p = (t * 0.55) % 1; w.aa = 0.75 * smooth((p - 0.1) / 0.12) * (1 - smooth((p - 0.34) / 0.1)); w.mm = p > 0.45 ? 0.5 + 0.4 * Math.sin(t * 13) : 0; }
  if (!T && !h.spec.anime) { const q = w.surprise > 0.5 ? 'surprise' : w.fear ? 'fear' : ''; if (q) { w[q] = 0.8; w[q === 'fear' ? 'aa' : 'oh'] = q === 'fear' ? 0.05 : 0.25; } } // a rounder mouth
  if (two) pairFace(move, t, w, feel);
  if (typeof talk === 'object') for (const k in talk) w[k] = (w[k] || 0) + talk[k]; else if (move === 'talk' || talk) { const V = ['aa', 'mm', 'ee', 'oh', 'aa', 'ff', 'oo', 'ee', 'mm', 'oh'], p = t * 7.5, i = Math.floor(p), f = smooth(p - i), on = 0.45 + 0.4 * Math.sin(t * 2.1) ** 2; w[V[i % 10]] = (w[V[i % 10]] || 0) + (1 - f) * on; w[V[(i + 1) % 10]] = (w[V[(i + 1) % 10]] || 0) + f * on; }
  lookTo(h, t, fe); h.look(w);
}

/** a clip for GLB files, sampled from pose() */
export function clip(h: Human, move: string, secs: number, fps = 24, feel = 'none') {
  const n = Math.round(secs * fps), ts = Array.from({ length: n + 1 }, (_, i) => i / fps), q: Record<string, number[]> = {}, p: number[] = [], y0 = h.root.position.y; for (const k in h.bones) q[k] = [];
  for (const t of ts) { pose(h, move, t, feel); for (const k in h.bones) q[k].push(...h.bones[k].quaternion.toArray()); p.push(h.rest.Root.x, h.rest.Root.y + h.root.position.y, h.rest.Root.z); } h.root.position.y = y0;
  return new THREE.AnimationClip(move, secs, [new THREE.VectorKeyframeTrack('Root.position', ts, p), ...Object.entries(q).map(([k, v]) => new THREE.QuaternionKeyframeTrack(k + '.quaternion', ts, v))]);
}

/** a wooden stool for a person who sits */
export function stool() { const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: '#7a4b2a', roughness: 0.6 }), bit = (w: number, h: number, d: number, x: number, y: number, z: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wood); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); }; bit(0.46, 0.07, 0.4, 0, 0.965, 0); for (const x of [-0.19, 0.19]) for (const z of [-0.16, 0.16]) bit(0.045, 0.93, 0.045, x, 0.465, z); g.visible = false; return g; }
export function seat(m: Human, s: THREE.Group, move: string) { s.visible = move === 'sit'; if (!s.visible) return; const h = m.rest.thigh_l.y - m.floor - 0.095 * m.tall + m.root.position.y + m.floor; s.scale.set(m.tall / 1.7, Math.max(0.1, h), m.tall / 1.7); s.position.set(0, 0, -0.03 * m.tall); }
