// The part of the photo face that every person needs when it is drawn: where the 468 points lie on the head, the bend, and the skin patch.
// lib/humans/face-map.json was measured on pictures of 24 known heads (median error below one millimetre).
import type { Pack } from './human';
export type FaceMap = number[][];
let map: Promise<FaceMap> | null = null, ready: FaceMap | null = null;
export const faceMap = () => (map ||= (async () => { const r = await fetch(new URL('lib/humans/face-map.json', document.baseURI)); if (!r.ok) throw new Error('face-map'); return (ready = await r.json() as FaceMap); })().catch((e) => { map = null; throw e; }));
export const mapNow = () => ready;
/** the part of the skin picture that holds the face: left, top, width, height; and the pixels of the patch */
export const PATCH = [0.775, 0.375, 0.205, 0.27], PN = 512;

/* the bend: one small move for each point, in tenths of a millimetre */
export const packBend = (b: Float32Array) => { const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = Math.max(-127, Math.min(127, Math.round(b[i] * 1000))) + 128; return btoa(String.fromCharCode(...u)); };
export function unpackBend(s: string) { try { const t = atob(s); if (t.length !== 468 * 3) return null; return Float32Array.from(t, (c) => (c.charCodeAt(0) - 128) / 1000); } catch { return null; } }
const SIG = 0.09, REACH = SIG * 3.2;
/** moves the head with its points; far from the face nothing moves */
export function bend(v: Float32Array, map: FaceMap, b: Float32Array) {
  const P = new Float32Array(468 * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < 468; i++) { const [a, c, d, u, w, q] = map[i]; for (let k = 0; k < 3; k++) { const x = v[a * 3 + k] * u + v[c * 3 + k] * w + v[d * 3 + k] * q; P[i * 3 + k] = x; lo[k] = Math.min(lo[k], x - REACH); hi[k] = Math.max(hi[k], x + REACH); } }
  const grid = new Map<number, number[]>(), cell = (x: number, y: number, z: number) => Math.floor((x - lo[0]) / REACH) * 10000 + Math.floor((y - lo[1]) / REACH) * 100 + Math.floor((z - lo[2]) / REACH); for (let i = 0; i < 468; i++) { const k = cell(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); (grid.get(k) || grid.set(k, []).get(k)!).push(i); }
  for (let j = 0; j < v.length; j += 3) { const x = v[j], y = v[j + 1], z = v[j + 2]; if (x < lo[0] || y < lo[1] || z < lo[2] || x > hi[0] || y > hi[1] || z > hi[2]) continue; let s = 0.35, dx = 0, dy = 0, dz = 0;
    for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) for (let d = -1; d < 2; d++) for (const i of grid.get(cell(x + a * REACH, y + c * REACH, z + d * REACH)) || []) { const r = (P[i * 3] - x) ** 2 + (P[i * 3 + 1] - y) ** 2 + (P[i * 3 + 2] - z) ** 2; if (r > REACH * REACH) continue; const w = Math.exp(-r / 2 / SIG / SIG); s += w; dx += w * b[i * 3]; dy += w * b[i * 3 + 1]; dz += w * b[i * 3 + 2]; }
    v[j] += dx / s; v[j + 1] += dy / s; v[j + 2] += dz / s; }
}

let veil: Float32Array | null = null;
/** how much of the photo lies on each texel: all inside the face, nothing at its rim, in the mouth and behind the lids */
export function veilOf(base: Pack, map: FaceMap, v: Float32Array) {
  if (veil) return veil; const N = PN, tri = base.a.tri as Uint16Array, src = base.a.src as Uint16Array, uv = base.a.uv as Uint16Array, [u0, v0, du, dv] = PATCH, nb = 13380, o = new Float32Array(N * N), pt = (i: number, k: number) => { const [a, b, c, u, w, q] = map[i]; return v[a * 3 + k] * u + v[b * 3 + k] * w + v[c * 3 + k] * q; };
  const ring = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109].map((i) => [pt(i, 0), pt(i, 1)]);
  const edge = (x: number, y: number) => { let inside = false, d = 1e9; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, ay] = ring[i], [bx, by] = ring[j]; if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside; const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); d = Math.min(d, Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t)); } return inside ? d : -d; };
  const x0 = -1.1, y0 = pt(152, 1) - 0.3, Z = 256, zs = Z / 2.4, zb = new Float32Array(Z * Z).fill(-1e9), each = (A: number[], n: number, f: (x: number, y: number, p: number, q: number, r: number) => void) => { const [ax, ay, bx, by, cx, cy] = A, d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (Math.abs(d) < 1e-9) return; for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))), y1 = Math.min(n - 1, Math.ceil(Math.max(ay, by, cy))); y <= y1; y++) for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))), x1 = Math.min(n - 1, Math.ceil(Math.max(ax, bx, cx))); x <= x1; x++) { const p = ((bx - x) * (cy - y) - (cx - x) * (by - y)) / d, q = ((cx - x) * (ay - y) - (ax - x) * (cy - y)) / d, r = 1 - p - q; if (p > -0.02 && q > -0.02 && r > -0.02) f(x, y, p, q, r); } };
  const T: number[] = []; for (let i = 0; i < tri.length; i += 3) if ([0, 1, 2].every((k) => { const a = src[tri[i + k]]; return a < nb && v[a * 3 + 1] > y0 - 0.5; })) T.push(i);
  for (const i of T) { const [a, b, c] = [0, 1, 2].map((k) => src[tri[i + k]]); each([a, b, c].flatMap((k) => [(v[k * 3] - x0) * zs, (v[k * 3 + 1] - y0) * zs]), Z, (x, y, p, q, r) => { const z = v[a * 3 + 2] * p + v[b * 3 + 2] * q + v[c * 3 + 2] * r, j = y * Z + x; if (z > zb[j]) zb[j] = z; }); }
  for (const i of T) { const t = [tri[i], tri[i + 1], tri[i + 2]], [a, b, c] = t.map((k) => src[k]); each(t.flatMap((k) => [(uv[k * 2] / 65535 - u0) / du * N - 0.5, (1 - uv[k * 2 + 1] / 65535 - v0) / dv * N - 0.5]), N, (x, y, p, q, r) => { const g = (k: number) => v[a * 3 + k] * p + v[b * 3 + k] * q + v[c * 3 + k] * r, X = g(0), Y = g(1), zx = Math.round((X - x0) * zs), zy = Math.round((Y - y0) * zs); if (zx < 0 || zy < 0 || zx >= Z || zy >= Z || g(2) < zb[zy * Z + zx] - 0.07) return; const e = Math.max(0, Math.min(1, (edge(X, Y) - 0.02) / 0.16)); o[y * N + x] = Math.max(o[y * N + x], e * e * (3 - 2 * e)); }); }
  return (veil = o);
}
