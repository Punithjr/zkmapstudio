// Characters with a life of their own: they walk, wander, follow, play tag, fall, are thrown, say hello and fall asleep.
// The rules and the ten built-in characters are those of animaEngine (https://github.com/Alexandru2984/animaEngine, MIT, see lib/anima/LICENSE.txt), written again for the browser.
// Everything is counted in steps from a seed and a tape of what the pointer did, so a film of a play comes out exactly like the play.
import { uid } from './people';

export type State = 'idle' | 'walk' | 'drag' | 'fall' | 'sleep';
export interface Act { type: string; speed: number; amp: number; period: number; axis: 'x' | 'y' | 'both'; who: string; dist: number }
export interface Pet { id: string; name: string; art: string; /** the middle of the feet */ x: number; y: number; scale: number; opacity: number; fps: number; ease: string; gravity: boolean; show: boolean; act: Act; lines: string[]; /** says a line by itself every so many seconds, 0: only when tapped */ every: number; bubble: string; voice: string; pitch: number }
/** a picture of one's own: frames side by side in one sheet, kept beside the project */
export interface Art { name: string; cols: number; rows: number; n: number; fw: number; fh: number; /** seconds of each frame */ delays?: number[]; /** one row for each state, as the built-in ones */ states?: boolean }
/** what the pointer did: step, kind, place */
export type Ev = [number, 'd' | 'm' | 'u' | 's' | 'w', number, number];
export interface Play { id: string; title: string; aspect: '16:9' | '9:16' | '1:1'; bg: string; time: string; color: string; bump: boolean; greet: boolean; shy: boolean; fx: boolean; voice: boolean; music: string; vol: number; secs: number; seed: number; pets: Pet[]; arts: Record<string, Art>; tape?: Ev[] }

export const BUILT: Record<string, string> = { cat: 'ಬೆಕ್ಕು', bunny: 'ಮೊಲ', frog: 'ಕಪ್ಪೆ', robot: 'ರೋಬೋಟ್', ghost: 'ಭೂತ', slime: 'ಲೋಳೆ', cloud: 'ಮೋಡ', star: 'ನಕ್ಷತ್ರ', heart: 'ಹೃದಯ', mushroom: 'ಅಣಬೆ' };
export const ACTS: Record<string, string> = { idle: 'ನಿಂತಿರು', walk: 'ಅತ್ತಿತ್ತ ನಡೆ', wander: 'ಮನಬಂದಂತೆ ಅಲೆ', bounce: 'ಓಲಾಡು', follow: 'ಇನ್ನೊಬ್ಬರನ್ನು ಹಿಂಬಾಲಿಸು', tag: 'ಮುಟ್ಟಾಟ ಆಡು', cursor: 'Pointer ಹಿಂಬಾಲಿಸು' };
export const EASES: Record<string, [string, (t: number) => number]> = {
  linear: ['ಸಮ ವೇಗ', (t) => t], in: ['ನಿಧಾನ ಶುರು', (t) => t * t], out: ['ನಿಧಾನ ಕೊನೆ', (t) => 1 - (1 - t) ** 2], both: ['ಎರಡೂ ಕಡೆ ನಿಧಾನ', (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)], sine: ['ಅಲೆಯಂತೆ', (t) => 0.5 * (1 - Math.cos(t * Math.PI))],
  bounce: ['ಪುಟಿತ', (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; }]
};
export const SIZE: Record<Play['aspect'], [number, number]> = { '16:9': [1280, 720], '9:16': [720, 1280], '1:1': [900, 900] };
export const FLOOR = 0.9, LONGEST = 120, MOST = 24, STEP = 1 / 60;
export const act = (type = 'idle', o: Partial<Act> = {}): Act => ({ type, speed: { walk: 60, wander: 90, follow: 140, tag: 220, cursor: 240 }[type] || 80, amp: 24, period: 1.5, axis: 'y', who: '', dist: 90, ...o });
export const pet = (art: string, o: Partial<Pet> = {}): Pet => ({ id: uid(), name: BUILT[art] || 'ಪಾತ್ರ', art, x: 640, y: 648, scale: 1, opacity: 1, fps: 8, ease: 'linear', gravity: false, show: true, act: act(), lines: [], every: 0, bubble: '#ffffff', voice: 'kn+f4', pitch: 70, ...o });
export const play = (o: Partial<Play> = {}): Play => ({ id: uid(), title: '', aspect: '16:9', bg: 'village', time: 'day', color: '#2b3558', bump: false, greet: true, shy: false, fx: true, voice: true, music: 'happy', vol: 40, secs: 15, seed: 7, pets: [], arts: {}, ...o });

