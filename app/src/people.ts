// The saved 3D characters: kept in this browser, and part of the project backup.
import { BEARD, EXTRAS, EYES, HAIR, OUTFITS, PRINTS, type Paint, type Spec } from './human';
export interface Person { spec: Spec; pic: string }
const K = 'zkmap-people-v1';
export function all(): Person[] { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.spec?.id).map((x) => ({ spec: clean(x.spec), pic: /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.pic) ? x.pic : '' })) : []; } catch { return []; } }
export function save(l: Person[]) { try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch { return false; } }
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)], r = (a: number, b: number) => a + Math.random() * (b - a);
export const blank = (o: Partial<Spec> = {}): Spec => ({ id: uid(), name: '', sex: 0, age: 30, height: 0, weight: 0, muscle: 0, race: [0.6, 0.12, 0.28], face: {}, skin: 0.5, eyes: 'brown', brows: 1, lips: 0.1, hair: 'short02', hairColor: '#15100e', beard: 'tache1', outfit: 'panche', cloth: {}, extras: [], feet: 'sandals', ...o });
export const READY: [string, Partial<Spec>][] = [
  ['ರೈತ', { sex: 0, age: 46, skin: 0.68, weight: -0.1, muscle: 0.15, beard: 'tache2', outfit: 'raitha', extras: ['turban'], face: { cheekBone: 0.4, noseWidth: 0.25 } }],
  ['ತಾಯಿ', { sex: 1, age: 38, skin: 0.5, weight: 0.12, beard: 'none', brows: 3, lips: 0.4, hair: 'bun', outfit: 'saree', extras: ['bindi', 'necklace', 'earrings', 'bangles'], face: { faceFat: 0.2, eyeSize: 0.35 } }],
  ['ಯುವಕ', { sex: 0, age: 23, skin: 0.45, muscle: 0.2, beard: 'stubble', outfit: 'jeans', feet: 'shoes', face: { jaw: 0.3 } }],
  ['ಯುವತಿ', { sex: 1, age: 21, skin: 0.4, beard: 'none', brows: 3, lips: 0.45, hair: 'long01', outfit: 'kameez', extras: ['bindi', 'earrings'], face: { eyeSize: 0.4, chinWide: -0.3 } }],
  ['ಅಜ್ಜ', { sex: 0, age: 76, skin: 0.55, weight: -0.15, hair: 'short04', hairColor: '#d6d3cd', beard: 'beard2', outfit: 'panche', extras: ['vibhuti'], cloth: { shirt: { color: '#f3efe6', print: 'plain' } } }],
  ['ಅಜ್ಜಿ', { sex: 1, age: 74, skin: 0.55, beard: 'none', brows: 3, lips: 0.05, hair: 'bun', hairColor: '#c9c5be', outfit: 'saree', extras: ['bindi', 'necklace', 'bangles'], cloth: { saree: { color: '#5b3a6e', edge: '#c9a24a', print: 'checks' }, blouse: { color: '#3d2550', edge: '#c9a24a', print: 'plain' } } }],
  ['ಹುಡುಗ', { sex: 0, age: 9, skin: 0.52, beard: 'none', outfit: 'school' }],
  ['ಹುಡುಗಿ', { sex: 1, age: 9, skin: 0.45, beard: 'none', brows: 3, lips: 0.1, hair: 'ponytail01', outfit: 'frock', extras: ['bindi'] }]
];
/** a spec read from a file or an older version: every value is brought inside what the studio knows */
export function clean(o: Record<string, any>): Spec {
  const b = blank(), num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d), one = (x: unknown, l: object, d: string) => (typeof x === 'string' && Object.hasOwn(l, x) ? x : d), hex = (x: unknown, d: string) => (typeof x === 'string' && /^#[\da-f]{6}$/i.test(x) ? x : d), sex = num(o.sex, 0, 1, 0), g = sex > 0.5 ? 'f' : 'm', fit = (l: Record<string, any>, k: string, f: (v: any) => string, d: string) => (f(l[k]).includes(g) ? k : d);
  const face: Record<string, number> = {}, cloth: Record<string, Paint> = {}; for (const [, l] of FACE) for (const [k] of l) if (o.face?.[k]) face[k] = num(o.face[k], -1, 1, 0); for (const [k, c] of Object.entries((o.cloth || {}) as Record<string, any>)) if (c && /^[a-z-]{1,20}$/.test(k)) cloth[k] = { color: hex(c.color, '#ffffff'), edge: c.edge && hex(c.edge, '#d4a02c'), print: one(c.print, PRINTS, 'plain') };
  const race = [0, 1, 2].map((i) => num(o.race?.[i], 0, 1, b.race[i])) as Spec['race']; return { id: String(o.id).slice(0, 40), name: String(o.name || '').slice(0, 40), sex, age: num(o.age, 5, 85, 30), height: num(o.height, -1, 1, 0), weight: num(o.weight, -1, 1, 0), muscle: num(o.muscle, -1, 1, 0), race: race[0] + race[1] + race[2] > 0.05 ? race : b.race, face, skin: num(o.skin, 0, 1, 0.5), eyes: one(o.eyes, EYES, 'brown'), brows: Math.round(num(o.brows, 1, 4, 1)), lips: num(o.lips, 0, 1, 0.1), hair: fit(HAIR, one(o.hair, HAIR, 'none'), (v) => v[1], 'none'), hairColor: hex(o.hairColor, b.hairColor), beard: g === 'f' ? 'none' : one(o.beard, BEARD, 'none'), outfit: fit(OUTFITS, one(o.outfit, OUTFITS, g === 'f' ? 'saree' : 'panche'), (v) => v.for, g === 'f' ? 'saree' : 'panche'), cloth, extras: (Array.isArray(o.extras) ? o.extras : []).filter((e: string) => Object.hasOwn(EXTRAS, e) && EXTRAS[e][1].includes(g)), feet: ['bare', 'sandals', 'shoes'].includes(o.feet) ? o.feet : 'sandals', ...(o.toon === true ? { toon: true } : {}) };
}
export function random(sex: number): Spec {
  const g = sex > 0.5 ? 'f' : 'm', fit = (x: string) => x.includes(g), age = Math.round(pick([r(18, 35), r(18, 60), r(35, 78), r(7, 14)])), f: Record<string, number> = {}, kid = age < 15;
  for (const k of FACE.flatMap(([, l]) => l.map(([x]) => x))) f[k] = Math.round((Math.random() + Math.random() + Math.random() - 1.5) * (g === 'f' ? 40 : 60)) / 100;
  const a = r(0.35, 0.7), b = r(0.05, 0.25), dress = () => { const h = Math.floor(r(0, 360)), hex = (s: number, l: number, q = h) => { const c = (n: number) => { const k = (n + q / 30) % 12, w = s * Math.min(l, 1 - l); return Math.round(255 * (l - w * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + c(0) + c(8) + c(4); }; return { color: hex(r(0.35, 0.75), r(0.22, 0.5)), edge: '#d4a02c', print: pick(['plain', 'butta', 'checks', 'flowers', 'stripes']) }; };
  const outfit = kid ? (g === 'm' ? pick(['school', 'tee']) : pick(['frock', 'langa', 'kameez'])) : pick(Object.keys(OUTFITS).filter((k) => fit(OUTFITS[k].for) && k !== 'school' && k !== 'frock')), main = Object.keys(OUTFITS[outfit].slots)[0];
  return blank({ sex, age, height: r(-0.5, 0.5), weight: r(-0.35, 0.45), muscle: r(-0.2, 0.3), race: [a, b, 1 - a - b], face: f, skin: r(0.25, 0.8), brows: g === 'm' ? pick([1, 2, 4]) : pick([2, 3]), lips: g === 'f' && !kid ? r(0.1, 0.6) : 0.05, hair: pick(Object.keys(HAIR).filter((k) => fit(HAIR[k][1]) && (k !== 'none' || age > 50) && k !== 'afro01')), hairColor: age > 62 ? '#bdb8b0' : age > 48 ? '#3a3531' : '#15100e', beard: g === 'm' && !kid ? pick(['none', 'stubble', 'tache1', 'tache2', 'beard1']) : 'none', outfit, cloth: outfit === 'suit' || outfit === 'teef' ? {} : { [main]: dress() }, extras: g === 'f' ? (['bindi', 'earrings', 'bangles', 'necklace'] as const).filter((k) => EXTRAS[k] && Math.random() < (kid ? 0.3 : 0.6)) : [], feet: outfit === 'suit' ? 'shoes' : 'sandals' });
}
export const FACE: [string, [string, string][]][] = [
  ['ಮುಖ', [['faceWide', 'ಅಗಲ'], ['faceLong', 'ಉದ್ದ'], ['faceFat', 'ತುಂಬಿದ ಮುಖ'], ['oval', 'ದುಂಡು ಆಕಾರ'], ['forehead', 'ಹಣೆ'], ['cheekBone', 'ಕೆನ್ನೆ ಮೂಳೆ'], ['cheek', 'ಕೆನ್ನೆ'], ['ears', 'ಕಿವಿ']]],
  ['ಕಣ್ಣು', [['eyeSize', 'ಗಾತ್ರ'], ['eyeOpen', 'ತೆರೆದಿರುವುದು'], ['eyeTilt', 'ಓರೆ'], ['eyeApart', 'ನಡುವಿನ ದೂರ']]],
  ['ಮೂಗು', [['noseWidth', 'ಅಗಲ'], ['noseLong', 'ಉದ್ದ'], ['noseOut', 'ಎತ್ತರ'], ['noseHump', 'ಬಾಗು'], ['noseTip', 'ತುದಿ']]],
  ['ಬಾಯಿ, ಗದ್ದ', [['mouthWide', 'ಬಾಯಿ ಅಗಲ'], ['lipFull', 'ತುಟಿ ದಪ್ಪ'], ['jaw', 'ದವಡೆ'], ['chinWide', 'ಗದ್ದ ಅಗಲ'], ['chinLong', 'ಗದ್ದ ಉದ್ದ'], ['chinOut', 'ಗದ್ದ ಮುಂದೆ']]]
];
