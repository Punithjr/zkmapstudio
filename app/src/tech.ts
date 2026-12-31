// Technology that stands in a scene: a robot and a flying drone. Shaped here; the film time moves them.
import * as THREE from 'three';
import { flat, Kit } from './world';
const { sin, cos, PI } = Math;
export const TECH: Record<string, () => THREE.Object3D> = {
  robot: () => {
    const g = new THREE.Group(), body = new Kit(), head = new Kit(), white = () => flat('#e6eaee', 0.32, 0.25), dark = () => flat('#262d37', 0.4, 0.6), blue = () => flat('#35c4ff', 0.4, 0, 3), W = white(), D = dark(), B = blue();
    body.add(new THREE.CapsuleGeometry(0.2, 0.24, 10, 32), W, 0, 0.92).cyl(D, 0.09, 0.12, 0.08, 0, 1.24, 0, 24).cyl(D, 0.14, 0.17, 0.1, 0, 0.62, 0, 28).add(new THREE.TorusGeometry(0.055, 0.013, 12, 32), B, 0, 1.0, 0.196).cyl(B, 0.022, 0.022, 0.012, 0, 1.0, 0.2, 20, PI / 2);
    for (const s of [1, -1]) { body.ball(D, 0.06, s * 0.1, 0.55, 0).cyl(W, 0.06, 0.05, 0.2, s * 0.1, 0.42, 0, 24).ball(D, 0.052, s * 0.1, 0.3, 0).cyl(W, 0.05, 0.07, 0.2, s * 0.1, 0.17, 0, 24).box(D, 0.13, 0.06, 0.22, s * 0.1, 0.03, 0.03); }
    head.add(new THREE.CapsuleGeometry(0.15, 0.1, 10, 32).rotateZ(PI / 2), W).add(new THREE.CapsuleGeometry(0.105, 0.12, 8, 28).rotateZ(PI / 2).scale(1, 1, 0.45), D, 0, 0, 0.115).cyl(D, 0.008, 0.008, 0.1, 0, 0.19, 0, 10).ball(B, 0.02, 0, 0.25, 0); for (const s of [1, -1]) head.ball(B, 0.026, s * 0.065, 0.01, 0.157, 1.35, 16).cyl(D, 0.05, 0.05, 0.03, s * 0.21, 0, 0, 24, 0, PI / 2);
    const h = head.done(); h.position.y = 1.42; g.add(body.done(), h); const arms = [1, -1].map((s) => { const k = new Kit(); k.ball(D, 0.055, 0, 0, 0).cyl(W, 0.042, 0.038, 0.2, 0, -0.13, 0, 22).ball(D, 0.042, 0, -0.25, 0).cyl(W, 0.036, 0.046, 0.19, 0, -0.36, 0, 22).ball(D, 0.046, 0, -0.48, 0); const o = k.done(); o.position.set(s * 0.255, 1.09, 0); g.add(o); return o; });
    h.userData.tick = (t: number) => { h.rotation.y = 0.45 * sin(t * 0.7); h.rotation.x = 0.05 * sin(t * 1.3); const w = Math.max(0, sin(t * 0.5)); arms[0].rotation.set(-0.1 + 0.08 * sin(t), 0, 0.14); arms[1].rotation.set(-0.15 - 0.4 * w, 0, -0.14 - (2.1 + 0.25 * sin(t * 6)) * w); }; h.userData.tick(0); return g;
  },
  drone: () => {
    const g = new THREE.Group(), f = new THREE.Group(), k = new Kit(), D = flat('#252c36', 0.35, 0.6), W = flat('#dfe4ea', 0.35, 0.3), B = flat('#35c4ff', 0.4, 0, 3), R = flat('#ff3b2a', 0.4, 0, 3); k.add(new THREE.SphereGeometry(0.17, 32, 20).scale(1, 0.5, 1.3), W).add(new THREE.SphereGeometry(0.055, 20, 14), D, 0, -0.08, 0.12).cyl(B, 0.026, 0.026, 0.02, 0, -0.085, 0.172, 18, PI / 2);
    const blades: THREE.Object3D[] = []; for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const X = x * 0.33, Z = z * 0.33; k.box(D, 0.42, 0.025, 0.035, X / 2, 0.02, Z / 2, -Math.atan2(z, x)).cyl(D, 0.03, 0.035, 0.07, X, 0.045, Z, 18).ball(z > 0 ? B : R, 0.014, X, -0.005, Z); const b = new Kit(); b.box(D, 0.34, 0.006, 0.026).box(D, 0.026, 0.006, 0.34); const o = b.done(); o.position.set(X, 0.09, Z); blades.push(o); f.add(o); }
    f.add(k.done()); for (const s of [1, -1]) { const l = new Kit(); l.box(D, 0.012, 0.11, 0.012, s * 0.1, -0.12, 0).box(D, 0.012, 0.012, 0.26, s * 0.1, -0.175, 0); f.add(l.done()); }
    g.add(f); f.userData.tick = (t: number) => { f.position.set(0.25 * sin(t * 0.6), 1.9 + 0.09 * sin(t * 1.7), 0.18 * cos(t * 0.6)); f.rotation.set(0.05 * cos(t * 0.6), 0.3 * sin(t * 0.35), -0.08 * cos(t * 0.6)); blades.forEach((b, i) => { b.rotation.y = t * (i % 2 ? 31 : -31); }); }; f.userData.tick(0); return g;
  }
};

