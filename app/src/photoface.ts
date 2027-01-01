// The face of a photo on the 3D person. Everything happens in this browser, the photo is not sent or kept.
// 1. MediaPipe finds 478 points in the photo. 2. The face sliders are solved so that the same points of the 3D head fall on them.
// 3. What the sliders cannot reach becomes a small bend of the head. 4. The skin of the photo is laid on the picture of the skin.
import { pack, shapeOf, toneOf, type Pack, type Spec } from './human';
import { bend, faceMap, type FaceMap, PATCH, PN, unpackBend, packBend } from './facemap';
import { FACE } from './people';

export interface Point { x: number; y: number; z: number }
export interface Found { /** 478 points in pixels of the picture, z towards the camera */ p: Point[]; /** how much of each expression, 0 to 1 */ look: Record<string, number>; yaw: number }
export interface Made { spec: Partial<Spec>; /** millimetres between the points of the photo and of the head */ miss: number; notes: string[] }
type Say = (t: string) => void;

let eye: Promise<any> | null = null;
/** the finder of face points, loaded once */
const finder = () => (eye ||= (async () => {
  const at = (f: string) => new URL('lib/mediapipe/' + f, document.baseURI).href, M = await import(/* @vite-ignore */ at('vision.mjs'));
  return M.FaceLandmarker.createFromOptions({ wasmLoaderPath: at('vision_wasm_internal.js'), wasmBinaryPath: at('vision_wasm_internal.wasm') }, { baseOptions: { modelAssetPath: at('face.task'), delegate: 'CPU' }, runningMode: 'IMAGE', numFaces: 6, outputFaceBlendshapes: true });
})().catch((e) => { eye = null; throw e; }));
/** every face in the picture, the biggest first */
export async function faces(c: HTMLCanvasElement): Promise<Found[]> {
  const r = (await finder()).detect(c), W = c.width, H = c.height;
  return (r.faceLandmarks as Point[][]).map((l, i) => {
    const p = l.map((a) => ({ x: a.x * W, y: a.y * H, z: -a.z * W })), look = Object.fromEntries(((r.faceBlendshapes[i]?.categories || []) as { categoryName: string; score: number }[]).map((b) => [b.categoryName, b.score]));
    return { p, look, yaw: Math.atan2(p[454].z - p[234].z, p[454].x - p[234].x) };
  }).sort((a, b) => wide(b.p) - wide(a.p));
}
export const wide = (p: Point[]) => Math.hypot(p[454].x - p[234].x, p[454].y - p[234].y);

/* ---------- small mathematics ---------- */
type M3 = number[];
const mul = (a: M3, b: M3): M3 => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[i * 3] * b[j] + a[i * 3 + 1] * b[j + 3] + a[i * 3 + 2] * b[j + 6]));
const turn = (x: number, y: number, z: number): M3 => { const a = Math.hypot(x, y, z) || 1e-9, c = Math.cos(a), s = Math.sin(a), t = 1 - c; x /= a; y /= a; z /= a; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; };
/** solves A x = b for a symmetric positive A */
function solve(A: Float64Array, b: Float64Array, n: number) {
  for (let i = 0; i < n; i++) { for (let j = 0; j <= i; j++) { let s = A[i * n + j]; for (let k = 0; k < j; k++) s -= A[i * n + k] * A[j * n + k]; A[i * n + j] = i === j ? Math.sqrt(Math.max(s, 1e-12)) : s / A[j * n + j]; } }
  const x = new Float64Array(n); for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= A[i * n + k] * x[k]; x[i] = s / A[i * n + i]; } for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < n; k++) s -= A[k * n + i] * x[k]; x[i] = s / A[i * n + i]; } return x;
}
const at = (map: FaceMap, v: Float32Array) => { const o = new Float64Array(468 * 3); for (let i = 0; i < 468; i++) { const [a, b, c, u, w, q] = map[i]; for (let k = 0; k < 3; k++) o[i * 3 + k] = v[a * 3 + k] * u + v[b * 3 + k] * w + v[c * 3 + k] * q; } return o; };

