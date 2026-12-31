// The composer: a style, a length and a number give a whole piece with a beginning, a middle and an end. Another number gives another tune.
import { dice, HIT, PLAY, sound, SR, type Sound } from './synth';

export interface Tune { style: string; secs: number; seed: number; speed: number; key: number; tune: boolean; beat: boolean; base: boolean }
/** steps of the scale in half tones; `chords` are places in that scale; `drum` has 16 steps a bar; `lead` plays the tune, `fill` answers it, `bed` holds the chords */
interface Style { t: string; bpm: number; scale: number[]; chords: number[]; lead: string; fill?: string; bed: string[]; bass?: string; drum: Record<string, string>; dense: number; low?: number; drone?: boolean; swing?: number; long?: boolean }
const x = (s: string) => s.replace(/ /g, '');
export const STYLES: Record<string, Style> = {
  calm: { t: 'ಶಾಂತ', bpm: 72, scale: [0, 2, 4, 7, 9], chords: [0, 3, 2, 0], lead: 'flute', fill: 'harp', bed: ['pad'], drum: { shake: x('..x. ..x. ..x. ..x.') }, dense: 0.45, long: true },
  happy: { t: 'ಸಂತೋಷ', bpm: 116, scale: [0, 2, 4, 5, 7, 9, 11], chords: [0, 4, 5, 3], lead: 'marimba', fill: 'flute', bed: ['guitar'], bass: 'bass', drum: { kick: x('X... ..x. X... ....'), clap: x('.... X... .... X...'), shake: x('x.x. x.x. x.x. x.x.') }, dense: 0.72 },
  sad: { t: 'ದುಃಖ', bpm: 60, scale: [0, 2, 3, 7, 9], chords: [0, 3, 2, 0], lead: 'flute', fill: 'piano', bed: ['strings'], drum: {}, dense: 0.4, long: true },
  love: { t: 'ಪ್ರೇಮ', bpm: 76, scale: [0, 2, 4, 5, 7, 9, 11], chords: [0, 5, 3, 4], lead: 'flute', fill: 'guitar', bed: ['piano', 'strings'], bass: 'bass', drum: { tin: x('.... x... .... x.x.'), ge: x('X... .... X... ....') }, dense: 0.5, long: true },
  devotion: { t: 'ಭಕ್ತಿ', bpm: 80, scale: [0, 1, 4, 5, 7, 8, 11], chords: [0, 0, 3, 0], lead: 'flute', fill: 'veena', bed: ['tanpura'], drum: { dha: x('X... ..x. X... ..x.'), na: x('...x x..x ...x x..x'), manjira: x('x... x... x... x...') }, dense: 0.5, drone: true, long: true },
  classical: { t: 'ಶಾಸ್ತ್ರೀಯ (ಸಿತಾರ್, ತಬಲ)', bpm: 96, scale: [0, 2, 4, 6, 7, 9, 11], chords: [0, 0, 0, 0], lead: 'sitar', fill: 'flute', bed: ['tanpura'], drum: { dha: x('X..X X... ...X X..X'), tin: x('.... ..x. x..x ....'), ke: x('.x.. .x.x .x.. .x..') }, dense: 0.74, drone: true },
  folk: { t: 'ಜಾನಪದ (ಡೊಳ್ಳು)', bpm: 124, scale: [0, 2, 5, 7, 9], chords: [0, 3, 0, 3], lead: 'shehnai', fill: 'flute', bed: ['veena'], drum: { dhum: x('X..X ..X. X..X ..X.'), tak: x('..x. xx.x ..x. xxxx'), manjira: x('x.x. x.x. x.x. x.x.') }, dense: 0.7 },
  wedding: { t: 'ಮದುವೆ (ಶಹನಾಯಿ)', bpm: 104, scale: [0, 2, 4, 5, 7, 9, 10], chords: [0, 3, 4, 0], lead: 'shehnai', fill: 'sitar', bed: ['tanpura'], drum: { dha: x('X.x. x.X. x.x. X.x.'), dhum: x('X... ..X. ..X. ....'), manjira: x('x.x. x.x. x.x. x.x.') }, dense: 0.62, drone: true },
  lullaby: { t: 'ಲಾಲಿ', bpm: 66, scale: [0, 2, 4, 7, 9], chords: [0, 3, 0, 4], lead: 'chime', fill: 'flute', bed: ['harp'], drum: {}, dense: 0.5, long: true },
  comedy: { t: 'ಹಾಸ್ಯ', bpm: 132, scale: [0, 2, 3, 4, 6, 7, 9], chords: [0, 4, 0, 4], lead: 'marimba', fill: 'shehnai', bed: ['guitar'], bass: 'bass', drum: { kick: x('X... x... X... x...'), tick: x('..x. ..x. ..x. ..xx'), tom: x('.... .... .... ..x.') }, dense: 0.6 },
  suspense: { t: 'ಕುತೂಹಲ', bpm: 92, scale: [0, 2, 3, 5, 7, 8, 11], chords: [0, 0, 5, 4], lead: 'piano', bed: ['strings'], bass: 'bass', drum: { tick: x('x.x. x.x. x.x. x.x.'), heart: x('X... .... X... ....') }, dense: 0.3, low: -12 },
  horror: { t: 'ಭಯಾನಕ', bpm: 54, scale: [0, 1, 3, 6, 7, 8, 11], chords: [0, 1, 0, 3], lead: 'chime', bed: ['drone'], drum: { heart: x('X... .... .... ....'), taiko: x('.... .... X... ....') }, dense: 0.24, long: true },
  war: { t: 'ಯುದ್ಧ', bpm: 138, scale: [0, 1, 4, 5, 7, 8, 10], chords: [0, 1, 0, 5], lead: 'brass', bed: ['strings'], bass: 'bass', drum: { taiko: x('X..X ..X. X..X X...'), tom: x('.x.. x..x .x.. .xxx'), snare: x('..x. ..x. ..x. ..x.') }, dense: 0.46, low: -12 },
  hero: { t: 'ವೀರ, ಭವ್ಯ', bpm: 100, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 2, 6], lead: 'brass', fill: 'strings', bed: ['strings', 'pad'], bass: 'bass', drum: { taiko: x('X... ..x. X.x. ....'), cymbal: x('X... .... .... ....'), snare: x('.... x... .... x.xx') }, dense: 0.42, low: -12, long: true },
  dance: { t: 'ಡ್ಯಾನ್ಸ್', bpm: 126, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 2, 6], lead: 'synth', fill: 'synth', bed: ['pad'], bass: 'bass', drum: { kick: x('X... X... X... X...'), clap: x('.... X... .... X...'), open: x('..x. ..x. ..x. ..x.'), hat: x('xx.x xx.x xx.x xx.x') }, dense: 0.66 },
  lofi: { t: 'Lo-fi (ಮೃದು)', bpm: 78, scale: [0, 2, 3, 5, 7, 9, 10], chords: [0, 3, 4, 2], lead: 'piano', bed: ['guitar', 'pad'], bass: 'bass', drum: { kick: x('X... ...x ..X. ....'), snare: x('.... X... .... X...'), hat: x('x.x. x.x. x.x. x.x.') }, dense: 0.4, swing: 0.16 },
  tech: { t: 'ತಂತ್ರಜ್ಞಾನ, ಸುದ್ದಿ', bpm: 112, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 6, 4], lead: 'synth', fill: 'chime', bed: ['pad'], bass: 'bass', drum: { kick: x('X... ..X. X... ....'), snare: x('.... x... .... x...'), hat: x('x.x. x.x. x.x. x.xx') }, dense: 0.5 }
};
export const tune = (o: Partial<Tune> = {}): Tune => { const n = (v: unknown, d: number, a: number, b: number) => (Number.isFinite(v) ? Math.max(a, Math.min(b, v as number)) : d); return { style: Object.hasOwn(STYLES, o.style || '') ? o.style! : 'calm', secs: n(o.secs, 30, 4, 600), seed: Math.floor(n(o.seed, 1, 1, 999999)), speed: n(o.speed, 1, 0.5, 1.8), key: Math.round(n(o.key, 0, -7, 7)), tune: o.tune !== false, beat: o.beat !== false, base: o.base !== false }; };