/** a screen of moving charts and signs; `k` makes every screen another one */
function screen(w: number, h: number, k: number, clear = false) {
  const m = new THREE.ShaderMaterial({ transparent: clear, depthWrite: !clear, side: THREE.DoubleSide, blending: clear ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { T: { value: 0 }, k: { value: k }, r: { value: w / h }, clear: { value: clear ? 1 : 0 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float T, k, r, clear; varying vec2 v; float h(float x){ return fract(sin(x * 91.7 + k * 13.1) * 43758.5); } float box(vec2 p, vec2 a, vec2 b){ vec2 s = step(a, p) * step(p, b); return s.x * s.y; }
    void main(){ vec2 p = vec2(v.x * r, v.y); float a = 0.; vec2 g = abs(fract(p * 10.) - .5); a += .12 * smoothstep(.45, .5, max(g.x, g.y)); a += .8 * (1. - box(p, vec2(.012), vec2(r - .012, .988)));
      vec2 c = p - vec2(r * .27, .56); float q = length(c), an = atan(c.y, c.x); a += .9 * smoothstep(.008, 0., abs(q - .28)) + .7 * step(.3, fract(an * 1.27 + T * .2 + k)) * smoothstep(.02, 0., abs(q - .22)) + .5 * step(q, .28) * pow(fract((an + T + k) / 6.2832), 9.);
      for (int i = 0; i < 7; i++){ float f = float(i), y = .9 - f * .06; a += .55 * box(p, vec2(r * .55, y), vec2(r * (.6 + .33 * h(f + floor(T * .7 + f * .4))), y + .022)); } for (int i = 0; i < 8; i++){ float f = float(i), x = r * (.55 + f * .05); a += .6 * box(p, vec2(x, .1), vec2(x + r * .034, .12 + .3 * abs(sin(T * (.5 + h(f)) + f)))); }
      float w = .13 + .06 * sin(p.x * 16. + T * 3. + k) * sin(p.x * 5. - T); a += .8 * smoothstep(.012, 0., abs(p.y - w)) * step(p.x, r * .5); vec3 ink = mix(vec3(.25, 1.1, 1.7), vec3(.3, 1.5, .9), step(.5, h(3.))); a = clamp(a, 0., 1.); gl_FragColor = clear > .5 ? vec4(ink * 1.2, a * .85) : vec4(mix(vec3(.008, .025, .05), ink, a), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.userData.tick = (t: number) => { m.uniforms.T.value = t; }; return o;
}
Object.assign(TECH, {
  screen: () => { const g = new THREE.Group(), k = new Kit(); k.cyl(flat('#262d37', 0.4, 0.6), 0.34, 0.4, 0.09, 0, 0.045, 0, 40).add(new THREE.TorusGeometry(0.3, 0.012, 10, 48).rotateX(PI / 2), flat('#35c4ff', 0.4, 0, 3), 0, 0.095, 0); const s = screen(1.6, 0.95, 2, true); s.position.y = 1.35; g.add(k.done(), s); return g; },
  servers: () => { const k = new Kit(), D = flat('#1b212a', 0.4, 0.5), F = flat('#0d1116', 0.3, 0.3), B = flat('#35c4ff', 0.4, 0, 3), G = flat('#3cf08a', 0.4, 0, 2.4), R = flat('#ff9a2a', 0.4, 0, 2.6); k.box(D, 0.8, 2.05, 0.75, 0, 1.025, 0); for (let i = 0; i < 12; i++) { const y = 0.2 + i * 0.155; k.box(F, 0.7, 0.13, 0.02, 0, y, 0.375); for (let j = 0; j < 7; j++) k.box([G, B, G, R][(i * 5 + j * 3) % 4], 0.018, 0.014, 0.008, -0.28 + j * 0.05, y, 0.388); for (let j = 0; j < 5; j++) k.box(D, 0.2, 0.006, 0.008, 0.2, y - 0.04 + j * 0.02, 0.386); } return k.done(); },
  laptop: () => { const g = new THREE.Group(), k = new Kit(), W = flat('#e9edf0', 0.35), M = flat('#aeb6bf', 0.3, 0.8), D = flat('#1a1f27', 0.45, 0.3); k.box(W, 1.3, 0.045, 0.65, 0, 0.76, 0); for (const x of [-0.58, 0.58]) k.box(M, 0.045, 0.74, 0.5, x, 0.37, 0).box(M, 0.07, 0.03, 0.62, x, 0.015, 0); k.box(M, 0.4, 0.016, 0.27, 0, 0.791, 0.02).box(D, 0.35, 0.004, 0.13, 0, 0.8, 0.0).box(D, 0.11, 0.003, 0.07, 0, 0.8, 0.11).box(M, 0.4, 0.26, 0.012, 0, 0.925, -0.155, 0, -0.24); const s = screen(0.375, 0.235, 5); s.position.set(0, 0.926, -0.147); s.rotation.x = -0.24; g.add(k.done(), s); return g; }
});

/** a bright laboratory: a wall of screens, servers, a robot, a drone and lines of light. The back wall stands at z0 */
export function lab(z0: number): THREE.Group {
  const g = new THREE.Group(), k = new Kit(), up = new Kit(), w = 8.8, d = 10, h = 3.2, wall = flat('#d5dde4', 0.5, 0.05), dark = flat('#39424e', 0.45, 0.4), floor = flat('#9aa5af', 0.22, 0.15), line = flat('#8d99a5', 0.5), blue = flat('#35c4ff', 0.4, 0, 2.6), lamp = flat('#ffffff', 0.5, 0, 1.6), zb = z0 + 0.13, put = (n: string, x: number, z: number, ry = 0, s = 1) => { const o = TECH[n](); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); g.add(o); };
  k.box(floor, w + 6, 0.2, d + 10, 0, -0.1, z0 + (d + 10) / 2); for (let i = -7; i <= 7; i++) k.box(line, 0.008, 0.004, d + 10, i, 0.001, z0 + (d + 10) / 2); for (let i = 1; i < 16; i++) k.box(line, w + 6, 0.004, 0.008, 0, 0.001, z0 + i);
  k.box(wall, w, h, 0.25, 0, h / 2, z0).box(dark, w, 0.35, 0.3, 0, 0.175, z0).box(blue, w, 0.025, 0.02, 0, 0.375, zb + 0.02); for (const s of [-1, 1]) { k.box(wall, 0.25, h, d, s * w / 2, h / 2, z0 + d / 2).box(dark, 0.3, 0.35, d, s * w / 2, 0.175, z0 + d / 2).box(blue, 0.02, 0.025, d, s * (w / 2 - 0.15), 0.375, z0 + d / 2); for (let i = 0; i < 5; i++) k.box(line, 0.02, h - 0.4, 0.012, s * (w / 2 - 0.128), h / 2 + 0.2, z0 + 1.2 + i * 1.8); }
  k.box(dark, 4.5, 1.75, 0.08, 0, 1.75, zb + 0.03).box(blue, 4.56, 0.02, 0.06, 0, 2.64, zb + 0.05).box(blue, 4.56, 0.02, 0.06, 0, 0.86, zb + 0.05); [[-1.47, 1], [0, 4], [1.47, 7]].forEach(([x, q]) => { const s = screen(1.42, 1.62, q); s.position.set(x, 1.75, zb + 0.08); g.add(s); });
  for (const s of [-1, 1]) put('servers', s * 3.75, z0 + 0.6); put('servers', -2.92, z0 + 0.6); put('laptop', 3.35, z0 + 2.4, -PI / 2.4); put('robot', 2.75, z0 + 0.85, -0.35, 1.02); put('drone', -3.2, z0 + 2.7);
  up.box(flat('#e8edf1', 0.9), w, 0.15, d, 0, h + 0.07, z0 + d / 2); for (const x of [-2.4, 0, 2.4]) up.box(lamp, 0.16, 0.03, d - 1.4, x, h - 0.02, z0 + d / 2); const roof = up.done(false); roof.traverse((o) => { o.castShadow = false; }); g.add(roof, k.done()); return g;
}
