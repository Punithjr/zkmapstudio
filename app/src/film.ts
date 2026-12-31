// A 3D film as data: who, where, which line, which camera. Also how a written story becomes one, and how long everything lasts.
import { BEASTS, beastPace, girth } from './beast';
import { JOLTS, LEVELS } from './four';
import { myMove, myMoves, total } from './motion';
import { EXTRAS, FEEL, MOVES, type Spec, flags, styleOf as styleIs, type Style } from './human';
import { INDIAN, all, blank, BUSINESS, clean, uid } from './people';
import { HOLDS } from './hands';
import { placeOf, toldOf } from './told';
import { GENRES, GRADES } from './genres';
import { PLACES, PROPS, TIMES, WEATHER, INSIDE } from './world';

export interface Actor { id: string; name: string; kind: 'man' | 'animal'; ref: string; spec?: Spec; voice: string; pitch: number; el?: string; hat?: string; coat?: string; size: number }
export interface Act { move: string; feel: string; x?: number; z?: number; /** what is in the hand, see house.ts */ hold?: string }
export interface Shot { id: string; text: string; who: string; emo: string; secs: number; cam: string; view?: { p: number[]; t: number[] }; acts: Record<string, Act>; own?: boolean; src?: string; jolt?: string }
export interface Spot { id: string; x: number; z: number; rot: number | null }
export interface Prop { id: string; kind: string; x: number; z: number; rot: number; size: number }
/** an answer of the viewer; it leads to a scene id or to 'end' */
export interface Way { t: string; to: string }
export interface Scene { id: string; place: string; time: string; weather: string; on: Spot[]; props: Prop[]; shots: Shot[]; /** 5D, see five.ts: the question at the end, its answers, and the scene after this one when it is not the next */ ask?: string; ways?: Way[]; next?: string }
export interface Film { /** kind of film and colours of the picture, see genres.ts */ genre?: string; grade?: string; id: string; title: string; sub: string; aspect: '16:9' | '9:16' | '1:1'; music: string; vol: number; subs: boolean; /** thick white-edged film subtitles */ bold?: boolean; /** many quick shots without title and fades, see reel.ts */ reel?: boolean; /** the name beside a person who speaks for the first time */ cards?: boolean; sfx: boolean; four: string; narr: string; narrEl?: string; rate: number; cast: Actor[]; scenes: Scene[] }
export interface Saved { film: Film; pic: string }

export const ANIMALS: Record<string, string> = Object.fromEntries(Object.entries(BEASTS).map(([k, b]) => [k, b.t])), BIRDS = Object.keys(BEASTS).filter((k) => BEASTS[k].form === 'bird');
export const MOVES_A: Record<string, string> = { stand: 'ನಿಂತಿರು', walk: 'ನಡಿಗೆ', run: 'ಓಟ', eat: 'ತಿನ್ನು', sit: 'ಕುಳಿತಿರು', sleep: 'ಮಲಗು', jump: 'ಜಿಗಿತ', fly: 'ಹಾರಾಟ', wave: 'ಕಾಲು, ಸೊಂಡಿಲು ಎತ್ತು', namaste: 'ನಮಸ್ಕಾರ', sad: 'ತಲೆ ತಗ್ಗಿಸು' };
export const COATS: Record<string, string> = { '': 'ಸಹಜ', '#ece6dc': 'ಬಿಳಿ', '#25211f': 'ಕಪ್ಪು', '#7a4a28': 'ಕಂದು', '#8a8782': 'ಬೂದು', '#d9a24a': 'ಹೊನ್ನು' };
export const CAMS: Record<string, string> = { auto: 'ತಾನಾಗಿ', wide: 'ದೂರದಿಂದ', mid: 'ಅರ್ಧ ದೇಹ', close: 'ಹತ್ತಿರ (ಮುಖ)', over: 'ಭುಜದ ಹಿಂದಿನಿಂದ', follow: 'ಜೊತೆಗೆ ಸಾಗು', low: 'ಕೆಳಗಿನಿಂದ', high: 'ಮೇಲಿನಿಂದ', orbit: 'ಸುತ್ತ ತಿರುಗು', push: 'ನಿಧಾನವಾಗಿ ಹತ್ತಿರ', own: 'ನಾನು ಇಟ್ಟ ಜಾಗ' };
export const EMO: Record<string, string> = { calm: 'ಶಾಂತ', happy: 'ಸಂತೋಷ', sad: 'ದುಃಖ', angry: 'ಕೋಪ', scared: 'ಭಯ', wow: 'ಆಶ್ಚರ್ಯ' };
export const HATS: Record<string, string> = { none: 'ಇಲ್ಲ', crown: 'ಕಿರೀಟ', horns: 'ಕೊಂಬು' };
export const VOICES: Record<string, string> = { 'kn+m3': 'ಗಂಡು', 'kn+m1': 'ಗಂಡು 2', 'kn+m7': 'ಗಡಸು ಗಂಡು', 'kn+f2': 'ಹೆಣ್ಣು', 'kn+f3': 'ಹೆಣ್ಣು 2', 'kn+f4': 'ಮಗು' };
export const MUSIC: Record<string, string> = { auto: 'ಭಾವನೆಗೆ ತಕ್ಕಂತೆ', calm: 'ಶಾಂತ', happy: 'ಸಂತೋಷ', sad: 'ದುಃಖ', scared: 'ಭಯ', war: 'ಯುದ್ಧ', horror: 'ಭಯಾನಕ', suspense: 'ಕುತೂಹಲ', comedy: 'ಹಾಸ್ಯ', love: 'ಪ್ರೇಮ', devotion: 'ಭಕ್ತಿ', folk: 'ಜಾನಪದ', none: 'ಬೇಡ' };
export const FACE_OF: Record<string, string> = { calm: 'none', happy: 'smile', sad: 'sad', angry: 'angry', scared: 'fear', wow: 'surprise' };
export const movesOf = (a: Actor): Record<string, string> => ({ ...(a.kind === 'man' ? MOVES : Object.fromEntries(Object.entries(MOVES_A).filter(([k]) => k !== 'fly' || BIRDS.includes(a.ref)))), ...myMoves(a) });

