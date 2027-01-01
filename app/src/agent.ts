// The film agent: one sentence in, a whole film out. It does nothing by itself that the studio cannot do; it puts the
// studio's engines to work one after another, looks at what each of them made, mends what it can and says what it could not.
import { autoStory } from './autostory';
import * as F from './film';
import type { Film } from './film';
import { FilmStage } from './filmstage';
import * as G from './gemini';
import { dress, GENRES } from './genres';
import { quote } from './helper';
import { clock, dims, filmMp4, lineOf, scenePic, voiceKey, voices, type Clips, type Made } from './make3d';
import { promptFor, toText } from './pages/StoryAI';
import type { Tools } from './studio';
import { PLACES } from './world';

export const STEPS = { story: 'ಕಥೆ', plan: 'ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯ', look: 'ದೃಶ್ಯಗಳ ಪರಿಶೀಲನೆ', voice: 'ಧ್ವನಿ', video: 'ವಿಡಿಯೋ', proof: 'ವಿಡಿಯೋ ಪರೀಕ್ಷೆ' } as const;
export type Step = keyof typeof STEPS;
export interface Ask { idea: string; kind: string; shape: string; p: number; /** the person lets Gemini write, with their own key */ ai: boolean; /** wait for the person before the long work */ wait: boolean }
export interface Hands {
  tools: Tools; signal: AbortSignal;
  /** a step begins, goes on (0 to 1), ends, or ends with something to know */
  at(s: Step, state: 'now' | 'done' | 'note', text: string, part?: number): void;
  story(text: string): void; film(f: Film): void; pic(i: number, url: string): void; see(c: HTMLCanvasElement): void;
  /** the person has looked at the scenes and wants the video */
  go(): Promise<void>;
}

