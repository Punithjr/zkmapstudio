// War, work, cooking and other busy moves: how the body moves, the tool in the hand and what stands in front of the person. All shaped here.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Human } from './human';
import { steam } from './scenes';
import { isPower, LARGE, POWERS, power, powerPose, RANGED } from './powers';
import { flat, Kit, mat, thing } from './world';

type V3 = THREE.Vector3;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), { sin, cos, PI, min, max, abs } = Math, ez = (x: number) => { x = max(0, min(1, x)); return x * x * (3 - 2 * x); };
export const JOBS: Record<string, string> = {
  sword: 'ಕತ್ತಿ ಯುದ್ಧ', bow: 'ಬಾಣ ಬಿಡು', spear: 'ಈಟಿ ಯುದ್ಧ', punch: 'ಗುದ್ದಾಟ', cheer: 'ಜಯಘೋಷ',
  dig: 'ಗುದ್ದಲಿಯಿಂದ ಅಗೆ', chop: 'ಮರ ಕಡಿ', hammer: 'ಸುತ್ತಿಗೆ ಕೆಲಸ', sweep: 'ಕಸ ಗುಡಿಸು',
  stir: 'ಅಡುಗೆ ಮಾಡು', cut: 'ತರಕಾರಿ ಹೆಚ್ಚು', roll: 'ಚಪಾತಿ ಲಟ್ಟಿಸು', read: 'ಪುಸ್ತಕ ಓದು', drum: 'ಡೋಲು ಬಾರಿಸು', clap: 'ಚಪ್ಪಾಳೆ ತಟ್ಟು',
  cry: 'ಅಳು', think: 'ಯೋಚಿಸು', phone: 'ಫೋನ್ ನಲ್ಲಿ ಮಾತು', salute: 'ಸೆಲ್ಯೂಟ್', afraid: 'ಭಯದಿಂದ ನಡುಗು', ...POWERS
};
/** houses with a gas stove */
const NEWHOME = ['kitchen', 'hall', 'city'];
/** how much bigger the hands of a cartoon person of clay are */
export const HANDS = (s: Human['spec']) => (s.toon && s.clay !== false ? 1.3 : 1);
export const isJob = (m: string) => Object.hasOwn(JOBS, m);
/** work that is seen best from the side, with the whole body and the tool in the picture */
export const WHOLE = ['sword', 'bow', 'spear', 'punch', 'dig', 'chop', 'hammer', 'sweep', 'stir', 'cut', 'roll', 'drum', ...RANGED, 'guard', 'charge', 'force', 'holo', 'portal', 'vanish', 'appear', 'clones', 'dodge', ...LARGE], TURNED = ['sword', 'bow', 'spear', 'punch', 'dig', 'chop', 'sweep', ...RANGED, 'force', 'holo'];
/** people who do this look straight at each other */
export const FIGHT = ['sword', 'bow', 'spear', 'punch', ...RANGED];

