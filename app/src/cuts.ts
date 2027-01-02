// A long film is made scene by scene. Every finished scene is kept in the browser, so work goes on where it stopped:
// after a fault, a closed tab, or a change in one scene. Only when all scenes are there are they joined into the film.
import { only, route, branched } from './five';
import type { Film } from './film';
import { join, type Joined } from './join';
import { filmMp4, type Job, type Made } from './make3d';
import { all } from './people';
import type { Tools } from './studio';

export interface How { shape: string; p: number; fps: number; /** what else a scene is made from, for each scene */ marks?: Record<string, string> }
export interface Cut { /** what the scene was made from */ sig: string; secs: number; bytes: number }
const K = 'zkmap-cuts-v1';
type Kept = Record<string, { how: How; cuts: Record<string, Cut> }>;
const read = (): Kept => { try { const o = JSON.parse(localStorage.getItem(K) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } }, write = (o: Kept) => localStorage.setItem(K, JSON.stringify(o));
const key = (film: string, scene: string) => `cut:${film}:${scene}`, hash = (s: string) => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };

/** the film as it is made: one way through it when the viewer may choose */
export const plain = (f: Film): Film => (branched(f) ? only(f, route(f, {})) : f);
/** one scene as a film of its own; only the first one shows the title */
export const part = (f: Film, i: number): Film => { const s = f.scenes[i], on = new Set(s.on.map((o) => o.id)), mine = all(); return { ...f, title: i ? '' : f.title, sub: i ? '' : f.sub, cast: f.cast.filter((a) => on.has(a.id) || s.shots.some((q) => q.who === a.id)).map((a) => { const p = a.kind === 'man' && a.ref ? mine.find((x) => x.spec.id === a.ref) : undefined; return p ? { ...a, spec: { ...p.spec, toon: a.spec?.toon, anime: a.spec?.anime } } : a; }), scenes: [{ ...s, ask: undefined, ways: undefined, next: undefined }] }; };
export const sign = (f: Film, i: number, h: How) => hash(JSON.stringify([part({ ...f, aspect: h.shape as Film['aspect'] }, i), h.p, h.fps, ...(h.marks ? [h.marks[f.scenes[i].id]] : [])]));
export const howOf = (id: string): How | undefined => read()[id]?.how;
export const cutsOf = (id: string): Record<string, Cut> => read()[id]?.cuts || {};
export const keepHow = (id: string, how: How) => { const o = read(); o[id] = { how, cuts: o[id]?.cuts || {} }; write(o); };
/** scenes that are kept and still fit the film as it is now */
export async function ready(f: Film, h: How, t: Tools): Promise<Record<string, Cut>> { const c = cutsOf(f.id), out: Record<string, Cut> = {}; for (let i = 0; i < f.scenes.length; i++) { const s = f.scenes[i], k = c[s.id]; if (k && k.sig === sign(f, i, h) && (await t.getPic(key(f.id, s.id)))?.size === k.bytes) out[s.id] = k; } return out; }
export const cutFile = (film: string, scene: string, t: Tools) => t.getPic(key(film, scene));

/** makes one scene and keeps it. What is thrown says why it did not work */
export async function make(f: Film, i: number, h: How, j: Omit<Job, 'shape' | 'p' | 'fps'>, by: (f: Film, j: Job) => Promise<Made> = filmMp4): Promise<Cut> {
  const sig = sign(f, i, h), id = f.scenes[i].id, r = await by(part(f, i), { ...j, ...h }); try { await j.tools.putPic(key(f.id, id), r.blob); } catch (e) { console.error(e); throw new Error('room'); }
  const cut: Cut = { sig, secs: r.secs, bytes: r.blob.size }, o = read(); o[f.id] = { how: { shape: h.shape, p: h.p, fps: h.fps }, cuts: { ...o[f.id]?.cuts, [id]: cut } }; write(o); return cut;
}
/** the whole film; only when every scene is there */
export async function whole(f: Film, h: How, t: Tools): Promise<Joined> { const c = await ready(f, h, t), l: Blob[] = []; for (const s of f.scenes) { const b = c[s.id] && (await cutFile(f.id, s.id, t)); if (!b) throw new Error('missing'); l.push(b); } return join(l); }
/** takes away the kept scenes of a film; the film itself stays */
export async function clear(id: string, t: Tools, keepThese: string[] = []) { const o = read(), c = o[id]?.cuts || {}; for (const s of Object.keys(c)) if (!keepThese.includes(s)) { await t.delPic(key(id, s)).catch(() => {}); delete c[s]; } if (o[id] && !Object.keys(c).length) delete o[id]; write(o); }
/** scenes of films that are no longer there only take up room */
export async function tidy(films: string[], t: Tools) { for (const id of Object.keys(read())) if (!films.includes(id) && !id.startsWith('long-') /* see long.ts */) await clear(id, t); }
