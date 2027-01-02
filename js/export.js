// MP4 ತಯಾರಿಕೆ: WebCodecs + mp4-muxer. ಎಲ್ಲವೂ ನಿಮ್ಮ computer ನಲ್ಲೇ.
import { Muxer, ArrayBufferTarget } from '../lib/mp4-muxer.js';
import { drawFrame } from './draw.js';
const LEVEL = (w, h) => (w * h > 2100000 ? ['avc1.640033', 'avc1.640034', 'avc1.4d0033'] : ['avc1.640028', 'avc1.4d0028', 'avc1.42001f']);
export function filmSource(film, KINDS, scale = 1) {
  const cv = document.createElement('canvas'); cv.width = film.W * scale; cv.height = film.H * scale; const c = cv.getContext('2d', { alpha: false });
  return { W: cv.width, H: cv.height, fps: 24, total: film.total, frame: (t) => { drawFrame(c, film, KINDS, t, { scale }); return cv; } };
}
// one finished piece (48 pictures, it begins with a key picture) as a file: length of the head, head, data
const pack = (v, desc, cs, l) => { const head = new TextEncoder().encode(JSON.stringify({ codec: v.codec, desc: desc && [...desc], cs, l: l.map((x) => [x.k, x.t, x.d, x.b.length]) })); return new Blob([new Uint32Array([head.length]), head, ...l.map((x) => x.b)]); };
async function unpack(blob) { const a = await blob.arrayBuffer(), n = new DataView(a).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(a, 4, n))); let at = 4 + n; const l = h.l.map(([k, t, d, s]) => { if (at + s > a.byteLength) throw new Error('piece'); const b = new Uint8Array(a, at, s); at += s; return { k, t, d, b }; }); return { codec: h.codec, desc: h.desc && new Uint8Array(h.desc), cs: h.cs, l }; }
const alike = (a, b) => (!a && !b) || (!!a && !!b && a.length === b.length && a.every((x, i) => x === b[i]));
// src: {W, H, fps, total, frame(t) -> canvas or promise, keep: where finished pieces are put, so that a stopped video goes on}
// onProgress(part, where this run began)
export async function exportMp4(src, audio, onProgress, cancelled) {
  if (!('VideoEncoder' in window) || !('AudioEncoder' in window)) throw new Error('no-webcodecs');
  const { W, H } = src, FPS = src.fps, vb = { width: W, height: H, bitrate: src.bits || Math.min(45e6, Math.max(7e6, W * H * FPS * 0.2)), framerate: FPS };
  let v = null; for (const [codec, m] of [...LEVEL(W, H).map((k) => [k, 'avc']), ['vp09.00.51.08', 'vp9']]) { const s = await VideoEncoder.isConfigSupported({ ...vb, codec }).catch(() => null); if (s && s.supported) { v = { codec, m }; break; } }
  if (!v) throw new Error('no-codec');
  if (!audio) audio = new AudioBuffer({ length: Math.ceil(src.total * 48000), sampleRate: 48000, numberOfChannels: 2 });
  let a = null; for (const [codec, m] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) { const s = await AudioEncoder.isConfigSupported({ codec, sampleRate: audio.sampleRate, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) { a = { codec, m, sr: audio.sampleRate }; break; } }
  if (!a) { const s = await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) a = { codec: 'opus', m: 'opus', sr: 48000 }; }
  if (!v || !a) throw new Error('no-codec');
  if (a.sr !== audio.sampleRate) { const o = new OfflineAudioContext(2, Math.ceil(audio.duration * a.sr), a.sr), s = o.createBufferSource(); s.buffer = audio; s.connect(o.destination); s.start(); audio = await o.startRendering(); }
  const mux = new Muxer({ target: new ArrayBufferTarget(), video: { codec: v.m, width: W, height: H, frameRate: FPS }, audio: { codec: a.m, numberOfChannels: 2, sampleRate: a.sr }, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
  const F = Math.max(1, Math.floor(src.total * FPS)), keep = src.keep; let from = 0, desc = null, cs = null, hold = [], known = false, saving = Promise.resolve();
  if (keep && keep.n) { // what an earlier run finished
    try { for (let i = 0; i < keep.n && (i + 1) * 48 < F; i++) { const b = await keep.get(i), p = b && await unpack(b); if (!p || p.codec !== v.codec || p.l.length !== 48 || p.l[0].k !== 'key' || Math.round(p.l[0].t * FPS / 1e6) !== i * 48) throw new Error('piece'); if (!i) { desc = p.desc; cs = p.cs; known = true; } p.l.forEach((x, j) => mux.addVideoChunkRaw(x.b, x.k, x.t, x.d, !i && !j ? { decoderConfig: { codec: p.codec, codedWidth: W, codedHeight: H, ...(desc ? { description: desc } : {}), ...(cs ? { colorSpace: cs } : {}) } } : undefined)); from = (i + 1) * 48; } }
    catch (e) { console.warn('half', e); await keep.clear(); return exportMp4({ ...src, keep: undefined }, audio, onProgress, cancelled); }
  }
  const out = (c, m) => {
    const d = m && m.decoderConfig; if (d) { const now = d.description ? new Uint8Array(d.description instanceof ArrayBuffer ? d.description : d.description.buffer, d.description.byteOffset || 0, d.description.byteLength).slice() : null; if (known && !alike(now, desc)) { err = new Error('differ'); return; } if (!known) { desc = now; cs = d.colorSpace ? { primaries: d.colorSpace.primaries, transfer: d.colorSpace.transfer, matrix: d.colorSpace.matrix, fullRange: d.colorSpace.fullRange } : null; } }
    mux.addVideoChunk(c, known ? undefined : m); if (d) known = true; if (!keep) return;
    const n = Math.round(c.timestamp * FPS / 1e6); if (c.type === 'key' && n % 48 === 0 && hold.length) { const l = hold, i = n / 48 - 1; hold = []; if (l.length === 48) saving = saving.then(() => keep.put(i, pack(v, desc, cs, l))); } const b = new Uint8Array(c.byteLength); c.copyTo(b); hold.push({ k: c.type, t: c.timestamp, d: c.duration || Math.round(1e6 / FPS), b });
  };
  let err = null; const ve = new VideoEncoder({ output: out, error: (e) => (err = e) }), ae = new AudioEncoder({ output: (c, m) => mux.addAudioChunk(c, m), error: (e) => (err = e) });
  ve.configure({ ...vb, codec: v.codec, ...(v.m === 'avc' ? { avc: { format: 'avc' } } : {}) }); ae.configure({ codec: a.codec, sampleRate: a.sr, numberOfChannels: 2, bitrate: 160000 });
  const L = audio.getChannelData(0), R = audio.numberOfChannels > 1 ? audio.getChannelData(1) : L, N = 4096;
  for (let i = 0; i < L.length; i += N) { const n = Math.min(N, L.length - i), d = new Float32Array(n * 2); d.set(L.subarray(i, i + n), 0); d.set(R.subarray(i, i + n), n); const ad = new AudioData({ format: 'f32-planar', sampleRate: a.sr, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / a.sr * 1e6), data: d }); ae.encode(ad); ad.close(); }
  let mark = performance.now(); if (from) onProgress(from / F, from / F);
  try {
    for (let i = from; i < F; i++) {
      if (err) throw err; if (cancelled()) return null;
      const cv = await src.frame(i / FPS); const fr = new VideoFrame(cv, { timestamp: Math.round(i / FPS * 1e6), duration: Math.round(1e6 / FPS) }); ve.encode(fr, { keyFrame: i % 48 === 0 }); fr.close();
      while (ve.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 4));
      if (performance.now() - mark > 60) { onProgress(i / F, from / F); await new Promise((r) => setTimeout(r)); mark = performance.now(); }
    }
    await ve.flush(); await ae.flush(); if (err) throw err; mux.finalize(); await saving; if (keep) await keep.clear(); return new Blob([mux.target.buffer], { type: 'video/mp4' });
  } catch (e) { if (e.message !== 'differ' || !keep) throw e; /* this device now writes its pictures in another way, so old and new do not fit together */ await saving; await keep.clear(); return exportMp4({ ...src, keep: undefined }, audio, onProgress, cancelled);
  } finally { await saving; for (const e of [ve, ae]) if (e.state !== 'closed') e.close(); }
}
