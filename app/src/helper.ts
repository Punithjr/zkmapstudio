// The studio helper: talk, and the studio does it. Free: the browser turns the talk into words, the studio's own tools do the work.
// Works in the four steps that Microsoft's open JARVIS project describes (plan the tasks, choose the tool, do it, answer), written new for this studio, without its servers or paid keys.
import type { Style } from './human';
import * as G from './gemini';
import { PLACE_WORDS } from './told';
import { PLACES, TIMES, WEATHER } from './world';
import { promptFor, toText } from './pages/StoryAI';

export type Task = { do: 'story'; text: string; write: boolean } | { do: 'place' | 'time' | 'weather'; to: string } | { do: 'style'; to: Style } | { do: 'reel' } | { do: 'play' | 'save' | 'video' };
/** words of the talk that choose a place, a time or the weather */
const W: Record<'place' | 'time' | 'weather', [string, RegExp][]> = {
  place: [...PLACE_WORDS, ['command', /ನಿಯಂತ್ರಣ ಕೊಠಡಿ|ಕಂಟ್ರೋಲ್ ರೂ|control room|command (room|cent)/i], ['space', /ಬಾಹ್ಯಾಕಾಶ|ಅಂತರಿಕ್ಷ|\bspace\b/i], ['palace', /ಅರಮನೆ|palace/i], ['forest', /ಕಾಡ[ುಿಲ]|ಅರಣ್ಯ|forest/i], ['village', /ಹಳ್ಳಿ|village/i], ['river', /ನದಿ|river/i], ['field', /ಹೊಲ|ಗದ್ದೆ|field/i], ['hill', /ಬೆಟ್ಟ|hill|mountain/i], ['city', /ನಗರ|ಪಟ್ಟಣ|\bcity\b/i], ['school', /ಶಾಲೆ|school/i], ['temple', /ದೇವಸ್ಥಾನ|temple/i], ['beach', /ಸಮುದ್ರ|beach/i], ['kitchen', /ಅಡುಗೆ ?ಮನೆ|kitchen/i], ['hall', /ಹಾಲ್|living room/i], ['home', /ಮನೆ|\bhouse\b|\bhome\b/i]],
  time: [['night', /ರಾತ್ರಿ|night/i], ['evening', /ಸಂಜೆ|evening/i], ['morning', /ಬೆಳಿಗ್ಗೆ|ಬೆಳಗ್ಗೆ|morning/i], ['day', /ಹಗಲು|daytime/i]],
  weather: [['storm', /ಗುಡುಗು|ಮಿಂಚು|storm/i], ['rain', /ಮಳೆ|\brain/i], ['fog', /ಮಂಜು|\bfog/i], ['snow', /ಹಿಮ|snow/i], ['wind', /ಗಾಳಿ|\bwind/i], ['none', /ಮಳೆ ಬೇಡ|ಮಳೆ ನಿಲ್ಲಿಸ|clear sky/i]]
};
const VIDEO = /(ವಿಡಿಯೋ|ವೀಡಿಯೋ|ವಿಡಿಯೊ|ವೀಡಿಯೊ|video|mp4)/i, MAKE = /(ಮಾಡಿ|ಮಾಡು|ತಯಾರಿಸ|ರೆಡಿ|\bmake|create|generate)/i, ASK = /(ಕಥೆ|ಸ್ಟೋರಿ|story|film|ಫಿಲ್ಮ್|ಸಿನಿಮಾ)/i;
/** the order to make a video, taken out of the talk so that it is not told as part of the story */
const ORDER = /[^.!?\n]*?(ಬಗ್ಗೆ|about)?\s*(ಒಂದು|ಇದರ|ಇದನ್ನು|ಈ|a|the)?\s*(ಕಥೆ|ಕಥೆಯ|story)?\s*(ವಿಡಿಯೋ|ವೀಡಿಯೋ|ವಿಡಿಯೊ|ವೀಡಿಯೊ|video)\s*(ಅನ್ನು|ವನ್ನು)?\s*(ಮಾಡಿ|ಮಾಡು|ತಯಾರಿಸಿ|ತಯಾರಿಸು)?\s*[.!]?\s*$/i;

