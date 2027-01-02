// The Kannada voice engine: one list of characters from several engines, a search over them, and a whole video dubbed in Kannada.
// Free and open (Apache 2.0) at Hugging Face: Indic Parler-TTS of AI4Bharat, Svara-TTS. With the person's own key: Google Gemini. Always there: eSpeak in this browser.
import { space, Trouble } from './aivid';
import * as ff from './ffmpeg';
import * as Gem from './gemini';
import * as M from './mixer';
import type { Tools } from './studio';
export type Engine = 'parler' | 'svara' | 'gemini' | 'espeak';
export interface Who { id: string; t: string; who: 'ಗಂಡು' | 'ಹೆಣ್ಣು' | 'ಹುಡುಗ' | 'ಹುಡುಗಿ'; about: string; eng: Engine; v: string; /** how it speaks, for the engine */ how: string; words: string; pitch?: number; rate?: number }
export const ENGINES: Record<Engine, { t: string; about: string }> = { parler: { t: 'AI4Bharat Parler', about: 'ಸಹಜ ಕನ್ನಡ, ಉಚಿತ, internet ಬೇಕು' }, svara: { t: 'Svara', about: 'ಸಹಜ ಕನ್ನಡ, ಉಚಿತ, internet ಬೇಕು' }, gemini: { t: 'Google Gemini', about: 'ಸಹಜ ಕನ್ನಡ, ನಿಮ್ಮ Gemini key ಬೇಕು' }, espeak: { t: 'ಸಾಧನದ ಧ್ವನಿ', about: 'ಯಾವಾಗಲೂ ಸಿಗುತ್ತದೆ, ಆದರೆ ಯಂತ್ರದ ಹಾಗೆ ಕೇಳುತ್ತದೆ' } };
const ROOM = 'The recording is very high quality, very close up, with no background noise and no reverberation.';
const w = (eng: Engine, id: string, t: string, who: Who['who'], about: string, v: string, how: string, words = '', o: Partial<Who> = {}): Who => ({ id: `${eng}:${id}`, t, who, about, eng, v, how, words, ...o });
export const PEOPLE: Who[] = [
  w('parler', 'suresh', 'ಸುರೇಶ್', 'ಗಂಡು', 'ಕಥೆ ಹೇಳುವವರು, ಶಾಂತ', 'Suresh', 'Suresh speaks in a calm, warm, expressive voice at a moderate pace, like a storyteller.', 'suresh narrator ನಿರೂಪಕ ಕಥೆಗಾರ'),
  w('parler', 'anu', 'ಅನು', 'ಹೆಣ್ಣು', 'ಸಂತೋಷ, ಸ್ಪಷ್ಟ', 'Anu', 'Anu speaks in a cheerful, clear, lively voice at a moderate pace.', 'anu happy ನಿರೂಪಕಿ'),
  w('parler', 'chetan', 'ಚೇತನ್', 'ಗಂಡು', 'ಯುವಕ, ಉತ್ಸಾಹ', 'Chetan', 'Chetan speaks in an energetic young voice at a slightly fast pace.', 'chetan hero ನಾಯಕ ಯುವಕ'),
  w('parler', 'vidya', 'ವಿದ್ಯಾ', 'ಹೆಣ್ಣು', 'ಮೃದು, ಪ್ರೀತಿ', 'Vidya', 'Vidya speaks in a soft, gentle, loving voice at a slow pace.', 'vidya mother ಅಮ್ಮ ತಾಯಿ'),
  w('parler', 'ajja', 'ಅಜ್ಜ', 'ಗಂಡು', 'ವಯಸ್ಸಾದ, ನಿಧಾನ', 'Suresh', 'Suresh speaks like a kind old man, in a low-pitched, slightly rough voice at a slow pace.', 'grandfather old ತಾತ ಮುದುಕ'),
  w('parler', 'huduga', 'ಪುಟ್ಟಿ', 'ಹುಡುಗಿ', 'ಮಗು, ಎತ್ತರದ ದನಿ', 'Anu', 'Anu speaks like a small happy child, in a very high-pitched, expressive voice at a slightly fast pace.', 'child girl ಮಗು ಬಾಲಕಿ ಗೌರಿ'),
  w('parler', 'raja', 'ರಾಜ', 'ಗಂಡು', 'ಗಂಭೀರ, ಗಟ್ಟಿ', 'Chetan', 'Chetan speaks like a king, in a deep, loud, commanding voice at a slow pace.', 'king ಅರಸ ಖಳನಾಯಕ villain'),
  w('svara', 'm', 'ಶಿವು', 'ಗಂಡು', 'ಸಾಮಾನ್ಯ ಮಾತು', 'Male', '', 'shivu man'), w('svara', 'f', 'ಲಕ್ಷ್ಮಿ', 'ಹೆಣ್ಣು', 'ಸಾಮಾನ್ಯ ಮಾತು', 'Female', '', 'lakshmi woman'),
  w('svara', 'mh', 'ಶಿವು, ಖುಷಿ', 'ಗಂಡು', 'ಸಂತೋಷದ ಮಾತು', 'Male', 'happy', 'happy ಸಂತೋಷ'), w('svara', 'fh', 'ಲಕ್ಷ್ಮಿ, ಖುಷಿ', 'ಹೆಣ್ಣು', 'ಸಂತೋಷದ ಮಾತು', 'Female', 'happy', 'happy ಸಂತೋಷ'),
  w('svara', 'fs', 'ಲಕ್ಷ್ಮಿ, ದುಃಖ', 'ಹೆಣ್ಣು', 'ದುಃಖದ ಮಾತು', 'Female', 'sad', 'sad ಅಳು'), w('svara', 'ma', 'ಶಿವು, ಕೋಪ', 'ಗಂಡು', 'ಕೋಪದ ಮಾತು', 'Male', 'anger', 'angry ಸಿಟ್ಟು'),
  ...([['Kore', 'ಹೆಣ್ಣು', 'ದೃಢ'], ['Leda', 'ಹೆಣ್ಣು', 'ಎಳೆಯ ದನಿ'], ['Aoede', 'ಹೆಣ್ಣು', 'ಹಗುರ'], ['Zephyr', 'ಹೆಣ್ಣು', 'ಉಲ್ಲಾಸ'], ['Sulafat', 'ಹೆಣ್ಣು', 'ಬೆಚ್ಚಗಿನ'], ['Puck', 'ಗಂಡು', 'ಲವಲವಿಕೆ'], ['Charon', 'ಗಂಡು', 'ವಿವರಿಸುವ'], ['Fenrir', 'ಗಂಡು', 'ಉತ್ಸಾಹ'], ['Algenib', 'ಗಂಡು', 'ಒರಟು'], ['Gacrux', 'ಹೆಣ್ಣು', 'ಪ್ರೌಢ']] as [string, Who['who'], string][]).map(([v, who, about]) => w('gemini', v.toLowerCase(), v, who, about, v, 'with feeling, like an actor in an animated film', 'google gemini')),
  w('espeak', 'm', 'ಸಾಧನ: ಗಂಡು', 'ಗಂಡು', 'ಯಂತ್ರದ ದನಿ', 'kn+m3', '', 'espeak robot', { pitch: 40, rate: 130 }), w('espeak', 'f', 'ಸಾಧನ: ಹೆಣ್ಣು', 'ಹೆಣ್ಣು', 'ಯಂತ್ರದ ದನಿ', 'kn+f2', '', 'espeak robot', { pitch: 50, rate: 130 }), w('espeak', 'c', 'ಸಾಧನ: ಮಗು', 'ಹುಡುಗಿ', 'ಯಂತ್ರದ ದನಿ', 'kn+f4', '', 'espeak robot child', { pitch: 72, rate: 135 }),
];
export const whoOf = (id: string) => PEOPLE.find((p) => p.id === id) || PEOPLE[0], ready = (p: Who) => p.eng !== 'gemini' || !!Gem.key();
/** every word that is typed must be somewhere in the character: name, man or woman, mood, engine */
export const search = (q: string) => { const l = q.toLowerCase().normalize('NFC').split(/\s+/).filter(Boolean); return PEOPLE.filter((p) => { const t = `${p.t} ${p.who} ${p.about} ${p.words} ${p.v} ${ENGINES[p.eng].t}`.toLowerCase().normalize('NFC'); return l.every((x) => t.includes(x)); }); };
type Say = (s: string, part: number) => void;
const key = (text: string, p: Who) => `kv:${p.id}:${text}`;
/** one line spoken; what was made before is not made again */
export async function speak(text: string, p: Who, t: Tools, say: Say, signal: AbortSignal): Promise<AudioBuffer> {
  text = text.replace(/[<>[\]*_#"“”]/g, ' ').replace(/\s+/g, ' ').trim(); if (!/[\u0C80-\u0CFF]/.test(text)) throw new Trouble('ಮಾತನ್ನು ಕನ್ನಡ ಅಕ್ಷರದಲ್ಲಿ ಬರೆಯಿರಿ.');
  const k = key(text, p), old = p.eng === 'espeak' ? undefined : await t.getPic(k).catch(() => undefined); if (old) try { return await M.decode(old); } catch { /* make it anew */ }
  let b: Blob;
  if (p.eng === 'espeak') return M.sourceOf(M.piece('voice', { text, voice: p.v, pitch: p.pitch, rate: p.rate }), t);
  if (p.eng === 'gemini') { if (!Gem.key()) throw new Trouble('ಈ ಪಾತ್ರಕ್ಕೆ Gemini key ಬೇಕು. "AI Engines" ನಲ್ಲಿ ಹಾಕಿ.'); say('Gemini ಮಾತನಾಡುತ್ತಿದೆ…', 0.4); let r; try { r = await Gem.speak(text, p.v, p.how, signal); } catch (e) { if ((e as Error).name === 'AbortError') throw e; throw new Trouble((e as Error).message); } const a = new AudioBuffer({ length: Math.max(1, r.pcm.length >> 1), sampleRate: r.sr }), d = new DataView(r.pcm.buffer); a.copyToChannel(Float32Array.from({ length: a.length }, (_, i) => d.getInt16(i * 2, true) / 32768), 0); b = M.wav(a); }
  else if (p.eng === 'svara') b = await space({ t: 'Svara', root: 'https://kenpath-svara-tts.hf.space', api: 'generate_speech', does: 'ಮಾತು', slow: 40e3 }, null, () => ['Kannada (ಕನ್ನಡ)', p.v, p.how ? `${text} <${p.how}>` : text, 0.7, 0.8, 1.1, 2048], say, signal);
  else b = await space({ t: 'AI4Bharat Parler', root: 'https://harshrajj-indic-parler-tts.hf.space', api: 'generate_finetuned', does: 'ಮಾತು', slow: 40e3 }, null, () => [text, `${p.how} ${ROOM}`], say, signal);
  let a: AudioBuffer; try { a = await M.decode(b); } catch { throw new Trouble(`${ENGINES[p.eng].t} ಕಳುಹಿಸಿದ ಧ್ವನಿ ತೆರೆಯಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`); } let top = 0; const d = a.getChannelData(0); for (let i = 0; i < d.length; i += 16) top = Math.max(top, Math.abs(d[i])); if (a.duration < 0.2 || top < 0.01) throw new Trouble(`${ENGINES[p.eng].t} ಕಳುಹಿಸಿದ ಧ್ವನಿ ಖಾಲಿ ಇದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`);
  await t.putPic(k, b).catch(() => {}); return a;
}
export interface Line { id: string; at: number; who: string; text: string }
export interface Dub { blob: Blob; /** lines that the chosen engine could not speak, so the voice of the device did */ weak: number; why: string; moved: number }
/** the whole video: every line at its time, never one over the other; the old sound goes, or stays low beneath */
export async function dub(file: File, secs: number, lines: Line[], o: { music: string; old: number; back: boolean }, t: Tools, say: Say, signal: AbortSignal): Promise<Dub> {
  const got: [number, AudioBuffer][] = [], use = lines.filter((l) => l.text.trim()).sort((a, b) => a.at - b.at); if (!use.length) throw new Trouble('ಮೊದಲು ಒಂದು ಮಾತು ಬರೆಯಿರಿ.'); let weak = 0, why = '', end = 0, moved = 0; const halt = () => { if (signal.aborted) throw new DOMException('stop', 'AbortError'); }, dead = new Set<Engine>();
  for (const [i, l] of use.entries()) {
    halt(); const p = whoOf(l.who), put = (s: string, q: number) => say(`ಮಾತು ${i + 1} / ${use.length}. ${s}`, (i + q) / (use.length + 1)); let a: AudioBuffer;
    try { if (dead.has(p.eng)) throw new Trouble(why); a = await speak(l.text, p, t, put, signal); } catch (e) { halt(); if (!(e instanceof Trouble) || !o.back || p.eng === 'espeak' || !/[\u0C80-\u0CFF]/.test(l.text)) throw e; weak++; why ||= e.message; if (e.quota) dead.add(p.eng); a = await speak(l.text, whoOf(p.who === 'ಗಂಡು' ? 'espeak:m' : p.who === 'ಹೆಣ್ಣು' ? 'espeak:f' : 'espeak:c'), t, put, signal); }
    const at = Math.max(l.at, end ? end + 0.12 : 0); if (at > l.at + 0.05) moved++; got.push([at, a]); end = at + a.duration;
  }
  halt(); if (end > secs + 0.3) throw new Trouble(`ಮಾತು ವಿಡಿಯೋಗಿಂತ ${(end - secs).toFixed(1)} ಸೆಕೆಂಡ್ ಉದ್ದ ಇದೆ. ಮಾತು ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ಮೊದಲೇ ಶುರು ಮಾಡಿ.`); say('ಧ್ವನಿ ಸೇರಿಸಲಾಗುತ್ತಿದೆ…', 0.8);
  const SR = 44100, x = new OfflineAudioContext(2, Math.ceil(secs * SR), SR), out = x.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 3; out.connect(x.destination);
  for (const [at, a] of got) { const s = x.createBufferSource(), g = x.createGain(); let q = 0, n = 0; const d = a.getChannelData(0); for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i]) > 0.01) { q += d[i] * d[i]; n++; } g.gain.value = Math.min(6, 0.16 / (Math.sqrt(q / Math.max(1, n)) || 0.16)); s.buffer = a; s.connect(g).connect(out); s.start(at); }
  const under = (b: AudioBuffer, v: number, loop: boolean) => { const s = x.createBufferSource(), g = x.createGain(); s.buffer = b; s.loop = loop; g.gain.setValueAtTime(v, 0); for (const [at, a] of got) { g.gain.setTargetAtTime(v * 0.35, Math.max(0, at - 0.15), 0.08); g.gain.setTargetAtTime(v, at + a.duration, 0.25); } g.gain.setTargetAtTime(0, Math.max(0, secs - 0.8), 0.25); s.connect(g).connect(out); s.start(); };
  if (o.music) under(await M.sourceOf(M.piece('music', { d: secs + 1, tune: { style: o.music, secs: Math.max(10, Math.min(120, secs)) } as never }), t), 0.28, true);
  if (o.old) { const a = await M.decode(file).catch(() => null); if (a) under(a, o.old, false); }
  const snd = M.master(await x.startRendering(), -14); halt(); say('ವಿಡಿಯೋಗೆ ಧ್ವನಿ ಸೇರುತ್ತಿದೆ…', 0.88); const blob = await ff.dub(file, M.wav(snd), secs, (v) => say(`ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ… ${Math.floor(v * 100)}%`, 0.88 + v * 0.12)); halt(); return { blob, weak, why, moved };
}
