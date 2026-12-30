// ಸಹಜ AI ಧ್ವನಿ (ElevenLabs). ಬಳಸುವವರ ಸ್ವಂತ API key ಬೇಕು. Key ಈ browser ನಲ್ಲೇ ಇರುತ್ತದೆ, api.elevenlabs.io ಗೆ ಮಾತ್ರ ಹೋಗುತ್ತದೆ.
import { trim } from './audio.js';
const API = 'https://api.elevenlabs.io/v1/', KK = 'zkmap-eleven-key', VK = 'zkmap-eleven-voices', MODEL = 'eleven_v3'; // v3 speaks Kannada
const TAG = { happy: '[happily] ', sad: '[sad] ', angry: '[angry] ', scared: '[nervous] ', wow: '[excited] ' };
export const getKey = () => { try { return localStorage.getItem(KK) || ''; } catch { return ''; } };
export const forget = () => { try { localStorage.removeItem(KK); localStorage.removeItem(VK); } catch {} };
export const voiceList = () => { try { return JSON.parse(localStorage.getItem(VK)) || []; } catch { return []; } };
export const lineText = (b) => (TAG[b.emo] || '') + b.text.replace(/[[\]*_#]/g, ' ').trim();
// made audio is stored under what was said and by whom, so the same line is never paid for twice
export const lineKey = (b, voice) => `el:${MODEL}:${voice}:${lineText(b)}`;
export async function toClip(blob) {
  const d = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await blob.arrayBuffer()), o = trim(d.getChannelData(0)); let m = 0.05; for (const v of o) m = Math.max(m, Math.abs(v));
  if (!o.length) throw new Error('empty'); return { data: o.map((v) => v / m * 0.9), sr: d.sampleRate, own: true };
}
async function call(path, key, body) {
  let r; try { r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { 'xi-api-key': key, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }); } catch { throw new Error('ElevenLabs ಸಿಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); }
  if (r.ok) return r;
  let d = {}; try { d = (await r.json()).detail || {}; } catch {} const code = d.status || d.code || '', m = typeof d === 'string' ? d : d.message || '';
  throw new Error(/quota/.test(code) ? 'ಈ ತಿಂಗಳ ElevenLabs credit ಮುಗಿದಿದೆ. ತಯಾರಾದ ಧ್ವನಿಗಳು ಉಳಿದಿವೆ.' : /permission/.test(code) ? 'ಈ key ಗೆ ಅನುಮತಿ ಸಾಲದು. ElevenLabs ನಲ್ಲಿ Text to Speech ಮತ್ತು Voices ಅನುಮತಿ ಕೊಡಿ.' : r.status === 401 ? 'API key ಸರಿಯಿಲ್ಲ. ElevenLabs ನಿಂದ ಮತ್ತೆ copy ಮಾಡಿ.' : r.status === 402 ? 'ಈ ಧ್ವನಿಗೆ ಹಣದ plan ಬೇಕು. ಬೇರೆ ಧ್ವನಿ ಆಯ್ಕೆಮಾಡಿ.' : r.status === 429 ? 'ElevenLabs ಈಗ ತುಂಬಾ busy. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಒತ್ತಿ.' : `ElevenLabs ತಪ್ಪು ${r.status}: ${m.slice(0, 160)}`);
}
export async function connect(key) {
  const l = ((await (await call('voices', key)).json()).voices || []).map((v) => ({ id: v.voice_id, name: v.name || v.voice_id, g: v.labels?.gender || '', age: v.labels?.age || '', pre: v.preview_url || '' }));
  if (!l.length) throw new Error('ಈ account ನಲ್ಲಿ ಧ್ವನಿ ಸಿಗಲಿಲ್ಲ.'); try { localStorage.setItem(KK, key); localStorage.setItem(VK, JSON.stringify(l)); } catch {} return l;
}
export const make = async (b, voice) => (await call(`text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, getKey(), { text: lineText(b), model_id: MODEL })).blob();
// a fitting voice that nobody else in the story has yet
export function pick(list, female, old, used) {
  const g = list.filter((v) => v.g === (female ? 'female' : 'male')), a = g.filter((v) => /old/.test(v.age) === old), free = (l) => l.find((v) => !used.includes(v.id));
  return (free(a) || free(g) || a[0] || g[0] || free(list) || list[0]).id;
}
