// AI ಚಿತ್ರದಲ್ಲಿರುವ ಮುಖ ಹುಡುಕಿ, ಮಾತಿಗೆ ತಕ್ಕಂತೆ ಬಾಯಿ ತೆರೆಸುತ್ತದೆ.
// ತುಟಿ, ಹಲ್ಲು, ನಾಲಿಗೆಯ ವಿಧಾನ ನಿಮ್ಮ Film-and-video-studio ದ mouth.mjs ನಿಂದ, ಯಾವುದೇ ಮುಖಕ್ಕೆ ಹೊಂದುವಂತೆ ಬದಲಿಸಿದ್ದು.
let api = null;
const load = () => (api ||= (async () => {
  const [F, d] = await Promise.all([import('../lib/face-api.js'), import('../lib/face-data.js')]), real = globalThis.fetch;
  try { await F.tf.setBackend('webgl'); } catch {} if (!F.tf.getBackend()) await F.tf.setBackend('cpu'); await F.tf.ready();
  // hand the models over from face-data.js, so nothing is fetched from another site
  const own = async (u, o) => { const f = d.default[String(u.url || u).split('/').pop()]; if (!f) return real(u, o); return typeof f === 'string' ? new Response(Uint8Array.from(atob(f), (c) => c.charCodeAt(0))) : new Response(JSON.stringify(f), { headers: { 'Content-Type': 'application/json' } }); };
  F.env.getEnv().fetch = own; const pf = F.tf.env().platform, was = pf.fetch; pf.fetch = own; globalThis.fetch = own;
  try { await F.nets.tinyFaceDetector.loadFromUri('models'); await F.nets.faceLandmark68Net.loadFromUri('models'); } finally { globalThis.fetch = real; pf.fetch = was; }
  return F;
})().catch((e) => { api = null; throw e; }));
// every length is a share of the picture's width, so it survives resizing
// the seam between the lips, or the dark of an open mouth, is the darkest line between the outer lips
function seam(g, p, a, z, w) {
  const ux = (z.x - a.x) / w, uy = (z.y - a.y) / w, nx = -uy, ny = ux, top = p[51], bot = p[57], h = (bot.x - top.x) * nx + (bot.y - top.y) * ny, mid = { x: (p[62].x + p[66].x) / 2, y: (p[62].y + p[66].y) / 2 }; if (!(h > 2)) return { ...mid, col: null };
  const x0 = Math.max(0, Math.floor(Math.min(a.x, z.x) - w / 2)), y0 = Math.max(0, Math.floor(Math.min(top.y, bot.y) - w / 2)), ww = Math.ceil(w * 2), hh = Math.ceil(h + w), d = g.getImageData(x0, y0, ww, hh).data; let best = null;
  for (let i = 0; i <= 40; i++) { const f = 0.15 + 0.7 * i / 40, s = [0, 0, 0]; let n = 0; for (let k = -6; k <= 6; k++) { const X = Math.round(top.x + nx * h * f + ux * w * 0.028 * k) - x0, Y = Math.round(top.y + ny * h * f + uy * w * 0.028 * k) - y0; if (X < 0 || Y < 0 || X >= ww || Y >= hh) continue; const q = (Y * ww + X) * 4; s[0] += d[q]; s[1] += d[q + 1]; s[2] += d[q + 2]; n++; } if (!n) continue; const c = s.map((v) => Math.round(v / n)), l = c[0] + c[1] + c[2] + 60 * Math.abs(f - 0.5); if (!best || l < best.l) best = { l, f, c }; }
  return best ? { x: top.x + nx * h * best.f, y: top.y + ny * h * best.f, col: best.c } : { ...mid, col: null };
}
export async function findFaces(img) {
  const F = await load(), k = Math.min(1, 1100 / img.width), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; const g2 = c.getContext('2d', { willReadFrequently: true }); g2.drawImage(img, 0, 0, c.width, c.height);
  const W = c.width, r = await F.detectAllFaces(c, new F.TinyFaceDetectorOptions({ inputSize: 512, scoreThreshold: 0.35 })).withFaceLandmarks();
  return r.map(({ landmarks: { positions: p }, detection: { box: b } }) => {
    const a = p[48], z = p[54], w = Math.hypot(z.x - a.x, z.y - a.y), open = Math.hypot(p[66].x - p[62].x, p[66].y - p[62].y) / w, m = seam(g2, p, a, z, w);
const n = g2.getImageData(Math.max(0, p[29].x - 2), Math.max(0, p[29].y - 2), 5, 5).data; let lit = 0; for (let k = 0; k < 100; k += 4) lit += (n[k] * 0.4 + n[k + 1] * 0.45 + n[k + 2] * 0.15) / 25; lit = Math.min(1, Math.max(0.3, lit / 185)); // how brightly the face is lit
    return { x: (a.x + z.x) / 2 / W * 0.4 + m.x / W * 0.6, y: m.y / W, w: w / W, a: Math.atan2(z.y - a.y, z.x - a.x), chin: Math.hypot(p[8].x - m.x, p[8].y - m.y) / W, open, col: m.col, lit, box: [b.x / W, b.y / W, b.width / W, b.height / W] };
  }).filter((f) => f.w > 0.012).sort((p, q) => q.box[2] * q.box[3] - p.box[2] * p.box[3]).slice(0, 5).map((f) => JSON.parse(JSON.stringify(f, (_, v) => (typeof v === 'number' ? +v.toFixed(5) : v))));
}
export const handMade = (x, y, w) => ({ x, y, w, a: 0, chin: w * 0.95, open: 0, lit: 0.75, hand: true });

