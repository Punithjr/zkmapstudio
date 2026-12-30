// A new-style house for short comic films: a hall and a kitchen, and the small things people hold. All shaped here.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { flat, Kit, mat, thing } from './world';
const { sin, cos, PI, min } = Math;
type M = THREE.Material;
const soft = (k: Kit, m: M, w: number, h: number, d: number, x: number, y: number, z: number, r = 0.06, ry = 0, rx = 0) => k.add(new RoundedBoxGeometry(w, h, d, 3, min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z, ry, rx);
const cloth = (c: string) => flat(c, 0.95), light = () => flat('#ffe2b0', 0.5, 0, 1.6), oak = () => mat('wood', { color: '#ffe0bd', rep: 1.1, bump: 1, rough: 0.55 }), cream = () => flat('#f4ede2', 0.6), steel = () => flat('#c9ccce', 0.28, 0.85), LADDU = '#e39a1f';
export const NEW = ['hall', 'kitchen'];

/** a laddu: a rough golden ball */
function laddu(k: Kit, r: number, x: number, y: number, z: number, n = 1) { const g = new THREE.SphereGeometry(r, 28, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / r, b = p.getY(i) / r, c = p.getZ(i) / r, q = 1 + 0.045 * sin(a * 11 + n) * cos(b * 12) + 0.035 * sin(c * 14 + b * 7); p.setXYZ(i, p.getX(i) * q, p.getY(i) * q, p.getZ(i) * q); } g.computeVertexNormals(); k.add(g, flat(LADDU, 0.75), x, y, z); }

/** things that the prop list of a scene can hold */
export const MORE: Record<string, () => THREE.Object3D> = {
  sofa: () => { const k = new Kit(), c = cloth('#d9c3a5'), d = cloth('#cdb491'); soft(k, d, 2.1, 0.3, 0.9, 0, 0.25, 0, 0.08); for (const s of [-1, 1]) { soft(k, c, 0.92, 0.2, 0.74, s * 0.46, 0.47, 0.06, 0.08); soft(k, c, 0.92, 0.5, 0.2, s * 0.46, 0.73, -0.32, 0.09, 0, -0.14); soft(k, d, 0.22, 0.42, 0.9, s * 1.03, 0.45, 0, 0.09); for (const z of [-0.35, 0.35]) k.cyl(oak(), 0.025, 0.02, 0.12, s * 0.95, 0.06, z, 10); } soft(k, cloth('#c2543f'), 0.42, 0.42, 0.13, -0.66, 0.74, -0.1, 0.06, 0.1, -0.3); soft(k, cloth('#3f7f7a'), 0.42, 0.42, 0.13, 0.64, 0.74, -0.1, 0.06, -0.15, -0.3); return k.done(); },
  teapoy: () => { const k = new Kit(); k.cyl(oak(), 0.5, 0.5, 0.05, 0, 0.4, 0, 40).cyl(oak(), 0.32, 0.36, 0.04, 0, 0.03, 0, 32).cyl(oak(), 0.06, 0.08, 0.36, 0, 0.21, 0, 20); return k.done(); },
  plant: () => { const k = new Kit(), g = flat('#3f7d3a', 0.6), g2 = flat('#5a9a48', 0.6); g.side = g2.side = THREE.DoubleSide; k.lathe(cream(), [[0, 0], [0.15, 0], [0.2, 0.36], [0.18, 0.36], [0.16, 0.31], [0, 0.31]], 0, 0, 0, 28); for (let i = 0; i < 15; i++) { const a = i * 2.4, h = 0.5 + (i % 5) * 0.17, w = 0.28 + (i % 3) * 0.08, q = new THREE.PlaneGeometry(0.17, 0.42, 4, 6), p = q.attributes.position; for (let j = 0; j < p.count; j++) { const v = (p.getY(j) + 0.21) / 0.42; p.setXYZ(j, p.getX(j) * sin(PI * (0.12 + 0.86 * v)), p.getY(j) + 0.21, Math.abs(p.getX(j)) * 0.5 - v * v * 0.1); } q.computeVertexNormals(); k.cyl(g, 0.008, 0.012, h, cos(a) * w * 0.35, 0.3 + h / 2, sin(a) * w * 0.35, 6, sin(a) * 0.25, -cos(a) * 0.25); k.add(q, i % 2 ? g : g2, cos(a) * w * 0.62, 0.3 + h * 0.96, sin(a) * w * 0.62, -a + PI / 2, 0.75); } return k.done(); },
  fridge: () => { const k = new Kit(), s = flat('#b9c4c9', 0.35, 0.4); soft(k, s, 0.78, 1.85, 0.7, 0, 0.95, 0, 0.05); k.box(flat('#59646a', 0.5), 0.775, 0.012, 0.01, 0, 1.28, 0.352); for (const [y, h] of [[1.52, 0.32], [0.95, 0.46]]) k.box(steel(), 0.03, h, 0.03, -0.3, y, 0.38); return k.done(); },
  laddus: () => { const k = new Kit(); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.12 + i * 0.075; laddu(k, 0.05, cos(a) * r, 0.048, sin(a) * r * 0.8, i); } for (let i = 0; i < 40; i++) { const a = i * 1.7, r = 0.1 + (i * 37 % 60) / 75; k.ball(flat(LADDU, 0.8), 0.008 + (i % 3) * 0.003, cos(a) * r, 0.006, sin(a) * r * 0.8, 0.7, 6); } return k.done(false); },
  plate: () => { const k = new Kit(); k.lathe(steel(), [[0, 0.004], [0.17, 0.008], [0.21, 0.035], [0.215, 0.035], [0.175, 0], [0, 0]], 0, 0, 0, 40); for (let i = 0; i < 6; i++) laddu(k, 0.048, cos(i * PI / 3) * 0.095, 0.054, sin(i * PI / 3) * 0.095, i); laddu(k, 0.048, 0, 0.054, 0, 7); for (let i = 0; i < 3; i++) laddu(k, 0.048, cos(i * 2.09 + 0.5) * 0.056, 0.128, sin(i * 2.09 + 0.5) * 0.056, i + 9); laddu(k, 0.048, 0, 0.196, 0, 13); return k.done(false); }
};