/** ready plays; places are parts of the width and the height */
export const READY: Record<string, [string, () => Partial<Play>]> = {
  meadow: ['ಹುಲ್ಲುಗಾವಲಿನ ಗೆಳೆಯರು', () => ({ bg: 'field', time: 'day', pets: at([['bunny', 0.18, 0.9, { act: act('bounce', { amp: 10 }), lines: ['ನನಗೆ ಕ್ಯಾರೆಟ್ ಬೇಕು!'], every: 9 }], ['frog', 0.42, 0.9, { act: act('walk', { speed: 45 }), lines: ['ಟ್ರೊಂಯ್ ಟ್ರೊಂಯ್!'] }], ['robot', 0.66, 0.9, { act: act('walk', { speed: 60 }), lines: ['ನಾನು ರೋಬೋಟ್.'] }], ['cloud', 0.5, 0.3, { act: act('wander', { speed: 30 }) }], ['mushroom', 0.88, 0.9, {}]]) })],
  tag: ['ಮುಟ್ಟಾಟ', () => { const l = at([['cat', 0.2, 0.9, { gravity: true, lines: ['ಸಿಕ್ಕಿಬಿಟ್ಟೆ!'] }], ['bunny', 0.7, 0.9, { gravity: true, lines: ['ನನ್ನನ್ನು ಹಿಡಿ!'] }], ['mushroom', 0.92, 0.9, {}]]); l[0].act = act('tag', { who: l[1].id }); return { bg: 'village', time: 'evening', pets: l }; }],
  ghosts: ['ಭೂತಗಳ ರಾತ್ರಿ', () => ({ bg: 'forest', time: 'night', music: 'suspense', pets: at([['ghost', 0.15, 0.85, { opacity: 0.85, fps: 10, act: act('walk', { speed: 90 }), lines: ['ಬೂ!'] }], ['ghost', 0.5, 0.88, { opacity: 0.85, fps: 10, act: act('walk', { speed: 110 }), lines: ['ಹೆದರಿದೆಯಾ?'] }], ['ghost', 0.8, 0.7, { opacity: 0.7, fps: 10, act: act('wander', { speed: 75 }) }]]) })],
  party: ['ಹುಟ್ಟುಹಬ್ಬ', () => ({ bg: 'home', time: 'day', bump: true, pets: at([['heart', 0.24, 0.3], ['star', 0.36, 0.2], ['heart', 0.48, 0.35], ['star', 0.6, 0.18], ['heart', 0.72, 0.28], ['star', 0.82, 0.22]].map(([a, x, y], i) => [a as string, x as number, y as number, { gravity: true, fps: 12, scale: 0.55 + (i % 3) * 0.08 }])).concat(at([['cat', 0.5, 0.9, { lines: ['ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯ!'], every: 6 }]])) })],
  walkers: ['ದಾರಿಯಲ್ಲಿ ಭೇಟಿ', () => ({ bg: 'city', time: 'day', bump: true, pets: at([['robot', 0.12, 0.9, { act: act('walk', { speed: 80 }) }], ['cat', 0.88, 0.9, { act: act('walk', { speed: 70 }) }]]) })],
  pointer: ['ನಿಮ್ಮ ಹಿಂದೆ ಬರುವವನು', () => ({ bg: 'hill', time: 'morning', pets: at([['star', 0.5, 0.6, { scale: 0.9, fps: 10, act: act('cursor'), lines: ['ನಾನು ನಿನ್ನ ಜೊತೆಗಿದ್ದೇನೆ!'] }]]) })]
};
const at = (l: [string, number, number, Partial<Pet>?][]) => l.map(([a, x, y, o]) => pet(a, { x: Math.round(x * 1280), y: Math.round(y * 720), ...o }));

