// MP4 ತಯಾರಿಕೆ: WebCodecs + mp4-muxer. ಎಲ್ಲವೂ ನಿಮ್ಮ computer ನಲ್ಲೇ.
import { Muxer, ArrayBufferTarget } from '../lib/mp4-muxer.js';
import { drawFrame } from './draw.js';
const LEVEL = (w, h) => (w * h > 2100000 ? ['avc1.640033', 'avc1.640034', 'avc1.4d0033'] : ['avc1.640028', 'avc1.4d0028', 'avc1.42001f']);
export function filmSource(film, KINDS, scale = 1) {
  const cv = document.createElement('canvas'); cv.width = film.W * scale; cv.height = film.H * scale; const c = cv.getContext('2d', { alpha: false });
  return { W: cv.width, H: cv.height, fps: 24, total: film.total, frame: (t) => { drawFrame(c, film, KINDS, t, { scale }); return cv; } };
}
// src: {W, H, fps, total, frame(t) -> canvas or promise}; vr: null | '360' | '180'
export async function exportMp4(src, audio, onProgress, cancelled, vr = null) {
  if (!('VideoEncoder' in window) || !('AudioEncoder' in window)) throw new Error('no-webcodecs');
  const { W, H } = src, FPS = src.fps, vb = { width: W, height: H, bitrate: Math.min(45e6, Math.max(4e6, W * H * FPS * 0.13)), framerate: FPS };
  let v = null; for (const [codec, m] of [...LEVEL(W, H).map((k) => [k, 'avc']), ...(vr ? [] : [['vp09.00.51.08', 'vp9']])]) { const s = await VideoEncoder.isConfigSupported({ ...vb, codec }).catch(() => null); if (s && s.supported) { v = { codec, m }; break; } }
  if (!v) throw new Error('no-codec');
  if (!audio) audio = new AudioBuffer({ length: Math.ceil(src.total * 48000), sampleRate: 48000, numberOfChannels: 2 });
  let a = null; for (const [codec, m] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) { const s = await AudioEncoder.isConfigSupported({ codec, sampleRate: audio.sampleRate, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) { a = { codec, m, sr: audio.sampleRate }; break; } }
  if (!a) { const s = await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) a = { codec: 'opus', m: 'opus', sr: 48000 }; }
  if (!v || !a) throw new Error('no-codec');
  if (a.sr !== audio.sampleRate) { const o = new OfflineAudioContext(2, Math.ceil(audio.duration * a.sr), a.sr), s = o.createBufferSource(); s.buffer = audio; s.connect(o.destination); s.start(); audio = await o.startRendering(); }
  const mux = new Muxer({ target: new ArrayBufferTarget(), video: { codec: v.m, width: W, height: H, frameRate: FPS }, audio: { codec: a.m, numberOfChannels: 2, sampleRate: a.sr }, fastStart: vr ? false : 'in-memory', firstTimestampBehavior: 'offset' });
  let err = null; const ve = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: (e) => (err = e) }), ae = new AudioEncoder({ output: (c, m) => mux.addAudioChunk(c, m), error: (e) => (err = e) });
  ve.configure({ ...vb, codec: v.codec, ...(v.m === 'avc' ? { avc: { format: 'avc' } } : {}) }); ae.configure({ codec: a.codec, sampleRate: a.sr, numberOfChannels: 2, bitrate: 160000 });
  const L = audio.getChannelData(0), R = audio.numberOfChannels > 1 ? audio.getChannelData(1) : L, N = 4096;
  for (let i = 0; i < L.length; i += N) { const n = Math.min(N, L.length - i), d = new Float32Array(n * 2); d.set(L.subarray(i, i + n), 0); d.set(R.subarray(i, i + n), n); const ad = new AudioData({ format: 'f32-planar', sampleRate: a.sr, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / a.sr * 1e6), data: d }); ae.encode(ad); ad.close(); }
  const F = Math.max(1, Math.floor(src.total * FPS)); let mark = performance.now();
  try {
    for (let i = 0; i < F; i++) {
      if (err) throw err; if (cancelled()) return null;
      const cv = await src.frame(i / FPS); const fr = new VideoFrame(cv, { timestamp: Math.round(i / FPS * 1e6), duration: Math.round(1e6 / FPS) }); ve.encode(fr, { keyFrame: i % 48 === 0 }); fr.close();
      while (ve.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 4));
      if (performance.now() - mark > 60) { onProgress(i / F); await new Promise((r) => setTimeout(r)); mark = performance.now(); }
    }
    await ve.flush(); await ae.flush(); if (err) throw err; mux.finalize(); return new Blob([vr ? tagVr(mux.target.buffer, vr) : mux.target.buffer], { type: 'video/mp4' });
  } finally { for (const e of [ve, ae]) if (e.state !== 'closed') e.close(); }
}