/* ---------- kept in this browser ---------- */
const K = 'zkmap-film3d-v1';
export function films(): Saved[] { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.film?.id && Array.isArray(x.film.scenes)).map((x) => ({ film: fix(x.film), pic: /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.pic) ? x.pic : '' })) : []; } catch { return []; } }
export function keep(l: Saved[]) { try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch { return false; } }
/** a person or animal read from a file */
export function fixActor(a: any): Actor {
  const num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d), one = (x: unknown, l: object, d: string) => (typeof x === 'string' && Object.hasOwn(l, x) ? x : d), str = (x: unknown, n: number) => String(x ?? '').slice(0, n), key = (x: unknown) => (typeof x === 'string' && /^[\w:-]{1,60}$/.test(x) ? x : uid());
  return { id: key(a.id), name: str(a.name, 40), kind: a.kind === 'animal' ? 'animal' : 'man', ref: a.kind === 'animal' ? one(a.ref, ANIMALS, 'dog') : str(a.ref, 40), spec: a.kind === 'animal' ? undefined : clean(a.spec || { id: uid() }), voice: one(a.voice, VOICES, 'kn+m3'), pitch: num(a.pitch, 0, 99, 40), el: a.el ? str(a.el, 60) : undefined, coat: a.coat && Object.hasOwn(COATS, a.coat) ? a.coat : undefined, hat: one(a.hat, HATS, 'none'), size: num(a.size, 0.3, 4, 1) };
}
/** a film read from a file or an older version: unknown values are replaced by known ones */
export function fix(o: any): Film {
  const num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d), one = (x: unknown, l: object, d: string) => (typeof x === 'string' && Object.hasOwn(l, x) ? x : d), str = (x: unknown, n: number) => String(x ?? '').slice(0, n), list = (x: unknown): any[] => (Array.isArray(x) ? x.filter((y) => y && typeof y === 'object') : []), key = (x: unknown) => (typeof x === 'string' && /^[\w:-]{1,60}$/.test(x) ? x : uid());
  const cast: Actor[] = list(o.cast).map(fixActor), ids = new Set(cast.map((a) => a.id));
  const pt = (v: any) => list([v])[0] && [v.p, v.t].every((q: unknown) => Array.isArray(q) && q.length === 3 && q.every((n) => typeof n === 'number' && isFinite(n)));
  const scenes: Scene[] = list(o.scenes).map((s): Scene => ({ id: key(s.id), ask: s.ask ? str(s.ask, 160) : undefined, ways: list(s.ways).slice(0, 4).map((w) => ({ t: str(w.t, 80), to: str(w.to, 60) })), next: s.next ? str(s.next, 60) : undefined, place: one(s.place, PLACES, 'village'), time: one(s.time, TIMES, 'day'), weather: one(s.weather, WEATHER, 'none'), on: list(s.on).filter((q) => ids.has(q.id)).map((q) => ({ id: q.id, x: num(q.x, -60, 60, 0), z: num(q.z, -60, 60, 0), rot: typeof q.rot === 'number' ? num(q.rot, -7, 7, 0) : null })), props: list(s.props).map((q) => ({ id: key(q.id), kind: one(q.kind, PROPS, 'rock'), x: num(q.x, -90, 90, 0), z: num(q.z, -90, 90, 0), rot: num(q.rot, -7, 7, 0), size: num(q.size, 0.2, 5, 1) })),
    shots: list(s.shots).map((q): Shot => ({ id: key(q.id), text: str(q.text, 2000), who: ids.has(q.who) ? q.who : '', emo: one(q.emo, EMO, 'calm'), secs: num(q.secs, 0, 120, 0), cam: one(q.cam, CAMS, 'auto') === 'own' && !pt(q.view) ? 'auto' : one(q.cam, CAMS, 'auto'), view: pt(q.view) ? { p: q.view.p, t: q.view.t } : undefined, own: !!q.own, src: q.src ? str(q.src, 80) : undefined, jolt: q.jolt && q.jolt !== 'none' ? one(q.jolt, JOLTS, 'none') : undefined, acts: Object.fromEntries(Object.entries((q.acts || {}) as Record<string, any>).filter(([k, a]) => ids.has(k) && a).map(([k, a]) => [k, { move: typeof a.move === 'string' && /^my:[\w-]{1,40}$/.test(a.move) ? a.move : one(a.move, { ...MOVES, ...MOVES_A }, 'stand'), feel: one(a.feel, FEEL, 'none'), ...(a.hold && Object.hasOwn(HOLDS, a.hold) && a.hold !== 'none' ? { hold: a.hold } : {}), ...(typeof a.x === 'number' && typeof a.z === 'number' ? { x: num(a.x, -60, 60, 0), z: num(a.z, -60, 60, 0) } : {}) }])) })) }));
  const there = new Set(['end', ...scenes.map((s) => s.id)]); scenes.forEach((s) => { s.ways = s.ways!.filter((w) => there.has(w.to)); if (!s.ways.length) s.ways = undefined; if (s.next && !there.has(s.next)) s.next = undefined; if (!s.shots.length) s.shots.push(shot()); }); return { genre: Object.hasOwn(GENRES, o.genre) ? o.genre : undefined, grade: o.grade !== 'none' && Object.hasOwn(GRADES, o.grade) ? o.grade : undefined, id: key(o.id), title: str(o.title, 80), sub: str(o.sub, 120), aspect: ['16:9', '9:16', '1:1'].includes(o.aspect) ? o.aspect : '16:9', music: one(o.music, MUSIC, 'auto'), vol: num(o.vol, 0, 100, 50), subs: o.subs !== false, bold: o.bold ? true : undefined, cards: o.cards ? true : undefined, reel: o.reel ? true : undefined, sfx: o.sfx !== false, four: one(o.four, LEVELS, 'none'), narr: one(o.narr, { ...VOICES, none: 1 }, 'kn+f2'), narrEl: o.narrEl ? str(o.narrEl, 60) : undefined, rate: num(o.rate, 80, 220, 135), cast, scenes };
}
export const shot = (o: Partial<Shot> = {}): Shot => ({ id: uid(), text: '', who: '', emo: 'calm', secs: 0, cam: 'auto', acts: {}, ...o });
export const scene = (o: Partial<Scene> = {}): Scene => ({ id: uid(), place: 'village', time: 'day', weather: 'none', on: [], props: [], shots: [shot()], ...o });
export const film = (o: Partial<Film> = {}): Film => ({ id: uid(), title: '', sub: '', aspect: '16:9', music: 'auto', vol: 50, subs: true, sfx: true, four: 'soft', narr: 'kn+f2', rate: 135, cast: [], scenes: [scene()], ...o });

