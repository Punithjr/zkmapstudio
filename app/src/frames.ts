// Gives the pictures of a video one after the other, for the Video Editor. An MP4 with H.264 or VP9 is read directly, which is
// quick; everything else, and everything that goes wrong there, is shown by the browser's own player and moved on step by step.
import { find, kids, read, track } from './join';

export interface Frames { /** the picture at this second; good until the next call */ at(t: number): Promise<CanvasImageSource>; w: number; h: number; quick: boolean; close(): void }
interface Sample { at: number; size: number; time: number; dur: number; key: boolean }
const late = <T,>(p: Promise<T>, ms: number, what: string) => { let k = 0; return Promise.race([p, new Promise<T>((_, no) => { k = window.setTimeout(() => no(new Error(what)), ms); })]).finally(() => clearTimeout(k)); };

async function quick(file: Blob): Promise<Frames> {
  if (!('VideoDecoder' in window)) throw new Error('no decoder'); const r = await read(file), m = r.moov, v = new DataView(m.buffer, m.byteOffset, m.byteLength), box = kids(m, 0, m.length).filter((k) => k.type === 'trak').find((k) => { const h = find(m, k.at, k.end, 'mdia/hdlr')!; return String.fromCharCode(...m.slice(h.at + 8, h.at + 12)) === 'vide'; }); if (!box) throw new Error('no picture');
  const tk = find(m, box.at, box.end, 'tkhd')!, mx = tk.at + (m[tk.at] ? 52 : 40); if (v.getInt32(mx) !== 65536 || v.getInt32(mx + 4) || v.getInt32(mx + 12) || v.getInt32(mx + 16) !== 65536) throw new Error('turned');
  const t = track(m, box), d = t.desc, dv = new DataView(d.buffer, d.byteOffset, d.byteLength), type = String.fromCharCode(...d.slice(12, 16)), W = dv.getUint16(40), H = dv.getUint16(42), inner = kids(d, 94, 8 + dv.getUint32(8)), conf = inner.find((k) => k.type === (type === 'vp09' ? 'vpcC' : 'avcC')); if (!/^(avc1|avc3|vp09)$/.test(type) || !conf) throw new Error('codec');
  const c = d.slice(conf.at, conf.end), two = (n: number) => String(n).padStart(2, '0'), cfg: VideoDecoderConfig = type === 'vp09' ? { codec: `vp09.${two(c[4])}.${two(c[5])}.${two(c[6] >> 4)}`, codedWidth: W, codedHeight: H } : { codec: `avc1.${[c[1], c[2], c[3]].map((x) => x.toString(16).padStart(2, '0')).join('')}`, description: c, codedWidth: W, codedHeight: H }; if (!(await VideoDecoder.isConfigSupported(cfg)).supported) throw new Error('codec');
  /* where the film begins in the track */
  const el = find(m, box.at, box.end, 'edts/elst'); let skip = 0; if (el) { const n = v.getUint32(el.at + 4); if (n !== 1) throw new Error('edits'); skip = m[el.at] ? Number(v.getBigInt64(el.at + 16)) : v.getInt32(el.at + 12); if (skip < 0) throw new Error('edits'); }
  const keys = t.key ? new Set(t.key) : null, all: Sample[] = []; let i = 0, now = 0; t.chunk.forEach((o, ci) => { let at = o; for (let j = 0; j < t.per[ci]; j++, i++) { all.push({ at, size: t.size[i], time: Math.round((now + (t.off ? t.off[i] : 0) - skip) / t.scale * 1e6), dur: Math.round(t.dur[i] / t.scale * 1e6), key: !keys || keys.has(i + 1) }); at += t.size[i]; now += t.dur[i]; } }); if (!all.length || !all[0].key) throw new Error('samples');
  const order = all.map((_, n) => n).sort((a, b) => all[a].time - all[b].time);
  let buf = new Uint8Array(0), from = 0; const data = async (s: Sample) => { if (s.at < from || s.at + s.size > from + buf.length) { from = s.at; buf = new Uint8Array(await file.slice(s.at, s.at + Math.max(s.size, 4e6)).arrayBuffer()); } return buf.subarray(s.at - from, s.at - from + s.size); };
  let out: VideoFrame[] = [], held: VideoFrame | null = null, next = -1, bad: Error | null = null, wake = () => {}, over = false;
  const dec = new VideoDecoder({ output: (f) => { out.push(f); wake(); }, error: (e) => { bad = e; wake(); } }), drop = () => { out.forEach((f) => f.close()); out = []; };
  return { w: W, h: H, quick: true, close: () => { drop(); held?.close(); held = null; if (dec.state !== 'closed') dec.close(); }, at: async (sec) => {
    const us = Math.round(sec * 1e6) + 500; let a = 0, z = order.length - 1; while (a < z) { const q = (a + z + 1) >> 1; if (all[order[q]].time <= us) a = q; else z = q - 1; } const want = order[a], T = all[want].time; if (held && held.timestamp === T) return held;
    let key = want; while (key && !all[key].key) key--; if (next < 0 || key > next || (over && !out.some((x) => x.timestamp >= T)) || (held && held.timestamp > T) || (out[0] && out[0].timestamp > T)) { drop(); dec.reset(); dec.configure(cfg); next = key; over = false; }
    for (;;) {
      if (bad) throw bad; while (out.length && out[0].timestamp < T) out.shift()!.close(); if (out.length) { held?.close(); held = out.shift()!; if (Math.abs(held.timestamp - T) > 2e5) throw new Error('frame'); return held; }
      if (next < all.length) { while (next < all.length && dec.decodeQueueSize < 6) { const s = all[next]; dec.decode(new EncodedVideoChunk({ type: s.key ? 'key' : 'delta', timestamp: s.time, duration: s.dur, data: await data(s) })); next++; if (out.length) break; } } else if (!over) { over = true; const f = dec.flush(); await late(f, 15000, 'slow'); if (!out.some((x) => x.timestamp >= T)) throw new Error('frame'); continue; }
      if (!out.length && !bad) await late(new Promise<void>((ok) => { wake = ok; window.setTimeout(ok, 60); }), 15000, 'slow');
    }
  } };
}
/** a player that is asked for one moment after the other */
export async function player(url: string): Promise<HTMLVideoElement> {
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url; await late(new Promise<void>((ok, no) => { v.onloadeddata = () => ok(); v.onerror = () => no(new Error('open')); v.load(); }), 30000, 'open');
  if (!Number.isFinite(v.duration)) { /* a recording that does not know its own length */ v.currentTime = 1e7; await late(new Promise<void>((ok) => { v.ondurationchange = () => Number.isFinite(v.duration) && ok(); }), 15000, 'open').catch(() => {}); await seek(v, 0); } v.onerror = null; return v;
}
export async function seek(v: HTMLVideoElement, t: number) { const x = Math.max(0, Math.min(t, (v.duration || t) - 0.001)); if (Math.abs(v.currentTime - x) < 1e-4 && v.readyState >= 2 && !v.seeking) return; await late(new Promise<void>((ok, no) => { v.addEventListener('seeked', () => ok(), { once: true }); v.addEventListener('error', () => no(new Error('seek')), { once: true }); v.currentTime = x; }), 20000, 'seek'); }
async function slow(url: string): Promise<Frames> { const v = await player(url); return { w: v.videoWidth, h: v.videoHeight, quick: false, at: async (t) => { await seek(v, t + 0.004); return v; }, close: () => { v.removeAttribute('src'); v.load(); } }; }
export async function frames(file: Blob, url: string): Promise<Frames> {
  let f: Frames; try { f = await quick(file); } catch (e) { console.info('editor: by the player,', (e as Error).message); return slow(url); } const me: Frames = { w: f.w, h: f.h, quick: true, close: () => f.close(), at: async (t) => { try { return await f.at(t); } catch (e) { if (!f.quick) throw e; console.info('editor: on with the player,', (e as Error).message); f.close(); f = await slow(url); me.quick = false; return f.at(t); } } }; return me;
}
