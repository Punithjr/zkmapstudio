// How one movement flows into the next: the body turns part by part, speed grows and fades, and the chest swings after a stop.
import * as THREE from 'three';

const ease = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** when each part turns within the change: the eyes and head lead, hands and fingers come last; hips and legs keep the pace of the ground */
const WHEN: [RegExp, number, number][] = [[/^(head|neck)/, 0, 0.75], [/^(index|middle|ring|pinky|thumb)/, 0.2, 1], [/^hand/, 0.14, 1], [/^lowerarm/, 0.08, 1], [/^upperarm/, 0.03, 0.96], [/^(clavicle|spine_03)/, 0, 0.92], [/^tail/, 0.15, 1]], span = new Map<string, [number, number]>();
const I = new THREE.Quaternion();
const spanOf = (b: string) => { let s = span.get(b); if (!s) { const w = WHEN.find(([r]) => r.test(b)); span.set(b, s = w ? [w[1], w[2]] : [0, 1]); } return s; };
/** how far a bone has come at k (0 to 1) of the change */
export const share = (bone: string, k: number) => { const [a, b] = spanOf(bone); return ease((k - a) / (b - a)); };
/** bones that stand in the new pose are brought back towards the old one */
export function blend(B: Record<string, THREE.Object3D>, was: THREE.Quaternion[], k: number) { let i = 0; for (const n in B) { const q = B[n].quaternion, o = was[i++], u = share(n, k), far = 1 - Math.abs(o.dot(q)); if (far > 0.4 && u > 0 && u < 1) { /* almost turned round: by way of the resting pose, or the shorter way would change from one picture to the next */ const by = o.clone().slerp(I, u).slerp(I.clone().slerp(q, u), u); q.copy(o.slerp(q, u).slerp(by, ease((far - 0.4) / 0.18))); } else q.copy(o.slerp(q, u)); } }

/** the chest after speed changed by dv (body heights of 1.7 m, a second) t seconds ago: forward swing that settles */
export const sway = (dv: number, t: number) => (t <= 0 || t > 1.4 ? 0 : dv < 0 ? -dv * 0.13 * Math.exp(-4.6 * t) * Math.sin(8.5 * t) : dv * 0.075 * Math.exp(-4 * t) * Math.sin(5 * t));
const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1), q = new THREE.Quaternion();
/** bends the upper body; the head stays level and looks ahead */
export function bend(B: Record<string, THREE.Object3D>, pitch: number, roll = 0) {
  if (!B.spine_01 || Math.abs(pitch) + Math.abs(roll) < 1e-4) return; const p = Math.max(-0.35, Math.min(0.35, pitch)), r = Math.max(-0.2, Math.min(0.2, roll)); for (const [b, k] of [['spine_01', 0.4], ['spine_02', 0.35], ['spine_03', 0.25], ['neck_01', -0.35], ['head', -0.35]] as [string, number][]) if (B[b]) B[b].quaternion.premultiply(q.setFromAxisAngle(X, p * k)).premultiply(q.setFromAxisAngle(Z, r * k));
}

/** time in which someone gets up to speed, and in which they stop */
export const RAMP = 0.3;
/** metres walked after t seconds on a way of D metres at speed v; the feet stay on their places, for the speed grows and fades with the steps */
export function gone(D: number, v: number, t: number) { const T = D / v, R = RAMP, sum = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * x - x * x * x * x / 2; }; if (T < R) return Math.min(D, v * t); return t < T ? v * (R * sum(t / R) + Math.max(0, t - R)) : D - v * R * (0.5 - (Math.min(1, (t - T) / R) - sum((t - T) / R))); }
