import { useEffect, useRef, useState, type RefObject } from 'react';
import { Trouble } from '../aivid';
import { STYLES } from '../compose';
import * as ff from '../ffmpeg';
import * as I from '../imagine';
import * as K from '../kanvoice';
import type { Tools } from '../studio';
import { save } from '../make3d';

const KEY = 'zkmap-dub-v1', uid = () => Math.random().toString(36).slice(2, 9), fresh = (at = 0.3, who = 'parler:anu'): K.Line => ({ id: uid(), at, who, text: '' });
interface Kept { lines: K.Line[]; music: string; old: number; back: boolean }
const load = (): Kept => { try { const k = JSON.parse(localStorage.getItem(KEY) || ''); const lines = (k.lines as K.Line[]).filter((l) => l && typeof l.text === 'string').slice(0, 60).map((l) => ({ id: uid(), at: Math.max(0, +l.at || 0), who: K.whoOf(l.who).id, text: l.text.slice(0, 400) })); return { lines: lines.length ? lines : [fresh()], music: Object.hasOwn(STYLES, k.music) ? k.music : '', old: +k.old || 0, back: k.back !== false }; } catch { return { lines: [fresh()], music: '', old: 0, back: true }; } };
/** Kannada speech for the video in the player: lines, characters, music; out comes a new video */
export default function Dub({ tools, file, video, secs, done, lock }: { tools: Tools | null; file: File; video: RefObject<HTMLVideoElement | null>; secs: number; done: (f: File) => void; lock: (on: boolean) => void }) {
  const [k, setK] = useState<Kept>(load), [pick, setPick] = useState(''), [q, setQ] = useState(''), [news, setNews] = useState<[string, string]>(['', '']), [part, setPart] = useState(0), [out, setOut] = useState<File | null>(null);
  const ctl = useRef<AbortController | null>(null), own = useRef<File | null>(null), box = useRef<HTMLInputElement>(null), ear = useRef<AudioContext | null>(null);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(k)); } catch { /* full */ } }, [k]);
  useEffect(() => { if (file !== own.current) setOut(null); }, [file]);
  useEffect(() => () => { ctl.current?.abort(); void ear.current?.close(); }, []);
  const set = (id: string, o: Partial<K.Line>) => setK((x) => ({ ...x, lines: x.lines.map((l) => (l.id === id ? { ...l, ...o } : l)) })), now = () => +(video.current?.currentTime || 0).toFixed(1), busy = !!part;
  const work = async (f: (say: (s: string, p: number) => void, s: AbortSignal) => Promise<[string, string]>, far: boolean) => {
    if (!tools || ctl.current) return; if (far && !I.setting('hfvoice')) { if (!confirm('ನೀವು ಬರೆದ ಮಾತು ಹೊರಗಿನ ಧ್ವನಿ ಸೇವೆಗೆ (Hugging Face ಅಥವಾ Google) ಹೋಗುತ್ತದೆ. ವಿಡಿಯೋ ಹೋಗುವುದಿಲ್ಲ. ಮುಂದುವರಿಸಲೇ?')) return; I.setSetting('hfvoice', '1'); }
    const c = ctl.current = new AbortController(); setPart(0.01); setNews(['ಶುರುವಾಗುತ್ತಿದೆ…', '']); lock(true);
    try { const r = await f((s, p) => { if (!c.signal.aborted) { setNews([s, '']); setPart(Math.max(0.01, p)); } }, c.signal); setNews(r); }
    catch (e) { if (c.signal.aborted) setNews(['ನಿಲ್ಲಿಸಲಾಗಿದೆ.', '']); else { if (!(e instanceof Trouble)) console.error(e); setNews([e instanceof Error && /[\u0C80-\u0CFF]/.test(e.message) ? e.message : 'ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'err']); } }
    finally { ctl.current = null; setPart(0); lock(false); }
  };
  const far = (l: K.Line[]) => l.some((x) => x.text.trim() && K.whoOf(x.who).eng !== 'espeak');
  const hear = (l: K.Line) => { ear.current ||= new AudioContext(); const x = ear.current; void x.resume(); return work(async (say, s) => { const a = await K.speak(l.text, K.whoOf(l.who), tools!, say, s), n = x.createBufferSource(); n.buffer = a; n.connect(x.destination); n.start(); return [`${K.whoOf(l.who).t}: ${a.duration.toFixed(1)} ಸೆಕೆಂಡ್.`, 'ok']; }, far([l])); };
  const make = () => work(async (say, s) => {
    video.current?.pause(); const r = await K.dub(file, secs, k.lines, k, tools!, say, s), f = new File([r.blob], `${file.name.replace(/\.\w+$/, '').replace(/ ಕನ್ನಡ$/, '')} ಕನ್ನಡ.mp4`, { type: 'video/mp4' }); own.current = f; setOut(f); done(f);
    return [`ಕನ್ನಡ ವಿಡಿಯೋ ಸಿದ್ಧ. ಮೇಲೆ ನೋಡಿ.${r.moved ? ` ${r.moved} ಮಾತು ಒಂದರ ಮೇಲೆ ಒಂದು ಬರದಂತೆ ಸ್ವಲ್ಪ ಮುಂದೆ ಹಾಕಲಾಗಿದೆ.` : ''}${r.weak ? ` ಗಮನಿಸಿ: ${r.weak} ಮಾತಿಗೆ ಸಹಜ ಧ್ವನಿ ಸಿಗಲಿಲ್ಲ, ಸಾಧನದ ಯಂತ್ರ ಧ್ವನಿ ಬಂದಿದೆ. ಕಾರಣ: ${r.why}` : ''}`, r.weak ? 'warn' : 'ok'];
  }, far(k.lines));
  const found = pick ? K.search(q) : [];
  return (
    <section className="form dub" id="dub"><h2>ಕನ್ನಡ Dubbing</h2><p>ಈ ವಿಡಿಯೋಗೆ ಕನ್ನಡ ಮಾತು ಹಾಕಿ. ಹಳೆಯ ಧ್ವನಿ ಹೋಗುತ್ತದೆ, ಕನ್ನಡ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.</p>
      <fieldset className="form" disabled={busy || !tools}>
        {k.lines.map((l, i) => { const p = K.whoOf(l.who); return <div key={l.id} className="dub-line" data-line={i}>
          <div className="row"><button type="button" className="dub-who" data-who={i} aria-expanded={pick === l.id} onClick={() => { setPick(pick === l.id ? '' : l.id); setQ(''); setTimeout(() => box.current?.focus(), 30); }}><b>{p.t}</b><small>{p.who}, {p.about}</small></button><label className="row">ಸೆಕೆಂಡ್<input type="number" min={0} max={Math.floor(secs)} step={0.1} value={l.at} onChange={(e) => set(l.id, { at: Math.max(0, +e.target.value || 0) })} /></label><button type="button" onClick={() => set(l.id, { at: now() })}>ಈಗಿನ ಜಾಗ</button></div>
          {pick === l.id && <div className="dub-find"><input ref={box} id="dub-search" type="search" placeholder="ಪಾತ್ರ ಹುಡುಕಿ: ಅಜ್ಜ, ಮಗು, ಹೆಣ್ಣು, ಸಂತೋಷ…" aria-label="ಪಾತ್ರ ಹುಡುಕಿ" value={q} onChange={(e) => setQ(e.target.value)} /><div className="dub-people" role="list">{found.map((x) => <button key={x.id} type="button" role="listitem" data-char={x.id} aria-pressed={x.id === l.who} onClick={() => { set(l.id, { who: x.id }); setPick(''); }}><b>{x.t}</b><small>{x.who}, {x.about}</small><small>{K.ENGINES[x.eng].t}{K.ready(x) ? '' : ' (key ಬೇಕು)'}</small></button>)}{!found.length && <p>ಈ ಹೆಸರಿನ ಪಾತ್ರ ಇಲ್ಲ. "ಗಂಡು", "ಹೆಣ್ಣು", "ಮಗು" ಎಂದು ಹುಡುಕಿ.</p>}</div></div>}
          <textarea rows={2} maxLength={400} aria-label={`ಮಾತು ${i + 1}`} placeholder="ಇಲ್ಲಿ ಕನ್ನಡ ಮಾತು ಬರೆಯಿರಿ" value={l.text} onChange={(e) => set(l.id, { text: e.target.value })} />
          <div className="row"><button type="button" data-hear={i} disabled={!l.text.trim()} onClick={() => hear(l)}>ಕೇಳಿ</button>{k.lines.length > 1 && <button type="button" data-drop={i} onClick={() => setK({ ...k, lines: k.lines.filter((x) => x.id !== l.id) })}>ತೆಗೆಯಿರಿ</button>}</div></div>; })}
        <div className="row"><button type="button" id="dub-add" disabled={k.lines.length >= 60} onClick={() => setK({ ...k, lines: [...k.lines, fresh(Math.min(secs, Math.max(now(), +(k.lines.at(-1)!.at + 3).toFixed(1))), k.lines.at(-1)!.who)] })}>ಮಾತು ಸೇರಿಸಿ</button></div>
        <div className="two"><label>ಸಂಗೀತ<select id="dub-music" value={k.music} onChange={(e) => setK({ ...k, music: e.target.value })}><option value="">ಬೇಡ</option>{Object.entries(STYLES).map(([id, s]) => <option key={id} value={id}>{s.t}</option>)}</select></label><label>ವಿಡಿಯೋದ ಹಳೆಯ ಧ್ವನಿ<select id="dub-old" value={k.old} onChange={(e) => setK({ ...k, old: +e.target.value })}><option value={0}>ತೆಗೆಯಿರಿ, ಕನ್ನಡ ಮಾತ್ರ</option><option value={0.15}>ಹಿಂದೆ ಸಣ್ಣಗೆ ಇರಲಿ</option></select></label></div>
        <label className="row chk"><input id="dub-back" type="checkbox" checked={k.back} onChange={(e) => setK({ ...k, back: e.target.checked })} />ಸಹಜ ಧ್ವನಿ ಸಿಗದಿದ್ದರೆ ಸಾಧನದ ಧ್ವನಿ ಬಳಸಿ</label>
        <div className="row"><button type="button" className="main" id="dub-make" disabled={!secs || !Number.isFinite(secs) || !k.lines.some((l) => l.text.trim())} onClick={make}>ಕನ್ನಡ ವಿಡಿಯೋ ತಯಾರಿಸಿ</button></div></fieldset>
      {busy && <div className="row"><progress value={part} max={1} aria-label="Dubbing ಪ್ರಗತಿ" /><button type="button" id="dub-stop" onClick={() => { if (part > 0.87) ff.cancel(); ctl.current?.abort(); setNews(['ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…', '']); }}>ನಿಲ್ಲಿಸಿ</button></div>}
      <p id="dub-news" role="status" className={news[1]}>{news[0]}</p>{out && !busy && <div className="row"><button type="button" id="dub-down" onClick={() => save(out, out.name)}>Download</button></div>}
      <p className="dim">ಬಾಯಿ ಚಲನೆ ಕನ್ನಡ ಅಕ್ಷರಕ್ಕೆ ಸರಿಯಾಗಿ ಹೊಂದುವುದಿಲ್ಲ, ಧ್ವನಿ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ.</p>
    </section>
  );
}