/* ---------- who plays whom ---------- */
/** strong jaw, narrow eyes, thin lips */
const OFFICER: Record<string, number> = { jaw: 0.8, chinWide: 0.6, cheekBone: 0.5, lipFull: -0.5, eyeSize: -0.35, noseWidth: 0.25 };
const LOOKS: Record<string, Partial<Spec> & { hat?: string; size?: number }> = {
  man: { age: 34, outfit: 'panche' }, woman: { sex: 1, age: 32, outfit: 'saree', hair: 'bun', extras: ['bindi', 'necklace', 'earrings', 'bangles', 'flowers'] }, boy: { age: 10, outfit: 'school', beard: 'none' }, girl: { sex: 1, age: 10, outfit: 'frock', hair: 'ponytail01', extras: ['bindi'] }, baby: { sex: 0, age: 5, height: -0.6, weight: 0.25, outfit: 'tee', hair: 'short04', beard: 'none', skin: 0.36, size: 0.6, face: { faceFat: 0, cheek: 0.1, eyeSize: 0.7, faceLong: -0.4, noseWidth: -0.4 }, cloth: { tee: { color: '#f0c247' }, jeans: { color: '#7fb2c9' } } },
  farmer: { age: 45, skin: 0.68, beard: 'tache2', outfit: 'raitha', extras: ['turban'] }, king: { age: 46, outfit: 'kurta', beard: 'tache2', hair: 'short01', hat: 'crown', extras: ['tilaka'], cloth: { kurta: { color: '#7d1430', edge: '#e0b040', print: 'butta' }, pyjama: { color: '#e9cf8a', print: 'plain' } } }, queen: { sex: 1, age: 38, outfit: 'saree', hair: 'bun', hat: 'crown', extras: ['bindi', 'necklace', 'earrings', 'bangles', 'flowers'], cloth: { saree: { color: '#7a1466', edge: '#e6b93c', print: 'butta' }, blouse: { color: '#c08a1c', edge: '#e6b93c', print: 'plain' } } },
  prince: { age: 21, outfit: 'kurta', beard: 'none', hat: 'crown', cloth: { kurta: { color: '#1d3f8a', edge: '#e0b040', print: 'butta' }, pyjama: { color: '#efe6d0', print: 'plain' } } }, princess: { sex: 1, age: 19, outfit: 'langa', hair: 'long01', hat: 'crown', extras: ['bindi', 'necklace', 'earrings', 'bangles', 'flowers'] }, minister: { age: 56, outfit: 'kurta', beard: 'beard1', hairColor: '#8d877e', extras: ['turban', 'tilaka'], cloth: { kurta: { color: '#2f5b46', edge: '#d9b45a', print: 'plain' } } },
  soldier: { age: 29, outfit: 'kurta', muscle: 0.5, beard: 'tache2', extras: ['turban'], cloth: { kurta: { color: '#8a2b1c', edge: '#caa24a', print: 'plain' }, pyjama: { color: '#3a2a22', print: 'plain' }, turban: { color: '#8a2b1c', edge: '#caa24a', print: 'plain' } } }, grandpa: { age: 76, outfit: 'panche', beard: 'beard2', hair: 'short04', hairColor: '#d6d3cd', extras: ['vibhuti'] }, grandma: { sex: 1, age: 74, outfit: 'saree', hair: 'bun', hairColor: '#c9c5be', extras: ['bindi', 'necklace', 'bangles'], face: { faceFat: 0.4, jaw: -0.5, chinWide: -0.4, eyeSize: 0.35, cheekBone: 0.2, noseWidth: -0.2, lipFull: 0.3 } },
  sage: { age: 72, outfit: 'panche', beard: 'beard2', hair: 'short01', hairColor: '#d9d5cc', extras: ['vibhuti'], cloth: { shirt: { color: '#d9762a', print: 'plain' }, panche: { color: '#dd7d2c', edge: '#b5531a', print: 'plain' } } }, merchant: { age: 50, weight: 0.5, outfit: 'kurta', beard: 'tache2', extras: ['turban'] }, teacher: { age: 41, outfit: 'jeans', feet: 'shoes', beard: 'tache1', cloth: { shirt: { color: '#e6ebf0', print: 'stripes' } } }, teacherF: { sex: 1, age: 36, outfit: 'saree', hair: 'bun', extras: ['bindi', 'earrings'], cloth: { saree: { color: '#2f6c8a', edge: '#e0c070', print: 'plain' } } },
  officer: { age: 50, toon: undefined, skin: 0.3, race: [0.6, 0.35, 0.05], muscle: 0.8, weight: 0.1, height: 0.4, brows: 1, lips: 0, hair: 'swept', hairColor: '#17130f', beard: 'none', outfit: 'officer', feet: 'shoes', grey: 0.7, lines: 0.8, face: OFFICER },
  general: { age: 63, toon: undefined, skin: 0.26, race: [0.85, 0.1, 0.05], muscle: 0.6, weight: 0.4, height: 0.4, brows: 1, lips: 0, hair: 'swept', hairColor: '#a9a7a2', beard: 'none', outfit: 'officer', feet: 'shoes', lines: 1, face: { ...OFFICER, faceWide: 0.5, faceFat: 0.35 }, cloth: { officer: { color: '#2b2620', edge: '#b08d50' }, inner: { color: '#3a3730' } } },
  pilot: { age: 34, toon: undefined, skin: 0.32, race: [0.55, 0.4, 0.05], muscle: 0.5, height: 0.3, brows: 1, lips: 0, hair: 'swept', hairColor: '#120f0d', beard: 'none', outfit: 'officer', feet: 'shoes', lines: 0.35, face: { ...OFFICER, jaw: 0.5, faceWide: 0 }, cloth: { officer: { color: '#23272d', edge: '#8a9099' }, inner: { color: '#4a1a1e' } } },
  business: BUSINESS, doctor: { age: 42, outfit: 'suit', feet: 'shoes', beard: 'none' }, police: { age: 36, outfit: 'jeans', feet: 'shoes', beard: 'tache2', cloth: { shirt: { color: '#a58a55', print: 'plain' }, jeans: { color: '#a58a55' } } }, thief: { age: 31, outfit: 'tee', beard: 'stubble', cloth: { tee: { color: '#23252b' } } }, demon: { age: 44, skin: 0.95, muscle: 1, weight: 0.4, height: 1, outfit: 'raitha', beard: 'tache2', hair: 'afro01', hat: 'horns', size: 1.35, cloth: { shirt: { color: '#3b1016', print: 'plain' }, panche: { color: '#5c1a1a', edge: '#caa24a', print: 'plain' } } }
};
export const PARTS: Record<string, string> = { man: 'ಗಂಡಸು', woman: 'ಹೆಂಗಸು', boy: 'ಹುಡುಗ', girl: 'ಹುಡುಗಿ', baby: 'ಮಗು (ಅಂಬೆಗಾಲು)', farmer: 'ರೈತ', grandpa: 'ಅಜ್ಜ', grandma: 'ಅಜ್ಜಿ', king: 'ರಾಜ', queen: 'ರಾಣಿ', prince: 'ರಾಜಕುಮಾರ', princess: 'ರಾಜಕುಮಾರಿ', minister: 'ಮಂತ್ರಿ', soldier: 'ಸೈನಿಕ', officer: 'ಸೇನಾಧಿಕಾರಿ (ಸಿನಿಮಾ ರೂಪ)', general: 'ಹಿರಿಯ ಸೇನಾಪತಿ (ಸಿನಿಮಾ ರೂಪ)', pilot: 'ವಿಮಾನ ಚಾಲಕ (ಸಿನಿಮಾ ರೂಪ)', sage: 'ಗುರು / ಋಷಿ', merchant: 'ವ್ಯಾಪಾರಿ', teacher: 'ಶಿಕ್ಷಕ', teacherF: 'ಶಿಕ್ಷಕಿ', business: 'ಉದ್ಯಮಿ', doctor: 'ವೈದ್ಯ', police: 'ಪೊಲೀಸ್', thief: 'ಕಳ್ಳ', demon: 'ರಾಕ್ಷಸ' };
/** films keep the size of these small ones as a larger number, see scaleOf */
const BIG: Record<string, number> = { mouse: 2.6, crow: 1.5, parrot: 1.8, rabbit: 1.7, turtle: 1.8, cat: 1.25 };
const mixed = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (n: number) => { h = (Math.imul(h, 1103515245) + 12345) | 0; return ((h >>> 8) % 1000) / 1000 * n; }; };
/** a person for a part: a saved 3D character with the same name, else one made from the part */
export function casting(name: string, kind: string, cloth?: string): { spec: Spec; hat: string; size: number; saved: boolean } {
  const n = name.trim().toLowerCase().replace(/[ಾಿೀುೂೆೇೊೋ]$/, ''), mine = n.length > 1 ? all().find((p) => { const m = p.spec.name.trim().toLowerCase(); return m && (m === name.trim().toLowerCase() || m.replace(/[ಾಿೀುೂೆೇೊೋ]$/, '') === n); }) : undefined; const L = LOOKS[kind] || LOOKS.man; if (mine) return { spec: mine.spec, hat: L.hat || 'none', size: L.size || 1, saved: true };
  const { hat = 'none', size = 1, ...look } = L, r = mixed(name + kind), f = (look.sex || 0) > 0.5, face: Record<string, number> = {}; for (const k of ['faceWide', 'faceLong', 'noseWidth', 'noseLong', 'eyeSize', 'jaw', 'cheekBone', 'mouthWide', 'chinLong', 'faceFat']) face[k] = Math.round((r(1) - 0.5) * (f ? 60 : 90)) / 100;
  for (const [k, x] of Object.entries(INDIAN)) face[k] = Math.round(((face[k] || 0) + x) * 100) / 100; const grown = (look.age || 30) > 21, weight = look.weight ?? (grown ? Math.round((r(0.5) - 0.12 + ((look.age || 30) > 38 ? 0.08 : 0)) * 100) / 100 : 0);
  const slot: Record<string, string> = { panche: 'shirt', raitha: 'shirt', saree: 'saree', frock: 'frock', langa: 'langa', kurta: 'kurta', jeans: 'shirt', tee: 'tee' }, main = slot[look.outfit || '']; const own = look.cloth || (cloth && main ? { [main]: { color: cloth, edge: '#d4a02c', print: f ? 'butta' : 'plain' } } : {});
  return { spec: blank({ name, toon: true, skin: 0.43 + r(0.27), beard: f || (look.age || 30) < 15 ? 'none' : 'tache1', brows: f ? 3 : 1, lips: f ? 0.3 : 0.08, ...look, weight, extras: (look.extras || []).filter((e) => Object.hasOwn(EXTRAS, e)), face: look.face || face, cloth: own }), hat, size, saved: false };
}
export function actorOf(name: string, kind: string, o: { voice?: string; pitch?: number; el?: string; cloth?: string } = {}): Actor {
  if (Object.hasOwn(ANIMALS, kind)) return { id: uid(), name, kind: 'animal', ref: kind, voice: o.voice || BEASTS[kind].voice, pitch: o.pitch ?? BEASTS[kind].pitch, el: o.el, size: BIG[kind] || 1 };
  const c = casting(name, kind, o.cloth), kid = c.spec.age < 15, f = c.spec.sex > 0.5; return { id: uid(), name, kind: 'man', ref: c.saved ? c.spec.id : '', spec: c.spec, hat: c.hat, size: c.size, voice: o.voice || (kid ? 'kn+f4' : f ? 'kn+f2' : 'kn+m3'), pitch: o.pitch ?? (kid ? 75 : f ? 56 : c.spec.age > 60 ? 26 : 38), el: o.el };
}
/** everybody in the film drawn in one way */
export const styled = (f: Film, k: Style): Film => ({ ...f, cast: f.cast.map((a) => (a.spec ? { ...a, spec: { ...a.spec, ...flags(k) } } : a)) });
export const styleOf = (f: Film): Style | 'both' => { const l = f.cast.filter((a) => a.spec).map((a) => styleIs(a.spec!)); return !l.length ? 'toon' : l.every((k) => k === l[0]) ? l[0] : 'both'; };
/** how much the body made in beast.ts or human.ts is scaled */
export const scaleOf = (a: Actor) => (a.kind === 'man' ? a.size : a.size / (BIG[a.ref] || 1));
/** a baby sits and crawls where others stand and walk */
export const baby = (a: Actor) => a.kind === 'man' && !!a.spec && a.spec.age <= 5 && a.size <= 0.7;
/** half the room an actor needs, in metres */
export const wide = (a: Actor) => (a.kind === 'man' ? 0.5 * a.size : Math.max(0.2, girth({ kind: a.ref, size: scaleOf(a), color: '' })));
/** places people side by side, the first in the middle */
export function line(cast: Actor[], ids: string[], inside: boolean): Spot[] {
  const w = ids.map((id) => wide(cast.find((a) => a.id === id)!)), gap = ids.length > 4 ? 0.22 : 0.38, total = w.reduce((s, x) => s + 2 * x, 0) + gap * (ids.length - 1), k = inside ? Math.min(1, 6.4 / total) : 1; let x = -total / 2; return ids.map((id, i) => { x += w[i]; const s = { id, x: +(x * k).toFixed(2), z: +(ids.length > 2 ? 0.55 * Math.abs((i / (ids.length - 1)) * 2 - 1) ** 1.5 - 0.1 : 0).toFixed(2), rot: null }; x += w[i] + gap; return s; });
}