/* ---------- the camera ---------- */
/** the camera of the photo: the head is turned by R and stands at t; lengths are decimetres */
interface Cam { R: M3; t: number[]; f: number; cx: number; cy: number }
const see = (c: Cam, x: number, y: number, z: number) => { const { R, t } = c, X = R[0] * x + R[1] * y + R[2] * z + t[0], Y = R[3] * x + R[4] * y + R[5] * z + t[1], Z = R[6] * x + R[7] * y + R[8] * z + t[2]; return [c.cx + c.f * X / -Z, c.cy - c.f * Y / -Z, Z]; };

const KEYS = FACE.flatMap(([, l]) => l.map(([k]) => k)).filter((k) => k !== 'ears');
/** expressions that may be in the photo: they are found too, and left out of the person */
const MOODS: [string, (l: Record<string, number>) => number][] = [['smile', (l) => (l.mouthSmileLeft + l.mouthSmileRight) / 2], ['aa', (l) => l.jawOpen * 1.4], ['ee', (l) => (l.mouthSmileLeft + l.mouthSmileRight) / 3], ['oo', (l) => l.mouthPucker], ['mm', (l) => (l.mouthPressLeft + l.mouthPressRight) / 2], ['blink', (l) => (l.eyeBlinkLeft + l.eyeBlinkRight) / 2], ['surprise', (l) => l.browInnerUp], ['angry', (l) => (l.browDownLeft + l.browDownRight) / 2]];
const OVAL = new Set([10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]);

