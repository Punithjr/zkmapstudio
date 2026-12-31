// Every engine of the studio in one list. A test really runs the engine on a small piece of work and looks at what came out; nothing is called working before that.
import type { Tools } from './studio';
import * as G from './gemini';
import * as I from './imagine';
import * as P from './painter';
import * as FF from './ffmpeg';

export interface Out { text: string; pic?: Blob; audio?: Blob; video?: Blob }
export interface Run { tools: Tools; say: (s: string) => void; signal: AbortSignal }
/** ready: may be tested. need: the person has to do something first. no: this browser or computer cannot */
export interface State { s: 'ready' | 'need' | 'no'; text: string }
export interface Unit { id: string; t: string; about: string; /** the page that uses it */ page: string; at: string; net?: boolean; /** takes minutes, so it is not part of "test all" */ slow?: string; state?: () => State | Promise<State>; run?: (c: Run) => Promise<Out> }

const bad = (t: string) => new Error(t), url = (p: string) => new URL(p, document.baseURI).href;
const STORY = 'ರೈತ ಮತ್ತು ಸಿಂಹ\n\nಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ರಾಮಪ್ಪ ಎಂಬ ರೈತ ಇದ್ದನು. ರಾಮಪ್ಪ ನಗುತ್ತಾ ಹೇಳಿದನು, "ಇಂದು ಒಳ್ಳೆಯ ದಿನ."\n\nಕಾಡಿನಲ್ಲಿ ಒಂದು ಸಿಂಹ ಇತ್ತು. ಸಿಂಹ ಹೇಳಿತು, "ನಾನು ಕಾಡಿನ ರಾಜ."';
const READY: State = { s: 'ready', text: '' };
const gl = (): State => { const c = document.createElement('canvas').getContext('webgl2'); if (!c) return { s: 'no', text: 'ಈ browser ನಲ್ಲಿ 3D (WebGL) ಇಲ್ಲ.' }; c.getExtension('WEBGL_lose_context')?.loseContext(); return READY; };
const codec = (): State => ('VideoEncoder' in window && 'AudioEncoder' in window ? READY : { s: 'no', text: 'ಈ browser ನಲ್ಲಿ MP4 ತಯಾರಿ ಇಲ್ಲ. Chrome ಅಥವಾ Edge ಬಳಸಿ.' });
const both = () => { const a = gl(); return a.s === 'ready' ? codec() : a; };
const secs = (n: number) => `${n.toFixed(1)} ಸೆಕೆಂಡ್`, kb = (b: Blob) => (b.size > 1e6 ? `${(b.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b.size / 1e3))} KB`);

