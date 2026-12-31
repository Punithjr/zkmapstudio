// The shots of an AI Cartoon made by the studio itself: no other app, no daily limit, no key. A shot becomes a scene of its own in one quick film.
import * as F from './film';
import type { Actor, Clip, Film, Line, Scene } from './film';
import { FilmStage } from './filmstage';
import { INSIDE } from './world';
import { uid } from './people';
import type { Cut, Kit } from './cartoon';

const EMO: Record<string, string> = { calm: 'calm', happy: 'happy', smile: 'happy', proud: 'happy', pout: 'angry', angry: 'angry', wow: 'wow', scared: 'scared', sad: 'sad', naughty: 'happy', love: 'happy' }, CAM: Record<string, string> = { low: 'low', mid: 'mid', close: 'close', over: 'over', run: 'follow', wide: 'wide', two: 'orbit' }, STYLE: Record<string, 'toon' | 'anime' | 'real'> = { soft: 'toon', anime: 'anime', real: 'real' };
const actors = (k: Kit): Actor[] => k.cast.map((p) => { const a = k.film?.cast.find((x) => x.id === p.id); return { ...(a && !p.kind ? a : { ...F.actorOf(p.name, p.kind || 'man'), id: p.id }), name: p.name, voice: p.voice, pitch: p.pitch }; });
/** the scene of one shot, with what the user changed */
function sceneOf(k: Kit, c: Cut, cast: Actor[], fast: Actor[], clip?: Clip): { scene: Scene; id: string } {
  const src = k.film?.scenes.find((s) => s.shots.some((x) => x.id === c.shot)), ki = src ? src.shots.findIndex((x) => x.id === c.shot) : 0, place = c.at || src?.place || 'village', here = c.who.filter((id) => cast.some((a) => a.id === id)), id = `${c.id}${uid()}`, at = (o: string) => (src && F.where(src, o, ki));
  const same = c.was?.who === c.who.join(), on = !src ? F.line(cast, here, INSIDE.includes(place)) : src.on.filter((o) => cast.some((a) => a.id === o.id) && (same || here.includes(o.id))).map((o) => ({ ...o, ...at(o.id)! })), far = Math.max(0, ...on.map((o) => o.x));
  let n = 0; if (src) for (const w of here) if (!on.some((o) => o.id === w)) on.push({ id: w, x: far + ++n, z: 0, rot: null }); if (c.at && INSIDE.includes(c.at)) for (const o of on) { o.x = Math.max(-3.2, Math.min(3.2, o.x)); o.z = Math.max(-1.5, Math.min(1.5, o.z)); }
  const old = src?.shots[ki], acts = Object.fromEntries(Object.entries(old?.acts || {}).filter(([w]) => on.some((o) => o.id === w)).map(([w, a]) => [w, { ...a }])), lead = c.by || here[0], emo = EMO[c.to] || 'calm';
  if (lead && on.some((o) => o.id === lead)) { const a = (acts[lead] ||= { move: 'stand', feel: 'none' }); if (!old || c.was?.to !== c.to) a.feel = F.FACE_OF[emo]; if (c.move) { a.move = c.move; if (!/^(walk|run|crawl|fly)$/.test(c.move)) { delete a.x; delete a.z; } else if (a.x === undefined) { const o = on.find((x) => x.id === lead)!; a.x = o.x; a.z = o.z + (INSIDE.includes(place) ? 0.6 : 1.5); o.z -= INSIDE.includes(place) ? 0.6 : 1.5; } } }
  let secs = c.secs; const shot = F.shot({ id, text: c.say, who: c.say.trim() ? c.by : '', emo, cam: old && c.was?.cam === c.cam && old.cam !== 'auto' ? old.cam : CAM[c.cam], acts, own: !!clip }), scene = F.scene({ place, time: src?.time || 'day', weather: src?.weather || 'none', on, props: c.at && c.at !== src?.place ? [] : src?.props || [], shots: [shot] });
  for (const w of Object.keys(acts)) secs = Math.max(secs, Math.min(7, F.walkTime({ cast } as Film, scene, w, 0) + 0.2)); shot.secs = secs; if (k.look !== 'soft' && !c.say.trim() && !clip) keepGoing(scene, fast); return { scene, id };
}
/** taller people arrive sooner than the small cartoon ones and would stand and wait: their way starts further back, and the shot ends when they arrive */
function keepGoing(scene: Scene, cast: Actor[]) {
  const shot = scene.shots[0], room = INSIDE.includes(scene.place), f = { cast } as Film, went = Object.keys(shot.acts).filter((w) => /^(walk|run)$/.test(shot.acts[w].move) && F.walkTime(f, scene, w, 0) > 0.3), time = () => Math.max(...went.map((w) => F.walkTime(f, scene, w, 0))); if (!went.length || time() >= shot.secs) return;
  /* on inside a room a little further, then back from the start: not into the furniture, not beside one who stands, and never out of the sight of the wide camera */
  const ways = went.map((w) => { const a = shot.acts[w], o = scene.on.find((q) => q.id === w)!, T = F.walkTime(f, scene, w, 0); return { a, o, T, x: o.x, z: o.z, dx: (a.x! - o.x) / T, dz: (a.z! - o.z) / T, more: 0 }; });
  const free = (o: Scene['on'][0], x: number, z: number) => Math.abs(x) < (room ? 3 : 7.8) && (!room || z > -2) && scene.on.every((q) => q === o || went.includes(q.id) || Math.hypot(q.x - x, q.z - z) > 1.65), goal = shot.secs * 0.85;
  if (room) for (const w of ways) while (w.T < goal && Math.abs(w.a.x! + w.dx * 0.05) < 1.6 && w.a.z! + w.dz * 0.05 < 2.1) { w.a.x! += w.dx * 0.05; w.a.z! += w.dz * 0.05; w.T += 0.05; }
  for (const w of ways) while (w.T + w.more < goal && free(w.o, w.x - w.dx * (w.more + 0.05), w.z - w.dz * (w.more + 0.05))) w.more += 0.05;
  const want = Math.max(...ways.map((w) => w.T), Math.min(...ways.map((w) => w.T + w.more))); for (const w of ways) { const s = Math.min(w.more, Math.max(0, want - w.T)); w.o.x = w.x - w.dx * s; w.o.z = w.z - w.dz * s; }
  shot.secs = Math.max(1.4, time());
}
export interface Filmed { film: Film; line: Line }
/** all given shots as one film without title and subtitles; the page writes those itself */
export function filmed(k: Kit, l: { cut: Cut; clip?: Clip }[], env?: (c: Clip) => number[]): Filmed {
  const cast = actors(k), fast = F.styled(F.film({ cast }), STYLE[k.look] || 'toon').cast, clips = new Map<string, Clip>(), scenes = l.map((x) => { const s = sceneOf(k, x.cut, cast, fast, x.clip); if (x.clip) clips.set(s.id, x.clip); return s.scene; });
  const f: Film = F.styled(F.film({ title: '', reel: true, subs: false, four: 'none', aspect: k.aspect, cast, scenes, genre: k.film?.genre, grade: k.film?.grade }), STYLE[k.look] || 'toon'); return { film: f, line: F.timeline(f, clips, env) };
}
/** what a still depends on */
export const sign = (k: Kit, c: Cut) => JSON.stringify([k.look, k.aspect, k.cast.map((p) => [p.id, p.kind]), c.shot, c.at, c.move, c.who, c.to, c.cam, c.by, !!c.say.trim()]);
/** small pictures of the shots, one after the other */
export async function stills(k: Kit, cuts: Cut[], got: (id: string, url: string) => void, halted: () => boolean) {
  const { film, line } = filmed(k, cuts.map((cut) => ({ cut }))), s = new FilmStage(document.createElement('div')), [W, H] = k.aspect === '16:9' ? [480, 270] : k.aspect === '9:16' ? [270, 480] : [360, 360]; s.editable = false;
  try { await s.load(film, line, 0); for (const it of line.items) { if (halted()) return; const c = await s.frame(it.t + it.d * 0.55, W, H, true); got(cuts[it.si].id, c.toDataURL('image/jpeg', 0.85)); await new Promise((r) => setTimeout(r)); } } finally { s.dispose(); }
}
export async function stage(f: Filmed, say: (t: string) => void): Promise<FilmStage> { const s = new FilmStage(document.createElement('div')); s.detail = 1; s.editable = false; try { await s.load(f.film, f.line, 0, say); } catch (e) { s.dispose(); throw e; } return s; }