/** which kind of film an idea asks for; '' when it does not say */
const KIND: [string, RegExp][] = [
  ['myth', /ಪುರಾಣ|ದೇವತೆ|ಅಸುರ|ರಾಮಾಯಣ|ಮಹಾಭಾರತ|mytholog/i], ['horror', /ಭೂತ|ದೆವ್ವ|ಭಯಾನಕ|horror|ghost/i], ['war', /ಯುದ್ಧ|ಸೈನಿಕ|ಸೇನೆ|\bwar\b|soldier|battle/i], ['super', /ಸೂಪರ್|super ?hero/i], ['tech', /ರೋಬೋ|ವಿಜ್ಞಾನ|ಬಾಹ್ಯಾಕಾಶ|robot|sci-?fi|space/i], ['magic', /ಮಾಯಾ|ಮಾಂತ್ರಿಕ|ಜಾದೂ|magic|wizard/i],
  ['crime', /ಕಳ್ಳ|ಪೊಲೀಸ್|ಅಪರಾಧ|ತನಿಖೆ|crime|police|thief/i], ['love', /ಪ್ರೇಮ|ಪ್ರೀತಿಸ|ಮದುವೆ|\blove\b|wedding/i], ['devotion', /ಭಕ್ತಿ|ಪೂಜೆ|ದೇವಸ್ಥಾನ|devotion/i], ['comedy', /ಹಾಸ್ಯ|ತಮಾಷೆ|ನಗು|comedy|funny/i], ['adventure', /ಸಾಹಸ|ನಿಧಿ|adventure|treasure/i], ['children', /ಮಕ್ಕಳ|ಸಿಂಹ|ಮೊಲ|ಪ್ರಾಣಿ|children|kids|animal/i], ['family', /ಕುಟುಂಬ|ಅಮ್ಮ|ಅಪ್ಪ|ತಾಯಿ|ತಂದೆ|family|mother|father/i], ['village', /ಹಳ್ಳಿ|ರೈತ|ಹೊಲ|village|farmer/i]
];
export const kindOf = (t: string) => KIND.find(([, r]) => r.test(t))?.[0] || '';
/** more than an idea: talk, or some whole sentences */
export const isStory = (t: string) => /["“]/.test(t) || /^[^:\n]{2,30}:\s*\S/m.test(t) || (t.match(/[^.!?।\n]{8,}[.!?।]/g) || []).length >= 3;

const halt = (h: Hands) => { if (h.signal.aborted) throw new Error('stop'); };

async function tale(a: Ask, h: Hands): Promise<{ text: string; kind: string }> {
  const idea = a.idea.trim(), kind = a.kind || kindOf(idea); h.at('story', 'now', 'ಕಥೆ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…'); let why = '';
  if (idea && isStory(idea)) { h.at('story', 'done', 'ನೀವು ಬರೆದ ಕಥೆಯನ್ನೇ ಬಳಸಿದೆ.'); return { text: quote(idea), kind: a.kind }; }
  if (a.ai && G.key()) {
    h.at('story', 'now', 'Gemini ಕಥೆ ಬರೆಯುತ್ತಿದೆ…');
    try { const k = kind || 'village', s = toText(await G.write(promptFor({ lang: idea && !/[\u0c80-\u0cff]/.test(idea) ? 'en' : 'kn', genre: k === 'children' ? 'kids' : kind || 'moral', who: [], scenes: 4, idea: idea.slice(0, 600) }), h.signal)); halt(h); h.at('story', 'done', `Gemini ಹೊಸ ಕಥೆ ಬರೆದಿದೆ: “${s.split('\n')[0]}”.`); return { text: s, kind }; }
    catch (e) { halt(h); why = `${(e as Error).message} `; }
  }
  const s = autoStory(kind), t = `“${s.text.split('\n')[0]}”`;
  if (idea) h.at('story', 'note', `${why || (G.key() ? 'Gemini ಬಳಸಬೇಡ ಎಂದು ಹೇಳಿದ್ದೀರಿ. ' : 'ನಿಮ್ಮ ವಿಷಯದ ಮೇಲೆ ಹೊಸ ಕಥೆ ಬರೆಯಲು ನಿಮ್ಮ ಉಚಿತ Gemini key ಬೇಕು. ')}ಅದರ ಬದಲು studio ದ ${GENRES[s.kind]?.t || ''} ಕಥೆ ${t} ಬಳಸಿದೆ.`); else h.at('story', 'done', `${why}Studio ಕಥೆ ತಂದಿದೆ: ${t}.`); return s;
}

/** mean light and its spread in a picture, 0 to 1 */
async function light(url: string): Promise<[number, number]> {
  const i = new Image(); i.src = url; await i.decode(); const c = document.createElement('canvas'); c.width = 64; c.height = 36; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(i, 0, 0, 64, 36); const p = g.getImageData(0, 0, 64, 36).data, v: number[] = []; for (let k = 0; k < p.length; k += 4) v.push((0.3 * p[k] + 0.59 * p[k + 1] + 0.11 * p[k + 2]) / 255);
  const m = v.reduce((a, b) => a + b) / v.length; return [m, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length)];
}
/** what can be put right in the film without looking: lines too long for one picture, and people who stand in each other */
export function mend(f: Film): { f: Film; did: string[] } {
  const did: string[] = []; let cut = 0, moved = 0;
  const scenes = f.scenes.map((s) => {
    const shots = s.shots.flatMap((k) => { const m = k.text.length > 150 && !k.own && !k.src ? k.text.match(/[^.!?।]+[.!?।]*\s*/g) : null; if (!m || m.length < 2) return [k]; cut++; const half = k.text.length / 2; let a = ''; while (m.length > 1 && a.length < half) a += m.shift(); const still = Object.fromEntries(Object.entries(k.acts).map(([id, x]) => [id, x.x === undefined ? x : { move: 'stand', feel: x.feel }])); return [{ ...k, text: a.trim() }, F.shot({ ...k, id: undefined as never, text: m.join('').trim(), acts: still })].map((x) => (x.id ? x : { ...x, id: F.shot().id })); });
    const on = s.on.map((o) => ({ ...o })); for (let i = 0; i < on.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(on[i].x - on[j].x, on[i].z - on[j].z) < 0.45) { on[i].x = +(on[i].x + (on[i].x < on[j].x ? -0.7 : 0.7)).toFixed(2); moved++; }
    return { ...s, shots, on };
  });
  if (cut) did.push(`${cut} ಉದ್ದದ ಸಾಲನ್ನು ಎರಡು ಭಾಗ ಮಾಡಿದೆ`); if (moved) did.push(`${moved} ಪಾತ್ರ ಒಂದರ ಮೇಲೊಂದು ನಿಂತಿದ್ದನ್ನು ಸರಿಸಿದೆ`); return { f: { ...f, scenes }, did };
}
const DARK = 0.075, FLAT = 0.02;
async function look(f: Film, h: Hands): Promise<Film> {
  const r = mend(f), did = r.did, left: string[] = []; f = r.f; let x: FilmStage | null = null;
  try {
    x = new FilmStage(document.createElement('div')); for (let i = 0; i < f.scenes.length; i++) {
      halt(h); h.at('look', 'now', `ದೃಶ್ಯ ${i + 1} / ${f.scenes.length} ನೋಡುತ್ತಿದೆ…`, i / f.scenes.length); let url = await scenePic(x, f, i), [m, d] = await light(url);
      if (d < FLAT) { url = await scenePic(x, f, i); [m, d] = await light(url); if (d < FLAT) throw new Error('blank'); }
      if (m < DARK && f.scenes[i].time === 'night') { const g = { ...f, scenes: f.scenes.map((s, j) => (j === i ? { ...s, time: 'evening' } : s)) }, u = await scenePic(x, g, i), [n] = await light(u); if (n > m * 1.2) { f = g; url = u; m = n; did.push(`ದೃಶ್ಯ ${i + 1} ತುಂಬಾ ಕತ್ತಲಿತ್ತು, ರಾತ್ರಿಯನ್ನು ಸಂಜೆ ಮಾಡಿದೆ`); } }
      if (m < DARK) left.push(`ದೃಶ್ಯ ${i + 1} ಸ್ವಲ್ಪ ಕತ್ತಲಿದೆ`); h.pic(i, url);
    }
  } finally { x?.dispose(); }
  h.film(f); h.at('look', left.length ? 'note' : 'done', [`${f.scenes.length} ದೃಶ್ಯ ನೋಡಿದೆ.`, did.length ? `${did.join('. ')}.` : left.length ? '' : 'ಸರಿಪಡಿಸುವಂಥದ್ದು ಕಾಣಲಿಲ್ಲ.', left.length ? `${left.join('. ')}.` : ''].filter(Boolean).join(' ')); return f;
}

