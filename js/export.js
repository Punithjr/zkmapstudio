// MP4 ತಯಾರಿಕೆ: WebCodecs + mp4-muxer. ಎಲ್ಲವೂ ನಿಮ್ಮ computer ನಲ್ಲೇ.
import { Muxer, ArrayBufferTarget } from '../lib/mp4-muxer.js';
import { drawFrame } from './draw.js';
const LEVEL = (w, h) => (w * h > 2100000 ? ['avc1.640033', 'avc1.640034', 'avc1.4d0033'] : ['avc1.640028', 'avc1.4d0028', 'avc1.42001f']);
export function filmSource(film, KINDS, scale = 1) {
  const cv = document.createElement('canvas'); cv.width = film.W * scale; cv.height = film.H * scale; const c = cv.getContext('2d', { alpha: false });
  return { W: cv.width, H: cv.height, fps: 24, total: film.total, frame: (t) => { drawFrame(c, film, KINDS, t, { scale }); return cv; } };
}
// src: {W, H, fps, total, frame(t) -> canvas or promise}
export async function exportMp4(src, audio, onProgress, cancelled) {
  if (!('VideoEncoder' in window) || !('AudioEncoder' in window)) throw new Error('no-webcodecs');
  const { W, H } = src, FPS = src.fps, vb = { width: W, height: H, bitrate: Math.min(45e6, Math.max(4e6, W * H * FPS * 0.13)), framerate: FPS };
  let v = null; for (const [codec, m] of [...LEVEL(W, H).map((k) => [k, 'avc']), ['vp09.00.51.08', 'vp9']]) { const s = await VideoEncoder.isConfigSupported({ ...vb, codec }).catch(() => null); if (s && s.supported) { v = { codec, m }; break; } }
  if (!v) throw new Error('no-codec');
  if (!audio) audio = new AudioBuffer({ length: Math.ceil(src.total * 48000), sampleRate: 48000, numberOfChannels: 2 });
  let a = null; for (const [codec, m] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) { const s = await AudioEncoder.isConfigSupported({ codec, sampleRate: audio.sampleRate, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) { a = { codec, m, sr: audio.sampleRate }; break; } }
  if (!a) { const s = await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 }).catch(() => null); if (s && s.supported) a = { codec: 'opus', m: 'opus', sr: 48000 }; }
  if (!v || !a) throw new Error('no-codec');
  if (a.sr !== audio.sampleRate) { const o = new OfflineAudioContext(2, Math.ceil(audio.duration * a.sr), a.sr), s = o.createBufferSource(); s.buffer = audio; s.connect(o.destination); s.start(); audio = await o.startRendering(); }
  const mux = new Muxer({ target: new ArrayBufferTarget(), video: { codec: v.m, width: W, height: H, frameRate: FPS }, audio: { codec: a.m, numberOfChannels: 2, sampleRate: a.sr }, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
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
    await ve.flush(); await ae.flush(); if (err) throw err; mux.finalize(); return new Blob([mux.target.buffer], { type: 'video/mp4' });
  } finally { for (const e of [ve, ae]) if (e.state !== 'closed') e.close(); }
}