/* ---------- kept in this browser ---------- */
const K = 'zkmap-anima-v1';
export interface Kept { play: Play; pic: string; at: number }
export const artKey = (id: string) => `an:${id}`;
/** anything read from a file or an older version is brought inside what the studio knows */
export function fix(o: any): Play {
  const num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d), one = (x: unknown, l: object, d: string) => (typeof x === 'string' && Object.hasOwn(l, x) ? x : d), str = (x: unknown, n: number) => String(x ?? '').slice(0, n), key = (x: unknown) => (typeof x === 'string' && /^[\w-]{1,60}$/.test(x) ? x : uid()), hex = (x: unknown, d: string) => (typeof x === 'string' && /^#[\da-f]{6}$/i.test(x) ? x : d), b = play(), aspect = one(o?.aspect, SIZE, '16:9') as Play['aspect'], [W, H] = SIZE[aspect];
  const arts: Record<string, Art> = {}; for (const [k, a] of Object.entries((o?.arts || {}) as Record<string, any>).slice(0, 60)) if (/^[\w-]{1,60}$/.test(k) && !Object.hasOwn(BUILT, k)) { const cols = Math.round(num(a?.cols, 1, 400, 1)), rows = Math.round(num(a?.rows, 1, 400, 1)), n = Math.round(num(a?.n, 1, cols * rows, 1)); arts[k] = { name: str(a?.name, 40), cols, rows, n, fw: Math.round(num(a?.fw, 1, 4096, 128)), fh: Math.round(num(a?.fh, 1, 4096, 128)), states: a?.states === true && rows === 5 || undefined, delays: Array.isArray(a?.delays) && a.delays.length === n ? a.delays.map((d: unknown) => num(d, 0.02, 10, 0.1)) : undefined }; }
  const seen = new Set<string>(), pets: Pet[] = (Array.isArray(o?.pets) ? o.pets : []).filter((p: any) => p && (Object.hasOwn(BUILT, p.art) || Object.hasOwn(arts, p.art))).slice(0, MOST).map((p: any) => { const d = pet(p.art); let id = key(p.id); if (seen.has(id)) id = uid(); seen.add(id); return { ...d, id, name: str(p.name, 40) || d.name, x: num(p.x, 0, W, W / 2), y: num(p.y, 0, H, H * FLOOR), scale: num(p.scale, 0.2, 4, 1), opacity: num(p.opacity, 0.05, 1, 1), fps: num(p.fps, 1, 30, 8), ease: one(p.ease, EASES, 'linear'), gravity: !!p.gravity, show: p.show !== false, act: { type: one(p.act?.type, ACTS, 'idle'), speed: num(p.act?.speed, 0, 800, 80), amp: num(p.act?.amp, 0, 400, 24), period: num(p.act?.period, 0.2, 20, 1.5), axis: one(p.act?.axis, { x: 1, y: 1, both: 1 }, 'y') as Act['axis'], who: str(p.act?.who, 60), dist: num(p.act?.dist, 0, 800, 90) }, lines: (Array.isArray(p.lines) ? p.lines : []).slice(0, 12).map((s: unknown) => str(s, 140)), every: num(p.every, 0, 120, 0), bubble: hex(p.bubble, '#ffffff'), voice: str(p.voice, 20) || d.voice, pitch: num(p.pitch, 0, 99, 70) }; });
  const tape = (Array.isArray(o?.tape) ? o.tape : []).filter((e: any) => Array.isArray(e) && isFinite(e[0]) && e[0] >= 0 && 'dmusw'.includes(e[1]) && isFinite(e[2]) && isFinite(e[3])).slice(0, 12000) as Ev[];
  return { id: key(o?.id), title: str(o?.title, 80), aspect, bg: str(o?.bg, 20) || b.bg, time: str(o?.time, 20) || b.time, color: hex(o?.color, b.color), bump: !!o?.bump, greet: o?.greet !== false, shy: !!o?.shy, fx: o?.fx !== false, voice: o?.voice !== false, music: str(o?.music, 44) || b.music, vol: num(o?.vol, 0, 100, b.vol), secs: num(o?.secs, 3, LONGEST, b.secs), seed: Math.round(num(o?.seed, 1, 1e9, 7)), pets, arts, tape: tape.length ? tape : undefined };
}
export function plays(): Kept[] { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.play?.id && Array.isArray(x.play.pets)).map((x) => ({ play: fix(x.play), pic: /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.pic) ? x.pic : '', at: +x.at || 0 })) : []; } catch { return []; } }
export function keep(l: Kept[]) { try { localStorage.setItem(K, JSON.stringify(l)); dispatchEvent(new Event('zkmap-anima')); return true; } catch { return false; } }

/* ---------- pictures ---------- */
export interface Look { img: CanvasImageSource; art: Art; /** what is seen of the character standing, as parts of a frame */ box: [number, number, number, number] }
const ROWS: State[] = ['idle', 'walk', 'drag', 'fall', 'sleep'], OWN: Art = { name: '', cols: 12, rows: 5, n: 60, fw: 256, fh: 256, states: true }, looks = new Map<string, Promise<Look>>();
/** the drawn part of the first frame; soft shadows on the ground do not count */
export function boxOf(img: CanvasImageSource, a: Art): Look['box'] {
  const c = document.createElement('canvas'), k = Math.min(1, 160 / Math.max(a.fw, a.fh)), w = c.width = Math.max(1, Math.round(a.fw * k)), h = c.height = Math.max(1, Math.round(a.fh * k)), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0, a.fw, a.fh, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; let l = w, t = h, r = 0, b = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 150) { if (i < l) l = i; if (i >= r) r = i + 1; if (j < t) t = j; if (j >= b) b = j + 1; }
  return r > l ? [l / w, t / h, r / w, b / h] : [0, 0, 1, 1];
}
export function look(id: string, arts: Record<string, Art>, get: (k: string) => Promise<Blob | undefined>): Promise<Look> {
  let p = looks.get(id); if (!p) { const own = arts[id]; p = (async () => { let b: Blob | undefined; if (own) b = await get(artKey(id)); else { const r = await fetch(new URL(`lib/anima/${id}.webp`, document.baseURI)); if (r.ok) b = await r.blob(); } if (!b) throw new Error('art:' + (own?.name || BUILT[id] || id)); const img = await createImageBitmap(b), a = own || OWN; return { img, art: a, box: boxOf(img, a) }; })(); looks.set(id, p); p.catch(() => looks.delete(id)); } return p;
}
export const forget = (id: string) => looks.delete(id);
const BASE = 180; // how tall a frame is on the stage at size 1
/** which frame shows after so many seconds: the curve bends the time of each frame, the loop stays as long */
export function frameAt(a: Art, state: State, clock: number, fps: number, ease: string): [number, number] {
  const row = a.states ? ROWS.indexOf(state) : 0, n = a.states ? (state === 'sleep' ? 1 : a.cols) : a.n, f = EASES[ease][1], total = a.delays ? a.delays.reduce((x, y) => x + y, 0) * 8 / fps : n / fps; let t = clock % total, i = 0; if (state === 'sleep') i = 0; else if (n > 1) { const w = Array.from({ length: n }, (_, k) => Math.abs(f((k + 1) / n) - f(k / n)) * (a.delays ? a.delays[k] : 1)), sum = w.reduce((x, y) => x + y, 0) || 1; while (i < n - 1 && t >= w[i] / sum * total) t -= w[i++] / sum * total; } return a.states ? [i, row] : [i % a.cols, Math.floor(i / a.cols)];
}