/** solves the sliders, the camera and the bend */
function fit(base: Pack, map: FaceMap, s: Spec, F: Found, W: number, H: number) {
  const bare: Spec = { ...s, face: {}, photo: undefined }, P0 = at(map, shapeOf(base, bare)), far = 8.5, L = (i: number, k: number) => F.p[i][(['x', 'y', 'z'] as const)[k]];
  const change = (face: Record<string, number>) => { const a = at(map, shapeOf(base, { ...bare, face })); for (let i = 0; i < a.length; i++) a[i] -= P0[i]; return a; }, up = KEYS.map((k) => change({ [k]: 1 })), down = KEYS.map((k) => change({ [k]: -1 }));
  const moods = MOODS.map(([k, g]) => { const d = new Float32Array(base.a.v.length), [a, c] = base.meta.targets['look/' + k]; for (let i = a; i < a + c; i++) for (let q = 0; q < 3; q++) d[base.a.ti[i] * 3 + q] = base.a.tx[i * 3 + q] * 0.002; return { k, d, m: at(map, d), w: Math.min(1, Math.max(0, ((g(F.look) || 0) - 0.22) / 0.78)) }; });
  const nf = KEYS.length, nm = moods.length, n = 6 + nf + nm, x = new Float64Array(nf + nm), weigh = new Float64Array(468).map((_, i) => (OVAL.has(i) ? 0.45 : 1));
  // first guess: looking straight at the camera, as wide as in the photo
  const size = wide(F.p) / Math.hypot(P0[454 * 3] - P0[234 * 3], P0[454 * 3 + 2] - P0[234 * 3 + 2]), cam: Cam = { R: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0], f: size * far, cx: W / 2, cy: H / 2 };
  const roll = Math.atan2(F.p[454].y - F.p[234].y, F.p[454].x - F.p[234].x); cam.R = mul(turn(0, 0, -roll), turn(0, F.yaw, 0));
  const c0 = [0, 1, 2].map((k) => (P0[k + 3] + P0[454 * 3 + k] + P0[234 * 3 + k]) / 3), R = cam.R, rc = [0, 1, 2].map((i) => R[i * 3] * c0[0] + R[i * 3 + 1] * c0[1] + R[i * 3 + 2] * c0[2]), mid = { x: (F.p[1].x + F.p[454].x + F.p[234].x) / 3, y: (F.p[1].y + F.p[454].y + F.p[234].y) / 3 };
  cam.t = [(mid.x - cam.cx) / size - rc[0], -(mid.y - cam.cy) / size - rc[1], -far - rc[2]];
  let zL = 0; for (let i = 0; i < 468; i++) zL += F.p[i].z / 468;
  const now = (i: number) => [0, 1, 2].map((k) => { let q = P0[i * 3 + k]; for (let j = 0; j < nf; j++) { const w = x[j]; if (w) q += (w > 0 ? up[j][i * 3 + k] : -down[j][i * 3 + k]) * w; } for (let j = 0; j < nm; j++) q += moods[j].m[i * 3 + k] * x[nf + j]; return q; });
  const noise = 0.016; // decimetres: how far a point may be wrong
  for (let it = 0; it < 14; it++) {
    const A = new Float64Array(n * n), b = new Float64Array(n), J = [new Float64Array(n), new Float64Array(n), new Float64Array(n)], R = cam.R, pts = Array.from({ length: 468 }, (_, i) => now(i)), depth = pts.map((p) => see(cam, p[0], p[1], p[2])[2]), zm = depth.reduce((a, q) => a + q, 0) / 468;
    for (let i = 0; i < 468; i++) {
      const p = pts[i], r = [0, 1, 2].map((a) => R[a * 3] * p[0] + R[a * 3 + 1] * p[1] + R[a * 3 + 2] * p[2]), X = r[0] + cam.t[0], Y = r[1] + cam.t[1], Z = r[2] + cam.t[2], k = cam.f / -Z, g = size;
      // residuals in decimetres on the face: across, up, and (weakly) towards the camera
      const e = [(L(i, 0) - cam.cx - k * X) / g, (-(L(i, 1) - cam.cy) - k * Y) / g, (L(i, 2) - zL) / g - (Z - zm)], put = (col: number, dx: number, dy: number, dz: number) => { J[0][col] = (k * dx + k * X / -Z * dz) / g; J[1][col] = (k * dy + k * Y / -Z * dz) / g; J[2][col] = dz; };
      put(0, 0, -r[2], r[1]); put(1, r[2], 0, -r[0]); put(2, -r[1], r[0], 0); put(3, 1, 0, 0); put(4, 0, 1, 0); put(5, 0, 0, 1); J[2][5] = 0;
      for (let j = 0; j < nf + nm; j++) { const m = j < nf ? (x[j] >= 0 ? up[j] : down[j]) : moods[j - nf].m, q = j < nf && x[j] < 0 ? -1 : 1, a = m[i * 3] * q, c = m[i * 3 + 1] * q, d = m[i * 3 + 2] * q; put(6 + j, R[0] * a + R[1] * c + R[2] * d, R[3] * a + R[4] * c + R[5] * d, R[6] * a + R[7] * c + R[8] * d); }
      for (let a = 0; a < 3; a++) { const err = Math.abs(e[a]) / noise, w = weigh[i] * (a === 2 ? 0.03 /* the finder guesses depth, measured against known heads it misleads more than it helps */ : 1) / (1 + (err / 5) ** 2); for (let u = 0; u < n; u++) { const ju = J[a][u] * w; if (!ju) continue; b[u] += ju * e[a]; for (let v = 0; v <= u; v++) A[u * n + v] += ju * J[a][v]; } }
    }
    // without a reason a slider stays in the middle
    for (let j = 0; j < nf; j++) { const l = (noise / 0.45) ** 2 * 6; A[(6 + j) * n + 6 + j] += l; b[6 + j] -= l * x[j]; } for (let j = 0; j < nm; j++) { const l = (noise / 0.16) ** 2 * 6; A[(6 + nf + j) * n + 6 + nf + j] += l; b[6 + nf + j] -= l * (x[nf + j] - moods[j].w * 0.8); } for (let u = 0; u < n; u++) A[u * n + u] += 1e-7;
    for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) A[u * n + v] = A[v * n + u];
    const d = solve(A, b, n); if (it < 2) d.fill(0, 6); cam.R = mul(turn(d[0], d[1], d[2]), cam.R); for (let k = 0; k < 3; k++) cam.t[k] += d[3 + k]; for (let j = 0; j < nf; j++) x[j] = Math.max(-1, Math.min(1, x[j] + d[6 + j])); for (let j = 0; j < nm; j++) x[nf + j] = moods[j].w ? Math.max(0, Math.min(1, x[nf + j] + d[6 + nf + j])) : 0;
  }
  const face: Record<string, number> = {}; KEYS.forEach((k, j) => { if (Math.abs(x[j]) > 0.015) face[k] = Math.round(x[j] * 100) / 100; }); if (s.face.ears) face.ears = s.face.ears;
  // what is left becomes the bend; three rounds, because the bend is smooth and takes only a part each time
  const v = shapeOf(base, { ...bare, face }), mood = new Float32Array(v.length); moods.forEach((m, j) => { const w = x[nf + j] * 0.7; /* a little of it belongs to the face */ if (w) for (let i = 0; i < mood.length; i++) mood[i] += m.d[i] * w; });
  const B = new Float32Array(468 * 3), all = (u: Float32Array) => { const o = new Float32Array(u); for (let i = 0; i < o.length; i++) o[i] += mood[i]; return o; }, miss = (q: Float64Array) => { const e: number[] = []; for (let i = 0; i < 468; i++) { const [X, Y] = see(cam, q[i * 3], q[i * 3 + 1], q[i * 3 + 2]); e.push(Math.hypot(X - L(i, 0), Y - L(i, 1)) / size * 100); } return e.sort((a, b) => a - b)[234]; }, before = miss(at(map, all(v)));
  let bent = v; for (let z = 0; z < 4; z++) {
    const q = at(map, all(bent)), R = cam.R; for (let i = 0; i < 468; i++) { const [X, Y, Z] = see(cam, q[i * 3], q[i * 3 + 1], q[i * 3 + 2]), k = -Z / cam.f, w = OVAL.has(i) ? 0.6 : 0.9, dx = (L(i, 0) - X) * k * w, dy = -(L(i, 1) - Y) * k * w; for (let a = 0; a < 3; a++) B[i * 3 + a] += R[a] * dx + R[3 + a] * dy; const len = Math.hypot(B[i * 3], B[i * 3 + 1], B[i * 3 + 2]); if (len > 0.12) for (let a = 0; a < 3; a++) B[i * 3 + a] *= 0.12 / len; }
    bent = new Float32Array(v); bend(bent, map, B);
  }
  const w = packBend(B), last = new Float32Array(v); bend(last, map, unpackBend(w)!); return { face, w, cam, v: all(last), before, miss: miss(at(map, all(last))) };
}

