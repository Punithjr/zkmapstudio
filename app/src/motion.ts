// A movement made by the user: ready moves in a row, own poses, face, place and words on one timeline.
import * as THREE from 'three';
import { beastPace, type Beast } from './beast';
import { bend, blend, sway } from './flow';
import { actorOf, fixActor, mouth, MOVES_A, type Actor } from './film';
import { equip } from './jobs';
import { FEEL, feelOn, lidOf, LOOKS, lookTo, MOVES, pose, seat, type Human } from './human';
import { uid } from './people';

export interface Block { id: string; move: string; d: number; mix: number; speed: number; go: boolean; from: number }
export interface PoseKey { id: string; t: number; q: Record<string, number[]> }
export interface FaceKey { id: string; t: number; feel: string; k: number }
export interface PlaceKey { id: string; t: number; x: number; y: number; z: number; yaw: number }
export interface Say { id: string; t: number; text: string; secs: number; own: boolean }
export interface CapInfo { id: string; name: string; secs: number }
export interface Motion { id: string; name: string; actor: Actor; loop: boolean; rate: number; blocks: Block[]; poses: PoseKey[]; faces: FaceKey[]; places: PlaceKey[]; says: Say[]; caps: CapInfo[]; /** speed grows and fades between movements, and the chest swings after a stop */ flow?: boolean }
export interface Saved { motion: Motion; pic: string }
type V3 = THREE.Vector3; type Q = THREE.Quaternion;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x)), ease = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, r3 = (n: number) => +n.toFixed(3);

/* ---------- keeping ---------- */
const K = 'zkmap-moves3d-v1';
export function motions(): Saved[] { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.motion?.id && Array.isArray(x.motion.blocks)).map((x) => ({ motion: fixMotion(x.motion), pic: /^data:image\/jpeg;base64,[\w+/=]+$/.test(x.pic) ? x.pic : '' })) : []; } catch { return []; } }
export function keepMotions(l: Saved[]) { try { localStorage.setItem(K, JSON.stringify(l)); cache = null; dispatchEvent(new Event('zkmap-moves')); return true; } catch { return false; } }
let cache: { raw: string; m: Map<string, Motion> } | null = null;
/** saved movements by id; read again only after a change */
export function mine(): Map<string, Motion> { const raw = localStorage.getItem(K) || ''; if (cache?.raw !== raw) cache = { raw, m: new Map(motions().map((x) => [x.motion.id, x.motion])) }; return cache.m; }
export const myMoves = (a: Actor): Record<string, string> => Object.fromEntries([...mine().values()].filter((m) => m.actor.kind === a.kind && (a.kind === 'man' || m.actor.ref === a.ref)).map((m) => ['my:' + m.id, '★ ' + (m.name || 'ನನ್ನ ಚಲನೆ')]));
export const myMove = (move: string) => (move.startsWith('my:') ? mine().get(move.slice(3)) : undefined);