interface Told { title: string; sub?: string; key?: string; el?: string; narr?: string; rate?: number; aspect?: string; music?: string; musicVol?: number; subs?: boolean; sfx?: boolean; chars: { id: string; name: string; kind: string; voice: string; pitch: number; cloth?: string; el?: string }[]; scenes: { bg: string; time: string; fx: string; dur?: number; beats: { id?: string; text: string; speaker: string | null; focus?: string | null; cast: string[]; emo: string; act?: string }[] }[] }
/** animals of the film that the story reader does not know, it takes them for people */
const MORE: Record<string, string> = { ಚಿರತೆ: 'leopard', ತೋಳ: 'wolf', ಮೇಕೆ: 'goat', ಆಡು: 'goat', ಎತ್ತು: 'bull', ಹೋರಿ: 'bull', ಕೋಳಿ: 'hen' };
/** places that only the 3D films have */
const FAR: [string, RegExp][] = [['command', /ನಿಯಂತ್ರಣ ಕೊಠಡಿ|ಕಂಟ್ರೋಲ್ ರೂ|control room|command (room|cent)/i], ['space', /ಬಾಹ್ಯಾಕಾಶ|ಅಂತರಿಕ್ಷ|\bspace\b/i], ['kitchen', /ಅಡುಗೆ ?ಮನೆ|kitchen/i], ['hall', /ಹಾಲ್|living room/i]], far = (s: string, l: [string, RegExp][]) => l.find(([, r]) => r.test(s))?.[0];
/** a scene goes on in another place when the story names it or its work needs it */
function split(s: Told['scenes'][number]): Told['scenes'] {
  const out: Told['scenes'] = []; let bg = s.bg; if (far(s.beats.map((b) => b.text).join(' '), FAR)) return [s];
  for (const b of s.beats) { const to = (!b.speaker && placeOf(b.text, bg)) || bg; if (!out.length || to !== bg) out.push({ ...s, bg: to, beats: [] }); bg = to; out[out.length - 1].beats.push(b); } return out;
}
/** a story (from the AI Story Studio or typed) becomes a film: cast, places, positions, moves */
export function fromStory(P: Told): Film {
  const cast: Actor[] = [], who = new Map<string, string>(); for (const c of P.chars) { const beast = c.kind === 'tiger' && /ಚಿರತೆ/.test(c.name) ? 'leopard' : c.kind === 'fox' && /ತೋಳ/.test(c.name) ? 'wolf' : MORE[c.name.trim()], a = actorOf(c.name, beast || c.kind, MORE[c.name.trim()] ? { el: c.el } : c); cast.push(a); who.set(c.id, a.id); }
  const scenes = P.scenes.filter((s) => s.beats.length).flatMap(split).map((s0): Scene => {
    const s = { ...s0, bg: far(s0.beats.map((b) => b.text).join(' '), FAR) || s0.bg };
    const ids: string[] = []; for (const b of s.beats) for (const c of [...b.cast, b.speaker || '']) { const id = who.get(c); if (id && !ids.includes(id)) ids.push(id); } ids.splice(8);
    const inside = INSIDE.includes(s.bg), on = line(cast, ids, inside), home = new Map(on.map((o) => [o.id, { x: o.x, z: o.z }])), at = new Map<string, { x: number; z: number }>(), first = new Map<string, number>(); s.beats.forEach((b, i) => [...b.cast, b.speaker || ''].forEach((c) => { const id = who.get(c); if (id && !first.has(id)) first.set(id, i); }));
    const shots = s.beats.map((b, i) => {
      const acts: Shot['acts'] = {}, speaker = who.get(b.speaker || '') || '', lead = who.get(b.focus || '') || speaker, feel = FACE_OF[b.emo] || 'none';
      for (const o of on) { const f = first.get(o.id)!; if (f !== i || f === 0 || inside) continue; const w = cast.find((q) => q.id === o.id)!, way = w.kind === 'animal' ? (BIRDS.includes(w.ref) ? 'fly' : speedOf(w, 'walk') < 0.8 ? 'run' : 'walk') : 'walk', h = home.get(o.id)!.x; o.x = +(h + (h < 0 ? -1 : 1) * Math.max(1, Math.min(10 - Math.abs(h), speedOf(w, way) * 7))).toFixed(2); /* a turtle starts near, or we wait a minute for it */ o.z = -1.5; at.set(o.id, home.get(o.id)!); acts[o.id] = { move: way, feel: 'none', ...home.get(o.id)! }; } // walks into the scene when first named
      if (lead) { const a = acts[lead], act = b.act || 'stand', o = on.find((q) => q.id === lead)!; if (act === 'walk' || act === 'run') { if (a) a.move = act; else if (i === 0) { const h = home.get(lead)!, d = (h.x <= 0 ? -1 : 1) * (act === 'run' ? 6 : inside ? 1.2 : 3.4); o.x = Math.max(inside ? -3.4 : -60, Math.min(inside ? 3.4 : 60, h.x + d)); acts[lead] = { move: act, feel, ...h }; at.set(lead, h); } else { const h = home.get(lead)!, p = at.get(lead) || h, out = p.z < h.z + 0.6; const t = { x: +(h.x * (out ? 1.15 : 1)).toFixed(2), z: +(out ? h.z + (inside ? 1 : 1.7) : h.z).toFixed(2) }; acts[lead] = { move: act, feel, ...t }; at.set(lead, t); } } else if (a) a.feel = feel; else acts[lead] = { move: act === 'stand' && b.emo === 'sad' && !speaker ? 'sad' : act, feel }; const A = cast.find((x) => x.id === lead)!; if (A.kind === 'animal' && !Object.hasOwn(MOVES_A, acts[lead].move)) acts[lead].move = 'jump'; }
      if (b.act === 'dance') for (const c of b.cast) { const id = who.get(c)!; if (id && !acts[id]?.x) acts[id] = { move: cast.find((x) => x.id === id)!.kind === 'man' ? 'dance' : 'jump', feel: 'smile' }; }
      const named = (t: string) => cast.filter((a) => a.name && t.includes(a.name)).map((a) => a.id); const job = b.speaker ? {} : toldOf(b.text), men = (l: string[]) => l.filter((id) => cast.find((x) => x.id === id)?.kind === 'man' && on.some((o) => o.id === id));
      for (const id of men([...new Set([lead, ...(job.all ? (named(b.text).length > 1 ? named(b.text) : b.cast.map((c) => who.get(c) || '')) : [])])])) { const a = acts[id], small = baby(cast.find((x) => x.id === id)!); if (job.move && !small) { if (a?.x !== undefined && first.get(id) === i) Object.assign(on.find((o) => o.id === id)!, home.get(id)!); /* already at work when we meet them */ acts[id] = { move: job.move, feel: /cheer|clap/.test(job.move) ? 'smile' : a?.feel && a.feel !== 'none' ? a.feel : job.move === 'drum' ? 'smile' : job.move === 'cry' ? 'sad' : job.move === 'afraid' ? 'fear' : /sword|spear|punch/.test(job.move) ? 'angry' : 'none', ...(job.hold ? { hold: job.hold } : {}) }; } else if (job.hold && !small) (acts[id] ||= { move: 'stand', feel: 'none' }).hold = job.hold; }
      return shot({ text: b.text, who: speaker, emo: b.emo in EMO ? b.emo : 'calm', acts, src: P.key && b.id ? `${P.key}:o:${b.id}` : undefined });
    });
    const held = s.dur || 0; if (held > 0 && shots.length === 1) shots[0].secs = held; return { id: uid(), place: Object.hasOwn(PLACES, s.bg) ? s.bg : 'village', time: Object.hasOwn(TIMES, s.time) ? s.time : 'day', weather: ({ rain: 'rain', storm: 'storm', wind: 'wind', snow: 'snow' } as Record<string, string>)[s.fx] || 'none', on, props: s.fx === 'fire' ? [{ id: uid(), kind: 'fire', x: inside ? 2.6 : 3.4, z: -1.6, rot: 0, size: 1 }] : [], shots };
  });
  const cine = cast.some((a) => a.spec?.outfit === 'officer'); /* one look for everybody in the film */ if (cine) for (const a of cast) if (a.spec) a.spec = { ...a.spec, toon: undefined };
  return fix(film({ bold: cine, cards: cine, title: P.title || 'ಹೊಸ 3D film', sub: P.sub || '', aspect: P.aspect === '9:16' ? '9:16' : '16:9', music: P.music || 'auto', vol: P.musicVol ?? 50, subs: P.subs !== false, sfx: P.sfx !== false, narr: P.narr || 'kn+f2', narrEl: P.el, rate: P.rate || 135, cast, scenes: scenes.length ? scenes : [scene()] }));
}

