// Google Gemini with the person's own key (it has a free tier). The key stays in this browser and goes only to Google.
const API = 'https://generativelanguage.googleapis.com/v1beta/', KK = 'zkmap-gemini-key', MK = 'zkmap-gemini-model';
const get = (k: string) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set = (k: string, v: string) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch { /* private mode */ } };
export const key = () => get(KK), forget = () => { set(KK, ''); set(MK, ''); }, model = () => get(MK), setModel = (m: string) => set(MK, m);

async function call(path: string, k: string, body?: unknown, signal?: AbortSignal) {
  let r: Response;
  try { r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { 'x-goog-api-key': k, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, signal }); }
  catch (e) { if ((e as Error).name === 'AbortError') throw e; throw new Error('Google Gemini ಸಿಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); }
  const j = await r.json().catch(() => ({}));
  if (r.ok) return j;
  const m: string = j.error?.message || '', st = r.status;
  throw new Error(/api key/i.test(m) || st === 401 ? 'Gemini key ಸರಿಯಿಲ್ಲ. ಮತ್ತೆ copy ಮಾಡಿ ಹಾಕಿ.' : st === 429 ? 'ಇಂದಿನ ಉಚಿತ ಮಿತಿ ಮುಗಿದಿದೆ, ಅಥವಾ ಬೇಗ ಬೇಗ ಒತ್ತಲಾಗಿದೆ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.' : st === 404 ? 'ಈ model ಸಿಗುತ್ತಿಲ್ಲ. ಬೇರೆ model ಆಯ್ಕೆಮಾಡಿ.' : st === 503 ? 'Gemini ಈಗ ತುಂಬಾ busy. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.' : `Gemini ತಪ್ಪು ${st}: ${m.slice(0, 160)}`);
}
const rank = (n: string) => parseFloat(n.match(/gemini-(\d+(\.\d+)?)/)?.[1] || '0') * 10 + (/flash/.test(n) ? 3 : 0) - (/lite/.test(n) ? 1 : 0) - (/preview|exp/.test(n) ? 20 : 0);
export async function connect(k: string): Promise<string[]> {
  const j = await call('models?pageSize=200', k);
  const l = ((j.models || []) as { name: string; supportedGenerationMethods?: string[] }[]).filter((m) => m.supportedGenerationMethods?.includes('generateContent')).map((m) => m.name.replace('models/', '')).filter((n) => /^gemini-/.test(n) && !/tts|image|live|audio|embed|robot|computer|transcri/.test(n)).sort((a, b) => rank(b) - rank(a));
  if (!l.length) throw new Error('ಈ key ಗೆ ಕಥೆ ಬರೆಯುವ model ಸಿಗಲಿಲ್ಲ.');
  set(KK, k); if (!l.includes(model())) setModel(l.find((n) => /flash/.test(n)) || l[0]); return l;
}
export interface Story { title: string; description: string; scenes: { place: string; lines: { speaker: string; text: string }[] }[] }
const S = (type: string, extra = {}) => ({ type, ...extra });
const SCHEMA = S('OBJECT', { required: ['title', 'description', 'scenes'], properties: { title: S('STRING'), description: S('STRING'), scenes: S('ARRAY', { items: S('OBJECT', { required: ['place', 'lines'], properties: { place: S('STRING'), lines: S('ARRAY', { items: S('OBJECT', { required: ['speaker', 'text'], properties: { speaker: S('STRING'), text: S('STRING') } }) }) } }) }) } });
export async function write(prompt: string, signal: AbortSignal): Promise<Story> {
  const j = await call(`models/${model()}:generateContent`, key(), { contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: SCHEMA } }, signal);
  const c = j.candidates?.[0], text = (c?.content?.parts || []).map((p: { text?: string }) => p.text || '').join('');
  if (c?.finishReason === 'MAX_TOKENS') throw new Error('ಕಥೆ ತುಂಬಾ ಉದ್ದವಾಯಿತು, ಅರ್ಧಕ್ಕೆ ನಿಂತಿತು. ಕಡಿಮೆ ದೃಶ್ಯ ಆಯ್ಕೆಮಾಡಿ.');
  if (!text) throw new Error('Gemini ಈ ವಿಷಯಕ್ಕೆ ಕಥೆ ಕೊಡಲಿಲ್ಲ. ಬೇರೆ ರೀತಿ ಬರೆದು ಪ್ರಯತ್ನಿಸಿ.');
  return parse(text);
}
/** a line spoken by one of Google's voices: raw 16 bit sound comes back */
let speaker = '';
export async function speak(text: string, voice: string, how: string, signal: AbortSignal): Promise<{ pcm: Uint8Array; sr: number }> {
  if (!speaker) { const l = (((await call('models?pageSize=200', key(), undefined, signal)).models || []) as { name: string }[]).map((m) => m.name.replace('models/', '')).filter((n) => /^gemini-.*tts/.test(n)).sort((a, b) => rank(b) - rank(a)); if (!l.length) throw new Error('ಈ Gemini key ಗೆ ಧ್ವನಿ ಮಾಡುವ model ಸಿಗಲಿಲ್ಲ.'); speaker = l.find((n) => /flash/.test(n)) || l[0]; }
  const j = await call(`models/${speaker}:generateContent`, key(), { contents: [{ role: 'user', parts: [{ text: `Say in natural Kannada, ${how}: ${text}` }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }, signal);
  const p = (j.candidates?.[0]?.content?.parts || []).find((x: any) => x.inlineData?.data)?.inlineData; if (!p) throw new Error('Gemini ಈ ಸಾಲಿಗೆ ಧ್ವನಿ ಕೊಡಲಿಲ್ಲ.'); const s = atob(p.data), pcm = new Uint8Array(s.length & ~1); for (let i = 0; i < pcm.length; i++) pcm[i] = s.charCodeAt(i); return { pcm, sr: +(/rate=(\d+)/.exec(p.mimeType)?.[1] || 24000) };
}
/** what a Kannada sentence shows, said in English for a picture service */
export async function describe(text: string, signal: AbortSignal): Promise<string> {
  const j = await call(`models/${model()}:generateContent`, key(), { contents: [{ role: 'user', parts: [{ text: `Describe in English, in one sentence of at most 60 words, the picture that this text asks for: people with age, look and clothes, action, place, light. Set it in India unless it says otherwise. Answer only with the sentence.\n\n${text}` }] }] }, signal);
  const t = (j.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || '').join('').trim(); if (!t) throw new Error('Gemini ಇದನ್ನು English ಗೆ ತರಲಿಲ್ಲ. ಬೇರೆ ರೀತಿ ಬರೆದು ಪ್ರಯತ್ನಿಸಿ.'); return t;
}
export function parse(text: string): Story {
  let s: Story; try { s = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch { throw new Error('ಉತ್ತರ ಸರಿಯಾದ ರೂಪದಲ್ಲಿ ಬರಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); }
  const scenes = (Array.isArray(s.scenes) ? s.scenes : []).map((x) => ({ place: String(x.place || ''), lines: (Array.isArray(x.lines) ? x.lines : []).filter((l) => l?.text).map((l) => ({ speaker: String(l.speaker || '').trim(), text: String(l.text).replace(/\s+/g, ' ').trim() })) })).filter((x) => x.lines.length);
  if (!s.title || !scenes.length) throw new Error('ಉತ್ತರದಲ್ಲಿ ಕಥೆ ಸಿಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
  return { title: String(s.title).trim(), description: String(s.description || '').trim(), scenes };
}