/** a story as a film, whose people and shots the cartoon shares */
export const told = (P: any): { film: Film; shots: string[] } => { const film = F.fromStory(P); return { film, shots: film.scenes.flatMap((s) => s.shots.map((x) => x.id)) }; };
/** the original sample in 3D: grandfather's turban */
export function turbanFilm(): Film {
  const c = F.actorOf('ಚಿನ್ನು', 'boy'), m = F.actorOf('ಅಮ್ಮ', 'woman', { cloth: '#d99a1e' }); c.size = 0.78; c.pitch = 80;
  c.spec = { ...c.spec!, age: 6, height: -0.5, weight: 0.4, skin: 0.4, face: { faceFat: 0.5, cheek: 0.3, eyeSize: 0.7, faceLong: -0.4, noseWidth: -0.3 }, outfit: 'tee', extras: ['turban'], cloth: { tee: { color: '#1fa3a3' }, turban: { color: '#b3202c', edge: '#e6b93c', print: 'plain' } } }; m.spec = { ...m.spec!, age: 27 };
  const a = (move: string, feel = 'none', x?: number, z?: number) => ({ move, feel, ...(x === undefined ? {} : { x, z }) }), at = (id: string, x: number, z: number, rot: number | null = null) => ({ id, x, z, rot }), C = c.id, M = m.id;
  return F.fix(F.film({ title: 'ಅಜ್ಜನ ಪೇಟ', reel: true, cast: [c, m], scenes: [
    F.scene({ place: 'hall', on: [at(C, 0, -1.2)], shots: [F.shot({ cam: 'low', acts: { [C]: a('walk', 'angry', 0, 0.9) } })] }),
    F.scene({ place: 'hall', on: [at(M, 0.9, -0.6, 0), at(C, -0.8, 0.8, 0.3)], shots: [F.shot({ cam: 'mid', acts: { [M]: a('stand', 'surprise') } }), F.shot({ cam: 'mid', acts: { [C]: a('stand', 'angry'), [M]: a('point', 'none') } })] }),
    /* she stands beside the line he runs along, so that his turban never hides her face, in a tall picture too */
    F.scene({ place: 'hall', on: [at(C, 0.1, -0.35, 0.25), at(M, -0.78, -2.15)], shots: [F.shot({ cam: 'follow', acts: { [C]: a('run', 'smile', 0.9, 1.6), [M]: a('stand', 'surprise') } })] }),
    F.scene({ place: 'village', on: [at(C, -2.4, 1.2), at(M, -5.2, 0.5)], shots: [F.shot({ cam: 'wide', acts: { [C]: a('run', 'smile', 1.6, 1.2), [M]: a('run', 'surprise', 0.2, 0.5) } })] }),
    F.scene({ place: 'village', on: [at(C, -0.35, 0.5, 0.15), at(M, 0.55, 0.1, -0.2)], shots: [F.shot({ cam: 'low', acts: { [C]: a('idea', 'smile') } }), F.shot({ cam: 'close', acts: { [C]: a('stand', 'surprise') } }), F.shot({ cam: 'mid', acts: { [M]: a('lift', 'smile') } }), F.shot({ cam: 'mid', acts: { [M]: a('tickle', 'smile') } }), F.shot({ cam: 'mid', acts: { [M]: a('hug', 'smile') } })] })
  ] }));
}