/* ---------- the world ---------- */
interface Body { p: Pet; k: number; w: number; h: number; x: number; y: number; vx: number; vy: number; thrown: boolean; ground: boolean; dir: number; left: boolean; held: boolean; state: State; clock: number; still: number; said: { text: string; from: number; until: number } | null; rest: [number, number] | null; bt: number; goal: [number, number] | null; going: boolean; game: { x: number; y: number; away: boolean; speed: number; level?: number } | null; next: number; turn: number; pop: number }
interface Fx { kind: 'heart' | 'dust' | 'z'; x: number; y: number; id?: string; ox: number; oy: number; t: number; life: number; drift: number; k: number }
interface Game { a: string; b: string; chases: boolean; on: boolean; until: number; from: number }
export interface Said { t: number; who: string; text: string }
const G = 400, HELLO = ['ನಮಸ್ಕಾರ!', 'ಹಲೋ!', 'ಹೇಗಿದ್ದೀಯಾ?'], REPLY = ['ಚೆನ್ನಾಗಿದ್ದೇನೆ!', 'ನಮಸ್ಕಾರ ಗೆಳೆಯಾ!', 'ಸಿಕ್ಕಿದ್ದು ಖುಷಿಯಾಯಿತು!'];
export const sayFor = (s: string) => Math.max(1.8, Math.min(9, 1.2 + s.length * 0.085));
export class World {
  n = 0; W: number; H: number; all: Body[]; fx: Fx[] = []; says: Said[] = []; asleep = false; hand: [number, number] | null = null; onSay: (s: Said) => void = () => {};
  private s: number; private games: Game[] = []; private near = new Set<string>(); private primed = false; private pairs = new Map<string, number>(); private lastHi = -99; private replies: { id: string; at: number }[] = []; private grip: { id: string; dx: number; dy: number; x: number; y: number; far: boolean; trail: [number, number, number][] } | null = null; private hellos = 0; private nap = 0;
  constructor(public play: Play, looks: Map<string, Look>) {
    [this.W, this.H] = SIZE[play.aspect]; this.s = play.seed || 1;
    this.all = play.pets.filter((p) => p.show && looks.has(p.art)).map((p, i) => { const l = looks.get(p.art)!, k = BASE * p.scale / Math.max(l.art.fw, l.art.fh); return { p, k, w: (l.box[2] - l.box[0]) * l.art.fw * k, h: (l.box[3] - l.box[1]) * l.art.fh * k, x: p.x, y: p.y, vx: 0, vy: 0, thrown: false, ground: false, dir: 1, left: false, held: false, state: 'idle', clock: 0, still: 0, said: null, rest: null, bt: 0, goal: null, going: false, game: null, next: p.every ? Math.min(p.every, 1 + i * 0.8) : Infinity, turn: 0, pop: -9 }; });
  }
  get t() { return this.n * STEP; }
  get floor() { return this.H * FLOOR; }
  private rnd() { let z = (this.s = (this.s + 0x6d2b79f5) | 0); z = Math.imul(z ^ (z >>> 15), 1 | z); z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z; return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }
  private cx(b: Body, x: number) { return Math.max(b.w / 2, Math.min(Math.max(b.w / 2, this.W - b.w / 2), x)); }
  hit(x: number, y: number): Body | null { for (let i = this.all.length - 1; i >= 0; i--) { const b = this.all[i]; if (Math.abs(x - b.x) <= b.w / 2 + 6 && y <= b.y + 6 && y >= b.y - b.h - 6) return b; } return null; }
  say(b: Body, text: string) { const s = text.trim(); if (!s) return; b.said = { text: s, from: this.t, until: this.t + sayFor(s) }; const o = { t: this.t, who: b.p.id, text: s }; this.says.push(o); this.onSay(o); }
  private speaks = (b: Body) => !!b.said && this.t < b.said.until;
  private line(b: Body) { const l = b.p.lines.filter((x) => x.trim()); if (l.length) this.say(b, l[b.turn++ % l.length]); }
  private hearts(b: Body) { if (this.play.fx) [0, -1, 1].forEach((d, i) => this.fx.push({ kind: 'heart', x: b.x + d * 12, y: b.y - b.h, id: b.p.id, ox: b.x, oy: b.y, t: this.t + i * 0.11, life: 1.1, drift: d, k: i ? 0.8 : 1 })); }
  /** a tap: it starts back, hops, says its line, and a few hearts rise */
  poke(b: Body, from: number) { b.x = this.cx(b, b.x + (Math.abs(b.x - from) < 1e-3 ? 1 : Math.sign(b.x - from)) * 42); b.pop = this.t; if (b.p.gravity && b.ground) { b.vy = -430; b.ground = false; } this.line(b); this.hearts(b); if (b.rest) b.rest = null; }
  put(kind: Ev[1], x: number, y: number) {
    if (kind === 's' || kind === 'w') { this.asleep = kind === 's'; this.nap = this.t; return; } this.hand = [x, y]; const g = this.grip;
    if (kind === 'd') { const b = this.hit(x, y); if (b) { this.grip = { id: b.p.id, dx: b.x - x, dy: b.y - y, x, y, far: false, trail: [[this.n, x, y]] }; } }
    else if (g) {
      const b = this.all.find((q) => q.p.id === g.id)!;
      if (kind === 'm') { if (!g.far && Math.hypot(x - g.x, y - g.y) > 12) { g.far = true; b.held = true; b.thrown = false; b.vx = b.vy = 0; b.ground = false; } if (g.far) { b.x = this.cx(b, x + g.dx); b.y = Math.max(b.h, Math.min(this.H, y + g.dy)); } g.trail.push([this.n, x, y]); if (g.trail.length > 12) g.trail.shift(); }
      else { this.grip = null; b.held = false; b.rest = null; b.goal = null; if (!g.far) this.poke(b, x); else { const a = g.trail.find((q) => this.n - q[0] <= 6) || g.trail[g.trail.length - 1], dt = Math.max(1, this.n - a[0]) * STEP, vx = (x - a[1]) / dt, vy = (y - a[2]) / dt, v = Math.hypot(vx, vy), c = v > 1600 ? 1600 / v : 1; b.ground = false; if (v > 160) { b.thrown = true; b.vx = vx * c; b.vy = vy * c; } } }
    }
  }
  /** one sixtieth of a second */
  step() {
    const dt = STEP, t = this.t; if (!this.asleep) this.tag(); else for (const b of this.all) b.game = null;
    for (const b of this.all) this.move(b, dt);
    if (!this.asleep) { if (this.play.bump) this.turn(); if (this.play.greet) this.greet(); for (const b of this.all) if (t >= b.next) { if (!this.speaks(b)) this.line(b); b.next = t + b.p.every; } }
    else if (this.play.fx && t >= this.nap) { this.nap = t + 3.2; for (const b of this.all) for (let i = 0; i < 3; i++) this.fx.push({ kind: 'z', x: b.x + b.w * 0.2, y: b.y - b.h, ox: 0, oy: 0, t: t + i * 0.6, life: 2.2, drift: 1, k: 0.7 + 0.15 * i }); }
    this.n++; if (this.fx.length) this.fx = this.fx.filter((f) => this.t < f.t + f.life).slice(-96);
  }
  private move(b: Body, dt: number) {
    const a = b.p.act, x0 = b.x, t = this.t, free = !b.held && !b.thrown && !this.asleep && t >= b.still, go = (dx: number, dy: number, far: number, step: number) => { b.x += dx / far * step; b.y += dy / far * step; };
    if (free && b.game) { const g = b.game, s = g.away ? -1 : 1, my = b.y - b.h / 2, dx = (g.x - b.x) * s, dy = b.p.gravity ? 0 : g.level !== undefined ? g.level - my : (g.y - my) * s, gap = Math.hypot(dx, dy); if (gap > 0.5) { go(dx, dy, gap, g.away ? g.speed * dt : Math.min(g.speed * dt, gap)); b.x = this.cx(b, b.x); b.y = Math.max(b.h, Math.min(this.floor, b.y)); } }
    else if (free) switch (a.type) {
      case 'walk': b.x += b.dir * a.speed * dt; if (b.x <= b.w / 2) { b.x = b.w / 2; b.dir = 1; } else if (b.x >= this.W - b.w / 2) { b.x = Math.max(b.w / 2, this.W - b.w / 2); b.dir = -1; } break;
      case 'wander': { if (!b.goal) b.goal = [b.w / 2 + (this.W - b.w) * this.rnd(), b.p.gravity ? b.y : b.p.y + (this.rnd() - 0.5) * this.H * 0.3]; b.goal[1] = Math.max(b.h, Math.min(this.floor, b.p.gravity ? b.y : b.goal[1])); const dx = b.goal[0] - b.x, dy = b.goal[1] - b.y, far = Math.hypot(dx, dy); if (far < 4) { b.goal = null; b.still = t + 0.4 + this.rnd() * 1.4; } else go(dx, dy, far, Math.min(far, a.speed * dt)); break; }
      case 'bounce': { b.rest ??= [b.x, b.y]; b.bt = (b.bt + dt) % a.period; const q = b.bt / a.period * Math.PI * 2; if (a.axis !== 'y') b.x = this.cx(b, b.rest[0] + a.amp * (a.axis === 'both' ? Math.cos(q) : Math.sin(q))); if (a.axis !== 'x' && !b.p.gravity) b.y = Math.min(this.floor, b.rest[1] + a.amp * Math.sin(q) - a.amp); break; }
      case 'follow': { const o = this.all.find((q) => q.p.id === a.who && q !== b); if (!o) break; const dx = this.cx(b, o.x + (b.x < o.x ? -1 : 1) * a.dist) - b.x, dy = b.p.gravity ? 0 : o.y - b.y, far = Math.hypot(dx, dy); if (!b.going && far < 16) break; b.going = far > 2; if (b.going) go(dx, dy, far, Math.min(far, a.speed * dt)); break; }
      case 'cursor': { if (!this.hand) break; const dx = this.hand[0] - b.x, dy = b.p.gravity ? 0 : this.hand[1] - (b.y - b.h / 2), far = Math.hypot(dx, dy); if (far > 80) { go(dx, dy, far, Math.min(far - 80, a.speed * dt)); b.x = this.cx(b, b.x); b.y = Math.max(b.h, Math.min(this.H, b.y)); } }
    }
    if (this.play.shy && !b.held && !this.asleep && this.hand && !this.grip) { const dx = b.x - this.hand[0], dy = b.y - b.h / 2 - this.hand[1], far = Math.hypot(dx, dy); if (far < 130) b.x = this.cx(b, b.x + (far < 1e-3 ? 1 : dx / far) * 340 * dt * (1 - far / 130)); }
    if (!b.held && (b.p.gravity || b.thrown)) this.fall(b, dt);
    const dx = b.x - x0; if (Math.abs(dx) > 0.01 && t - b.pop > 0.1) b.left = dx < 0; const up = (b.p.gravity || b.thrown) && !b.ground, s: State = b.held ? 'drag' : up ? 'fall' : this.asleep ? 'sleep' : Math.abs(dx) > 0.01 && a.type !== 'bounce' ? 'walk' : 'idle'; if (s !== b.state) { b.state = s; b.clock = 0; } else b.clock += dt;
  }
  private fall(b: Body, dt: number) {
    let floor = this.floor; if (this.play.bump) for (const o of this.all) if (o !== b && !o.held && Math.abs(b.x - o.x) < o.w * 0.35) { const top = o.y - o.h * 0.94; if (top >= b.y - (b.ground ? 14 : 6) && top < floor && !(o.p.gravity && o.y < b.y)) floor = top; }
    if (b.ground && floor > b.y + 2) { b.ground = false; b.vy = 0; }
    if (b.ground) b.y = Math.min(b.y, floor); else { b.vy += G * dt; b.y += b.vy * dt; if (b.y >= floor) { b.y = floor; if (b.vy > 260 && this.play.fx) for (const d of [-1, -0.6, -0.25, 0.25, 0.6, 1]) this.fx.push({ kind: 'dust', x: b.x, y: b.y, ox: 0, oy: 0, t: this.t, life: 0.6, drift: d, k: Math.max(0.5, Math.min(1, b.vy / 600)) }); b.vy *= -0.3; b.vx *= 0.7; if (Math.abs(b.vy) < 15) { b.vy = 0; b.ground = true; } } if (b.y < b.h) { b.y = b.h; b.vy = Math.abs(b.vy); } }
    if (b.thrown) { b.x += b.vx * dt; const lo = b.w / 2, hi = Math.max(lo, this.W - lo); if (b.x < lo) { b.x = lo; b.vx = Math.abs(b.vx) * 0.5; } else if (b.x > hi) { b.x = hi; b.vx = -Math.abs(b.vx) * 0.5; } b.vx *= Math.exp(-(b.ground ? 6 : 0.4) * dt); if (Math.abs(b.vx) < 8) b.vx = 0; if (b.ground && !b.vx) { b.thrown = false; b.rest = null; b.goal = null; } }
  }
  private tag() {
    const t = this.t, busy = new Set<Body>(), was = this.games; this.games = []; for (const b of this.all) b.game = null;
    for (const a of this.all) {
      if (a.p.act.type !== 'tag') continue; const b = this.all.find((q) => q.p.id === a.p.act.who); if (!b || a === b || busy.has(a) || busy.has(b)) continue; busy.add(a); busy.add(b);
      const g = was.find((q) => q.a === a.p.id && q.b === b.p.id) || { a: a.p.id, b: b.p.id, chases: true, on: true, until: t + 20, from: t }; this.games.push(g); if (t >= g.until) { g.on = !g.on; g.until = t + (g.on ? 20 : 8); g.from = t; } if (!g.on || a.held || b.held) continue;
      let [c, r] = g.chases ? [a, b] : [b, a]; if (t >= g.from && Math.hypot(c.x - r.x, (c.y - c.h / 2) - (r.y - r.h / 2)) < (c.w + r.w) / 2 * 0.6) { g.chases = !g.chases; g.from = t + 2.2; c.still = r.still = t + 0.7; if (!this.speaks(c)) this.line(c); if (this.play.fx) this.fx.push({ kind: 'heart', x: (c.x + r.x) / 2, y: Math.min(c.y - c.h, r.y - r.h), ox: 0, oy: 0, t, life: 1.3, drift: 0, k: 1.1 }); [c, r] = [r, c]; }
      const v = a.p.act.speed, my = (q: Body) => q.y - q.h / 2; c.game = { x: r.x, y: my(r), away: false, speed: v }; /* one with its back to the wall runs past */ const wall = (r.x <= r.w / 2 + 2 && c.x > r.x) || (r.x >= this.W - r.w / 2 - 2 && c.x < r.x); r.game = wall ? { x: this.W / 2, y: my(r), away: false, speed: v * 0.8 } : { x: c.x, y: my(c), away: true, speed: v * 0.8, level: c.p.gravity && !r.p.gravity ? my(c) : undefined };
    }
  }
  /** walkers that meet somebody turn round */
  private turn() { for (const b of this.all) { if (b.p.act.type !== 'walk' || b.held || b.thrown || this.t < b.still) continue; if (this.all.some((o) => { if (o === b || o.held) return false; const across = Math.min(b.x + b.w * 0.35, o.x + o.w * 0.35) - Math.max(b.x - b.w * 0.35, o.x - o.w * 0.35), down = Math.min(b.y, o.y) - Math.max(b.y - b.h, o.y - o.h); return across > 0 && down > Math.min(b.h, o.h) * 0.3 && (o.x - b.x) * b.dir > 0; })) b.dir = -b.dir; } }
  /** two who come together stop and say hello, one after the other */
  private greet() {
    const t = this.t; this.replies = this.replies.filter((r) => { if (r.at > t) return true; const b = this.all.find((q) => q.p.id === r.id); if (b && !this.speaks(b) && t - r.at < 5) this.say(b, REPLY[this.hellos % 3]); return false; }); const near = new Set<string>();
    this.all.forEach((a, i) => { if (a.held) return; for (const b of this.all.slice(i + 1)) { if (b.held || Math.abs(a.x - b.x) > (a.w + b.w) * 0.35 + 24 || a.y - a.h > b.y + 24 || b.y - b.h > a.y + 24) continue; const k = a.p.id + ' ' + b.p.id; near.add(k); if (!this.primed || this.near.has(k) || t - this.lastHi < 6 || t - (this.pairs.get(k) ?? -99) < 30 || this.speaks(a) || this.speaks(b) || (a.game && b.game) || a.thrown || b.thrown) continue; this.say(a, HELLO[this.hellos++ % 3]); a.still = b.still = t + 2.5; if (Math.abs(a.x - b.x) > 4) { a.left = b.x < a.x; b.left = !a.left; } if (this.play.fx) this.fx.push({ kind: 'heart', x: (a.x + b.x) / 2, y: Math.min(a.y - a.h, b.y - b.h) + 10, ox: 0, oy: 0, t, life: 1.3, drift: 0, k: 1.1 }); this.replies.push({ id: b.p.id, at: t + 0.9 }); this.pairs.set(k, t); this.lastHi = t; } }); this.near = near; this.primed = true;
  }
}

