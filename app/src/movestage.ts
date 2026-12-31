// The stage of the Animation Studio: one person or animal, joints that can be pulled, pictures for the video.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Beast } from './beast';
import type { Actor } from './film';
import { hat } from './filmstage';
import { equip } from './jobs';
import { stool, type Spec } from './human';
import { bonesOf, handlesOf, loadCaps, perform, pull, turnsNow, total, type Body, type Handle, type Motion } from './motion';
import { all } from './people';
import { person } from './toon';

export const BACKS: Record<string, [string, string]> = { studio: ['Studio', '#2b3558'], white: ['ಬಿಳಿ', '#f2f3f5'], green: ['ಹಸಿರು (green screen)', '#00b140'], black: ['ಕಪ್ಪು', '#08090d'] };
type Clips = Map<string, { env: number[] }>;
export class MoveStage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1, 0.05, 90); orbit: OrbitControls; body: Body | null = null; key = ''; h = 1.7; dots = new THREE.Group(); showDots = false; picked = ''; follow = true; lost = false; back = 'studio';
  onPick: (bone: string) => void = () => {}; onPull: (q: Record<string, number[]>, done: boolean) => void = () => {}; onView: () => void = () => {};
  private hold = new THREE.Group(); private grid: THREE.GridHelper; private sun: THREE.DirectionalLight; private ro: ResizeObserver; private list: Handle[] = []; private was = new THREE.Vector3(); private busy: Promise<unknown> = Promise.resolve(); private n = 0;
  constructor(public box: HTMLElement) {
    const r = this.r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 3)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; box.append(r.domElement); r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    const pm = new THREE.PMREMGenerator(r); this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; this.scene.environmentIntensity = 0.42; pm.dispose(); const k = this.sun = new THREE.DirectionalLight('#fff1dc', 2.5), fill = new THREE.DirectionalLight('#bcd2ff', 0.55), rim = new THREE.DirectionalLight('#ffe0b8', 1.6); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.radius = 5; k.shadow.bias = -0.0002; k.shadow.normalBias = 0.014; Object.assign(k.shadow.camera, { left: -2.6, right: 2.6, top: 2.8, bottom: -2.6, near: 0.5, far: 16 }); fill.position.set(3, 1.6, 2); rim.position.set(1.4, 2.8, -3); this.scene.add(k, k.target, fill, rim);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.36 })); floor.receiveShadow = true; this.grid = new THREE.GridHelper(40, 80, '#5b6796', '#414b75'); this.grid.position.y = -0.002; this.scene.add(floor, this.grid, this.hold); this.dots.renderOrder = 30; this.scene.add(this.dots); this.setBack('studio');
    this.orbit = new OrbitControls(this.cam, r.domElement); Object.assign(this.orbit, { enableDamping: false, minDistance: 0.4, maxDistance: 25, maxPolarAngle: 1.62 }); this.orbit.addEventListener('change', () => this.onView()); this.hands(); this.ro = new ResizeObserver(() => { this.size(); this.onView(); }); this.ro.observe(box); this.size(); this.view('full');
  }
  setBack(k: string) { this.back = k; this.scene.background = new THREE.Color(BACKS[k][1]); this.grid.visible = k === 'studio'; }
  size() { const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  view(k: string) { const x = this.was.x, z = this.was.z, H = this.h, toon = !!this.body?.man?.spec.toon, span = k === 'face' ? H * (toon ? 0.62 : 0.24) : H * (this.body?.beast ? 1.9 : 1.32), y = k === 'face' ? H * (toon ? 0.75 : 0.91) : H * 0.5, d = Math.max(span, span * (this.body?.beast ? 1 : 0.8) / this.cam.aspect) / 2 / Math.tan(this.cam.fov * Math.PI / 360) + 0.2, a = k === 'side' ? Math.PI / 2 : k === 'back' ? Math.PI : 0.22; this.orbit.target.set(x, y, z); this.cam.position.set(x + Math.sin(a) * d, y + d * 0.08, z + Math.cos(a) * d); this.orbit.update(); this.onView(); }
  /** brings the person or animal in; the last call wins */
  async show(a: Actor): Promise<boolean> {
    const spec: Spec | undefined = a.kind === 'man' ? all().find((p) => p.spec.id === a.ref)?.spec || a.spec : undefined, key = spec ? JSON.stringify([spec, a.hat]) : a.ref + (a.coat || ''), me = ++this.n; if (key === this.key && this.body) return true;
    const go = async () => { if (me !== this.n) return false; let b: Body, h: number; if (spec) { const m = person(spec); await m.build(spec); hat(m, a.hat || 'none'); b = { man: m, stool: stool(), gear: new THREE.Group() }; h = m.tall; } else { const s = { kind: a.ref, size: 1, color: a.coat || '' }, x = new Beast(s); await x.build(s); b = { beast: x }; h = x.h; } if (me !== this.n) { b.man?.dispose(); b.beast?.dispose(); return false; } const first = !this.body || Math.abs(this.h - h) > 0.25; this.drop(); this.body = b; this.h = h; this.key = key; (b.man || b.beast!).root.traverse((o) => { o.frustumCulled = false; }); /* the skin reaches where the bones are, far from where it was measured */ this.hold.add((b.man || b.beast!).root); if (b.stool) this.hold.add(b.stool); if (b.gear) this.hold.add(b.gear); this.list = handlesOf(b); this.dots.clear(); for (const q of this.list) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot(), depthTest: false, sizeAttenuation: false, transparent: true, toneMapped: false })); s.userData.h = q; this.dots.add(s); } for (const v of [this.cam.position, this.orbit.target]) { v.x -= this.was.x; v.z -= this.was.z; } /* the camera goes back with it, or the next draw moves it twice */ this.was.set(0, 0, 0); if (first) this.view('full'); return true; };
    const p = this.busy.then(go, go); this.busy = p.catch(() => {}); return p;
  }
  private drop() { const b = this.body; if (!b) return; if (b.man && b.gear) { equip(b.man, b.gear, '', 0); b.gear.removeFromParent(); } b.man?.dispose(); b.beast?.dispose(); (b.man || b.beast!).root.removeFromParent(); b.stool?.removeFromParent(); this.body = null; }
  /** moves everything to a moment */
  set(m: Motion, t: number, clips?: Clips) {
    if (!this.body) return; perform(this.body, m, t, undefined, clips); const p = (this.body.man || this.body.beast!).root.position; if (this.follow && !this.drag) { const dx = p.x - this.was.x, dz = p.z - this.was.z; this.cam.position.x += dx; this.cam.position.z += dz; this.orbit.target.x += dx; this.orbit.target.z += dz; this.cam.updateMatrixWorld(); } this.was.set(p.x, 0, p.z); this.sun.target.position.set(p.x, 0.6, p.z); this.sun.position.set(p.x - 2, 6, p.z + 4.6);
  }
  draw(m: Motion, t: number, clips?: Clips) {
    if (this.lost || !this.body) return; this.set(m, t, clips); this.dots.visible = this.showDots; if (this.showDots) { const B = bonesOf(this.body); for (const d of this.dots.children as THREE.Sprite[]) { const h = d.userData.h as Handle, on = h.bone === this.picked; B[h.bone].getWorldPosition(d.position); d.scale.setScalar(on ? 0.032 : h.ik ? 0.024 : 0.017); d.material.color.set(on ? '#ffc629' : h.ik ? '#38bdf8' : '#ffffff'); } } this.r.render(this.scene, this.cam);
  }
  /* ---------- pulling a joint ---------- */
  private drag: { h: Handle; plane: THREE.Plane; off: THREE.Vector3; moved: boolean } | null = null;
  private hands() {
    const el = this.r.domElement, ray = new THREE.Raycaster(), n = new THREE.Vector3(), at = (e: PointerEvent) => { const b = el.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.cam); }; let sx = 0, sy = 0;
    el.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; if (!this.showDots || !this.body || this.drag) return; const b = el.getBoundingClientRect(); let best = e.pointerType === 'mouse' ? 16 : 26, d: THREE.Object3D | null = null; for (const o of this.dots.children) { const p = o.position.clone().project(this.cam), far = Math.hypot((p.x + 1) / 2 * b.width + b.left - e.clientX, (1 - p.y) / 2 * b.height + b.top - e.clientY) - ((o.userData.h as Handle).ik ? 4 : 0); if (p.z < 1 && far < best) { best = far; d = o; } } if (!d) return; at(e); const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(this.cam.getWorldDirection(n).clone(), d.position), p = ray.ray.intersectPlane(plane, new THREE.Vector3()); if (!p) return; this.drag = { h: d.userData.h, plane, off: d.position.clone().sub(p), moved: false }; this.orbit.enabled = false; el.setPointerCapture(e.pointerId); this.onPick(this.drag.h.bone); }, { capture: true });
    el.addEventListener('pointermove', (e) => { const d = this.drag; if (!d || !this.body) return; if (!d.moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 5) return; at(e); const p = ray.ray.intersectPlane(d.plane, new THREE.Vector3()); if (!p || !(d.h.ik || d.h.by)) return; d.moved = true; pull(this.body, d.h, p.add(d.off)); this.onPull(turnsNow(this.body), false); });
    const up = () => { const d = this.drag; if (!d) return; this.drag = null; this.orbit.enabled = true; if (d.moved && this.body) this.onPull(turnsNow(this.body), true); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  /* ---------- pictures and files ---------- */
  private out = document.createElement('canvas');
  /** one picture of the video, from where the camera stands now */
  frame(m: Motion, t: number, W: number, H: number, clips?: Clips): HTMLCanvasElement {
    if (this.lost) throw new Error('lost'); if (!this.body) throw new Error('none'); this.set(m, t, clips); const r = this.r, s = new THREE.Vector2(); this.dots.visible = false; r.getSize(s); const ratio = r.getPixelRatio(); if (s.x !== W || s.y !== H || ratio !== 1) { r.setPixelRatio(1); r.setSize(W, H, false); } const asp = this.cam.aspect; this.cam.aspect = W / H; this.cam.updateProjectionMatrix(); r.render(this.scene, this.cam); this.cam.aspect = asp; this.cam.updateProjectionMatrix(); const c = this.out; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } c.getContext('2d', { alpha: false })!.drawImage(r.domElement, 0, 0); return c;
  }
  restore() { this.r.setPixelRatio(Math.min(devicePixelRatio, 3)); this.size(); }
  /** the person with this movement, for Blender */
  async glb(m: Motion, clips?: Clips, fps = 24): Promise<Blob> {
    const b = this.body!; await loadCaps(m); const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js'), root = (b.man || b.beast!).root, B = Object.values(bonesOf(b)), T = total(m), n = Math.max(1, Math.round(T * fps)), ts: number[] = [], rec = new Map<THREE.Object3D, { p: number[]; q: number[] }>([root, ...B].map((o) => [o, { p: [], q: [] }])), face = b.man?.meshes.filter((x) => x.morphTargetInfluences?.length) || [], looks = face.map(() => [] as number[]);
    for (let i = 0; i <= n; i++) { perform(b, { ...m, loop: false }, i / fps, undefined, clips); ts.push(i / fps); for (const [o, r] of rec) { r.p.push(...o.position.toArray()); r.q.push(...o.quaternion.toArray()); } face.forEach((x, j) => looks[j].push(...x.morphTargetInfluences!)); if (i % 60 === 59) await new Promise((r) => setTimeout(r)); }
    const moved = (a: number[], k: number) => a.some((v, i) => Math.abs(v - a[i % k]) > 1e-5), tr: THREE.KeyframeTrack[] = []; for (const [o, r] of rec) { if (moved(r.q, 4)) tr.push(new THREE.QuaternionKeyframeTrack(o.uuid + '.quaternion', ts, r.q)); if (moved(r.p, 3)) tr.push(new THREE.VectorKeyframeTrack(o.uuid + '.position', ts, r.p)); } face.forEach((x, j) => { if (moved(looks[j], x.morphTargetInfluences!.length)) tr.push(new THREE.NumberKeyframeTrack(x.uuid + '.morphTargetInfluences', ts, looks[j])); });
    const kept: [THREE.BufferGeometry, string, THREE.BufferAttribute][] = [], hid: THREE.Object3D[] = []; root.traverse((o) => { const g = (o as THREE.Mesh).geometry; if (g) for (const k of ['fur', 'seed']) { const a = g.getAttribute(k) as THREE.BufferAttribute; if (a) { kept.push([g, k, a]); g.deleteAttribute(k); } } if ((o.userData.shell > 0 || o.name === 'ink') && o.visible) { o.visible = false; hid.push(o); } }); const name = root.name; root.name = m.actor.name || 'ZKMAP';
    try { perform(b, m, 0, undefined, clips); return new Blob([await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: true, maxTextureSize: 2048, animations: tr.length ? [new THREE.AnimationClip(m.name || 'animation', T, tr)] : [] }) as ArrayBuffer], { type: 'model/gltf-binary' }); } finally { root.name = name; kept.forEach(([g, k, a]) => g.setAttribute(k, a)); hid.forEach((o) => { o.visible = true; }); }
  }
  dispose() { this.n++; this.ro.disconnect(); this.orbit.dispose(); this.drop(); this.r.dispose(); this.r.domElement.remove(); }
}
let pic: THREE.CanvasTexture | null = null;
function dot() { if (pic) return pic; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!; x.beginPath(); x.arc(32, 32, 26, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 7; x.strokeStyle = '#0b1020'; x.stroke(); return (pic = new THREE.CanvasTexture(c)); }