/** things in the hand; two: held with both hands */
export const HOLD: Record<string, { t: string; two?: boolean; make: (k: Kit) => void }> = {
  laddu: { t: 'ಲಡ್ಡು', make: (k) => laddu(k, 0.055, 0, 0.05, 0) },
  tin: { t: 'ತಿಂಡಿ ಡಬ್ಬಿ', two: true, make: (k) => { k.cyl(steel(), 0.12, 0.12, 0.15, 0, 0.01, 0, 40).cyl(steel(), 0.126, 0.126, 0.03, 0, 0.095, 0, 40).ball(steel(), 0.02, 0, 0.125, 0, 0.8, 14); k.cyl(flat('#c2412f', 0.6), 0.1215, 0.1215, 0.035, 0, 0, 0, 40); } },
  empty: { t: 'ಖಾಲಿ ಡಬ್ಬಿ', two: true, make: (k) => { k.lathe(steel(), [[0, -0.065], [0.12, -0.065], [0.12, 0.085], [0.114, 0.085], [0.114, -0.055], [0, -0.055]], 0, 0, 0, 40); k.lathe(flat('#c2412f', 0.6), [[0.12, -0.0175], [0.1215, -0.0175], [0.1215, 0.0175], [0.12, 0.0175]], 0, 0, 0, 40); for (let i = 0; i < 5; i++) k.ball(flat(LADDU, 0.8), 0.008, cos(i * 2) * 0.06, -0.05, sin(i * 2) * 0.06, 1, 6); } },
  ball: { t: 'ಚೆಂಡು', two: true, make: (k) => { k.ball(flat('#d8402f', 0.45), 0.12, 0, 0, 0, 1, 32); for (const r of [0, PI / 2]) k.add(new THREE.TorusGeometry(0.1185, 0.006, 8, 48), cream(), 0, 0, 0, r); } },
  teddy: { t: 'ಗೊಂಬೆ ಕರಡಿ', two: true, make: (k) => { const b = cloth('#a8713f'), l = cloth('#e3bd8c'), e = flat('#17110d', 0.2); k.ball(b, 0.085, 0, -0.03, 0, 1.1, 22).ball(b, 0.075, 0, 0.1, 0.01, 0.95, 22).ball(l, 0.055, 0, -0.03, 0.045, 1.1).ball(l, 0.032, 0, 0.085, 0.07, 0.8).ball(e, 0.011, 0, 0.098, 0.098); for (const s of [-1, 1]) { k.ball(b, 0.028, s * 0.055, 0.162, 0).ball(e, 0.009, s * 0.028, 0.118, 0.077).ball(b, 0.036, s * 0.085, 0.01, 0.03).ball(b, 0.042, s * 0.055, -0.115, 0.05).ball(l, 0.024, s * 0.055, -0.115, 0.078); } } },
  bag: { t: 'ಕೈಚೀಲ', two: true, make: (k) => { soft(k, cloth('#b5563c'), 0.3, 0.2, 0.11, 0, -0.02, 0, 0.035); soft(k, cloth('#9a4530'), 0.31, 0.09, 0.12, 0, 0.045, 0, 0.035); k.box(flat('#d9a53a', 0.28, 1), 0.035, 0.03, 0.01, 0, 0.01, 0.063); k.add(new THREE.TorusGeometry(0.075, 0.009, 10, 30, PI), cloth('#7a3422'), 0, 0.085, 0); } },
  phone: { t: 'ಫೋನ್', make: (k) => { soft(k, flat('#17191d', 0.3, 0.3), 0.075, 0.155, 0.01, 0, 0.08, 0, 0.005, 0, -0.25); } },
  cup: { t: 'ಕಾಫಿ ಲೋಟ', make: (k) => { k.lathe(steel(), [[0, 0], [0.03, 0], [0.038, 0.09], [0.043, 0.095], [0.035, 0.09], [0.028, 0.07]], 0, 0, 0, 26); k.cyl(flat('#6b3d20', 0.35), 0.033, 0.033, 0.003, 0, 0.08, 0, 22); } },
  spoon: { t: 'ಸೌಟು', make: (k) => { k.cyl(steel(), 0.006, 0.008, 0.32, 0, 0.12, 0, 10).ball(steel(), 0.04, 0, 0.29, 0.015, 0.55, 18); } }
};
export const HOLDS: Record<string, string> = { none: 'ಏನೂ ಇಲ್ಲ', ...Object.fromEntries(Object.entries(HOLD).map(([k, v]) => [k, v.t])) };
export function held(kind: string) { const k = new Kit(); HOLD[kind].make(k); return k.done(false); }

