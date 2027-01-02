// The Video Editor: clips of videos and pictures one after the other, cut, sped up, with words, changes and music, made into one MP4.
import { convert, probe } from './ffmpeg';
import { frames, player, seek, type Frames } from './frames';
import { dims, run, type Job, type Made } from './make3d';
import type { Tools } from './studio';

export interface Media { id: string; kind: 'video' | 'image' | 'audio'; name: string; secs: number; w: number; h: number; thumb?: string; /** could not be kept, lives only as long as the page */ loose?: boolean }
export interface Clip { id: string; src: string; /** from and to, in seconds of the video */ a: number; b: number; speed: number; /** 0 to 1 */ vol: number; fit: 'fit' | 'fill'; /** how it comes after the one before */ mix: 'cut' | 'cross' | 'fade'; text: string; pos: 'top' | 'mid' | 'low'; /** a picture that slowly comes nearer */ zoom: boolean }
export interface Edit { id: string; title: string; shape: string; p: number; fps: number; media: Media[]; clips: Clip[]; music?: { src: string; vol: number } }
export interface Item { c: Clip; i: number; t0: number; t1: number; /** how long it overlaps the one before */ over: number }

export const MIX = { cut: 'ನೇರವಾಗಿ', cross: 'ಒಂದರಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಕರಗಿ', fade: 'ಕಪ್ಪಿನಿಂದ' }, FIT = { fit: 'ಪೂರ್ತಿ ಕಾಣಲಿ', fill: 'ಪರದೆ ತುಂಬಲಿ' }, POS = { top: 'ಮೇಲೆ', mid: 'ಮಧ್ಯೆ', low: 'ಕೆಳಗೆ' }, SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3], LEAST = 0.2, OVER = 0.6;
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const empty = (): Edit => ({ id: uid(), title: '', shape: '16:9', p: 720, fps: 24, media: [], clips: [] });
export const newClip = (m: Media): Clip => ({ id: uid(), src: m.id, a: 0, b: m.kind === 'image' ? 4 : m.secs, speed: 1, vol: 1, fit: 'fit', mix: 'cut', text: '', pos: 'low', zoom: true });
export const long = (c: Clip) => Math.max(0.04, (c.b - c.a) / c.speed);

/* ---------- keeping it ---------- */
const K = 'zkmap-edit-v1', num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d), one = <T extends string>(x: unknown, o: Record<string, unknown>, d: T): T => (typeof x === 'string' && x in o ? x as T : d);
export const key = (m: string) => `edit:${m}`;
export function load(): Edit { try { const e = JSON.parse(localStorage.getItem(K) || 'null'); if (!Array.isArray(e?.clips) || !Array.isArray(e?.media)) return empty(); const media: Media[] = e.media.filter((m: Media) => m?.id && m.kind), has = new Map(media.map((m) => [m.id, m])); return { ...empty(), id: String(e.id || uid()), title: String(e.title || '').slice(0, 80), shape: one(e.shape, { '16:9': 1, '9:16': 1, '1:1': 1 }, '16:9'), p: [720, 1080, 2160].includes(e.p) ? e.p : 720, fps: [24, 30, 60].includes(e.fps) ? e.fps : 24, media, music: e.music && has.has(e.music.src) ? { src: e.music.src, vol: num(e.music.vol, 0, 1, 0.35) } : undefined, clips: e.clips.filter((c: Clip) => has.has(c?.src)).map((c: Clip) => { const m = has.get(c.src)!, top = m.kind === 'image' ? 60 : m.secs, a = num(c.a, 0, Math.max(0, top - LEAST), 0); return { ...newClip(m), id: String(c.id || uid()), a, b: num(c.b, a + Math.min(LEAST, top - a), top, top), speed: num(c.speed, 0.25, 4, 1), vol: num(c.vol, 0, 1, 1), fit: one(c.fit, FIT, 'fit'), mix: one(c.mix, MIX, 'cut'), pos: one(c.pos, POS, 'low'), text: String(c.text || '').slice(0, 200), zoom: c.zoom !== false }; }) }; } catch { return empty(); } }
export const keep = (e: Edit) => { try { localStorage.setItem(K, JSON.stringify({ ...e, media: e.media.filter((m) => !m.loose), clips: e.clips.filter((c) => !e.media.find((m) => m.id === c.src)?.loose) })); return true; } catch { return false; } };