export const block = (move: string, o: Partial<Block> = {}): Block => ({ id: uid(), move, d: 2, mix: 0.3, speed: 1, go: false, from: 0, ...o });
export const motion = (o: Partial<Motion> = {}): Motion => ({ id: uid(), name: '', actor: actorOf('ರಾಮು', 'farmer'), loop: false, rate: 135, blocks: [block('stand', { d: 4 })], poses: [], faces: [], places: [], says: [], caps: [], flow: true, ...o });
/** the first animals of this studio had other bone names */
const OLD: Record<string, string> = { root: 'Root', hips: 'Root', chest: 'spine', neck: 'neck_01', ...Object.fromEntries([['fl', 'f_l'], ['fr', 'f_r'], ['bl', 'h_l'], ['br', 'h_r']].flatMap(([a, b]) => ['_up', '_low', '_foot'].map((n, i) => [a + (i + 1), b + n]))) };
export function fixMotion(o: any): Motion {
  const num = (x: unknown, lo: number, hi: number, d: number) => (typeof x === 'number' && isFinite(x) ? clamp(x, lo, hi) : d), list = (x: unknown): any[] => (Array.isArray(x) ? x.filter((y) => y && typeof y === 'object').slice(0, 2000) : []), key = (x: unknown) => (typeof x === 'string' && /^[\w-]{1,40}$/.test(x) ? x : uid()), t = (x: any) => num(x.t, 0, 600, 0), sort = <T extends { t: number }>(l: T[]) => l.sort((a, b) => a.t - b.t);
  const actor = fixActor(o.actor || {}), caps: CapInfo[] = list(o.caps).map((c) => ({ id: key(c.id), name: String(c.name ?? '').slice(0, 80), secs: num(c.secs, 0.1, 600, 1) })), moves = actor.kind === 'man' ? MOVES : MOVES_A, known = (x: unknown) => typeof x === 'string' && (Object.hasOwn(moves, x) || caps.some((c) => 'cap:' + c.id === x));
  const m: Motion = { id: key(o.id), name: String(o.name ?? '').slice(0, 60), actor, loop: !!o.loop, flow: !!o.flow, rate: num(o.rate, 80, 220, 135), caps, blocks: list(o.blocks).map((b) => ({ id: key(b.id), move: known(b.move) ? b.move : 'stand', d: num(b.d, 0.2, 300, 2), mix: num(b.mix, 0, 2, 0.3), speed: num(b.speed, 0.2, 3, 1), go: !!b.go, from: num(b.from, 0, 600, 0) })),
    poses: sort(list(o.poses).map((p) => ({ id: key(p.id), t: t(p), q: Object.fromEntries(Object.entries((p.q || {}) as Record<string, unknown>).filter(([k, q]) => /^\w{1,24}$/.test(k) && Array.isArray(q) && q.length === 4 && q.every((n) => typeof n === 'number' && isFinite(n)) && Math.hypot(...q) > 0.5).map(([k, q]) => [actor.kind === 'animal' && Object.hasOwn(OLD, k) ? OLD[k] : k, q])) as Record<string, number[]> }))),
    faces: sort(list(o.faces).map((f) => ({ id: key(f.id), t: t(f), feel: Object.hasOwn(FEEL, f.feel) ? f.feel : 'none', k: num(f.k, 0, 1, 0.9) }))), places: sort(list(o.places).map((p) => ({ id: key(p.id), t: t(p), x: num(p.x, -30, 30, 0), y: num(p.y, 0, 10, 0), z: num(p.z, -30, 30, 0), yaw: num(p.yaw, -40, 40, 0) }))), says: sort(list(o.says).map((s) => ({ id: key(s.id), t: t(s), text: String(s.text ?? '').slice(0, 1000), secs: num(s.secs, 0, 300, 0), own: !!s.own }))) };
  if (!m.blocks.length) m.blocks.push(block('stand')); return m;
}
export const sayLong = (s: Say) => s.secs || Math.max(0.6, s.text.length * 0.085);
export const total = (m: Motion) => Math.max(0.2, m.blocks.reduce((a, b) => a + b.d, 0), ...m.says.map((s) => s.t + sayLong(s) + 0.2));
/** a new key; a first key later than the start leaves the time before it as it was */
export function putKey<T extends { id: string; t: number }>(l: T[], one: T, rest: Omit<T, 'id' | 't'>): T[] { const i = l.findIndex((k) => Math.abs(k.t - one.t) < 0.045); if (i >= 0) return l.map((k, j) => (j === i ? { ...one, id: k.id, t: k.t } : k)); const n = [...l, one]; if (!l.length && one.t > 0.25) n.push({ ...rest, id: uid(), t: r3(Math.max(0, one.t - 0.5)) } as T); return n.sort((a, b) => a.t - b.t); }

/* ---------- recorded movement (from a BVH file or a video) ---------- */
export const CAPB = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r', 'neck_01', 'head', 'thigh_l', 'calf_l', 'foot_l', 'thigh_r', 'calf_r', 'foot_r'];
/** q: turns of the bones above, frame by frame; p: place on the floor and height of the lowest point, in body heights */
export interface Cap { fps: number; n: number; q: Float32Array; p: Float32Array }
const caps = new Map<string, Cap>();
export function packCap(c: Cap): Blob { const q = Int16Array.from(c.q, (x) => Math.round(clamp(x, -1, 1) * 32767)); return new Blob([new Uint32Array([0x5043415a, c.fps, c.n, CAPB.length]), c.p as Float32Array<ArrayBuffer>, q], { type: 'application/octet-stream' }); }
export async function unpackCap(b: Blob): Promise<Cap> { const a = await b.arrayBuffer(), h = new Uint32Array(a, 0, 4), n = h[2]; if (h[0] !== 0x5043415a || h[3] !== CAPB.length || a.byteLength !== 16 + n * 12 + n * CAPB.length * 8) throw new Error('cap'); return { fps: h[1], n, p: new Float32Array(a.slice(16, 16 + n * 12)), q: Float32Array.from(new Int16Array(a.slice(16 + n * 12)), (x) => x / 32767) }; }
export const capKey = (id: string) => 'mo:' + id;
export function setCap(id: string, c: Cap) { caps.set(id, c); }
export const capOf = (id: string) => caps.get(id);
/** brings the recordings that a movement needs; says which are missing */
export async function loadCaps(m: Motion): Promise<string[]> { const lost: string[] = [], get = window.__studio?.tools.getPic; for (const id of new Set(m.blocks.filter((b) => b.move.startsWith('cap:')).map((b) => b.move.slice(4)))) { if (caps.has(id)) continue; try { const b = await get?.(capKey(id)); if (!b) throw new Error('none'); caps.set(id, await unpackCap(b)); } catch { lost.push(m.caps.find((c) => c.id === id)?.name || id); } } return lost; }