/* ---------- the skin ---------- */
const lin = (x: number) => (x /= 255, x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), raw = (l: number) => 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055);
const inside = (l: Point[], x: number, y: number) => { let o = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i].y > y !== l[j].y > y && x < (l[j].x - l[i].x) * (y - l[i].y) / (l[j].y - l[i].y) + l[i].x) o = !o; return o; };
/** the openings of the eyes and the mouth: what is seen there is not skin */
const HOLES: [number[], number][] = [[[33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], 1.1], [[263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249], 1.1], [[78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95], 1]];
const smooth = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** spreads colours into texels that have none: shrink, then grow back */
function fill(c: Float32Array, w: Float32Array, n: number) {
  const C = [c], W = [w], N = [n]; while (N[N.length - 1] > 2) { const p = C[C.length - 1], q = W[W.length - 1], m = N[N.length - 1], h = m >> 1, a = new Float32Array(h * h * 3), b = new Float32Array(h * h); for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { let s = 0; for (const j of [(y * 2) * m + x * 2, (y * 2) * m + x * 2 + 1, (y * 2 + 1) * m + x * 2, (y * 2 + 1) * m + x * 2 + 1]) { s += q[j]; for (let k = 0; k < 3; k++) a[(y * h + x) * 3 + k] += p[j * 3 + k] * q[j]; } if (s) for (let k = 0; k < 3; k++) a[(y * h + x) * 3 + k] /= s; b[y * h + x] = Math.min(1, s); } C.push(a); W.push(b); N.push(h); }
  for (let l = C.length - 2; l >= 0; l--) { const m = N[l], h = N[l + 1], a = C[l + 1], p = C[l], q = W[l]; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const i = y * m + x, g = q[i]; if (g >= 1) continue; const fx = Math.max(0, Math.min(h - 1.001, x / 2 - 0.25)), fy = Math.max(0, Math.min(h - 1.001, y / 2 - 0.25)), X = Math.floor(fx), Y = Math.floor(fy), u = fx - X, v = fy - Y; for (let k = 0; k < 3; k++) { const z = (a[(Y * h + X) * 3 + k] * (1 - u) + a[(Y * h + X + 1) * 3 + k] * u) * (1 - v) + (a[((Y + 1) * h + X) * 3 + k] * (1 - u) + a[((Y + 1) * h + X + 1) * 3 + k] * u) * v; p[i * 3 + k] = p[i * 3 + k] * g + z * (1 - g); } } }
}
/** the skin of the photo as it lies on the picture of the skin, even light, hair on the forehead taken out */
function peel(base: Pack, map: FaceMap, v: Float32Array, cam: Cam, img: ImageData, F: Found) {
  const N = PN, tri = base.a.tri as Uint16Array, src = base.a.src as Uint16Array, uv = base.a.uv as Uint16Array, [u0, v0, du, dv] = PATCH, nb = 13380, S = new Float32Array(nb * 3), M = new Float32Array(nb * 3), nrm = new Float32Array(nb * 3), W = img.width, H = img.height, D = img.data;
  for (let i = 0; i < nb; i++) { const q = see(cam, v[i * 3], v[i * 3 + 1], v[i * 3 + 2]), m = see(cam, -v[i * 3], v[i * 3 + 1], v[i * 3 + 2]); S.set(q, i * 3); M.set(m, i * 3); }
  const T: number[] = []; for (let i = 0; i < tri.length; i += 3) { const a = src[tri[i]], b = src[tri[i + 1]], c = src[tri[i + 2]]; if (a >= nb || b >= nb || c >= nb) continue; const ux = v[b * 3] - v[a * 3], uy = v[b * 3 + 1] - v[a * 3 + 1], uz = v[b * 3 + 2] - v[a * 3 + 2], wx = v[c * 3] - v[a * 3], wy = v[c * 3 + 1] - v[a * 3 + 1], wz = v[c * 3 + 2] - v[a * 3 + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; for (const k of [a, b, c]) { nrm[k * 3] += x; nrm[k * 3 + 1] += y; nrm[k * 3 + 2] += z; } T.push(i); }
  for (let i = 0; i < nb; i++) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; for (let k = 0; k < 3; k++) nrm[i * 3 + k] /= l; }
  // what the camera of the photo sees: a picture of the distances
  const box = F.p.reduce((b, p) => [Math.min(b[0], p.x), Math.min(b[1], p.y), Math.max(b[2], p.x), Math.max(b[3], p.y)], [1e9, 1e9, -1e9, -1e9]), pad = (box[2] - box[0]) * 0.25, bx = box[0] - pad, by = box[1] - pad, Z = 320, zs = Z / Math.max(box[2] - box[0] + pad * 2, box[3] - box[1] + pad * 2), zb = new Float32Array(Z * Z).fill(-1e9);
  const fillTri = (A: number[], f: (x: number, y: number, a: number, b: number, c: number) => void, n: number) => { const [ax, ay, bx, by, cx, cy] = A, d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (Math.abs(d) < 1e-9) return; for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))), y1 = Math.min(n - 1, Math.ceil(Math.max(ay, by, cy))); y <= y1; y++) for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))), x1 = Math.min(n - 1, Math.ceil(Math.max(ax, bx, cx))); x <= x1; x++) { const p = ((bx - x) * (cy - y) - (cx - x) * (by - y)) / d, q = ((cx - x) * (ay - y) - (ax - x) * (cy - y)) / d, r = 1 - p - q; if (p > -0.02 && q > -0.02 && r > -0.02) f(x, y, p, q, r); } };
  for (const i of T) { const [a, b, c] = [src[tri[i]], src[tri[i + 1]], src[tri[i + 2]]]; fillTri([a, b, c].flatMap((k) => [(S[k * 3] - bx) * zs, (S[k * 3 + 1] - by) * zs]), (x, y, p, q, r) => { const z = S[a * 3 + 2] * p + S[b * 3 + 2] * q + S[c * 3 + 2] * r, j = y * Z + x; if (z > zb[j]) zb[j] = z; }, Z); }
  const holes = HOLES.map(([l, g]) => { const q = l.map((i) => F.p[i]), x = q.reduce((a, p) => a + p.x, 0) / q.length, y = q.reduce((a, p) => a + p.y, 0) / q.length; return q.map((p) => ({ x: x + (p.x - x) * g, y: y + (p.y - y) * (g + 0.12), z: 0 })); });
  const open = (X: number, Y: number, z: number) => { if (holes.some((h) => inside(h, X, Y))) return false; const x = Math.round((X - bx) * zs), y = Math.round((Y - by) * zs); return x >= 0 && y >= 0 && x < Z && y < Z && X >= 1 && Y >= 1 && X < W - 2 && Y < H - 2 && z > zb[y * Z + x] - 0.06; };
  const C = new Float32Array(N * N * 3), G = new Float32Array(N * N), high = new Float32Array(N * N), view = (nx: number, ny: number, nz: number) => cam.R[6] * nx + cam.R[7] * ny + cam.R[8] * nz, pick = (X: number, Y: number, o: number[], w: number) => { const x = Math.floor(X), y = Math.floor(Y), a = X - x, b = Y - y, i = (y * W + x) * 4; for (let k = 0; k < 3; k++) o[k] += w * ((lin(D[i + k]) * (1 - a) + lin(D[i + 4 + k]) * a) * (1 - b) + (lin(D[i + W * 4 + k]) * (1 - a) + lin(D[i + W * 4 + 4 + k]) * a) * b); };
  for (const i of T) {
    const t = [tri[i], tri[i + 1], tri[i + 2]], [a, b, c] = t.map((k) => src[k]), U = t.flatMap((k) => [(uv[k * 2] / 65535 - u0) / du * N - 0.5, (1 - uv[k * 2 + 1] / 65535 - v0) / dv * N - 0.5]); if (Math.max(U[0], U[2], U[4]) < 0 || Math.max(U[1], U[3], U[5]) < 0 || Math.min(U[0], U[2], U[4]) > N || Math.min(U[1], U[3], U[5]) > N) continue;
    fillTri(U, (x, y, p, q, r) => {
      const mix = (A: Float32Array, k: number) => A[a * 3 + k] * p + A[b * 3 + k] * q + A[c * 3 + k] * r, nx = mix(nrm, 0), ny = mix(nrm, 1), nz = mix(nrm, 2), g1 = smooth((view(nx, ny, nz) - 0.15) / 0.45), g2 = smooth((view(-nx, ny, nz) - 0.15) / 0.45), X = mix(S, 0), Y = mix(S, 1), X2 = mix(M, 0), Y2 = mix(M, 1), w1 = open(X, Y, mix(S, 2)) ? g1 : 0, w2 = (1 - w1) * (open(X2, Y2, mix(M, 2)) ? g2 : 0), j = y * N + x, o = [0, 0, 0]; if (w1 + w2 < 0.02) return; if (w1) pick(X, Y, o, w1); if (w2) pick(X2, Y2, o, w2); for (let k = 0; k < 3; k++) C[j * 3 + k] = o[k] / (w1 + w2); G[j] = smooth((w1 + w2) * 1.6); high[j] = mix(v, 1);
    }, N);
  }
  // the colour of the skin: the middle of the bare skin of cheeks and forehead, without hair, lips and bright spots
  const lum = (r: number, g: number, b: number) => 0.3 * r + 0.59 * g + 0.11 * b, poly = (l: number[]) => { const o: [number, number, number][] = []; const X = l.map((i) => F.p[i].x), Y = l.map((i) => F.p[i].y); for (let y = Math.floor(Math.min(...Y)); y <= Math.max(...Y); y++) for (let x = Math.floor(Math.min(...X)); x <= Math.max(...X); x++) if (x >= 0 && y >= 0 && x < W && y < H && inside(l.map((i) => F.p[i]), x, y)) { const i = (y * W + x) * 4; o.push([lin(D[i]), lin(D[i + 1]), lin(D[i + 2])]); } return o; };
  const bare = [[117, 50, 205, 203, 100, 119], [346, 280, 425, 423, 329, 348], [67, 109, 10, 338, 297, 334, 296, 336, 9, 107, 66, 105]].map((l, i) => poly(l).filter((_, j, a) => j % Math.ceil(a.length / (i < 2 ? 900 : 450)) === 0)).flat().sort((a, b) => lum(...a) - lum(...b)), some = bare.slice(Math.floor(bare.length * 0.3), Math.max(1, Math.ceil(bare.length * 0.62))), tone = [0, 1, 2].map((k) => some.reduce((a, c) => a + c[k], 0) / Math.max(1, some.length)), L0 = Math.max(0.004, lum(tone[0], tone[1], tone[2]));
  const P = at(map, v), brow = Math.max(P[105 * 3 + 1], P[334 * 3 + 1]); for (let j = 0; j < N * N; j++) if (G[j] && high[j] > brow + 0.05 && lum(C[j * 3], C[j * 3 + 1], C[j * 3 + 2]) < L0 * 0.4 * smooth((high[j] - brow - 0.05) / 0.1)) G[j] = 0; // hair over the forehead
  // the light of the room: slow changes of brightness of the bare skin
  const shade = new Float32Array(N * N * 3), sw = new Float32Array(N * N); for (let j = 0; j < N * N; j++) { const l = lum(C[j * 3], C[j * 3 + 1], C[j * 3 + 2]) / L0; if (G[j] > 0.5 && l > 0.28 && l < 2.4) { shade[j * 3] = Math.log(l); sw[j] = 1; } }
  const step = N >> 4, small = new Float32Array(256 * 3), sm = new Float32Array(256); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { let s = 0, n = 0; for (let q = 0; q < step; q++) for (let p = 0; p < step; p++) { const j = (y * step + q) * N + x * step + p; if (sw[j]) { s += shade[j * 3]; n++; } } if (n > step * step * 0.12) { small[(y * 16 + x) * 3] = s / n; sm[y * 16 + x] = 1; } } fill(small, sm, 16);
  for (let z = 0; z < 1; z++) { const o = small.slice(); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { let s = 0, n = 0; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const X = x + p, Y = y + q; if (X < 0 || Y < 0 || X > 15 || Y > 15) continue; s += o[(Y * 16 + X) * 3]; n++; } small[(y * 16 + x) * 3] = s / n; } }
  const soft = (x: number, y: number) => { const fx = Math.max(0, Math.min(14.999, (x + 0.5) / step - 0.5)), fy = Math.max(0, Math.min(14.999, (y + 0.5) / step - 0.5)), X = Math.floor(fx), Y = Math.floor(fy), a = fx - X, b = fy - Y; return (small[(Y * 16 + X) * 3] * (1 - a) + small[(Y * 16 + X + 1) * 3] * a) * (1 - b) + (small[((Y + 1) * 16 + X) * 3] * (1 - a) + small[((Y + 1) * 16 + X + 1) * 3] * a) * b; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const j = y * N + x, e = Math.exp(-0.95 * soft(x, y)), l = lum(C[j * 3], C[j * 3 + 1], C[j * 3 + 2]) * e / L0, k = l > 1.1 ? e * (1.1 + (l - 1.1) * 0.35) / l : l < 0.9 && l > 0 ? e * (0.9 * (l / 0.9) ** (l > 0.35 ? 0.62 : 0.62 + (0.35 - l) * 1.1)) / l : e; /* and the bright spots, the 3D light makes its own */ for (let q = 0; q < 3; q++) C[j * 3 + q] *= k; }
  fill(C, G, N); const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d')!, o = g.createImageData(N, N); for (let j = 0; j < N * N; j++) { for (let k = 0; k < 3; k++) o.data[j * 4 + k] = raw(Math.max(0, Math.min(1, C[j * 3 + k]))); o.data[j * 4 + 3] = 255; } g.putImageData(o, 0, 0);
  return { skin: c.toDataURL('image/jpeg', 0.84), tone, hex: '#' + tone.map((q) => Math.round(raw(q)).toString(16).padStart(2, '0')).join('') };
}
/** the slider of the skin colour that is nearest to the photo */
function nearest(c0: number[]) { const t = c0.map((q) => q * 0.72); /* a lit face in a photo is brighter than the skin itself */ let best = 0.5, d = 1e9; for (let i = 0; i <= 50; i++) { const c = toneOf(i / 50), e = [c.r, c.g, c.b].reduce((a, q, k) => a + (Math.cbrt(q) - Math.cbrt(t[k])) ** 2, 0); if (e < d) { d = e; best = i / 50; } } return best; }

