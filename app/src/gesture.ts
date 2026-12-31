// What the hands say: offering, showing, a hollow of two hands, a pinch, "only this much", letting go, raised hands.
import * as THREE from 'three';
import type { Rig } from './jobs';
export const GESTURES: Record<string, string> = { give: 'ಕೊಡು, ಅಂಗೈ ಚಾಚು', show: 'ಇಲ್ಲಿ ನೋಡು, ಕೈ ತೋರು', cup: 'ಬೊಗಸೆ ಒಡ್ಡು', pinch: 'ಚಿಟಿಕೆ ಹಿಡಿ', little: 'ಇಷ್ಟೇ ಇಷ್ಟು', drop: 'ಕೈಯಿಂದ ಉದುರಿಸು', raise: 'ಕೈ ಎತ್ತಿ ಬೇಡು' };
export const isGesture = (m: string) => Object.hasOwn(GESTURES, m);
/** a gesture made while speaking, by the words that are said */
const SAID: [string, RegExp][] = [
  ['little', /ಇಷ್ಟೇ ?ಇಷ್ಟು|ಒಂಚೂರು|ಸ್ವಲ್ಪವೇ|ಚೂರೇ|\b(just|only) a (little|bit)\b|\btiny bit\b/i],
  ['give', /ತೆಗೆದುಕೋ|ತೆಗೆದುಕೊಳ್ಳಿ|ತಗೋ|ತಗೊಳ್ಳಿ|(ನನಗೆ|ಇಲ್ಲಿ|ಅದನ್ನು|ವಾಪಸ್) ?(\S+ )?ಕೊಡು|\btake (this|it)\b|\bgive (it |that |this )?(to )?me\b|\bhere you (are|go)\b/i],
  ['show', /ಇಲ್ಲಿ ನೋಡ|ಇದನ್ನು ನೋಡ|ಅಲ್ಲಿ ನೋಡ|ಸ್ವಾಗತ|\blook (here|at this|there)\b|\bwelcome\b/i]
];
export const saidOf = (text: string) => SAID.find(([, r]) => r.test(text))?.[0];

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
/** index and thumb come together; gap: how far apart the tips stay, in lengths of the last finger bone */
function meet(r: Rig, s: string, gap: number) {
  const B = r.h.bones, R = r.h.rest, last = (f: string) => R[`${f}_03_${s}`].clone().sub(R[`${f}_02_${s}`]), tip = (f: string) => B[`${f}_03_${s}`].localToWorld(last(f)), q = new THREE.Quaternion(), k = new THREE.Quaternion();
  B['hand_' + s].updateMatrixWorld(true); const size = last('index').length() * r.h.root.getWorldScale(V()).y;
  for (let n = 0; n < 14; n++) { const goal = tip('index'), way = goal.clone().sub(B['hand_' + s].getWorldPosition(V())).normalize(); goal.addScaledVector(way, -size * 0.2).addScaledVector(tip('thumb').sub(goal).normalize(), size * gap);
    for (const j of ['03', '02', '01']) { const b = B[`thumb_${j}_${s}`], at = b.getWorldPosition(V()), from = tip('thumb').sub(at).normalize(), to = goal.clone().sub(at).normalize(); b.parent!.getWorldQuaternion(k); q.setFromUnitVectors(from, to).slerp(new THREE.Quaternion(), j === '01' ? 0.35 : 0.7); b.quaternion.premultiply(k.clone().invert().multiply(q).multiply(k)); b.updateMatrixWorld(true); } }
}
/** held: something stands in the right hand */
export function gesture(move: string, r: Rig, held = false) {
  const { h, t, turn, reach, fingers, sh, L, toon } = r, a = Math.sin(t * 2.1), slow = Math.sin(t * 1.2), B = h.bones, big = toon ? 1 : 0;
  /** from the shoulder in arm lengths: out to the side, up, forward */
  const at = (s: string, x: number, y: number, z: number) => V((s === 'l' ? 1 : -1) * (sh.x + x * L), sh.y + y * L, sh.z + z * L), both = (f: (s: string, k: number) => void) => { f('l', 1); f('r', -1); };
  /** middle, ring and little finger folded, the index bent by c */
  const point = (s: string, c: number, rest: number) => { fingers(s, rest, 0.7); const d = h.rest[`index_02_${s}`].clone().sub(h.rest[`index_01_${s}`]).normalize(), m = h.rest['middle_01_' + s].clone().sub(h.rest['hand_' + s]).normalize(), palm = m.cross(h.rest['index_01_' + s].clone().sub(h.rest['pinky_01_' + s])).multiplyScalar(s === 'l' ? 1 : -1).normalize(), ax = d.cross(palm).normalize(); for (const j of ['01', '02', '03']) B[`index_${j}_${s}`].quaternion.setFromAxisAngle(ax, c); };
  if (move === 'give') { reach('r', at('r', -0.08, -0.42 + 0.02 * a, 0.72 + 0.03 * a), V(-0.6, -1, -0.2), V(0.12, 0.08, 1), V(0.15, 1, -0.08).normalize()); fingers('r', held ? 0.4 : 0.1, 0.5); turn('spine_02', X, 0.06); turn('head', X, 0.04 + 0.02 * a); }
  else if (move === 'show') { reach('r', at('r', toon ? 0.48 : 0.2, -0.36 + 0.02 * a, toon ? 0.5 : 0.55), V(-0.3, -1, -0.4), V(toon ? -0.75 : -0.45, 0.25, 0.75), V(0.1, 0.85, 0.35).normalize()); fingers('r', 0.08, 0.5); turn('spine_03', Y, -0.06); turn('head', Y, -0.1 + 0.08 * slow); turn('head', Z, 0.04); }
  else if (move === 'cup') { both((s, k) => { reach(s, V(k * (toon ? 0.2 : 0.11) * L, sh.y - 0.5 * L + 0.012 * L * a, sh.z + (toon ? 0.75 : 0.52) * L), V(k, -0.75, -0.2), V(-k * 0.12, 0.28, 1), V(-k * 0.42, 1, -0.2).normalize()); fingers(s, 0.24, 1); }); turn('neck_01', X, 0.1); turn('head', X, 0.08); }
  else if (move === 'pinch') { reach('r', at('r', 0.05 + 0.45 * big, -0.34 + 0.015 * a, 0.5), V(-0.7, -1, -0.1), V(0.3, 0.95, 0.1), V(0.9, -0.3, 0.45).normalize()); point('r', 0.62, 0.1); meet(r, 'r', 0.35 + 0.6 * big); turn('head', X, 0.06); }
  else if (move === 'little') { reach('r', at('r', 0.08 + 0.45 * big, -0.02 - 0.24 * big + 0.015 * a, 0.42 + 0.15 * big), V(-0.6, -1, 0), V(0.25, 1, 0.12), V(0.95, -0.2, 0.45).normalize()); point('r', toon ? 0.15 : 0.38, toon ? 1.5 : 1.2); meet(r, 'r', 2.3 + 1.6 * big + 0.25 * a); turn('head', Z, 0.07); turn('spine_03', Z, 0.02); }
  else if (move === 'drop') { reach('r', at('r', 0, -0.16 + 0.02 * a, 0.7), V(-0.8, -0.7, 0), V(0.05 + 0.1 * slow, -0.75, 0.65), V(0, -0.65, -0.75).normalize()); fingers('r', 0.2 + 0.08 * Math.sin(t * 5), 0.35); turn('head', X, 0.1); }
  else if (move === 'raise') { both((s, k) => { reach(s, at(s, toon ? 0.8 : 0.16, (toon ? -0.3 : -0.1) + 0.02 * slow, toon ? 0.55 : 0.55), V(k * 0.6, -1, 0), V(-k * 0.05, 1, 0.12), V(-k * 0.25, 0.1, -1).normalize()); fingers(s, 0.1, 0.9); }); turn('neck_01', X, -0.08); turn('head', X, -0.12); }
}