/* ---------- one moment ---------- */
export interface Body { man?: Human; beast?: Beast; stool?: THREE.Group; /** tools and work benches */ gear?: THREE.Group; place?: string }
export const bonesOf = (b: Body): Record<string, THREE.Object3D> => (b.man ? b.man.bones : b.beast!.bones);
const LOWJ = ['foot_l', 'foot_r', 'ball_l', 'ball_r', 'hand_l', 'hand_r', 'pelvis', 'head', 'calf_l', 'calf_r'], q0 = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), v0 = V();
/** the lowest part of the body, in the height of its own floor */
function low(m: Human) { m.root.updateMatrixWorld(true); let y = 1e9; for (const j of LOWJ) { const pad = /foot|ball/.test(j) ? m.rest[j].y - m.floor : (j === 'pelvis' ? 0.068 : j === 'head' ? (m.spec.toon ? 0.12 : 0.05) : j[0] === 'c' ? 0.035 : 0.02) * m.tall; y = Math.min(y, m.root.worldToLocal(m.bones[j].getWorldPosition(v0)).y - pad); } return y - m.floor; }
/** recordings are kept against the resting body of the lifelike people; the forearms and hands of cartoon people rest another way */
const MAN: Record<string, number[]> = { upperarm: [0.659, -0.752, 0], lowerarm: [0.51, -0.51, 0.692], hand: [0.434, -0.49, 0.756], thigh: [0.1, -0.991, 0.09], calf: [0.1, -0.993, -0.05], foot: [0.036, -0.463, 0.886] }, KNUCKLE = [-0.384, 0.425, 0.82], NEXT: Record<string, string> = { upperarm: 'lowerarm', lowerarm: 'hand', hand: 'middle_01', thigh: 'calf', calf: 'foot', foot: 'ball' };
const manDir = (a: number[], s: string) => V(s === 'l' ? a[0] : -a[0], a[1], a[2]).normalize();
/** the resting joints that a recording is measured against */
export function restOf(m: Human): Record<string, V3> { if (!m.spec.toon) return m.rest; const o: Record<string, V3> = {}; for (const s of ['l', 'r']) { for (const a of [['upperarm', 'lowerarm', 'hand'], ['thigh', 'calf', 'foot']]) { const p = V(); for (const b of a) { o[`${b}_${s}`] = p.clone(); p.add(manDir(MAN[b], s)); o[`${NEXT[b]}_${s}`] = p.clone(); } } o['pinky_01_' + s] = o['middle_01_' + s].clone(); o['index_01_' + s] = o['middle_01_' + s].clone().add(manDir(KNUCKLE, s)); } return o; }
const fits = new WeakMap<Human, Record<string, Q>>();
function fitOf(m: Human) { let f = fits.get(m); if (f) return f; f = {}; const T = m.rest, R = restOf(m), frame = (r: Record<string, V3>, s: string) => { const x = r['middle_01_' + s].clone().sub(r['hand_' + s]).normalize(), z = r['index_01_' + s].clone().sub(r['pinky_01_' + s]).cross(x).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z)); }; for (const s of ['l', 'r']) { for (const b of ['upperarm', 'lowerarm', 'thigh', 'calf']) { const d = (r: Record<string, V3>) => r[`${NEXT[b]}_${s}`].clone().sub(r[`${b}_${s}`]).normalize(); f[`${b}_${s}`] = new THREE.Quaternion().setFromUnitVectors(d(T), d(R)); } f['hand_' + s] = frame(R, s).multiply(frame(T, s).invert()); } fits.set(m, f); return f; }
const ABOVE: Record<string, string> = { lowerarm: 'upperarm', hand: 'lowerarm', calf: 'thigh', foot: 'calf' };
function playCap(m: Human, id: string, t: number) {
  pose(m, 'stand', 0); const c = caps.get(id); if (!c) return; const f = clamp(t * c.fps, 0, c.n - 1), i = Math.floor(f), j = Math.min(c.n - 1, i + 1), k = f - i, N = CAPB.length, fit = m.spec.toon ? fitOf(m) : null; m.bones.pelvis.position.copy(m.rest.pelvis).sub(m.rest.Root);
  CAPB.forEach((b, x) => { const a = (i * N + x) * 4, e = (j * N + x) * 4; qa.fromArray(c.q, a).normalize(); qb.fromArray(c.q, e).normalize(); m.bones[b].quaternion.copy(qa.slerp(qb, k)); if (fit) { if (fit[b]) m.bones[b].quaternion.multiply(fit[b]); const up = ABOVE[b.slice(0, -2)]; if (up) m.bones[b].quaternion.premultiply(qb.copy(fit[up + b.slice(-2)]).invert()); } }); m.bones.ball_l.quaternion.identity(); m.bones.ball_r.quaternion.identity();
  m.root.position.y = 0; m.root.position.y = -m.floor - low(m) + (c.p[i * 3 + 1] * (1 - k) + c.p[j * 3 + 1] * k) * m.tall;
}
function ready(b: Body, k: Block, t: number, talk: Record<string, number>, feel: string) { const u = k.from + t * k.speed; if (b.man) { if (k.move.startsWith('cap:')) playCap(b.man, k.move.slice(4), u); else { b.man.going = k.go; pose(b.man, k.move, u); } } else b.beast!.pose(k.move, u, feel, talk); }
export function blockAt(m: Motion, t: number) { let a = 0; for (let i = 0; i < m.blocks.length; i++) { const b = m.blocks[i]; if (t < a + b.d || i === m.blocks.length - 1) return { i, a, b }; a += b.d; } return { i: 0, a: 0, b: m.blocks[0] }; }
/** the user's own turns at a moment */
export function turnsAt(m: Motion, t: number): Record<string, number[]> {
  const l = m.poses; if (!l.length) return {}; let j = l.findIndex((k) => k.t > t); if (j === 0) return l[0].q; if (j < 0) return l[l.length - 1].q; const a = l[j - 1], b = l[j], u = ease((t - a.t) / Math.max(0.001, b.t - a.t)), out: Record<string, number[]> = {}; for (const n of new Set([...Object.keys(a.q), ...Object.keys(b.q)])) out[n] = qa.fromArray(a.q[n] || [0, 0, 0, 1]).slerp(qb.fromArray(b.q[n] || [0, 0, 0, 1]), u).toArray(); return out;
}
export function placeAt(m: Motion, t: number) { const l = m.places; if (!l.length) return { x: 0, y: 0, z: 0, yaw: 0 }; const j = l.findIndex((k) => k.t > t), a = l[j < 0 ? l.length - 1 : Math.max(0, j - 1)], b = j < 0 ? a : l[j], u = a === b ? 0 : ease((t - a.t) / Math.max(0.001, b.t - a.t)), f = (k: 'x' | 'y' | 'z' | 'yaw') => a[k] + (b[k] - a[k]) * u; return { x: f('x'), y: f('y'), z: f('z'), yaw: f('yaw') }; }
/** how far walking has carried the body: added up in small steps along the way it looks */
const ways = new WeakMap<Motion, { k: string; x: number[]; v: number[] }>(); const STEP = 1 / 20;
function way(m: Motion, b: Body, t: number) {
  if (!m.blocks.some((k) => k.go)) return [0, 0]; const S = b.man ? b.man.tall : b.beast!.h, k = `${b.man ? (b.man.spec.toon ? 't' : '') + b.man.tall : b.beast!.spec.kind}|${m.blocks.map((x) => (x.move.startsWith('cap:') && caps.has(x.move.slice(4)) ? 1 : 0)).join('')}`; let w = ways.get(m); if (!w || w.k !== k) { w = { k, x: [0, 0], v: [] }; ways.set(m, w); const T = m.blocks.reduce((a, q) => a + q.d, 0); let x = 0, z = 0;
    /** metres sideways and forward in one step, u seconds into a part; it may be asked beyond the end of the part */
    const pace = (q: Block, u: number): [number, number] => { if (!q.go) return [0, 0]; const id = q.move.slice(4), c = q.move.startsWith('cap:') ? caps.get(id) : null; if (c) { const g = (u: number, i: number) => { const f = clamp((q.from + u * q.speed) * c.fps, 0, c.n - 1), n = Math.floor(f), o = Math.min(c.n - 1, n + 1); return (c.p[n * 3 + i] * (1 - f + n) + c.p[o * 3 + i] * (f - n)) * S; }; return [g(u + STEP, 0) - g(u, 0), g(u + STEP, 2) - g(u, 2)]; } if (!(m.flow ? /^(walk|run|fly|soar|dash|jump)$/ : /^(walk|run|fly|soar|dash)$/).test(q.move)) return [0, 0]; const run = q.move === 'run' || q.move === 'jump'; return [0, (b.man ? (q.move === 'soar' ? 4.5 : q.move === 'dash' ? 8 : run ? 3 : 1.2) * (S / 1.7) * (b.man.spec.toon ? 0.6 : 1) : beastPace(b.beast!.spec, run ? 'run' : q.move)) * q.speed * STEP]; };
    for (let s = 0; s < T; s += STEP) { const { b: q, a, i } = blockAt(m, s); let [vx, vz] = pace(q, s - a); if (m.flow) { const p = m.blocks[i - 1], k = p && q.mix > 0.01 ? ease((s + STEP / 2 - a) / Math.min(q.mix, q.d)) : 1; if (k < 1) { const [px, pz] = pace(p, p.d + s - a); vx = px + (vx - px) * k; vz = pz + (vz - pz) * k; } } else if (!q.move.startsWith('cap:')) vz *= ease((s - a + 0.1) / Math.max(0.1, q.mix)); w.v.push(vz / STEP / (S / 1.7)); const y = placeAt(m, s).yaw, c = Math.cos(y), n = Math.sin(y); x += vx * c + vz * n; z += vz * c - vx * n; w.x.push(x, z); } }
  const f = clamp(t / STEP, 0, w.x.length / 2 - 1), i = Math.floor(f), j = Math.min(w.x.length / 2 - 1, i + 1), u = f - i; return [w.x[i * 2] * (1 - u) + w.x[j * 2] * u, w.x[i * 2 + 1] * (1 - u) + w.x[j * 2 + 1] * u];
}
/** swing of the chest and leaning into a curve */
function lean(m: Motion, t: number): [number, number] { const v = ways.get(m)?.v; if (!v?.length) return [0, 0]; const n = Math.min(v.length - 1, Math.floor(t / STEP)); let p = 0; for (let i = Math.max(1, n - 28); i <= n; i++) { const dv = v[i] - v[i - 1]; if (dv) p += sway(dv, t - i * STEP); } const turn = (placeAt(m, t + 0.05).yaw - placeAt(m, t - 0.05).yaw) / 0.1; return [p, clamp(-turn * v[Math.max(0, n)] * 0.028, -0.2, 0.2)]; }
/** back to the middle, for the ready moves */
export function home(b: Body) { const r = (b.man || b.beast!).root; r.position.x = r.position.z = 0; r.rotation.set(0, 0, 0); if (b.stool) b.stool.rotation.set(0, 0, 0); }
/** the turns of all bones before the user's own turns are added */
export const bases = new WeakMap<object, Map<string, Q>>();
export function sayAt(m: Motion, t: number) { return m.says.find((s) => t >= s.t - 0.02 && t < s.t + sayLong(s) + 0.05); }
/** moves a body to a moment. `talk` are mouth shapes from outside, as in a film */
export function perform(b: Body, m: Motion, t: number, talk?: Record<string, number>, clips?: Map<string, { env: number[] }>, feel = 'none') {
  const T = total(m); t = m.loop && t >= T ? t % T : clamp(t, 0, T); home(b); const B = bonesOf(b), root = (b.man || b.beast!).root, s = talk ? undefined : sayAt(m, t), mo = talk || (s ? mouth(s.text || 'ಆ ಮ ಎ ಓ ಆ ಮ', t - s.t, sayLong(s), clips?.get(s.id)?.env) : {}), core = b.beast?.core;
  const { i, a, b: now } = blockAt(m, t), lt = t - a, u = i && now.mix > 0.01 ? ease(lt / Math.min(now.mix, now.d)) : 1, prev = m.blocks[i - 1]; if (u < 1) { ready(b, prev, prev.d + lt, mo, feel); const was = Object.values(B).map((x) => x.quaternion.clone()), y = root.position.y, yb = core?.position.y || 0; ready(b, now, lt, mo, feel); blend(B, was, lt / Math.min(now.mix, now.d)); root.position.y = y + (root.position.y - y) * u; if (core) core.position.y = yb + (core.position.y - yb) * u; } else ready(b, now, lt, mo, feel);
  if (b.man && b.stool) seat(b.man, b.stool, now.move);
  const [wx, wz] = way(m, b, t); if (m.flow && b.man) { const [p, r] = lean(m, t); bend(B, p, r); }
  // own poses
  bases.set(root, new Map(Object.entries(B).map(([n, x]) => [n, x.quaternion.clone()]))); const turns = turnsAt(m, t), names = Object.keys(turns).filter((n) => B[n]);
  if (names.length) { const legs = b.man && now.move !== 'sit' && names.some((n) => /thigh|calf|foot|pelvis|Root|spine/.test(n)), y = legs ? low(b.man!) : 0; for (const n of names) B[n].quaternion.premultiply(qa.fromArray(turns[n])); if (legs) root.position.y += y - low(b.man!); }
  if (b.man?.spec.toon) clearHead(b.man);
  // place
  const p = placeAt(m, t), x = wx, z = wz; root.position.set(p.x + x, root.position.y + p.y, p.z + z); root.rotation.y = p.yaw; if (b.stool?.visible) { b.stool.position.applyAxisAngle(V(0, 1, 0), p.yaw).add(V(root.position.x, 0, root.position.z)); b.stool.rotation.y = p.yaw; }
  if (b.man && b.gear) { b.gear.position.set(root.position.x, p.y, root.position.z); b.gear.rotation.y = p.yaw; equip(b.man, b.gear, now.move, now.from + lt * now.speed, '', b.place); }
  if (b.man) { const w: Record<string, number> = {}; let eyes = feel; const at = (time: number) => { const f = [...m.faces].reverse().find((k) => k.t <= time); return f || null; }, f = at(t), g = f ? at(f.t - 0.001) : null, v = f ? ease((t - f.t) / 0.3) : 1, add = (k: FaceKey | null, n: number) => { if (k && k.feel !== 'none') feelOn(w, k.feel, k.k * n, lidOf(b.man!)); }; if (f) eyes = f.feel; add(f, v); add(g, 1 - v); if (!m.faces.length) { const own = feel !== 'none' ? feel : now.move === 'sad' ? 'sad' : ''; if (own) feelOn(w, own, 0.9, lidOf(b.man)); } const half = w.blink || 0, some = Object.entries(w).reduce((q, [k, n]) => q + (k === 'blink' || k === 'star' ? 0 : n), 0); w.calm = Math.max(0, 1 - some); const bl = t % 3.7; w.blink = now.move === 'sleep' ? 1 : bl < 0.16 ? Math.sin(bl / 0.16 * Math.PI) * (w.surprise || w.fear ? 0.8 : 1) : 0; w.blink = Math.max(w.blink, half); lookTo(b.man, t, eyes, f ? v * Math.min(1, f.k / 0.9) : 1); for (const k in mo) if (LOOKS.includes(k)) w[k] = (w[k] || 0) + mo[k]; b.man.look(w); }
  root.updateMatrixWorld(true);
}