/* ---------- time ---------- */
export function line(e: Edit): { items: Item[]; total: number } {
  const items: Item[] = []; let end = 0; e.clips.forEach((c, i) => { const d = long(c), prev = items[i - 1], over = prev && c.mix === 'cross' ? Math.min(OVER, d * 0.4, (prev.t1 - prev.t0) * 0.4) : 0, t0 = end - over; items.push({ c, i, t0, t1: t0 + d, over }); end = t0 + d; }); return { items, total: end };
}
export const on = (l: Item[], t: number) => l.filter((x) => t >= x.t0 && t < x.t1);
/** the second of the clip's own video */
export const inside = (x: Item, t: number) => Math.min(x.c.b - 0.001, x.c.a + (t - x.t0) * x.c.speed);
/** cuts a clip in two at this time of the film; nothing happens closer than 0.2 s to an end */
export function split(e: Edit, t: number): { e: Edit; id: string } | null {
  const l = line(e).items, x = on(l, t).pop(); if (!x) return null; const at = inside(x, t); if (at - x.c.a < LEAST || x.c.b - at < LEAST) return null; const two: Clip = { ...x.c, id: uid(), a: at, mix: 'cut' }; return { e: { ...e, clips: e.clips.flatMap((c) => (c.id === x.c.id ? [{ ...c, b: at }, two] : [c])) }, id: two.id };
}

/* ---------- drawing ---------- */
const soft = document.createElement('canvas'), size = (s: CanvasImageSource): [number, number] => (s instanceof HTMLVideoElement ? [s.videoWidth, s.videoHeight] : 'displayWidth' in s ? [s.displayWidth, s.displayHeight] : [(s as ImageBitmap).width, (s as ImageBitmap).height]);
function shot1(g: CanvasRenderingContext2D, s: CanvasImageSource, c: Clip, u: number, still: boolean, W: number, H: number) {
  const [w, h] = size(s); if (!w || !h) return; const z = still && c.zoom ? 1 + 0.08 * u : 1, big = Math.max(W / w, H / h), fit = Math.min(W / w, H / h), same = big / fit < 1.01;
  if (c.fit === 'fit' && !same) { /* its own colours, out of focus, fill the sides */ soft.width = 24; soft.height = 24; const q = soft.getContext('2d')!; q.drawImage(s, 0, 0, 24, 24); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(soft, 2, 2, 20, 20, 0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, H); }
  const k = (c.fit === 'fill' || same ? big : fit) * z; g.drawImage(s, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k);
}
export function words(g: CanvasRenderingContext2D, text: string, pos: Clip['pos'], W: number, H: number) {
  if (!text.trim()) return; const px = Math.round(Math.min(W, H) * 0.075), top = Math.round(W * 0.86), rows: string[] = []; g.save(); g.font = `800 ${px}px "Baloo Tamma 2", "Noto Sans Kannada", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const l of text.split('\n')) { let r = ''; for (const w of l.split(' ')) { const n = r ? `${r} ${w}` : w; if (r && g.measureText(n).width > top) { rows.push(r); r = w; } else r = n; } rows.push(r); }
  const lh = px * 1.3, all = lh * rows.length, y0 = pos === 'top' ? H * 0.07 : pos === 'mid' ? (H - all) / 2 : H * 0.93 - all; rows.forEach((r, i) => { const y = y0 + lh * (i + 0.5); g.strokeStyle = 'rgba(8,10,24,.9)'; g.lineWidth = px * 0.2; g.strokeText(r, W / 2, y, top); g.fillStyle = '#fff'; g.fillText(r, W / 2, y, top); }); g.restore();
}
/** one picture of the film; `get` gives what a clip shows now */
export function paint(g: CanvasRenderingContext2D, l: Item[], t: number, W: number, H: number, kind: (id: string) => string, get: (x: Item) => CanvasImageSource | null | undefined) {
  g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const now = on(l, t);
  for (const x of now) { const s = get(x); g.globalAlpha = x.over ? Math.min(1, (t - x.t0) / x.over) : 1; if (s) shot1(g, s, x.c, (t - x.t0) / (x.t1 - x.t0), kind(x.c.src) === 'image', W, H); words(g, x.c.text, x.c.pos, W, H); g.globalAlpha = 1; }
  const x = now[now.length - 1]; if (!x) return; const next = l[x.i + 1], F = 0.35, dark = Math.max(x.c.mix === 'fade' ? 1 - (t - x.t0) / F : 0, next?.c.mix === 'fade' ? 1 - (x.t1 - t) / F : 0); if (dark > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, dark)})`; g.fillRect(0, 0, W, H); }
}

