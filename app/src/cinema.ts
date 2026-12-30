// Shows a planned film: moves the people, points the camera, writes titles and subtitles. Every picture depends on the time alone.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Human, pose } from './human';
import { Beast, girth } from './beast';
import { glass, shake } from './four';
import { inside, World } from './world';
import { bodied, mouthAt, SHAPES, type Bit, type Film, type Part, type Plan, type Shot } from './film';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), SIDE = V(1, 0, 0), q = new THREE.Quaternion();
const ease = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x)), near = (a: number, b: number) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const HEAD = '"Baloo Tamma 2","Noto Sans Kannada",sans-serif', BODY = '"Noto Sans Kannada",sans-serif', TURN = 0.4;
interface Body { h: Human | Beast; key: string; stool: THREE.Group; yaw: number }
interface View { p: THREE.Vector3; t: THREE.Vector3; fov: number }
/** a person of the film whose place the viewer takes */
export interface Watch { id: string; how: 'follow' | 'eyes' }

export class Cinema {
  r: THREE.WebGLRenderer; cam = new THREE.PerspectiveCamera(35, 16 / 9, 0.08, 400); top = document.createElement('canvas'); world: World; orbit: OrbitControls; plan: Plan | null = null; time = 0; free = false; watch: Watch | null = null; busy = false;
  /** people who asked their device for less motion get a still camera here; the MP4 is not changed */
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private bodies = new Map<string, Body>(); private ro: ResizeObserver; private dirty = true; private raf = 0; private look = V(); private yaw = 0; private pitch = 0; private g: CanvasRenderingContext2D; private drag: [number, number] | null = null;
  onFrame: (() => void) | null = null;
  constructor(public box: HTMLElement) {
    const r = this.r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.95; this.world = new World(r); this.g = this.top.getContext('2d')!; box.append(r.domElement, this.top); this.top.className = 'f3-top';
    this.orbit = new OrbitControls(this.cam, r.domElement); Object.assign(this.orbit, { enabled: false, enableDamping: false, minDistance: 0.5, maxDistance: 14, maxPolarAngle: 1.62 }); this.orbit.addEventListener('change', () => { if (this.free) this.dirty = true; });
    const el = r.domElement; el.addEventListener('pointerdown', (e) => { if (this.watch && !this.free) { this.drag = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); } }); el.addEventListener('pointermove', (e) => { if (!this.drag) return; this.yaw -= (e.clientX - this.drag[0]) * 0.006; this.pitch = clamp(this.pitch - (e.clientY - this.drag[1]) * 0.005, -0.8, 0.8); this.drag = [e.clientX, e.clientY]; this.dirty = true; }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { this.drag = null; });
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(box); this.size(); this.loop();
  }
  size() { if (this.busy) return; const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return; const k = Math.min(devicePixelRatio, 2); this.r.setPixelRatio(k); this.r.setSize(w, h); this.top.width = w * k; this.top.height = h * k; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.dirty = true; }
  poke() { this.dirty = true; }
  private loop = () => { this.raf = requestAnimationFrame(this.loop); if (this.busy || document.hidden || !this.box.offsetParent) return; this.onFrame?.(); if (!this.dirty || !this.plan) return; this.dirty = false; this.draw(this.time); this.words(this.g, this.top.width, this.top.height, this.time); };
  seek(t: number) { this.time = t; this.dirty = true; }
  setWatch(w: Watch | null) { this.watch = w; this.yaw = this.pitch = 0; this.dirty = true; }
  /** hands the camera to the person at the desk, starting from the film's own view */
  setFree(on: boolean) { if (on === this.free) return; if (on && this.plan) this.orbit.target.copy(this.look); this.free = on; this.orbit.enabled = on; if (on) { this.cam.fov = 35; this.cam.updateProjectionMatrix(); this.orbit.update(); } this.dirty = true; }
  ownView() { const f = (v: THREE.Vector3) => v.toArray().map((x) => Math.round(x * 1000) / 1000); return { p: f(this.cam.position), t: f(this.orbit.target) }; }

  /** builds the people who are new or changed and the places of the film */
  async load(f: Film, say: (s: string) => void): Promise<void> {
    const want = f.cast.filter(bodied); for (const [id, b] of this.bodies) if (!want.some((c) => c.id === id)) { b.h.dispose(); b.stool.removeFromParent(); this.bodies.delete(id); }
    for (const c of want) { const key = JSON.stringify(c.spec || c.beast); let old = this.bodies.get(c.id); if (old?.key === key) continue; if (old && old.h instanceof Beast !== !!c.beast) { old.h.dispose(); old.stool.removeFromParent(); this.bodies.delete(c.id); old = undefined; } say(`${c.name} ತಯಾರಾಗುತ್ತಿದ್ದಾರೆ…`); await new Promise((r) => setTimeout(r)); const h = old?.h || (c.beast ? new Beast(c.beast) : new Human(c.spec!)); if (!(h instanceof Beast ? await h.build(c.beast!) : await h.build(c.spec!))) continue; if (old) old.key = key; else { const stool = seat(); h.root.visible = stool.visible = false; h.root.rotation.order = 'YXZ'; this.world.scene.add(h.root, stool); this.bodies.set(c.id, { h, key, stool, yaw: 0 }); } this.dirty = true; }
    for (const s of f.scenes) { say('ದೃಶ್ಯ ತಯಾರಾಗುತ್ತಿದೆ…'); await new Promise((r) => setTimeout(r)); this.world.prepare(s.place, s.time, s.fx); } this.dirty = true;
  }
  at(t: number): { part: Part; shot: Shot } { const p = this.plan!, shot = p.shots.find((s) => t < s.a + s.d) || p.shots[p.shots.length - 1]; return { shot, part: p.parts.find((x) => x.shots.includes(shot))! }; }

  /* ---------- people ---------- */
  private act(b: Body, id: string, part: Part, shot: Shot, t: number, n: number) {
    const l = part.tracks[id]; let i = l.length - 1; while (i > 0 && l[i].a > t) i--; const bit = l[i], prev = i ? l[i - 1] : null, u = prev ? ease((t - bit.a) / TURN) : 1, spot = (x: Bit) => { const w = x.go ? clamp((t - x.a) / x.go, 0, 1) : 1; return [x.from[0] + (x.to[0] - x.from[0]) * w, x.from[1] + (x.to[1] - x.from[1]) * w]; };
    const h = b.h, [x, z] = spot(bit), own = t - part.a + n * 1.37, mouth = shot.line.who === id ? mouthAt(shot, t) : {}; h.root.position.set(x, 0, z); const yaw = prev ? prev.yaw + near(prev.yaw, bit.yaw) * u : bit.yaw; h.root.rotation.set(0, yaw, 0); b.yaw = yaw; h.root.updateMatrixWorld(true);
    if (h instanceof Beast) { const list = Object.values(h.bones); let was: [THREE.Quaternion, THREE.Vector3, THREE.Vector3][] | null = null, y = 0; if (prev && u < 1 && (prev.move !== bit.move || prev.feel !== bit.feel)) { h.pose(prev.move, own, prev.feel, mouth); was = list.map((o) => [o.quaternion.clone(), o.position.clone(), o.scale.clone()]); y = h.root.position.y; } h.pose(bit.move, own, bit.feel, mouth); if (was) { list.forEach((o, k) => { o.quaternion.copy(was![k][0].slerp(o.quaternion, u)); o.position.lerpVectors(was![k][1], o.position, u); o.scale.lerpVectors(was![k][2], o.scale, u); }); h.root.position.y = y + (h.root.position.y - y) * u; h.root.updateMatrixWorld(true); } b.stool.visible = false; return; }
    let save: { q: THREE.Quaternion[]; y: number; m: number[] } | null = null; const list = Object.values(h.bones), face = h.meshes.find((m) => m.name === 'body')!;
    if (prev && u < 1 && (prev.move !== bit.move || prev.feel !== bit.feel)) { pose(h, prev.move, own, prev.feel, 0, mouth); save = { q: list.map((o) => o.quaternion.clone()), y: h.root.position.y, m: [...face.morphTargetInfluences!] }; }
    pose(h, bit.move, own, bit.feel, 0, mouth); if (save) { list.forEach((o, k) => { o.quaternion.copy(save!.q[k].clone().slerp(o.quaternion, u)); }); h.root.position.y = save.y + (h.root.position.y - save.y) * u; const to = [...face.morphTargetInfluences!]; for (const m of h.meshes) if (m.morphTargetInfluences) to.forEach((v, k) => { m.morphTargetInfluences![k] = save!.m[k] + (v - save!.m[k]) * u; }); }
    b.stool.visible = bit.move === 'sit' || (prev?.move === 'sit' && u < 0.6); if (b.stool.visible) { const S = h.tall / 1.7, y = h.rest.thigh_l.y - h.floor - 0.095 * h.tall + h.root.position.y + h.floor; b.stool.scale.set(S, Math.max(0.1, y), S); b.stool.position.set(x - Math.sin(yaw) * 0.03, 0, z - Math.cos(yaw) * 0.03); b.stool.rotation.y = yaw; }
  }
  private eye(id: string) { const b = this.bodies.get(id); if (!b) return null; if (b.h instanceof Beast) return b.h.bones.head.localToWorld(b.h.eye.clone().sub(b.h.rest.head)); const v = b.h.bones.head.getWorldPosition(V()); v.y += (b.h.eye.y - b.h.rest.head.y) * 0.9; return v; }
  /** heads turn to whoever is speaking */
  private gaze(part: Part, shot: Shot, t: number) {
    const ids = Object.keys(part.tracks), eyes: Record<string, THREE.Vector3> = {}; for (const id of ids) { const e = this.eye(id); if (e) eyes[id] = e; } const aim = (id: string, s: Shot): [number, number] => { const to = s.star === id ? s.other : s.star; if (!to || !eyes[to] || !eyes[id]) return [0, 0]; const d = eyes[to].clone().sub(eyes[id]), yaw = near(this.bodies.get(id)!.yaw, Math.atan2(d.x, d.z)); return Math.abs(yaw) > 2.3 ? [0, 0] : [clamp(yaw, -0.95, 0.95) * 0.86, clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)) * 0.6, this.bodies.get(id)!.h instanceof Beast ? -0.55 : -0.3, this.bodies.get(id)!.h instanceof Beast ? 0.5 : 0.24)]; };
    const before = part.shots[part.shots.indexOf(shot) - 1], u = before ? ease((t - shot.a - 0.05) / 0.55) : 1; for (const id of ids) { const b = this.bodies.get(id); if (!b) continue; const l = part.tracks[id], bit = [...l].reverse().find((x) => x.a <= t) || l[0], k = bit.go && t < bit.a + bit.go ? 0.25 : bit.move === 'sad' ? 0.3 : bit.move === 'namaste' ? 0.6 : 1; let [y, x] = aim(id, shot); if (before && u < 1) { const [y0, x0] = aim(id, before); y = y0 + (y - y0) * u; x = x0 + (x - x0) * u; } if (bit.move === 'sad' && shot.line.who === id) x -= 1.6; /* a sad speaker still shows the face */ for (const [n, w] of [['neck_01', 0.4], ['head', 0.6]] as const) { b.h.bones[n].quaternion.premultiply(q.setFromAxisAngle(SIDE, x * w * k)); b.h.bones[n].quaternion.premultiply(q.setFromAxisAngle(UP, y * w * k)); } b.h.root.updateMatrixWorld(true); }
  }

  /* ---------- camera ---------- */
  private view(part: Part, shot: Shot, t: number): View {
    const asp = this.cam.aspect, u = clamp((t - shot.a) / shot.d, 0, 1), ids = Object.keys(part.tracks).filter((id) => this.bodies.has(id)), room = inside(part.scene.place), sway = V(Math.sin(t * 0.53) * 0.012, Math.sin(t * 0.71 + 1) * 0.008, 0);
    if (shot.cam === 'own' && shot.line.own) return { p: V(...shot.line.own.p), t: V(...shot.line.own.t), fov: 35 };
    const who = (id: string) => { const b = this.bodies.get(id)!, p = b.h.root.position, eye = this.eye(id)!, a = b.h instanceof Beast ? b.h : null; /* f: where the face is, U: size of the head against a person's, G: room to each side */ return { p: V(p.x, 0, p.z), f: a ? V(eye.x, 0, eye.z) : V(p.x, 0, p.z), H: b.h.tall + (a ? p.y : 0), up: a ? p.y : 0, eye, yaw: b.yaw, U: a ? a.unit : 1, G: a ? girth(a.spec) : 0, long: a ? a.long : 0 }; }, least = ids.length ? Math.min(1, ...ids.map((id) => this.bodies.get(id)!.h.tall)) : 1, far = (w: number, h: number, fov: number) => Math.max(h, w / asp) / 2 / Math.tan(fov * Math.PI / 360), from = (c: THREE.Vector3, d: number, yaw: number, up: number) => V(c.x + Math.sin(yaw) * Math.cos(up) * d, c.y + Math.sin(up) * d, c.z + Math.cos(yaw) * Math.cos(up) * d);
    const fence = (v: View): View => { if (room) { const w = part.scene.place === 'home' ? 5.5 : 8.4; v.p.x = clamp(v.p.x, -w, w); v.p.z = Math.max(v.p.z, -3); v.p.y = Math.min(v.p.y, part.scene.place === 'home' ? 2.95 : 5.4); } v.p.y = Math.max(v.p.y, Math.max(0.07, 0.25 * least)); v.p.addScaledVector(sway, Math.max(0.2, least)); return v; };
    // everyone on the set
    const all = () => { let x0 = -1.1, x1 = 1.1, z = 0, H = 1.7; if (ids.length) { const l = ids.map(who); x0 = Math.min(...l.map((o) => o.p.x - o.G)); x1 = Math.max(...l.map((o) => o.p.x + o.G)); z = Math.max(...l.map((o) => o.p.z)); H = Math.max(...l.map((o) => o.H)); } const m = clamp(H / 1.4, 0.3, 1); return { c: V((x0 + x1) / 2, H * 0.58, z), w: x1 - x0 + 1.5 * m, h: H * 1.35 }; };
    const wide = (yaw: number, up: number, k: number): View => { const a = all(), fov = 38, d = far(a.w, a.h, fov) * k + 0.3; return fence({ p: from(a.c, d, yaw, up), t: a.c, fov }); };
    if (shot.cam === 'wide') return wide(-0.1, 0.05, 1.42 - 0.08 * ease(u)); if (shot.cam === 'push') return wide(-0.14 + 0.1 * u, 0.09 - 0.05 * u, 1.62 - 0.55 * ease(u)); if (shot.cam === 'orbit') return wide(-0.55 + 1.1 * ease(u), 0.09, 1.3); if (shot.cam === 'crane') return wide(0.08, 0.62 * (1 - ease(u)) + 0.03, 1.75 - 0.45 * ease(u));
    if (!shot.star || !this.bodies.has(shot.star)) return wide(0.1, 0.05, 1.35);
    const s = who(shot.star), o = shot.other && this.bodies.has(shot.other) ? who(shot.other) : null, side = o ? Math.sign(o.p.x - s.p.x) || 1 : 1;
    if (shot.cam === 'follow') { const c = V(s.p.x, s.up + (s.H - s.up) * 0.62, s.p.z), fov = 36; return fence({ p: from(c, far(s.long ? s.long * 1.5 : 1.6, (s.H - s.up) * 1.3, fov) + 0.5 * Math.min(1, s.U), clamp(s.yaw, -1, 1) * 0.35 + 0.15, 0.04), t: c, fov }); }
    if (shot.cam === 'two' && o) { const M = (s.U + o.U) / 2, c = V((s.f.x + o.f.x) / 2, (s.eye.y + o.eye.y) / 2 - 0.2 * M, (s.f.z + o.f.z) / 2), w = Math.hypot(s.f.x - o.f.x, s.f.z - o.f.z) + 0.95 * M, fov = 32; return fence({ p: from(c, far(w, Math.abs(s.eye.y - o.eye.y) + 0.95 * M, fov) + 0.2 * M - 0.1 * u * M, side * 0.12, 0.02), t: c, fov }); }
    const face = shot.cam === 'face', low = shot.cam === 'low', fov = face ? 26 : 30, c = face ? V(s.eye.x, s.eye.y - 0.035 * s.U, s.eye.z) : low ? V(s.f.x, s.eye.y - 0.24 * s.U, s.f.z) : V(s.eye.x, s.eye.y - 0.2 * s.U, s.eye.z), d = (far(face ? 0.42 : 0.8, face ? 0.42 : 0.84, fov) - (face ? 0.07 : 0.12) * u) * s.U * (s.long && face ? 1.2 : 1), up = low ? -0.3 : 0.02;
    // three quarters of the face, from a side where nobody stands in between
    const want = clamp(s.yaw, -1.2, 1.2) * 0.62, blocked = (yaw: number) => { const p = from(c, d, yaw, 0), l = V().subVectors(p, c); return ids.some((id) => { if (id === shot.star) return false; const w = who(id); if (w.H < s.eye.y - (face ? 0.25 : 0.5) * s.U) return false; const k = clamp(((w.p.x - c.x) * l.x + (w.p.z - c.z) * l.z) / (l.x ** 2 + l.z ** 2), 0, 1); return k > 0.05 && Math.hypot(c.x + l.x * k - w.p.x, c.z + l.z * k - w.p.z) < (w.G ? w.G * 0.85 : 0.42); }); }; const yaw = [0, -0.3 * side, 0.3 * side, -0.6 * side, 0.6 * side, -0.9 * side].map((x) => want + x).find((x) => !blocked(x)) ?? want;
    if (o && !face) c.x += side * 0.08 * s.U; return fence({ p: from(c, d, yaw, up), t: c, fov });
  }
  /** through the eyes of one person, or walking behind them */
  private through(w: Watch): View | null {
    const b = this.bodies.get(w.id), e = this.eye(w.id); if (!b || !e || !b.h.root.visible && w.how !== 'eyes') return null; const k = b.h instanceof Beast ? clamp(b.h.unit, 0.3, 2.6) : 1, yaw = (w.how === 'eyes' ? this.headYaw(b) : b.yaw) + this.yaw, dir = V(Math.sin(yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(yaw) * Math.cos(this.pitch));
    if (w.how === 'eyes') { const p = e.clone().addScaledVector(V(Math.sin(yaw), 0, Math.cos(yaw)), b.h instanceof Beast ? 0.12 * k : 0.06); return { p, t: p.clone().add(dir), fov: 58 }; }
    const c = V(b.h.root.position.x, e.y + 0.05 * k, b.h.root.position.z), right = V(Math.cos(yaw), 0, -Math.sin(yaw)), p = c.clone().addScaledVector(dir, -2 * k).addScaledVector(right, -0.5 * k); p.y = Math.max(0.3 * Math.min(1, k), p.y + 0.3 * k); return { p, t: c.addScaledVector(dir, 1.6), fov: 46 };
  }
  private headYaw(b: Body) { const d = V(0, 0, 1).applyQuaternion(b.h.bones.head.getWorldQuaternion(new THREE.Quaternion())); return Math.atan2(d.x, d.z); }

  /** one picture of the film */
  draw(t: number, film = false) {
    if (!this.plan) return; const { part, shot } = this.at(t); this.world.show(part.scene.place, part.scene.time, part.scene.fx); let n = 0;
    const eyes = !film && !this.free && this.watch?.how === 'eyes' ? this.watch.id : ''; for (const [id, b] of this.bodies) { const on = !!part.tracks[id]; b.h.root.visible = on; b.stool.visible = false; if (on) this.act(b, id, part, shot, t, n++); } this.gaze(part, shot, t); const own = !film && !this.free && this.watch && part.tracks[this.watch.id] ? this.through(this.watch) : null; if (eyes && own) this.bodies.get(eyes)!.h.root.visible = false;
    if (film || !this.free) { const v = own || this.view(part, shot, t); this.cam.fov = v.fov; this.cam.position.copy(v.p); this.cam.lookAt(v.t); this.look.copy(v.t); if (own) for (const [id, b] of this.bodies) if (id !== this.watch!.id && b.h instanceof Beast && Math.hypot(v.p.x - b.h.root.position.x, v.p.z - b.h.root.position.z) < girth(b.h.spec) && v.p.y < b.h.tall) b.h.root.visible = false; /* the viewer would stand inside this animal */ this.cam.updateProjectionMatrix(); } else this.look.copy(this.orbit.target);
    if (film || !this.free && !this.calm) { const [x, y, roll] = shake(this.plan, t); if (x || y) { const v = this.watch?.how === 'eyes' && !film ? 0.5 : 1; this.cam.translateX(x * v); this.cam.translateY(y * v); this.cam.rotateZ(roll * v); this.cam.updateMatrixWorld(); } }
    for (const { h } of this.bodies.values()) if (h instanceof Beast && h.root.visible) h.detail(0.21 * h.unit / Math.max(0.2, h.root.position.distanceTo(this.cam.position)) / 2 / Math.tan(this.cam.fov * Math.PI / 360) * this.r.domElement.height); this.world.tick(t, this.cam, this.look, this.r.domElement.height, part.a, part.b); this.r.render(this.world.scene, this.cam);
  }

  /* ---------- words on the picture ---------- */
  words(g: CanvasRenderingContext2D, w: number, h: number, t: number, wipe = true) {
    if (wipe) g.clearRect(0, 0, w, h); const p = this.plan!; if (!p.shots.length) return; const { part, shot } = this.at(t), f = p.film, m = Math.min(w, h * 1.2), film = !wipe, black = Math.max(1 - (t - part.a) / 0.35, 1 - (part.b - t) / 0.3, 0); if (!this.free && t <= part.b) glass(g, w, h, p, t, inside(part.scene.place), this.calm && !film); if (!this.free && black > 0.004) { g.fillStyle = `rgba(0,0,0,${Math.min(1, black)})`; g.fillRect(0, 0, w, h); } if (t > part.b) { g.fillStyle = '#000'; if (!this.free) g.fillRect(0, 0, w, h); return; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (p.card && t < p.card && f.title.trim()) { const a = ease(t / 0.7) * ease((p.card - t) / 0.6); g.globalAlpha = a; let s = m * 0.105; const fit = () => { g.font = `800 ${s}px ${HEAD}`; return wrap(g, f.title, w * 0.84); }; let l = fit(); while (l.length > 2 && s > 12) { s *= 0.88; l = fit(); } g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = s * 0.35; g.fillStyle = '#ffdf7a'; l.forEach((x, i) => g.fillText(x, w / 2, h * 0.2 + (i - (l.length - 1) / 2) * s * 1.15)); g.shadowBlur = 0; g.globalAlpha = 1; }
    const u = t - shot.a - shot.lead; if (!f.subs || !shot.say || u < -0.15 || u > shot.say + 0.25) return; const s = m * 0.047; g.font = `700 ${s}px ${BODY}`; const l = wrap(g, shot.line.text.trim(), w * 0.86), two: string[][] = []; for (let i = 0; i < l.length; i += 2) two.push(l.slice(i, i + 2)); const len = two.map((x) => x.join('').length), sum = len.reduce((a, b) => a + b, 0); let k = 0, pos = clamp(u / shot.say, 0, 0.9999) * sum; while (k < two.length - 1 && pos >= len[k]) pos -= len[k++];
    const y = h - s * (h > w ? 5 : 1.4); g.lineWidth = s * 0.24; g.strokeStyle = 'rgba(0,0,0,.85)'; g.fillStyle = '#fff'; two[k].forEach((x, i) => { const Y = y - (two[k].length - 1 - i) * s * 1.42; g.strokeText(x, w / 2, Y); g.fillText(x, w / 2, Y); });
  }
  /** the frames for js/export.js; the page's own view comes back with done() */
  source(quality: number) {
    const p = this.plan!, [, w0, h0] = SHAPES[p.film.shape], W = Math.round(w0 * quality / 2) * 2, H = Math.round(h0 * quality / 2) * 2, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { alpha: false })!; this.busy = true; const show = this.top.getContext('2d')!; show.clearRect(0, 0, this.top.width, this.top.height);
    this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.cam.aspect = W / H; return { src: { W, H, fps: 24, total: p.total, frame: (t: number) => { this.draw(t, true); g.drawImage(this.r.domElement, 0, 0); this.words(g, W, H, t, false); return c; } }, done: () => { this.busy = false; this.size(); } };
  }
  async still(t: number, w = 320, h = 180): Promise<string> { const c = document.createElement('canvas'); c.width = w; c.height = h; this.draw(t, true); const k = this.r.domElement, s = Math.max(w / k.width, h / k.height); c.getContext('2d')!.drawImage(k, (w - k.width * s) / 2, (h - k.height * s) / 2, k.width * s, k.height * s); this.dirty = true; return c.toDataURL('image/jpeg', 0.75); }
  dispose() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.orbit.dispose(); for (const b of this.bodies.values()) b.h.dispose(); this.world.dispose(); this.r.dispose(); this.r.domElement.remove(); this.top.remove(); }
}
function wrap(g: CanvasRenderingContext2D, s: string, w: number) { const o: string[] = []; let l = ''; for (const x of s.split(/\s+/)) { const n = l ? l + ' ' + x : x; if (l && g.measureText(n).width > w) { o.push(l); l = x; } else l = n; } if (l) o.push(l); return o; }
function seat() { const s = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#7a4b2a', roughness: 0.6 }), bit = (w: number, h: number, d: number, x: number, y: number, z: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; s.add(b); }; bit(0.46, 0.07, 0.4, 0, 0.965, 0); for (const x of [-0.19, 0.19]) for (const z of [-0.16, 0.16]) bit(0.045, 0.93, 0.045, x, 0.465, z); return s; }