/** the big head of a cartoon person: a hand that would be inside or behind it goes beside it, or in front when it is in front */
function clearHead(m: Human) {
  const H = m.rest.head.y / 0.512, B = m.bones, R = [0.16, 0.156, 0.15].map((r) => (r + 0.05) * H), mid = V(0, 0.137 * H, 0.004 * H); m.root.updateMatrixWorld(true);
  for (const [s, k] of [['l', 1], ['r', -1]] as [string, number][]) {
    const wrist = at(B['hand_' + s]), hand = at(B['middle_03_' + s]).add(wrist).multiplyScalar(0.5), p = B.head.worldToLocal(hand.clone()).sub(mid), n = Math.hypot(p.x / R[0], p.y / R[1], p.z / R[2]); if (n >= 1 || n < 1e-3) continue;
    const side = p.clone(), front = p.clone().multiplyScalar(1 / n); side.x = k * R[0] * Math.sqrt(Math.max(0, 1 - (p.y / R[1]) ** 2 - (p.z / R[2]) ** 2)); const to = B.head.localToWorld(side.lerp(front, ease(p.z / R[2] / 0.5)).add(mid)), q = B['hand_' + s].getWorldQuaternion(new THREE.Quaternion());
    reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], wrist.add(to.sub(hand))); const h = B['hand_' + s]; h.quaternion.copy(h.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); h.updateMatrixWorld(true);
  }
}

