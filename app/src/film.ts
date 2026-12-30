// A 3D film as data: cast, scenes and lines. Also its timing, its mouth shapes, and turning a written story into a film.
import type { Spec } from './human';
import { FEEL } from './human';
import { all, blank, clean as cleanSpec, READY, uid } from './people';
import { JOLTS, LEVELS } from './four';
import { beast, beastPace, BEASTS, girth, isBeast, type BeastSpec } from './beast';
import { PLACES, TIMES, WEATHER } from './world';

export type XZ = [number, number];
/** a person has a spec, an animal a beast; with neither they are only heard */
export interface Actor { id: string; name: string; spec: Spec | null; beast: BeastSpec | null; voice: string; pitch: number }
export interface Spot { x: number; z: number; turn: number | null; sit: boolean }
export interface Line { id: string; who: string; doer: string; text: string; feel: string; act: string; cam: string; jolt: string; secs: number; to: XZ | null; own: { p: number[]; t: number[] } | null }
export interface Scene { id: string; place: string; time: string; fx: string; put: Record<string, Spot>; lines: Line[] }
export interface Film { id: string; title: string; cast: Actor[]; scenes: Scene[]; music: string; musicVol: number; rate: number; narr: string; subs: boolean; card: boolean; sfx: boolean; four: string; shape: string; quality: number; at: number }
export interface Clip { data: Float32Array; sr: number }

export const ACTS: Record<string, string> = { auto: 'ಮಾತಿಗೆ ತಕ್ಕಂತೆ', stand: 'ನಿಂತು', walk: 'ನಡಿಗೆ', run: 'ಓಟ', namaste: 'ನಮಸ್ಕಾರ', wave: 'ಕೈ ಬೀಸು', sit: 'ಕುಳಿತು', sad: 'ತಲೆ ತಗ್ಗಿಸಿ' };
export const CAMS: Record<string, string> = { auto: 'ತಾನಾಗಿ', wide: 'ಇಡೀ ದೃಶ್ಯ', two: 'ಇಬ್ಬರೂ', half: 'ಅರ್ಧ ದೇಹ', face: 'ಮುಖ ಹತ್ತಿರ', low: 'ಕೆಳಗಿನಿಂದ', push: 'ನಿಧಾನವಾಗಿ ಹತ್ತಿರ', orbit: 'ಸುತ್ತುವ camera', crane: 'ಮೇಲಿನಿಂದ ಕೆಳಗೆ', follow: 'ಜೊತೆಗೆ ಹೋಗು', own: 'ನಾನು ಇಟ್ಟ ನೋಟ' };
export const VOICES: Record<string, string> = { 'kn+m3': 'ಗಂಡು 1', 'kn+m1': 'ಗಂಡು 2', 'kn+m7': 'ಗಂಡು, ದಪ್ಪ', 'kn+f2': 'ಹೆಣ್ಣು 1', 'kn+f3': 'ಹೆಣ್ಣು 2', 'kn+f4': 'ಮಗು' };
export const SHAPES: Record<string, [string, number, number]> = { '16:9': ['YouTube (16:9)', 1280, 720], '9:16': ['Shorts, Reels (9:16)', 720, 1280], '1:1': ['ಚೌಕ (1:1)', 960, 960] };
export const MUSIC: Record<string, string> = { auto: 'ದೃಶ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ', happy: 'ಸಂತೋಷ', calm: 'ಶಾಂತ', sad: 'ದುಃಖ', scared: 'ಭಯ', angry: 'ಕೋಪ', none: 'ಬೇಡ' };
/** whether the character has a body */
export const bodied = (c?: Actor) => !!c && !!(c.spec || c.beast);
export const LIMIT = 5; // characters in one scene