/* ---------- things for the hand ---------- */
const iron = () => flat('#cfcfcc', 0.28, 0.65), dull = () => flat('#57565a', 0.5, 0.45), brass = () => flat('#c9973a', 0.3, 0.9), W = () => mat('wood', { rep: 0.5, bump: 1 }), dark = () => flat('#4a2d1b', 0.7), straw = () => flat('#c8a45a', 0.95), leather = () => flat('#5a2f1e', 0.75);
const blade = (k: Kit, m: THREE.Material, pts: [number, number][], d: number, x = 0, y = 0, z = 0) => { const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))); k.add(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: d * 0.6, bevelSize: 0.003, bevelSegments: 1 }).translate(0, 0, -d / 2), m, x, y, z, -PI / 2); }; // a flat shape: first number towards the knuckles, second along the tool
/** fist: held upright; pole: held with both hands while working; head: carried on the head */
export type Fit = 'fist' | 'pole' | 'down' | 'bow' | 'flat' | 'book' | 'belly' | 'head';
interface Tool { t: string; fit: Fit; make: (k: Kit) => void; /** for the other hand */ left?: (k: Kit) => void }
const sword = (k: Kit) => { k.cyl(leather(), 0.016, 0.016, 0.15, 0, 0, 0, 12).ball(brass(), 0.026, 0, -0.09, 0, 0.8, 14).box(brass(), 0.035, 0.025, 0.17, 0, 0.09, 0); blade(k, iron(), [[-0.022, 0], [0.026, 0], [0.034, 0.45], [0.028, 0.62], [-0.012, 0.76], [-0.022, 0.6]], 0.006, 0, 0.1, 0); };
export const TOOLS: Record<string, Tool> = {
  sword: { t: 'ಕತ್ತಿ', fit: 'fist', make: sword },
  shield: { t: 'ಕತ್ತಿ ಮತ್ತು ಗುರಾಣಿ', fit: 'fist', make: sword, left: (k) => { k.add(new THREE.SphereGeometry(0.42, 36, 10, 0, PI * 2, 0, 0.75), leather(), 0, 0, -0.24, 0, PI / 2).add(new THREE.TorusGeometry(0.286, 0.014, 10, 44), brass(), 0, 0, 0.066).ball(brass(), 0.055, 0, 0, 0.17, 1, 18); for (let i = 0; i < 6; i++) k.ball(brass(), 0.016, cos(i * PI / 3) * 0.19, sin(i * PI / 3) * 0.19, 0.133, 1, 10); } },
  spear: { t: 'ಈಟಿ', fit: 'pole', make: (k) => { k.cyl(W(), 0.014, 0.017, 1.9, 0, 0, 0, 12).cyl(brass(), 0.02, 0.02, 0.07, 0, 0.95, 0, 12); blade(k, iron(), [[-0.008, 0], [0.008, 0], [0.034, 0.08], [0, 0.26], [-0.034, 0.08]], 0.008, 0, 0.97, 0); } },
  bow: { t: 'ಬಿಲ್ಲು ಬಾಣ', fit: 'bow', make: (k) => { k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -0.62, -0.17), V(0, -0.52, -0.1), V(0, -0.27, 0.02), V(0, 0, 0), V(0, 0.27, 0.02), V(0, 0.52, -0.1), V(0, 0.62, -0.17)]), 40, 0.013, 8), W()).cyl(leather(), 0.018, 0.018, 0.12, 0, 0, 0, 10); } },
  axe: { t: 'ಕೊಡಲಿ', fit: 'pole', make: (k) => { k.cyl(W(), 0.015, 0.018, 0.8, 0, 0.18, 0, 12); blade(k, dull(), [[-0.035, 0], [0.03, 0], [0.13, -0.045], [0.145, 0.03], [0.13, 0.1], [0.03, 0.06], [-0.035, 0.06]], 0.018, 0, 0.5, 0); } },
  hoe: { t: 'ಗುದ್ದಲಿ', fit: 'pole', make: (k) => { k.cyl(W(), 0.016, 0.019, 1.1, 0, 0.33, 0, 12).cyl(dull(), 0.028, 0.028, 0.06, 0, 0.86, 0, 14).box(dull(), 0.17, 0.012, 0.24, 0, 0.86, 0.13, 0, 0.12); } },
  hammer: { t: 'ಸುತ್ತಿಗೆ', fit: 'fist', make: (k) => { k.cyl(W(), 0.013, 0.016, 0.32, 0, 0.08, 0, 12).box(dull(), 0.045, 0.045, 0.13, 0, 0.24, 0.005); } },
  broom: { t: 'ಪೊರಕೆ', fit: 'pole', make: (k) => { k.cyl(W(), 0.012, 0.012, 0.95, 0, 0.12, 0, 10).cyl(flat('#9c3b2c', 0.8), 0.028, 0.03, 0.07, 0, 0.58, 0, 14); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46); k.cyl(straw(), 0.0035, 0.0035, 0.32, cos(a) * r * 0.055, 0.76, sin(a) * r * 0.03, 4, sin(a) * r * 0.12, -cos(a) * r * 0.32); } } },
  ladle: { t: 'ಉದ್ದ ಸೌಟು', fit: 'down', make: (k) => { k.cyl(W(), 0.009, 0.011, 0.42, 0, 0.13, 0, 10).ball(W(), 0.036, 0, 0.35, 0.01, 0.6, 16); } },
  knife: { t: 'ಚಾಕು', fit: 'fist', make: (k) => { k.box(dark(), 0.02, 0.11, 0.028, 0, 0, 0); blade(k, iron(), [[-0.014, 0], [0.026, 0], [0.024, 0.1], [-0.012, 0.18]], 0.003, 0, 0.055, 0); } },
  pin: { t: 'ಲಟ್ಟಣಿಗೆ', fit: 'flat', make: (k) => { k.cyl(W(), 0.024, 0.024, 0.26, 0, 0, 0, 20, 0, PI / 2).cyl(W(), 0.011, 0.011, 0.42, 0, 0, 0, 12, 0, PI / 2); } },
  mobile: { t: 'ಮೊಬೈಲ್ ಫೋನ್', fit: 'fist', make: (k) => { k.add(new RoundedBoxGeometry(0.014, 0.15, 0.072, 2, 0.006), flat('#15171b', 0.25, 0.4), 0, 0.02, 0).box(flat('#9fc4e8', 0.3, 0, 0.5), 0.002, 0.13, 0.062, 0.0075, 0.02, 0); } },
  book: { t: 'ಪುಸ್ತಕ', fit: 'book', make: (k) => { for (const s of [-1, 1]) { k.box(flat('#7c2f35', 0.7), 0.16, 0.012, 0.23, s * 0.078, 0.012, 0, 0, 0, s * 0.16).box(flat('#f3ecdb', 0.9), 0.15, 0.016, 0.215, s * 0.076, 0.024, 0, 0, 0, s * 0.16); for (let i = 0; i < 8; i++) k.box(flat('#8b8272', 0.9), 0.11, 0.001, 0.005, s * 0.076, 0.0333, -0.08 + i * 0.022, 0, 0, s * 0.16); } } },
  drum: { t: 'ಡೋಲು', fit: 'belly', make: (k) => { const s = flat('#efe2c6', 0.85), r = flat('#9d2f22', 0.55); k.add(new THREE.LatheGeometry([[0.13, -0.24], [0.155, -0.12], [0.165, 0], [0.155, 0.12], [0.13, 0.24]].map(([a, b]) => new THREE.Vector2(a, b)), 36), r, 0, 0, 0, 0, 0, PI / 2); for (const q of [-1, 1]) k.cyl(s, 0.132, 0.132, 0.012, q * 0.243, 0, 0, 36, 0, PI / 2).add(new THREE.TorusGeometry(0.135, 0.011, 8, 36), straw(), q * 0.236, 0, 0, PI / 2); for (let i = 0; i < 12; i++) { const a = i * PI / 6; k.cyl(straw(), 0.004, 0.004, 0.46, 0, cos(a) * 0.163, sin(a) * 0.163, 5, 0, PI / 2 + (i % 2 ? 0.05 : -0.05)); } } },
  pot: { t: 'ಬಿಂದಿಗೆ (ತಲೆ ಮೇಲೆ)', fit: 'head', make: (k) => { k.add(new THREE.TorusGeometry(0.075, 0.025, 10, 28), flat('#b8443a', 0.95), 0, 0.02, 0, 0, PI / 2); k.lathe(brass(), [[0, 0.03], [0.07, 0.035], [0.15, 0.1], [0.165, 0.18], [0.12, 0.26], [0.06, 0.3], [0.058, 0.33], [0.095, 0.36], [0.09, 0.36], [0.05, 0.33]], 0, 0, 0, 36); } },
  basket: { t: 'ತರಕಾರಿ ಬುಟ್ಟಿ (ತಲೆ ಮೇಲೆ)', fit: 'head', make: (k) => { k.add(new THREE.TorusGeometry(0.075, 0.025, 10, 28), flat('#3f7f7a', 0.95), 0, 0.02, 0, 0, PI / 2); k.lathe(mat('cane', { rep: 0.3, bump: 3, side: THREE.DoubleSide }), [[0, 0.04], [0.15, 0.045], [0.25, 0.17], [0.262, 0.18], [0.24, 0.17]], 0, 0, 0, 36); greens(k, 0, 0.12, 0, 0.17); } },
  bricks: { t: 'ಇಟ್ಟಿಗೆ (ತಲೆ ಮೇಲೆ)', fit: 'head', make: (k) => { k.add(new THREE.TorusGeometry(0.075, 0.025, 10, 28), flat('#c79a3a', 0.95), 0, 0.02, 0, 0, PI / 2).box(W(), 0.44, 0.02, 0.26, 0, 0.055, 0); for (let i = 0; i < 6; i++) k.box(flat(i % 2 ? '#a5492e' : '#b4553a', 0.9), 0.2, 0.062, 0.1, (i % 2 ? 1 : -1) * 0.104, 0.1 + Math.floor(i / 2) * 0.066, 0, 0.03 * (i % 3 - 1)); } }
};
/** vegetables in a heap */
export function greens(k: Kit, x: number, y: number, z: number, r: number) { const c = ['#c9352b', '#4d8a35', '#e0872a', '#6b3f7a', '#d8c23c']; for (let i = 0; i < 16; i++) { const a = i * 2.4, q = Math.sqrt(i / 16) * r, s = r * (0.24 + (i % 3) * 0.03); k.ball(flat(c[i % 5], 0.5), s, x + cos(a) * q, y + (1 - q / r) * r * 0.45 + s * 0.4, z + sin(a) * q, i % 5 === 3 ? 1.5 : 0.92, 14); } }
/** long tools are longer beside the short arms of a cartoon person */
const POLE = 1.4;
const stretch = (tool: string, toon: boolean) => (tool === 'spear' ? (toon ? 1.12 : 1) : tool === 'broom' ? (toon ? POLE : 1.3) : toon ? POLE : 1);
/** the tool that a job brings by itself; what the user chose stays in every other move */
const OF: Record<string, string> = { sword: 'sword', bow: 'bow', spear: 'spear', dig: 'hoe', chop: 'axe', hammer: 'hammer', sweep: 'broom', stir: 'ladle', cut: 'knife', roll: 'pin', read: 'book', drum: 'drum', phone: 'mobile' };
export const toolOf = (move: string, hold = '') => (isJob(move) ? (move === 'sword' && hold === 'shield' ? 'shield' : move === 'cheer' && /sword|shield/.test(hold) ? hold : OF[move] || '') : Object.hasOwn(TOOLS, hold) ? hold : '');
/** how pose() must hold a tool while the person stands, walks or talks */
export const gripOf = (hold: string): '' | 'fist' | 'head' | 'book' | 'belly' => { const f = TOOLS[hold]?.fit; return !f ? '' : f === 'head' || f === 'book' || f === 'belly' ? f : 'fist'; };

