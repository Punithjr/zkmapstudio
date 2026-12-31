// Makes the frames of a living character from a picture, a moving picture, a folder of frames, a short video, or from a 3D person or animal of the studio.
import type { Art } from './anima';
import type { Actor } from './film';
import * as M from './motion';
import { MoveStage } from './movestage';

export interface Sheet { art: Art; blob: Blob }
export const MOST_FRAMES = 120;
const SIDE = 384, canvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const blobOf = (c: HTMLCanvasElement) => new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('picture'))), 'image/png'));
const clean = (n: string) => n.replace(/\.\w+$/, '').replace(/[_-]?\d+$/, '').slice(0, 40) || 'ಚಿತ್ರ';
type Pic = { w: number; h: number; draw: (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => void };

async function sheet(name: string, n: number, next: (i: number) => Promise<Pic>, delays?: number[]): Promise<Sheet> {
  const first = await next(0), k = Math.min(1, SIDE / Math.max(first.w, first.h)), fw = Math.max(1, Math.round(first.w * k)), fh = Math.max(1, Math.round(first.h * k)), cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), c = canvas(cols * fw, rows * fh), x = c.getContext('2d')!;
  for (let i = 0; i < n; i++) { const p = i ? await next(i) : first, q = Math.min(fw / p.w, fh / p.h), w = p.w * q, h = p.h * q; p.draw(x, (i % cols) * fw + (fw - w) / 2, Math.floor(i / cols) * fh + fh - h, w, h); }
  return { art: { name, cols, rows, n, fw, fh, delays }, blob: await blobOf(c) };
}
const picOf = (b: ImageBitmap): Pic => ({ w: b.width, h: b.height, draw: (c, x, y, w, h) => { c.drawImage(b, x, y, w, h); b.close(); } });

/** throws 'open' when a file cannot be read; `part` is told when only a part was taken */
export async function fromFiles(files: File[], part: (s: string) => void): Promise<Sheet> {
  const l = [...files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })), f = l[0];
  if (l.length > 1) { const some = l.filter((x) => x.type.startsWith('image/')).slice(0, MOST_FRAMES); if (!some.length) throw new Error('open'); if (l.length > some.length) part(`${some.length} ಚಿತ್ರ ಮಾತ್ರ ಸೇರಿತು.`); return sheet(clean(some[0].name), some.length, async (i) => picOf(await createImageBitmap(some[i]).catch(() => { throw new Error('open'); }))); }
  if (f.type.startsWith('video/')) return fromVideo(f, part);
  const Dec = (window as any).ImageDecoder;
  if (/gif|webp|apng/.test(f.type) && Dec && await Dec.isTypeSupported(f.type)) {
    const d = new Dec({ data: await f.arrayBuffer(), type: f.type }); try { await d.tracks.ready; await d.completed; const all = d.tracks.selectedTrack?.frameCount || 1, n = Math.min(all, MOST_FRAMES), delays: number[] = []; if (all > n) part(`ಮೊದಲ ${n} ಚಿತ್ರ ಮಾತ್ರ ಸೇರಿತು.`);
      if (n > 1) return await sheet(clean(f.name), n, async (i) => { const { image: v } = await d.decode({ frameIndex: i }); delays[i] = Math.max(0.02, (v.duration || 100000) / 1e6); return { w: v.displayWidth, h: v.displayHeight, draw: (c, x, y, w, h) => { c.drawImage(v, x, y, w, h); v.close(); } }; }, delays); } catch (e) { console.error(e); throw new Error('open'); } finally { d.close(); }
  }
  // one still picture; it may be a sheet of frames, so it keeps its size
  const b = await createImageBitmap(f).catch(() => { throw new Error('open'); }), k = Math.min(1, 4096 / Math.max(b.width, b.height)), c = canvas(Math.max(1, Math.round(b.width * k)), Math.max(1, Math.round(b.height * k))); c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height); return { art: { name: clean(f.name), cols: 1, rows: 1, n: 1, fw: c.width, fh: c.height }, blob: await blobOf(c) };
}
async function fromVideo(f: File, part: (s: string) => void): Promise<Sheet> {
  const v = document.createElement('video'), u = URL.createObjectURL(f); v.muted = true; v.preload = 'auto'; v.src = u;
  const until = (e: string) => new Promise<void>((ok, no) => { const t = setTimeout(() => no(new Error('open')), 15000); v.addEventListener(e, () => { clearTimeout(t); ok(); }, { once: true }); v.addEventListener('error', () => { clearTimeout(t); no(new Error('open')); }, { once: true }); });
  try { await until('loadeddata'); const secs = Math.min(MOST_FRAMES / 12, v.duration || 0), n = Math.max(1, Math.floor(secs * 12)); if (v.duration > secs + 0.1) part(`ಮೊದಲ ${secs} ಸೆಕೆಂಡ್ ಮಾತ್ರ ಸೇರಿತು.`); return await sheet(clean(f.name), n, async (i) => { const done = until('seeked'); v.currentTime = i / 12 + 0.01; await done; return { w: v.videoWidth, h: v.videoHeight, draw: (c, x, y, w, h) => c.drawImage(v, x, y, w, h) }; }, Array(n).fill(1 / 12)); } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(u); }
}

