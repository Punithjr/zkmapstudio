// What two people do together: one lifts, tickles or hugs the other. Here is where both stand, how high, and where the hands go.
import * as THREE from 'three';
import type { Human } from './human';

export const PAIR: Record<string, string> = { lift: 'ಮಗುವನ್ನು ಎತ್ತು', tickle: 'ಕಚಗುಳಿ ಇಡು', hug: 'ಅಪ್ಪಿಕೊ' };
/** what the other one does meanwhile */
export const OTHER: Record<string, string> = { lift: 'lifted', tickle: 'tickled', hug: 'hugged' };
export const isPair = (m: string) => Object.hasOwn(PAIR, m), inPair = (m: string) => isPair(m) || Object.values(OTHER).includes(m);
/** where the hands of a person go, in the person's own space, and how that person stands */
export interface Mate { l?: THREE.Vector3; r?: THREE.Vector3; /** the other one is on this side: 1 left, -1 right */ side: number; kneel: boolean; up: boolean }
export interface Body { man: Human; size: number }
export interface Stand { x: number; z: number; yaw: number; rise: number; mate: Mate }
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), ease = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sizes = (b: Body) => { const { man: m, size: s } = b, R = m.rest, y = (v: number) => (v - m.floor) * s; return { tall: m.tall * s, head: m.eye.z * s + (m.spec.toon ? 0 : 0.015 * s), eye: y(m.eye.y), neck: y(R.head.y), sh: y(R.upperarm_l.y), hip: y(R.pelvis.y), wide: R.upperarm_l.x * s, arm: (R.lowerarm_l.distanceTo(R.upperarm_l) + R.hand_l.distanceTo(R.lowerarm_l)) * s, knee: y(R.calf_l.y) - 0.045 * m.tall * (m.spec.toon ? 0.62 : 1) * s }; };
/** is the second clearly smaller than the first */
export const smaller = (a: Body, b: Body) => b.man.tall * b.size < 0.82 * a.man.tall * a.size;
/** a does it to b; at: the place of a, side: where b was, t: seconds since it began */
export function together(move: string, a: Body, b: Body, at: { x: number; z: number }, side: number, t: number): [Stand, Stand] {
  const A = sizes(a), B = sizes(b), kid = smaller(a, b), toon = !!a.man.spec.toon, mk = (kneel = false, up = false, k = side): Mate => ({ side: k, kneel, up });
  /** from the room into the own space of a person */
  const own = (p: THREE.Vector3, q: Stand, who: Body) => { const dx = p.x - q.x, dz = p.z - q.z, c = Math.cos(q.yaw), s = Math.sin(q.yaw), m = who.man, low = q.mate.kneel ? sizes(who).knee : q.rise; return V((dx * c - dz * s) / who.size, (p.y - (q.mate.kneel ? -low : low)) / who.size + m.floor, (dx * s + dz * c) / who.size); };
  if (move === 'hug') { // cheek to cheek, both seen from the front; a child is carried at the side
    const rise = kid ? Math.max(0, A.eye - B.eye - 0.1 * B.tall) : 0, off = Math.max((A.head + B.head) * (toon ? 1.12 : 1), (A.wide + B.wide) * (kid ? 0.86 : 0.98)), sway = 0.02 * Math.sin(t * 1.6), pa: Stand = { ...at, yaw: side * 0.3 + sway, rise: 0, mate: mk() }, pb: Stand = { x: at.x + side * off, z: at.z + (kid && !toon ? 0.075 : 0.02) * A.tall, yaw: -side * 0.3 + sway, rise, mate: mk(false, kid, -side) };
    const chest = V(pb.x, rise + B.hip + (B.sh - B.hip) * 0.45, pb.z), near = side > 0 ? 'l' : 'r', far = side > 0 ? 'r' : 'l'; pa.mate[near] = own(V(chest.x + side * B.wide * 0.55, chest.y - 0.1 * B.sh * (kid ? 1 : -0.6), chest.z - B.wide * 0.95), pa, a); pa.mate[far] = own(V(chest.x - side * B.wide * 0.1, chest.y, chest.z + B.wide * 1.25), pa, a);
    const heart = V(at.x, A.hip + (A.sh - A.hip) * 0.72, at.z); pb.mate[far] = own(V(heart.x - side * A.wide * 0.35, heart.y, heart.z - A.wide * 0.95), pb, b); pb.mate[near] = own(V(heart.x + side * A.wide * 0.25, heart.y, heart.z + A.wide * 1.2), pb, b); return [pa, pb];
  }
  const lift = move === 'lift', yaw = side * 1.12, kneel = !lift && kid, d = Math.max((A.head + B.head) * (toon ? (lift ? 1.2 : 1.25) : 1.1), A.arm * (lift ? 0.86 : kid ? 0.85 : 1.15), (A.wide + B.wide) * 0.9), top = lift ? A.sh - B.sh + (toon ? 0.13 : 0.16) * A.tall : 0, rise = lift ? top * (0.45 + 0.55 * ease(t / 0.8)) + 0.025 * A.tall * Math.sin(Math.max(0, t - 0.8) * 5) : 0;
  const pa: Stand = { ...at, yaw, rise: 0, mate: mk(kneel, lift) }, pb: Stand = { x: at.x + d * Math.sin(yaw), z: at.z + d * Math.cos(yaw), yaw: -side * (lift ? 0.95 : 0.7) + 0.06 * Math.sin(t * (lift ? 2.5 : 9)), rise, mate: mk(false, lift, -side) }, y = rise + (lift ? B.sh - 0.22 * (B.sh - B.hip) : B.hip + 0.45 * (B.sh - B.hip)), w = B.wide * (lift ? 0.95 : 0.8);
  for (const [s, k] of [['l', 1], ['r', -1]] as const) { const g = lift ? 0 : 1, p = V(pb.x + k * w * Math.cos(yaw) - Math.sin(yaw) * B.wide * 0.35, y + g * 0.03 * B.tall * Math.sin(t * 15 + k), pb.z - k * w * Math.sin(yaw) - Math.cos(yaw) * B.wide * 0.35); pa.mate[s] = own(p, pa, a); } return [pa, pb];
}