/* ---------- sound ---------- */
const SR = 48000;
/** faster or slower at the same pitch: short pieces are laid over each other where they fit best */
export function stretch(ch: Float32Array[], speed: number): Float32Array[] {
  if (Math.abs(speed - 1) < 0.001) return ch; const N = 1440, S = N / 2, R = 360, n = ch[0].length, len = Math.max(1, Math.floor(n / speed)), out = ch.map(() => new Float32Array(len + N)), win = Float32Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)), A = ch[0]; let last = 0;
  for (let k = 0, o = 0; o < len; k++, o = k * S) { let p = Math.round(o * speed); if (k) { const want = last + S; let best = -Infinity, at = p; for (let q = Math.max(0, p - R); q <= p + R; q += 6) { let s = 0; for (let i = 0; i < S; i += 6) s += (A[q + i] || 0) * (A[want + i] || 0); if (s > best) { best = s; at = q; } } p = at; } last = p; ch.forEach((c, j) => { const d = out[j]; for (let i = 0; i < N; i++) { const w = k || i >= S ? win[i] : 1; d[o + i] += (c[p + i] || 0) * w; } }); }
  return out.map((x) => x.subarray(0, len));
}
/** the sound of a file; null when it has none */
export async function soundOf(f: Blob, name: string): Promise<AudioBuffer | null> {
  const x = new OfflineAudioContext(2, 1, SR); try { return await x.decodeAudioData(await f.arrayBuffer()); } catch { /* without sound, or of a kind the browser does not open */ }
  const file = new File([f], name || 'v.mp4', { type: f.type }), i = await probe(file); if (!i.audio) return null; return x.decodeAudioData(await (await convert({ file, to: 'wav', size: 0, fps: 0, quality: 'normal' }, i, () => {})).arrayBuffer());
}
export async function sound(e: Edit, blob: (id: string) => Blob, say: (s: string) => void, halted: () => boolean): Promise<AudioBuffer> {
  const { items, total } = line(e), x = new OfflineAudioContext(2, Math.max(1, Math.ceil(total * SR)), SR), left = new Map<string, number>(); for (const q of items) left.set(q.c.src, q.i); const got = new Map<string, AudioBuffer | null>();
  for (const q of items) {
    const c = q.c, m = e.media.find((y) => y.id === c.src)!; if (m.kind !== 'video' || !c.vol) continue; if (halted()) throw new Error('stop'); say(`ಧ್ವನಿ ಸೇರಿಸಲಾಗುತ್ತಿದೆ… ${q.i + 1} / ${items.length}`); if (!got.has(c.src)) got.set(c.src, await soundOf(blob(c.src), m.name)); const b = got.get(c.src); if (left.get(c.src) === q.i) got.delete(c.src); if (!b) continue;
    const a = Math.floor(c.a * b.sampleRate), z = Math.min(b.length, Math.ceil(c.b * b.sampleRate)); if (z <= a) continue; const ch = [0, 1].map((j) => b.getChannelData(Math.min(j, b.numberOfChannels - 1)).subarray(a, z)), s = stretch(ch, c.speed), o = new AudioBuffer({ length: Math.max(1, s[0].length), sampleRate: b.sampleRate, numberOfChannels: 2 }); s.forEach((d, j) => o.copyToChannel(d as Float32Array<ArrayBuffer>, j));
    const next = items[q.i + 1], inn = q.over || (c.mix === 'fade' ? 0.35 : 0.008), out = next?.over || (next?.c.mix === 'fade' ? 0.35 : 0.008), n = x.createBufferSource(), g = x.createGain(); n.buffer = o; g.gain.setValueAtTime(0, q.t0); g.gain.linearRampToValueAtTime(c.vol, q.t0 + inn); g.gain.setValueAtTime(c.vol, Math.max(q.t0 + inn, q.t1 - out)); g.gain.linearRampToValueAtTime(0, q.t1); n.connect(g).connect(x.destination); n.start(q.t0); n.stop(q.t1);
  }
  if (e.music?.vol) { const m = e.media.find((y) => y.id === e.music!.src)!; say('ಸಂಗೀತ ಸೇರಿಸಲಾಗುತ್ತಿದೆ…'); const b = await soundOf(blob(m.id), m.name); if (b) { const n = x.createBufferSource(), g = x.createGain(), f = Math.min(2, total / 4); n.buffer = b; n.loop = true; g.gain.setValueAtTime(e.music.vol, 0); g.gain.setValueAtTime(e.music.vol, total - f); g.gain.linearRampToValueAtTime(0, total); n.connect(g).connect(x.destination); n.start(0); } }
  const r = await x.startRendering(); let top = 0; for (let j = 0; j < 2; j++) { const d = r.getChannelData(j); for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > top) top = v; } } if (top > 0.98) for (let j = 0; j < 2; j++) { const d = r.getChannelData(j), k = 0.98 / top; for (let i = 0; i < d.length; i++) d[i] *= k; } return r;
}