/** a 3D person or animal, drawn from the side in every state; what is behind is taken away by drawing it once on black and once on white */
export async function fromActor(a: Actor, say: (p: number) => void): Promise<Sheet> {
  const S = 256, x = new MoveStage(document.createElement('div')); try {
    x.setBack('white'); x.cam.aspect = 1; if (!(await x.show(a))) throw new Error('open'); const man = a.kind === 'man', go = (move: string, yaw: number) => M.fixMotion(M.motion({ actor: a, blocks: [M.block(move, { d: 6, go: false })], places: [{ id: 'p', t: 0, x: 0, y: 0, z: 0, yaw }] }));
    // how long two steps take differs from person to person: the time after which every bone is back where it was
    const m0 = go('walk', 1.15), bones = Object.values(M.bonesOf(x.body!)), at0 = (t: number) => { x.set(m0, t); return bones.map((b) => b.quaternion.clone()); }, from = at0(1.5); let walk = 1, low = Infinity; for (let d = 0.4; d < 2.2; d += 0.02) { const q = at0(1.5 + d).reduce((s, b, i) => s + b.angleTo(from[i]), 0); if (q < low - 0.05) { low = q; walk = d; } }
    const plan: [ReturnType<typeof go>, (i: number) => number, number][] = [[go('stand', 0.45), (i) => 1 + i * 0.25, 12], [m0, (i) => 1.5 + i / 12 * walk, 12], [go(man ? 'jump' : 'stand', 0.45), (i) => (man ? 0.42 + Math.sin(i / 12 * Math.PI * 2) * 0.05 : 1 + i * 0.1), 12], [go(man ? 'jump' : 'stand', 0.6), (i) => (man ? 0.5 + Math.sin(i / 12 * Math.PI * 2) * 0.04 : 1 + i * 0.1), 12], [go(man ? 'sit' : 'stand', 0.45), () => 3, 1]];
    const out = canvas(S * 12, S * 5), o = out.getContext('2d')!, T = canvas(S, S), t = T.getContext('2d', { willReadFrequently: true })!; let n = 0, half = 8, top = S, foot = 0; x.set(plan[0][0], 1); x.view('full'); x.scene.traverse((l: any) => { if (l.isLight) l.castShadow = false; }); // a soft one is painted under the feet instead
    for (const [r, [m, at, k]] of plan.entries()) { let low = 0;
      for (let i = 0; i < k; i++) {
      const shot = (c: string) => { (x.scene.background as { set(v: string): void }).set(c); t.drawImage(x.frame(m, at(i), S, S), 0, 0); return t.getImageData(0, 0, S, S); }, b = shot('#000000'), w = shot('#ffffff');
      for (let q = 0; q < b.data.length; q += 4) { const al = 255 - Math.max(0, Math.min(255, ((w.data[q] - b.data[q]) + (w.data[q + 1] - b.data[q + 1]) + (w.data[q + 2] - b.data[q + 2])) / 3)); if (al > 3) for (let j = 0; j < 3; j++) b.data[q + j] = Math.min(255, b.data[q + j] * 255 / al); b.data[q + 3] = al > 3 ? al : 0; if (al > 60) { const px = (q >> 2) % S, py = (q >> 2) / S | 0; half = Math.max(half, Math.abs(px - S / 2) + 2); top = Math.min(top, py); foot = Math.max(foot, py + 1); low = Math.max(low, py); } }
      o.putImageData(b, i * S, r * S); say(++n / 49); if (n % 3 === 0) await new Promise((ok) => setTimeout(ok));
    }
      if (r !== 2 && r !== 3) { o.save(); o.globalCompositeOperation = 'destination-over'; o.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < k; i++) { o.beginPath(); o.ellipse(i * S + S / 2, r * S + low - 2, half * 0.8, 6, 0, 0, Math.PI * 2); o.fill(); } o.restore(); foot = Math.max(foot, Math.min(S, low + 5)); }
    }
    // the empty edge is cut off, the same for every picture
    half = Math.min(S / 2, half); const fw = Math.round(half * 2), fh = Math.max(8, foot - top), cut = canvas(fw * 12, fh * 5), z = cut.getContext('2d')!; for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) z.drawImage(out, i * S + S / 2 - half, r * S + top, fw, fh, i * fw, r * fh, fw, fh);
    return { art: { name: a.name.slice(0, 40), cols: 12, rows: 5, n: 60, fw, fh, states: true }, blob: await blobOf(cut) };
  } finally { x.dispose(); }
}
