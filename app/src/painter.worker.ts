// The picture maker that runs inside this browser: SD-Turbo with ONNX Runtime Web, on the graphics card (WebGPU) or, slower, on the processor.
// Words -> text model -> three steps from noise to picture (UNet) -> pixels (VAE). Nothing that is written leaves the computer.
import { reader } from './clip';
import { FILES, KEPT, PART, SOURCE } from './painter';
type Sess = { run(f: Record<string, unknown>): Promise<Record<string, { data: Float32Array; dispose?(): void }>>; release(): Promise<void> };
const say = (text: string, part = 0) => postMessage({ t: 'say', text, part });
let ort: any, words: ReturnType<typeof reader> | undefined, unet: Sess | undefined, vae: Sess | undefined, tiny: Sess | undefined, on = '';

async function fetchPart(url: string, a: number, b: number, got: (n: number) => void): Promise<Uint8Array<ArrayBuffer>> {
  for (let go = 0; ; go++) { let n = 0; try { const r = await fetch(url, { headers: { Range: `bytes=${a}-${b - 1}` } }); if (r.status !== 206 || !r.body) throw new Error(`status ${r.status}`); const u = new Uint8Array(b - a), rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; u.set(value, n); n += value.length; got(value.length); } if (n !== u.length) throw new Error('short'); return u; } catch (e) { got(-n); if (go > 3) { console.error(e); throw new Error('net'); } await new Promise((r) => setTimeout(r, 1500 * (go + 1))); } }
}
/** files come in parts and every finished part is kept, so a stopped download goes on where it was */
async function download() {
  const box = await caches.open(KEPT), all = FILES.reduce((s, f) => s + f[1], 0); let have = 0, last = 0; const tell = (n: number) => { have += n; const now = Date.now(); if (now - last > 400 || have === all) { last = now; say(`AI ಕಡತ ಇಳಿಯುತ್ತಿದೆ: ${Math.round(have / 1e6)} / ${Math.round(all / 1e6)} MB`, have / all); } };
  const todo: (() => Promise<void>)[] = [];
  for (const [name, size] of FILES) for (let a = 0, i = 0; a < size; a += PART, i++) { const key = `${SOURCE}${name}?part=${i}`, b = Math.min(size, a + PART); if (await box.match(key)) { tell(b - a); continue; } todo.push(async () => { const u = await fetchPart(SOURCE + name, a, b, tell); try { await box.put(key, new Response(u)); } catch (e) { console.error(e); throw new Error('full'); } }); }
  await Promise.all([0, 1, 2].map(async () => { for (let f; (f = todo.shift());) await f(); }));
}
async function file(name: string) { const size = FILES.find((f) => f[0] === name)![1], u = new Uint8Array(size), box = await caches.open(KEPT); for (let a = 0, i = 0; a < size; a += PART, i++) { const r = await box.match(`${SOURCE}${name}?part=${i}`); if (!r) throw new Error('missing'); u.set(new Uint8Array(await r.arrayBuffer()), a); } return u; }
async function open(part: string): Promise<Sess> { return ort.InferenceSession.create(await file(`${part}/model.onnx`), { executionProviders: [on], externalData: [{ path: 'model.onnx.data', data: await file(`${part}/model.onnx.data`) }] }); }

/** the same number always gives the same noise */
function noise(seed: number) { let s = (seed >>> 0) || 1; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); }
const TIMES = [999, 666, 333], SIGMA = (() => { const o: number[] = []; let a = 1; for (let i = 0; i < 1000; i++) { const b = (Math.sqrt(0.00085) + (Math.sqrt(0.012) - Math.sqrt(0.00085)) * i / 999) ** 2; a *= 1 - b; o.push(Math.sqrt((1 - a) / a)); } return o; })();

