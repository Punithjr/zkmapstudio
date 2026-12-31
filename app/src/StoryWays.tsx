import { useEffect, useRef, useState } from 'react';
import { autoStory, blank, ideaOf, ownStory, ROLES, WHERE, type Details } from './autostory';
import * as G from './gemini';
import { GENRES } from './genres';
import { quote } from './helper';
import { promptFor, toText } from './pages/StoryAI';

const KEEP = 'zkmap-story-details';
const old = (): Details => { const b = blank(); try { const d = JSON.parse(localStorage.getItem(KEEP) || 'null'); if (!d || !Array.isArray(d.who)) return b; const who = d.who.slice(0, 4).map((w: any) => ({ name: String(w?.name || ''), role: Object.hasOwn(ROLES, w?.role) ? w.role : 'man' })); return { title: String(d.title || ''), place: Object.hasOwn(WHERE, d.place) ? d.place : b.place, who: who.length ? who : b.who, what: String(d.what || ''), end: String(d.end || '') }; } catch { return b; } };

/** the two ways to a story: the studio makes one by itself, or the person gives its details */
export default function StoryWays({ text, onStory, disabled, next }: { /** the story that is there now */ text: string; onStory: (text: string, kind: string) => void; disabled?: boolean; /** what to do when the story has come */ next: string }) {
  const [way, setWay] = useState<'auto' | 'own'>('auto'), [kind, setKind] = useState(''), [d, setD] = useState(old), [ai, setAi] = useState(true), [busy, setBusy] = useState(false), [msg, setMsg] = useState<[string, string]>(['', '']), made = useRef(''), ctl = useRef<AbortController | null>(null), has = !!G.key();
  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => { try { localStorage.setItem(KEEP, JSON.stringify(d)); } catch { /* private mode */ } }, [d]);
  const up = (o: Partial<Details>) => setD({ ...d, ...o }), part = (i: number, o: Partial<Details['who'][0]>) => up({ who: d.who.map((w, j) => (j === i ? { ...w, ...o } : w)) });
  const give = (t: string, k: string, note = '') => { made.current = t; onStory(t, k); setMsg([`${note}“${t.split('\n')[0]}” ಕಥೆ ಸಿದ್ಧ. ${next}`, 'ok']); };
  const go = async () => {
    if (way === 'own' && !d.what.trim()) { setMsg(['“ಕಥೆಯಲ್ಲಿ ಏನಾಗುತ್ತದೆ” ಎಂದು ಬರೆಯಿರಿ.', 'err']); document.getElementById('sw-what')?.focus(); return; }
    if (text.trim() && text !== made.current && !confirm('ಈಗ ಬರೆದಿರುವ ಕಥೆಯ ಜಾಗದಲ್ಲಿ ಹೊಸ ಕಥೆ ಬರುತ್ತದೆ. ಮುಂದುವರಿಸಲೇ?')) return;
    const self = () => (way === 'auto' ? autoStory(kind) : { text: ownStory(d, quote), kind });
    if (!has || !ai) { const s = self(); give(s.text, s.kind); return; }
    const c = (ctl.current = new AbortController()), kinds = Object.keys(GENRES), k = kind || (way === 'auto' ? kinds[Math.floor(Math.random() * kinds.length)] : ''); setBusy(true); setMsg(['Gemini ಕಥೆ ಬರೆಯುತ್ತಿದೆ…', '']);
    try { const s = await G.write(promptFor({ lang: 'kn', genre: k === 'children' ? 'kids' : k || 'moral', who: [], scenes: 4, idea: way === 'own' ? `${ideaOf(d)}\nಈ ವಿವರಗಳನ್ನು ಬದಲಿಸಬೇಡಿ.` : '' }), c.signal); if (!c.signal.aborted) give(toText(s), k); }
    catch (e) { if (c.signal.aborted) setMsg(['ನಿಲ್ಲಿಸಲಾಗಿದೆ.', '']); else { const s = self(); give(s.text, s.kind, `${(e as Error).message} ಆದ್ದರಿಂದ studio ತಾನೇ ಕಥೆ ಮಾಡಿದೆ. `); } } setBusy(false);
  };
  const tab = (w: 'auto' | 'own', n: string, t: string, s: string) => <button type="button" data-way={w} aria-pressed={way === w} disabled={busy} onClick={() => { setWay(w); setMsg(['', '']); }}><b>{n}. {t}</b><span>{s}</span></button>;
  const kinds = <label>ಸಿನಿಮಾ ಬಗೆ<select id="sw-kind" value={kind} onChange={(e) => setKind(e.target.value)}><option value="">{way === 'auto' ? 'ಯಾವುದಾದರೂ' : 'ಆಯ್ಕೆ ಇಲ್ಲ'}</option>{Object.entries(GENRES).map(([k, g]) => <option key={k} value={k}>{g.t}</option>)}</select></label>;
  return (
    <div className="ways">
      <div className="ways-pick" role="group" aria-label="ಕಥೆ ತಯಾರಿಸುವ ವಿಧ">{tab('auto', '1', 'Auto ಕಥೆ', 'ಒಂದು ಸಲ ಒತ್ತಿ, ಕಥೆ ತಾನಾಗಿ ಬರುತ್ತದೆ')}{tab('own', '2', 'ಕಥೆಯ ವಿವರ ಹಾಕಿ', 'ಪಾತ್ರ, ಸ್ಥಳ, ಏನಾಗುತ್ತದೆ ಎಂದು ನೀವೇ ಹೇಳಿ')}</div>
      <fieldset className="form ways-in" disabled={busy || disabled}>
        {way === 'auto' ? <div className="two">{kinds}</div> : <>
          <div className="two"><label>ಕಥೆಯ ಹೆಸರು<input id="sw-title" maxLength={48} value={d.title} onChange={(e) => up({ title: e.target.value })} placeholder="ಉದಾ: ಮಾತನಾಡುವ ಗಿಳಿ" /></label><label>ಕಥೆ ಶುರುವಾಗುವ ಸ್ಥಳ<select id="sw-place" value={d.place} onChange={(e) => up({ place: e.target.value })}>{Object.entries(WHERE).map(([k, [t]]) => <option key={k} value={k}>{t}</option>)}</select></label>{kinds}</div>
          <fieldset className="ways-who"><legend>ಪಾತ್ರಗಳು</legend>{d.who.map((w, i) => <div key={i}><input aria-label={`ಪಾತ್ರ ${i + 1}: ಹೆಸರು`} data-name={i} maxLength={28} value={w.name} onChange={(e) => part(i, { name: e.target.value })} placeholder={['ಹೆಸರು, ಉದಾ: ರಾಮಣ್ಣ', 'ಹೆಸರು, ಉದಾ: ಮೀನಾ'][i] || 'ಹೆಸರು'} /><select aria-label={`ಪಾತ್ರ ${i + 1}: ಯಾರು`} data-role={i} value={w.role} onChange={(e) => part(i, { role: e.target.value })}>{Object.entries(ROLES).map(([k, [t]]) => <option key={k} value={k}>{t}</option>)}</select><button type="button" aria-label={`ಪಾತ್ರ ${i + 1} ತೆಗೆಯಿರಿ`} disabled={d.who.length < 2} onClick={() => up({ who: d.who.filter((_, j) => j !== i) })}>ತೆಗೆಯಿರಿ</button></div>)}{d.who.length < 4 && <button type="button" id="sw-more" onClick={() => up({ who: [...d.who, { name: '', role: 'man' }] })}>ಇನ್ನೊಂದು ಪಾತ್ರ</button>}</fieldset>
          <label>ಕಥೆಯಲ್ಲಿ ಏನಾಗುತ್ತದೆ<textarea id="sw-what" rows={5} maxLength={3000} value={d.what} onChange={(e) => up({ what: e.target.value })} placeholder={'ರಾಮಣ್ಣ ಕಾಡಿಗೆ ಹೋದನು. ಅಲ್ಲಿ ಒಂದು ಗಿಳಿ ಸಿಕ್ಕಿತು.\nಗಿಳಿ: "ನನ್ನನ್ನು ಮನೆಗೆ ಕರೆದುಕೊಂಡು ಹೋಗು!"'} /></label>
          <label>ಕೊನೆಯಲ್ಲಿ ಏನಾಗುತ್ತದೆ (ಬೇಕಿದ್ದರೆ)<textarea id="sw-end" rows={2} maxLength={800} value={d.end} onChange={(e) => up({ end: e.target.value })} placeholder="ಎಲ್ಲರೂ ಸಂತೋಷದಿಂದ ಕುಣಿದರು." /></label></>}
        {has && <label className="row chk"><input type="checkbox" id="sw-ai" checked={ai} onChange={(e) => setAi(e.target.checked)} />Gemini AI ಬರೆಯಲಿ (ವಿವರ Google ಗೆ ಹೋಗುತ್ತದೆ)</label>}
      </fieldset>
      <div className="row">{busy ? <button type="button" onClick={() => ctl.current?.abort()}>ನಿಲ್ಲಿಸಿ</button> : <button type="button" className="main" id="sw-go" disabled={disabled} onClick={go}>{way === 'own' ? 'ಈ ವಿವರದಿಂದ ಕಥೆ ಮಾಡಿ' : made.current ? 'ಇನ್ನೊಂದು ಕಥೆ ತನ್ನಿ' : 'Auto ಕಥೆ ತನ್ನಿ'}</button>}</div>
      <p id="sw-msg" role="status" className={msg[1]}>{msg[0]}</p>
    </div>
  );
}
