// The picture maker that runs inside this browser: SD-Turbo with ONNX Runtime Web, on the graphics card (WebGPU) or, slower, on the processor.
// Words -> text model -> three steps from noise to picture (UNet) -> pixels (VAE) -> every small face once more, enlarged. Nothing that is written leaves the computer.
import { END, reader } from './clip';
import { FACE, FILES, KEPT, KEPT_FACE, KEPT_SMALL, PART, SMALL, SOURCE } from './painter';
type Sess = { run(f: Record<string, unknown>): Promise<Record<string, { data: Float32Array; dispose?(): void }>>; release(): Promise<void> };
const say = (text: string, part = 0) => postMessage({ t: 'say', text, part });
let ort: any, words: ReturnType<typeof reader> | undefined, unet: Sess | undefined, vae: Sess | undefined, on = '';

/** One part. A weak connection may stop without an error, so after 25 quiet seconds it is asked again, from the byte where it stopped. It gives up only after several tries in a row that bring nothing. */
async function fetchPart(url: string, a: number, b: number, whole: boolean, got: (n: number) => void): Promise<Uint8Array<ArrayBuffer>> {
  const u = new Uint8Array(b - a), from = whole ? 0 : a; let n = 0;
  for (let idle = 0; n < u.length;) {
    const c = new AbortController(), n0 = n; let t = 0; const wait = () => { clearTimeout(t); t = setTimeout(() => c.abort(), 25000) as unknown as number; };
    try {
      wait(); const r = await fetch(url, { signal: c.signal, ...(whole && !n ? {} : { headers: { Range: `bytes=${from + n}-${from + u.length - 1}` } }) }); if (r.status === 200 && whole && n) { got(-n); n = 0; } else if (r.status !== (whole && !n ? 200 : 206)) throw new Error(`status ${r.status}`); if (!r.body) throw new Error('empty');
      for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; wait(); u.set(value, n); n += value.length; got(value.length); } if (n !== u.length) throw new Error('short');
    } catch (e) { idle = n > n0 ? 0 : idle + 1; if (idle > 5) { console.error(e); throw new Error('net'); } slow = true; got(0); await new Promise((r) => setTimeout(r, 1500 * (idle + 1))); } finally { clearTimeout(t); }
  }
  return u;
}
let slow = false;
/** files come in parts and every finished part is kept, so a stopped download goes on where it was */
async function download(small: boolean) {
  const files: [string, number, number?][] = small ? SMALL : FILES, box = await caches.open(small ? KEPT_SMALL : KEPT), all = files.reduce((s, f) => s + f[1], 0); let have = 0, last = 0; const tell = (n: number) => { have += n; if (n > 0) slow = false; const now = Date.now(); if (now - last > 400 || have === all || slow) { last = now; say(`AI ಕಡತ ಇಳಿಯುತ್ತಿದೆ: ${Math.round(have / 1e6)} / ${Math.round(all / 1e6)} MB${slow ? '. Internet ನಿಧಾನ ಇದೆ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತಿದೆ…' : ''}`, have / all); } };
  const todo: (() => Promise<void>)[] = [];
  for (const [name, size] of files) for (let a = 0, i = 0; a < size; a += PART, i++) { const key = small ? bit(name, i) : `${SOURCE}${name}?part=${i}`, b = Math.min(size, a + PART); if (await box.match(key)) { tell(b - a); continue; } todo.push(async () => { const u = await fetchPart(small ? key : SOURCE + name, a, b, small, tell); try { await box.put(key, new Response(u)); } catch (e) { console.error(e); throw new Error('full'); } }); }
  await Promise.all([0, 1, 2].map(async () => { for (let f; (f = todo.shift());) await f(); }));
}
async function file(name: string) { const size = FILES.find((f) => f[0] === name)![1], u = new Uint8Array(size), box = await caches.open(KEPT); for (let a = 0, i = 0; a < size; a += PART, i++) { const r = await box.match(`${SOURCE}${name}?part=${i}`); if (!r) throw new Error('missing'); u.set(new Uint8Array(await r.arrayBuffer()), a); } return u; }
const bit = (name: string, i: number) => `${home}small/${name}.gz.${i}`;
/** a packed file of the small model, opened part by part so that it never lies twice in the memory */
async function unpack(name: string) {
  const [, size, full] = SMALL.find((f) => f[0] === name)!, box = await caches.open(KEPT_SMALL), u = new Uint8Array(full); let i = 0, n = 0;
  const parts = new ReadableStream<Uint8Array<ArrayBuffer>>({ async pull(c) { if (i * PART >= size) { c.close(); return; } const r = await box.match(bit(name, i++)); if (!r) { c.error(new Error('missing')); return; } c.enqueue(new Uint8Array(await r.arrayBuffer())); } }, { highWaterMark: 0 }), rd = parts.pipeThrough(new DecompressionStream('gzip')).getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; u.set(value, n); n += value.length; } if (n !== full) throw new Error('missing'); return u;
}
const openSmall = async (part: string, where = 'wasm'): Promise<Sess> => ort.InferenceSession.create(await unpack(`${part}.model.onnx`), { executionProviders: [where], enableCpuMemArena: false, enableMemPattern: false, externalData: [{ path: 'model.onnx.data', data: await unpack(`${part}.model.onnx.data`) }] });
async function open(part: string): Promise<Sess> { return ort.InferenceSession.create(await file(`${part}/model.onnx`), { executionProviders: [on], externalData: [{ path: 'model.onnx.data', data: await file(`${part}/model.onnx.data`) }] }); }