/* ---------- the body ---------- */
export interface Rig { h: Human; t: number; turn: (b: string, ax: V3, a: number) => void; reach: (s: string, to: V3, pole: V3, fing?: V3, palmTo?: V3) => void; fingers: (s: string, c: number, near?: number) => void; straight: (s: string) => void; sh: V3; L: number; toon: boolean }
const X = V(1, 0, 0), Y = V(0, 1, 0);
/** moments of a movement, [part of the round, numbers]; between them it goes softly */
function keys(u: number, l: [number, number[]][]) { let i = l.findIndex(([a]) => a > u); if (i < 0) i = l.length; const a = l[max(0, i - 1)], b = l[min(l.length - 1, i)], k = b[0] > a[0] ? ez((u - a[0]) / (b[0] - a[0])) : 0; return a[1].map((v, j) => v + (b[1][j] - v) * k); }
/** time in one round and its length in seconds */
const ROUND: Record<string, number> = { sword: 1.5, bow: 2.6, spear: 1.3, punch: 0.9, dig: 1.9, chop: 1.7, hammer: 0.85 };
const part = (m: string, t: number) => ((t / ROUND[m]) % 1 + 1) % 1;
/** where the work is done, counted from the shoulder in arm lengths: height of the top and how far in front */
const BENCH: Record<string, [number, number]> = { stir: [-1.72, 0.95], cut: [-0.86, 0.86], roll: [-0.86, 0.86], hammer: [-0.95, 0.95] };

