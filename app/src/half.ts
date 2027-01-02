// A long video that stops half way (the page closes, the phone sleeps, the person stops it) goes on from where it was.
// Every two seconds of finished pictures are put into the browser's store; when the same video is asked for again they are
// used as they are. Only the very same film, size and version of the studio count as the same video.
import type { Film, Line } from './film';
import { all } from './people';
import type { Tools } from './studio';

export interface Keep { n: number; get(i: number): Promise<Blob | undefined>; put(i: number, b: Blob): Promise<void>; clear(): Promise<void> }
export interface Half { key: string; id: string; scenes: number; n: number; /** how many pieces the whole video has */ of: number; W: number; H: number; at: number }
/** pictures in one piece, and how many unfinished videos are kept */
const PIECE = 48, MOST = 2, IX = 'zkmap-half';
const read = (): Half[] => { try { const l = JSON.parse(localStorage.getItem(IX) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.key && x.n >= 0) : []; } catch { return []; } };
const write = (l: Half[]) => { try { localStorage.setItem(IX, JSON.stringify(l)); return true; } catch { return false; } };
const slot = (key: string, i: number) => `half:${key}:${i}`;
const drop = async (t: Tools, h: Half) => { for (let i = 0; i <= h.n; i++) await t.delPic(slot(h.key, i)).catch(() => {}); };

/** the unfinished video of a film, if there is one */
export const halfOf = (f: Film | null | undefined): Half | undefined => (f ? read().find((h) => h.id === f.id && h.scenes === f.scenes.length && h.n > 0) : undefined);
export const partOf = (h: Half) => Math.floor(Math.min(0.99, h.n / h.of) * 100);

const sum = async (s: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
const build = () => document.querySelector<HTMLScriptElement>('script[type=module][src*="assets/"]')?.src.split('/').pop() || '';
/** opens the pieces of this very video; undefined where they cannot be kept, then it is simply made without them */
export async function keeper(t: Tools, f: Film, l: Line, W: number, H: number, fps: number): Promise<Keep | undefined> {
  try {
    const refs = new Set(f.cast.map((c) => c.ref)), key = await sum(JSON.stringify([build(), W, H, fps, f, all().filter((p) => refs.has(p.spec.id)).map((p) => p.spec), l.items.map((i) => [Math.round(i.t * 1000), Math.round(i.d * 1000), Math.round(i.say * 1000)])]));
    let ix = read(), me = ix.find((h) => h.key === key); const old = ix.filter((h) => h.key !== key).sort((a, b) => b.at - a.at), go = old.filter((h, i) => i >= MOST - 1 || (h.id === f.id && h.scenes === f.scenes.length && h.W === W && h.H === H)); // an older state of the same film is of no use any more
    for (const h of go) await drop(t, h); me ??= { key, id: f.id, scenes: f.scenes.length, n: 0, of: Math.max(1, Math.ceil(l.total * fps / PIECE)), W, H, at: 0 }; me.at = Date.now(); const mine = me; if (!write([mine, ...old.filter((h) => !go.includes(h))])) return undefined;
    let dead = false; const k: Keep = {
      n: mine.n, get: (i) => t.getPic(slot(key, i)),
      put: async (i, b) => { if (dead || i !== mine.n) return; try { await t.putPic(slot(key, i), b); mine.n = k.n = i + 1; mine.at = Date.now(); write([mine, ...read().filter((h) => h.key !== key)]); } catch (e) { dead = true; console.warn('half', e); await k.clear(); } /* no room: the video itself goes on */ },
      clear: async () => { await drop(t, mine); mine.n = k.n = 0; write(read().filter((h) => h.key !== key)); }
    }; return k;
  } catch (e) { console.warn('half', e); return undefined; }
}
/** the person does not want to go on with it */
export async function forget(t: Tools, h: Half) { await drop(t, h); write(read().filter((x) => x.key !== h.key)); }