/** the same number always gives the same noise */
function noise(seed: number) { let s = (seed >>> 0) || 1; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); }
const TIMES = [999, 666, 333], SIGMA = (() => { const o: number[] = []; let a = 1; for (let i = 0; i < 1000; i++) { const b = (Math.sqrt(0.00085) + (Math.sqrt(0.012) - Math.sqrt(0.00085)) * i / 999) ** 2; a *= 1 - b; o.push(Math.sqrt((1 - a) / a)); } return o; })();

const T = (type: string, data: unknown, dims: number[]) => new ort.Tensor(type, data, dims);
let home = '', tiny: Sess | undefined, enc: Sess | undefined, finder: Sess | undefined;
async function ready(base: string, want: string) {
  home = `${base}lib/paint/`; on = want;
  if (!ort) { say('ಚಿತ್ರ ಮಾಡುವ engine ತೆರೆಯುತ್ತಿದೆ…'); ort = await import(/* @vite-ignore */ `${home}ort.webgpu.min.mjs`); ort.env.wasm.wasmPaths = home; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 4))) : 1; ort.env.logLevel = 'error'; }
  words ||= reader(await new Response((await fetch(`${home}clip-words.gz`)).body!.pipeThrough(new DecompressionStream('gzip'))).text());
}
const near = (name: string): Promise<Sess> => ort.InferenceSession.create(`${home}${name}.onnx`, { executionProviders: [on] });
/** what the text model makes of each line; it is large, so it is closed again before the drawing starts */
async function understand(lines: string[]) { say('ಪದಗಳನ್ನು ಓದುತ್ತಿದೆ…', 0.05); const m = await open('text_encoder'), o: Float32Array[] = []; for (const l of lines) { const h = (await m.run({ input_ids: T('int32', words!.ids(l), [1, 77]) })).last_hidden_state; o.push(Float32Array.from(h.data)); h.dispose?.(); } await m.release(); if (!unet) { say('AI ಕಡತ ತೆರೆಯುತ್ತಿದೆ…', 0.12); unet = await open('unet'); } return o; }
const N = 4 * 64 * 64;
/** from noise (or a noisy picture) to a clean one, in the steps of `times` */
async function draw(x: Float32Array, h: Float32Array, times: number[], rnd: () => number, step: (k: number) => void) {
  const at = [...times.map((t) => SIGMA[t]), 0];
  for (let k = 0; k < times.length; k++) {
    step(k); const s = at[k], n = at[k + 1], q = Math.sqrt(s * s + 1), o = (await unet!.run({ sample: T('float32', x.map((v) => v / q), [1, 4, 64, 64]), timestep: T('int64', BigInt64Array.from([BigInt(times[k])]), [1]), encoder_hidden_states: T('float32', h, [1, 77, 1024]) })).out_sample, e = o.data, up = n ? Math.sqrt(n * n * (s * s - n * n) / (s * s)) : 0, down = Math.sqrt(n * n - up * up);
    for (let i = 0; i < N; i++) x[i] += (down - s) * e[i] + (up ? up * rnd() : 0); o.dispose?.();
  }
  return x;
}
const sheet = (w: number, h = w) => { const c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; return { c, g }; };
/** the small decoder (TAESD) takes a second where the full one takes minutes on a processor */
async function show(x: Float32Array, quick: boolean) {
  const pen = quick ? (tiny ||= await near('taesd-decoder')) : (vae ||= await open('vae_decoder')), im = (await pen.run({ latent_sample: T('float32', quick ? x : x.map((v) => v / 0.18215), [1, 4, 64, 64]) })).sample, d = im.data, M = 512 * 512, px = new Uint8ClampedArray(M * 4); let low = 1, high = 0;
  for (let i = 0; i < M; i++) { for (let c = 0; c < 3; c++) { const v = d[c * M + i] / 2 + 0.5; if (v < low) low = v; if (v > high) high = v; px[i * 4 + c] = v * 255; } px[i * 4 + 3] = 255; } im.dispose?.(); if (!(high - low > 0.05)) throw new Error('blank');
  const s = sheet(512); s.g.putImageData(new ImageData(px, 512, 512), 0, 0); return s.c;
}
/** Some graphics cards, mostly in telephones, count wrongly and give stripes and scraps without an error. In a real picture the places next to each other are alike (measured: 0.5 to 1 for pictures, -0.05 for such scraps). */
function scraps(c: OffscreenCanvas) {
  const s = sheet(256); s.g.drawImage(c, 0, 0, 256, 256); const p = s.g.getImageData(0, 0, 256, 256).data, v = new Float64Array(4096); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const i = (y * 256 + x) * 4; v[(y >> 2) * 64 + (x >> 2)] += (0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]) / 16; }
  const mid = v.reduce((a, b) => a + b) / 4096; let all = 1e-6, h = 0, d = 0; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const a = v[y * 64 + x] - mid; all += a * a; if (x < 63) h += a * (v[y * 64 + x + 1] - mid); if (y < 63) d += a * (v[y * 64 + x + 64] - mid); } return Math.min(h, d) / all < 0.3;
}
/** faces in a picture, by YuNet: [how sure, x, y, wide, high, then x and y of both eyes, the nose and the corners of the mouth] in pixels, the largest first */
async function faces(c: OffscreenCanvas): Promise<number[][]> {
  finder ||= await ort.InferenceSession.create(`${home}yunet-face.onnx`, { executionProviders: ['wasm'] }) as Sess; const k = 640 / Math.max(c.width, c.height), { g } = sheet(640); g.drawImage(c, 0, 0, c.width * k, c.height * k); const p = g.getImageData(0, 0, 640, 640).data, a = new Float32Array(3 * 409600); for (let i = 0; i < 409600; i++) for (let j = 0; j < 3; j++) a[j * 409600 + i] = p[i * 4 + 2 - j];
  const o = await finder.run({ input: T('float32', a, [1, 3, 640, 640]) }), l: number[][] = [];
  for (const s of [8, 16, 32]) { const n = 640 / s, cls = o[`cls_${s}`].data, obj = o[`obj_${s}`].data, b = o[`bbox_${s}`].data, q = o[`kps_${s}`].data; for (let i = 0; i < n * n; i++) { const v = Math.sqrt(Math.max(0, cls[i]) * Math.max(0, obj[i])); if (v < 0.6) continue; const w = Math.exp(b[i * 4 + 2]) * s, h = Math.exp(b[i * 4 + 3]) * s; l.push([v, (i % n + b[i * 4]) * s - w / 2, (Math.floor(i / n) + b[i * 4 + 1]) * s - h / 2, w, h, ...Array.from({ length: 10 }, (_, j) => (q[i * 10 + j] + (j % 2 ? Math.floor(i / n) : i % n)) * s)]); } }
  const out: number[][] = []; for (const f of l.sort((x, y) => y[0] - x[0])) if (out.every((q) => Math.max(0, Math.min(f[1] + f[3], q[1] + q[3]) - Math.max(f[1], q[1])) * Math.max(0, Math.min(f[2] + f[4], q[2] + q[4]) - Math.max(f[2], q[2])) < 0.3 * Math.min(f[3] * f[4], q[3] * q[4]))) out.push(f);
  return out.map((f) => [f[0], ...f.slice(1).map((v) => v / k)]).sort((x, y) => y[3] * y[4] - x[3] * x[4]);
}
/** A small face gets too few pixels to come out right. So each one is enlarged, drawn again in detail and laid back with a soft edge. */
async function mend(c: OffscreenCanvas, found: number[][], h: Float32Array, seed: number, quick: boolean) {
  const big = Math.max(1, 1024 / Math.min(c.width, c.height)), W = Math.round(c.width * big), H = Math.round(c.height * big), { c: out, g } = sheet(W, H); g.drawImage(c, 0, 0, W, H);
  for (const [i, f] of found.entries()) {
    const [x, y, w, hi] = f.slice(1, 5).map((v) => v * big), n = Math.round(Math.min(W, H, Math.max(w, hi) * 2.1)), x0 = Math.round(Math.max(0, Math.min(W - n, x + w / 2 - n / 2))), y0 = Math.round(Math.max(0, Math.min(H - n, y + hi / 2 - n * 0.54))), cut = sheet(512), M = 512 * 512; cut.g.drawImage(out, x0, y0, n, n, 0, 0, 512, 512);
    const p = cut.g.getImageData(0, 0, 512, 512).data, a = new Float32Array(3 * M); for (let q = 0; q < M; q++) for (let j = 0; j < 3; j++) a[j * M + q] = p[q * 4 + j] / 127.5 - 1;
    const tell = (k: number) => say(`ಮುಖ ಸ್ಪಷ್ಟ ಮಾಡುತ್ತಿದೆ: ${i + 1} / ${found.length}, ಹಂತ ${k + 1} / 2`, 0.6 + 0.38 * (i + k / 2) / found.length); tell(0); enc ||= await near('taesd-encoder'); const z = (await enc.run({ sample: T('float32', a, [1, 3, 512, 512]) })).latent_sample, rnd = noise(seed + 7 + i), v = Float32Array.from(z.data, (q) => q + SIGMA[400] * rnd()); z.dispose?.();
    const face = (await show(await draw(v, h, [400, 200], rnd, tell), quick)).getContext('2d') as OffscreenCanvasRenderingContext2D, d = face.getImageData(0, 0, 512, 512);
    for (let q = 0; q < M; q++) { const r = Math.pow(Math.abs((q % 512) / 256 - 1) ** 4 + Math.abs(Math.floor(q / 512) / 256 - 1) ** 4, 0.25), m = Math.max(0, Math.min(1, (0.9 - r) / 0.32)); d.data[q * 4 + 3] = 255 * m * m * (3 - 2 * m); } face.putImageData(d, 0, 0); g.drawImage(face.canvas, x0, y0, n, n);
  }
  return out;
}
const done = (c: OffscreenCanvas) => c.convertToBlob({ type: 'image/webp', quality: 0.95 });
/** a face that already fills much of the picture has enough detail */
const poor = async (c: OffscreenCanvas) => (await faces(c)).filter((f) => Math.max(f[3], f[4]) < 0.42 * Math.min(c.width, c.height)).slice(0, 4);
async function paint(m: { text: string; face: string; seed: number; quick: boolean }) {
  const h = await understand(m.face ? [m.text, m.face] : [m.text]), rnd = noise(m.seed), x = new Float32Array(N), first = Math.sqrt(SIGMA[TIMES[0]] ** 2 + 1); for (let i = 0; i < N; i++) x[i] = rnd() * first;
  await draw(x, h[0], TIMES, rnd, (k) => say(`ಚಿತ್ರ ಬಿಡಿಸುತ್ತಿದೆ: ಹಂತ ${k + 1} / ${TIMES.length}`, 0.2 + k * 0.13)); say('ಬಣ್ಣ ತುಂಬುತ್ತಿದೆ…', 0.58); const c = await show(x, m.quick); if (on === 'webgpu' && scraps(c)) throw new Error('scraps'); if (!m.face) return done(c); say('ಮುಖ ಹುಡುಕುತ್ತಿದೆ…', 0.6); const f = await poor(c); return done(f.length ? await mend(c, f, h[1], m.seed, m.quick) : c);
}
/** the small model draws in one step. Its faces cannot be drawn again: it knows only pure noise as a start. */
async function paintSmall(m: { text: string; seed: number }) {
  say('ಪದಗಳನ್ನು ಓದುತ್ತಿದೆ…', 0.05); const t = await openSmall('words'), l = (await t.run({ input_ids: T('int64', BigInt64Array.from(words!.ids(m.text, END), BigInt), [1, 77]) })).last_hidden_state, h = Float32Array.from(l.data); l.dispose?.(); await t.release();
  say('AI ಕಡತ ತೆರೆಯುತ್ತಿದೆ…', 0.25); const d = await openSmall('draw', on), s = SIGMA[999], rnd = noise(m.seed), x = new Float32Array(N); for (let i = 0; i < N; i++) x[i] = rnd() * s;
  say('ಚಿತ್ರ ಬಿಡಿಸುತ್ತಿದೆ…', 0.45); const o = (await d.run({ sample: T('float32', x.map((v) => v / Math.sqrt(s * s + 1)), [1, 4, 64, 64]), timestep: T('float32', Float32Array.of(999), [1]), encoder_hidden_states: T('float32', h, [1, 77, 768]) })).out_sample; for (let i = 0; i < N; i++) x[i] -= s * o.data[i]; o.dispose?.(); await d.release();
  say('ಬಣ್ಣ ತುಂಬುತ್ತಿದೆ…', 0.92); const c = await show(x, true); if (on === 'webgpu' && scraps(c)) throw new Error('scraps'); return done(c);
}
/** the faces of a picture that is already there */
async function fix(m: { pic: Blob; face: string; seed: number; quick: boolean }) { const b = await createImageBitmap(m.pic), s = sheet(b.width, b.height); s.g.drawImage(b, 0, 0); b.close(); say('ಮುಖ ಹುಡುಕುತ್ತಿದೆ…', 0.02); const f = await poor(s.c); if (!f.length) throw new Error('noface'); return done(await mend(s.c, f, (await understand([m.face]))[0], m.seed, m.quick)); }
/** The same picture with four times as many pixels along each side (twice for a large one), by Real-ESRGAN: edges, hair and cloth become sharp. It goes square by square; the squares overlap, so no seam is seen. */
async function clear(s: { c: OffscreenCanvas; g: OffscreenCanvasRenderingContext2D }, a0 = 0) {
  const W = s.c.width, H = s.c.height; if (Math.max(W, H) > 1280) throw new Error('large'); const k = Math.max(W, H) > 640 ? 2 : 4, src = s.g.getImageData(0, 0, W, H).data, out = new OffscreenCanvas(W * k, H * k), g = out.getContext('2d')!;
  say('ಸ್ಪಷ್ಟ ಮಾಡುವ AI ತೆರೆಯುತ್ತಿದೆ…', a0 + 0.02); let net: Sess; try { const r = await fetch(`${home}realesr-clear.onnx`); if (!r.ok) throw new Error(String(r.status)); net = await ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()), { executionProviders: ['wasm'] }); } catch (e) { console.error(e); throw new Error('net'); }
  const S = 208, E = 16, C = S - 2 * E, nx = Math.ceil(W / C), ny = Math.ceil(H / C), x = new Float32Array(3 * S * S), at = (v: number, n: number) => (v < 0 ? 0 : v >= n ? n - 1 : v), q = 4 / k;
  for (let ty = 0, n = 0; ty < ny; ty++) for (let tx = 0; tx < nx; tx++, n++) {
    say(`ಸ್ಪಷ್ಟ ಮಾಡುತ್ತಿದೆ: ${n + 1} / ${nx * ny}`, a0 + (1 - a0) * (0.05 + 0.93 * n / (nx * ny))); const x0 = tx * C - E, y0 = ty * C - E; for (let j = 0, i = 0; j < S; j++) for (let u = 0; u < S; u++, i++) { const p = (at(y0 + j, H) * W + at(x0 + u, W)) * 4; for (let c = 0; c < 3; c++) x[c * S * S + i] = src[p + c] / 255; }
    const o = (await net.run({ input: T('float32', x, [1, 3, S, S]) })).output, d = o.data, F = S * 4, w = Math.min(C, W - tx * C) * k, h = Math.min(C, H - ty * C) * k, px = new Uint8ClampedArray(w * h * 4);
    for (let j = 0; j < h; j++) for (let u = 0; u < w; u++) { const i = (j * w + u) * 4, a = E * 4 + u * q, e = E * 4 + j * q; for (let c = 0; c < 3; c++) { let v = 0; for (let r = 0; r < q; r++) for (let z = 0; z < q; z++) v += d[c * F * F + (e + r) * F + a + z]; px[i + c] = v / q / q * 255; } px[i + 3] = 255; } o.dispose?.(); g.putImageData(new ImageData(px, w, h), tx * C * k, ty * C * k);
  }
  await net.release(); return out;
}
const sheetOf = async (pic: Blob) => { const b = await createImageBitmap(pic), s = sheet(b.width, b.height); s.g.drawImage(b, 0, 0); b.close(); return s; };