export function work(move: string, r: Rig, hold = '') {
  if (isPower(move)) return powerPose(move, r);
  const { h, t, turn, reach, fingers, sh, L, toon } = r, both = (f: (s: string, k: number) => void) => { f('l', 1); f('r', -1); };
  /** a place from the shoulder in arm lengths: out to the side, up, forward */
  const at = (s: string, x: number, y: number, z: number) => V((s === 'l' ? 1 : -1) * (sh.x + x * L), sh.y + y * L, sh.z + z * L);
  /** a fist round a tool that points towards `up`; `f` is where the knuckles look */
  const fist = (s: string, to: V3, up: V3, f: V3, curl = 1.15) => { up = up.clone().normalize(); f = f.clone().addScaledVector(up, -f.dot(up)).normalize(); const palm = s === 'r' ? up.clone().cross(f) : f.clone().cross(up); reach(s, to, V(s === 'l' ? 0.7 : -0.7, -1, -0.25), f, palm); fingers(s, curl); };
  /** both hands on a long tool; c is the right hand */
  const pole = (c: V3, a: V3, gap: number, f: V3, flip = false) => { a = a.clone().normalize(); const up = flip ? a.clone().negate() : a; fist('r', c.clone(), up, f); fist('l', c.clone().addScaledVector(a, -gap * L), up, f); };
  /** one foot in front, knees soft */
  const stand = (front: 'l' | 'r', w: number, bend: number) => { const back = front === 'l' ? 'r' : 'l'; turn('thigh_' + front, X, -w - bend); turn('calf_' + front, X, bend * 1.5 + w * 0.35); turn('foot_' + front, X, w * 0.65 - bend * 0.5); turn('thigh_' + back, X, w - bend * 0.6); turn('calf_' + back, X, bend); turn('foot_' + back, X, -w - bend * 0.4); };
  const lean = (a: number, look = 0.6) => { turn('spine_01', X, a * 0.4); turn('spine_02', X, a * 0.35); turn('spine_03', X, a * 0.25); turn('neck_01', X, -a * look * 0.5); turn('head', X, -a * look * 0.5); }, twist = (a: number) => { turn('spine_01', Y, a * 0.4); turn('spine_02', Y, a * 0.35); turn('spine_03', Y, a * 0.25); turn('neck_01', Y, -a * 0.5); turn('head', Y, -a * 0.35); };
  const out = toon ? 0.55 : 0, B = BENCH[move], top = B ? sh.y + B[0] * L : 0, far = B ? sh.z + B[1] * L : 0;
  if (move === 'sword') {
    const u = part('sword', t), q = keys(u, [[0, [0.05, -0.25, 0.62, 0.1, 1, 0.3, 0, -0.3, 1, 0]], [0.3, [0.3 + out, 0.52 - out * 0.5, 0.12, toon ? -0.9 : -0.15, 0.75, toon ? -0.3 : -0.75, 0, 0.7, 0.75, -0.38]], [0.4, [0.32 + out, 0.56 - out * 0.5, 0.1, toon ? -1 : -0.15, 0.6, toon ? -0.35 : -0.9, 0, 0.8, 0.6, -0.42]], [0.56, [-0.4, -0.05, 0.86, 0.3, 0.2, 1, 0.3, -1, 0.1, 0.3]], [0.68, [-0.75, -0.55, 0.52, 0.9, -0.35, 0.55, 0.2, -0.9, -0.3, 0.42]], [1, [0.05, -0.25, 0.62, 0.1, 1, 0.3, 0, -0.3, 1, 0]]]);
    stand('l', 0.3, 0.18 + 0.1 * abs(q[9])); lean(0.12 + 0.18 * max(0, q[9])); twist(q[9] * 0.8); if (hold === 'shield') { reach('l', at('l', -0.1, -0.18, 0.62), V(0.9, -0.7, 0), V(-1, 0.15, 0.25), V(0, 0, -1)); fingers('l', 1.1); } else { reach('l', at('l', 0.45, -0.3, 0.45), V(0.8, -0.8, -0.3), V(0.2, 0.6, 0.7), V(-0.3, 0, 1)); fingers('l', 0.3); }
    fist('r', at('r', q[0], q[1], q[2]), V(q[3], q[4], q[5]), V(q[6], q[7], q[8]));
  } else if (move === 'bow') {
    const u = part('bow', t), d = drawn(u); stand('l', 0.24, 0.06); twist(-0.75); turn('head', Y, 0.35); fist('l', V(sh.x * 0.1, sh.y + 0.02 * L, sh.z + 0.98 * L), Y, V(0, 0, 1), 1); const b = V(-sh.x * (toon ? 2.1 : 0.9), sh.y + (toon ? -0.1 : 0.07) * L, sh.z + 0.06 * L), a = V(-sh.x * 0.25, sh.y + 0.02 * L, sh.z + 0.62 * L); reach('r', a.lerp(b, d), V(-1, 0.1, -0.3), V(0.15, 0, 1), V(0.9, -0.2, 0)); fingers('r', u > 0.7 && u < 0.86 ? 0.35 : 1.05);
  } else if (move === 'spear') {
    const [z, w] = keys(part('spear', t), [[0, [0, 0]], [0.25, [-0.28, -0.25]], [0.45, [0.34, 0.35]], [0.6, [0.32, 0.3]], [1, [0, 0]]]); stand('l', 0.34, 0.2 + 0.15 * max(0, w)); lean(0.16 + 0.15 * max(0, w)); twist(-0.25 - w * 0.5); const a = V(0.12, 0.06, 1).normalize(); fist('r', at('r', -0.2, -0.52, 0.1 + z), a, V(0, -1, 0)); fist('l', at('r', -0.2, -0.52, 0.1 + z).addScaledVector(a, 0.62 * L), a, V(0, -1, 0));
  } else if (move === 'punch') {
    const w = t / ROUND.punch * PI, a = max(0, sin(w)) ** 3, b = max(0, -sin(w)) ** 3; stand('l', 0.24, 0.2 + 0.03 * sin(t * 9)); lean(0.14); twist((a - b) * 0.45); both((s, k) => { const p = k < 0 ? a : b; reach(s, at(s, -0.18 + out * 0.5 * (1 - p) - 0.18 * p, 0.02 + 0.02 * p - (toon ? 0.25 : 0), 0.42 + 0.56 * p), V(k * 0.7, -1, 0), V(-k * 0.1, 0.25 * (1 - p), 1), V(-k * (1 - p), -p, 0).normalize()); fingers(s, 1.35); });
  } else if (move === 'cheer') {
    const a = sin(t * 7), j = abs(sin(t * 3.5)); stand('l', 0.05, 0.12 * j); lean(-0.08, 0.2); both((s, k) => { const to = at(s, 0.22 + out + 0.05 * a * k, 0.8 + 0.12 * a, 0.12); if (s === 'r' && hold) fist('r', to, V(-0.1 + 0.12 * a, 1, 0.1), V(0, 0, 1)); else { reach(s, to, V(k, -0.4, -0.2), V(k * 0.12, 1, 0.05), V(0, 0, 1)); fingers(s, 1.3); } });
  } else if (move === 'dig' || move === 'chop') {
    const dig = move === 'dig', P = stretch('hoe', toon), u = part(move, t), [k, w] = keys(u, [[0, [0.35, 0.1]], [0.36, [1, -0.12]], [0.44, [1, -0.14]], [0.62, [0, 1]], [0.74, [0, 1]], [1, [0.35, 0.1]]]); stand('l', 0.26, dig ? 0.12 + 0.24 * max(0, w) : 0.14 + 0.1 * max(0, w)); lean((dig ? (toon ? 0.62 : 0.95) : 0.36) * w + 0.06, 0.25);
    h.root.updateMatrixWorld(true); const s0 = h.root.worldToLocal(h.bones.upperarm_r.getWorldPosition(V())), S = L / 0.52, low = V(0, s0.y - (dig ? (toon ? 0.66 : 0.82) : 0.6) * L, s0.z + (dig ? 0.5 : 0.62) * L), high = V(-0.04 * L, s0.y + (toon ? 0.42 : 0.55) * L, s0.z + (toon ? 0.6 : 0.3) * L), c = low.clone().lerp(high, k), g = groundOf(h), end = dig ? Math.acos(max(-1, min(0.2, -(low.y - g) / (0.86 * S * P)))) : 1.92, a = end + (-0.75 - end) * k; pole(c, V(0, cos(a), sin(a)), dig ? 0.5 : 0.36, V(0, -sin(a), cos(a)));
  } else if (move === 'hammer') {
    const [k] = keys(part('hammer', t), [[0, [0.2]], [0.45, [1]], [0.7, [0]], [0.8, [0.08]], [1, [0.2]]]); stand('l', 0.14, 0.1); lean(0.2 + 0.1 * (1 - k), 0.1); const a = 1.5 - 1.75 * k; fist('r', V(-sh.x * 0.55 - out * 0.4 * L * k, top + (0.12 + 0.75 * k) * L, far - (0.34 + 0.2 * k) * L), V(0.05, cos(a), sin(a)), V(0, -sin(a), cos(a))); reach('l', V(sh.x * 1.05, top + 0.24 * L, far - 0.16 * L), V(1, -0.5, -0.2), V(-0.75, -0.25, 0.55), V(-0.2, -1, 0)); fingers('l', 0.75);
  } else if (move === 'sweep') {
    const a = sin(t * 3.4), S = L / 0.52, len = 0.92 * S * stretch('broom', toon); stand('l', 0.16, 0.12); lean(0.34, 0.15); twist(0.16 * a); h.root.updateMatrixWorld(true); const s0 = h.root.worldToLocal(h.bones.upperarm_r.getWorldPosition(V())), c = V(-sh.x * 0.35 + 0.1 * L * a, s0.y - 0.68 * L, s0.z + 0.5 * L), dy = c.y - groundOf(h), dx = (0.1 + 0.34 * a) * S; pole(c, V(dx, -min(dy, len * 0.98), Math.sqrt(max(0.02, len * len - dx * dx - dy * dy))), 0.62, V(0, -0.2, 1), true);
  } else if (move === 'stir') {
    const a = t * 2.6; lean(0.16, -0.4); fist('r', V(-0.45 * L + 0.12 * L * cos(a), top + 1.2 * L, far - 0.12 * L + 0.11 * L * sin(a)), V(0.12 - 0.12 * cos(a), 1, -0.22 - 0.1 * sin(a)), V(0.25, 0, 1)); turn('head', Y, 0.08 * sin(t * 0.7));
  } else if (move === 'cut') {
    const c = abs(sin(t * 7)), x = 0.12 * sin(t * 0.8); lean(0.24, -0.5); fist('r', V(-sh.x * 0.62 + x * L * 0.5, top + (0.14 + 0.16 * c) * L, far - 0.2 * L), V(0.5, -0.02 + 0.2 * c, 0.86), V(0.1, -1, 0.1)); reach('l', V(sh.x * 0.62, top + 0.15 * L, far - 0.14 * L), V(1, -0.5, -0.2), V(-0.7, -0.3, 0.65), V(-0.1, -1, -0.1)); fingers('l', 0.6);
  } else if (move === 'roll') {
    const z = 0.13 * sin(t * 4.2); lean(0.26 + 0.05 * sin(t * 4.2), -0.4); both((s, k) => { reach(s, V(k * 0.3 * L, top + 0.17 * L, far - 0.2 * L + z * L), V(k, -0.45, -0.3), V(-k * 0.15, -0.12, 1), V(0, -1, 0)); fingers(s, 0.35); });
  } else if (move === 'clap') {
    const a = 0.5 + 0.5 * cos(t * 9); both((s, k) => { reach(s, V(k * (0.05 + 0.34 * a) * L, sh.y - 0.42 * L, sh.z + 0.72 * L), V(k, -0.7, -0.1), V(-k * 0.05, 0.75, 0.75), V(-k, 0, 0)); fingers(s, 0.06); }); turn('head', X, -0.04); turn('spine_02', X, 0.03 * a);
  } else if (move === 'cry' || move === 'think' || move === 'phone' || move === 'salute' || move === 'afraid') {
    const sob = sin(t * 8.4) * max(0, sin(t * 2.1)); if (move === 'cry') { lean((toon ? 0.42 : 0.3) + 0.03 * sob, -0.9); turn('spine_03', X, 0.02 * sob); } else if (move === 'think') { turn('head', X, 0.08 + 0.03 * sin(t * 0.8)); turn('head', Y, 0.12 * sin(t * 0.5)); turn('neck_01', X, 0.04); } else if (move === 'phone') { turn('head', Y, 0.1 * sin(t * 0.6)); turn('spine_02', Y, 0.04 * sin(t * 0.7)); } else if (move === 'afraid') { stand('r', 0.12, 0.16); lean(-0.12, 0.3); turn('spine_02', Y, 0.012 * sin(t * 31)); turn('head', Y, 0.05 * sin(t * 27) * abs(sin(t))); }
    h.root.updateMatrixWorld(true); const E = h.eye.clone().sub(h.rest.head), face = (x: number, y: number, z: number) => h.root.worldToLocal(h.bones.head.localToWorld(E.clone().add(V(x, y, z).multiplyScalar(toon ? 2.2 * L / 0.52 : 1)))), shake = 0.012 * L * sin(t * 29); /* 1 = a grown head */
    if (move === 'cry') both((s, k) => { reach(s, toon ? face(k * 0.075, -0.05, 0.1) : face(k * 0.055, -0.065, 0.065), V(k, -1, 0.1), V(-k * 0.25, 1, 0), V(0, 0, -1)); fingers(s, 0.25); });
    else if (move === 'think') { reach('r', face(-0.03, -0.17, 0.05), V(-0.5, -1, 0.2), V(0.45, 0.9, 0), V(0.3, 0, -1)); fingers('r', 0.9); reach('l', V(-0.02 * L, sh.y - 0.68 * L, sh.z + 0.42 * L), V(1, -0.6, -0.3), V(-1, 0.05, 0.1), V(0, -0.3, -1)); fingers('l', 0.4); }
    else if (move === 'phone') { fist('r', toon ? face(-0.15, -0.12, 0.03) : face(-0.1, -0.045, -0.085), toon ? V(-0.35, 1, -0.1) : V(0.12, 1, -0.28), V(-0.1, 0.25, 1).normalize(), 0.75); }
    else if (move === 'salute') { reach('r', toon ? face(-0.15, -0.03, 0.06) : face(-0.15, 0.0, 0.0), V(-1, -0.25, 0.1), V(0.7, 0.45, 0.4), V(0.25, -0.75, 0.45)); fingers('r', 0.02, 0); }
    else both((s, k) => { const p = face(k * 0.12, -0.17, 0.13); p.x += shake * k; p.y += 0.008 * L * sin(t * 33 + k); reach(s, p, V(k * 0.8, -1, -0.1), V(-k * 0.2, 1, 0.1), V(-k * 0.2, 0, 1)); fingers(s, 0.3); });
  } else if (move === 'read' || move === 'drum') carry(move === 'read' ? 'book' : 'belly', r);
}
/** holds what gripOf() names while the person does something else */
export function carry(grip: 'fist' | 'head' | 'book' | 'belly', r: Rig, beat = true) {
  const { h, t, turn, reach, fingers, sh, L, toon } = r;
  if (grip === 'fist') { reach('r', V(-(sh.x + 0.12 * L), sh.y - 0.52 * L, sh.z + 0.5 * L), V(-0.6, -1, -0.4), V(0.1, 0, 1), V(1, 0, 0)); fingers('r', 1.15); }
  else if (grip === 'head') { h.root.updateMatrixWorld(true); const p = h.root.worldToLocal(headTop(h)); reach('r', V(p.x - (toon ? 0.62 : 0.4) * L, p.y + (toon ? -0.35 : 0.05) * L, p.z + 0.1 * L), V(-1, -0.2, 0.1), V(0.35, 1, 0), V(1, -0.2, 0).normalize()); fingers('r', 0.35); }
  else if (grip === 'book') { const n = 0.02 * sin(t * 0.9); turn('neck_01', X, 0.16 + n); turn('head', X, 0.14); turn('head', Y, 0.07 * sin(t * 1.1)); for (const [s, k] of [['l', 1], ['r', -1]] as [string, number][]) { reach(s, V(k * 0.24 * L, sh.y - 0.52 * L, sh.z + 0.62 * L), V(k, -1, -0.2), V(-k * 0.45, 0.35, 0.8), V(-k * 0.35, 0.9, -0.35).normalize()); fingers(s, 0.35); } }
  else { const S = L / 0.52, y = h.rest.spine_01.y + (toon ? 0.04 : 0.02) * S; for (const [s, k] of [['l', 1], ['r', -1]] as [string, number][]) { const w = beat ? 0.5 + 0.5 * sin(t * 10 + (k > 0 ? 0 : PI)) : 0.9; reach(s, V(k * (0.33 + 0.14 * w) * S, y + 0.1 * S, sh.z + 0.2 * S), V(k, -0.6, -0.5), V(-k * (0.35 - 0.25 * w), -0.25, 0.9), V(-k, 0, 0)); fingers(s, 0.12); } }
}
/** the bow string: 0 loose, 1 drawn */
const drawn = (u: number) => (u < 0.12 ? 0 : u < 0.5 ? ez((u - 0.12) / 0.38) : u < 0.7 ? 1 : u < 0.88 ? 1.08 : 1.08 * (1 - ez((u - 0.88) / 0.12)));
/** where the soles will be after the knees are bent, in the person's own space */
function groundOf(h: Human) { h.root.updateMatrixWorld(true); let y = 1e9; for (const b of ['foot_l', 'foot_r', 'ball_l', 'ball_r']) y = min(y, h.root.worldToLocal(h.bones[b].getWorldPosition(V())).y - (h.rest[b].y - h.floor)); return y; }
function headTop(h: Human) { const H = h.rest.head, y = h.spec.toon ? H.y * (1 + 0.299 / 0.512) : h.floor + h.tall; return h.bones.head.localToWorld(V(0, y - H.y + (h.spec.extras?.includes('turban') ? 0.045 * h.tall : 0), h.spec.toon ? 0 : -0.005)); }