/* ---------- the file ---------- */
export const fonts = async () => { await document.fonts.load('800 40px "Baloo Tamma 2"', 'ಅ').catch(() => {}); await document.fonts.ready; };
export function make(e: Edit, blob: (id: string) => Blob, url: (id: string) => string, j: Job): Promise<Made> {
  const open = new Map<string, Frames>(), pics = new Map<string, ImageBitmap>();
  return run(j, async (W, H) => {
    const { items, total } = line(e); if (!items.length) throw new Error('empty'); await fonts(); const audio = await sound(e, blob, (s) => j.say(s, 0.001), j.halted), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d', { alpha: false })!, kind = (id: string) => e.media.find((m) => m.id === id)!.kind;
    for (const m of e.media) if (m.kind === 'image' && items.some((x) => x.c.src === m.id)) pics.set(m.id, await createImageBitmap(blob(m.id)));
    return { total, audio, max: 4096, bits: Math.min(45e6, Math.max(4e6, W * H * j.fps * 0.16)), frame: async (t) => {
      for (const x of items) if (x.t1 <= t && open.has(x.c.id)) { open.get(x.c.id)!.close(); open.delete(x.c.id); } const now = new Map<string, CanvasImageSource>();
      for (const x of on(items, t)) { if (pics.has(x.c.src)) { now.set(x.c.id, pics.get(x.c.src)!); continue; } let f = open.get(x.c.id); if (!f) open.set(x.c.id, f = await frames(blob(x.c.src), url(x.c.src))); now.set(x.c.id, await f.at(inside(x, t))); } paint(g, items, t, W, H, kind, (x) => now.get(x.c.id)); return cv;
    } };
  }, () => { open.forEach((f) => f.close()); pics.forEach((p) => p.close()); });
}