/** the face maker, kept in the browser after the first time */
async function restorer(): Promise<Sess> {
  const u = new Uint8Array(FACE), box = await caches.open(KEPT_FACE).catch(() => undefined); let have = 0; const tell = (n: number) => { have += n; say(`ಮುಖ ಸರಿಪಡಿಸುವ AI ಇಳಿಯುತ್ತಿದೆ: ${Math.round(have / 1e6)} / ${Math.round(FACE / 1e6)} MB`, 0.3 * have / FACE); };
  for (let a = 0, i = 0; a < FACE; a += PART, i++) { const key = `${home}face/restore.onnx.${i}`, b = Math.min(FACE, a + PART), r = await box?.match(key); let p: Uint8Array<ArrayBuffer>; if (r) { p = new Uint8Array(await r.arrayBuffer()); have += p.length; } else { p = await fetchPart(key, a, b, true, tell); await box?.put(key, new Response(p)).catch((e) => console.warn('not kept', e)); } u.set(p, a); }
  say('ಮುಖ ಸರಿಪಡಿಸುವ AI ತೆರೆಯುತ್ತಿದೆ…', 0.32); return ort.InferenceSession.create(u, { executionProviders: ['wasm'], enableCpuMemArena: false, enableMemPattern: false, graphOptimizationLevel: 'disabled' /* measured: 150 MB less, as quick */ });
}
/** where the eyes, the nose and the corners of the mouth lie in the squares that the face maker learned from */
const SPOTS = [192.98, 239.95, 318.9, 240.19, 256.63, 314.02, 201.26, 371.41, 313.09, 371.15];
/** turn, size and place that bring the points of a face onto SPOTS: x' = a x - b y + e, y' = b x + a y + f */
function onto(p: number[]) { const mid = (l: number[], j: number) => l.reduce((s, v, i) => (i % 2 === j ? s + v / 5 : s), 0), px = mid(p, 0), py = mid(p, 1), qx = mid(SPOTS, 0), qy = mid(SPOTS, 1); let a = 0, b = 0, n = 0; for (let i = 0; i < 10; i += 2) { const x = p[i] - px, y = p[i + 1] - py, u = SPOTS[i] - qx, v = SPOTS[i + 1] - qy; a += x * u + y * v; b += x * v - y * u; n += x * x + y * y; } a /= n; b /= n; return { a, b, e: qx - a * px + b * py, f: qy - b * px - a * py }; }
/** Small spots and crooked edges between the nose and the chin are evened out (the middle value of each neighbourhood), so that the face maker draws that part anew. */
function even(d: Uint8ClampedArray, R: number) {
  const o = Uint8ClampedArray.from(d), half = ((2 * R + 1) ** 2) >> 1, at = (x: number, y: number, c: number) => (y * 512 + x) * 4 + c, x0 = 156, x1 = 358, y0 = 294, y1 = 423;
  for (let c = 0; c < 3; c++) for (let y = y0; y < y1; y++) { const h = new Uint16Array(256); for (let v = y - R; v <= y + R; v++) for (let u = x0 - R; u <= x0 + R; u++) h[o[at(u, v, c)]]++; for (let x = x0; x < x1; x++) { const m = Math.max(0, Math.min(1, (1.15 - Math.hypot((x - 257) / 88, (y - 358) / 56)) / 0.35)); if (m > 0) { let s = 0, v = 0; while ((s += h[v]) <= half) v++; d[at(x, y, c)] = o[at(x, y, c)] * (1 - m) + v * m; } for (let v = y - R; v <= y + R; v++) { h[o[at(x - R, v, c)]]--; h[o[at(x + R + 1, v, c)]]++; } } }
}
/** The small picture AI leaves patches on a face: one cheek yellow, one brown, one black. The skin gets one colour and an even light; hair, brows, moustache and lips are not taken for skin, they only follow the light around them. */
function evenSkin(c: OffscreenCanvas) {
  const g = c.getContext('2d', { willReadFrequently: true }) as OffscreenCanvasRenderingContext2D, im = g.getImageData(0, 0, 512, 512), d = im.data, N = 32, lum = (i: number) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2], mid = (l: number[], p = 0.5) => l.sort((a, b) => a - b)[Math.floor(l.length * p)], warm: number[] = [];
  for (let y = 135; y < 466; y++) for (let x = 126; x < 387; x++) { const i = (y * 512 + x) * 4; if (Math.hypot((x - 256) / 130, (y - 300) / 165) < 1 && d[i] > d[i + 2] * 1.08 && d[i] > d[i + 1]) warm.push(i); } if (warm.length < 6000) return;
  const least = Math.max(28, mid(warm.map(lum), 0.35) * 0.9), skin = warm.filter((i) => lum(i) > least), T = [0, 1, 2].map((k) => mid(skin.map((i) => d[i + k]))), Y = 0.3 * T[0] + 0.59 * T[1] + 0.11 * T[2], up = Math.max(1, 105 / Y);
  /* the colour of the skin around every place, on a grid of 32 by 32, softened */
  let a = new Float32Array(N * N * 4); for (const i of skin) { const q = i / 4, k = ((Math.floor(q / 512) >> 4) * N + ((q % 512) >> 4)) * 4; for (let j = 0; j < 3; j++) a[k + j] += d[i + j] / 256; a[k + 3] += 1 / 256; }
  const R = 5, w = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / 2 / 1.62 ** 2)), sum = w.reduce((p, q) => p + q); for (const [sx, sy] of [[1, 0], [0, 1]]) { const o = new Float32Array(a.length); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let r = -R; r <= R; r++) { const u = x + sx * r, v = y + sy * r; if (u < 0 || v < 0 || u >= N || v >= N) continue; for (let j = 0; j < 4; j++) o[(y * N + x) * 4 + j] += a[(v * N + u) * 4 + j] * w[r + R] / sum; } a = o; }
  for (let y = 88; y < 498; y++) for (let x = 91; x < 422; x++) {
    const e = Math.max(0, Math.min(1, (1 - Math.hypot((x - 256) / 165, (y - 292) / 205)) / 0.3)) * 0.85; if (!e) continue; const u = (x - 7.5) / 16, v = (y - 7.5) / 16, U = Math.floor(u), V = Math.floor(v), fx = u - U, fy = v - V, p = (V * N + U) * 4, at = (j: number) => (a[p + j] * (1 - fx) + a[p + 4 + j] * fx) * (1 - fy) + (a[p + N * 4 + j] * (1 - fx) + a[p + N * 4 + 4 + j] * fx) * fy;
    const n = at(3) + 1e-3, m = e * Math.min(1, n / 0.12), k = [0, 1, 2].map((j) => Math.max(0.45, Math.min(3.2, T[j] * up / Math.max(12, at(j) / n)))), mean = (k[0] + k[1] + k[2]) / 3, i = (y * 512 + x) * 4, own = Math.max(0, Math.min(1, (d[i] / Math.max(1, d[i + 2]) - 1.05) / 0.2)) /* what is not the colour of skin keeps its colour */, t = [0, 1, 2].map((j) => d[i + j] * (1 + (mean * (1 - own) + Math.max(mean * 0.8, Math.min(mean * 1.22, k[j])) * own - 1) * m)), over = Math.max(1, t[0] / 250, t[1] / 250, t[2] / 250); for (let j = 0; j < 3; j++) d[i + j] = t[j] / over;
  }
  g.putImageData(im, 0, 0);
}
/** Two plain eyes, drawn where the eyes are (e: x and y of both, and of the nose, in the square). The face maker turns them into real ones; from a blot it can only make a blot. */
function sketch(c: OffscreenCanvas, e: number[]) {
  const g = c.getContext('2d', { willReadFrequently: true }) as OffscreenCanvasRenderingContext2D, turn = ((e[4] - (e[0] + e[2]) / 2) / (e[2] - e[0])), soft = sheet(512), low = sheet(18); low.g.drawImage(c, 0, 0, 18, 18); soft.g.filter = 'blur(6px)'; soft.g.drawImage(low.c, 0, 0, 512, 512); soft.g.filter = 'none';
  const two = [0, 1].map((i) => { const x = e[i * 2], y = e[i * 2 + 1], out = i ? 1 : -1, far = turn * out > 0, w = 66 * (1 + Math.abs(turn) * (far ? -0.85 : 0.2)), p = g.getImageData(Math.max(0, x - w * 0.3), Math.min(480, y + w * 0.45), Math.ceil(w * 0.6), Math.ceil(w * 0.3)).data, l: number[] = []; for (let q = 0; q < p.length; q += 4) l.push((p[q] + p[q + 1] + p[q + 2]) / 3); l.sort((a, b) => a - b); return { x, y, out, w, h: far ? 24.5 : 27, light: l[l.length >> 1] }; }), mean = (two[0].light + two[1].light) / 2;
  for (const { x, y, out, w, h, light } of two) {
    /* what was there goes: the skin around, without its spots */
    const m = sheet(512); m.g.setTransform(64, 0, 0, 44, x + out * 3, y + 4); const r = m.g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, '#000'); r.addColorStop(0.6, '#000'); r.addColorStop(1, '#0000'); m.g.fillStyle = r; m.g.fillRect(-1, -1, 2, 2); m.g.setTransform(1, 0, 0, 1, 0, 0); m.g.globalCompositeOperation = 'source-in'; m.g.drawImage(soft.c, 0, 0); g.drawImage(m.c, 0, 0);
    const L = Math.min(190, (light + mean) / 2 * 0.9), line = (u: number) => y - 0.07 * w * u * out, lid = new Path2D(), eye = new Path2D(); for (let i = 0; i <= 40; i++) { const u = i / 20 - 1, a = x + u * w / 2, b = line(u) - h * 0.55 * (1 - Math.abs(u) ** 2.2); if (i) { lid.lineTo(a, b); eye.lineTo(a, b); } else { lid.moveTo(a, b); eye.moveTo(a, b); } } for (let i = 40; i >= 0; i--) { const u = i / 20 - 1; eye.lineTo(x + u * w / 2, line(u) + h * 0.38 * (1 - u * u)); } eye.closePath();
    const spot = (X: number, Y: number, a: number, b: number, f: string) => { g.fillStyle = f; g.beginPath(); g.ellipse(X, Y, a, b, 0, 0, 7); g.fill(); }, rx = w * 0.23, ry = Math.max(rx, h * 0.5), Y = y - h * 0.04;
    g.save(); g.filter = 'blur(0.7px)'; g.clip(eye); g.fillStyle = `rgb(${L},${L * 0.93},${L * 0.9})`; g.fillRect(x - w, y - w, w * 2, w * 2); spot(x, Y, rx, ry, '#221610'); spot(x, Y + ry * 0.12, rx * 0.8, ry * 0.76, '#42281a'); spot(x, Y, rx * 0.45, ry * 0.45, '#0a0808'); spot(x - rx * 0.3, Y - ry * 0.3, rx * 0.17, rx * 0.17, '#dcdcdc'); const s = g.createLinearGradient(0, y - h * 0.55, 0, y - h * 0.1); s.addColorStop(0, '#0008'); s.addColorStop(1, '#0000'); g.fillStyle = s; g.fillRect(x - w, y - w, w * 2, w * 2); g.restore(); g.strokeStyle = '#181012'; g.lineWidth = h * 0.15; g.lineCap = 'round'; g.stroke(lid);
  }
}
/** Eyes, nose, mouth and skin of every face made whole by RestoreFormer++. A face is turned upright into a square, made anew and laid back with a soft edge. A small picture is enlarged first, if wanted, so that the new detail is not lost. */
async function whole(m: { pic: Blob; large: boolean; bad?: [number, number][] }) {
  const s = await sheetOf(m.pic), side = Math.max(s.c.width, s.c.height); say('ಮುಖ ಹುಡುಕುತ್ತಿದೆ…', 0.01); const found = (await faces(s.c)).filter((f) => Math.max(f[3], f[4]) >= 28).slice(0, 4); if (!found.length) throw new Error('noface');
  const net = await restorer().catch((e) => { throw /net|memory|alloc/i.test(String(e?.message)) ? e : new Error(`memory ${e?.message}`); }), M = 512 * 512, x = new Float32Array(3 * M), laid: { c: OffscreenCanvas; t: ReturnType<typeof onto> }[] = [];
  for (const [i, f] of found.entries()) {
    const t = onto(f.slice(5)), cut = sheet(512), poor = Math.hypot(f[7] - f[5], f[8] - f[6]) / side < 0.11; cut.g.setTransform(t.a, t.b, -t.b, t.a, t.e, t.f); if (poor && side > 1280) { /* enlarged before: the lines made up then, such as swirls in the eyes, are left out */ const z = 512 / side, l = sheet(Math.round(s.c.width * z), Math.round(s.c.height * z)); l.g.drawImage(s.c, 0, 0, l.c.width, l.c.height); cut.g.drawImage(l.c, 0, 0, s.c.width, s.c.height); } else cut.g.drawImage(s.c, 0, 0); cut.g.setTransform(1, 0, 0, 1, 0, 0);
    const was = sheet(16), now = sheet(16), mx = (f[5] + f[7]) / 2, my = (f[6] + f[8]) / 2, gap = Math.hypot(f[7] - f[5], f[8] - f[6]), e = [0, 2, 4].flatMap((j) => [t.a * f[5 + j] - t.b * f[6 + j] + t.e, t.b * f[5 + j] + t.a * f[6 + j] + t.f]);
    const anew = gap / side < 0.16 && !!m.bad?.some((q) => Math.hypot(q[0] - mx, q[1] - my) < gap * 0.6) && Math.abs((e[4] - (e[0] + e[2]) / 2) / (e[2] - e[0])) < 0.42, runs = poor || anew ? 2 : 1; if (poor || anew) evenSkin(cut.c); if (anew) sketch(cut.c, e); was.g.drawImage(cut.c, 0, 0, 16, 16);
    const im = cut.g.getImageData(0, 0, 512, 512), d = im.data; for (let q = 3; q < d.length; q += 4) if (d[q] < 255) { const v = d[q] / 255; for (let c = 1; c < 4; c++) d[q - c] = d[q - c] * v + 128 * (1 - v); }
    for (let r = 0; r < runs; r++) {
      say(`ಕಣ್ಣು, ಮೂಗು, ಬಾಯಿ ಸರಿಪಡಿಸುತ್ತಿದೆ: ಮುಖ ${i + 1} / ${found.length}${runs > 1 ? `, ಹಂತ ${r + 1} / 2` : ''}`, 0.35 + 0.25 * (i + r / runs) / found.length); if (poor) even(d, r ? 6 : 10); for (let q = 0; q < M; q++) for (let c = 0; c < 3; c++) x[c * M + q] = d[q * 4 + c] / 127.5 - 1;
      const o = (await (net as any).run({ input: T('float32', x, [1, 3, 512, 512]) }, [(net as any).outputNames[0]]))[(net as any).outputNames[0]], v = o.data as Float32Array; for (let q = 0; q < M; q++) { for (let c = 0; c < 3; c++) d[q * 4 + c] = (v[c * M + q] + 1) * 127.5; d[q * 4 + 3] = 255; } o.dispose?.();
    }
    /* the light and the colour of the face stay as they were */
    cut.g.putImageData(im, 0, 0); now.g.drawImage(cut.c, 0, 0, 16, 16); const tone = (k: { c: OffscreenCanvas }) => { const b = sheet(512); b.g.drawImage(k.c, 0, 0, 512, 512); return b.g.getImageData(0, 0, 512, 512).data; }, w = tone(was), n = tone(now);
    for (let q = 0; q < M; q++) { const r = Math.hypot((q % 512 - 256) / 205, (Math.floor(q / 512) - 275) / 225), a = Math.max(0, Math.min(1, (1 - r) / 0.3)); for (let c = 0; c < 3; c++) d[q * 4 + c] += (w[q * 4 + c] - n[q * 4 + c]) * (poor || anew ? 0.3 : 1); d[q * 4 + 3] = 255 * a * a * (3 - 2 * a); } cut.g.putImageData(im, 0, 0); laid.push({ c: cut.c, t });
  }
  await net.release(); const out = m.large && side <= 1280 ? await clear(s, 0.6) : s.c, k = out.width / s.c.width, g = out.getContext('2d') as OffscreenCanvasRenderingContext2D; g.imageSmoothingQuality = 'high';
  for (const { c, t } of laid) { const z = k / (t.a * t.a + t.b * t.b); g.setTransform(t.a * z, -t.b * z, t.b * z, t.a * z, -(t.a * t.e + t.b * t.f) * z, (t.b * t.e - t.a * t.f) * z); g.drawImage(c, 0, 0); } g.setTransform(1, 0, 0, 1, 0, 0); return done(out);
}
onmessage = async (e: MessageEvent) => { const m = e.data; try { if (m.t === 'get') { home = `${m.base}lib/paint/`; await download(m.small); postMessage({ t: 'ok' }); } else { await ready(m.base, m.on); postMessage({ t: 'ok', blob: m.t === 'clear' ? await done(await clear(await sheetOf(m.pic))) : m.t === 'whole' ? await whole(m) : m.small ? await paintSmall(m) : m.t === 'fix' ? await fix(m) : await paint(m) }); } } catch (x) { console.error(x); postMessage({ t: 'bad', why: String((x as Error)?.message || x) }); } };
