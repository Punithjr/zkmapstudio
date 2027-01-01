// The photo studio around a person: light, shadow, camera, picture and GLB file.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { clip, PACE, type Human, pose, seat, stool, type Spec, styleOf } from './human';
import { equip } from './jobs';
import { person } from './toon';

export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(28, 1, 0.05, 40); orbit: OrbitControls; man: Human | null = null; move = 'stand'; feel = 'none'; view = 'full'; paused = false;
  private raf = 0; private t0 = performance.now(); private floor: THREE.Mesh; private ro: ResizeObserver; private goal: { p: THREE.Vector3; t: THREE.Vector3 } | null = null; private last = 0; private lamps: THREE.DirectionalLight[] = [];
  stool = stool(); private gear = new THREE.Group();
  constructor(public box: HTMLElement) {
    this.scene.add(this.stool, this.gear);
    const r = this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false }); r.setPixelRatio(Math.min(devicePixelRatio, 3)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; box.append(r.domElement); r.domElement.style.touchAction = 'pan-y';
    const pm = new THREE.PMREMGenerator(r), env = new RoomEnvironment(); this.scene.environment = pm.fromScene(env, 0.04).texture; this.scene.environmentIntensity = 0.42; pm.dispose();
    const k = new THREE.DirectionalLight('#fff1dc', 2.5); k.position.set(-1.6, 3.2, 2.8); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.radius = 5; k.shadow.bias = -0.0002; k.shadow.normalBias = 0.012; Object.assign(k.shadow.camera, { left: -1.3, right: 1.3, top: 1.4, bottom: -1.3, near: 0.5, far: 9 }); const fill = new THREE.DirectionalLight('#bcd2ff', 0.55), rim = new THREE.DirectionalLight('#ffe0b8', 1.7); fill.position.set(3, 1.6, 2); rim.position.set(1.4, 2.8, -3); this.scene.add(k, k.target, fill, rim); this.lamps = [k, fill, rim];
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.38 })); this.floor.receiveShadow = true; this.scene.add(this.floor);
    this.orbit = new OrbitControls(this.cam, r.domElement); Object.assign(this.orbit, { enableDamping: true, enablePan: false, minDistance: 0.4, maxDistance: 7, maxPolarAngle: 1.75 }); this.orbit.addEventListener('start', () => { this.goal = null; });
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(box); this.size(); this.loop();
  }
  /** the wall behind the person: '' is the page's own, 'light' a pale grey photo studio with soft light */
  setBack(k: string) {
    const on = k === 'light'; (this.scene.background as THREE.Texture | null)?.dispose?.(); this.scene.background = null; if (on) { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d')!, g = x.createRadialGradient(256, 215, 30, 256, 256, 400); g.addColorStop(0, '#f1f1f2'); g.addColorStop(0.55, '#dfe0e2'); g.addColorStop(1, '#bfc1c5'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.scene.background = t; }
    const [key, fill, rim] = this.lamps; key.intensity = on ? 2.1 : 2.5; key.shadow.radius = on ? 9 : 5; key.position.set(on ? -0.9 : -1.6, on ? 4 : 3.2, on ? 2.1 : 2.8); fill.intensity = on ? 0.9 : 0.55; rim.intensity = on ? 1.5 : 1.7; this.scene.environmentIntensity = on ? 0.62 : 0.42; (this.floor.material as THREE.ShadowMaterial).opacity = on ? 0.24 : 0.38;
  }
  size() { const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.frame(this.view, true); }
  async show(s: Spec) {
    const was = this.man, same = was && styleOf(was.spec) === styleOf(s), first = !same, m = same ? was : person(s), tall = m.tall; if (!(await m.build(s))) return false; if (first) { if (was) equip(was, this.gear, '', 0); this.man = m; this.scene.add(m.root); was?.dispose(); } this.tick(performance.now()); if (first || Math.abs(tall - m.tall) > 0.004) this.frame(this.view, first); return true;
  }
  /** how far the camera goes round the person, for the side and the back */ round = 0;
  /** what stands above the head, such as a pot, in metres */ over = 0;
  where(v: string) { const m = this.man; if (!m) return null; const H = m.tall, eye = m.eye.y - m.floor, toon = !!m.spec.toon, face = v === 'face', half = v === 'half', c = toon && (face || half) ? H * (face ? 0.75 : 0.66) : face ? eye - 0.012 * H : half ? H * 0.74 : H * 0.5 + Math.max(0, this.over - 0.1) / 2, span = toon && face ? H * 0.62 : face ? 0.36 : half ? H * (toon ? 0.82 : 0.62) : H * 1.16 + Math.max(0, this.over - 0.1), need = Math.max(span, (toon && face ? H * 0.5 : face ? 0.3 : half ? 0.75 : 0.95) / this.cam.aspect), d = need / 2 / Math.tan(this.cam.fov * Math.PI / 360) + (face ? 0.1 : 0.15); return { t: new THREE.Vector3(0, c, face ? 0.05 : 0), p: this.round ? new THREE.Vector3(Math.sin(this.round) * d, c + d * 0.03, Math.cos(this.round) * d) : new THREE.Vector3(d * 0.24, c + d * 0.03, d * 0.97) }; }
  frame(v: string, now = false) { this.view = v; const g = this.where(v); if (!g) return; if (now) { this.cam.position.copy(g.p); this.orbit.target.copy(g.t); this.goal = null; this.orbit.update(); } else this.goal = g; }
  private tick(n: number) { if (this.man) { const t = (n - this.t0) / 1000; pose(this.man, this.move, this.move === 'faint' ? t % 3.6 : t, this.feel); this.seat(); equip(this.man, this.gear, this.move, t); } }
  seat() { seat(this.man!, this.stool, this.move); }
  private loop = () => {
    this.raf = requestAnimationFrame(this.loop); const n = performance.now(); if (this.paused || !this.box.offsetParent || document.hidden || n - this.last < 14) return; this.last = n; this.tick(n);
    if (this.goal) { this.cam.position.lerp(this.goal.p, 0.14); this.orbit.target.lerp(this.goal.t, 0.14); if (this.cam.position.distanceTo(this.goal.p) < 0.004) this.goal = null; } this.orbit.update(); this.r.render(this.scene, this.cam);
  };
  /** a picture without the page behind it */
  async photo(w: number, h: number, view: string, type = 'image/png', bg = ''): Promise<Blob> {
    if (!this.man) throw new Error('ಪಾತ್ರ ಇನ್ನೂ ತೆರೆದಿಲ್ಲ.'); /* never in the middle of a blink */ const now = performance.now(), bl = (now - this.t0) / 1000 % 3.7; if (!this.paused) this.tick(bl < 0.17 ? now + (0.18 - bl) * 1000 : now); const asp = this.cam.aspect, ratio = this.r.getPixelRatio(), cam = this.cam.clone(); this.cam.aspect = w / h; const g = view === 'now' ? null : this.where(view)!; this.cam.aspect = asp; cam.aspect = w / h; if (g) { cam.position.copy(g.p); cam.lookAt(g.t); } cam.updateProjectionMatrix();
    const old = this.scene.background; if (bg) this.scene.background = new THREE.Color(bg); const c = document.createElement('canvas'); c.width = w; c.height = h;
    try { this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.r.render(this.scene, cam); c.getContext('2d')!.drawImage(this.r.domElement, 0, 0); } finally { this.scene.background = old; this.r.setPixelRatio(ratio); this.r.setSize(this.box.clientWidth, this.box.clientHeight); }
    return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('ಚಿತ್ರ ಆಗಲಿಲ್ಲ.'))), type, 0.86));
  }
  async glb(name: string): Promise<Blob> {
    const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js'); if (!this.man) throw new Error('ಪಾತ್ರ ಇನ್ನೂ ತೆರೆದಿಲ್ಲ.'); this.paused = true; const y = this.man.root.position.y, ink = this.man.meshes.filter((m) => m.name === 'ink'); /* the outline is a trick of this page, other programs would show a black figure */ for (const m of ink) m.removeFromParent();
    try {
      const clips = [clip(this.man, 'stand', 4), clip(this.man, 'walk', Math.PI * 2 / PACE(!!this.man.spec.toon, false)), clip(this.man, 'run', Math.PI * 2 / PACE(!!this.man.spec.toon, true)), clip(this.man, 'talk', 4), clip(this.man, 'namaste', 3), clip(this.man, 'wave', 2.7), clip(this.man, 'sit', 4)]; if (!clips.some((c) => c.name === this.move)) clips.unshift(clip(this.man, this.move, 4, 24, this.feel)); for (const b of Object.values(this.man.bones)) b.quaternion.identity(); this.man.bones.Root.position.copy(this.man.rest.Root); this.man.look({}); this.man.root.position.y = 0; this.man.root.name = name; this.man.root.updateMatrixWorld(true);
      const out = await new GLTFExporter().parseAsync(this.man.root, { binary: true, animations: clips, maxTextureSize: 2048 }) as ArrayBuffer; return new Blob([out], { type: 'model/gltf-binary' });
    } finally { if (ink.length) this.man.root.add(...ink); this.man.root.position.y = y; this.paused = false; }
  }
  dispose() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.orbit.dispose(); this.man?.dispose(); this.r.dispose(); this.r.domElement.remove(); }
}
