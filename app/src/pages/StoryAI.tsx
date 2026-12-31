import { useEffect, useRef, useState } from 'react';
import type { Engine } from '../studio';
import * as G from '../gemini';
import { pass } from '../open';
import StoryWays from '../StoryWays';

const GENRE: Record<string, [string, string]> = { war: ['ಯುದ್ಧ', 'a war story of old kingdoms, brave and without gore'], village: ['ಹಳ್ಳಿ, ಕೆಲಸ', 'a story of village work, cooking and the market'], horror: ['ಭಯಾನಕ', 'a spooky story, scary but without gore'], crime: ['ಅಪರಾಧ, ತನಿಖೆ', 'a detective story without gore'], love: ['ಪ್ರೇಮ, ಮದುವೆ', 'a gentle love story between adults that ends in a wedding'], devotion: ['ಭಕ್ತಿ', 'a devotional story about kindness and faith'],  moral: ['ನೀತಿ ಕಥೆ', 'a moral story'], folk: ['ಜಾನಪದ', 'a Karnataka folk tale'], family: ['ಕುಟುಂಬ', 'a family drama'], adventure: ['ಸಾಹಸ', 'an adventure'], comedy: ['ಹಾಸ್ಯ', 'a comedy'], history: ['ರಾಜರ ಕಾಲ', 'an original tale set in the time of kings'], suspense: ['ಕುತೂಹಲ', 'a suspense story'], kids: ['ಮಕ್ಕಳ ಕಥೆ', 'a story for small children'] };
const WHO: Record<string, [string, string]> = { man: ['ಗಂಡಸು', 'man'], woman: ['ಹೆಂಗಸು', 'woman'], boy: ['ಹುಡುಗ', 'boy'], girl: ['ಹುಡುಗಿ', 'girl'], grandpa: ['ಅಜ್ಜ', 'grandfather'], grandma: ['ಅಜ್ಜಿ', 'grandmother'], farmer: ['ರೈತ', 'farmer'], king: ['ರಾಜ', 'king'], queen: ['ರಾಣಿ', 'queen'], soldier: ['ಸೈನಿಕ', 'soldier'], teacher: ['ಶಿಕ್ಷಕ', 'teacher'], lion: ['ಸಿಂಹ', 'lion'], elephant: ['ಆನೆ', 'elephant'], dog: ['ನಾಯಿ', 'dog'], monkey: ['ಕೋತಿ', 'monkey'], parrot: ['ಗಿಳಿ', 'parrot'] };
const PLACES = 'village, forest, home, palace, river, field, hill, city, school, temple, beach, military control room, space, battlefield, fort, workshop, market, hospital, police station, court, haunted house, graveyard, wedding hall';
const NARR = /^(ನಿರೂಪಕ|narrator)/i;