const src = new WeakMap(), tmp = document.createElement('canvas'), tx = tmp.getContext('2d');
function patch(img, f) {
  let m = src.get(img); if (!m) src.set(img, (m = new Map())); const key = [f.x, f.y, f.w, f.a].join(); if (m.has(key)) return m.get(key);
  const L = f.w * img.width * 0.56, C = Math.max(f.chin * img.width, L * 0.8), s = Math.min(3, Math.max(0.6, 90 / L)), pw = Math.ceil(L * 2.9 * s), up = Math.ceil(L * 1.0 * s), ph = up + Math.ceil(C * 1.35 * s), c = document.createElement('canvas'); c.width = pw; c.height = ph; const x = c.getContext('2d'); x.translate(pw / 2, up); x.scale(s, s); x.rotate(-f.a); x.translate(-f.x * img.width, -f.y * img.width); x.drawImage(img, 0, 0);
  if (m.size > 12) m.clear(); const o = { c, L: L * s, C: C * s, s, up }; m.set(key, o); return o;
}
// c is in picture pixels; open 0..1
export function mouthOn(c, img, f, open) {
  if (open < 0.04) return; const { c: A, L, C, s, up } = patch(img, f), W = A.width, H = A.height, cx = W / 2; if (tmp.width !== W || tmp.height !== H) { tmp.width = W; tmp.height = H; } tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, W, H); tx.drawImage(A, 0, 0);
  const wide = f.open > 0.09, amp = open * L * (wide ? 0.36 : 0.46), end = Math.min(H, up + C * 1.3), drop = (r) => amp * (wide ? Math.max(0, 1 - (r / 0.86) ** 2) ** 1.1 : Math.max(0, 1 - r * r) ** 0.8), lift = (r) => (wide ? 0 : amp * 0.16 * Math.max(0, 1 - r * r));
  for (let x = Math.floor(cx - L); x < cx + L; x++) { const r = (x + 0.5 - cx) / L, d = drop(r), u = lift(r); if (d < 0.3) continue; tx.drawImage(A, x, up, 1, end - up, x, up + d, 1, end - up - d); tx.drawImage(A, x, 0, 1, up, x, 0, 1, up - u); }
  const E = wide ? L * 0.86 : L, lens = () => { tx.beginPath(); for (let i = -24; i <= 24; i++) tx.lineTo(cx + i / 24 * E, up - lift(i / 24 * E / L)); for (let i = 24; i >= -24; i--) { const q = drop(i / 24 * E / L); tx.lineTo(cx + i / 24 * E, up + q + Math.min(0.6, q)); } tx.closePath(); };
  if (wide) { const k = (f.col || [60, 24, 32]).map((v) => Math.round(v * 0.92)); tx.save(); lens(); tx.clip(); tx.fillStyle = `rgb(${k})`; tx.fillRect(0, 0, W, H); tx.fillStyle = 'rgba(150,60,72,.55)'; tx.beginPath(); tx.ellipse(cx, up + amp * 1.05, L * 0.42, amp * 0.36, 0, 0, 7); tx.fill(); tx.restore(); }
  else { tx.save(); lens(); tx.clip(); const g = tx.createLinearGradient(0, up - amp * 0.2, 0, up + amp); g.addColorStop(0, '#41191f'); g.addColorStop(0.5, '#270f19'); g.addColorStop(1, '#55222c'); tx.fillStyle = g; tx.fillRect(0, 0, W, H);
  tx.fillStyle = `rgb(${[150, 62, 74].map((q) => Math.round(q * (0.35 + 0.65 * (f.lit || 0.75))))})`; tx.beginPath(); tx.ellipse(cx, up + amp * 1.02, L * 0.5, amp * 0.42, 0, 0, 7); tx.fill();
  { const h = Math.min(L * 0.17, amp * 0.34), t = tx.createLinearGradient(cx - L * 0.7, 0, cx + L * 0.7, 0); for (const [o, v] of [[0, 0.42], [0.25, 0.8], [0.5, 0.94], [0.75, 0.8], [1, 0.42]]) t.addColorStop(o, `rgb(${[242, 226, 208].map((q) => Math.round(q * v * 0.86 * (f.lit || 0.75)))})`); tx.fillStyle = t; tx.beginPath(); tx.moveTo(cx - L * 0.7, up - amp); tx.lineTo(cx + L * 0.7, up - amp); tx.quadraticCurveTo(cx + L * 0.5, up + h * 0.7, cx, up + h); tx.quadraticCurveTo(cx - L * 0.5, up + h * 0.7, cx - L * 0.7, up - amp); tx.fill(); }
  tx.restore(); lens(); tx.strokeStyle = 'rgba(60,20,28,.55)'; tx.lineWidth = Math.max(1, L * 0.035); tx.stroke(); }
  // soft edge, so the patch melts into the picture
  tx.globalCompositeOperation = 'destination-in'; tx.save(); tx.translate(cx, up + (H - up) * 0.3); tx.scale(W / 2, Math.max(up + (H - up) * 0.3, (H - up) * 0.7)); const q = tx.createRadialGradient(0, 0, 0.72, 0, 0, 1); q.addColorStop(0, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); tx.fillStyle = q; tx.fillRect(-1, -1, 2, 2); tx.restore(); tx.globalCompositeOperation = 'source-over';
  c.save(); c.translate(f.x * img.width, f.y * img.width); c.rotate(f.a); c.scale(1 / s, 1 / s); c.drawImage(tmp, -cx, -up); c.restore();
}