/* ---------- what stands in front of a busy person ---------- */
/** made for an arm of 0.52 m; the lower part grows to the height that the person needs */
const FRONT: Record<string, { base?: () => THREE.Object3D; top: () => THREE.Object3D }> = {
  stir: { base: () => { const k = new Kit(); k.box(mat('plaster', { color: '#c08a68', rep: 2, bump: 1.5 }), 1.05, 1, 0.62, 0, 0.5, 0); return k.done(); }, top: () => { const o = thing('stove'); o.position.y = -0.02; return o; } },
  gas: { base: () => { const k = new Kit(); k.box(flat('#5f8f86', 0.55), 1.05, 0.96, 0.58, 0, 0.52, 0).box(flat('#efe8dc', 0.25), 1.1, 0.05, 0.64, 0, 0.99, 0); return k.done(); }, top: () => { const k = new Kit(), s = flat('#c9ccce', 0.28, 0.85), d = flat('#3a3d40', 0.5, 0.6); k.box(flat('#16181b', 0.2, 0.4), 0.8, 0.05, 0.42, 0, 0.025, 0); for (const x of [-0.21, 0.21]) { k.add(new THREE.TorusGeometry(0.1, 0.009, 8, 28), d, x, 0.075, 0, 0, PI / 2); for (let i = 0; i < 12; i++) k.ball(flat('#4f8dff', 0.5, 0, 2), 0.009, x + cos(i * PI / 6) * 0.07, 0.066, sin(i * PI / 6) * 0.07, 1.5, 8); for (const z of [0, PI / 2]) k.box(d, 0.24, 0.012, 0.012, x, 0.082, 0, z); } k.lathe(s, [[0, 0], [0.12, 0], [0.14, 0.03], [0.14, 0.15], [0.152, 0.16], [0.134, 0.15], [0.134, 0.02], [0, 0.015]], -0.21, 0.09, 0, 36).cyl(flat('#d9922f', 0.4), 0.133, 0.133, 0.006, -0.21, 0.19, 0, 30).lathe(s, [[0, 0], [0.12, 0], [0.15, 0.05], [0.155, 0.05], [0.12, -0.005]], 0.21, 0.09, 0, 34); const o = k.done(false); o.add(steam(-0.21, 0.26, 0, 0.5)); return o; } },
  cut: { base: legs, top: () => { const k = new Kit(); k.box(W(), 1.15, 0.045, 0.62, 0, -0.022, 0).box(mat('wood', { color: '#ffdcae', rep: 0.5 }), 0.4, 0.025, 0.26, 0, 0.0125, -0.03); for (let i = 0; i < 7; i++) k.cyl(flat('#e0872a', 0.5), 0.02, 0.02, 0.012, -0.13 + (i % 4) * 0.045, 0.032, -0.09 + (i * 37 % 5) * 0.014, 14); k.cyl(flat('#e0872a', 0.5), 0.014, 0.024, 0.17, 0.1, 0.045, -0.06, 14, 0, PI / 2 + 0.05); k.lathe(iron(), [[0, 0], [0.09, 0], [0.15, 0.07], [0.145, 0.07], [0.085, 0.01], [0, 0.01]], 0.4, 0, 0.08, 30); greens(k, 0.4, 0.03, 0.08, 0.11); greens(k, -0.4, 0.0, 0.1, 0.12); return k.done(); } },
  roll: { base: legs, top: () => { const k = new Kit(), d = flat('#ecd9ae', 0.9); k.box(W(), 1.15, 0.045, 0.62, 0, -0.022, 0).cyl(mat('wood', { color: '#ffdcae', rep: 0.5 }), 0.2, 0.2, 0.03, 0, 0.015, -0.06, 40).cyl(d, 0.145, 0.15, 0.008, 0, 0.034, -0.06, 36); for (let i = 0; i < 5; i++) k.ball(d, 0.036, 0.34 + (i % 3) * 0.075, 0.03, 0.02 + Math.floor(i / 3) * 0.08, 0.85, 16); for (let i = 0; i < 6; i++) k.cyl(flat(i % 2 ? '#d9b36c' : '#e4c484', 0.9), 0.13, 0.13, 0.008, -0.38 + (i % 3) * 0.008, 0.005 + i * 0.009, 0.05 + (i % 2) * 0.01, 32); return k.done(); } },
  hammer: { base: () => { const k = new Kit(); k.cyl(mat('bark', { rep: 0.8, bump: 3 }), 0.27, 0.3, 1, 0, 0.5, 0, 26); return k.done(); }, top: () => thing('anvil') },
  chop: { top: () => { const k = new Kit(), b = mat('bark', { rep: 0.8, bump: 3 }), c = flat('#d3a876', 0.9); k.cyl(b, 0.24, 0.28, 0.42, 0, 0.21, 0, 24).cyl(c, 0.235, 0.235, 0.012, 0, 0.423, 0, 24).cyl(b, 0.075, 0.08, 0.3, 0, 0.575, 0, 16).cyl(c, 0.073, 0.073, 0.008, 0, 0.727, 0, 16); for (let i = 0; i < 6; i++) k.cyl(b, 0.06, 0.065, 0.42, 0.5 + (i % 3) * 0.13 + (i > 2 ? 0.06 : 0), 0.065 + Math.floor(i / 3) * 0.11, 0.05, 12, PI / 2); return k.done(); } },
  dig: { top: () => { const k = new Kit(), m = flat('#5f4029', 1), n = flat('#74502f', 1); for (let i = 0; i < 34; i++) { const a = i * 2.4, q = 0.075 * Math.sqrt(i); k.add(new THREE.DodecahedronGeometry(0.03 + (i % 5) * 0.012, 0).scale(1.2, 0.7, 1), i % 2 ? m : n, cos(a) * q * 1.2, 0.01, 0.12 + sin(a) * q * 0.6, a, i); } return k.done(); } }
};
function legs() { const k = new Kit(); for (const x of [-0.52, 0.52]) for (const z of [-0.26, 0.26]) k.box(dark(), 0.06, 1, 0.06, x, 0.5, z); k.box(dark(), 1.04, 0.1, 0.04, 0, 0.9, 0.26).box(dark(), 1.04, 0.03, 0.5, 0, 0.25, 0); return k.done(); }