/* ---------- looking at what came out ---------- */
async function heard(b: AudioBuffer, what = ''): Promise<Out> {
  let m = 0; for (const v of b.getChannelData(0)) m = Math.max(m, Math.abs(v)); if (m < 0.01) throw bad('ಶಬ್ದ ಖಾಲಿ ಬಂತು.');
  return { text: `${what}${secs(b.duration)} ಶಬ್ದ ತಯಾರಾಯಿತು. ಕೇಳಿ ನೋಡಿ.`, audio: (await import('./mixer')).wav(b) };
}
async function drawn(src: Blob | HTMLCanvasElement, text: string): Promise<Out> {
  const pic = src instanceof Blob ? src : await new Promise<Blob>((ok, no) => src.toBlob((b) => (b ? ok(b) : no(bad('ಚಿತ್ರ ಆಗಲಿಲ್ಲ.'))), 'image/jpeg', 0.88)), i = await createImageBitmap(pic), c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d')!; x.drawImage(i, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data; let lo = 255, hi = 0; for (let k = 0; k < d.length; k += 4) { const v = (d[k] + d[k + 1] + d[k + 2]) / 3; lo = Math.min(lo, v); hi = Math.max(hi, v); } if (hi - lo < 12) throw bad('ಚಿತ್ರ ಖಾಲಿ ಬಂತು.');
  const size = `${i.width} × ${i.height}`; i.close(); return { text: `${text} (${size})`, pic };
}
/** opened again in the video player of the browser: that is the proof that the file is good */
function played(b: Blob): Promise<{ w: number; h: number; d: number }> {
  return new Promise((ok, no) => { const v = document.createElement('video'), u = URL.createObjectURL(b), end = (f: () => void) => { clearTimeout(t); f(); v.removeAttribute('src'); v.load(); URL.revokeObjectURL(u); }, t = setTimeout(() => end(() => no(bad('ತಯಾರಾದ ವಿಡಿಯೋ ತೆರೆಯಲಿಲ್ಲ.'))), 20000); v.muted = true; v.preload = 'auto'; v.onloadeddata = () => end(() => ok({ w: v.videoWidth, h: v.videoHeight, d: v.duration })); v.onerror = () => end(() => no(bad('ತಯಾರಾದ ವಿಡಿಯೋ ತೆರೆಯಲಿಲ್ಲ.'))); v.src = u; });
}
/** one second of a moving ball with a sound, made by the MP4 engine */
async function clip(t: Tools, signal: AbortSignal, still?: HTMLCanvasElement): Promise<Blob> {
  const W = still?.width || 640, H = still?.height || 360, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d')!, a = new AudioBuffer({ length: 48000, sampleRate: 48000, numberOfChannels: 2 }); if (!still) for (const k of [0, 1]) a.getChannelData(k).forEach((_, i, l) => { l[i] = Math.sin(i / 48000 * 2 * Math.PI * 440) * 0.3 * (1 - i / 48000); });
  const b = await t.exportMp4({ W, H, fps: 24, total: 1, frame: async (s) => { if (still) x.drawImage(still, 0, 0); else { x.fillStyle = '#14204d'; x.fillRect(0, 0, W, H); x.fillStyle = '#ffb648'; x.beginPath(); x.arc(60 + s * (W - 120), H / 2 - Math.sin(s * Math.PI) * 90, 34, 0, 7); x.fill(); } return c; } }, a, () => {}, () => signal.aborted); if (!b) throw bad('stop'); return b;
}
/** a person of the Character Studio, standing in the photo studio */
async function person<T>(real: boolean, use: (s: import('./stage').Stage) => Promise<T>): Promise<T> {
  const [{ Stage }, { blank, INDIAN }] = await Promise.all([import('./stage'), import('./people')]), s = new Stage(document.createElement('div'));
  try { s.setBack('light'); if (!await s.show(blank({ name: 'ಪರೀಕ್ಷೆ', toon: !real || undefined, anime: undefined, beard: 'none', face: { ...INDIAN } }))) throw bad('ಪಾತ್ರ ತಯಾರಾಗಲಿಲ್ಲ.'); return await use(s); } finally { s.dispose(); s.r.forceContextLoss(); }
}
async function filmPic({ tools, say }: Run, style: 'real' | 'toon') {
  const [{ FilmStage }, { fromStory, styled }, { scenePic, now }] = await Promise.all([import('./filmstage'), import('./film'), import('./make3d')]); if (now.making) throw bad('ಈಗ ಒಂದು ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಪರೀಕ್ಷಿಸಿ.');
  say('ಸ್ಥಳ ಮತ್ತು ಪಾತ್ರ ತಯಾರಾಗುತ್ತಿದೆ…'); const f = styled(fromStory(tools.read(STORY)), style), s = new FilmStage(document.createElement('div')); s.editable = false;
  try { return await drawn(await (await fetch(await scenePic(s, f, 0))).blob(), `ಕಥೆಯ ಮೊದಲ ದೃಶ್ಯ 3D ಯಲ್ಲಿ ತಯಾರಾಯಿತು`); } finally { s.dispose(); }
}
async function site(u: string, name: string, signal: AbortSignal, headers: Record<string, string> = {}): Promise<any> {
  let r: Response; try { r = await fetch(u, { signal, headers }); } catch (e) { if ((e as Error).name === 'AbortError') throw e; throw bad(`${name} ಸಿಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); }
  if (r.status === 401 || r.status === 403) throw bad(`${name}: key ಸರಿಯಿಲ್ಲ.`); if (!r.ok) throw bad(`${name} ತಪ್ಪು ಉತ್ತರ ಕೊಟ್ಟಿತು (${r.status}).`); return r.json().catch(() => { throw bad(`${name} ಅರ್ಥವಾಗದ ಉತ್ತರ ಕೊಟ್ಟಿತು.`); });
}

/* ---------- the list ---------- */
export const GROUPS: [string, Unit[]][] = [
  ['ಕಥೆ', [
    { id: 'reader', t: 'ಕಥೆ ಓದುವ engine', about: 'ಕನ್ನಡ ಅಥವಾ English ಕಥೆಯಿಂದ ಪಾತ್ರ, ದೃಶ್ಯ, ಮಾತು, ಭಾವನೆ ಗುರುತಿಸುತ್ತದೆ.', page: 'story', at: 'AI Story Studio', run: async ({ tools }) => { const p = tools.read(STORY), who = p.chars.map((c: { name: string }) => c.name), said = p.scenes.flatMap((s: { beats: { text: string }[] }) => s.beats).length; if (who.length < 2 || p.scenes.length < 2) throw bad('ಪರೀಕ್ಷೆಯ ಕಥೆಯ ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯ ಸರಿಯಾಗಿ ಸಿಗಲಿಲ್ಲ.'); return { text: `ಪರೀಕ್ಷೆಯ ಕಥೆಯಲ್ಲಿ ${p.scenes.length} ದೃಶ್ಯ, ${said} ಸಾಲು, ಪಾತ್ರಗಳು: ${who.join(', ')}.` }; } },
    { id: 'writer', t: 'ಕಥೆ ಬರೆಯುವ engine', about: 'Studio ದಲ್ಲೇ ಇರುವ ಕಥೆಗಳು, ಮತ್ತು ನೀವು ಕೊಟ್ಟ ವಿವರದಿಂದ ಕಥೆ. Internet ಬೇಡ.', page: 'story', at: 'AI Story Studio', run: async ({ tools }) => { const [{ ownStory, blank }, { quote }] = await Promise.all([import('./autostory'), import('./helper')]), s = ownStory({ ...blank(), who: [{ name: 'ಸೋಮಣ್ಣ', role: 'farmer' }, { name: 'ಗೌರಿ', role: 'girl' }], what: 'ಇಬ್ಬರೂ ಹೊಲಕ್ಕೆ ಹೋದರು', end: 'ಎಲ್ಲರೂ ಸಂತೋಷಪಟ್ಟರು' }, quote), n = tools.read(s).chars.length; if (n < 2) throw bad('ಬರೆದ ಕಥೆಯಲ್ಲಿ ಪಾತ್ರಗಳು ಸಿಗಲಿಲ್ಲ.'); return { text: `ಬರೆದ ಕಥೆ: ${s.split('\n').filter(Boolean).slice(1).join(' ')}` }; } },
    { id: 'gemini', t: 'Google Gemini', about: 'ನಿಮ್ಮ ಸ್ವಂತ key ಯಿಂದ ಹೊಸ ಕಥೆ ಬರೆಯುತ್ತದೆ. ಉಚಿತ ಮಿತಿ ಇದೆ.', page: 'story', at: 'AI Story Studio', net: true, state: () => (G.key() ? READY : { s: 'need', text: 'Key ಬೇಕು' }), run: async () => { const l = await G.connect(G.key()); return { text: `Key ಸರಿಯಿದೆ. ${l.length} model ಸಿಕ್ಕಿವೆ, ಬಳಸುವುದು ${G.model()}. ಪರೀಕ್ಷೆಯಲ್ಲಿ ಕಥೆ ಬರೆಸಿಲ್ಲ.` }; } }
  ]],
  ['ಚಿತ್ರ', [
    { id: 'painter', t: 'ಚಿತ್ರ ತಯಾರಿಸುವ AI (ಈ computer ನಲ್ಲೇ)', about: `SD-Turbo. ಸೇವೆ, key ಬೇಡ. ಒಮ್ಮೆ ${P.GB} GB ಇಳಿಸಬೇಕು.`, page: 'images', at: 'AI Image Studio', slow: 'ಇದಕ್ಕೆ ಒಂದೆರಡು ನಿಮಿಷ ಬೇಕು', state: async () => (P.small() ? { s: 'no', text: 'Phone ನಲ್ಲಿ memory ಸಾಲದು' } : await P.kept() ? { s: 'ready', text: await P.card() ? 'AI ಕಡತ ಇದೆ, graphics card ಬಳಸುತ್ತದೆ' : 'AI ಕಡತ ಇದೆ, processor ಬಳಸುತ್ತದೆ' } : { s: 'need', text: 'AI ಕಡತ ಇಳಿಸಬೇಕು' }), run: async ({ say, signal }) => { const m = await I.make({ words: 'a red kite flying above green hills', look: 'anim', shape: '1:1', seed: Math.floor(Math.random() * 1e6), service: 'self', model: '' }, say, signal); return drawn(m.blob, `"Red kite" ಚಿತ್ರ ತಯಾರಾಯಿತು, ${m.model}`); } },
    { id: 'horde', t: 'AI Horde', about: 'ಸ್ವಯಂಸೇವಕರ computer ಗಳಲ್ಲಿ ಉಚಿತ ಚಿತ್ರ. ಸರತಿ ಇರುತ್ತದೆ.', page: 'images', at: 'AI Image Studio', net: true, run: async ({ signal }) => { const j = await site('https://aihorde.net/api/v2/status/performance', 'AI Horde', signal), n = +j.worker_count, q = +j.queued_requests; if (!Number.isFinite(n) || !Number.isFinite(q)) throw bad('AI Horde ಅರ್ಥವಾಗದ ಉತ್ತರ ಕೊಟ್ಟಿತು.'); if (!n) throw bad('ಈಗ ಚಿತ್ರ ಮಾಡುವ computer ಯಾವುದೂ ಇಲ್ಲ. ನಂತರ ಪ್ರಯತ್ನಿಸಿ.'); return { text: `ಸೇವೆ ಸಿಗುತ್ತಿದೆ. ಈಗ ${n} computer ಕೆಲಸದಲ್ಲಿವೆ, ಸರತಿಯಲ್ಲಿ ${q} ಚಿತ್ರಗಳಿವೆ. ಪರೀಕ್ಷೆಯಲ್ಲಿ ಚಿತ್ರ ಮಾಡಿಸಿಲ್ಲ.` }; } },
    { id: 'pollen', t: 'Pollinations', about: 'ನಿಮ್ಮ ಸ್ವಂತ key ಯಿಂದ ಚಿತ್ರ.', page: 'images', at: 'AI Image Studio', net: true, state: () => (I.ready('pollen') ? READY : { s: 'need', text: 'Key ಬೇಕು' }), run: async () => { const l = await I.pollenModels(); if (!l.length) throw bad('Pollinations ನಲ್ಲಿ model ಸಿಗಲಿಲ್ಲ.'); return { text: `ಸೇವೆ ಸಿಗುತ್ತಿದೆ, ${l.length} model ಇವೆ. Key ಸರಿಯಿದೆಯೇ ಎಂದು ಮೊದಲ ಚಿತ್ರ ಮಾಡುವಾಗ ಮಾತ್ರ ಗೊತ್ತಾಗುತ್ತದೆ.` }; } },
    { id: 'own', t: 'ನಿಮ್ಮ ಸ್ವಂತ ಚಿತ್ರ server', about: 'OpenAI ರೀತಿಯ ವಿಳಾಸ ಇರುವ ಯಾವುದೇ server.', page: 'images', at: 'AI Image Studio', net: true, state: () => (I.ready('own') ? READY : { s: 'need', text: 'Server ವಿಳಾಸ ಬೇಕು' }), run: async ({ signal }) => { const k = I.setting('ownkey'), j = await site(`${I.base(I.setting('url'))}/models`, 'ನಿಮ್ಮ server', signal, k ? { Authorization: `Bearer ${k}` } : {}), l = Array.isArray(j) ? j : j.data; return { text: `Server ಉತ್ತರ ಕೊಟ್ಟಿತು${Array.isArray(l) ? `, ${l.length} model ಇವೆ` : ''}. ಪರೀಕ್ಷೆಯಲ್ಲಿ ಚಿತ್ರ ಮಾಡಿಸಿಲ್ಲ.` }; } }
  ]],
  ['ಧ್ವನಿ ಮತ್ತು ಸಂಗೀತ', [
    { id: 'voice', t: 'eSpeak NG ಧ್ವನಿ', about: 'ಕನ್ನಡ ಮತ್ತು English ಮಾತು. Key, internet ಸೇವೆ ಬೇಡ.', page: 'audio', at: 'Audio Studio', run: async ({ tools }) => { await tools.loadVoice(); const c = await tools.speak('ನಮಸ್ಕಾರ, ಇದು ಧ್ವನಿ ಪರೀಕ್ಷೆ.', 'kn+f2', 50, 135); if (!c.data.length) throw bad('ಶಬ್ದ ಖಾಲಿ ಬಂತು.'); const b = new AudioBuffer({ length: c.data.length, sampleRate: c.sr, numberOfChannels: 1 }); b.copyToChannel(c.data as Float32Array<ArrayBuffer>, 0); return heard(b, 'ಮಾತು: '); } },
    { id: 'eleven', t: 'ElevenLabs', about: 'ಸಹಜ ಧ್ವನಿ, ನಿಮ್ಮ ಸ್ವಂತ key ಯಿಂದ.', page: 'generate', at: 'Video Generator', net: true, state: () => { try { return localStorage.getItem('zkmap-eleven-key') ? READY : { s: 'need', text: 'Key ಬೇಕು' }; } catch { return { s: 'need', text: 'Key ಬೇಕು' }; } }, run: async ({ tools }) => { const v = await import(/* @vite-ignore */ url('js/voice.js')), l = await v.connect(tools.EL.getKey()); return { text: `Key ಸರಿಯಿದೆ, ${l.length} ಧ್ವನಿ ಸಿಕ್ಕಿವೆ. Credit ಉಳಿಸಲು ಮಾತು ಮಾಡಿಸಿಲ್ಲ.` }; } },
    { id: 'voicefx', t: 'ಧ್ವನಿ ಬದಲಾವಣೆ', about: 'ಮಾತನ್ನು ಮಗು, ರಾಕ್ಷಸ, ದೈವವಾಣಿ, ರೋಬೋಟ್ ಧ್ವನಿಯಾಗಿ ಬದಲಿಸುತ್ತದೆ.', page: 'audio', at: 'Audio Studio', run: async ({ tools }) => { const m = await import('./mixer'); await tools.loadVoice(); const c = await tools.speak('ನಾನು ರೋಬೋಟ್.', 'kn+m3', 50, 135), b = new AudioBuffer({ length: Math.max(1, c.data.length), sampleRate: c.sr, numberOfChannels: 1 }); b.copyToChannel(c.data as Float32Array<ArrayBuffer>, 0); const a = await m.decode(m.wav(b)); return heard(m.buffer(await m.make({ kind: 'voice', l: a.getChannelData(0).slice(), r: new Float32Array(), fx: 'robot', tidy: false })), 'ರೋಬೋಟ್ ಧ್ವನಿ: '); } },
    { id: 'music', t: 'ಸಂಗೀತ engine', about: 'ಭಾವನೆಗೆ ತಕ್ಕ ಹೊಸ ಸಂಗೀತ ರಚಿಸುತ್ತದೆ. Copyright ಸಮಸ್ಯೆ ಇಲ್ಲ.', page: 'audio', at: 'Audio Studio', run: async () => { const [m, { tune }] = await Promise.all([import('./mixer'), import('./compose')]); return heard(m.buffer(await m.make({ kind: 'tune', tune: tune({ style: 'happy', secs: 8, seed: Math.floor(Math.random() * 1e6) }) })), 'ಸಂಗೀತ: '); } },
    { id: 'effects', t: 'ಶಬ್ದ engine', about: 'ಬಾಗಿಲು, ಮಳೆ, ಪ್ರಾಣಿ, ಯುದ್ಧ ಮುಂತಾದ ಶಬ್ದಗಳು.', page: 'audio', at: 'Audio Studio', run: async () => { const m = await import('./mixer'); return heard(m.buffer(await m.make({ kind: 'fx', id: 'knock', v: 1 })), 'ಬಾಗಿಲು ಬಡಿತ: '); } },
    { id: 'mixer', t: 'Audio mixer', about: 'ಮಾತು, ಸಂಗೀತ, ಶಬ್ದ ಸೇರಿಸಿ ಒಂದೇ ಮಟ್ಟಕ್ಕೆ ತರುತ್ತದೆ.', page: 'audio', at: 'Audio Studio', run: async ({ tools, say, signal }) => { const m = await import('./mixer'); return heard(await m.render(m.mix({ pieces: [m.piece('voice', { text: 'ಒಂದು ಊರಿನಲ್ಲಿ ಒಬ್ಬ ರಾಜ ಇದ್ದನು.', t: 1, d: 4 }), m.piece('music', { d: 6, tune: { style: 'calm', secs: 6, seed: 7 } as never }), m.piece('fx', { what: 'door', t: 0 })] }), tools, { say: (s) => say(s), halted: () => signal.aborted }), 'ಮಾತು + ಸಂಗೀತ + ಶಬ್ದ: '); } }
  ]],
  ['3D ಮತ್ತು animation', [
    { id: 'human', t: '3D ಪಾತ್ರ engine', about: 'ಮುಖ, ದೇಹ, ಬಟ್ಟೆ, ಕೂದಲು, ಚಲನೆ ಇರುವ 3D ಮನುಷ್ಯರು. three.js ಮತ್ತು MakeHuman.', page: 'characters', at: 'Character Studio', state: gl, run: ({ say }) => { say('ಪಾತ್ರ ತಯಾರಾಗುತ್ತಿದೆ…'); return person(true, async (s) => drawn(await s.photo(540, 720, 'half', 'image/jpeg'), '3D ಪಾತ್ರ ತಯಾರಾಯಿತು')); } },
    { id: 'film', t: '3D film engine', about: 'ಕಥೆಗೆ ತಕ್ಕ ಸ್ಥಳ, ಪಾತ್ರ, camera, ಬೆಳಕು ಸೇರಿಸುತ್ತದೆ.', page: 'film3d', at: '3D Film Studio', state: gl, run: (c) => filmPic(c, 'real') },
    { id: 'cartoon', t: '3D cartoon engine', about: 'ದೊಡ್ಡ ಕಣ್ಣಿನ ಮುದ್ದು cartoon ಪಾತ್ರಗಳ ದೃಶ್ಯ.', page: 'cartoon', at: 'AI Cartoon', state: gl, run: (c) => filmPic(c, 'toon') },
    { id: 'anima', t: 'Anima engine', about: 'ತಾವಾಗಿ ನಡೆದು, ಆಡುವ ಪಾತ್ರಗಳು.', page: 'animation', at: 'Animation Studio', run: async ({ tools }) => { const A = await import('./anima'), p = A.play(A.READY.meadow[1]()), looks = new Map(await Promise.all([...new Set(p.pets.map((q) => q.art))].map(async (id) => [id, await A.look(id, {}, tools.getPic)] as const))), w = new A.World(p, looks), was = w.all.map((b) => b.x); for (let i = 0; i < 180; i++) w.step(); if (!w.all.some((b, i) => Math.abs(b.x - was[i]) > 5)) throw bad('ಪಾತ್ರಗಳು ಚಲಿಸಲಿಲ್ಲ.'); const c = document.createElement('canvas'); [c.width, c.height] = A.SIZE[p.aspect]; const x = c.getContext('2d')!; A.ground(x, p, tools.backdrop, 1); A.draw(x, w, looks); return drawn(c, `${w.all.length} ಪಾತ್ರಗಳು 3 ಸೆಕೆಂಡ್ ತಾವಾಗಿ ಚಲಿಸಿದವು`); } },
    { id: 'flat', t: '2D cartoon engine', about: '2D ಪಾತ್ರ, ಹಿನ್ನೆಲೆ ಮತ್ತು ಮುಖಭಾವ ಬಿಡಿಸುತ್ತದೆ.', page: 'generate', at: 'Video Generator', run: async ({ tools }) => { const D = await import(/* @vite-ignore */ url('js/draw.js')), c = document.createElement('canvas'); c.width = 960; c.height = 540; const x = c.getContext('2d')!, b = tools.backdrop({ bg: 'village', time: 'day' }, 960, 540, 1), who = tools.read(STORY).chars; for (const l of [b.s, b.f, b.n]) x.drawImage(l, -(b.BW - 960) / 2, 0, b.BW, 540); who.slice(0, 2).forEach((h: unknown, i: number) => { x.save(); x.translate(330 + i * 300, 500); D.drawChar(x, h, { t: 1.2, talk: 0, dir: i ? -1 : 1, emo: 'happy', act: 'stand' }); x.restore(); }); return drawn(c, '2D ದೃಶ್ಯ ತಯಾರಾಯಿತು'); } }
  ]],
  ['ಚಲನೆ ಮತ್ತು ಮುಖ ಗುರುತಿಸುವುದು', [
    { id: 'pose', t: 'ವಿಡಿಯೋದಿಂದ ಚಲನೆ (MediaPipe)', about: 'ವಿಡಿಯೋದಲ್ಲಿರುವ ಮನುಷ್ಯರ ಚಲನೆಯನ್ನು 3D ಪಾತ್ರಕ್ಕೆ ತರುತ್ತದೆ. ವಿಡಿಯೋ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ.', page: 'animation', at: 'Animation Studio', state: both, run: ({ tools, say, signal }) => { say('ಪರೀಕ್ಷೆಯ ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ…'); return person(true, async (s) => { const b = await createImageBitmap(await s.photo(480, 640, 'full', 'image/jpeg')), c = document.createElement('canvas'); c.width = 480; c.height = 640; c.getContext('2d')!.drawImage(b, 0, 0); b.close(); const v = await clip(tools, signal, c), { fromVideo } = await import('./capture'), got = await fromVideo(v, s.man!, (p) => say(`ಚಲನೆ ಹುಡುಕುತ್ತಿದೆ… ${Math.round(p * 100)}%`), () => signal.aborted); if (!got) throw bad('stop'); return { text: `ಪರೀಕ್ಷೆಯ ವಿಡಿಯೋದಲ್ಲಿ ಮನುಷ್ಯ ಸಿಕ್ಕಿದರು, ${got.n} ಚಿತ್ರಗಳಿಂದ ಚಲನೆ ತೆಗೆಯಿತು.` }; }); } },
    { id: 'face', t: 'ಮುಖ ಹುಡುಕುವ engine (face-api)', about: 'ಚಿತ್ರದಲ್ಲಿ ಮುಖ ಮತ್ತು ಬಾಯಿ ಹುಡುಕಿ, ಮಾತಿಗೆ ತಕ್ಕಂತೆ ಬಾಯಿ ಚಲಿಸುತ್ತದೆ.', page: 'generate', at: 'Video Generator', state: gl, run: ({ say }) => { say('ಪರೀಕ್ಷೆಯ ಮುಖ ತಯಾರಾಗುತ್ತಿದೆ…'); return person(true, async (s) => { const pic = await s.photo(640, 640, 'face', 'image/jpeg'), b = await createImageBitmap(pic); say('ಮುಖ ಹುಡುಕುತ್ತಿದೆ…'); const F = await import(/* @vite-ignore */ url('js/face.js')), l = await F.findFaces(b), c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d')!; x.drawImage(b, 0, 0); b.close(); if (l.length !== 1) throw bad(l.length ? 'ಒಂದು ಮುಖದ ಬದಲು ಹೆಚ್ಚು ಮುಖ ಸಿಕ್ಕಿವೆ.' : 'ಪರೀಕ್ಷೆಯ ಚಿತ್ರದಲ್ಲಿ ಮುಖ ಸಿಗಲಿಲ್ಲ.'); const f = l[0], W = c.width; x.strokeStyle = '#22c55e'; x.lineWidth = 4; x.strokeRect(f.box[0] * W, f.box[1] * W, f.box[2] * W, f.box[3] * W); x.beginPath(); x.ellipse(f.x * W, f.y * W, f.w * W * 0.6, f.w * W * 0.3, f.a, 0, 7); x.stroke(); return drawn(c, 'ಮುಖ ಮತ್ತು ಬಾಯಿ ಸಿಕ್ಕಿತು'); }); } },
    { id: 'ears', t: 'ಮಾತು ಕೇಳುವ engine', about: 'ನಿಮ್ಮ ಮಾತನ್ನು ಅಕ್ಷರವಾಗಿ ಬರೆಯುತ್ತದೆ. ಇದು browser ನ ಸೇವೆ, ಮಾತು browser ತಯಾರಕರಿಗೆ ಹೋಗಬಹುದು.', page: 'film3d', at: '3D Film Studio', net: true, state: async () => ((await import('./helper')).canHear() ? { s: 'ready', text: 'Browser ನಲ್ಲಿ ಇದೆ. Mic ಬೇಕಾದ್ದರಿಂದ 3D Film Studio ದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ' } : { s: 'no', text: 'ಈ browser ನಲ್ಲಿ ಇಲ್ಲ. Chrome ಬಳಸಿ' }) }
  ]],
  ['ವಿಡಿಯೋ', [
    { id: 'mp4', t: 'MP4 engine', about: 'ಚಿತ್ರ ಮತ್ತು ಶಬ್ದವನ್ನು MP4 ಮಾಡುತ್ತದೆ. 720p, 1080p, 4K.', page: 'export', at: 'Render & Export', state: codec, run: async ({ tools, signal }) => { const b = await clip(tools, signal), v = await played(b); if (v.w !== 640 || v.d < 0.8) throw bad('ತಯಾರಾದ ವಿಡಿಯೋದ ಗಾತ್ರ ಸರಿಯಿಲ್ಲ.'); return { text: `${secs(v.d)}, ${v.w} × ${v.h}, ${kb(b)} MP4 ತಯಾರಾಯಿತು, ತೆರೆದು ನೋಡಲಾಯಿತು.`, video: b }; } },
    { id: 'ffmpeg', t: 'FFmpeg', about: 'ಯಾವುದೇ ವಿಡಿಯೋವನ್ನು MP4, WebM, MOV, MP3 ಮಾಡುತ್ತದೆ. File ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ.', page: 'convert', at: 'Video Converter', run: async ({ tools, say, signal }) => { if (FF.busy()) throw bad('Video Converter ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಪರೀಕ್ಷಿಸಿ.'); if (codec().s === 'no') { /* no video can be made here to try with, but sound can */ const m = await import('./mixer'), w = m.wav(m.buffer(await m.make({ kind: 'fx', id: 'knock', v: 1 }))), f = new File([w], 'test.wav', { type: 'audio/wav' }); say('FFmpeg ತೆರೆಯುತ್ತಿದೆ… ಮೊದಲ ಸಲ 35 MB ಇಳಿಯುತ್ತದೆ.'); const b = await FF.convert({ file: f, to: 'mp3', size: 0, fps: 0, quality: 'normal' }, await FF.probe(f), () => {}), a = await m.decode(b); return { text: `WAV ನಿಂದ MP3 ಆಯಿತು, ${secs(a.duration)}, ${kb(b)}.`, audio: b }; }
      const f = new File([await clip(tools, signal)], 'test.mp4', { type: 'video/mp4' }); say('FFmpeg ತೆರೆಯುತ್ತಿದೆ… ಮೊದಲ ಸಲ 35 MB ಇಳಿಯುತ್ತದೆ.'); const i = await FF.probe(f); say('ಪರಿವರ್ತಿಸುತ್ತಿದೆ…'); const b = await FF.convert({ file: f, to: 'webm', size: 240, fps: 0, quality: 'normal' }, i, () => {}), v = await played(b); if (v.h !== 240) throw bad('ಪರಿವರ್ತನೆಯಾದ ವಿಡಿಯೋದ ಗಾತ್ರ ಸರಿಯಿಲ್ಲ.'); return { text: `MP4 (${i.w} × ${i.h}) ನಿಂದ WebM (${v.w} × ${v.h}) ಆಯಿತು, ${kb(b)}, ತೆರೆದು ನೋಡಲಾಯಿತು.`, video: b }; } }
  ]]
];
export const UNITS = GROUPS.flatMap(([, l]) => l);

/** a reason that a person can read */
export function why(e: unknown): string {
  const m = String((e as Error)?.message || e); if (/[\u0C80-\u0CFF]/.test(m)) return m; console.error(e);
  return /^no-/.test(m) ? 'ಈ browser ನಲ್ಲಿ MP4 ಮಾಡಲು ಆಗುವುದಿಲ್ಲ. ಹೊಸ Chrome ಅಥವಾ Edge ಬಳಸಿ.' : /webgl/i.test(m) ? 'ಈ browser ನಲ್ಲಿ 3D (WebGL) ತೆರೆಯಲಿಲ್ಲ. ಪುಟ refresh ಮಾಡಿ ನೋಡಿ.' : m === 'nobody' ? 'ಪರೀಕ್ಷೆಯ ವಿಡಿಯೋದಲ್ಲಿ ಮನುಷ್ಯ ಸಿಗಲಿಲ್ಲ.' : /fetch|load|import|network|^art:|^maker/i.test(m) ? 'ಈ engine ನ ಕಡತ ಇಳಿಯಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : `ಕೆಲಸ ಮಾಡಲಿಲ್ಲ (${m.slice(0, 120)}).`;
}
const LIMIT = 240e3;
/** runs one test; stops waiting when the person stops it or when it takes too long */
export function test(u: Unit, tools: Tools, say: (s: string) => void, stop: AbortSignal): Promise<Out> {
  const c = new AbortController(); return new Promise<Out>((ok, no) => {
    const end = () => { clearTimeout(t); stop.removeEventListener('abort', halt); }, halt = () => { end(); c.abort(); no(new DOMException('stop', 'AbortError')); }, t = setTimeout(() => { end(); c.abort(); no(bad('ತುಂಬಾ ಸಮಯ ತೆಗೆದುಕೊಂಡಿತು, ಆದ್ದರಿಂದ ನಿಲ್ಲಿಸಲಾಯಿತು.')); }, u.slow ? LIMIT * 5 : LIMIT); if (stop.aborted) { halt(); return; } stop.addEventListener('abort', halt);
    u.run!({ tools, say: (s) => { if (!c.signal.aborted) say(s); }, signal: c.signal }).then((o) => { end(); ok(o); }, (e) => { end(); no(e); });
  });
}