/* ---------- moving a joint by hand ---------- */
/** turns a bone by a turn given in the world */
export function turnWorld(o: THREE.Object3D, r: Q) { o.updateWorldMatrix(true, false); const w = o.getWorldQuaternion(new THREE.Quaternion()), p = o.parent!.getWorldQuaternion(new THREE.Quaternion()); o.quaternion.copy(p.invert().multiply(r.clone().multiply(w))).normalize(); o.updateMatrixWorld(true); }
const at = (o: THREE.Object3D) => o.getWorldPosition(V());
/** two bones reach for a place; the middle joint keeps its side, or goes towards `pole` */
export function reach(up: THREE.Object3D, mid: THREE.Object3D, end: THREE.Object3D, to: V3, pole?: V3) {
  const a = at(up), b = at(mid), c = at(end), l1 = a.distanceTo(b), l2 = b.distanceTo(c), L = clamp(a.distanceTo(to), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998); let ax = c.clone().sub(a).cross(b.clone().sub(a)); if (ax.lengthSq() < 1e-6) ax = to.clone().sub(a).cross(pole || V(0, 0, -1)); if (ax.lengthSq() < 1e-8) ax.set(1, 0, 0); ax.normalize();
  const ang = (p: V3, q: V3) => Math.acos(clamp(p.normalize().dot(q.normalize()), -1, 1)), A0 = ang(c.clone().sub(a), b.clone().sub(a)), B0 = ang(a.clone().sub(b), c.clone().sub(b)), A1 = Math.acos(clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1)), B1 = Math.acos(clamp((l1 * l1 + l2 * l2 - L * L) / (2 * l1 * l2), -1, 1)); turnWorld(up, q0.setFromAxisAngle(ax, A1 - A0)); turnWorld(mid, q0.setFromAxisAngle(ax, -(B0 - B1)));
  // whichever way the bend went, the end is then brought to the place
  const got = at(end).distanceTo(a); if (Math.abs(got - L) > 0.01) turnWorld(mid, q0.setFromAxisAngle(ax, 2 * (B0 - B1))); turnWorld(up, q0.setFromUnitVectors(at(end).sub(a).normalize(), to.clone().sub(a).normalize()));
  if (pole) { const d = to.clone().sub(a).normalize(), flat = (v: V3) => v.addScaledVector(d, -v.dot(d)).normalize(), e = flat(at(mid).sub(a)), p = flat(pole.clone()), s = Math.atan2(e.clone().cross(p).dot(d), e.dot(p)); turnWorld(up, q0.setFromAxisAngle(d, s)); }
}
/** what must be kept so that the bones stand as they do now */
export function turnsNow(b: Body): Record<string, number[]> { const B = bonesOf(b), base = bases.get((b.man || b.beast!).root), out: Record<string, number[]> = {}; for (const n in B) { const o = base?.get(n); if (!o) continue; const q = B[n].quaternion.clone().multiply(qb.copy(o).invert()); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); if (q.w < 0.99999) out[n] = q.toArray().map((x) => +x.toFixed(4)); } return out; }