export function promptFor(o: { lang: string; genre: string; who: string[]; scenes: number; idea: string }) {
  const kn = o.lang === 'kn';
  return `Write ${GENRE[o.genre][1]} for a short animated film. Language of the title, description, names and every line: ${kn ? 'simple, natural spoken Kannada in Kannada script' : 'simple English'}.
${o.idea ? `The person's idea: ${o.idea}\n` : ''}${o.who.length ? `Characters to include: ${o.who.map((k) => WHO[k][1]).join(', ')}. Give people short names.\n` : ''}Exactly ${o.scenes} scenes, 3 to 6 lines each, at most 3 characters speaking in a scene. Each line is at most 16 words.
Mix narration and dialogue. For narration the speaker is "${kn ? 'ನಿರೂಪಕ' : 'Narrator'}". In the first narration of every scene name the place (one of: ${PLACES}, said in the story's language) and say who is there. When a character first appears, the narration says their name and what they are, for example ${kn ? '"ರಾಮಣ್ಣ ಎಂಬ ರೈತ"' : '"a farmer named Ramanna"'}.
Make an original story with a clear beginning, problem and ending. No real people.
Answer only with JSON: {"title": string, "description": one sentence, "scenes": [{"place": string, "lines": [{"speaker": string, "text": string}]}]}`;
}
export const toText = (s: G.Story) => [s.title.replace(/[.!?:"“”]/g, ' ').trim().slice(0, 48), ...s.scenes.map((x) => x.lines.map((l) => (!l.speaker || NARR.test(l.speaker) ? l.text : `${l.speaker.replace(/[:"“”.!?]/g, ' ').trim().slice(0, 28)}: ${l.text}`)).join('\n'))].join('\n\n');

export default function StoryAI({ engine }: { engine: Engine | null }) {
  const [on, setOn] = useState(!!G.key()), [k, setK] = useState(''), [models, setModels] = useState<string[]>(G.model() ? [G.model()] : []), [model, setModel] = useState(G.model());
  const [lang, setLang] = useState('kn'), [genre, setGenre] = useState('moral'), [who, setWho] = useState<string[]>([]), [scenes, setScenes] = useState(4), [idea, setIdea] = useState('');
  const [msg, setMsg] = useState<[string, string]>(['', '']), [busy, setBusy] = useState(false), [story, setStory] = useState<G.Story | null>(null), [pasted, setPasted] = useState(''), ctl = useRef<AbortController | null>(null);
  useEffect(() => { if (G.key()) G.connect(G.key()).then((l) => { setModels(l); setModel(G.model()); }).catch(() => {}); return () => ctl.current?.abort(); }, []);
  const prompt = () => promptFor({ lang, genre, who, scenes, idea: idea.trim() });
  const connect = async () => { if (!k.trim()) return setMsg(['ಮೊದಲು key ಹಾಕಿ.', 'err']); setBusy(true); setMsg(['ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…', '']); try { const l = await G.connect(k.trim()); setModels(l); setModel(G.model()); setOn(true); setK(''); setMsg(['Gemini ಜೋಡಿಸಲಾಗಿದೆ. ಈಗ ಕಥೆ ಬರೆಸಿ.', 'ok']); } catch (e) { setMsg([(e as Error).message, 'err']); } setBusy(false); };
  const write = async () => { ctl.current = new AbortController(); setBusy(true); setStory(null); setMsg(['Gemini ಕಥೆ ಬರೆಯುತ್ತಿದೆ…', '']); try { setStory(await G.write(prompt(), ctl.current.signal)); setMsg(['ಕಥೆ ಬಂದಿದೆ. ಓದಿ ನೋಡಿ, ಇಷ್ಟವಾದರೆ ಬಳಸಿ.', 'ok']); } catch (e) { setMsg((e as Error).name === 'AbortError' ? ['ನಿಲ್ಲಿಸಲಾಗಿದೆ.', ''] : [(e as Error).message, 'err']); } setBusy(false); };
  const copy = async () => { try { await navigator.clipboard.writeText(prompt()); setMsg(['Prompt copy ಆಯಿತು. Gemini app ನಲ್ಲಿ paste ಮಾಡಿ, ಬಂದ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಹಾಕಿ.', 'ok']); } catch { setMsg(['Copy ಗೆ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ.', 'err']); } };
  const read = () => { try { setStory(G.parse(pasted)); setMsg(['ಕಥೆ ಸಿಕ್ಕಿತು. ಓದಿ ನೋಡಿ, ಇಷ್ಟವಾದರೆ ಬಳಸಿ.', 'ok']); } catch (e) { setMsg([(e as Error).message, 'err']); } };
  const [draft, setDraft] = useState(''), take = (t: string) => { if (engine?.use(t)) { setMsg([`"${engine.title}" ಸಿದ್ಧ. ಕೆಳಗೆ ತಿದ್ದಬಹುದು, ನಂತರ “ನೋಡಿ” ಒತ್ತಿ.`, 'ok']); document.getElementById('top')?.scrollIntoView(); return true; } setMsg(['ಈಗ ಬೇರೆ ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ. ಮುಗಿದ ಮೇಲೆ ಪ್ರಯತ್ನಿಸಿ.', 'err']); return false; };
  const use = () => { if (story && take(toText(story))) { setStory(null); setPasted(''); } };
  return (
    <div className="page" id="ai-story" style={{ paddingBottom: 0 }}>
      <h1>AI Story Studio</h1><p className="lead">ಕಥೆ ತಯಾರಿಸಲು ಎರಡು ವಿಧ: ತಾನಾಗಿ ಬರುವ ಕಥೆ, ಅಥವಾ ನೀವು ಕೊಡುವ ವಿವರದಿಂದ ಕಥೆ.</p><div className="row" style={{ marginTop: 12 }}><button type="button" id="to-3d" disabled={!engine} onClick={() => { dispatchEvent(new Event('zkmap-3d')); pass('generate', engine!.tools.story() || {}); }}>ಈಗಿನ ಕಥೆಯಿಂದ 3D ವಿಡಿಯೋ</button></div>
      <StoryWays text={draft} disabled={!engine || busy} next="ಕೆಳಗೆ ಓದಿ, ಬೇಕಿದ್ದರೆ ತಿದ್ದಿ, ನಂತರ “ಈ ಕಥೆ ಬಳಸಿ” ಒತ್ತಿ." onStory={setDraft} />
      {draft && <div className="form f3-begin" style={{ marginBottom: 22 }}><label>ಬಂದ ಕಥೆ<textarea id="ai-draft" rows={10} value={draft} onChange={(e) => setDraft(e.target.value)} /></label><div className="row"><button type="button" className="main" id="ai-draft-use" disabled={!engine || busy} onClick={() => take(draft) && setDraft('')}>ಈ ಕಥೆ ಬಳಸಿ</button></div></div>}
      <h2>Gemini AI ನಿಂದ ಕಥೆ ಬರೆಸಿ</h2>
      <div className="grid2">
        <div className="form">
          <div className="two">
            <label>ಭಾಷೆ<select id="ai-lang" value={lang} onChange={(e) => setLang(e.target.value)}><option value="kn">ಕನ್ನಡ</option><option value="en">English</option></select></label>
            <label>ಬಗೆ (Genre)<select id="ai-genre" value={genre} onChange={(e) => setGenre(e.target.value)}>{Object.entries(GENRE).map(([v, [t]]) => <option key={v} value={v}>{t}</option>)}</select></label>
            <label>ದೃಶ್ಯಗಳು<select id="ai-scenes" value={scenes} onChange={(e) => setScenes(+e.target.value)}>{[2, 3, 4, 6, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
          </div>
          <label>ಕಥೆಯ ವಿಷಯ<textarea id="ai-idea" rows={3} maxLength={600} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="ಉದಾ: ಬಡ ರೈತನಿಗೆ ಮಾತನಾಡುವ ಗಿಳಿ ಸಿಗುತ್ತದೆ" /></label>
          <fieldset style={{ border: 0, margin: 0, padding: 0 }}><legend>ಪಾತ್ರಗಳು (ಬೇಕಿದ್ದರೆ)</legend><div className="row">{Object.entries(WHO).map(([v, [t]]) => <label key={v} className="row" style={{ display: 'flex', gap: 6, minHeight: 36 }}><input type="checkbox" checked={who.includes(v)} onChange={(e) => setWho(e.target.checked ? [...who, v] : who.filter((x) => x !== v))} />{t}</label>)}</div></fieldset>
        </div>
        <div className="form">
          {on ? <>
            <label>Gemini model<select id="ai-model" value={model} onChange={(e) => { G.setModel(e.target.value); setModel(e.target.value); }}>{models.map((m) => <option key={m}>{m}</option>)}</select></label>
            <div className="row">{busy ? <button type="button" onClick={() => ctl.current?.abort()}>ನಿಲ್ಲಿಸಿ</button> : <button type="button" className="main" id="ai-write" onClick={write}>{story ? 'ಮತ್ತೆ ಬರೆಸಿ' : 'AI ಕಥೆ ಬರೆಸಿ'}</button>}<button type="button" disabled={busy} onClick={() => { G.forget(); setOn(false); setMsg(['Key ಅಳಿಸಲಾಗಿದೆ.', '']); }}>Key ಅಳಿಸಿ</button></div>
          </> : <>
            <p><b>Gemini ಜೋಡಿಸಿ.</b> <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Google AI Studio</a> ನಲ್ಲಿ ಒಂದು key ಮಾಡಿ ಇಲ್ಲಿ ಹಾಕಿ. ಹಣದ billing ಸೇರಿಸಬೇಡಿ, ಉಚಿತ ಮಿತಿ ಸಾಕು. Key ಈ browser ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.</p>
            <div className="row"><input id="ai-key" type="password" autoComplete="off" aria-label="Gemini API key" value={k} onChange={(e) => setK(e.target.value)} /><button type="button" id="ai-connect" className="main" disabled={busy} onClick={connect}>ಜೋಡಿಸಿ</button></div>
          </>}
          <details><summary style={{ cursor: 'pointer', padding: '8px 0' }}>Key ಇಲ್ಲದೆ ಮಾಡಲು</summary><div className="form"><div className="row"><button type="button" id="ai-copy" onClick={copy}>1. Prompt copy</button><a className="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">2. Gemini ತೆರೆಯಿರಿ</a></div><label>3. ಉತ್ತರ ಇಲ್ಲಿ paste ಮಾಡಿ<textarea id="ai-paste" rows={3} value={pasted} onChange={(e) => setPasted(e.target.value)} /></label><div><button type="button" id="ai-read" disabled={!pasted.trim()} onClick={read}>ಕಥೆ ತೆರೆಯಿರಿ</button></div></div></details>
          <p id="ai-msg" role="status" className={msg[1]}>{msg[0]}</p>
          <p className="dim">ಕಥೆಯ ವಿಷಯ Google ಗೆ ಹೋಗುತ್ತದೆ. ಉಚಿತ ಮಿತಿಯಲ್ಲಿ ಅದನ್ನು Google ತನ್ನ ಸೇವೆ ಸುಧಾರಿಸಲು ಬಳಸಬಹುದು.</p>
        </div>
      </div>
      {story && <section id="ai-result" style={{ borderTop: '1px solid var(--line)', marginTop: 20, paddingTop: 16 }}><h2>{story.title}</h2><p className="lead">{story.description}</p><ol className="scenes">{story.scenes.map((s, i) => <li key={i}><b>{s.place}</b>{s.lines.map((l, j) => <p key={j}>{l.speaker && <b>{l.speaker}: </b>}{l.text}</p>)}</li>)}</ol><button type="button" className="main" id="ai-use" disabled={!engine || busy} onClick={use}>ಈ ಕಥೆ ಬಳಸಿ</button></section>}
    </div>
  );
}