/* ---------- making and keeping ---------- */
export const line = (o: Partial<Line> = {}): Line => ({ id: uid(), who: '', doer: '', text: '', feel: 'none', act: 'auto', cam: 'auto', jolt: 'none', secs: 3, to: null, own: null, ...o });
export function voiceFor(s: Spec): [string, number] { const f = s.sex > 0.5; return s.age < 15 ? ['kn+f4', f ? 82 : 70] : s.age > 62 ? [f ? 'kn+f2' : 'kn+m3', f ? 46 : 26] : [f ? 'kn+f2' : 'kn+m3', f ? 58 : 38]; }
export const actor = (s: Spec): Actor => { const [voice, pitch] = voiceFor(s); return { id: uid(), name: s.name, spec: s, beast: null, voice, pitch }; };
export const animal = (kind: string, name = BEASTS[kind].t): Actor => ({ id: uid(), name, spec: null, beast: beast(kind), voice: BEASTS[kind].voice, pitch: BEASTS[kind].pitch });
/** half of the floor a character needs */
const half = (c?: Actor) => (c?.beast ? Math.max(0.2, girth(c.beast)) : 0.6);
/** places characters side by side; those who already have a place keep it */
export function arrange(ids: string[], put: Record<string, Spot> = {}, cast: Actor[] = []): Record<string, Spot> { const o: Record<string, Spot> = {}, n = ids.length, k = n < 3 ? 1.04 : 0.88, w = ids.map((id) => half(cast.find((c) => c.id === id)) * k), all = w.reduce((a, b) => a + b, 0) * 2, fit = Math.min(1, 7.6 / all); let x = -all / 2; ids.forEach((id, i) => { x += w[i]; const X = Math.max(-4, Math.min(4, Math.round(x * fit * 100) / 100)); x += w[i]; o[id] = put[id] || { x: X, z: n > 2 && i % 2 ? -0.55 : 0, turn: null, sit: false }; }); return o; }
/** a free place for one more */
export function room(put: Record<string, Spot>, who?: Actor, cast: Actor[] = []): Spot { for (const [x, z] of [[0, 0], [1.2, 0], [-1.2, 0], [2.3, -0.4], [-2.3, -0.4], [0.6, -1.4], [-0.6, -1.4], [3.2, 0], [-3.2, 0], [1.8, -2], [-1.8, -2]]) if (Object.entries(put).every(([id, p]) => Math.hypot(p.x - x, p.z - z) > (half(who) + half(cast.find((c) => c.id === id))) * (who?.beast || cast.find((c) => c.id === id)?.beast ? 0.9 : 0.68))) return { x, z, turn: null, sit: false }; return { x: 0, z: 1.2, turn: null, sit: false }; }
const base = (title: string): Film => ({ id: uid(), title, cast: [], scenes: [], music: 'auto', musicVol: 50, rate: 135, narr: 'kn+f2', subs: true, card: true, sfx: true, four: 'soft', shape: '16:9', quality: 1.5, at: Date.now() });
const K = 'zkmap-film3d-v1';
export function saveFilms(l: Film[]) { try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch { return false; } }
export function loadFilms(): Film[] { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.map(clean).filter((x): x is Film => !!x) : []; } catch { return []; } }
/** what comes from storage or a backup is brought inside what the studio knows */
function clean(o: any): Film | null {
  if (!o || typeof o.id !== 'string' || !Array.isArray(o.scenes) || !Array.isArray(o.cast)) return null;
  const num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d), one = (x: unknown, l: object, d: string) => (typeof x === 'string' && Object.hasOwn(l, x) ? x : d), str = (x: unknown, n: number) => (typeof x === 'string' ? x.slice(0, n) : ''), three = (x: any) => Array.isArray(x) && x.length === 3 && x.every((v) => typeof v === 'number' && isFinite(v)), b = base('');
  const cast: Actor[] = o.cast.filter((c: any) => c && typeof c.id === 'string').map((c: any) => ({ id: c.id, name: str(c.name, 40), spec: c.spec?.id ? cleanSpec(c.spec) : null, beast: !c.spec?.id && isBeast(c.beast?.kind) ? { kind: c.beast.kind, size: num(c.beast.size, 0.5, 2, 1), color: /^#[0-9a-f]{6}$/.test(c.beast.color) ? c.beast.color : '' } : null, voice: one(c.voice, VOICES, 'kn+m3'), pitch: num(c.pitch, 0, 99, 45) })), known = (x: unknown) => (cast.some((c) => c.id === x) ? (x as string) : '');
  const scenes: Scene[] = o.scenes.filter((s: any) => s && Array.isArray(s.lines)).map((s: any) => ({
    id: str(s.id, 40) || uid(), place: one(s.place, PLACES, 'village'), time: one(s.time, TIMES, 'day'), fx: one(s.fx, WEATHER, 'none'),
    put: Object.fromEntries(Object.entries((s.put || {}) as Record<string, any>).filter(([k, p]) => p && bodied(cast.find((c) => c.id === k))).slice(0, LIMIT).map(([k, p]) => [k, { x: num(p.x, -4, 4, 0), z: num(p.z, -3, 3, 0), turn: typeof p.turn === 'number' ? num(p.turn, -180, 180, 0) : null, sit: !!p.sit }])),
    lines: s.lines.filter(Boolean).map((l: any) => line({ id: str(l.id, 40) || uid(), who: known(l.who), doer: known(l.doer), text: str(l.text, 600), feel: one(l.feel, FEEL, 'none'), act: one(l.act, ACTS, 'auto'), cam: one(l.cam, CAMS, 'auto'), jolt: one(l.jolt, JOLTS, 'none'), secs: num(l.secs, 1, 30, 3), to: Array.isArray(l.to) ? [num(l.to[0], -4, 4, 0), num(l.to[1], -3, 3, 0)] : null, own: three(l.own?.p) && three(l.own?.t) ? { p: l.own.p, t: l.own.t } : null }))
  }));
  if (!scenes.length) scenes.push({ id: uid(), place: 'village', time: 'day', fx: 'none', put: {}, lines: [line()] }); for (const s of scenes) if (!s.lines.length) s.lines.push(line());
  return { id: o.id, title: str(o.title, 80), cast, scenes, music: one(o.music, MUSIC, 'auto'), musicVol: num(o.musicVol, 0, 100, 50), rate: num(o.rate, 80, 200, 135), narr: one(o.narr, { ...VOICES, none: '' }, b.narr), subs: o.subs !== false, card: o.card !== false, sfx: o.sfx !== false, four: one(o.four, LEVELS, 'none'), shape: one(o.shape, SHAPES, '16:9'), quality: [1, 1.5, 3].includes(o.quality) ? o.quality : 1.5, at: num(o.at, 0, 1e15, 0) };
}
/** saved 3D characters that changed since are taken over into the film */
export const refresh = (f: Film): Film => { const now = all(); return { ...f, cast: f.cast.map((c) => { const p = c.spec && now.find((x) => x.spec.id === c.spec!.id); return p ? { ...c, spec: p.spec } : c; }) }; };
export function emptyFilm(): Film { const f = base('ಹೊಸ 3D film'), p = all().slice(0, 1).map((x) => actor(x.spec)); f.cast = p.length ? p : [actor(ready(0, 'ರಾಮಣ್ಣ'))]; f.scenes = [{ id: uid(), place: 'village', time: 'morning', fx: 'none', put: arrange(f.cast.map((c) => c.id)), lines: [line({ who: f.cast[0].id, text: 'ನಮಸ್ಕಾರ!', act: 'namaste' })] }]; return f; }
function ready(i: number, name: string, o: Partial<Spec> = {}) { return blank({ ...READY[i][1], name, ...o }); }
export function sampleFilm(): Film {
  const f = base('ಅಜ್ಜನ ಮಾವಿನ ಗಿಡ'), a = actor(ready(4, 'ಅಜ್ಜ')), g = actor(ready(7, 'ಪುಟ್ಟಿ')), m = actor(ready(1, 'ಅಮ್ಮ')); f.cast = [a, g, m];
  f.scenes = [
    { id: uid(), place: 'village', time: 'morning', fx: 'none', put: { [a.id]: { x: 0.9, z: 0, turn: null, sit: false }, [g.id]: { x: -3.4, z: 0.4, turn: null, sit: false } }, lines: [
      line({ text: 'ಒಂದು ಸುಂದರ ಬೆಳಿಗ್ಗೆ, ಪುಟ್ಟಿ ಅಜ್ಜನ ಬಳಿಗೆ ಓಡಿ ಬಂದಳು.', doer: g.id, act: 'run', to: [-0.5, 0.2], cam: 'wide', feel: 'smile' }), line({ who: g.id, text: 'ಅಜ್ಜ, ನೀವು ಯಾಕೆ ಈ ವಯಸ್ಸಿನಲ್ಲಿ ಮಾವಿನ ಗಿಡ ನೆಡುತ್ತಿದ್ದೀರಿ?', feel: 'surprise', cam: 'half' }), line({ who: a.id, text: 'ಮಗು, ನಾನು ತಿಂದ ಹಣ್ಣಿನ ಮರವನ್ನು ನನ್ನ ಅಜ್ಜ ನೆಟ್ಟಿದ್ದರು.', feel: 'smile', cam: 'face' }), line({ who: a.id, text: 'ಈ ಗಿಡದ ಹಣ್ಣು ನಿನಗಾಗಿ.', feel: 'smile', cam: 'two' })] },
    { id: uid(), place: 'home', time: 'evening', fx: 'none', put: { [m.id]: { x: 0.8, z: -0.2, turn: null, sit: true }, [g.id]: { x: -0.6, z: 0.1, turn: null, sit: false } }, lines: [
      line({ who: g.id, text: 'ಅಮ್ಮ, ನಾನೂ ನಾಳೆ ಒಂದು ಗಿಡ ನೆಡುತ್ತೇನೆ!', feel: 'smile', cam: 'wide' }), line({ who: m.id, text: 'ಒಳ್ಳೆಯ ಕೆಲಸ ಮಗಳೇ. ಇಂದು ನೆಟ್ಟ ಗಿಡ ನಾಳೆಯ ನೆರಳು.', feel: 'smile', cam: 'half' })] }
  ]; return f;
}

/* ---------- from a story of the 2D studio ---------- */
const EMO: Record<string, string> = { calm: 'none', happy: 'smile', sad: 'sad', angry: 'angry', scared: 'fear', wow: 'surprise' }, GOLD = '#e0b13a';
const royal = { cloth: { kurta: { color: '#7a1230', edge: GOLD, print: 'butta' }, turban: { color: '#b3121d', edge: GOLD, print: 'butta' } } };
const AS: Record<string, [number, Partial<Spec>]> = {
  man: [2, { age: 34, outfit: 'panche', feet: 'sandals', beard: 'tache1' }], woman: [1, {}], boy: [6, { outfit: 'tee' }], girl: [7, {}], farmer: [0, {}], grandpa: [4, {}], grandma: [5, {}], merchant: [0, { age: 48, outfit: 'kurta', weight: 0.45, extras: ['tilaka', 'turban'] }], teacher: [2, { age: 40, outfit: 'suit', beard: 'tache1' }], teacherF: [1, { age: 34 }], doctor: [2, { age: 42, outfit: 'suit', beard: 'none' }], police: [2, { age: 36, outfit: 'jeans', beard: 'tache2' }], thief: [2, { age: 32, outfit: 'jeans', beard: 'beard1' }], minister: [4, { age: 58, outfit: 'kurta', extras: ['tilaka', 'turban'], beard: 'beard1' }], soldier: [0, { age: 30, outfit: 'kurta', muscle: 0.45, beard: 'tache2' }], sage: [4, { beard: 'beard2', cloth: { shirt: { color: '#d8762a' }, panche: { color: '#d8762a', edge: '#8c3b12' } } }], demon: [0, { age: 40, height: 1, muscle: 0.8, weight: 0.3, beard: 'beard2', outfit: 'panche', skin: 0.9, extras: ['tilaka'] }],
  king: [0, { age: 48, outfit: 'kurta', extras: ['tilaka', 'turban'], beard: 'tache2', ...royal }], prince: [2, { age: 23, outfit: 'kurta', extras: ['tilaka', 'turban'], feet: 'sandals', ...royal }], queen: [1, { cloth: { saree: { color: '#8c1236', edge: GOLD, print: 'butta' } } }], princess: [3, { age: 20, outfit: 'langa', extras: ['bindi', 'necklace', 'earrings', 'bangles'] }]
};
const DYE = ['#2c5f8a', '#8a2f3c', '#2f7a55', '#6b3f86', '#a8641e', '#37708a'], MAIN: Record<string, string> = { panche: 'shirt', raitha: 'towel', kurta: 'kurta', tee: 'tee', saree: 'saree', kameez: 'kameez', langa: 'langa', frock: 'frock' };
interface OldLine { text: string; speaker: string | null; focus?: string | null; cast?: string[]; emo?: string; act?: string }
interface OldStory { title: string; music?: string; chars: { id: string; name: string; kind: string; voice?: string; pitch?: number }[]; scenes: { bg: string; time: string; fx: string; beats: OldLine[] }[] }
export function fromStory(s: OldStory): Film {
  const f = base(s.title), saved = all(), used: Record<string, number> = {}, to: Record<string, Actor> = {};
  for (const c of s.chars) { // a saved 3D character with the same name plays the part
    const own = saved.find((p) => p.spec.name.trim() === c.name.trim()), kind = isBeast(c.kind) ? (/ಚಿರತೆ/.test(c.name) ? 'leopard' : /ತೋಳ/.test(c.name) ? 'wolf' : c.kind) : AS[c.kind] ? c.kind : 'man', n = (used[kind] = (used[kind] ?? -1) + 1); let spec: Spec | null = null, body: BeastSpec | null = null;
    if (own) spec = own.spec; else if (isBeast(kind)) body = beast(kind, Math.max(0.7, 1 - n * 0.14)); /* a second lion is a smaller one */ else { const [i, o] = AS[kind]; spec = ready(i, c.name, o); if (n) { const m = MAIN[spec.outfit]; if (m) spec.cloth = { ...spec.cloth, [m]: { edge: GOLD, print: 'plain', ...spec.cloth[m], color: DYE[(n - 1) % DYE.length] } }; spec.face = { ...spec.face, faceWide: n % 2 ? 0.45 : -0.4, noseWidth: n % 3 ? -0.35 : 0.4, jaw: n % 2 ? -0.3 : 0.35 }; spec.skin = Math.max(0.2, Math.min(0.9, spec.skin + (n % 2 ? 0.16 : -0.14))); } }
    const v = spec ? voiceFor(spec) : [BEASTS[kind].voice, BEASTS[kind].pitch] as [string, number]; to[c.id] = { id: uid(), name: c.name, spec, beast: body, voice: c.voice && Object.hasOwn(VOICES, c.voice) ? c.voice : v[0], pitch: c.pitch ?? v[1] }; f.cast.push(to[c.id]);
  }
  for (const x of s.scenes) {
    if (!x.beats.length) continue; const seen: string[] = []; for (const b of x.beats) for (const id of [b.speaker, ...(b.cast || [])]) if (id && bodied(to[id]) && !seen.includes(id)) seen.push(id); const ids = seen.slice(0, LIMIT).map((k) => to[k].id), put = arrange(ids, {}, f.cast), at: Record<string, XZ> = Object.fromEntries(ids.map((k) => [k, [put[k].x, put[k].z]]));
    f.scenes.push({ id: uid(), place: Object.hasOwn(PLACES, x.bg) ? x.bg : 'village', time: Object.hasOwn(TIMES, x.time) ? x.time : 'day', fx: Object.hasOwn(WEATHER, x.fx) ? x.fx : 'none', put, lines: x.beats.map((b, i) => {
      const who = b.speaker ? to[b.speaker]?.id || '' : '', d = b.focus && to[b.focus] ? to[b.focus].id : '', doer = !who && ids.includes(d) ? d : '', feel = EMO[b.emo || 'calm'] || 'none', go = doer && (b.act === 'walk' || b.act === 'run'), act = go ? b.act! : b.emo === 'sad' && doer ? 'sad' : 'auto'; let way: XZ | null = null;
      if (go) { const me = at[doer]; if (!i) { const side = me[0] < 0 ? -1 : 1, home: XZ = [...me]; const v = pace(to[b.focus!], b.act === 'run'); put[doer].x = v < 0.9 ? Math.max(-4, Math.min(4, me[0] + side * v * 3.5)) : side * 4; way = home; } else { way = [me[0], me[1] > 0.6 ? me[1] - 1.5 : me[1] + 1.5]; at[doer] = way; } }
      return line({ who, doer, text: b.text, feel, act, to: way });
    }) });
  }
  if (!f.scenes.length) f.scenes = emptyFilm().scenes.map((q) => ({ ...q, put: {}, lines: [line()] })); if (s.music && Object.hasOwn(MUSIC, s.music)) f.music = s.music; return f;
}

/* ---------- timing ---------- */
/** one stretch of time in which a person does one thing */
export interface Bit { a: number; move: string; feel: string; from: XZ; to: XZ; go: number; yaw: number }
export interface Shot { a: number; d: number; lead: number; say: number; line: Line; scene: Scene; k: number; n: number; clip: Clip | null; env: number[] | null; mouth: [string, number][] | null; star: string; other: string; cam: string }
export interface Part { a: number; b: number; scene: Scene; shots: Shot[]; tracks: Record<string, Bit[]> }
export interface Plan { film: Film; parts: Part[]; shots: Shot[]; total: number; card: number }
const words = (t: string) => /[\p{L}\p{N}]/u.test(t);
export const speaks = (f: Film, l: Line) => words(l.text) && (!!l.who || f.narr !== 'none');
export function voiceOf(f: Film, l: Line): [string, number, number] {
  const c = f.cast.find((x) => x.id === l.who), v = c ? c.voice : f.narr; return [/[\u0C80-\u0CFF]/.test(l.text) ? v : v.replace('kn', 'en'), c ? c.pitch : v.includes('f') ? 52 : 40, f.rate + (l.feel === 'angry' || l.feel === 'fear' ? 14 : l.feel === 'sad' ? -14 : 0)];
}
export const clipKey = (f: Film, l: Line) => [l.text, ...voiceOf(f, l)].join('|');
/** pace that matches the steps in pose(), so that feet do not slide */
export function pace(c: Actor, run: boolean) { if (c.beast) return beastPace(c.beast, run); const s = c.spec!, wide = /panche|saree|langa|frock|raitha/.test(s.outfit) ? 0.72 : 1, tall = s.age < 15 ? 0.62 + s.age * 0.022 : 1 + s.height * 0.09; return (run ? 3.1 : 1.28) * wide * tall; }
export function plan(f: Film, clips: Map<string, Clip>, envelope: (c: Clip) => number[]): Plan {
  let t = 0; const parts: Part[] = [], shots: Shot[] = [], card = f.card ? 3 : 0;
  f.scenes.forEach((scene, si) => {
    const a = t, seen = f.cast.filter((c) => bodied(c) && scene.put[c.id]), at: Record<string, XZ> = {}, sit: Record<string, boolean> = {}, feel: Record<string, string> = {}, tracks: Record<string, Bit[]> = {}, mine: Shot[] = []; let last = '', turn = 0;
    const yawOf = (id: string) => { const s = scene.put[id]; if (s.turn !== null) return s.turn * Math.PI / 180; const o = seen.filter((c) => c.id !== id); if (!o.length) return 0; const [x, z] = at[id]; let sx = 0, sz = 0; for (const c of o) { const dx = at[c.id][0] - x, dz = at[c.id][1] - z, d = Math.hypot(dx, dz) || 1; sx += dx / d / d; sz += dz / d / d; } return Math.max(-1.9, Math.min(1.9, Math.atan2(sx, sz))) * 0.55; };
    const bit = (id: string, when: number, move: string, go: number, to?: XZ) => { const from: XZ = [...at[id]], l = tracks[id], b: Bit = { a: when, move, feel: feel[id], from, to: to || from, go, yaw: to ? Math.atan2(to[0] - from[0], to[1] - from[1]) : yawOf(id) }; if (l.length && l[l.length - 1].a >= when - 1e-4) l.pop(); l.push(b); if (to) at[id] = [...to]; };
    for (const c of seen) { at[c.id] = [scene.put[c.id].x, scene.put[c.id].z]; sit[c.id] = scene.put[c.id].sit; feel[c.id] = 'none'; tracks[c.id] = []; } for (const c of seen) bit(c.id, a, sit[c.id] ? 'sit' : 'stand', 0);
    scene.lines.forEach((l, k) => {
      const key = clipKey(f, l), clip = speaks(f, l) ? clips.get(key) || null : null, say = !words(l.text) ? 0 : clip ? clip.data.length / clip.sr : Math.max(1.2, l.text.length / (f.rate / 12)), lead = (k ? 0.25 : 0.7) + (si || k ? 0 : card), id = [l.who, l.doer].find((x) => x && tracks[x]) || '', c = f.cast.find((x) => x.id === id), going = !!c && (l.act === 'walk' || l.act === 'run') && !!l.to && Math.hypot(l.to[0] - at[id][0], l.to[1] - at[id][1]) > 0.15, start = t + (k ? 0.1 : lead - 0.4), go = going ? Math.hypot(l.to![0] - at[id][0], l.to![1] - at[id][1]) / pace(c!, l.act === 'run') : 0;
      const d = Math.max(say ? lead + say + 0.4 : lead + l.secs, going ? start - t + go + 0.5 : 0), rest = () => (sit[id] ? 'sit' : 'stand');
      if (id) {
        feel[id] = l.feel; const talks = !!l.who && !!say, idle = l.feel === 'sad' ? 'sad' : 'talk';
        if (l.act === 'sit') sit[id] = true; else if (l.act === 'stand' || going) sit[id] = false; const end = t + lead + say;
        if (going) { bit(id, start, l.act, go, l.to!); if (talks && end - start - go > 0.9) { bit(id, start + go, idle, 0); bit(id, end, rest(), 0); } else bit(id, start + go, rest(), 0); }
        else if ((l.act === 'namaste' || l.act === 'wave') && !sit[id]) { const hold = Math.min(l.act === 'wave' ? 2.6 : 2.3, d - 0.5); bit(id, start, l.act, 0); if (talks && end > start + hold + 0.8) { bit(id, start + hold, idle, 0); bit(id, end, rest(), 0); } else bit(id, start + hold + (talks ? 0 : 0.2), rest(), 0); }
        else if (l.act === 'sad') bit(id, t + 0.1, sit[id] ? 'sit' : 'sad', 0);
        else if (talks && !sit[id] && l.act === 'auto') { bit(id, t + lead - 0.15, idle, 0); bit(id, end + 0.1, rest(), 0); } else bit(id, t + 0.1, rest(), 0);
        if (going) for (const o of seen) if (o.id !== id) { const b = tracks[o.id][tracks[o.id].length - 1]; bit(o.id, start + go * 0.5, b.move, 0); } // the others turn towards the new place
      }
      const other = l.who && l.who === id ? (last && last !== id && tracks[last] ? last : seen.filter((x) => x.id !== id).sort((x, y) => Math.hypot(at[x.id][0] - at[id][0], at[x.id][1] - at[id][1]) - Math.hypot(at[y.id][0] - at[id][0], at[y.id][1] - at[id][1]))[0]?.id || '') : '';
      const cam = l.cam === 'own' && !l.own ? 'auto' : l.cam, pick = cam !== 'auto' ? cam : !k ? 'push' : going ? 'follow' : !id ? (turn++ % 2 ? 'orbit' : 'wide') : !say ? 'half' : l.feel !== 'none' && l.who ? (turn++ % 3 === 1 ? 'half' : 'face') : ['half', 'two', 'face', 'half', 'low'][turn++ % 5], real = pick === 'two' && !other ? 'half' : !id && ['half', 'face', 'low', 'follow', 'two'].includes(pick) ? 'wide' : pick;
      const s: Shot = { a: t, d, lead, say, line: l, scene, k, n: shots.length, clip, env: clip && l.who ? envelope(clip) : null, mouth: l.who && say ? mouths(l.text) : null, star: id, other, cam: real }; shots.push(s); mine.push(s); if (l.who) last = id || last; t += d;
    });
    parts.push({ a, b: t, scene, shots: mine, tracks });
  });
  return { film: f, parts, shots, total: t + 0.8, card };
}
/** the shape js/audio.js mixes: voices, music mood and weather sounds */
export const forMix = (p: Plan) => { const back: Record<string, string> = { none: 'calm', smile: 'happy', sad: 'sad', angry: 'angry', fear: 'scared', surprise: 'wow', disgust: 'angry' }; return { total: p.total, items: p.shots.map((s) => ({ t: s.a, d: s.d, lead: s.lead, clip: s.clip, beat: { emo: back[s.line.feel] } })), spans: p.parts.map((x) => ({ a: x.a, b: x.b, fx: x.scene.fx, time: x.scene.time, bg: x.scene.place })) }; };

/* ---------- mouth shapes from letters ---------- */
const VOW: [RegExp, string][] = [[/[ಅಆಾaಂಃ]/, 'aa'], [/[ಇಈಎಏಐಿೀೆೇೈeiy]/, 'ee'], [/[ಉಊಋುೂೃuw]/, 'oo'], [/[ಒಓಔೊೋೌo]/, 'oh']];
export function mouths(text: string): [string, number][] {
  const o: [string, number][] = [], s = text.toLowerCase(); for (let i = 0; i < s.length; i++) {
    const c = s[i], next = s[i + 1] || ''; if (/\s/.test(c)) { o.push(['', 0.35]); continue; } if (/[.,!?;:।"“”-]/.test(c)) { o.push(['', 1.3]); continue; }
    if (/[ಪಫಬಭಮpbm]/.test(c)) o.push(['mm', 0.6]); else if (/[ವfv]/.test(c)) o.push(['ff', 0.55]); const v = VOW.find(([r]) => r.test(c)); if (v) { o.push([v[1], /[ಆಈಊಏಓಾೀೂೇೋ]/.test(c) ? 1.5 : 1]); continue; }
    if (/[ಕ-ಹ]/.test(c)) { if (/[ಾ-ೌ]/.test(next)) continue; o.push(next === '್' ? ['ee', 0.25] : ['aa', 0.9]); } else if (/\p{L}/u.test(c) && !/[a-z]/.test(c)) o.push([i % 2 ? 'aa' : 'ee', 0.8]);
  } return o.length ? o : [['aa', 1]];
}
/** weights for Human.look at time t of the film */
export function mouthAt(s: Shot, t: number): Record<string, number> {
  const u = t - s.a - s.lead; if (!s.mouth || u < 0 || u > s.say) return {}; const sum = s.mouth.reduce((q, m) => q + m[1], 0), at = (x: number) => { let p = x / s.say * sum; for (const m of s.mouth!) { if (p < m[1]) return m; p -= m[1]; } return ['', 1] as [string, number]; };
  const loud = s.env ? Math.min(1, 0.15 + (s.env[Math.min(s.env.length - 1, Math.floor(u * 24))] || 0) * 1.1) : 0.7, w: Record<string, number> = {}; for (const k of [-0.05, -0.025, 0, 0.025, 0.05]) { const [v] = at(Math.max(0, Math.min(s.say - 0.001, u + k))); if (v) w[v] = (w[v] || 0) + 0.2 * (v === 'mm' || v === 'ff' ? 0.9 : loud * 0.85); } return w;
}