/** the room: back and side walls, open towards the camera */
export function newRoom(place: string, z0: number, night: boolean): THREE.Group {
  const k = new Kit(), up = new Kit(), g = new THREE.Group(), w = 8.4, d = 6.6, h = 3, D = d + 3, hall = place === 'hall', P = flat(hall ? '#ecd9c0' : '#eee3cf', 0.92), put = (n: string, x: number, z: number, ry = 0, s = 1, y = 0) => { const o = thing(n); o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); g.add(o); }, zb = z0 + 0.13;
  k.box(flat(hall ? '#dcc3a0' : '#e3d9c8', 0.3), w + 6, 0.2, d + 14, 0, -0.1, z0 + (d + 14) / 2); const joint = flat(hall ? '#b99b74' : '#bfb39f', 0.6); for (let i = -8; i <= 8; i++) k.box(joint, 0.008, 0.004, d + 14, i * 0.8, 0.001, z0 + (d + 14) / 2); for (let i = 0; i < 25; i++) k.box(joint, w + 6, 0.004, 0.008, 0, 0.001, z0 + 0.3 + i * 0.8); // tiles
  const [wx, ww, y1, y2] = hall ? [0.9, 2.6, 0.35, 2.4] : [-0.2, 1.5, 1.25, 2.2], l = wx - ww / 2, r = wx + ww / 2; // back wall round the window
  k.box(P, l + w / 2, h, 0.25, (l - w / 2) / 2, h / 2, z0).box(P, w / 2 - r, h, 0.25, (r + w / 2) / 2, h / 2, z0).box(P, ww, y1, 0.25, wx, y1 / 2, z0).box(P, ww, h - y2, 0.25, wx, (h + y2) / 2, z0);
  for (const x of [l, wx, r]) k.box(cream(), 0.06, y2 - y1, 0.14, x, (y1 + y2) / 2, z0); for (const y of [y1, y2]) k.box(cream(), ww + 0.06, 0.06, 0.16, wx, y, z0);
  for (const s of [-1, 1]) k.box(P, 0.25, h, D, s * w / 2, h / 2, z0 + D / 2).box(cream(), 0.27, 0.1, D, s * w / 2, 0.05, z0 + D / 2); k.box(cream(), w, 0.1, 0.27, 0, 0.05, z0);
  up.box(cream(), w, 0.15, D, 0, h + 0.07, z0 + D / 2).box(cream(), w, 0.12, 0.5, 0, h - 0.1, z0 + 0.35); up.box(light(), w - 0.4, 0.03, 0.04, 0, h - 0.05, z0 + 0.63); for (let i = 0; i < 4; i++) up.cyl(light(), 0.07, 0.07, 0.02, -2.7 + i * 1.8, h - 0.01, z0 + 1.9, 20);
  if (hall) {
    const c = cloth('#e9d6bd'); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) k.cyl(c, 0.05, 0.06, 2.5, wx + s * (ww / 2 + 0.02 + i * 0.065), 1.3, zb + 0.1 + (i % 2) * 0.035, 10); k.cyl(oak(), 0.02, 0.02, ww + 1.5, wx, 2.56, zb + 0.13, 10, 0, PI / 2);
    put('sofa', 0.9, z0 + 0.95); put('teapoy', 2.75, z0 + 1.2); put('plate', 2.75, z0 + 1.2, 0, 1, 0.425); put('plant', 3.6, z0 + 0.65, 0.4, 1.25); put('plant', -3.75, z0 + 3.1, 1.4, 1.05);
    // the television on a wooden panel, left
    for (let i = 0; i < 16; i++) k.box(oak(), 0.09, 2.5, 0.05, -3.85 + i * 0.15, 1.35, zb + 0.03); soft(k, flat('#0c0e12', 0.18, 0.4), 1.5, 0.86, 0.05, -2.7, 1.45, zb + 0.1, 0.02); soft(k, cream(), 2.3, 0.34, 0.42, -2.7, 0.35, zb + 0.24, 0.03); k.box(oak(), 2.34, 0.03, 0.44, -2.7, 0.535, zb + 0.24); for (let i = 0; i < 5; i++) k.box(flat(['#b5463a', '#31606e', '#d9a441', '#5d7a4a', '#7a4b68'][i], 0.8), 0.04, 0.2 + (i % 3) * 0.03, 0.15, -3.62 + i * 0.05, 0.65 + (i % 3) * 0.015, zb + 0.24);
    k.cyl(cloth('#cfae8f'), 1.5, 1.5, 0.014, 0, 0.007, 0.05, 56).cyl(cloth('#efe2cd'), 1.42, 1.42, 0.018, 0, 0.009, 0.05, 56).cyl(cloth('#c98f6b'), 1.05, 1.05, 0.021, 0, 0.0105, 0.05, 56).cyl(cloth('#efe2cd'), 0.99, 0.99, 0.024, 0, 0.012, 0.05, 56);
    for (const [x, y, a, b, q] of [[-4.05, 1.7, 0.7, 0.9, '#d98a5a'], [-4.05, 1.7, 0.7, 0.9, '#6f9a94']] as [number, number, number, number, string][]) { const z = q === '#d98a5a' ? -1.6 : -0.6; k.box(oak(), 0.04, b, a, x, y, z).box(cream(), 0.045, b - 0.08, a - 0.08, x, y, z); k.add(new THREE.CircleGeometry(0.2, 30), flat(q, 0.9), x + 0.026, y + 0.08, z, PI / 2); k.box(flat(q, 0.9), 0.05, 0.1, a - 0.2, x, y - 0.28, z); }
    k.cyl(oak(), 0.15, 0.15, 0.03, -1.05, 0.015, z0 + 0.6, 24).cyl(oak(), 0.015, 0.015, 1.5, -1.05, 0.77, z0 + 0.6, 10).cyl(flat('#ffe9c4', 0.9, 0, night ? 1.2 : 0.35), 0.13, 0.2, 0.28, -1.05, 1.6, z0 + 0.6, 28);
  } else {
    const col = flat('#5f8f86', 0.55), top = flat('#efe8dc', 0.22), tile = flat('#e9dcc6', 0.35); k.box(tile, w - 0.3, 0.62, 0.02, 0, 1.2, zb + 0.01); for (let i = 0; i < 27; i++) k.box(cream(), 0.008, 0.62, 0.024, -4 + i * 0.3, 1.2, zb + 0.011); for (const y of [1.05, 1.2, 1.35]) k.box(cream(), w - 0.3, 0.008, 0.024, 0, y, zb + 0.011);
    k.box(col, 6.6, 0.8, 0.58, -0.65, 0.46, zb + 0.3).box(flat('#2e3a38', 0.8), 6.6, 0.07, 0.5, -0.65, 0.035, zb + 0.27).box(top, 6.66, 0.045, 0.64, -0.65, 0.88, zb + 0.32); for (let i = 0; i < 11; i++) { const x = -3.65 + i * 0.6; soft(k, col, 0.57, 0.74, 0.03, x, 0.47, zb + 0.6, 0.012); k.box(flat('#d9a53a', 0.28, 1), 0.16, 0.015, 0.02, x, 0.76, zb + 0.63); }
    for (const [a, n] of [[-3.65, 4], [1.05, 3]] as [number, number][]) for (let i = 0; i < n; i++) { soft(k, cream(), 0.58, 0.72, 0.34, a + i * 0.6, 2.2, zb + 0.18, 0.015); k.box(flat('#d9a53a', 0.28, 1), 0.015, 0.14, 0.02, a + i * 0.6 + (i % 2 ? -0.22 : 0.22), 1.95, zb + 0.36); } k.box(light(), 2.3, 0.015, 0.03, -2.75, 1.83, zb + 0.2).box(light(), 1.7, 0.015, 0.03, 1.65, 1.83, zb + 0.2);
    // stove with a pot, sink, jars, fruit
    soft(k, flat('#16181b', 0.2, 0.4), 0.74, 0.03, 0.46, -2.4, 0.915, zb + 0.32, 0.01); for (const s of [-1, 1]) k.add(new THREE.TorusGeometry(0.085, 0.01, 8, 28), flat('#3a3d40', 0.5, 0.6), -2.4 + s * 0.19, 0.94, zb + 0.32, 0, PI / 2); k.lathe(steel(), [[0, 0], [0.13, 0], [0.15, 0.04], [0.15, 0.17], [0.165, 0.18], [0.14, 0.18], [0.1, 0.2], [0, 0.215]], -2.21, 0.95, zb + 0.32, 32).ball(steel(), 0.018, -2.21, 1.175, zb + 0.32);
    k.box(steel(), 0.6, 0.012, 0.4, -0.2, 0.904, zb + 0.32).box(flat('#7d8386', 0.35, 0.7), 0.5, 0.014, 0.3, -0.2, 0.906, zb + 0.33).cyl(steel(), 0.013, 0.013, 0.3, -0.2, 1.05, zb + 0.1, 12).cyl(steel(), 0.012, 0.012, 0.18, -0.2, 1.2, zb + 0.18, 12, PI / 2);
    for (let i = 0; i < 5; i++) k.cyl(flat(['#c2412f', '#d9a02c', '#7a4a2a', '#e4d6b4', '#5d7a3a'][i], 0.5), 0.05, 0.05, 0.14, -1.55 + i * 0.13, 0.975, zb + 0.18, 20).cyl(oak(), 0.052, 0.052, 0.025, -1.55 + i * 0.13, 1.06, zb + 0.18, 20); k.lathe(oak(), [[0, 0], [0.09, 0], [0.18, 0.08], [0.17, 0.08], [0.08, 0.015], [0, 0.015]], 1.0, 0.905, zb + 0.32, 30); for (let i = 0; i < 6; i++) k.ball(flat(['#d8402f', '#e8912a', '#e6c433'][i % 3], 0.5), 0.05, 1.0 + cos(i * 1.05) * 0.08, 0.975, zb + 0.32 + sin(i * 1.05) * 0.08, 0.95, 16);
    put('plate', 1.75, zb + 0.32, 0, 0.9, 0.905); put('fridge', 3.3, z0 + 0.52, 0, 1.06); put('plant', -3.7, z0 + 2.4, 0.4, 1);
    soft(k, cloth('#d9a87c'), 2.2, 0.014, 1.2, 0, 0.007, 0.1, 0.006); soft(k, cloth('#f1e4cf'), 2.04, 0.018, 1.04, 0, 0.009, 0.1, 0.006);
  }
  const roof = up.done(false); roof.traverse((o) => { o.castShadow = false; }); g.add(roof, k.done()); return g;
}