type Rig = { t: number; T: boolean; S: number; sh: THREE.Vector3; long: number; turn: (b: string, ax: THREE.Vector3, a: number) => void; reach: (s: string, to: THREE.Vector3, pole: THREE.Vector3, fing?: THREE.Vector3, palmTo?: THREE.Vector3) => void; fingers: (s: string, c: number) => void; /** makes an arm long enough for a place */ longer: (s: string, to: THREE.Vector3) => void };
const X = V(1, 0, 0), Z = V(0, 0, 1);
/** the body of one of the two */
export function pairPose(move: string, r: Rig, m?: Mate) {
  const { t, T, S, sh, long, turn, reach, fingers, longer } = r, both = (f: (s: 'l' | 'r', k: number) => void) => { f('l', 1); f('r', -1); }, side = m?.side ?? 1, hand = (s: 'l' | 'r', to: THREE.Vector3, pole: THREE.Vector3, fing: THREE.Vector3, palm: THREE.Vector3, c: number) => { longer(s, to); reach(s, to.clone(), pole, fing.normalize(), palm.normalize()); fingers(s, c); };
  const kick = (a: number, w: number) => both((s, k) => { const q = Math.sin(t * w + (k > 0 ? 0 : Math.PI)); turn('thigh_' + s, X, -0.3 - a * q); turn('calf_' + s, X, 0.55 + a * q); turn('foot_' + s, X, 0.35); });
  if (move === 'hug' || move === 'hugged') { turn('head', Z, -side * (T ? 0.13 : 0.2)); turn('neck_01', Z, -side * 0.05); if (m?.up && move === 'hugged') { kick(0.12, 2.2); if (!T) { /* the leg next to the one who carries comes to the front, else it goes into the clothes */ const n = side > 0 ? 'l' : 'r'; turn('thigh_' + n, X, -0.55); turn('calf_' + n, X, 0.45); both((s) => turn('thigh_' + s, Z, -side * 0.16)); } } both((s, k) => { const near = (k > 0 ? 1 : -1) === side, to = m?.[s] || V(k * (sh.x + 0.35 * long), sh.y - 0.1 * long, sh.z + 0.75 * long); hand(s, to, V(k, -0.7, near ? -0.5 : 0), V(near ? side * 0.6 : side, 0.1, near ? 0.4 : 0.35), V(near ? -side * 0.2 : side * 0.2, 0, near ? 1 : -1), 0.3); }); }
  else if (move === 'lift') { turn('spine_02', X, -0.07); turn('head', X, T ? -0.06 : -0.2); both((s, k) => hand(s, m?.[s] || V(k * 0.6 * sh.x, sh.y + 0.45 * long, sh.z + 0.8 * long), V(k, -0.8, 0), V(0, 0.35, 1), V(-k, 0, 0.1), 0.35)); }
  else if (move === 'lifted') { kick(0.4, 7); turn('spine_02', X, 0.06); turn('head', X, 0.08); both((s, k) => { const a = 0.5 + 0.5 * Math.sin(t * 6 + k); reach(s, V(k * (sh.x + (T ? 0.95 : 0.8) * long), sh.y + (0.1 + 0.3 * a) * long, sh.z + 0.25 * long), V(k, -0.6, -0.3), V(k, 0.5, 0.2).normalize(), V(0, -0.3, 1).normalize()); fingers(s, 0.1); }); }
  else if (move === 'tickle') { if (m?.kneel) both((s) => { turn('calf_' + s, X, 1.5); turn('foot_' + s, X, 0.9); }); turn('spine_01', X, T ? 0.08 : 0.16); turn('spine_02', X, T ? 0.08 : 0.14); turn('head', X, -0.05); turn('head', Z, 0.05 * Math.sin(t * 3)); both((s, k) => hand(s, m?.[s] || V(k * 0.6 * sh.x, sh.y - 0.35 * long, sh.z + 0.75 * long + 0.04 * S * Math.sin(t * 15 + k)), V(k, -0.7, -0.1), V(-k * 0.35, 0.05, 1), V(-k, -0.2, 0.2), 0.45 + 0.35 * Math.sin(t * 19 + k))); }
  else { const a = Math.sin(t * 13); turn('spine_01', X, -0.1); turn('spine_02', X, -0.08 + 0.03 * a); turn('spine_02', Z, side * -0.06 + 0.07 * Math.sin(t * 6)); turn('head', X, -0.08); turn('head', Z, 0.1 * Math.sin(t * 5)); both((s, k) => { turn('clavicle_' + s, Z, k * 0.09 * (0.5 + 0.5 * a)); reach(s, V(k * (sh.x + (T ? 0.45 : 0.02) * long), sh.y + (T ? -0.1 : -0.3) * long + 0.05 * S * Math.sin(t * 11 + k), sh.z + (T ? 0.55 : 0.45) * long), V(k, -0.8, -0.2), V(k * 0.2, 1, 0.3).normalize(), V(0, -0.2, 1).normalize()); fingers(s, 0.35); }); }
}
/** faces of joy */
export const pairFace = (move: string, t: number, w: Record<string, number>, feel: string) => { if (feel !== 'none' && feel !== 'smile') return; delete w.calm; w.smile = 1; const ha = 0.4 + 0.35 * Math.sin(t * 16); if (move === 'tickled' || move === 'lifted') { w.aa = ha; w.blink = move === 'tickled' ? 0.85 : Math.max(w.blink || 0, 0.25); } else if (move === 'tickle' || move === 'lift') w.aa = 0.2; else w.blink = 0.92; };