/* ---------- drawing ---------- */
export type Backdrop = (o: { bg: string; time: string }, W: number, H: number, q: number) => { s: HTMLCanvasElement; f: HTMLCanvasElement; n: HTMLCanvasElement; BW: number };
export const ground = (c: CanvasRenderingContext2D, p: Play, back: Backdrop, q: number, own?: CanvasImageSource & { width: number; height: number }) => {
  const [W, H] = SIZE[p.aspect]; if (p.bg === 'plain') { c.fillStyle = p.color; c.fillRect(0, 0, W, H); } else if (p.bg === 'pic') { c.fillStyle = '#0d1326'; c.fillRect(0, 0, W, H); if (own) { const k = Math.max(W / own.width, H / own.height), w = own.width * k, h = own.height * k; c.drawImage(own, (W - w) / 2, (H - h) / 2, w, h); } } else { const b = back(p, W, H, q); for (const l of [b.s, b.f, b.n]) c.drawImage(l, -(b.BW - W) / 2, 0, b.BW, H); }
};
const over = (p: number) => 1 - (1 - p) ** 2, fade = (p: number, a: number) => (p < a ? 1 : Math.max(0, (1 - p) / (1 - a)));
export function draw(c: CanvasRenderingContext2D, w: World, looks: Map<string, Look>, pick = '') {
  for (const b of w.all) {
    const l = looks.get(b.p.art)!, a = l.art, [i, j] = frameAt(a, b.state, b.clock, b.p.fps, b.p.ease), k = b.k, mid = (l.box[0] + l.box[2]) / 2 * a.fw * k, foot = l.box[3] * a.fh * k, age = w.t - b.pop, sq = age < 0.4 ? Math.sin(age / 0.4 * Math.PI * 2) * 0.1 * (1 - age / 0.4) : 0;
    c.save(); c.globalAlpha = b.p.opacity; c.translate(b.x, b.y); c.scale((b.left ? -1 : 1) * (1 + sq), 1 - sq); c.drawImage(l.img, i * a.fw, j * a.fh, a.fw, a.fh, -mid, -foot, a.fw * k, a.fh * k); c.restore();
    if (pick === b.p.id) { c.save(); c.strokeStyle = '#ffc72c'; c.lineWidth = 3; c.setLineDash([9, 7]); c.strokeRect(b.x - b.w / 2 - 6, b.y - b.h - 6, b.w + 12, b.h + 12); c.restore(); }
  }
  for (const f of w.fx) {
    const p = (w.t - f.t) / f.life; if (p < 0 || p >= 1) continue; let { x, y } = f; const on = f.id && w.all.find((b) => b.p.id === f.id); if (on) { x += on.x - f.ox; y += on.y - f.oy; } c.save();
    if (f.kind === 'heart') { x += Math.sin(p * Math.PI * 2) * 5 + f.drift * 20 * over(p); y -= 8 + 60 * over(p); const s = 11 * f.k * (0.5 + 0.5 * Math.min(1, p / 0.15)) / 16; c.globalAlpha = fade(p, 0.6); c.fillStyle = '#f05480'; c.beginPath(); for (let q = 0; q <= 28; q++) { const a = q / 28 * Math.PI * 2; c.lineTo(x + 16 * Math.sin(a) ** 3 * s, y - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2) * s); } c.fill(); }
    else if (f.kind === 'dust') { const o = over(p), r = (4 + 8 * o) * f.k; c.globalAlpha = 0.55 * (1 - p); c.fillStyle = '#cdc3b4'; c.beginPath(); c.arc(x + f.drift * 46 * f.k * o, y - r - 8 * o * (1 - 0.5 * Math.abs(f.drift)), r, 0, 7); c.fill(); }
    else { c.globalAlpha = Math.min(1, p / 0.15) * fade(p, 0.6); c.font = `800 ${(16 + 12 * p) * f.k}px "Baloo Tamma 2",sans-serif`; x += Math.sin(p * 3) * 8 + 20 * p; y -= 54 * p; c.fillStyle = 'rgba(30,30,40,.6)'; c.fillText('z', x + 1.5, y + 1.5); c.fillStyle = '#ebf0ff'; c.fillText('z', x, y); } c.restore();
  }
  // who spoke first keeps the place; a later bubble goes above it
  const used: number[][] = []; for (const b of w.all.filter((o) => o.said && w.t < o.said.until).sort((p, q) => p.said!.from - q.said!.from)) if (b.said) bubble(c, b.said.text, [b.x - b.w / 2, b.y - b.h, b.x + b.w / 2, b.y], w.W, w.H, b.p.bubble, Math.min(1, (w.t - b.said.from) / 0.14, (b.said.until - w.t) / 0.18), 24, used);
}
/** a speech bubble over what speaks, under it when there is no room */
export function bubble(c: CanvasRenderingContext2D, text: string, at: [number, number, number, number], W: number, H: number, fill = '#ffffff', a = 1, size = 24, used: number[][] = []) {
  c.save(); c.font = `600 ${size}px "Noto Sans Kannada",sans-serif`; const wide = Math.min(W * 0.62, size * 14), rows: string[] = ['']; for (const x of text.split(/\s+/)) { const q = rows[rows.length - 1], n = q ? q + ' ' + x : x; if (!q || c.measureText(n).width <= wide) rows[rows.length - 1] = n; else rows.push(x); }
  const lh = size * 1.42, w = Math.max(...rows.map((r) => c.measureText(r).width)) + size * 1.4, h = rows.length * lh + size * 0.8, mid = (at[0] + at[2]) / 2, gap = size * 0.9, x = Math.max(8, Math.min(W - w - 8, mid - w / 2)), low = at[1] - gap - h < 6; let y = low ? Math.min(at[3] + gap, H - h - 6) : at[1] - gap - h; for (let i = 0; i < used.length; i++) for (const u of used) if (x < u[2] && x + w > u[0] && y < u[3] && y + h > u[1]) y = low ? u[3] + gap * 0.9 : u[1] - h - gap * 0.9; y = Math.max(6, Math.min(H - h - 6, y)); used.push([x, y, x + w, y + h]);
  const tip = Math.max(x + size, Math.min(x + w - size, mid)), n = parseInt(fill.slice(1), 16), dark = (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 128, s = 0.8 + 0.2 * a;
  c.globalAlpha *= Math.max(0, a); c.translate(tip, low ? y : y + h); c.scale(s, s); c.translate(-tip, -(low ? y : y + h)); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = size * 0.35; c.shadowOffsetY = 2; c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, size * 0.6); const q = low ? y + 1 : y + h - 1, d = low ? -1 : 1; c.moveTo(tip - size * 0.42, q); c.lineTo(tip + size * 0.42, q); c.lineTo(tip, q + d * gap * 0.75); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = dark ? '#ffffff' : '#16181d'; c.textAlign = 'center'; c.textBaseline = 'middle'; rows.forEach((r, i) => c.fillText(r, x + w / 2, y + size * 0.4 + lh * (i + 0.5))); c.restore();
}