async function paint(text: string, seed: number, base: string, want: string, quick: boolean) {
  if (!ort) { say('ಚಿತ್ರ ಮಾಡುವ engine ತೆರೆಯುತ್ತಿದೆ…'); ort = await import(/* @vite-ignore */ `${base}lib/paint/ort.webgpu.min.mjs`); ort.env.wasm.wasmPaths = `${base}lib/paint/`; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(8, navigator.hardwareConcurrency || 4) : 1; ort.env.logLevel = 'error'; }
  on = want; words ||= reader(await new Response((await fetch(`${base}lib/paint/clip-words.gz`)).body!.pipeThrough(new DecompressionStream('gzip'))).text());
  const T = (type: string, data: unknown, dims: number[]) => new ort.Tensor(type, data, dims);
  say('ಪದಗಳನ್ನು ಓದುತ್ತಿದೆ…', 0.05); const reads = await open('text_encoder'), hid = (await reads.run({ input_ids: T('int32', words.ids(text), [1, 77]) })).last_hidden_state, h = Float32Array.from(hid.data); hid.dispose?.(); await reads.release();
  if (!unet) { say('AI ಕಡತ ತೆರೆಯುತ್ತಿದೆ…', 0.15); unet = await open('unet'); }
  const rnd = noise(seed), N = 4 * 64 * 64, x = new Float32Array(N), at = [...TIMES.map((t) => SIGMA[t]), 0], first = Math.sqrt(at[0] ** 2 + 1); for (let i = 0; i < N; i++) x[i] = rnd() * first;
  for (let k = 0; k < TIMES.length; k++) {
    say(`ಚಿತ್ರ ಬಿಡಿಸುತ್ತಿದೆ: ಹಂತ ${k + 1} / ${TIMES.length}`, 0.3 + k * 0.18); const s = at[k], n = at[k + 1], q = Math.sqrt(s * s + 1), o = (await unet.run({ sample: T('float32', x.map((v) => v / q), [1, 4, 64, 64]), timestep: T('int64', BigInt64Array.from([BigInt(TIMES[k])]), [1]), encoder_hidden_states: T('float32', h, [1, 77, 1024]) })).out_sample, e = o.data, up = n ? Math.sqrt(n * n * (s * s - n * n) / (s * s)) : 0, down = Math.sqrt(n * n - up * up);
    for (let i = 0; i < N; i++) x[i] += (down - s) * e[i] + (up ? up * rnd() : 0); o.dispose?.();
  }
  say('ಬಣ್ಣ ತುಂಬುತ್ತಿದೆ…', 0.88); // the small decoder (TAESD) takes a second where the full one takes two minutes on a processor
  const pen = quick ? (tiny ||= await ort.InferenceSession.create(`${base}lib/paint/taesd-decoder.onnx`, { executionProviders: [on] }) as Sess) : (vae ||= await open('vae_decoder')), im = (await pen.run({ latent_sample: T('float32', quick ? x : x.map((v) => v / 0.18215), [1, 4, 64, 64]) })).sample, d = im.data, M = 512 * 512, px = new Uint8ClampedArray(M * 4); let low = 1, high = 0;
  for (let i = 0; i < M; i++) { for (let c = 0; c < 3; c++) { const v = d[c * M + i] / 2 + 0.5; if (v < low) low = v; if (v > high) high = v; px[i * 4 + c] = v * 255; } px[i * 4 + 3] = 255; } im.dispose?.(); if (!(high - low > 0.05)) throw new Error('blank');
  const c = new OffscreenCanvas(512, 512); c.getContext('2d')!.putImageData(new ImageData(px, 512, 512), 0, 0); return c.convertToBlob({ type: 'image/webp', quality: 0.95 });
}
onmessage = async (e: MessageEvent) => { const m = e.data; try { if (m.t === 'get') { await download(); postMessage({ t: 'ok' }); } else postMessage({ t: 'ok', blob: await paint(m.text, m.seed, m.base, m.on, m.quick) }); } catch (x) { console.error(x); postMessage({ t: 'bad', why: String((x as Error)?.message || x) }); } };