type Step = [number, number, number]; // sixteenth, place in the scale, length
/** two bars of melody: the strong beats sit on the chord, the rest walks nearby */
function phrase(r: () => number, s: Style, chord: (bar: number) => number, end: boolean): Step[] {
  const o: Step[] = [], n = s.scale.length; let p = chord(0) + (r() < 0.5 ? 0 : 2), i = 0; const grid = s.long ? [2, 4, 4, 6, 8] : [1, 2, 2, 2, 4, 3];
  while (i < 32) { const bar = i >> 4, strong = i % 8 === 0, d = Math.min(32 - i, end && i >= 24 ? 32 - i : grid[Math.floor(r() * grid.length)]); if (strong) { const c = [0, 2, 4].map((k) => chord(bar) + k + n * Math.round((p - chord(bar) - k) / n)); p = c.reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a)); } else p += [-2, -1, -1, 1, 1, 2][Math.floor(r() * 6)]; p = Math.max(-1, Math.min(n + 4, p)); if (end && i + d >= 32) p = n * Math.round(p / n); if (strong || (end && i + d >= 32) || r() < s.dense + 0.2) o.push([i, p, d]); i += d; }
  return o;
}
const wait = () => new Promise((ok) => setTimeout(ok));
export async function compose(a: Tune, halted: () => boolean = () => false): Promise<Sound> {
  const s = STYLES[a.style], r = dice(a.seed * 101 + a.style.length * 7), n = s.scale.length, want = 240 / (s.bpm * a.speed);
  // the bars are stretched a little, so the piece ends exactly on time; the last seconds are for the last note to ring
  const tail = Math.min(3, a.secs * 0.2), bars = Math.max(1, Math.round((a.secs - tail) / want)), bar = (a.secs - tail) / bars, q = bar / 16, sa = 261.63 * 2 ** ((a.key + (s.lead === 'flute' || s.lead === 'chime' ? 0 : -2)) / 12), o = sound(a.secs);
  const hz = (p: number, oct = 0) => sa * 2 ** ((s.scale[((p % n) + n) % n] + 12 * (Math.floor(p / n) + oct)) / 12), chord = (b: number) => s.chords[((b % s.chords.length) + s.chords.length) % s.chords.length], at = (b: number, i: number) => b * bar + (i + (i % 2 ? (s.swing || 0) * 2 : 0)) * q;
  const A = phrase(r, s, chord, false), A2 = [...A.filter(([i]) => i < 16), ...phrase(r, s, chord, true).filter(([i]) => i >= 16)], B = phrase(r, s, (b) => chord(b + 2), false), B2 = phrase(r, s, (b) => chord(b + 2), true), form = [A, A2, B, B2, A, B, A2, B2];
  // how full the music is: it opens gently, grows, breathes once and comes back
  const full = (b: number) => { const k = b / bars; return bars < 5 ? 1 : k < 0.12 ? 0.35 : k < 0.3 ? 0.7 : k > 0.55 && k < 0.66 && bars > 11 ? 0.45 : 1; };
  let last = 0; for (let b = 0; b < bars; b++) {
    const c = chord(b), f = full(b), end = b === bars - 1;
    if (a.base) {
      for (const [k, name] of s.bed.entries()) {
        if (name === 'tanpura') [[4, -1], [0, 0], [0, 0], [0, -1]].forEach(([p, oct], i) => PLAY.tanpura(o, at(b, i * 4), hz(p, oct), bar, 0.3, i % 2 ? 0.4 : -0.4)); else if (name === 'drone') { if (b % 2 === 0) PLAY.drone(o, at(b, 0), hz(c, -2), bar * 2 + 1.5, 0.75); }
        else if (name === 'pad' || name === 'strings') for (const [i, p] of [0, 2, 4].entries()) PLAY[name](o, at(b, 0), hz(c + p, name === 'pad' || s.low ? -1 : 0), bar * 0.98, 0.3 * (0.6 + 0.4 * f), (i - 1) * 0.4);
        else if (name === 'veena') { if (f > 0.4) for (const i of [0, 6, 12]) PLAY.veena(o, at(b, i), hz(c, -1), bar / 2, 0.35, -0.35); } else if (k === 0) for (let i = 0; i < 16; i += s.long || s.swing ? 4 : 2) PLAY[name](o, at(b, i), hz(c + [0, 2, 4, 2, n, 4, 2, 4][(i / (s.long || s.swing ? 4 : 2)) % 8], name === 'chime' ? 0 : -1), bar / 3, 0.26 * (i % 8 ? 0.8 : 1), i % 4 ? 0.4 : -0.4);
      }
      if (s.drone && s.bed[0] !== 'tanpura') PLAY.drone(o, at(b, 0), hz(0, -2), bar + 1, 0.3);
      if (s.bass && f > 0.5) for (const i of s.lead === 'synth' ? [2, 6, 10, 14] : s.long ? [0, 8] : [0, 6, 8]) PLAY.bass(o, at(b, i), hz(c, -3 + (hz(c, -3) < 45 ? 1 : 0)), q * (s.long ? 7 : 2.6), 0.62);
    }
    if (a.beat && f > 0.4) for (const [k, pat] of Object.entries(s.drum)) for (let i = 0; i < 16; i++) { if (pat[i] === '.') continue; if (k === 'cymbal' && b % 4) continue; HIT[k](o, Math.max(0, at(b, i) + (r() - 0.5) * 0.006), (pat[i] === 'X' ? 0.62 : 0.4) * (0.55 + 0.45 * f) * (0.88 + r() * 0.24), sa); }
    if (a.beat && b % 4 === 3 && f > 0.6 && !end && Object.keys(s.drum).length > 1) { const k = ['tom', 'tak', 'na', 'snare'].find((v) => s.drum[v]); if (k) for (const i of [12, 13, 14, 15]) HIT[k](o, at(b, i), 0.3 + (i - 12) * 0.07, sa); }
    if (a.tune && b % 2 === 0 && (f > 0.4 || bars < 5 || s.long)) { const part = Math.floor(b / 2), line = form[part % form.length], other = s.fill && part % 4 === 3, name = other ? s.fill! : s.lead; for (const [i, p, d] of line) { if (b + (i >> 4) >= bars) break; const h = hz(p, (s.low && !other ? -1 : 0) + (name === 'chime' ? 1 : 0)), slide = ['flute', 'shehnai'].includes(name) && i && r() < 0.4 ? last : undefined; PLAY[name](o, at(b, i), h, d * q * (['flute', 'shehnai', 'brass', 'strings'].includes(name) ? 0.96 : 1.6), (i % 8 ? 0.42 : 0.5) * (0.75 + 0.25 * f), other ? 0.3 : -0.08, slide); last = h; } }
    if (b % 4 === 3) { await wait(); if (halted()) throw new Error('stop'); }
  }
  // the end: home, held
  const e = bars * bar, held = Math.max(0.4, a.secs - e - 0.6); if (a.base || a.tune) { for (const [i, p] of [0, 2, 4].entries()) PLAY[s.bed[0] === 'drone' ? 'pad' : s.bed[0] === 'tanpura' ? 'veena' : s.bed[0]](o, e, hz(p, -1), held, 0.34, (i - 1) * 0.4); if (a.tune) PLAY[s.lead](o, e, hz(0, s.low ? -1 : 0), held, 0.45); } if (a.beat) for (const k of ['dha', 'taiko', 'dhum', 'kick']) if (s.drum[k]) { HIT[k](o, e, 0.7, sa); break; }
  // even loudness for every style, no clicks at the ends
  let m = 0, w = 0; for (let i = 0; i < o.l.length; i++) { const v = o.l[i] ** 2 + o.r[i] ** 2; w += v; m = Math.max(m, Math.abs(o.l[i]), Math.abs(o.r[i])); } const g = Math.min(0.13 / Math.sqrt(w / (2 * o.l.length) || 1), 0.98 / (m || 1)), z = Math.floor(0.35 * SR); for (let i = 0; i < o.l.length; i++) { const k = g * Math.min(1, i / 200, (o.l.length - i) / z); o.l[i] *= k; o.r[i] *= k; }
  return o;
}