/** step 1 and 2: which tasks the talk asks for, and which tool of the studio does each */
export function plan(talk: string, open: boolean): Task[] {
  const t = talk.replace(/\s+/g, ' ').trim(), n = t.split(' ').length, out: Task[] = []; if (!t) return out; const video = VIDEO.test(t) && MAKE.test(t);
  if (open && n <= 9 && !(ASK.test(t) && MAKE.test(t))) {
    for (const k of ['place', 'time', 'weather'] as const) { const hit = W[k].filter(([, r]) => r.test(t)).map(([v]) => v), to = k === 'weather' && hit.includes('none') ? 'none' : hit[0]; if (to) out.push({ do: k, to }); }
    if (/\breels?\b|ರೀಲ್/i.test(t)) out.push({ do: 'reel' }); if (/cartoon|ಕಾರ್ಟೂನ್/i.test(t)) out.push({ do: 'style', to: 'toon' }); else if (/anime|ಅನಿಮೆ|ಆನಿಮೆ|ಅನಿಮೇ|ಆ್ಯನಿಮೆ/i.test(t)) out.push({ do: 'style', to: 'anime' }); else if (/ನಿಜ ಮನುಷ್ಯ|ಸಿನಿಮಾ ರೂಪ|realistic|real people/i.test(t)) out.push({ do: 'style', to: 'real' });
    if (video) out.push({ do: 'video' }); else if (/ಉಳಿಸ|\bsave/i.test(t)) out.push({ do: 'save' }); else if (/ತೋರಿಸ|ನೋಡೋಣ|ನೋಡಿ|ಪ್ಲೇ|\bplay/i.test(t)) out.push({ do: 'play' }); if (out.length) return out;
  }
  const ask = ASK.test(t) && MAKE.test(t) || /ಬಗ್ಗೆ|about/i.test(t), told = t.replace(ORDER, '').trim(), short = told.split(' ').length < 8; out.push({ do: 'story', text: (ask || short ? t : told) || t, write: ask || short }); if (video) out.push({ do: 'video' }); return out;
}
/** spoken words have no quotation marks: "ವಿಕ್ರಮ್ ಕೋಪದಿಂದ ಬನ್ನಿ ಎಂದು ಹೇಳಿದ" becomes a line that Vikram says */
export const quote = (t: string) => /["“]/.test(t) ? t : t.replace(/[^.!?\n]+/g, (s) => { const m = s.trim().match(/^(?:(?:ಆಗ|ನಂತರ|ಆಮೇಲೆ|ಮತ್ತೆ|ಬಳಿಕ)\s+)?(?:(?:ಕಮಾಂಡರ್|ಜನರಲ್|ಕರ್ನಲ್|ಮೇಜರ್|ಕ್ಯಾಪ್ಟನ್|ಪೈಲಟ್)\s+(?=\S+್\s))?(\S+(?:\s+\S+(?:ದಿಂದ|ಾಗಿ))?)\s+(.+?)\s+(ಎಂದು|ಅಂತ|ಎಂದ)\s*(ಹೇಳ\S*|ಕೇಳ\S*|ಕೂಗ\S*)?$/); return m && (m[4] || m[3] === 'ಎಂದ') ? ` ${m[1]} "${m[2]}." ${m[3]} ${m[4] || ''}`.trimEnd() : s; });
/** an idea becomes a story: by Gemini if the person has joined their free key, else the words are the story */
export async function story(t: { text: string; write: boolean }, signal: AbortSignal): Promise<{ text: string; by: 'gemini' | 'own' }> {
  if (!t.write || !G.key()) return { text: quote(t.text), by: 'own' }; const s = await G.write(promptFor({ lang: /[\u0c80-\u0cff]/.test(t.text) ? 'kn' : 'en', genre: 'moral', who: [], scenes: 3, idea: t.text.slice(0, 600) }), signal); return { text: toText(s), by: 'gemini' };
}
/** step 4: what was done, in one line */
export const answer = (l: Task[]) => l.map((t) => (t.do === 'place' ? `ಸ್ಥಳ: ${PLACES[t.to]}` : t.do === 'time' ? `ಸಮಯ: ${TIMES[t.to]}` : t.do === 'weather' ? `ಹವಾಮಾನ: ${WEATHER[t.to]}` : t.do === 'reel' ? 'ಚುರುಕು reel ವಿಧಾನ' : t.do === 'style' ? { toon: 'ಎಲ್ಲರೂ cartoon ರೂಪ', anime: 'ಎಲ್ಲರೂ anime ರೂಪ', real: 'ಎಲ್ಲರೂ ನಿಜ ಮನುಷ್ಯ ರೂಪ' }[t.to] : '')).filter(Boolean).join(', ');

/* ---------- listening ---------- */
interface Heard { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }
interface Ear { lang: string; continuous: boolean; interimResults: boolean; onresult: (e: Heard) => void; onerror: (e: { error: string }) => void; onstart: () => void; onend: () => void; start(): void; stop(): void; abort(): void }
const Ears = () => (window as unknown as Record<string, new () => Ear>).SpeechRecognition || (window as unknown as Record<string, new () => Ear>).webkitSpeechRecognition;
export const canHear = () => !!Ears();
/** listens until stop() or a long silence; every pause ends a sentence */
export function listen(lang: string, on: (text: string) => void, end: (text: string, error: string) => void, begun?: () => void) {
  const e = new (Ears())(); let text = '', error = ''; e.lang = lang; e.continuous = true; e.interimResults = true; e.onstart = () => begun?.();
  e.onresult = (r) => { const p: string[] = []; for (let i = 0; i < r.results.length; i++) { const s = r.results[i][0].transcript.trim(); if (s) p.push(s + (r.results[i].isFinal && !/[.!?]$/.test(s) ? '.' : '')); } text = p.join(' '); on(text); };
  e.onerror = (x) => { if (x.error !== 'aborted') error = x.error; }; e.onend = () => end(text, error); e.start(); return { stop: () => e.stop(), cancel: () => { e.onresult = () => {}; e.onend = () => {}; e.abort(); } };
}