/** opens the finished file again: is its size, length and sound what was asked for? */
export async function proof(m: Made): Promise<{ ok: boolean; text: string }> {
  const u = URL.createObjectURL(m.blob), v = document.createElement('video'); v.muted = true; v.preload = 'auto';
  try {
    await new Promise<void>((ok, no) => { const t = setTimeout(() => no(new Error('late')), 20000); v.onloadeddata = () => { clearTimeout(t); ok(); }; v.onerror = () => { clearTimeout(t); no(new Error('bad')); }; v.src = u; });
    const bad: string[] = []; if (v.videoWidth !== m.W || v.videoHeight !== m.H) bad.push(`ಗಾತ್ರ ${v.videoWidth}×${v.videoHeight}`); if (Math.abs(v.duration - m.secs) > 1) bad.push(`ಉದ್ದ ${clock(v.duration)}, ಬೇಕಿದ್ದದ್ದು ${clock(m.secs)}`);
    let snd = ''; const x = new OfflineAudioContext(1, 1, 48000); try { const b = await x.decodeAudioData(await m.blob.arrayBuffer()), d = b.getChannelData(0); let top = 0; for (let i = 0; i < d.length; i += 7) top = Math.max(top, Math.abs(d[i])); if (top < 0.01) bad.push('ಧ್ವನಿ ಇಲ್ಲ'); else snd = ', ಧ್ವನಿ ಇದೆ'; } catch { snd = '. ಧ್ವನಿಯನ್ನು ಈ browser ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಲು ಆಗಲಿಲ್ಲ, ನೀವೇ ಕೇಳಿ ನೋಡಿ'; }
    return bad.length ? { ok: false, text: `ವಿಡಿಯೋ ಬಂದಿದೆ, ಆದರೆ ಸರಿಯಿಲ್ಲ: ${bad.join('; ')}.` } : { ok: true, text: `ವಿಡಿಯೋ ತೆರೆದು ನೋಡಿದೆ: ${m.W}×${m.H}, ${clock(v.duration)}${snd}.` };
  } catch { return { ok: false, text: 'ತಯಾರಾದ ವಿಡಿಯೋ ಈ browser ನಲ್ಲಿ ತೆರೆಯಲಿಲ್ಲ. Download ಮಾಡಿ ಬೇರೆ player ನಲ್ಲಿ ನೋಡಿ.' }; } finally { v.removeAttribute('src'); URL.revokeObjectURL(u); }
}

