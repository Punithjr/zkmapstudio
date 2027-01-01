// The small picture AI often makes two eyes that do not belong together. The better one is laid, mirrored, over the worse one.
// It works on the faces that look towards the viewer; a face from the side, or one that looks sideways, stays as it is.
import { faces, wide, type Found, type Point } from './photoface';

/** the same place on both eyes: [eye on the left of the picture, eye on the right] */
const RIM = [[33, 263], [246, 466], [161, 388], [160, 387], [159, 386], [158, 385], [157, 384], [173, 398], [133, 362], [155, 382], [154, 381], [153, 380], [145, 374], [144, 373], [163, 390], [7, 249]];
/** farther out: under the brow and below the lid, so that lids and lashes come along */
const OUT = [[130, 359], [247, 467], [30, 260], [29, 259], [27, 257], [28, 258], [56, 286], [190, 414], [243, 463], [112, 341], [26, 256], [22, 252], [23, 253], [24, 254], [110, 339], [25, 255]];
const IRIS = [[468, 473], [471, 474], [470, 475], [469, 476], [472, 477]]; // centre, outer, top, inner, bottom
const lum = (d: Uint8ClampedArray, i: number) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
const inside = (l: Point[], x: number, y: number) => { let o = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i].y > y !== l[j].y > y && x < (l[j].x - l[i].x) * (y - l[i].y) / (l[j].y - l[i].y) + l[i].x) o = !o; return o; };

interface Eye { rim: Point[]; out: Point[]; c: Point; r: number; w: number }
const eyeOf = (p: Point[], s: number): Eye => { const q = (l: number[][]) => l.map((a) => p[a[s]]), rim = q(RIM), i = q(IRIS); return { rim, out: q(OUT), c: i[0], r: (Math.hypot(i[1].x - i[3].x, i[1].y - i[3].y) + Math.hypot(i[2].x - i[4].x, i[2].y - i[4].y)) / 4, w: Math.hypot(rim[0].x - rim[8].x, rim[0].y - rim[8].y) }; };
/** how much an eye looks like an eye: a dark round iris on a light ground, -1 to 1 */
function good(d: ImageData, e: Eye) {
  let n = 0, a = 0, b = 0, ab = 0, aa = 0, bb = 0; for (let y = Math.floor(e.c.y - e.w / 2); y <= e.c.y + e.w / 2; y++) for (let x = Math.floor(Math.min(e.rim[0].x, e.rim[8].x)); x <= Math.max(e.rim[0].x, e.rim[8].x); x++) { if (x < 0 || y < 0 || x >= d.width || y >= d.height || !inside(e.rim, x, y)) continue; const r = Math.hypot(x - e.c.x, y - e.c.y) / e.r, t = r < 0.42 ? 0 : r < 0.95 ? 0.35 : r < 1.1 ? 0.6 : 1, v = lum(d.data, (y * d.width + x) * 4); n++; a += t; b += v; ab += t * v; aa += t * t; bb += v * v; }
  return n < 12 ? 0 : (n * ab - a * b) / Math.sqrt(Math.max(1e-6, (n * aa - a * a) * (n * bb - b * b)));
}
/** an eye with less than this in `good` is not well drawn */
const WELL = 0.6;
/** where the eye looks along its width, 0 is the middle; positive towards the right of the picture */
const gaze = (e: Eye) => { const l = e.rim[0].x < e.rim[8].x ? e.rim[0] : e.rim[8], r = l === e.rim[0] ? e.rim[8] : e.rim[0]; return ((e.c.x - l.x) * (r.x - l.x) + (e.c.y - l.y) * (r.y - l.y)) / e.w / e.w - 0.5; };

/** the smooth map that carries the points of one eye to the points of the other */
function warp(from: Point[], to: Point[]) { // thin plate spline, from -> to
  const n = from.length, m = n + 3, A = Array.from({ length: m }, () => new Float64Array(m + 2)), U = (r2: number) => (r2 < 1e-9 ? 0 : r2 * Math.log(r2)), s = Math.hypot(from[0].x - from[8].x, from[0].y - from[8].y) || 1, cx = from[0].x, cy = from[0].y, P = from.map((p) => [(p.x - cx) / s, (p.y - cy) / s]);
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] = U((P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2); A[i][i] += 0.02; A[i][n] = A[n][i] = 1; A[i][n + 1] = A[n + 1][i] = P[i][0]; A[i][n + 2] = A[n + 2][i] = P[i][1]; A[i][m] = to[i].x; A[i][m + 1] = to[i].y; }
  for (let c = 0; c < m; c++) { let b = c; for (let r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[b][c])) b = r; [A[c], A[b]] = [A[b], A[c]]; const q = A[c][c] || 1e-9; for (let r = 0; r < m; r++) if (r !== c) { const f = A[r][c] / q; if (f) for (let k = c; k < m + 2; k++) A[r][k] -= f * A[c][k]; } }
  const W = A.map((r, i) => [r[m] / (r[i] || 1e-9), r[m + 1] / (r[i] || 1e-9)]); return (x: number, y: number) => { const u = (x - cx) / s, v = (y - cy) / s; let X = W[n][0] + W[n + 1][0] * u + W[n + 2][0] * v, Y = W[n][1] + W[n + 1][1] * u + W[n + 2][1] * v; for (let i = 0; i < n; i++) { const k = U((u - P[i][0]) ** 2 + (v - P[i][1]) ** 2); X += W[i][0] * k; Y += W[i][1] * k; } return [X, Y]; };
}
const ease = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