export interface Handle { bone: string; t: string; by?: string; ik?: [string, string] }
/** joints that can be taken by hand: `by` is the bone that turns when the joint is pulled */
export const HANDLES: Handle[] = [{ bone: 'head', t: 'ತಲೆ', by: 'neck_01' }, { bone: 'spine_03', t: 'ಎದೆ', by: 'spine_01' }, { bone: 'pelvis', t: 'ಸೊಂಟ' }, ...['l', 'r'].flatMap((s): Handle[] => { const k = s === 'l' ? 'ಎಡ ' : 'ಬಲ '; return [{ bone: 'upperarm_' + s, t: k + 'ಭುಜ' }, { bone: 'lowerarm_' + s, t: k + 'ಮೊಣಕೈ', by: 'upperarm_' + s }, { bone: 'hand_' + s, t: k + 'ಕೈ', ik: ['upperarm_' + s, 'lowerarm_' + s] }, { bone: 'thigh_' + s, t: k + 'ತೊಡೆ' }, { bone: 'calf_' + s, t: k + 'ಮೊಣಕಾಲು', by: 'thigh_' + s }, { bone: 'foot_' + s, t: k + 'ಪಾದ', ik: ['thigh_' + s, 'calf_' + s] }]; })];
export const HANDLES_A: Handle[] = [{ bone: 'head', t: 'ತಲೆ', by: 'neck_01' }, { bone: 'neck_01', t: 'ಕುತ್ತಿಗೆ' }, { bone: 'jaw', t: 'ಬಾಯಿ' }, { bone: 'spine', t: 'ಎದೆ' }, { bone: 'Root', t: 'ಸೊಂಟ' }, { bone: 'tail1', t: 'ಬಾಲ' }, { bone: 'tail3', t: 'ಬಾಲದ ತುದಿ', by: 'tail2' }, { bone: 'trunk4', t: 'ಸೊಂಡಿಲು', by: 'trunk1' }, ...[['f_l', 'ಮುಂದಿನ ಎಡ '], ['f_r', 'ಮುಂದಿನ ಬಲ '], ['h_l', 'ಹಿಂದಿನ ಎಡ '], ['h_r', 'ಹಿಂದಿನ ಬಲ ']].flatMap(([k, n]): Handle[] => [{ bone: k + '_up', t: n + 'ಕಾಲು' }, { bone: k + '_low', t: n + 'ಮೊಣಕಾಲು', by: k + '_up' }, { bone: k + '_foot', t: n + 'ಪಾದ', by: k + '_low' }])];
export const handlesOf = (b: Body) => { const B = bonesOf(b); return (b.man ? HANDLES : HANDLES_A).filter((h) => B[h.bone]); };
export function pull(b: Body, h: Handle, to: V3) { const B = bonesOf(b); if (h.ik) reach(B[h.ik[0]], B[h.ik[1]], B[h.bone], to); else if (h.by && B[h.by]) { const o = at(B[h.by]); turnWorld(B[h.by], q0.setFromUnitVectors(at(B[h.bone]).sub(o).normalize(), to.clone().sub(o).normalize())); } }

