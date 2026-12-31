// How the film looks: soft light on people and animals, dark corners where things meet, a background out of focus, glow and colour.
import * as THREE from 'three';
import type { Ink } from './animefx';
import { GRADES, type Grade } from './genres';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/* ---------- a soft lamp beside the camera that only actors get, and light through skin, hair and leaves ---------- */
const lamp = { uFc: { value: new THREE.Color(0, 0, 0) }, uFr: { value: new THREE.Color(0, 0, 0) }, uSun: { value: new THREE.Vector3(-0.4, 0.7, 0.6).normalize() }, uSc: { value: new THREE.Color(1, 0.94, 0.85) } };
/** c lights the faces, rim the outline, sun is the colour of the main light; all in the units of the scene */
export function lampOf(c: THREE.Color, rim: THREE.Color, sun: THREE.Color) { lamp.uFc.value.copy(c); lamp.uFr.value.copy(rim); lamp.uSc.value.copy(sun); }
export function sunOf(dir: THREE.Vector3, cam: THREE.Camera) { lamp.uSun.value.copy(dir).transformDirection(cam.matrixWorldInverse); }
const MORE: Record<string, string> = {
  cloth: '',
  skin: 'float s0 = dot(gN, uSun); reflectedLight.directDiffuse += diffuseColor.rgb * uSc * vec3(.16, .035, .015) * exp(-s0 * s0 * 7.); reflectedLight.indirectDiffuse += uFc * vec3(.07, .02, .01) * (1. - gW);',
  hair: 'vec3 gT = normalize(vec3(viewMatrix[1].xyz) - gN * dot(vec3(viewMatrix[1].xyz), gN) + 1e-4); float gS = fract(sin(floor(vMapUv.x * 190.) * 12.9898) * 43758.5453), gA = dot(gT, normalize(uSun + gV)) + (gS - .5) * .3, gB = dot(gT, normalize(vec3(-.35, .5, .8) + gV)) + (gS - .5) * .3; reflectedLight.directSpecular += (diffuseColor.rgb * .8 + .035) * (uSc * pow(max(0., 1. - gA * gA), 40.) * max(0., dot(gN, uSun) * .7 + .3) * .55 + uFc * pow(max(0., 1. - gB * gB), 30.) * .8) * (.45 + gS);',
  leaf: 'reflectedLight.indirectDiffuse += uFc * .3 * diffuseColor.rgb; reflectedLight.directDiffuse += diffuseColor.rgb * uSc * vec3(1., .95, .45) * .1 * (.35 + pow(max(0., dot(-gV, uSun)), 3.) * 2.2);'
};
export function lit<T extends THREE.Material>(m: T, kind: keyof typeof MORE | string): T {
  const old = m.onBeforeCompile, key = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (s, r) => { old.call(m, s, r); Object.assign(s.uniforms, lamp); s.fragmentShader = 'uniform vec3 uFc, uFr, uSun, uSc;\n' + s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
    { vec3 gN = normalize(normal), gV = normalize(vViewPosition); float gW = dot(gN, vec3(-.36, .42, .83)) * .5 + .5; gW *= gW; ${kind === 'leaf' ? '' : 'reflectedLight.indirectDiffuse += uFc * gW * diffuseColor.rgb; reflectedLight.indirectSpecular += uFr * pow(1. - max(0., dot(gN, gV)), 3.5) * (.45 + .55 * gN.y) * (.25 + .75 * diffuseColor.rgb);'} ${MORE[kind] || ''} }`); };
  const n = old.toString().length; m.customProgramCacheKey = () => `${key()}|lit-${kind}|${n}`; return m;
}

/* ---------- the finished picture ---------- */
const vert = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const depth = 'uniform highp sampler2D tD; uniform vec4 cam; float dist(vec2 u){ return cam.x * cam.y / (cam.y - (cam.y - cam.x) * texture2D(tD, u).x); }'; // cam: near, far, half width and half height of the view at 1 m
const quadOf = (f: string, u: Record<string, THREE.IUniform>, tone = false) => new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: tone }));
export interface Mood { warm: THREE.Color; cool: THREE.Color; glow: number }
export const DAY: Mood = { warm: new THREE.Color(1.02, 1, 0.97), cool: new THREE.Color(0.98, 1, 1.03), glow: 0.2 };
export class Look {
  /** colours that the film asks for */
  grade: Grade = GRADES.none;
  /** drawn like an anime film: what happens now, and where people stand (feet with a radius, top of the head); null: as it is */
  ink: Ink | null = null; folk: { a: THREE.Vector3; b: THREE.Vector3; r: number }[] = [];
  private qPaint: FullScreenQuad; private paint: THREE.WebGLRenderTarget | null = null;
  private main: THREE.WebGLRenderTarget | null = null; private ao!: THREE.WebGLRenderTarget; private ao2!: THREE.WebGLRenderTarget; private b: THREE.WebGLRenderTarget[] = []; private size = new THREE.Vector2(); private works: boolean; private w = 0; private h = 0;
  private cam = new THREE.Vector4(); private uD: THREE.IUniform = { value: null }; private uC: THREE.IUniform = { value: null }; private px = new THREE.Vector2(); private step = new THREE.Vector2();
  private qAo: FullScreenQuad; private qSoft: FullScreenQuad; private qBright: FullScreenQuad; private qBlur: FullScreenQuad; private qEnd: FullScreenQuad;
  constructor(private r: THREE.WebGLRenderer) {
    this.works = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float'); const c = { tD: this.uD, cam: { value: this.cam } };
    this.qAo = quadOf(`${depth} uniform vec2 px; varying vec2 v; vec3 at(vec2 u){ float d = dist(u); return vec3((u * 2. - 1.) * cam.zw * d, -d); }
      void main(){ vec3 p = at(v); float d = -p.z; if (d > 90.) { gl_FragColor = vec4(1.); return; } vec3 l = p - at(v - vec2(px.x, 0.)), r = at(v + vec2(px.x, 0.)) - p, b = p - at(v - vec2(0., px.y)), t = at(v + vec2(0., px.y)) - p; vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
        float R = clamp(d * .16, .12, .75), sr = min(.13, R / (d * cam.w * 2.)), a0 = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))), s = 0.; vec2 asp = vec2(cam.w / cam.z, 1.);
        for (int i = 0; i < 14; i++) { float k = (float(i) + .5) / 14., a = a0 + float(i) * 2.39996; vec3 q = at(v + vec2(cos(a), sin(a)) * asp * sr * k) - p; float dd = dot(q, q), f = max(0., 1. - dd / (R * R * 1.6)); s += f * max(0., dot(q, n) - .012 * d * .4 - .004) / (sqrt(dd) + .004); }
        gl_FragColor = vec4(vec3(mix(pow(clamp(1. - s / 14. * 1.9, 0., 1.), 1.25), 1., smoothstep(30., 90., d))), 1.); }`, { ...c, px: { value: this.px } });
    this.qSoft = quadOf(`${depth} uniform sampler2D tA; uniform vec2 px; varying vec2 v; void main(){ float d = dist(v), s = 0., w = 0.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = v + (vec2(float(x), float(y)) + .5) * px; float q = exp(-abs(dist(u) - d) / (d * .02 + .01)) + 1e-4; s += texture2D(tA, u).r * q; w += q; } gl_FragColor = vec4(vec3(s / w), 1.); }`, { ...c, tA: { value: null }, px: { value: this.px } });
    this.qBright = quadOf('uniform sampler2D tC; uniform float ex, from; uniform vec2 px; varying vec2 v; vec3 g(vec2 u){ vec3 c = min(texture2D(tC, u).rgb, vec3(40.)) * ex; float l = max(c.r, max(c.g, c.b)); return c * max(0., l - from) / (l + 1e-4) / (1. + l * .12); } void main(){ gl_FragColor = vec4((g(v + px) + g(v - px) + g(v + vec2(px.x, -px.y)) + g(v + vec2(-px.x, px.y))) * .25, 1.); }', { tC: { value: null }, ex: { value: 1 }, from: { value: 1 }, px: { value: this.px } });
    this.qBlur = quadOf('uniform sampler2D tC; uniform vec2 st; varying vec2 v; void main(){ vec3 c = texture2D(tC, v).rgb * .2; for (int i = 1; i < 6; i++) { float w = i == 1 ? .165 : i == 2 ? .115 : i == 3 ? .068 : i == 4 ? .035 : .017; c += (texture2D(tC, v + st * float(i)).rgb + texture2D(tC, v - st * float(i)).rgb) * w; } gl_FragColor = vec4(c, 1.); }', { tC: { value: null }, st: { value: this.step } });
    /* backgrounds as with a broad brush: each point takes the calmest of four corners round it; people keep every line of their faces */
    this.qPaint = quadOf(`${depth} uniform sampler2D tC; uniform vec2 px; uniform vec4 fa[10]; uniform vec3 fb[10]; uniform int fn; varying vec2 v;
      void main(){ vec3 m = min(texture2D(tC, v).rgb, vec3(60.)); float d = dist(v); vec3 p = vec3((v * 2. - 1.) * cam.zw * d, -d); float man = 0., body = 0.;
        for (int i = 0; i < 10; i++) { if (i >= fn) break; vec3 ab = fb[i] - fa[i].xyz, q = p - fa[i].xyz; float t = dot(q, ab) / dot(ab, ab), h = clamp(t, 0., 1.), k = length(q - ab * h); man = max(man, 1. - smoothstep(fa[i].w * .85, fa[i].w, k)); if (t > -.115 && k < fa[i].w) body = 1.; }
        if (man > .99) { gl_FragColor = vec4(m, body); return; }
        vec3 best = m; float low = 1e9; for (int k = 0; k < 4; k++) { vec2 s = vec2(k == 0 || k == 3 ? -1. : 1., k < 2 ? -1. : 1.); vec3 a = vec3(0.), b = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec3 c = min(texture2D(tC, v + s * vec2(float(x), float(y)) * px).rgb, vec3(12.)); c = c / (1. + c); a += c; b += c * c; } a /= 16.; b = b / 16. - a * a; float e = b.r + b.g + b.b; if (e < low) { low = e; best = a / max(vec3(.02), 1. - a); } }
        gl_FragColor = vec4(mix(best, m, man), body); }`, { ...c, tC: { value: null }, px: { value: new THREE.Vector2() }, fa: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, fb: { value: Array.from({ length: 10 }, () => new THREE.Vector3()) }, fn: { value: 0 } });
    this.qEnd = quadOf(`${depth} uniform sampler2D tC, tA, b0, b1; uniform vec2 px; uniform float full, glow, sat, con, edge, art, hit, rays, race, seed, asp; uniform vec3 gw, gc; uniform vec3 warm, cool; varying vec2 v;
      vec3 pic(vec2 u){ vec3 c = min(texture2D(tC, u).rgb, vec3(60.)); if (full > .5) { float a = texture2D(tA, u).r; c *= mix(vec3(1.), mix(vec3(a), vec3(a) * vec3(1.06, 1., .95), .6), .9); } return c; }
      /* fine lines a little stronger, never beyond what stands around them, so no bright edges appear */
      vec3 low(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b))); }
      vec3 crisp(vec3 c){ vec3 m = low(c), a = low(pic(v + vec2(px.x, 0.))), b = low(pic(v - vec2(px.x, 0.))), d = low(pic(v + vec2(0., px.y))), e = low(pic(v - vec2(0., px.y))), lo = min(m, min(min(a, b), min(d, e))), hi = max(m, max(max(a, b), max(d, e))), k = (hi - lo) * .08; m = clamp(m + (m - (a + b + d + e) * .25) * .7, max(vec3(0.), lo - k), min(vec3(.985), hi + k)); return m / (1. - max(m.r, max(m.g, m.b))); }
      float rnd(float n){ return fract(sin(n * 12.9898 + seed * 4.137) * 43758.5453); }
      /* the depth of a flat face changes evenly over the picture, so only true edges give a line */
      float line(){ float d = dist(v); if (d > 60.) return 0.; vec2 q = px * max(1., 1. / (px.y * 1080.)) ; float a = 1. / dist(v + vec2(q.x, 0.)), b = 1. / dist(v - vec2(q.x, 0.)), t = 1. / dist(v + vec2(0., q.y)), e = 1. / dist(v - vec2(0., q.y)), m = 1. / d; return smoothstep(.02, .07, (max(0., 2. * m - a - b) + max(0., 2. * m - t - e)) * d) * (1. - smoothstep(9., 34., d)); }
      /* wedges that point to the middle, and streaks along the way */
      float wedge(){ vec2 e = (v - .5) * vec2(asp, 1.); float a = atan(e.y, e.x) / 6.28319 * 90., i = floor(a), f = abs(fract(a) - .5), r = length(e) / length(vec2(asp, 1.) * .5), w = rnd(i); return w < .5 ? 0. : smoothstep(0., .05, (r - (.62 + .3 * rnd(i + 200.) - .16 * rays)) * .45 - f * .3); }
      float streak(){ float y = v.y * 70., i = floor(y), f = abs(fract(y) - .5), w = rnd(i), x = fract(v.x * .6 * sign(race) + rnd(i + 50.)); return w < .72 ? 0. : smoothstep(.0, .1, .42 * w - f) * smoothstep(0., .25, x) * smoothstep(.75, .55, x) * smoothstep(.12, .4, abs(v.y - .5)); }
      void main(){ vec3 c = crisp(pic(v));
        c += (texture2D(b0, v).rgb * .55 + texture2D(b1, v).rgb * .8) * glow; vec2 e = v - .5; c *= max(0., 1. - dot(e, e) * (.42 + edge)); gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>
        c = gl_FragColor.rgb; float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), mix(vec3(l), c, 1.1 * sat)); c *= mix(cool * gc, warm * gw, smoothstep(.02, .55, l)); vec3 q = sqrt(max(c, 0.)); q = mix(q, q * q * (3. - 2. * q), .22 * con + .4 * max(0., con - 1.)); if (art > .5) { q = mix(q, vec3(.07, .05, .12), line() * .78); if (race != 0.) q = mix(q, vec3(1.), streak() * .55 * abs(race)); if (rays > 0.) q = mix(q, vec3(1.), wedge() * min(1., rays * 1.4) * .92); if (hit > .5) { float g = dot(q, vec3(.3, .6, .1)), man = texture2D(tC, v).a, li = line(); vec3 ink = vec3(.05, .03, .12), pap = vec3(1., .96, .86); q = man > .5 ? mix(ink, pap, max(smoothstep(.72, .8, g), li)) : mix(pap, ink, max(li, wedge())); } } gl_FragColor = vec4(q * q, 1.);\n#include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5) / 255.; }`, { ...c, tC: this.uC, tA: { value: null }, b0: { value: null }, b1: { value: null }, px: { value: this.px }, full: { value: 1 }, glow: { value: 0.4 }, warm: { value: DAY.warm }, cool: { value: DAY.cool }, sat: { value: 1 }, con: { value: 1 }, edge: { value: 0 }, gw: { value: new THREE.Vector3(1, 1, 1) }, gc: { value: new THREE.Vector3(1, 1, 1) }, art: { value: 0 }, hit: { value: 0 }, rays: { value: 0 }, race: { value: 0 }, seed: { value: 0 }, asp: { value: 1 } }, true);
  }
  private fit(w: number, h: number) {
    if (this.main && this.w === w && this.h === h) return; this.drop(); this.w = w; this.h = h; const o = { type: THREE.HalfFloatType, depthBuffer: false }, T = (k: number, t: THREE.TextureDataType = THREE.HalfFloatType) => new THREE.WebGLRenderTarget(Math.max(1, Math.ceil(w / k)), Math.max(1, Math.ceil(h / k)), { ...o, type: t });
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) }); this.ao = T(2, THREE.UnsignedByteType); this.ao2 = T(2, THREE.UnsignedByteType); this.b = [T(4), T(4), T(12), T(12)]; this.uC.value = this.main.texture; this.uD.value = this.main.depthTexture;
  }
  /** full: with soft shade in the corners of things; else only glow and colour, for phones */
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, mood: Mood, full: boolean) {
    const r = this.r; if (!this.works) { r.render(scene, cam); return; } r.getDrawingBufferSize(this.size); const w = this.size.x, h = this.size.y; this.fit(w, h); const t = Math.tan(cam.fov * Math.PI / 360); this.cam.set(cam.near, cam.far, t * cam.aspect, t);
    r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const u = (q: FullScreenQuad) => (q.material as THREE.ShaderMaterial).uniforms, go = (q: FullScreenQuad, to: THREE.WebGLRenderTarget | null) => { r.setRenderTarget(to); q.render(r); };
    if (full) { this.px.set(2 / w, 2 / h); go(this.qAo, this.ao); u(this.qSoft).tA.value = this.ao.texture; go(this.qSoft, this.ao2); } u(this.qEnd).tA.value = this.ao2.texture;
    const [a, b, c, d] = this.b; this.px.set(1.5 / w, 1.5 / h); u(this.qBright).tC.value = this.main!.texture; u(this.qBright).ex.value = 1; u(this.qBright).from.value = 1.45 / r.toneMappingExposure; go(this.qBright, a); const blurs = (x: THREE.WebGLRenderTarget, y: THREE.WebGLRenderTarget, from: THREE.WebGLRenderTarget) => { u(this.qBlur).tC.value = from.texture; this.step.set(1 / x.width, 0); go(this.qBlur, y); u(this.qBlur).tC.value = y.texture; this.step.set(0, 1 / x.height); go(this.qBlur, x); }; blurs(a, b, a); blurs(c, d, a); blurs(c, d, c);
    const k = this.ink; if (k) { if (!this.paint || this.paint.width !== w || this.paint.height !== h) { this.paint?.dispose(); this.paint = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false }); } const q = u(this.qPaint), n = Math.min(10, this.folk.length), s = Math.max(1, h / 900); q.tC.value = this.main!.texture; q.px.value.set(s / w, s / h); q.fn.value = n; for (let i = 0; i < n; i++) { const o = this.folk[i], a = o.a.clone().applyMatrix4(cam.matrixWorldInverse), z = o.b.clone().applyMatrix4(cam.matrixWorldInverse); q.fa.value[i].set(a.x, a.y, a.z, o.r); q.fb.value[i].copy(z); } go(this.qPaint, this.paint); this.uC.value = this.paint.texture; } else this.uC.value = this.main!.texture;
    const e = u(this.qEnd); e.art.value = k ? 1 : 0; e.hit.value = k?.hit || 0; e.rays.value = k?.rays || 0; e.race.value = k?.race || 0; e.seed.value = k?.seed || 0; e.asp.value = w / h; e.b0.value = a.texture; e.b1.value = c.texture; e.full.value = full ? 1 : 0; e.glow.value = mood.glow; e.warm.value = mood.warm; e.cool.value = mood.cool; const G = this.grade; e.sat.value = G.sat; e.con.value = G.con; e.edge.value = G.edge; e.gw.value.fromArray(G.warm); e.gc.value.fromArray(G.cool); this.px.set(1 / w, 1 / h); go(this.qEnd, null);
  }
  private drop() { this.paint?.dispose(); this.paint = null; if (!this.main) return; this.main.depthTexture?.dispose(); this.main.dispose(); this.ao.dispose(); this.ao2.dispose(); this.b.forEach((t) => t.dispose()); this.main = null; }
  dispose() { this.drop(); for (const q of [this.qAo, this.qSoft, this.qBright, this.qBlur, this.qPaint, this.qEnd]) { (q.material as THREE.Material).dispose(); q.dispose(); } }
}