/** mends one face; says what was done. "asked": the person wants it, so a half turned face is mended too, from the eye nearer to the viewer */
export function mendFace(c: HTMLCanvasElement, F: Found, asked = false): 'done' | 'fine' | 'side' | 'small' {
  const p = F.p, L = eyeOf(p, 0), R = eyeOf(p, 1); if (Math.min(L.w, R.w) < 9) return 'small'; const part = Math.min(L.w, R.w) / Math.max(L.w, R.w), turned = Math.abs(F.yaw) > 0.42 || part < 0.68; if ((turned && !asked) || Math.abs(F.yaw) > 0.62 || part < 0.5 || Math.min(F.look.eyeBlinkLeft || 0, F.look.eyeBlinkRight || 0) > 0.6) return 'side';
  const g = c.getContext('2d', { willReadFrequently: true })!, d = g.getImageData(0, 0, c.width, c.height), W = d.width, H = d.height, D = d.data, O = new Uint8ClampedArray(D), gl = good(d, L), gr = good(d, R), [A, B] = (turned ? L.w > R.w : gl >= gr) ? [L, R] : [R, L];
  if (Math.abs(gaze(L) + gaze(R)) / 2 > 0.13) return 'side'; /* a mirrored eye would look the other way */
  const pA = [...A.rim, ...A.out, A.c], pB = [...B.rim, ...B.out, B.c], to = warp(pB, pA), take = (x: number, y: number, k: number) => { x = Math.max(0, Math.min(W - 1.001, x)); y = Math.max(0, Math.min(H - 1.001, y)); const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, i = (Y * W + X) * 4 + k; return (O[i] * (1 - a) + O[i + 4] * a) * (1 - b) + (O[i + W * 4] * (1 - a) + O[i + W * 4 + 4] * a) * b; };
  const m = { x: B.rim.reduce((a, q) => a + q.x, 0) / 16, y: B.rim.reduce((a, q) => a + q.y, 0) / 16 }, ang = Math.atan2(B.rim[8].y - B.rim[0].y, B.rim[8].x - B.rim[0].x), ca = Math.cos(ang), sa = Math.sin(ang), rx = B.w * (turned ? 1.02 : 0.78), ry = B.w * (turned ? 0.6 : 0.46), far = (x: number, y: number) => { const u = (x - m.x) * ca + (y - m.y) * sa, v = -(x - m.x) * sa + (y - m.y) * ca; return Math.hypot(u / rx, v / ry); };
  const px: [number, number, number, number[]][] = []; for (let y = Math.max(0, Math.floor(m.y - rx)); y < Math.min(H, m.y + rx); y++) for (let x = Math.max(0, Math.floor(m.x - rx)); x < Math.min(W, m.x + rx); x++) { const f = far(x, y); if (f >= 1) continue; const [X, Y] = to(x, y); px.push([x, y, f, [0, 1, 2].map((k) => take(X, Y, k))]); }
  // the light on the two sides of the face is not the same: take it from the skin around the eyes
  const ring = px.filter((q) => q[2] > 0.72), gain = [0, 1, 2].map((k) => { let a = 1, b = 1; for (const [x, y, , s] of ring) { a += s[k]; b += O[(y * W + x) * 4 + k]; } return Math.max(0.6, Math.min(1.6, b / a)); });
  // two eyes that already match stay as the AI made them
  let e = 0, n = 0; for (const [x, y, f, s] of px) if (f < 0.6) { for (let k = 0; k < 3; k++) e += Math.abs(s[k] * gain[k] - O[(y * W + x) * 4 + k]); n += 3; } if (e / Math.max(1, n) < 20) return 'fine'; /* measured: pictures not touched 21 to 72, mended ones 4 to 20 */
  for (const [x, y, f, s] of px) { const w = ease((1 - f) / 0.38), i = (y * W + x) * 4; for (let k = 0; k < 3; k++) D[i + k] = O[i + k] + (s[k] * (1 + (gain[k] - 1) * ease((f + 0.35) / 0.6)) - O[i + k]) * w; }
  g.putImageData(d, 0, 0); return 'done';
}
/** mends every face of a picture; gives the picture back unchanged when there is nothing to do */
export async function mendEyes(b: Blob, asked = false): Promise<{ blob: Blob; done: number; seen: number; /** between the eyes of every face whose eyes are open but badly drawn */ bad: [number, number][] }> {
  const im = await createImageBitmap(b), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d', { willReadFrequently: true })!.drawImage(im, 0, 0); im.close();
  const l = (await faces(c)).filter((f) => wide(f.p) > 40), d = c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height); let done = 0;
  const bad = l.filter((f) => { const e = [0, 1].map((s) => good(d, eyeOf(f.p, s))); return Math.min(...e) < WELL && Math.min(f.look.eyeBlinkLeft || 0, f.look.eyeBlinkRight || 0) < 0.6; }).map((f): [number, number] => [(f.p[33].x + f.p[263].x) / 2, (f.p[33].y + f.p[263].y) / 2]); for (const f of l) if (mendFace(c, f, asked) === 'done') done++; if (!done) return { blob: b, done, seen: l.length, bad };
  const out = await new Promise<Blob | null>((r) => c.toBlob(r, b.type || 'image/png', 0.95)); return { blob: out || b, done: out ? done : 0, seen: l.length, bad };
}