/* Google Spherical Video V1 + V2 boxes, so YouTube and headsets open the file as VR. moov sits after mdat, so sample offsets stay right. */
function tagVr(buf, vr) {
  const u = new Uint8Array(buf), dv = new DataView(buf), tx = (p) => String.fromCharCode(...u.subarray(p, p + 4)), enc = new TextEncoder();
  const box = (type, ...parts) => { const n = 8 + parts.reduce((s, p) => s + p.length, 0), o = new Uint8Array(n); new DataView(o.buffer).setUint32(0, n); o.set(enc.encode(type), 4); let k = 8; for (const p of parts) { o.set(p, k); k += p.length; } return o; };
  const u32 = (...a) => { const o = new Uint8Array(a.length * 4), d = new DataView(o.buffer); a.forEach((v, i) => d.setUint32(i * 4, v >>> 0)); return o; };
  const kids = (s, e) => { const r = []; for (let p = s; p + 8 <= e;) { let n = dv.getUint32(p); if (n === 1) n = Number(dv.getBigUint64(p + 8)); if (n === 0) n = e - p; if (n < 8) break; r.push({ t: tx(p + 4), p, e: p + n }); p += n; } return r; }, sub = (b, t, skip = 8) => kids(b.p + skip, b.e).find((x) => x.t === t);
  const top = kids(0, u.length), moov = top.find((x) => x.t === 'moov'), trak = kids(moov.p + 8, moov.e).find((x) => x.t === 'trak' && sub(sub(sub(x, 'mdia'), 'minf'), 'vmhd')), mdia = sub(trak, 'mdia'), minf = sub(mdia, 'minf'), stbl = sub(minf, 'stbl'), stsd = sub(stbl, 'stsd'), avc = kids(stsd.p + 16, stsd.e)[0];
  const q = vr === '180' ? 0x40000000 : 0, st3d = box('st3d', u32(0), new Uint8Array([vr === '180' ? 2 : 0])), sv3d = box('sv3d', box('svhd', u32(0), enc.encode('ZKMAP Studio\0')), box('proj', box('prhd', u32(0, 0, 0, 0)), box('equi', u32(0, 0, 0, q, q))));
  const xml = '<?xml version="1.0"?><rdf:SphericalVideo xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:GSpherical="http://ns.google.com/videos/1.0/spherical/"><GSpherical:Spherical>true</GSpherical:Spherical><GSpherical:Stitched>true</GSpherical:Stitched><GSpherical:StitchingSoftware>ZKMAP Studio</GSpherical:StitchingSoftware><GSpherical:ProjectionType>equirectangular</GSpherical:ProjectionType></rdf:SphericalVideo>';
  const inner = new Uint8Array(st3d.length + sv3d.length); inner.set(st3d); inner.set(sv3d, st3d.length);
  const uuid = vr === '360' ? box('uuid', new Uint8Array([0xff, 0xcc, 0x82, 0x63, 0xf8, 0x55, 0x4a, 0x93, 0x88, 0x14, 0x58, 0x7a, 0x02, 0x52, 0x1f, 0xdd]), enc.encode(xml)) : new Uint8Array(0);
  const out = new Uint8Array(u.length + inner.length + uuid.length), od = new DataView(out.buffer); out.set(u.subarray(0, avc.e)); out.set(inner, avc.e); out.set(u.subarray(avc.e, trak.e), avc.e + inner.length); out.set(uuid, trak.e + inner.length); out.set(u.subarray(trak.e), trak.e + inner.length + uuid.length);
  for (const b of [avc, stsd, stbl, minf, mdia]) od.setUint32(b.p, b.e - b.p + inner.length); for (const b of [trak, moov]) od.setUint32(b.p, b.e - b.p + inner.length + uuid.length); return out.buffer;
}