/** from the idea to a film that has been looked at */
export async function prepare(a: Ask, h: Hands): Promise<Film> {
  const t = await tale(a, h); halt(h); h.story(t.text); h.at('plan', 'now', 'ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯ ಆಯ್ಕೆ…'); const src = h.tools.read(t.text); if (!src?.scenes?.length) throw new Error('story');
  const f: Film = { ...dress(F.fromStory(src), t.kind), aspect: a.shape as Film['aspect'] }; h.film(f); h.at('plan', 'done', `${f.cast.length} ಪಾತ್ರ${f.cast.length ? ` (${f.cast.map((c) => c.name).join(', ')})` : ''}, ${f.scenes.length} ದೃಶ್ಯ (${[...new Set(f.scenes.map((s) => PLACES[s.place]))].join(', ')}).`); return look(f, h);
}
/** from a film to a video that has been opened and checked */
export async function produce(f: Film, a: Ask, h: Hands): Promise<{ made: Made; ok: boolean }> {
  const clips: Clips = new Map(), off = () => h.signal.aborted; h.at('voice', 'now', 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…'); await voices(f, h.tools, clips, (s, p) => h.at('voice', 'now', s, p), off); const said = f.scenes.flatMap((s) => s.shots).filter((k) => k.text.trim() && (k.who || f.narr !== 'none')), mute = said.filter((k) => clips.get(k.id)?.key !== voiceKey(f, k)).length, secs = lineOf(f, clips, h.tools.envelope).total;
  h.at('voice', mute ? 'note' : 'done', mute ? `${said.length} ಸಾಲಿನಲ್ಲಿ ${mute} ಸಾಲಿಗೆ ಧ್ವನಿ ಬರಲಿಲ್ಲ.` : `${said.length} ಸಾಲಿಗೆ ಧ್ವನಿ ಸಿದ್ಧ. ಸಿನಿಮಾ ಉದ್ದ ${clock(secs)}.`); halt(h); h.at('video', 'now', 'ವಿಡಿಯೋ ಶುರುವಾಗುತ್ತಿದೆ…');
  const made = await filmMp4(f, { tools: h.tools, shape: a.shape, p: a.p, fps: 24, halted: off, say: (s, p) => h.at('video', 'now', s, p), see: h.see }, clips); h.at('video', 'done', `${dims(a.shape, a.p).join('×')}, ${clock(made.secs)}, ${(made.blob.size / 1e6).toFixed(1)} MB.`); h.at('proof', 'now', 'ವಿಡಿಯೋ ತೆರೆದು ನೋಡುತ್ತಿದೆ…'); const r = await proof(made); h.at('proof', r.ok ? 'done' : 'note', r.text); return { made, ok: r.ok };
}
