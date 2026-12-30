// Animals of the 3D film: shape and bones from lib/animals (tools/animals), fur and movement made here.
import * as THREE from 'three';

export const ANIMALS: Record<string, string> = { cow: 'ಹಸು', bull: 'ಎತ್ತು', goat: 'ಮೇಕೆ', dog: 'ನಾಯಿ', cat: 'ಬೆಕ್ಕು', hen: 'ಕೋಳಿ', crow: 'ಕಾಗೆ', parrot: 'ಗಿಳಿ', lion: 'ಸಿಂಹ', tiger: 'ಹುಲಿ', bear: 'ಕರಡಿ', elephant: 'ಆನೆ', fox: 'ನರಿ', monkey: 'ಕೋತಿ', rabbit: 'ಮೊಲ', mouse: 'ಇಲಿ', turtle: 'ಆಮೆ' };
export const BIRDS = ['crow', 'parrot', 'hen'];
export const MOVES_A: Record<string, string> = { stand: 'ನಿಂತಿರು', walk: 'ನಡಿಗೆ', run: 'ಓಟ', eat: 'ತಿನ್ನು', sit: 'ಕುಳಿತಿರು', sleep: 'ಮಲಗು', jump: 'ಜಿಗಿತ', fly: 'ಹಾರಾಟ' };
interface Meta { bones: [string, number, number, number, number][]; eyes: number[][]; h: number; fur: number; arrays: Record<string, [string, number, number]> }
interface Pack { meta: Meta; geo: THREE.BufferGeometry }
const KIND: Record<string, any> = { f4: Float32Array, i1: Int8Array, u1: Uint8Array, u2: Uint16Array }, packs = new Map<string, Promise<Pack>>();
function load(kind: string): Promise<Pack> {
  if (!packs.has(kind)) {
    const p = (async () => {
      const r = await fetch(new URL(`lib/animals/${kind}.bin`, document.baseURI)); if (!r.ok || !r.body) throw new Error('ಪ್ರಾಣಿಯ file ಸಿಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
      const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = new DataView(b).getUint32(0, true), meta: Meta = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), get = (k: string) => { const [t, o, c] = meta.arrays[k]; return new KIND[t](b, 4 + n + o, c); };
      const g = new THREE.BufferGeometry(), c = get('c') as Uint8Array, lin = new Float32Array(c.length), t = new THREE.Color(); for (let i = 0; i < c.length; i += 3) { t.setRGB(c[i] / 255, c[i + 1] / 255, c[i + 2] / 255, THREE.SRGBColorSpace); lin.set([t.r, t.g, t.b], i); }
      const nr = get('n') as Int8Array, n3 = new Float32Array(nr.length); for (let i = 0; i < nr.length; i++) n3[i] = nr[i] / 127;
      g.setAttribute('position', new THREE.BufferAttribute(get('v'), 3)); g.setAttribute('normal', new THREE.BufferAttribute(n3, 3)); g.setAttribute('color', new THREE.BufferAttribute(lin, 3)); g.setAttribute('fur', new THREE.BufferAttribute(get('f'), 1, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(get('si'), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(get('sw'), 4, true)); g.setIndex(new THREE.BufferAttribute(get('tri'), 1)); g.computeBoundingSphere(); return { meta, geo: g };
    })(); packs.set(kind, p); p.catch(() => packs.delete(kind));
  }
  return packs.get(kind)!;
}
const SHELLS = 9;
/** one layer of the coat: thin strands standing on the skin, found from the resting place of each point */
function coat(layer: number, len: number, cell: number) {
  const k = layer / SHELLS, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 }); if (layer) Object.assign(m, { alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }); /* soft edges, but the picture itself stays solid */
  m.onBeforeCompile = (s) => {
    s.uniforms.uL = { value: len * k }; s.uniforms.uK = { value: k }; s.uniforms.uC = { value: 1 / cell };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fur; uniform float uL, uK; varying vec3 vP; varying float vF;').replace('#include <begin_vertex>', 'vP = position; vF = fur * 8.0; vec3 lay = normalize(normal + vec3(0., -.55, -.75) * uK * .9); vec3 transformed = position + lay * uL * vF;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uK, uC; varying vec3 vP; varying float vF; float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 q = vP * uC, id = floor(q); float r = h3(id), wide = smoothstep(.35, 1.1, length(fwidth(q))); float d = length(fract(q) - .5 - (vec3(h3(id + 7.), h3(id + 13.), h3(id + 29.)) - .5) * .5);
      ${layer ? 'float a = mix(1. - smoothstep(.62 * (1. - uK * .8), .62 * (1. - uK * .8) + .16, d) * 1., .55 * (1. - uK), wide); a *= step(uK, r * .75 + .3) * step(.02, vF); if (a < .3) discard; diffuseColor.a = a;' : ''}
      diffuseColor.rgb *= mix(1., mix(.72, 1.1, uK) * (.86 + .28 * r), min(1., vF * 1.5));`);
  }; m.customProgramCacheKey = () => `coat${layer ? 1 : 0}`; return m;
}
export class Animal {
  root = new THREE.Group(); bones: Record<string, THREE.Bone> = {}; rest: Record<string, THREE.Vector3> = {}; meta!: Meta; h = 1; private mats: THREE.Material[] = []; mouth = 0; wings: THREE.Mesh[] = [];
  constructor(public kind: string) {}
  async build() {
    const { meta, geo } = await load(this.kind); this.meta = meta; this.h = meta.h; const bs = meta.bones.map(([n, , x, y, z]) => { const b = new THREE.Bone(); b.name = n; this.bones[n] = b; this.rest[n] = new THREE.Vector3(x, y, z); return b; });
    meta.bones.forEach(([n, p], i) => { bs[i].position.copy(this.rest[n]); if (p >= 0) { bs[i].position.sub(this.rest[meta.bones[p][0]]); bs[p].add(bs[i]); } else this.root.add(bs[i]); }); this.root.updateMatrixWorld(true); const sk = new THREE.Skeleton(bs), smooth = !meta.fur, cell = Math.max(0.0016, Math.min(0.0085, meta.h * 0.0075));
    for (let i = 0; i <= (smooth ? 0 : SHELLS); i++) { const m = coat(i, meta.fur, cell), s = new THREE.SkinnedMesh(geo, m); this.mats.push(m); s.frustumCulled = false; s.castShadow = !i; s.receiveShadow = true; s.userData.shell = i; this.root.add(s); s.bind(sk); }
    const ball = new THREE.SphereGeometry(1, 20, 14), dark = new THREE.MeshPhysicalMaterial({ color: '#120b07', roughness: 0.08, clearcoat: 1 }); this.mats.push(dark); for (const [x, y, z, r] of meta.eyes) { const e = new THREE.Mesh(ball, dark); e.scale.setScalar(r); e.position.set(x, y, z).sub(this.rest.head); this.bones.head.add(e); }
    if (BIRDS.includes(this.kind)) { // open feathers, seen only in flight
      const z = meta.h / 0.26, sh = new THREE.Shape(), L = 0.27 * z; sh.moveTo(0, 0.035 * z); sh.quadraticCurveTo(L * 0.5, 0.06 * z, L, 0.012 * z); for (let i = 0; i < 9; i++) { const x = L * (1 - (i + 1) / 9.5), y = -(0.035 + 0.075 * Math.sin((i + 1) / 9.5 * 2.3)) * z; sh.lineTo(x + L * 0.07, y); sh.lineTo(x + L * 0.035, y + 0.022 * z); } sh.lineTo(0, -0.06 * z);
      const col: Record<string, string> = { crow: '#14141a', parrot: '#2f9a34', hen: '#6e3516' }, fm = new THREE.MeshStandardMaterial({ color: col[this.kind], roughness: 0.6, side: THREE.DoubleSide }); this.mats.push(fm);
      for (const k of [1, -1]) { const g2 = new THREE.ShapeGeometry(sh, 6); g2.rotateX(-Math.PI / 2).scale(k, 1, -1); const w = new THREE.Mesh(g2, fm); w.castShadow = true; w.visible = false; w.position.set(k * 0.03 * z, 0.02 * z, 0).add(this.rest.chest).sub(this.rest.chest); this.bones.chest.add(w); this.wings.push(w); }
    } return this;
  }
  /** height of the mouth or face, for the camera */
  get eye() { return this.rest.head; }
  dispose() { this.mats.forEach((m) => m.dispose()); this.root.removeFromParent(); }
}
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), q1 = new THREE.Quaternion(), v1 = new THREE.Vector3(), sm = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** steps per second and metres per second of each kind's walk */
export const pace = (a: { h: number; kind: string }, run: boolean) => (run ? 2.6 : 0.95) * Math.max(0.35, Math.sqrt(a.h / 0.9)) * (a.kind === 'turtle' ? 0.12 : a.kind === 'mouse' ? 0.7 : 1);
export function poseA(a: Animal, move: string, t: number, mouth = 0) {
  const B = a.bones, R = a.rest, bird = BIRDS.includes(a.kind), h = a.h; for (const n in B) B[n].quaternion.identity(); B.root.position.copy(R.root); a.root.position.y = 0;
  const turn = (n: string, ax: THREE.Vector3, r: number) => { B[n]?.quaternion.premultiply(q1.setFromAxisAngle(ax, r)); }, br = Math.sin(t * 2), w = Math.PI * 2 * (move === 'run' ? 2.3 : 1.05) * Math.max(0.6, Math.min(2.4, (0.9 / h) ** 0.4));
  if (move === 'fly' && !bird) move = 'run'; if (move === 'jump' && bird) move = 'fly';
  for (let i = 1; i < 4; i++) { turn('tail' + i, Y, Math.sin(t * (a.kind === 'dog' ? 9 : 1.6) - i * 0.6) * (a.kind === 'dog' ? 0.25 : bird ? 0.04 : 0.12)); turn('tail' + i, Z, 0); turn('trunk' + i, X, Math.sin(t * 1.1 - i * 0.7) * 0.09); turn('trunk' + i, Z, Math.sin(t * 0.8 - i * 0.5) * 0.07); }
  for (const [n, k] of [['ear_l', 1], ['ear_r', -1]] as [string, number][]) { const f = a.kind === 'elephant' ? 0.22 * Math.sin(t * 1.7) : Math.max(0, Math.sin(t * 1.3 + k) - 0.93) * 6 * Math.sin(t * 24); turn(n, a.kind === 'elephant' ? Y : Z, k * f * (a.kind === 'elephant' ? 1 : 0.5)); }
  turn('neck', Y, Math.sin(t * 0.55) * 0.1); turn('head', Y, Math.sin(t * 0.7 + 1) * 0.1); turn('head', X, 0.02 * br); const legs = ['fl', 'br', 'fr', 'bl'];
  let ground = true; a.wings.forEach((x) => { x.visible = move === 'fly'; });
  if (bird) {
    if (move === 'fly') { const f = Math.sin(t * 13); a.wings.forEach((x, i) => { x.rotation.set(0, 0, (i ? -1 : 1) * (0.12 + f * 0.75)); }); turn('root', X, 0.12); B.root.position.y += -0.03 * f * h; for (const s of ['bl1', 'br1']) turn(s, X, 0.9); ground = false; }
    else if (move === 'walk' || move === 'run') { for (const [n, k] of [['bl1', 0], ['br1', Math.PI]] as [string, number][]) { turn(n, X, -Math.sin(t * w * 1.5 + k) * 0.5); } turn('neck', X, Math.sin(t * w * 3) * 0.14); }
    else if (move === 'eat') { const p = sm(Math.sin(t * 3.2) * 1.6 + 0.4); turn('root', X, 0.75 * p); turn('neck', X, 0.7 * p); for (const s of ['bl1', 'br1']) turn(s, X, -0.75 * p); }
    else if (move === 'sleep' || move === 'sit') { B.root.position.y -= 0.07 * h / 0.26; for (const s of ['bl1', 'br1']) turn(s, X, -1.1); for (const s of ['bl3', 'br3']) turn(s, X, 1.1); if (move === 'sleep') { turn('neck', X, 0.5); turn('head', X, 0.4); } ground = false; }
  } else if (a.kind === 'turtle') { if (move === 'walk' || move === 'run') legs.forEach((l, i) => turn(l + '1', Y, Math.sin(t * 3 + (i % 2) * Math.PI) * 0.45)); if (move === 'eat') turn('neck', X, 0.3 + 0.2 * Math.sin(t * 4)); ground = false; }
  else if (move === 'walk') {
    const amp = a.kind === 'elephant' ? 0.27 : 0.38; legs.forEach((l, i) => { const p = t * w + [0.25, 0.5, 0.75, 0][i] * Math.PI * 2, s = Math.sin(p), up = sm(Math.cos(p) * 0.9 + 0.1), f = l[0] === 'f'; turn(l + '1', X, -s * amp - (f ? 0.12 : 0.25) * up); turn(l + '2', X, (f ? 0.75 : 0.65) * up); turn(l + '3', X, (f ? 0.5 : -0.35) * up + 0.12 * s); });
    turn('neck', X, 0.05 * Math.sin(t * w * 2)); turn('hips', Z, 0.03 * Math.sin(t * w)); turn('chest', Z, -0.02 * Math.sin(t * w)); if (a.kind !== 'elephant') turn('neck', X, 0.12);
  } else if (move === 'run' || move === 'jump') {
    const slow = move === 'jump' ? 0.45 : 1; const p0 = t * w * slow, c = Math.sin(p0); turn('root', X, 0.1 * Math.cos(p0)); turn('hips', X, 0.16 * c); turn('chest', X, -0.12 * c); turn('neck', X, 0.12 + 0.1 * c); B.root.position.y += (move === 'jump' ? 0.42 : 0.1) * h * Math.max(0, Math.sin(p0 + 0.6));
    for (const l of legs) { const f = l[0] === 'f', p = p0 + (f ? 0.2 : Math.PI + 0.1) + (l[1] === 'l' ? 0.35 : 0), s = Math.sin(p), up = sm(Math.cos(p) * 0.8 + 0.2); turn(l + '1', X, -s * 0.68); turn(l + '2', X, (f ? 1.15 : 0.9) * up); turn(l + '3', X, (f ? 0.7 : -0.6) * up); } ground = false;
  } else if (move === 'eat') { const c = 0.05 * Math.sin(t * 5), low = Math.min(1.25, 0.9 + (R.head.y - R.neck.y) / h); turn('neck', X, low + c); turn('head', X, 0.35 - c); if (/cow|bull|goat/.test(a.kind)) { turn('chest', X, 0.3); for (const l of ['fl', 'fr']) { turn(l + '1', X, -0.3); } B.root.position.y -= 0.02 * h; } if (a.kind === 'elephant') { B.neck.quaternion.identity(); B.head.quaternion.identity(); const u = sm(Math.sin(t * 0.9) + 0.5); for (const [n, r] of [['trunk1', 0.5], ['trunk2', 0.7], ['trunk3', 0.9]] as [string, number][]) turn(n, X, r * u); } mouth = Math.max(mouth, 0.35 + 0.35 * Math.sin(t * 6)); if (/dog|cat|fox|lion|tiger|bear|rabbit|mouse|monkey/.test(a.kind)) { turn('root', X, 0.12); for (const l of ['fl', 'fr']) { turn(l + '1', X, -0.5); turn(l + '2', X, 0.75); turn(l + '3', X, -0.35); } } }
  else if (move === 'sit' && !/cow|bull|goat|elephant/.test(a.kind)) { turn('root', X, -0.62); for (const l of ['bl', 'br']) { turn(l + '1', X, -0.75); turn(l + '2', X, 1.75); turn(l + '3', X, -1.05); } for (const l of ['fl', 'fr']) { turn(l + '1', X, 0.55); turn(l + '3', X, 0.06); } turn('neck', X, 0.2); turn('head', X, 0.35); turn('tail1', X, 0.75); }
  else if (move === 'sleep' || move === 'sit') { for (const l of legs) { const f = l[0] === 'f'; turn(l + '1', X, f ? -1.0 : -1.1); turn(l + '2', X, f ? 2.35 : 2.2); turn(l + '3', X, f ? 0.2 : -1.35); } if (move === 'sleep') { turn('neck', X, 0.75); turn('head', X, -0.2); } B.root.position.y -= R.root.y - Math.max(0.2, 0) * h - 0.05 * h; ground = false; }
  turn('jaw', X, Math.min(1, mouth) * (a.kind === 'parrot' || bird ? 0.5 : 0.36)); if (mouth > 0.02) turn('head', X, -0.08 * mouth); if (move === 'stand') turn('chest', X, 0.006 * br);
  if (ground) { a.root.updateMatrixWorld(true); const y0 = a.root.getWorldPosition(v1).y; let low = 1e9; for (const l of bird ? ['bl3', 'br3'] : ['fl3', 'fr3', 'bl3', 'br3']) { if (!B[l]) continue; for (const z of [0, 0.05 * h]) low = Math.min(low, v1.set(0, -R[l].y, z).applyMatrix4(B[l].matrixWorld).y - y0); } a.root.position.y = -low; }
}