/* ---------- time ---------- */
export interface Clip { data: Float32Array; sr: number; own?: boolean }
export interface Item { si: number; ki: number; scene: Scene; shot: Shot; t: number; d: number; lead: number; say: number; clip?: Clip; env?: number[]; beat: { emo: string } }
export interface Line { items: Item[]; spans: { a: number; b: number; fx: string; time: string; bg: string }[]; total: number }
export const speedOf = (a: Actor, move: string) => (a.kind === 'man' && (move === 'crawl' || baby(a)) ? 0.7 * Math.sqrt(a.size) : a.kind === 'man' ? (move === 'run' ? 3.0 : 1.2) * (a.spec && a.spec.age < 13 ? 0.78 : 1) * (a.spec?.toon ? 0.6 : 1) * Math.sqrt(a.size) : beastPace({ kind: a.ref, size: scaleOf(a), color: '' }, move));
export function where(s: Scene, id: string, ki: number) { const o = s.on.find((q) => q.id === id); if (!o) return null; let x = o.x, z = o.z; for (let j = 0; j < ki; j++) { const a = s.shots[j]?.acts[id]; if (a?.x !== undefined) { x = a.x; z = a.z!; } } return { x, z }; }
/** seconds an actor needs to reach the place of this line */
export function walkTime(f: Film, s: Scene, id: string, ki: number) { const a = s.shots[ki]?.acts[id], p = where(s, id, ki), who = f.cast.find((c) => c.id === id); if (!a || a.x === undefined || !p || !who) return 0; return Math.hypot(a.x - p.x, a.z! - p.z) / speedOf(who, a.move); }
export function timeline(f: Film, clips?: Map<string, Clip>, env?: (c: Clip) => number[]): Line {
  const items: Item[] = [], spans: Line['spans'] = []; let t = 0;
  f.scenes.forEach((s, si) => { const a = t; s.shots.forEach((q, ki) => { const clip = clips?.get(q.id), silent = !q.text.trim() || (!q.who && f.narr === 'none' && !clip), say = clip ? clip.data.length / clip.sr : silent ? 0 : Math.max(1.4, q.text.length * 0.085), lead = (ki ? 0.3 : 0.9) + (si + ki === 0 && f.title ? 2.6 : 0), tail = q.who ? 0.4 : 0.55; if (f.reel) { const l = silent ? 0 : 0.18, d = Math.max(silent ? q.secs || 1.7 : l + say + 0.22, q.secs) + (si === f.scenes.length - 1 && ki === s.shots.length - 1 ? 0.5 : 0); items.push({ si, ki, scene: s, shot: q, t, d, lead: l, say, clip, env: clip && env ? env(clip) : undefined, beat: { emo: q.emo } }); t += d; return; } let d = lead + say + tail; if (silent) d = lead + 2.6; for (const o of s.on) { const own = myMove(q.acts[o.id]?.move || ''); d = Math.max(d, walkTime(f, s, o.id, ki) + 0.45, own ? total(own) : 0); } d = Math.max(d, q.secs) + (ki === s.shots.length - 1 ? 0.6 : 0); items.push({ si, ki, scene: s, shot: q, t, d, lead, say, clip, env: clip && env ? env(clip) : undefined, beat: { emo: q.emo } }); t += d; }); spans.push({ a, b: t, fx: s.weather, time: s.time, bg: s.place }); });
  return { items, spans, total: t };
}

