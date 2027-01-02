// Turns a finished 3D film or movement into pictures and an MP4, away from its editing page. Used by the Video Generator, Render & Export and the studios.
import { filmMix, GOALS, master, why as whySound } from './mixer';
import { working } from './sounds';
import { timeline, type Actor, type Clip, type Film, type Line, type Shot } from './film';
import { FilmStage } from './filmstage';
import { keeper, type Keep } from './half';
import { branched, only, route } from './five';
import { deepen } from './four';
import * as M from './motion';
import type { Motion } from './motion';
import { MoveStage } from './movestage';
import type { Tools } from './studio';

export type Clips = Map<string, { key: string; clip: Clip }>;
export type MoveClips = Map<string, { key: string; clip: Clip; env: number[] }>;
export const SIZES: Record<string, [string, number]> = { '720': ['720p', 720], '1080': ['1080p (Full HD)', 1080], '2160': ['4K', 2160] };
export const SHAPES: Record<string, string> = { '16:9': 'YouTube 16:9', '9:16': 'Shorts, Reels 9:16', '1:1': 'ಚೌಕ 1:1' };
const even = (n: number) => Math.round(n / 2) * 2;
export const dims = (shape: string, p: number): [number, number] => (shape === '9:16' ? [p, even(p * 16 / 9)] : shape === '1:1' ? [p, p] : [even(p * 16 / 9), p]);
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const safe = (s: string) => (s || '3D video').replace(/[\\/:*?"<>|]/g, ' ').trim();
export const save = (b: Blob, n: string) => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
const stopped = () => new Error('stop'), breath = () => new Promise((r) => setTimeout(r));
/** what went wrong, in words */
export function why(e: unknown): string {
  const m = (e as Error)?.message || ''; if (m !== 'stop') console.error(e);
  return m === 'pics' ? 'ಕೆಲವು ಚಿತ್ರಗಳು ಸಿಗಲಿಲ್ಲ. ಅವನ್ನು ಮತ್ತೆ ತಯಾರಿಸಿ.' : m === 'stop' ? 'ವಿಡಿಯೋ ರದ್ದಾಯಿತು.' : /^no-/.test(m) ? 'ಈ browser ನಲ್ಲಿ MP4 ಮಾಡಲು ಆಗುವುದಿಲ್ಲ. ಹೊಸ Chrome ಅಥವಾ Edge ಬಳಸಿ.' : m === 'size' ? 'ಈ ಸಾಧನ ಇಷ್ಟು ದೊಡ್ಡ ವಿಡಿಯೋ ಮಾಡಲಾರದು. ಚಿಕ್ಕ ಗಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.' : m === 'lost' ? 'Graphics ಮೆಮೊರಿ ಸಾಲಲಿಲ್ಲ. ಪುಟ refresh ಮಾಡಿ, ಚಿಕ್ಕ ಗಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.' : /^(gone|lost|silent)/.test(m) ? whySound(e) : m.startsWith('caps:') ? `ವಿಡಿಯೋದಿಂದ ತೆಗೆದ ಈ ಚಲನೆ ಸಿಗಲಿಲ್ಲ: ${m.slice(5)}. Animation Studio ದಲ್ಲಿ ಮತ್ತೆ ಸೇರಿಸಿ.` : /webgl/i.test(m) ? 'ಈ browser ನಲ್ಲಿ 3D (WebGL) ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ. Chrome ಅಥವಾ Edge ನ ಹೊಸ ಆವೃತ್ತಿ ಬಳಸಿ.' : 'ವಿಡಿಯೋ ತಯಾರಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.';
}

/* ---------- the sound of a film ---------- */
export const voiceKey = (g: Film, x: Shot) => { const a: Actor | undefined = g.cast.find((c) => c.id === x.who); return [x.text, x.emo, x.own ? 'own' : '', a ? [a.voice, a.pitch, a.el] : [g.narr, g.narrEl], g.rate].join('|'); };
/** voices that are already made and still fit give the true length of a line */
export function lineOf(g: Film, clips: Clips, env?: Tools['envelope']): Line { const m = new Map<string, Clip>(); for (const x of g.scenes.flatMap((y) => y.shots)) { const c = clips.get(x.id); if (c && c.key === voiceKey(g, x)) m.set(x.id, c.clip); } return timeline(g, m, env); }
export async function voices(g: Film, t: Tools, clips: Clips, say: (s: string, p: number) => void, halted: () => boolean) {
  const l = g.scenes.flatMap((x) => x.shots); say('ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…', 0); if (l.some((x) => x.text.trim())) await t.loadVoice(); let i = 0;
  for (const x of l) {
    i++; const key = voiceKey(g, x); if (!x.text.trim() && !x.own) { clips.delete(x.id); continue; } if (clips.get(x.id)?.key === key) continue; say(`ಧ್ವನಿ ${i} / ${l.length}…`, i / l.length); await breath(); if (halted()) throw stopped();
    const a = g.cast.find((c) => c.id === x.who), el = a ? a.el : g.narrEl; let clip: Clip | null = null; const from = async (n: string) => { try { const b = await t.getPic(n); if (b) clip = await t.EL.toClip(b); } catch (e) { console.warn(e); } };
    if (x.own) await from(`f3:${g.id}:${x.id}`); if (!clip && x.src) await from(x.src); if (!clip && el && x.text.trim() && (a || g.narr !== 'none')) await from(t.EL.lineKey(x, el));
    if (!clip && x.text.trim() && (a || g.narr !== 'none')) { const kn = t.isKannada(x.text), v = a ? a.voice : g.narr; clip = await t.speak(x.text, kn ? v : v.replace('kn', 'en'), a ? a.pitch : g.narr.includes('f') ? 52 : 40, g.rate + (/angry|scared/.test(x.emo) ? 14 : x.emo === 'sad' ? -14 : 0)); }
    if (clip?.data.length) clips.set(x.id, { key, clip }); else clips.delete(x.id);
  }
}
/** music, voices, sounds of nature and the deep sounds of the 4D moments, as loud as video sites want it */
export const filmSound = async (f: Film, l: Line, t: Tools) => master(await deepen(await working(await filmMix(t, l as never, { music: f.music, musicVol: f.vol / 100, sfx: f.sfx }), f, l), f, l), GOALS.web[1]);
/** a story where the viewer chooses becomes one video: the first way through it */
export const oneWay = (f: Film): Film => (branched(f) ? only(f, route(f, {})) : f);

/* ---------- the sound of a movement ---------- */
/** makes the voices that are missing; the movement comes back with their true length */
export async function moveVoices(n: Motion, t: Tools, clips: MoveClips): Promise<Motion> {
  if (n.says.some((s) => !s.own && s.text.trim())) await t.loadVoice();
  for (const s of n.says) {
    const key = [s.text, s.own, n.actor.voice, n.actor.pitch, n.rate].join('|'); if (clips.get(s.id)?.key === key && s.secs) continue; let c: Clip | null = null; if (s.own) { const b = await t.getPic(`mv:${n.id}:${s.id}`); if (b) c = await t.EL.toClip(b); }
    if (!c && s.text.trim()) c = await t.speak(s.text, t.isKannada(s.text) ? n.actor.voice : n.actor.voice.replace('kn', 'en'), n.actor.pitch, n.rate); if (!c?.data.length) continue; clips.set(s.id, { key, clip: c, env: t.envelope(c) }); const secs = +(c.data.length / c.sr).toFixed(2); if (Math.abs(secs - s.secs) > 0.01) n = { ...n, says: n.says.map((y) => (y.id === s.id ? { ...y, secs } : y)) };
  } return n;
}
export async function moveSound(n: Motion, clips: MoveClips): Promise<AudioBuffer> { const SR = 48000, x = new OfflineAudioContext(2, Math.max(1, Math.ceil(M.total(n) * SR)), SR); for (const s of n.says) { const c = clips.get(s.id)?.clip; if (!c) continue; const b = x.createBuffer(1, c.data.length, c.sr); b.copyToChannel(c.data as Float32Array<ArrayBuffer>, 0); const q = x.createBufferSource(); q.buffer = b; q.connect(x.destination); q.start(s.t); } return x.startRendering(); }

/* ---------- making the file ---------- */
export interface Job { tools: Tools; shape: string; p: number; fps: number; say: (s: string, part: number) => void; see?: (c: HTMLCanvasElement) => void; halted: () => boolean }
export interface Made { blob: Blob; W: number; H: number; secs: number }
/** only one video is made at a time */
export const now = { making: false };
const hold = (e: BeforeUnloadEvent) => e.preventDefault();
export async function run(j: Job, body: (W: number, H: number) => Promise<{ total: number; audio: AudioBuffer; frame: (t: number) => Promise<HTMLCanvasElement>; max: number; keep?: Keep; bits?: number }>, end: () => void): Promise<Made> {
  now.making = true; addEventListener('beforeunload', hold);
  try {
    const [W, H] = dims(j.shape, j.p), s = await body(W, H); if (W > s.max || H > s.max) throw new Error('size'); if (j.halted()) throw stopped(); const t0 = performance.now(); let seen = 0; j.say('ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ… 0%', 0.001);
    const blob = await j.tools.exportMp4({ W, H, fps: j.fps, total: s.total, keep: s.keep, bits: s.bits, frame: async (t) => { const c = await s.frame(t), n = performance.now(); if (n - seen > 400) { seen = n; j.see?.(c); } return c; } }, s.audio, (p, from = 0) => { const left = p - from > 0.02 ? (performance.now() - t0) / (p - from) * (1 - p) / 1000 : 0; j.say(`ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ… ${Math.floor(p * 100)}%${left ? `, ಸುಮಾರು ${left > 90 ? `${Math.round(left / 60)} ನಿಮಿಷ` : `${Math.ceil(left)} ಸೆಕೆಂಡ್`} ಬಾಕಿ` : ''}`, Math.max(0.001, p)); }, j.halted);
    if (!blob) throw stopped(); return { blob, W, H, secs: s.total };
  } finally { now.making = false; removeEventListener('beforeunload', hold); end(); }
}
export function filmMp4(f0: Film, j: Job, clips: Clips = new Map()): Promise<Made> {
  const f: Film = { ...oneWay(f0), aspect: j.shape as Film['aspect'] }; let x: FilmStage | null = null;
  return run(j, async () => {
    x = new FilmStage(document.createElement('div')); x.detail = 1; x.editable = false; const s = x; await voices(f, j.tools, clips, j.say, j.halted); const l = lineOf(f, clips, j.tools.envelope); j.say('ಸಂಗೀತ ಸೇರಿಸಲಾಗುತ್ತಿದೆ…', 0.001); const audio = await filmSound(f, l, j.tools);
    await document.fonts.load('800 40px "Baloo Tamma 2"', 'ಅ').catch(() => {}); await document.fonts.ready; await s.load(f, l, 0, (m) => j.say(m, 0.001)); const [W, H] = dims(j.shape, j.p); return { total: l.total, audio, keep: await keeper(j.tools, f, l, W, H, j.fps), frame: (t) => s.frame(t, W, H), max: s.r.capabilities.maxTextureSize };
  }, () => x?.dispose());
}
export function moveMp4(m: Motion, back: string, j: Job): Promise<Made> {
  let x: MoveStage | null = null; const clips: MoveClips = new Map();
  return run(j, async (W, H) => {
    x = new MoveStage(document.createElement('div')); const s = x; j.say('ಪಾತ್ರ ತೆರೆಯುತ್ತಿದೆ…', 0.001); s.setBack(back); s.cam.aspect = W / H; const [, lost] = await Promise.all([s.show(m.actor), M.loadCaps(m)]); if (lost.length) throw new Error('caps:' + lost.join(', ')); const n = await moveVoices(m, j.tools, clips), audio = await moveSound(n, clips);
    s.set(n, 0, clips); s.view('full'); return { total: M.total(n), audio, frame: async (t) => s.frame(n, t, W, H, clips), max: s.r.capabilities.maxTextureSize };
  }, () => x?.dispose());
}
/** a small picture of a scene, in the middle of its first spoken line */
export async function scenePic(x: FilmStage, f: Film, si: number): Promise<string> {
  const l = timeline(f), its = l.items.filter((i) => i.si === si), it = its.find((i) => i.shot.who) || its[0], [W, H] = dims(f.aspect, f.aspect === '16:9' ? 540 : 600); await x.load(f, l, si); return (await x.frame(it.t + Math.min(it.d - 0.05, it.lead + Math.max(0.35, it.say * 0.4)), W, H, true)).toDataURL('image/jpeg', 0.88);
}
/** title, story and chapters for YouTube, from what is really in the film */
export function about(f: Film, l: Line): string {
  const first = f.scenes.flatMap((s) => s.shots).filter((s) => s.text.trim()).slice(0, 2).map((s) => s.text.trim()).join(' '), kn = /[\u0c80-\u0cff]/.test(f.title + first), names = f.cast.map((c) => c.name).filter(Boolean), marks = l.spans, ok = marks.length > 2 && marks.every((s) => s.b - s.a >= 10);
  return [`${f.title}${kn ? ' | ಕನ್ನಡ 3D ಕಥೆ' : ' | 3D Animated Story'}`, first, ok ? marks.map((s, i) => `${clock(s.a)} ${kn ? 'ದೃಶ್ಯ' : 'Scene'} ${i + 1}`).join('\n') : '', `Tags: ${[...names, ...(kn ? ['ಕನ್ನಡ ಕಥೆ', 'Kannada Story', '3D Animation'] : ['Animated Story', '3D Animation'])].join(', ')}`].filter(Boolean).join('\n\n');
}