interface Gear { front: string; stand?: THREE.Group; base?: THREE.Object3D; ticks: ((t: number) => void)[]; tool: string; r?: THREE.Object3D; l?: THREE.Object3D; line?: THREE.Object3D[]; arrow?: THREE.Object3D }
const drop = (o?: THREE.Object3D) => { if (!o) return; o.removeFromParent(); o.traverse((q) => { if ((q as THREE.Mesh).isMesh) (q as THREE.Mesh).geometry.dispose(); }); };
const made = (f: (k: Kit) => void) => { const k = new Kit(); f(k); return k.done(false); };
/** shows the bench and the tool of a move; `s` stands where the person stands and turns with them. Returns whether anything is there */
export function equip(m: Human, s: THREE.Group, move: string, t: number, hold = '', place = '', to?: V3, since?: number): boolean { const x = tools(m, s, move, t, hold, place); power(m, s, move, t, to, since); return x; }
function tools(m: Human, s: THREE.Group, move: string, t: number, hold: string, place: string): boolean {
  const g: Gear = (s.userData.gear ||= { front: '', tool: '', ticks: [] }), front = move === 'stir' && NEWHOME.includes(place) ? 'gas' : Object.hasOwn(FRONT, move) ? move : '', tool = toolOf(move, hold), R = m.rest, L = R.lowerarm_l.distanceTo(R.upperarm_l) + R.hand_l.distanceTo(R.lowerarm_l), S = L / 0.52, sh = R.upperarm_l;
  if (g.front !== front) { drop(g.stand); g.stand = g.base = undefined; g.ticks = []; g.front = front; if (front) { const f = FRONT[front], o = g.stand = new THREE.Group(), top = f.top(); top.name = 'top'; o.add(top); if (f.base) o.add((g.base = f.base())); o.traverse((q) => { if (q.userData.tick) g.ticks.push(q.userData.tick); }); s.add(o); } }
  if (g.stand) { const b = BENCH[move], y = b ? sh.y + b[0] * L - m.floor : 0; g.stand.scale.setScalar(S); g.stand.position.set(0, 0, sh.z + (b ? b[1] : front === 'chop' ? 1.55 : 1.45) * L); g.stand.getObjectByName('top')!.position.y = y / S; if (g.base) g.base.scale.y = max(0.05, y / S - 0.02); g.ticks.forEach((f) => f(t)); if (front === 'dig') g.stand.position.z = sh.z + (m.spec.toon ? 1.85 : 2) * L; }
  if (g.tool !== tool) { [g.r, g.l, g.arrow, ...(g.line || [])].forEach(drop); g.r = g.l = g.arrow = g.line = undefined; g.tool = tool; if (tool) { const T = TOOLS[tool]; g.r = made(T.make); s.add(g.r); if (T.left) { g.l = made(T.left); s.add(g.l); } if (T.fit === 'bow') { g.line = [0, 1].map(() => made((k) => { k.cyl(flat('#efe8d6', 0.8), 0.0025, 0.0025, 1, 0, 0.5, 0, 5); })); g.arrow = made((k) => { k.cyl(W(), 0.006, 0.006, 0.74, 0, 0.37, 0, 8).add(new THREE.ConeGeometry(0.014, 0.05, 10), iron(), 0, 0.765, 0); for (let i = 0; i < 3; i++) k.box(flat('#b8342c', 0.9), 0.002, 0.1, 0.03, sin(i * 2.09) * 0.016, 0.07, cos(i * 2.09) * 0.016, i * 2.09); }); s.add(...g.line, g.arrow); } } }
  if (!g.r) return !!g.stand;
  m.root.updateMatrixWorld(true); s.updateWorldMatrix(true, false); const fit = TOOLS[tool].fit, k = fit === 'pole' ? stretch(tool, !!m.spec.toon) : m.spec.toon ? 1.12 : 1, sz = S * k, inv = s.getWorldQuaternion(new THREE.Quaternion()).invert(), at = (b: string) => s.worldToLocal(m.bones[b].getWorldPosition(V())), q = new THREE.Quaternion(), bone = (b: string, v: V3) => v.clone().applyQuaternion(m.bones[b].getWorldQuaternion(q)).applyQuaternion(inv);
  /** middle of the fist, where the tool points and where the knuckles look */
  const hand = (w: 'l' | 'r') => { const h = 'hand_' + w, f0 = R['middle_01_' + w].clone().sub(R[h]).normalize(), u0 = R['index_01_' + w].clone().sub(R['pinky_01_' + w]), up0 = u0.addScaledVector(f0, -u0.dot(f0)).normalize(), p0 = w === 'r' ? f0.clone().cross(up0) : up0.clone().cross(f0), f = bone(h, f0), up = bone(h, up0), palm = bone(h, p0).negate(); return { f, up, palm, at: at('middle_01_' + w).addScaledVector(palm, (m.spec.toon ? 0.028 * HANDS(m.spec) : 0.03) * sz).addScaledVector(f, (m.spec.toon ? 0.012 * HANDS(m.spec) : -0.012) * sz) }; };
  const set = (o: THREE.Object3D, p: V3, up: V3, f: V3) => { up = up.clone().normalize(); const z = f.clone().addScaledVector(up, -f.dot(up)).normalize(); o.position.copy(p); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(up.clone().cross(z), up, z)); o.scale.setScalar(sz); }, r = hand('r'), l = hand('l'), busy = isJob(move);
  if (g.l) { const f = V(0, 0.05, 1); set(g.l, busy ? l.at.clone().add(V(0, 0, 0.05 * sz)) : l.at.clone().add(V(0.05 * sz, 0, 0)), Y, busy ? f : V(1, 0, 0.15)); }
  if (fit === 'pole' && busy && move !== 'cheer') { const a = move === 'spear' ? l.at.clone().sub(r.at) : r.at.clone().sub(l.at); set(g.r, r.at, a, move === 'spear' ? Y : r.f); }
  else if (fit === 'fist' || fit === 'pole') set(g.r, r.at, busy ? r.up : r.up.clone().lerp(Y, 0.6), r.f);
  else if (fit === 'down') set(g.r, r.at, busy ? r.up.clone().negate() : r.up, r.f);
  else if (fit === 'flat') { const p = l.at.clone().add(r.at).multiplyScalar(0.5); if (busy) p.y = sh.y - m.floor + BENCH.roll[0] * L + 0.062 * sz; else p.copy(r.at); g.r.position.copy(p); g.r.rotation.set(busy ? sin(t * 4.2) * 2.5 : 0, 0, busy ? 0 : PI / 2); g.r.scale.setScalar(sz); }
  else if (fit === 'book') { g.r.position.copy(l.at.clone().add(r.at).multiplyScalar(0.5)).add(V(0, (m.spec.toon ? (HANDS(m.spec) > 1 ? 0.1 : 0.045) : 0.015) * sz, 0.02 * sz)); g.r.rotation.set(0.62, 0, 0); g.r.scale.setScalar(sz); }
  else if (fit === 'belly') { const b = at('spine_01'); g.r.position.set(b.x, b.y + 0.02 * S, sh.z + (m.spec.toon ? 0.34 : 0.31) * S); g.r.rotation.set(0, 0, 0.1); g.r.scale.setScalar(S); }
  else if (fit === 'head') { const p = s.worldToLocal(headTop(m)); g.r.position.copy(p).add(V(0, (m.spec.toon ? 0.03 : -0.012) * S, 0)); g.r.quaternion.copy(m.bones.head.getWorldQuaternion(q)).premultiply(inv).slerp(new THREE.Quaternion(), 0.6); g.r.scale.setScalar(S * (m.spec.toon ? 1.75 : 1)); }
  else { // the bow is in the left hand; the string follows the right one
    const aim = busy ? V(0, 0, 1) : V(0.2, 0, 1), u = part('bow', t), pull = busy && u > 0.1 && u < 0.7, hb = busy ? l : r; set(g.r, hb.at, busy ? Y : hb.up.clone().lerp(Y, 0.6), aim); g.r.updateMatrix(); const ends = [0.62, -0.62].map((y) => V(0, y, -0.17).applyMatrix4(g.r!.matrix)), mid = pull ? r.at : V(0, 0, -0.17).applyMatrix4(g.r.matrix);
    g.line!.forEach((o, i) => { const d = mid.clone().sub(ends[i]); o.position.copy(ends[i]); o.quaternion.setFromUnitVectors(Y, d.clone().normalize()); o.scale.set(1, d.length(), 1); }); const fly = busy && u >= 0.7 && u < 0.84, a = g.arrow!; a.visible = pull || fly; if (a.visible) { const d = l.at.clone().add(V(-0.012 * sz, 0.02 * sz, 0)).sub(pull ? r.at : V(l.at.x, l.at.y, l.at.z - 0.5)).normalize(); a.quaternion.setFromUnitVectors(Y, pull ? d : V(0, 0, 1)); a.scale.setScalar(sz); a.position.copy(pull ? r.at : l.at.clone().add(V(0, 0.02 * sz, -0.4 * sz + (u - 0.7) * ROUND.bow * 26))); }
  }
  return true;
}
/** the moving things, for the Blender file */
export const moving = (s?: THREE.Group): THREE.Object3D[] => { const g = s?.userData.gear as Gear | undefined; return g ? [g.r, g.l, g.arrow].filter((o): o is THREE.Object3D => !!o) : []; };