/** a photo small enough to work with, standing the right way up */
export async function open(f: Blob): Promise<HTMLCanvasElement> { const b = await createImageBitmap(f, { imageOrientation: 'from-image' }), k = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); c.getContext('2d', { willReadFrequently: true })!.drawImage(b, 0, 0, c.width, c.height); b.close(); return c; }
/** what the person should know about this photo before or after it is used */
export function remarks(F: Found): string[] {
  const o: string[] = [], l = F.look; if (wide(F.p) < 130) o.push('ಮುಖ ಚಿಕ್ಕದಾಗಿದೆ, ಆದ್ದರಿಂದ ಚರ್ಮದ ವಿವರ ಮಸುಕಾಗಿ ಬರಬಹುದು. ಹತ್ತಿರದಿಂದ ತೆಗೆದ photo ಒಳ್ಳೆಯದು.');
  if (Math.abs(F.yaw) > 0.3) o.push('ಮುಖ ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿದೆ. ನೇರವಾಗಿ ನೋಡುವ photo ದಲ್ಲಿ ಹೋಲಿಕೆ ಹೆಚ್ಚು.'); if ((l.mouthSmileLeft + l.mouthSmileRight) / 2 > 0.45 || l.jawOpen > 0.25) o.push('ನಗು ಅಥವಾ ತೆರೆದ ಬಾಯಿ ಇದೆ. ಬಾಯಿ ಮುಚ್ಚಿದ ಸಹಜ ಮುಖದ photo ದಲ್ಲಿ ಬಾಯಿ ಚೆನ್ನಾಗಿ ಬರುತ್ತದೆ.'); if (Math.min(l.eyeBlinkLeft, l.eyeBlinkRight) > 0.55) o.push('ಕಣ್ಣು ಮುಚ್ಚಿದಂತಿದೆ. ಕಣ್ಣು ತೆರೆದ photo ಬಳಸಿ.'); return o;
}
const rest = () => new Promise((r) => setTimeout(r, 30));
/** the face of the photo for this person; age, sex, hair and clothes stay as they are */
export async function fromPhoto(c: HTMLCanvasElement, F: Found, s: Spec, skin: boolean, say: Say = () => {}): Promise<Made> {
  say('ಮುಖದ ಅಳತೆ ಹೊಂದಿಸುತ್ತಿದೆ…'); await rest(); const [base, map] = await Promise.all([pack('base'), faceMap()]), r = fit(base, map, s, F, c.width, c.height);
  say('ಚರ್ಮದ ಬಣ್ಣ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದೆ…'); await rest(); const p = peel(base, map, r.v, r.cam, c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height), F);
  return { spec: { face: r.face, skin: nearest(p.tone), photo: { w: r.w, ...(skin ? { skin: p.skin, tone: p.hex } : {}) } }, miss: r.miss, notes: remarks(F) };
}