/* ---------- the mouth follows the written sounds and the loudness of the voice ---------- */
type Sound = [string, number]; const VOW: Record<string, Sound> = { 'ಅ': ['aa', 1], 'ಆ': ['aa', 1.5], 'ಇ': ['ee', 1], 'ಈ': ['ee', 1.5], 'ಉ': ['oo', 1], 'ಊ': ['oo', 1.5], 'ಋ': ['oo', 1], 'ಎ': ['ee', 1], 'ಏ': ['ee', 1.5], 'ಐ': ['ee', 1.5], 'ಒ': ['oh', 1], 'ಓ': ['oh', 1.5], 'ಔ': ['oh', 1.5], 'ಾ': ['aa', 1.5], 'ಿ': ['ee', 1], 'ೀ': ['ee', 1.5], 'ು': ['oo', 1], 'ೂ': ['oo', 1.5], 'ೃ': ['oo', 1], 'ೆ': ['ee', 1], 'ೇ': ['ee', 1.5], 'ೈ': ['ee', 1.5], 'ೊ': ['oh', 1], 'ೋ': ['oh', 1.5], 'ೌ': ['oh', 1.5], a: ['aa', 1], e: ['ee', 1], i: ['ee', 1], o: ['oh', 1], u: ['oo', 1], y: ['ee', 0.5] };
export function sounds(text: string): Sound[] {
  const o: Sound[] = [], t = [...text.toLowerCase().normalize('NFC')]; t.forEach((c, i) => {
    if (/[ಕ-ಹ]/.test(c)) { if (/[ಪಫಬಭಮ]/.test(c)) o.push(['mm', 0.55]); else if (c === 'ವ') o.push(['ff', 0.45]); else o.push(['', 0.35]); const n = t[i + 1] || ''; if (n !== '್' && !VOW[n]) o.push(['aa', 0.9]); } else if (VOW[c]) o.push(VOW[c]); else if (c === 'ಂ') o.push(['mm', 0.4]); else if (/[pbm]/.test(c)) o.push(['mm', 0.55]); else if (/[fvw]/.test(c)) o.push(['ff', 0.45]); else if (/[a-z]/.test(c)) o.push(['', 0.3]); else if (/[,;:]/.test(c)) o.push(['', 1.6]); else if (/[.!?।]/.test(c)) o.push(['', 2.4]); else if (/\s/.test(c)) o.push(['', 0.25]);
  }); while (o.length && !o[o.length - 1][0]) o.pop(); return o.length ? o : [['aa', 1]];
}
const heard = new Map<string, { s: Sound[]; at: number[]; sum: number }>();
/** weights of the mouth shapes u seconds into a line that lasts say seconds */
export function mouth(text: string, u: number, say: number, env?: number[]): Record<string, number> {
  if (u < 0 || u > say) return {}; let h = heard.get(text); if (!h) { const s = sounds(text), at: number[] = []; let sum = 0; for (const [, w] of s) { at.push(sum); sum += w; } h = { s, at, sum }; heard.set(text, h); if (heard.size > 400) heard.delete(heard.keys().next().value!); }
  const p = u / say * h.sum, half = Math.max(0.35, 0.05 / say * h.sum), o: Record<string, number> = {}; for (let i = 0; i < h.s.length; i++) { const [k, w] = h.s[i], a = h.at[i]; if (a > p + half) break; const g = Math.min(a + w, p + half) - Math.max(a, p - half); if (g > 0 && k) o[k] = (o[k] || 0) + g / (2 * half); }
  const i = u * 24, e = env ? (env[Math.floor(i)] || 0) * (1 - i % 1) + (env[Math.floor(i) + 1] || 0) * (i % 1) : 0.75, loud = e < 0.05 ? e * 6 : 0.38 + 0.62 * Math.min(1, e); for (const k in o) o[k] *= k === 'mm' || k === 'ff' ? 0.9 : loud; return o;
}
