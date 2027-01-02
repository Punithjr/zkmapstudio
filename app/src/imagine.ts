// Pictures from words. AI Horde is free and needs no key: volunteers' computers make the picture (aihorde.net).
// Pollinations and an own server speak the image API of OpenAI and use the person's own key, which stays in this browser.
import * as P from './painter';
export type Service = 'self' | 'horde' | 'pollen' | 'own';
export const SERVICES: Record<Service, string> = { self: 'ಈ ಸಾಧನದಲ್ಲೇ (ಸೇವೆ ಬೇಡ)', horde: 'AI Horde (ಉಚಿತ, ಸರತಿ ಇದೆ)', pollen: 'Pollinations (ನಿಮ್ಮ key)', own: 'ನನ್ನ server (OpenAI ತರದ API)' };
export const SHAPES: Record<string, [string, number, number]> = { '16:9': ['ಅಗಲ 16:9', 1344, 768], '9:16': ['Reels 9:16', 768, 1344], '1:1': ['ಚೌಕ 1:1', 1024, 1024], '4:3': ['4:3', 1152, 832] };
/** name, words put before the picture's own words, models of AI Horde that suit it (all of the SDXL family, so one set of numbers fits) */
export const LOOKS: Record<string, [string, string, string[]]> = {
  anim: ['3D cartoon film', '3D animated feature film still, 3D render, stylised characters, large expressive eyes, fine hair strands, warm light on faces, coloured rim light, glowing bokeh, shallow depth of field', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  glow: ['3D cartoon, ಬಣ್ಣದ ಬೆಳಕು', '3D animated feature film still, 3D render, stylised characters, large expressive eyes, fine hair strands, warm coral light on faces, cool blue background, glowing bokeh, shallow depth of field', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  real: ['ನೈಜ ಸಿನಿಮಾ', 'photorealistic cinematic film still, natural skin, detailed fabric, dramatic side light, shallow depth of field, 35mm lens', ['AlbedoBase XL (SDXL)', 'SDXL 1.0', 'ICBINP XL']],
  anime: ['Anime', 'anime film screenshot, clean line art, painted background, vivid colours', ['AAM XL', 'AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  paint: ['ಚಿತ್ರಕಲೆ', 'oil painting, visible brush strokes, rich colours, classical Indian composition', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  water: ['ಜಲವರ್ಣ', 'soft watercolour illustration on paper, gentle colours, picture book', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  comic: ['Comic', 'comic book panel, bold ink outlines, flat colours, halftone shading', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
  poster: ['ಸಿನಿಮಾ poster', 'epic movie poster artwork, dramatic light, strong central composition, no lettering', ['AlbedoBase XL (SDXL)', 'SDXL 1.0']],
};
/** The owner wants every new picture in one look, so only this one is offered, and only the services that can draw it. The others stay in the code: older pictures name them, and they can be offered again here. */
export const LOOK = 'anim', OFFERED: Service[] = ['horde', 'pollen', 'own'];
export const services = () => Object.fromEntries(OFFERED.map((k) => [k, SERVICES[k]])), chosen = (): Service => { const s = setting('service') as Service; return OFFERED.includes(s) ? s : 'horde'; };
/** ready descriptions: name, what it is in Kannada, the words, look and shape. Short, because the small models read only the first 75 or so words */
export const IDEAS: Record<string, [string, string, string, string, string]> = {
  snow: ['ಹಿಮದಲ್ಲಿ ಪ್ರೇಮಿಗಳು', 'ರಾತ್ರಿ ಬೀಳುವ ಹಿಮದಲ್ಲಿ ಯುವತಿ ತನ್ನ ಪ್ರಿಯಕರನ ಮುಖವನ್ನು ಎರಡೂ ಕೈಗಳಿಂದ ಹಿಡಿದು ನಗುತ್ತಿದ್ದಾಳೆ', 'close-up side view of a young woman and a young man in love, face to face in falling snow at night, the woman with long brown hair, earrings, cream coat and red scarf holds his face in her hands, the man with blond hair, short beard and navy coat smiles at her, snowy street lamps behind', 'anim', '9:16'],
  himalaya: ['ಹಿಮಾಲಯದಲ್ಲಿ ಭಾರತೀಯ ಜೋಡಿ', 'ಹಿಮಾಲಯದ ಹಿಮದಲ್ಲಿ ಭಾರತೀಯ ಜೋಡಿ ಒಬ್ಬರನ್ನೊಬ್ಬರು ನೋಡಿ ನಗುತ್ತಿದ್ದಾರೆ', 'close-up side view, romantic young adult Indian couple in falling snow at dusk, she gently holds his face in her hands, smiling eye to eye, she has a long black braid, small red bindi, maroon shawl, he has black hair, short beard, grey wool coat, Himalayan peaks and warm village lights behind', 'anim', '9:16'],
};
export const FLUX = 'Flux.1-Schnell fp8 (Compact)', NOT = 'text, letters, watermark, signature, blurry, low quality, deformed face, extra fingers, extra limbs, nudity';
const HORDE = 'https://aihorde.net/api/v2', POLLEN = 'https://gen.pollinations.ai', AGENT = { 'Client-Agent': 'zkmap-studio:1:github.com' };
const get = (k: string) => { try { return localStorage.getItem(`zkmap-img-${k}`) || ''; } catch { return ''; } }, put = (k: string, v: string) => { try { if (v) localStorage.setItem(`zkmap-img-${k}`, v); else localStorage.removeItem(`zkmap-img-${k}`); } catch { /* private mode */ } };
export const setting = get, setSetting = put, ready = (s: Service) => (s === 'self' || s === 'horde' ? true : s === 'pollen' ? !!get('pollen') : !!get('url'));

export interface Shot { id: string; words: string; look: string; service: Service; model: string; seed: number; w: number; h: number; at: number }
export interface Ask { words: string; look: string; shape: string; seed: number; service: Service; model: string; faces?: boolean; eyes?: boolean; clear?: boolean }
type Say = (text: string) => void;
const KEEP = 'zkmap-images-v1';
export const shots = (): Shot[] => { try { const l = JSON.parse(localStorage.getItem(KEEP) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.id && typeof x.words === 'string') : []; } catch { return []; } };
export const keep = (l: Shot[]) => { try { localStorage.setItem(KEEP, JSON.stringify(l)); dispatchEvent(new Event('zkmap-images')); return true; } catch { return false; } };
export const slot = (id: string) => `im:${id}`;

/** no pictures of this kind are asked for here */
export const refused = (t: string) => /\b(nude|nudes|nudity|naked|nsfw|sex|sexy|sexual|porn\w*|erotic\w*|hentai|topless|lingerie|undress\w*)\b|ನಗ್ನ|ಬೆತ್ತಲೆ|ಅಶ್ಲೀಲ|ಲೈಂಗಿಕ/i.test(t);
export const full = (a: Pick<Ask, 'words' | 'look'>) => `${LOOKS[a.look]?.[1] || LOOKS.anim[1]}. ${a.words.trim()}`;

const stopped = () => new DOMException('stop', 'AbortError');
const rest = (ms: number, signal: AbortSignal) => new Promise<void>((ok, no) => { if (signal.aborted) return no(stopped()); const off = () => { clearTimeout(t); no(stopped()); }, t = setTimeout(() => { signal.removeEventListener('abort', off); ok(); }, ms); signal.addEventListener('abort', off, { once: true }); });
class Bad extends Error { constructor(m: string, public status = 0, public code = '') { super(m); } }
async function call(url: string, name: string, o: RequestInit): Promise<any> {
  let r: Response; try { r = await fetch(url, o); } catch (e) { if ((e as Error).name === 'AbortError') throw e; throw new Bad(`${name} ಸಿಗಲಿಲ್ಲ. Internet ಅಥವಾ ವಿಳಾಸ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); }
  const j = await r.json().catch(() => null); if (r.ok) { if (!j) throw new Bad(`${name} ಕೊಟ್ಟ ಉತ್ತರ ಅರ್ಥವಾಗಲಿಲ್ಲ.`, r.status); return j; }
  const s = r.status, code = String(j?.rc || j?.error?.code || ''), m = String(j?.message || j?.error?.message || (typeof j?.error === 'string' ? j.error : '')).slice(0, 200);
  throw new Bad(s === 401 ? `${name} key ಸರಿಯಿಲ್ಲ. ಮತ್ತೆ copy ಮಾಡಿ ಹಾಕಿ.` : s === 402 ? `${name} ನಲ್ಲಿ ನಿಮ್ಮ ಉಚಿತ ಪಾಲು ಮುಗಿದಿದೆ. "AI Horde" ಆಯ್ಕೆಮಾಡಿ.` : code === 'CorruptPrompt' ? 'ಈ ಪದಗಳನ್ನು ಸೇವೆ ಒಪ್ಪಲಿಲ್ಲ. ಬೇರೆ ರೀತಿ ಬರೆಯಿರಿ.' : code === 'KudosUpfront' ? 'ಈಗ ಸೇವೆ ತುಂಬಾ busy, ಇಷ್ಟು ದೊಡ್ಡ ಚಿತ್ರ ಉಚಿತವಾಗಿ ಕೊಡುತ್ತಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.' : s === 429 ? 'ಒಮ್ಮೆಲೇ ಹೆಚ್ಚು ಕೋರಿಕೆ ಹೋಗಿದೆ. ಒಂದು ನಿಮಿಷ ಬಿಟ್ಟು ಪ್ರಯತ್ನಿಸಿ.' : s === 404 ? `${name}: ಈ ಕೋರಿಕೆ ಅಥವಾ model ಸಿಗಲಿಲ್ಲ.` : s >= 500 ? `${name} ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.` : `${name} ತಪ್ಪು ${s}: ${m}`, s, code);
}
/** the answer is a link or the picture itself; only a picture that really opens is taken */
async function blobOf(img: string, name: string, signal: AbortSignal): Promise<{ blob: Blob; w: number; h: number }> {
  let blob: Blob; if (/^https?:/.test(img)) { try { const r = await fetch(img, { signal }); if (!r.ok) throw new Error(String(r.status)); blob = await r.blob(); } catch (e) { if ((e as Error).name === 'AbortError') throw e; throw new Bad(`${name} ಮಾಡಿದ ಚಿತ್ರವನ್ನು ಇಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); } }
  else { const s = atob(img.replace(/^data:[^,]*,/, '')), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); blob = new Blob([u], { type: u[0] === 0x89 ? 'image/png' : u[0] === 0xff ? 'image/jpeg' : 'image/webp' }); }
  try { const b = await createImageBitmap(blob), o = { blob, w: b.width, h: b.height }; b.close(); return o; } catch { throw new Bad(`${name} ಕಳುಹಿಸಿದ ಚಿತ್ರ ತೆರೆಯಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); }
}
const mins = (s: number) => (s < 60 ? `${s} ಸೆಕೆಂಡ್` : `${Math.floor(s / 60)} ನಿಮಿಷ ${s % 60} ಸೆಕೆಂಡ್`);
/** a 3D picture should not come out as a drawing */
const ALONE = ', twins, clones, two girls, two boys, two women, two men, extra people, crowd, human with animal ears';
const FLAT = ', 2d drawing, flat colours, ink outlines, line art, sketch, painting';
/** pictures still in the line of AI Horde: kept, so that a reload does not lose them */
export interface Wait { id: string; words: string; look: string; shape: string; seed: number; beat?: string; at: number }
export const waiting = (): Wait[] => { try { const l = JSON.parse(get('wait') || '[]'); return Array.isArray(l) ? l.filter((x) => typeof x?.id === 'string' && Date.now() - x.at < 3600e3) : []; } catch { return []; } };
const drop = (id: string) => { const l = waiting().filter((x) => x.id !== id); put('wait', l.length ? JSON.stringify(l) : ''); };
export type Made = { /** what did not work, although there is a picture */ note?: string; id?: string; blob: Blob; w: number; h: number; model: string };

async function horde(a: Ask, say: Say, signal: AbortSignal, beat?: string, old?: Wait): Promise<Made> {
  const N = 'AI Horde', [, w, h] = SHAPES[a.shape] || SHAPES['16:9'], flux = a.model === FLUX, own = flux ? [FLUX] : (LOOKS[a.look] || LOOKS.anim)[2], head = { ...AGENT, apikey: get('horde') || '0000000000', 'Content-Type': 'application/json' };
  let id = old?.id || '';
  if (!id) { say('ಸೇವೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…');
  const live = (await call(`${HORDE}/status/models?type=image&model_state=known`, N, { headers: AGENT, signal })) as { name: string; count: number }[], on = own.filter((n) => live.some((m) => m.name === n && m.count > 0)); if (!on.length) throw new Bad('ಈ ಶೈಲಿಯ ಚಿತ್ರ ಮಾಡುವ computer ಈಗ ಯಾವುದೂ ಇಲ್ಲ. ಬೇರೆ ಶೈಲಿ ಅಥವಾ model ಆಯ್ಕೆಮಾಡಿ.');
  const send = () => call(`${HORDE}/generate/async`, N, { method: 'POST', headers: head, signal, body: JSON.stringify({ prompt: flux ? full(a) : `${full(a)} ### ${NOT}${/^only one /.test(a.words) ? ALONE : ''}${/^3D/.test((LOOKS[a.look] || LOOKS.anim)[1]) ? FLAT : ''}`, models: on, nsfw: false, censor_nsfw: true, replacement_filter: true, r2: false, shared: false, slow_workers: true, allow_downgrade: true, params: { width: w, height: h, n: 1, seed: String(a.seed), ...(flux ? { steps: 4, cfg_scale: 1, sampler_name: 'k_euler' } : { steps: 25, cfg_scale: 6, sampler_name: 'k_dpmpp_2m', karras: true }) } }) });
  for (let n = 0; !id; n++) try { id = (await send()).id; if (!id) throw new Bad('AI Horde ಕೊಟ್ಟ ಉತ್ತರ ಅರ್ಥವಾಗಲಿಲ್ಲ.'); } catch (e) { if ((e as Bad).status !== 429 || n > 1) throw e; say('ಸೇವೆ ಸ್ವಲ್ಪ ಕಾಯಲು ಹೇಳಿದೆ…'); await rest(6000, signal); }
  put('wait', JSON.stringify([...waiting(), { id, words: a.words, look: a.look, shape: a.shape, seed: a.seed, beat, at: Date.now() }])); }
  const t0 = old?.at || Date.now(); let miss = 0;
  try {
    for (;;) {
      await rest(3000, signal); let s: any; try { s = await call(`${HORDE}/generate/check/${id}`, N, { headers: AGENT, signal }); miss = 0; } catch (e) { if ((e as Error).name === 'AbortError') throw e; if ((e as Bad).status === 404) throw new Bad('ಸರತಿಯಲ್ಲಿ ತುಂಬಾ ಹೊತ್ತಾಯಿತು, ಸೇವೆ ಈ ಕೋರಿಕೆಯನ್ನು ಬಿಟ್ಟಿದೆ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಉಚಿತ key ಹಾಕಿ.'); if (++miss > 4) throw e; await rest(4000, signal); continue; }
      const past = mins(Math.round((Date.now() - t0) / 1000)); if (s.faulted) throw new Bad('ಸೇವೆಯಲ್ಲಿ ಈ ಚಿತ್ರ ಮಾಡುವಾಗ ತಪ್ಪಾಯಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); if (s.done) break;
      say(!s.is_possible ? `ಈಗ ಸೂಕ್ತ computer ಇಲ್ಲ, ಬರುವುದನ್ನು ಕಾಯುತ್ತಿದೆ (${past})` : s.processing ? `ಚಿತ್ರ ತಯಾರಾಗುತ್ತಿದೆ (${past})` : `ಸರತಿಯಲ್ಲಿದೆ, ಇಡೀ ಸೇವೆಯಲ್ಲಿ ${s.queue_position} ನೇ ಜಾಗ (${past} ಆಯಿತು${s.wait_time > 0 ? `, ಸೇವೆಯ ಅಂದಾಜು ಇನ್ನೂ ${Math.max(1, Math.round(s.wait_time / 60))} ನಿಮಿಷ` : ''})`);
    }
    say('ಚಿತ್ರ ಇಳಿಸಲಾಗುತ್ತಿದೆ…'); const g = (await call(`${HORDE}/generate/status/${id}`, N, { headers: AGENT, signal })).generations?.[0]; if (!g?.img) throw new Bad('ಸೇವೆ ಚಿತ್ರ ಕೊಡಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
    if (g.censored || g.state !== 'ok' || g.gen_metadata?.some((x: any) => x?.type === 'censorship')) throw new Bad('ಸೇವೆಯ ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆ ಈ ಚಿತ್ರವನ್ನು ತಡೆದಿದೆ. ಪದಗಳನ್ನು ಬದಲಿಸಿ ಪ್ರಯತ್ನಿಸಿ.');
    const got = { ...await blobOf(g.img, N, signal), model: g.model || 'AI Horde', id }; return got;
  } catch (e) { drop(id); if ((e as Error).name === 'AbortError') void fetch(`${HORDE}/generate/status/${id}`, { method: 'DELETE', headers: AGENT }).catch(() => {}); throw e; }
}
export const base = (u: string) => u.trim().replace(/\/+$/, '').replace(/\/images\/generations$/, '');
async function openai(a: Ask, say: Say, signal: AbortSignal): Promise<Made> {
  const pollen = a.service === 'pollen', N = pollen ? 'Pollinations' : 'ನಿಮ್ಮ server', k = get(pollen ? 'pollen' : 'ownkey'), url = pollen ? `${POLLEN}/v1` : base(get('url')), [, w, h] = SHAPES[a.shape]; if (!ready(a.service)) throw new Bad(pollen ? 'ಮೊದಲು Pollinations key ಹಾಕಿ.' : 'ಮೊದಲು server ವಿಳಾಸ ಹಾಕಿ.');
  const t0 = Date.now(), tick = () => say(`ಚಿತ್ರ ತಯಾರಾಗುತ್ತಿದೆ (${mins(Math.round((Date.now() - t0) / 1000))})`), clock = setInterval(tick, 1000); tick();
  try { const j = await call(`${url}/images/generations`, N, { method: 'POST', signal, headers: { 'Content-Type': 'application/json', ...(k ? { Authorization: `Bearer ${k}` } : {}) }, body: JSON.stringify({ prompt: `${full(a)}. No text, no watermark.`, ...(a.model ? { model: a.model } : {}), n: 1, size: `${w}x${h}`, response_format: 'b64_json', ...(pollen ? { seed: a.seed } : {}) }) }), g = j.data?.[0], img = g?.b64_json || g?.url; if (!img) throw new Bad(`${N} ಚಿತ್ರ ಕೊಡಲಿಲ್ಲ.`); return { ...await blobOf(img, N, signal), model: a.model || 'default' }; } finally { clearInterval(clock); }
}
/** the people in the words before the place, one by one; animals are left out */
const folk = (w: string) => w.trim().split(/\.\s/)[0].split(/\band (?=an? )/).filter((x) => /\b(character|man|woman|men|women|boy|girl|king|queen|prince|princess|person|people|farmer|goddess|god|lady|child|children)\b/i.test(x));
const brief = (w: string) => w.replace(/\ban Indian character, an? /g, 'an Indian ').replace(/ shirt or tunic/g, ' clothes');
/** what a face is like: the words up to the place, and the parts that must come out right */
const portrait = (a: Pick<Ask, 'words' | 'look'>, who: string) => `${styleOf(a.look).slice(0, 2).join(',')}. close-up portrait, ${who}, symmetrical face, dark brown eyes looking at the camera, natural nose, natural mouth, ears, smooth natural skin, sharp focus`;
const styleOf = (look: string) => (LOOKS[look] || LOOKS.anim)[1].split(',');
/** This small model likes to draw arms twice, once hanging and once folded. Saying where they are helps; not where the words already give the hands something to do, nor for gods. */
const arms = (w: string) => /\b(arms?|hands?|hold|carry|fight|pray|danc|cook|work|eat|drink|writ|read|play|sit|sleep|sword|bow|wav|point|hug|clap|namaste|god|goddess|deity|cat|dog|cow|bird|animal|together)/i.test(w) ? w : w.replace(/(?=\.\s)|$/, ', both arms relaxed at the sides');
const CLEAR = ', ಸ್ಪಷ್ಟ ಮಾಡಿದೆ', FACED = ', ಮುಖ ಸರಿಪಡಿಸಿದೆ';
/** on this computer: the look comes first in short, then the person's words, since only about 55 words are read */
async function self(a: Ask, say: Say, signal: AbortSignal, pic?: Blob): Promise<Made> {
  const phone = P.small(), style = styleOf(a.look), t0 = Date.now(), gpu = !a.model.startsWith('cpu') && (a.model === 'gpu' ? await P.card() : await P.usable()), crowd = folk(a.words), people = crowd.length > 0, text = people ? arms(a.words.trim()) : a.words.trim();
  let card = gpu; const job = (gpu: boolean) => P.paint({ text: `${style.slice(0, 2).join(',')}. ${/Indian character/.test(text) ? 'medium shot of ' : ''}${brief(text)}. ${people ? 'fully clothed. ' : ''}${style.slice(2).join(',')}`, pic, face: phone ? '' : pic || (people && a.faces !== false) ? portrait(a, crowd.length === 1 ? brief(crowd[0]).split(/\s+/).slice(0, 30).join(' ') : 'an Indian person') : '', seed: a.seed, gpu, quick: !gpu && a.model !== 'cpu-fine' }, (t) => say(`${gpu ? 'GPU' : 'Processor'}: ${t} (${mins(Math.round((Date.now() - t0) / 1000))})`), signal);
  let blob = await job(gpu).catch((e) => { if (!gpu || (e as Error).name === 'AbortError' || signal.aborted || [P.NOFACE, P.BUSY].includes(e.message)) throw e; console.info('the graphics card failed, now the processor', e); say('GPU ಯಲ್ಲಿ ಆಗಲಿಲ್ಲ. Processor ನಲ್ಲಿ ಮಾಡುತ್ತಿದೆ…'); card = false; return job(false); }), eyes = '', note = '', bad: [number, number][] = [];
  if (pic || (people && a.eyes !== false)) { say('ಕಣ್ಣುಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ…'); try { const r = await (await import('./eyes')).mendEyes(blob); bad = r.bad; if (r.done) { blob = r.blob; eyes = ', ಕಣ್ಣು ಸರಿಪಡಿಸಿದೆ'; } } catch (e) { console.warn('the eyes stay as they were', e); } } /* a picture is never lost for this */
  if (people && a.eyes !== false && ['anim', 'real', 'poster'].includes(a.look)) try { blob = await P.whole(blob, !!a.clear, (t) => say(`${t} (${mins(Math.round((Date.now() - t0) / 1000))})`), signal, bad); eyes = `${FACED}${a.clear ? CLEAR : ''}`; } catch (e) { if (signal.aborted) throw e; note = (e as Error).message === P.NOFACE ? '' : `ಮುಖ ಸರಿಪಡಿಸಲು ಆಗಲಿಲ್ಲ: ${(e as Error).message}`; console.warn('the face stays as it was', e); } /* in a drawn style a real face would look strange */
  if (a.clear && !eyes.includes(CLEAR)) try { blob = await P.clear(blob, (t) => say(`${t} (${mins(Math.round((Date.now() - t0) / 1000))})`), signal); eyes += CLEAR; } catch (e) { if (signal.aborted) throw e; note ||= `ಸ್ಪಷ್ಟ ಮಾಡಲು ಆಗಲಿಲ್ಲ: ${(e as Error).message}`; console.warn('the picture stays as it was', e); }
  const b = await createImageBitmap(blob), size = { w: b.width, h: b.height }; b.close();
  return { blob, ...size, model: `${phone ? 'SDXS' : 'SD-Turbo'}, ${card ? 'GPU' : 'processor'}${eyes}`, note };
}
/** the faces of a picture made here before, drawn again in detail */
export const mend = (s: Shot, pic: Blob, model: string, say: Say, signal: AbortSignal) => self({ words: s.words, look: s.look, shape: '1:1', seed: Math.floor(Math.random() * 1e6), service: 'self', model }, say, signal, pic);
/** a picture made here before, larger and sharper */
export async function clear(s: Shot, pic: Blob, say: (text: string, part: number) => void, signal: AbortSignal): Promise<Made> { const blob = await P.clear(pic, say, signal), b = await createImageBitmap(blob), size = { w: b.width, h: b.height }; b.close(); return { blob, ...size, model: s.model.replace(CLEAR, '') + CLEAR }; }
/** eyes, nose and mouth of a picture made here before; first the eyes are matched, then the face is made whole. A picture of up to 1280 pixels also comes out larger. */
export async function face(s: Shot, pic: Blob, say: (text: string, part: number) => void, signal: AbortSignal): Promise<Made> {
  say('ಕಣ್ಣುಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ…', 0); const two = await import('./eyes').then((m) => m.mendEyes(pic, true)).catch((e) => { console.warn('the eyes are not matched first', e); return { blob: pic, bad: [] }; }); if (signal.aborted) throw stopped();
  const blob = await P.whole(two.blob, true, say, signal, two.bad), b = await createImageBitmap(blob), size = { w: b.width, h: b.height }; b.close(); return { blob, ...size, model: s.model.replace(', ಕಣ್ಣು ಸರಿಪಡಿಸಿದೆ', '').replace(FACED, '').replace(CLEAR, '') + FACED + (size.w > s.w || s.model.includes(CLEAR) ? CLEAR : '') };
}
export const settled = drop;
export const resume = (w: Wait, say: Say, signal: AbortSignal) => horde({ ...w, service: 'horde', model: '' }, say, signal, w.beat, w);
export async function make(a: Ask, say: Say, signal: AbortSignal, beat?: string): Promise<Made> {
  if (!a.words.trim()) throw new Bad('ಮೊದಲು ಚಿತ್ರದಲ್ಲಿ ಏನಿರಬೇಕು ಎಂದು ಬರೆಯಿರಿ.'); if (refused(a.words)) throw new Bad('ಇಂತಹ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಮಾಡಲಾಗುವುದಿಲ್ಲ.'); if (/[\u0C80-\u0CFF]/.test(a.words)) throw new Bad('ಚಿತ್ರದ ಸೇವೆಗೆ ಕನ್ನಡ ಅರ್ಥವಾಗುವುದಿಲ್ಲ. English ಪದಗಳ ಜಾಗದಲ್ಲಿ English ನಲ್ಲಿ ಬರೆಯಿರಿ.');
  return a.service === 'self' ? self(a, say, signal) : a.service === 'horde' ? horde(a, say, signal, beat) : openai(a, say, signal);
}
/** models of Pollinations that the free share may pay for; the list needs no key */
export async function pollenModels(): Promise<string[]> { const k = get('pollen'), l = await call(`${POLLEN}/image/models`, 'Pollinations', { headers: k ? { Authorization: `Bearer ${k}` } : {} }); return (Array.isArray(l) ? l : l.data || []).filter((m: any) => !m.paid_only && (m.output_modalities || ['image']).includes('image')).map((m: any) => m.id || m.name).filter(Boolean); }
