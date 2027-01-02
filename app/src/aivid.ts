// A picture comes alive: the people in it really move. Three open video models, each on its maker's or the community's free
// computer at Hugging Face (a "Space"). Nothing is paid; Hugging Face gives everybody some computer time a day, a free account gets more.
// The Spaces speak the queue of Gradio: upload the picture, join the line, listen until the video is there.
import { refused, setSetting, setting } from './imagine';
export type Maker = 'wan' | 'ltx' | 'ltxv';
interface Ask { words: string; secs: number; seed: number; shape: string; /** keep the sound that the AI made up */ noise?: boolean }
interface One { t: string; about: string; space: string; root: string; api: string; /** longest video, seconds */ most: number; sound: boolean; size: Record<string, [number, number]>; data: (pic: unknown, a: Ask, w: number, h: number) => unknown[] }
const BAD = 'static, still picture, blurry, low quality, subtitles, text, watermark, deformed face, extra fingers, extra limbs, extra people, morphing, flicker, nudity';
export const MAKERS: Record<Maker, One> = {
  wan: { t: 'Wan 2.2', about: 'ಚಲನೆ ಸಹಜ, 5 ಸೆಕೆಂಡ್ ವರೆಗೆ, ಶಬ್ದ ಇಲ್ಲ', space: 'zerogpu-aoti/wan2-2-fp8da-aoti-faster', root: 'https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space', api: 'generate_video', most: 5, sound: false, size: { '16:9': [832, 468], '9:16': [468, 832], '1:1': [640, 640] }, data: (p, a) => [p, a.words, 4, BAD, a.secs, 1, 1, a.seed, false] },
  ltx: { t: 'LTX-2.3', about: 'ಬಾಯಿ, ಮುಖ ಚೆನ್ನಾಗಿ ಆಡುತ್ತದೆ, 8 ಸೆಕೆಂಡ್ ವರೆಗೆ', space: 'Lightricks/LTX-2-3', root: 'https://lightricks-ltx-2-3.hf.space', api: 'generate_video', most: 8, sound: true, size: { '16:9': [1024, 576], '9:16': [576, 1024], '1:1': [768, 768] }, data: (p, a, w, h) => [p, a.words, a.secs, false, a.seed, false, h, w] },
  ltxv: { t: 'LTX-Video', about: '8 ಸೆಕೆಂಡ್ ವರೆಗೆ, ಶಬ್ದ ಇಲ್ಲ, ಉಚಿತ ಪಾಲು ಹೆಚ್ಚು ಬಳಸುತ್ತದೆ', space: 'Lightricks/ltx-video-distilled', root: 'https://lightricks-ltx-video-distilled.hf.space', api: 'image_to_video', most: 8, sound: false, size: { '16:9': [896, 512], '9:16': [512, 896], '1:1': [704, 704] }, data: (p, a, w, h) => [a.words, BAD, p, null, h, w, 'image-to-video', a.secs, 9, a.seed, false, 1, true] },
};
export const ORDER: Maker[] = ['wan', 'ltx', 'ltxv'], token = () => setting('hf'), setToken = (k: string) => setSetting('hf', k.trim());
export interface Clip { blob: Blob; by: string; secs: number }
/** quota: no free time left; another model may still have some, so the next one is tried all the same */
export class Trouble extends Error { constructor(m: string, public quota = false) { super(m); } }
type Say = (s: string, part: number) => void;
const stop = () => new DOMException('stop', 'AbortError'), mins = (s: number) => (s < 60 ? `${Math.ceil(s)} ಸೆಕೆಂಡ್` : s < 3600 ? `${Math.ceil(s / 60)} ನಿಮಿಷ` : `${Math.floor(s / 3600)} ಗಂಟೆ ${Math.ceil((s % 3600) / 60)} ನಿಮಿಷ`);
const auth = (): Record<string, string> => (token() ? { Authorization: `Bearer ${token()}` } : {});
/** what a Space says, in Kannada */
export function plain(t: string, name: string): Trouble {
  if (/quota|daily.*limit|ZeroGPU.*(exceed|limit)/i.test(t)) { const m = t.match(/(?:(\d+) days?, )?(\d+):(\d\d):(\d\d)/), left = m ? (+(m[1] || 0) * 24 + +m[2]) * 3600 + +m[3] * 60 + +m[4] : 0; return new Trouble(`ಉಚಿತ ಪಾಲು ಮುಗಿದಿದೆ.${left ? ` ${mins(left)} ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.` : ' ಕೆಲವು ಗಂಟೆಗಳ ನಂತರ ಅಥವಾ ನಾಳೆ ಪ್ರಯತ್ನಿಸಿ.'}${token() ? '' : ' Hugging Face ಉಚಿತ ಖಾತೆಯ token ಹಾಕಿದರೆ ಹೆಚ್ಚು ಪಾಲು ಸಿಗುತ್ತದೆ.'}`, true); }
  if (/no GPU|GPU.*(unavailable|not available)|queue is full|too busy/i.test(t)) return new Trouble(`${name} ಈಗ ತುಂಬಾ busy. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.`); return new Trouble(`${name} ಈ ವಿಡಿಯೋ ಮಾಡಲಿಲ್ಲ.${t ? ` ಅದು ಹೇಳಿದ್ದು: "${t.replace(/<[^>]*>/g, '').slice(0, 140)}"` : ''}`);
}
/** the picture in the shape of the video; what is cut off is at the sides, or below, since faces are above */
async function fit(pic: Blob, w: number, h: number): Promise<Blob> { const b = await createImageBitmap(pic), c = document.createElement('canvas'), k = Math.max(w / b.width, h / b.height); c.width = w; c.height = h; const g = c.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.drawImage(b, (w - b.width * k) / 2, (h - b.height * k) * 0.3, b.width * k, b.height * k); b.close(); return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('blob'))), 'image/jpeg', 0.94)); }
async function ask(url: string, name: string, o: RequestInit): Promise<Response> { let r: Response; try { r = await fetch(url, o); } catch (e) { if ((e as Error).name === 'AbortError') throw e; throw new Trouble(`${name} ಸಿಗಲಿಲ್ಲ. Internet ನೋಡಿ, ಅಥವಾ ಬೇರೆ AI ಆರಿಸಿ.`); } if (r.ok) return r; if (r.status === 401 || r.status === 403) throw new Trouble(token() ? 'Hugging Face token ಸರಿಯಿಲ್ಲ. ಅದನ್ನು ಅಳಿಸಿ ಅಥವಾ ಮತ್ತೆ ಹಾಕಿ.' : `${name} ಒಪ್ಪಲಿಲ್ಲ.`); if (r.status >= 500 || r.status === 404) throw new Trouble(`${name} ಈಗ ನಿಂತಿದೆ. ಬೇರೆ AI ಆರಿಸಿ ಅಥವಾ ಆಮೇಲೆ ಪ್ರಯತ್ನಿಸಿ.`); throw plain(await r.text().catch(() => ''), name); }
/** the messages of the line, one by one, until the sender stops */
async function* listen(r: Response): AsyncGenerator<any> { const rd = r.body!.getReader(), d = new TextDecoder(); let s = ''; try { for (;;) { const { value, done } = await rd.read(); if (done) return; s += d.decode(value, { stream: true }); let i; while ((i = s.search(/\r?\n\r?\n/)) >= 0) { const part = s.slice(0, i); s = s.slice(i).replace(/^\r?\n\r?\n/, ''); const t = part.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).join('\n'); if (t) try { yield JSON.parse(t); } catch { /* a sign of life only */ } } } } finally { rd.cancel().catch(() => {}); } }
/** one piece of work at a Space: a file goes up if there is one, the work waits in the line, the file that was made comes back */
export async function space(m: { t: string; root: string; api: string; does: string; slow: number }, pic: Blob | null, data: (file: unknown) => unknown[], say: Say, signal: AbortSignal): Promise<Blob> {
  const N = m.t; say(`${N} ತೆರೆಯುತ್ತಿದೆ…`, 0.01);
  const r0 = await ask(`${m.root}/config`, N, { signal, headers: auth() }), cfg = await r0.json().catch(() => null), twin = r0.headers.get('x-proxied-replica')?.split('-').pop() || '', fn = cfg?.dependencies?.find((d: any) => d.api_name === m.api); if (!fn) throw new Trouble(`${N} ಬದಲಾಗಿದೆ, ಈಗ ಬಳಸಲು ಆಗುವುದಿಲ್ಲ. ಬೇರೆ AI ಆರಿಸಿ.`);
  /* a busy Space runs on several computers: the picture, the line and the video must be on the same one */
  const base = m.root + (/^\w+$/.test(twin) ? `/--replicas/${twin}` : '') + (cfg.api_prefix ?? '/gradio_api'), session_hash = Math.random().toString(36).slice(2, 13); let file: unknown = null;
  if (pic) { const f = new FormData(); f.append('files', pic, 'picture.jpg'); say(`${N} ಗೆ ಚಿತ್ರ ಕಳುಹಿಸುತ್ತಿದೆ…`, 0.03); const [path] = await (await ask(`${base}/upload`, N, { method: 'POST', body: f, signal, headers: auth() })).json(); file = { path, orig_name: 'picture.jpg', mime_type: 'image/jpeg', meta: { _type: 'gradio.FileData' } }; }
  const { event_id } = await (await ask(`${base}/queue/join`, N, { method: 'POST', signal, headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ data: data(file), fn_index: fn.id, session_hash, event_data: null, trigger_id: null }) })).json(), t0 = Date.now(); let on = 0, done = false, line = '';
  const clock = setInterval(() => { if (!signal.aborted) say(on ? `${N} ${m.does} ಮಾಡುತ್ತಿದೆ: ${mins((Date.now() - on) / 1000)} ಆಯಿತು` : `${N}: ${line || 'ಸರತಿಯಲ್ಲಿದೆ'} (${mins((Date.now() - t0) / 1000)} ಆಯಿತು)`, on ? Math.min(0.9, 0.15 + (Date.now() - on) / m.slow) : 0.08); }, 1000);
  try {
    const r = await ask(`${base}/queue/data?session_hash=${session_hash}`, N, { signal, headers: { Accept: 'text/event-stream', ...auth() } });
    for await (const e of listen(r)) {
      if (signal.aborted) throw stop(); if (e.msg === 'estimation') line = e.rank != null ? `ಸರತಿಯಲ್ಲಿ ${e.rank + 1} ನೇ ಜಾಗ` : ''; if (e.msg === 'process_starts') on = Date.now(); if (e.msg === 'unexpected_error' || (e.msg === 'log' && e.level === 'error')) throw plain(String(e.message || e.log || ''), N);
      if (e.msg === 'process_completed') { done = true; const o = e.output?.data?.[0], v = o?.video || o; if (!e.success || !v?.path) throw plain(String(e.output?.error || e.title || ''), N); clearInterval(clock); say(`${N} ಮಾಡಿದ ${m.does} ಇಳಿಯುತ್ತಿದೆ…`, 0.95); return await (await ask(`${base}/file=${v.path}`, N, { signal, headers: auth() })).blob(); }
    }
    throw new Trouble(`${N} ಮಧ್ಯದಲ್ಲಿ ನಿಂತಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`);
  } catch (e) { if (signal.aborted) throw stop(); if (e instanceof TypeError) throw new Trouble(`${N} ಜೊತೆ ಸಂಪರ್ಕ ತಪ್ಪಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); throw e; } finally { clearInterval(clock); if (!done) void fetch(`${base}/cancel`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ session_hash, fn_index: fn.id, event_id }) }).catch(() => {}); }
}
async function one(id: Maker, pic: Blob, a: Ask, say: Say, signal: AbortSignal): Promise<Clip> {
  const m = MAKERS[id], [w, h] = m.size[a.shape] || m.size['16:9'], secs = Math.min(m.most, a.secs), b = await space({ ...m, does: 'ವಿಡಿಯೋ', slow: 150e3 }, await fit(pic, w, h), (f) => m.data(f, { ...a, secs }, w, h), say, signal);
  const blob = new Blob([m.sound && !a.noise ? mute(new Uint8Array(await b.arrayBuffer())) as BlobPart : b], { type: 'video/mp4' }); return { blob, by: m.t, secs: await check(blob, m.t) };
}
/** takes the sound out of an MP4 without touching the pictures: the box of each sound track is renamed to "free", which every player steps over.
 *  The video AI knows no Kannada; the speech it makes up is only babble. */
export function mute(u: Uint8Array): Uint8Array {
  const d = new DataView(u.buffer, u.byteOffset, u.length), name = (p: number) => String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]);
  const boxes = (from: number, to: number) => { const l: [string, number, number][] = []; for (let p = from; p + 8 <= to;) { let n = d.getUint32(p); if (n === 1) n = Number(d.getBigUint64(p + 8)); if (n === 0) n = to - p; if (n < 8 || p + n > to) break; l.push([name(p), p, p + n]); p += n; } return l; };
  for (const [k, a, b] of boxes(0, u.length)) if (k === 'moov') for (const [t, c, e] of boxes(a + 8, b)) if (t === 'trak') for (const [q, f, g] of boxes(c + 8, e)) if (q === 'mdia') for (const [r, h] of boxes(f + 8, g)) if (r === 'hdlr' && String.fromCharCode(...u.subarray(h + 16, h + 20)) === 'soun') u.set([102, 114, 101, 101], c + 4);
  return u;
}
/** a video that does not open is no success */
async function check(b: Blob, N: string): Promise<number> { const v = document.createElement('video'), u = URL.createObjectURL(b); v.muted = true; v.preload = 'metadata'; try { const s = await new Promise<number>((ok, no) => { const t = setTimeout(() => no(new Error('slow')), 20000); v.onloadedmetadata = () => { clearTimeout(t); ok(v.videoWidth ? v.duration : 0); }; v.onerror = () => { clearTimeout(t); no(new Error('open')); }; v.src = u; }); if (!(s > 0.2)) throw new Error('empty'); return s; } catch { throw new Trouble(`${N} ಕಳುಹಿಸಿದ ವಿಡಿಯೋ ತೆರೆಯಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); } finally { v.removeAttribute('src'); URL.revokeObjectURL(u); } }
/** the chosen one; with `others`, the next one takes over when it cannot */
export async function animate(id: Maker, others: boolean, pic: Blob, a: Ask, say: Say, signal: AbortSignal): Promise<Clip> {
  if (refused(a.words)) throw new Trouble('ಇಂತಹ ವಿಡಿಯೋ ಇಲ್ಲಿ ಮಾಡಲಾಗುವುದಿಲ್ಲ.'); let first: Trouble | undefined; for (const k of [id, ...(others ? ORDER.filter((x) => x !== id) : [])]) { try { return await one(k, pic, a, say, signal); } catch (e) { if (signal.aborted || (e as Error).name === 'AbortError') throw stop(); console.warn('ai video', k, e); if (!(e instanceof Trouble)) throw e; first ||= e; } } throw first!;
}