/* ---------- looking at it ---------- */
/** shows the film on a canvas: still at any second, or playing with its sound */
export class Desk {
  t = 0; playing = false; private e = empty(); private items: Item[] = []; total = 0; private vids = new Map<string, HTMLVideoElement>(); private pics = new Map<string, ImageBitmap | null>(); private raf = 0; private last = 0; private tune = new Audio(); private ask = 0; private gone = false;
  constructor(private cv: HTMLCanvasElement, private url: (id: string) => string | undefined, private tell: (t: number, on: boolean) => void) { this.tune.loop = true; void fonts().then(() => this.draw()); }
  set(e: Edit) { this.e = e; const l = line(e); this.items = l.items; this.total = l.total; const [W, H] = dims(e.shape, 480); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } if (!this.playing) void this.seek(Math.min(this.t, Math.max(0, l.total - 0.02))); }
  private kind = (id: string) => this.e.media.find((m) => m.id === id)?.kind || '';
  private vid(x: Item) { const k = `${x.c.src}:${x.i % 2}`; let v = this.vids.get(k); if (!v) { v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = this.url(x.c.src) || ''; this.vids.set(k, v); } return v; }
  private pic(id: string) { if (!this.pics.has(id)) { this.pics.set(id, null); const u = this.url(id); if (u) void fetch(u).then((r) => r.blob()).then(createImageBitmap).then((b) => { if (this.gone) return b.close(); this.pics.set(id, b); if (!this.playing) this.draw(); }).catch(() => {}); else this.pics.delete(id); } return this.pics.get(id); }
  draw() { const g = this.cv.getContext('2d')!; paint(g, this.items, this.t, this.cv.width, this.cv.height, this.kind, (x) => { if (this.kind(x.c.src) === 'image') return this.pic(x.c.src); const v = this.vid(x); return v.readyState >= 2 ? v : null; }); }
  async seek(t: number) {
    this.pause(); this.t = Math.max(0, Math.min(t, Math.max(0, this.total - 0.02))); this.tell(this.t, false); const n = ++this.ask; this.draw(); await Promise.all(on(this.items, this.t).filter((x) => this.kind(x.c.src) === 'video').map(async (x) => { const v = this.vid(x); if (v.readyState < 1) await new Promise<void>((ok) => { v.addEventListener('loadedmetadata', () => ok(), { once: true }); v.addEventListener('error', () => ok(), { once: true }); }); if (n === this.ask) await seek(v, inside(x, this.t)).catch(() => {}); })); if (n === this.ask && !this.playing) this.draw();
  }
  play() { if (this.playing || !this.total) return; if (this.t >= this.total - 0.1) this.t = 0; this.ask++; this.playing = true; this.last = performance.now(); const m = this.e.music && this.url(this.e.music.src); if (m) { if (this.tune.src !== m) this.tune.src = m; this.tune.volume = this.e.music!.vol; try { if (this.tune.duration) this.tune.currentTime = this.t % this.tune.duration; } catch { /* not open yet */ } void this.tune.play().catch(() => {}); } this.raf = requestAnimationFrame(this.step); this.tell(this.t, true); }
  pause() { if (!this.playing) return; this.playing = false; cancelAnimationFrame(this.raf); this.vids.forEach((v) => v.pause()); this.tune.pause(); this.tell(this.t, false); }
  private step = (n: number) => {
    if (!this.playing) return; const d = Math.min(0.25, (n - this.last) / 1000); this.last = n; const now = on(this.items, this.t); let wait = false; const used = new Set<HTMLVideoElement>();
    for (const x of now) { if (this.kind(x.c.src) !== 'video') continue; const v = this.vid(x), at = inside(x, this.t); used.add(v); if (v.error) continue; if (v.paused && !v.ended) { if (Math.abs(v.currentTime - at) > 0.08) v.currentTime = at; v.playbackRate = x.c.speed; void v.play().catch(() => {}); } else if (!v.seeking && Math.abs(v.currentTime - at) > 0.3 * x.c.speed + 0.1) v.currentTime = at; v.volume = x.c.vol * (x.over ? Math.min(1, Math.max(0, (this.t - x.t0) / x.over)) : 1); if (v.readyState < 2 || v.seeking) wait = true; }
    for (const x of this.items) if (x.t0 > this.t && x.t0 - this.t < 1 && this.kind(x.c.src) === 'video') { const v = this.vid(x); if (!used.has(v) && v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - x.c.a) > 0.05) { v.pause(); v.currentTime = x.c.a; } used.add(v); if (!now.includes(x)) v.pause(); } this.vids.forEach((v) => { if (!used.has(v)) v.pause(); });
    if (!wait) this.t += d; if (this.t >= this.total) { this.t = Math.max(0, this.total - 0.02); this.draw(); this.pause(); return; } this.draw(); this.tell(this.t, true); this.raf = requestAnimationFrame(this.step);
  };
  /** the files of a closed film are let go */
  forget() { this.pause(); this.vids.forEach((v) => { v.removeAttribute('src'); v.load(); }); this.vids.clear(); this.pics.forEach((p) => p?.close()); this.pics.clear(); this.tune.removeAttribute('src'); this.t = 0; }
  end() { this.gone = true; this.forget(); }
}
/** what a file is, with a small picture of it */
export async function look(f: Blob, name: string, url: string): Promise<Media> {
  const id = uid(), cv = document.createElement('canvas'), shot = (s: CanvasImageSource, w: number, h: number) => { const k = 160 / Math.max(w, h); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k)); cv.getContext('2d')!.drawImage(s, 0, 0, cv.width, cv.height); return cv.toDataURL('image/jpeg', 0.7); };
  if (f.type.startsWith('image/')) { const b = await createImageBitmap(f), m: Media = { id, kind: 'image', name, secs: 0, w: b.width, h: b.height, thumb: shot(b, b.width, b.height) }; b.close(); return m; }
  const v = await player(url); try { if (!(v.duration > 0) || !Number.isFinite(v.duration)) throw new Error('open'); if (!v.videoWidth) return { id, kind: 'audio', name, secs: v.duration, w: 0, h: 0 }; await seek(v, Math.min(1, v.duration / 3)); return { id, kind: 'video', name, secs: v.duration, w: v.videoWidth, h: v.videoHeight, thumb: shot(v, v.videoWidth, v.videoHeight) }; } finally { v.removeAttribute('src'); v.load(); }
}
/** files nobody uses any more */
export const drop = async (ids: string[], t: Tools) => { for (const i of ids) await t.delPic(key(i)).catch(() => {}); };