/* ---------- ready poses and gestures: each is a few keys put at the present moment ---------- */
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
type Shape = (h: Rig) => void;
class Rig {
  constructor(public m: Human) {} private root = () => this.m.root.getWorldQuaternion(new THREE.Quaternion());
  turn(b: string, ax: V3, a: number) { this.m.bones[b].quaternion.premultiply(q0.setFromAxisAngle(ax, a)); this.m.bones[b].updateMatrixWorld(true); }
  /** a hand to a place counted from the shoulder in body heights: out, up, forward */
  hand(s: 'l' | 'r', x: number, y: number, z: number, px: number, py: number, pz: number) { const k = s === 'l' ? 1 : -1, S = this.m.tall, B = this.m.bones, r = this.root(); reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], at(B['upperarm_' + s]).add(V(k * x * S, y * S, z * S).applyQuaternion(r)), V(k * px, py, pz).applyQuaternion(r)); }
  /** the hand points this way with the palm turned this way */
  palm(s: 'l' | 'r', f: V3, p: V3) { const R = this.m.rest, B = this.m.bones, f0 = R['middle_01_' + s].clone().sub(R['hand_' + s]).normalize(), p0 = f0.clone().cross(R['index_01_' + s].clone().sub(R['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(), basis = (a: V3, c: V3) => { a = a.clone().normalize(); const side = a.clone().cross(c).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a, side.clone().cross(a), side)); }, want = this.root().multiply(basis(f, p).multiply(basis(f0, p0).invert())), h = B['hand_' + s]; h.quaternion.copy(h.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(want)); h.updateMatrixWorld(true); }
  curl(s: 'l' | 'r', c: number, only = ['index', 'middle', 'ring', 'pinky']) { const R = this.m.rest, f0 = R['middle_01_' + s].clone().sub(R['hand_' + s]).normalize(), palm = f0.clone().cross(R['index_01_' + s].clone().sub(R['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(); for (const f of only) { const ax = R[`${f}_02_${s}`].clone().sub(R[`${f}_01_${s}`]).normalize().cross(palm).normalize(); for (const j of ['01', '02', '03']) this.m.bones[`${f}_${j}_${s}`].quaternion.setFromAxisAngle(ax, c); } }
}
const legsDown = (h: Rig, a: number) => { for (const s of ['l', 'r']) { h.turn('thigh_' + s, X, -a); h.turn('calf_' + s, X, a * 1.9); h.turn('foot_' + s, X, -a * 0.9); } h.turn('spine_01', X, a * 0.45); };
const point: Shape = (h) => { h.hand('r', 0.02, 0.02, 0.9, 0.5, -1, 0); h.palm('r', V(0, 0.02, 1), V(0, -1, 0)); h.curl('r', 1.25, ['middle', 'ring', 'pinky']); h.curl('r', 0, ['index']); }, clapOut: Shape = (h) => { for (const s of ['l', 'r'] as const) { const k = s === 'l' ? 1 : -1; h.hand(s, 0.02, -0.12, 0.2, 1, -1, -0.2); h.palm(s, V(-k * 0.1, 0.55, 1), V(-k, 0, 0.1)); h.curl(s, 0.05); } }, clapIn: Shape = (h) => { for (const s of ['l', 'r'] as const) { const k = s === 'l' ? 1 : -1; h.hand(s, -0.1, -0.11, 0.21, 1, -1, -0.2); h.palm(s, V(0, 0.55, 1), V(-k, 0, 0)); h.curl(s, 0.02); } }, no = (a: number): Shape => (h) => { h.turn('neck_01', Y, a * 0.4); h.turn('head', Y, a * 0.6); }, nod = (a: number): Shape => (h) => { h.turn('neck_01', X, a * 0.4); h.turn('head', X, a * 0.6); }, none: Shape = () => {};
/** name, and keys as [seconds from now, shape] */
export const GESTURES: Record<string, [string, [number, Shape][]]> = {
  up: ['ಕೈ ಮೇಲೆ', [[0, (h) => { for (const s of ['l', 'r'] as const) { h.hand(s, 0.1, 0.31, 0.04, 1, 0, -0.4); h.palm(s, V(0, 1, 0), V(0, 0, 1)); h.curl(s, 0.08); } }]]], point: ['ತೋರಿಸು', [[0, point]]],
  hips: ['ಸೊಂಟದ ಮೇಲೆ ಕೈ', [[0, (h) => { for (const s of ['l', 'r'] as const) { const k = s === 'l' ? 1 : -1; h.hand(s, 0.035, -0.235, 0.03, 1, 0, -0.35); h.palm(s, V(-k * 0.6, -0.45, 0.75), V(-k, 0, -0.5)); h.curl(s, 0.35); } }]]],
  think: ['ಯೋಚನೆ', [[0, (h) => { h.turn('neck_01', X, 0.1); h.turn('head', Z, 0.1); h.hand('r', -0.085, 0.025, 0.125, 0.35, -1, 0.2); h.palm('r', V(0.35, 1, -0.1), V(0.15, 0.1, -1)); h.curl('r', 0.75, ['middle', 'ring', 'pinky']); h.hand('l', -0.13, -0.15, 0.14, 0.6, -1, 0); h.palm('l', V(-1, 0.1, 0.1), V(0, 0.3, -1)); }]]],
  bow: ['ಬಾಗಿ ವಂದಿಸು', [[0, (h) => { h.turn('spine_01', X, 0.35); h.turn('spine_02', X, 0.3); h.turn('neck_01', X, 0.2); }]]], back: ['ಹಿಂದೆ ನೋಡು', [[0, (h) => { h.turn('spine_02', Y, 0.35); h.turn('spine_03', Y, 0.3); h.turn('neck_01', Y, 0.4); h.turn('head', Y, 0.4); }]]],
  crouch: ['ಬಗ್ಗಿ ಕೂರು', [[0, (h) => { legsDown(h, 1.05); }]]], kick: ['ಒದೆ', [[0, (h) => { h.turn('thigh_r', X, 0.5); h.turn('calf_r', X, 0.9); }], [0.25, (h) => { h.turn('thigh_r', X, -1.15); h.turn('spine_01', X, -0.15); }], [0.7, none]]],
  yes: ['ಹೌದು ಎನ್ನು', [[0, none], [0.25, nod(0.35)], [0.5, nod(-0.05)], [0.75, nod(0.35)], [1.05, none]]], no: ['ಇಲ್ಲ ಎನ್ನು', [[0, none], [0.25, no(0.5)], [0.6, no(-0.5)], [0.95, no(0.5)], [1.25, none]]],
  clap: ['ಚಪ್ಪಾಳೆ', [[0, clapOut], ...[0, 1, 2, 3].flatMap((i): [number, Shape][] => [[0.18 + i * 0.36, clapIn], [0.36 + i * 0.36, clapOut]])]]
};
/** puts a gesture at a moment; the body must stand in a scene */
export function gesture(b: Body, m: Motion, name: string, t: number): PoseKey[] {
  let out = [...m.poses]; const g = GESTURES[name], end = g[1][g[1].length - 1][0]; out = out.filter((k) => k.t < t - 0.02 || k.t > t + end + 0.02); const bare = { ...m, poses: [] };
  if (!out.length && t > 0.25) out.push({ id: uid(), t: r3(Math.max(0, t - 0.4)), q: {} }); for (const [d, f] of g[1]) { perform(b, bare, t + d); b.man!.root.updateMatrixWorld(true); f(new Rig(b.man!)); out.push({ id: uid(), t: r3(t + d), q: turnsNow(b) }); } return out.sort((a, c) => a.t - c.t);
}
