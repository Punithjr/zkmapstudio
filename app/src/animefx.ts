// The anime film: at which moments a blow lands, someone races along, or eyes are wide, and what the picture does then.
import type { Film, Line } from './film';
import { strokes } from './sounds';

export const ARTS: Record<string, string> = { none: 'ಸಹಜ', anime: 'Anime film (ಚಿತ್ರಿಸಿದಂತೆ)' };
/** what the finished picture draws over the scene; every value from 0 to 1 */
export interface Ink { /** a blow lands: two pictures in stark light and dark */ hit: number; /** lines that run to the middle */ rays: number; /** lines along the way of someone who races: to the right (1) or left (-1) */ race: number; /** changes twelve times a second */ seed: number }
const BLOWS = /^(punch|sword|spear|chop|blaze|bolt|laser|spell|ice|chakra|trishul|eyefire|tandava)$/, SHOCK = /^(scared|wow)$/;
/** people move in twelve pictures a second, as drawn by hand; the camera stays smooth */
export const onTwos = (t: number) => Math.floor(t * 12 + 1e-4) / 12;
const blows = new WeakMap<Line, number[]>();
/** the blows of a film, not closer than 1.1 seconds, so that the picture never flickers */
export function blowsOf(f: Film, l: Line) { let b = blows.get(l); if (!b) { b = []; for (const s of strokes(f, l)) if (BLOWS.test(s.kind) && s.t - (b[b.length - 1] ?? -9) >= 1.1) b.push(s.t); blows.set(l, b); } return b; }
/** racing: which way the fastest one goes on the picture, or 0 */
export function inkAt(f: Film, l: Line, t: number, racing: number, calm: boolean): Ink {
  const it = l.items.find((i) => t < i.t + i.d) || l.items[l.items.length - 1], last = blowsOf(f, l).filter((b) => b <= t + 1e-3).pop(), since = last === undefined ? 9 : t - last, emo = it.shot.who && (SHOCK.test(it.shot.emo) || /!\s*[”"]?\s*$/.test(it.shot.text) && it.shot.emo === 'angry'), lt = t - it.t - it.lead;
  return { hit: calm || since > 2 / 24 ? 0 : 1, rays: Math.max(since < 0.55 ? 1 - since / 0.55 : 0, emo && lt > 0 && lt < 1.1 ? 0.75 * Math.min(1, lt / 0.1) * Math.min(1, (1.1 - lt) / 0.3) : 0), race: racing, seed: Math.floor(t * 12) % 97 };
}
/** the camera leaps closer when a blow lands */
export const punchIn = (f: Film, l: Line, t: number) => { const b = blowsOf(f, l).filter((x) => x <= t + 1e-3).pop(), s = b === undefined ? 9 : t - b; return s > 0.6 ? 1 : 1 - 0.13 * Math.exp(-6 * s); };
