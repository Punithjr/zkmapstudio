// Pictures made on this computer, without any service: the files are fetched once and kept in the browser. The work is done in painter.worker.ts.
export const KEPT = 'zkmap-painter-v1', PART = 32 * 1024 * 1024, SOURCE = 'https://huggingface.co/gizza-ai/sd-turbo-web/resolve/d2df2e40f2251622ec60053b0e9bfa8c64b7f14d/nof16q8/';
export const FILES: [string, number][] = [['text_encoder/model.onnx', 314756], ['text_encoder/model.onnx.data', 538550272], ['unet/model.onnx', 831774], ['unet/model.onnx.data', 993792000], ['vae_decoder/model.onnx', 120149], ['vae_decoder/model.onnx.data', 197950976]];
/** telephones and tablets do not have the memory for that one: they get a smaller model from this site (lib/paint/small), packed with gzip and cut in parts: [name, bytes packed, bytes open] */
export const SMALL: [string, number, number][] = [['words.model.onnx', 12274, 142156], ['words.model.onnx.data', 97453581, 123953920], ['draw.model.onnx', 27775, 326246], ['draw.model.onnx.data', 234701713, 316876800]], KEPT_SMALL = 'zkmap-painter-small-v1';
export const small = () => /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const list = () => (small() ? SMALL : FILES), box = () => (small() ? KEPT_SMALL : KEPT);
export const SIZE = list().reduce((s, f) => s + f[1], 0), GB = small() ? `${Math.round(SIZE / 1e6)} MB` : `${(SIZE / 1e9).toFixed(1)} GB`;
export async function card(): Promise<boolean> { try { const a = await (navigator as any).gpu?.requestAdapter({ powerPreference: 'high-performance' }); return !!a && a.limits.maxStorageBufferBindingSize >= 2 ** 27 && !(a.info?.isFallbackAdapter ?? a.isFallbackAdapter); } catch { return false; } }
export async function kept(): Promise<boolean> { try { if (!await caches.has(box())) return false; const n = (await (await caches.open(box())).keys()).length; return n === list().reduce((s, f) => s + Math.ceil(f[1] / PART), 0); } catch { return false; } }
export async function forget() { quit(); await caches.delete(box()); await caches.delete(KEPT_FACE); }
/** the worker, or a hidden page that has it: only on such a page may a program use every core of the processor (see lib/paint/sw.js) */
interface Hand { send(m: object): void; end(): void; got?: (d: any) => void }
let w: Hand | undefined;
export const quit = () => { w?.end(); w = undefined; };
function plain(): Hand { const k = new Worker(new URL('./painter.worker.ts', import.meta.url), { type: 'module' }), h: Hand = { send: (m) => k.postMessage(m), end: () => k.terminate() }; k.onmessage = (e) => h.got?.(e.data); k.onerror = (e) => { console.error(e.message); h.got?.({ t: 'bad', why: e.message || '' }); }; return h; }
async function room(): Promise<Hand> {
  const at = (f: string) => new URL(`lib/paint/${f}`, document.baseURI).href; let f: HTMLIFrameElement | undefined, h: Hand | undefined, hear = (_: MessageEvent) => {}; const end = () => { removeEventListener('message', hear); f?.remove(); };
  try {
    const go = (async () => { const r = await navigator.serviceWorker.register(at('sw.js'), { scope: at('') }), s = r.installing || r.waiting || r.active!; if (s.state !== 'activated') await new Promise<void>((ok, no) => { s.onstatechange = () => { if (s.state === 'activated') ok(); else if (s.state === 'redundant') no(new Error('sw')); }; }); f = document.createElement('iframe'); f.hidden = true; f.title = 'painter'; f.src = at('room.html');
      return new Promise<boolean>((ok) => { hear = (e) => { if (e.source !== f!.contentWindow || e.origin !== location.origin || !e.data?.room) return; if ('open' in e.data) ok(e.data.open); else h?.got?.(e.data.got); }; addEventListener('message', hear); document.body.append(f!); }); })();
    if (await Promise.race([go, new Promise<boolean>((ok) => { setTimeout(ok, 6000, false); })])) return h = { send: (m) => f!.contentWindow!.postMessage(m, location.origin), end };
  } catch (e) { console.info('one core only', e); } end(); return plain();
}
type Say = (text: string, part: number) => void;
const WHY: Record<string, string> = { net: 'AI ಕಡತ ಇಳಿಸಲಾಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಒತ್ತಿ, ಇಳಿದಷ್ಟು ಉಳಿದಿದೆ.', full: 'Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲಲಿಲ್ಲ. Disk ನಲ್ಲಿ ಜಾಗ ಮಾಡಿ ಮತ್ತೆ ಒತ್ತಿ.', missing: 'AI ಕಡತ ಪೂರ್ತಿ ಇಲ್ಲ. ಮತ್ತೆ ಇಳಿಸಿ.', large: 'ಈ ಚಿತ್ರ ಈಗಾಗಲೇ ದೊಡ್ಡದು, ಸ್ಪಷ್ಟವಾಗಿದೆ.', noface: 'ಈ ಚಿತ್ರದಲ್ಲಿ ಸರಿಪಡಿಸಬೇಕಾದ ಮುಖ ಸಿಗಲಿಲ್ಲ.', scraps: 'ಈ ಸಾಧನದ graphics card ತಪ್ಪು ಚಿತ್ರ ಕೊಟ್ಟಿತು. "Processor" ಆಯ್ಕೆಮಾಡಿ ಪ್ರಯತ್ನಿಸಿ.', blank: 'ಈ computer ನಲ್ಲಿ ಚಿತ್ರ ಖಾಲಿ ಬಂತು. "Processor" ಆಯ್ಕೆಮಾಡಿ ಪ್ರಯತ್ನಿಸಿ.' };
export const NOFACE = WHY.noface, BUSY = 'ಈಗ ಇನ್ನೊಂದು ಚಿತ್ರದ ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಪ್ರಯತ್ನಿಸಿ.';
let work = false;
/** one piece of work at a time: there is one worker, and memory for one model */
async function ask(m: object, say: Say, signal: AbortSignal): Promise<Blob | undefined> { if (work) throw new Error(BUSY); work = true; try { return await tell(m, say, signal); } finally { work = false; } }
function tell(m: object, say: Say, signal: AbortSignal): Promise<Blob | undefined> {
  return new Promise((ok, no) => {
    const stop = () => { quit(); no(new DOMException('stop', 'AbortError')); }; if (signal.aborted) return stop(); signal.addEventListener('abort', stop, { once: true });
    const bad = (why: string) => { signal.removeEventListener('abort', stop); quit(); no(new Error(WHY[why] || (/memory|alloc|lost|buffer/i.test(why) ? 'ಈ ಸಾಧನದ memory ಸಾಲಲಿಲ್ಲ. ಬೇರೆ app ಮತ್ತು tab ಗಳನ್ನು ಮುಚ್ಚಿ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ AI Horde ಆಯ್ಕೆಮಾಡಿ.' : 'ಈ ಸಾಧನದಲ್ಲಿ ಚಿತ್ರ ತಯಾರಾಗಲಿಲ್ಲ. ಬೇರೆ ಆಯ್ಕೆ ಪ್ರಯತ್ನಿಸಿ.'))); };
    void (async () => { if (!w) { const h = await room(); if (signal.aborted) { h.end(); return; } w = h; }
    w.got = (d) => { if (d.t === 'say') say(d.text, d.part); else if (d.t === 'bad') bad(d.why); else { signal.removeEventListener('abort', stop); ok(d.blob); } }; w.send(m); })();
  });
}
export async function get(say: Say, signal: AbortSignal) { await navigator.storage?.persist?.().catch(() => false); const e = await navigator.storage?.estimate?.().catch(() => undefined); if (e?.quota && e.quota - (e.usage || 0) < SIZE && !await caches.has(box())) throw new Error(WHY.full); await ask({ t: 'get', small: small(), base: new URL('.', document.baseURI).href }, say, signal); quit(); }
/** A graphics card can fail in ways that no program can catch: the whole page closes. So a note is left while it works; if the note is still there next time, the processor is used. */
const NOTE = 'zkmap-img-card', note = (v?: string) => { try { if (v === undefined) return localStorage.getItem(NOTE) || ''; if (v) localStorage.setItem(NOTE, v); else localStorage.removeItem(NOTE); } catch { /* private mode */ } return ''; };
/** On a telephone the card shares the memory and the small model takes about 2 GB there, so with less than 8 GB it is used only when chosen. */
export const roomy = () => !small() || ((navigator as any).deviceMemory || 0) >= 8;
export const cardFailed = () => !!note();
/** is there a card, is there memory for it, and did it do its work the last time? */
export const usable = async () => !note() && roomy() && await card();
/* closing the page is not a failure; when the page breaks down, this is not called */
if (typeof window !== 'undefined') addEventListener('pagehide', () => { if (note() === 'busy') note(''); });
export interface Job { text?: string; pic?: Blob; face: string; seed: number; gpu: boolean; quick: boolean }
/** a new picture from `text`, or the faces of `pic` drawn again; `face` says what the faces are like, empty leaves them alone */
export async function paint(j: Job, say: Say, signal: AbortSignal): Promise<Blob> { if (!await kept()) throw new Error('ಮೊದಲು "AI ಕಡತ ಇಳಿಸಿ" ಒತ್ತಿ. ಒಮ್ಮೆ ಮಾತ್ರ ಸಾಕು.'); if (j.gpu) note('busy'); let done = false; try { const o = (await ask({ t: j.pic ? 'fix' : 'paint', ...j, base: new URL('.', document.baseURI).href, small: small(), on: j.gpu ? 'webgpu' : 'wasm' }, say, signal))!; if (small()) quit(); /* a telephone needs the memory back */ done = true; return o; } catch (e) { if ((e as Error).name === 'AbortError' || [WHY.noface, WHY.missing, BUSY].includes((e as Error).message)) done = true; throw e; } finally { if (j.gpu) note(done ? '' : 'failed'); } }
/** the face maker (lib/paint/face), 74 MB, fetched once at its first use */
export const FACE = 74375477, KEPT_FACE = 'zkmap-face-v1';
export const faceKept = async () => { try { return await caches.has(KEPT_FACE) && (await (await caches.open(KEPT_FACE)).keys()).length === Math.ceil(FACE / PART); } catch { return false; } };
/** eyes, nose and mouth of every face made whole; with `large` the picture also comes out larger and sharper. For a picture of any service. */
export async function whole(pic: Blob, large: boolean, say: Say, signal: AbortSignal, bad: [number, number][] = []): Promise<Blob> { const o = (await ask({ t: 'whole', pic, large, bad, base: new URL('.', document.baseURI).href, on: 'wasm' }, say, signal))!; if (small()) quit(); return o; }
/** the picture larger and sharper; needs only one small file of this site, so it works for a picture of any service */
export const LARGE = 1280;
export async function clear(pic: Blob, say: Say, signal: AbortSignal): Promise<Blob> { const o = (await ask({ t: 'clear', pic, base: new URL('.', document.baseURI).href, on: 'wasm' }, say, signal))!; if (small()) quit(); return o; }
