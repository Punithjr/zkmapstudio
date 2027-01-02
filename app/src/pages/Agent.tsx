import { useEffect, useRef, useState } from 'react';
import * as A from '../agent';
import * as F from '../film';
import type { Film } from '../film';
import * as G from '../gemini';
import { GENRES } from '../genres';
import { halfOf, partOf } from '../half';
import { Icon } from '../icons';
import { now, safe, save, SHAPES, SIZES, why, type Made } from '../make3d';
import { toEditor, toPoster, pass, send } from '../open';
import type { Engine } from '../studio';
import { PLACES } from '../world';

type Row = { state: 'now' | 'done' | 'note' | 'err'; text: string; part?: number };
const SAY = { now: 'ನಡೆಯುತ್ತಿದೆ', done: 'ಮುಗಿದಿದೆ', note: 'ಗಮನಿಸಿ', err: 'ಆಗಲಿಲ್ಲ' }, LAST = 'zkmap-agent';
const old = (): Film | null => { try { const id = localStorage.getItem(LAST); return F.films().find((x) => x.film.id === id)?.film || null; } catch { return null; } };

export default function Agent({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [idea, setIdea] = useState(''), [kind, setKind] = useState(''), [shape, setShape] = useState('16:9'), [size, setSize] = useState('720'), [ai, setAi] = useState(true), [wait, setWait] = useState(true), [rows, setRows] = useState<Partial<Record<A.Step, Row>>>({}), [busy, setBusy] = useState(false), [asking, setAsking] = useState(false), [msg, setMsg] = useState<[string, string]>(['', '']), [story, setStory] = useState(''), [film, setFilm] = useState<Film | null>(null), [pics, setPics] = useState<string[]>([]), [out, setOut] = useState<(Made & { url: string; name: string }) | null>(null), [left, setLeft] = useState<Film | null>(old), [has, setHas] = useState(!!G.key());
  const ctl = useRef<AbortController | null>(null), yes = useRef<(() => void) | null>(null), view = useRef<HTMLCanvasElement>(null), step = useRef<A.Step>('story'), shots = useRef<string[]>([]), tools = engine?.tools;
  useEffect(() => { if (active) setHas(!!G.key()); }, [active]); useEffect(() => () => ctl.current?.abort(), []);
  /** the film is kept as soon as it is there, so a closed page loses only the video */
  const keep = (f: Film) => { const l = F.films(), i = l.findIndex((x) => x.film.id === f.id), one = { film: f, pic: shots.current[0] || '' }; if (i >= 0) l[i] = one; else l.unshift(one); if (!F.keep(l)) return false; try { localStorage.setItem(LAST, f.id); } catch { /* only a wish */ } dispatchEvent(new Event('zkmap-films')); return true; };
  const work = async (again?: Film) => {
    if (!tools || busy) return; if (now.making) { setMsg(['ಬೇರೆ ಪುಟದಲ್ಲಿ ಒಂದು ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಶುರು ಮಾಡಿ.', 'err']); return; }
    const was = halfOf(again), c = (ctl.current = new AbortController()), a: A.Ask = { idea, kind, shape: again?.aspect || shape, p: was ? Math.min(was.W, was.H) : SIZES[size][1], ai, wait }; setBusy(true); setMsg(['', '']); setRows(again ? { story: { state: 'done', text: `“${again.title}”, ಹಿಂದೆ ಉಳಿಸಿದ್ದು.` } } : {}); setStory(''); setFilm(again || null); setPics([]); shots.current = []; setLeft(null); setOut((o) => { if (o) URL.revokeObjectURL(o.url); return null; });
    const h: A.Hands = {
      tools, signal: c.signal, at: (s, state, text, part) => { step.current = s; setRows((r) => ({ ...r, [s]: { state, text, part } })); }, story: setStory, film: setFilm, pic: (i, u) => { shots.current[i] = u; setPics([...shots.current]); },
      see: (x) => { const v = view.current; if (!v) return; v.width = Math.min(1280, x.width); v.height = Math.round(v.width * x.height / x.width); v.getContext('2d')!.drawImage(x, 0, 0, v.width, v.height); },
      go: () => new Promise((ok, no) => { setAsking(true); yes.current = ok; c.signal.addEventListener('abort', () => no(new Error('stop')), { once: true }); })
    };
    try {
      const f = again || await A.prepare(a, h), kept = keep(f); if (wait && !again) { await h.go(); } setAsking(false);
      const r = await A.produce(f, a, h); setOut({ ...r.made, url: URL.createObjectURL(r.made.blob), name: `${safe(f.title)}.mp4` }); try { localStorage.removeItem(LAST); } catch { /* nothing to forget */ }
      setMsg(r.ok ? [`“${f.title}” ಸಿನಿಮಾ ಸಿದ್ಧ. Download ಮಾಡಿ ಇಟ್ಟುಕೊಳ್ಳಿ.${kept ? '' : ' ಜಾಗ ಸಾಲದ ಕಾರಣ film ಅನ್ನು 3D Film Studio ದಲ್ಲಿ ಉಳಿಸಲು ಆಗಲಿಲ್ಲ.'}`, kept ? 'ok' : 'err'] : ['ವಿಡಿಯೋ ಬಂದಿದೆ, ಆದರೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ ತೊಂದರೆ ಕಂಡಿತು. ಮೇಲಿನ ವಿವರ ನೋಡಿ.', 'err']);
    } catch (e) {
      const m = (e as Error).message, stop = m === 'stop' || c.signal.aborted, t = stop ? 'ನಿಲ್ಲಿಸಲಾಗಿದೆ.' : m === 'story' ? 'ಇದರಿಂದ ಕಥೆ ಸಿಗಲಿಲ್ಲ. ಎರಡು ಮೂರು ವಾಕ್ಯ ಬರೆಯಿರಿ.' : m === 'blank' ? 'ದೃಶ್ಯದ ಚಿತ್ರ ಖಾಲಿ ಬಂದಿದೆ. ಪುಟವನ್ನು refresh ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : why(e); setRows((r) => ({ ...r, [step.current]: { state: 'err', text: t } })); setLeft(old()); setMsg([stop ? 'Agent ನಿಂತಿದೆ.' : 'Agent ಮುಂದುವರಿಯಲಿಲ್ಲ. ಎಲ್ಲಿ ನಿಂತಿತು ಎಂದು ಮೇಲೆ ಇದೆ.', stop ? '' : 'err']);
    } setAsking(false); setBusy(false);
  };
  const half = busy ? undefined : halfOf(left), running = Object.keys(rows).length > 0;
  return (
    <section className="page ag" id="agent">
      <h1>ಸಿನಿಮಾ Agent</h1><p className="lead">ನೀವು ಹೇಳಿ, agent ಮಾಡುತ್ತದೆ: ಕಥೆ, ಪಾತ್ರ, ದೃಶ್ಯ, ಧ್ವನಿ, ವಿಡಿಯೋ. ಪ್ರತಿ ಹಂತವನ್ನು ತಾನೇ ಪರಿಶೀಲಿಸುತ್ತದೆ.</p>
      <fieldset className="form ag-ask" disabled={busy}>
        <label>ಯಾವ ಸಿನಿಮಾ ಬೇಕು?<textarea id="ag-idea" rows={5} maxLength={6000} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder={'ವಿಷಯ ಅಥವಾ ಪೂರ್ತಿ ಕಥೆ ಬರೆಯಿರಿ. ಖಾಲಿ ಬಿಟ್ಟರೆ agent ತಾನೇ ಕಥೆ ತರುತ್ತದೆ.\n\nರಾಮು: "ಬಾ ಗೌರಿ, ಹೊಲಕ್ಕೆ ಹೋಗೋಣ."'} /></label>
        <div className="two"><label>ಬಗೆ<select id="ag-kind" value={kind} onChange={(e) => setKind(e.target.value)}><option value="">ತಾನಾಗಿ</option>{Object.entries(GENRES).map(([k, g]) => <option key={k} value={k}>{g.t}</option>)}</select></label><label>ಆಕಾರ<select id="ag-shape" value={shape} onChange={(e) => setShape(e.target.value)}>{Object.entries(SHAPES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label><label>ಗಾತ್ರ<select id="ag-size" value={size} onChange={(e) => setSize(e.target.value)}>{Object.entries(SIZES).map(([k, [n]]) => <option key={k} value={k}>{n}</option>)}</select></label></div>
        <label className="row chk"><input type="checkbox" id="ag-wait" checked={wait} onChange={(e) => setWait(e.target.checked)} />ವಿಡಿಯೋ ಮಾಡುವ ಮೊದಲು ದೃಶ್ಯಗಳನ್ನು ನನಗೆ ತೋರಿಸು</label>
        {has ? <label className="row chk"><input type="checkbox" id="ag-ai" checked={ai} onChange={(e) => setAi(e.target.checked)} />ವಿಷಯದಿಂದ ಕಥೆಯನ್ನು Gemini AI ಬರೆಯಲಿ (ವಿಷಯ Google ಗೆ ಹೋಗುತ್ತದೆ)</label> : <p className="dim">ಬರೀ ವಿಷಯ ಕೊಟ್ಟು ಹೊಸ ಕಥೆ ಬರೆಸಲು <a href="#story">AI Story Studio</a> ದಲ್ಲಿ ನಿಮ್ಮ ಉಚಿತ Gemini key ಸೇರಿಸಿ. ಪೂರ್ತಿ ಕಥೆ ಬರೆದರೆ key ಬೇಡ.</p>}
      </fieldset>
      <div className="row"><button type="button" className={busy ? '' : 'main'} id="ag-go" disabled={!tools} onClick={() => (busy ? ctl.current?.abort() : work())}>{busy ? 'ನಿಲ್ಲಿಸಿ' : 'ಸಿನಿಮಾ ಮಾಡು'}</button>{!busy && left && <button type="button" id="ag-on" onClick={() => work(left)}>“{left.title}” ಮುಂದುವರಿಸಿ{half ? ` (ವಿಡಿಯೋ ${partOf(half)}% ಆಗಿದೆ)` : ''}</button>}</div>
      {running && <ol className="ag-steps" id="ag-steps">{(Object.entries(A.STEPS) as [A.Step, string][]).map(([k, t], i) => { const r = rows[k]; return <li key={k} data-state={r?.state || 'wait'}><i aria-hidden="true">{i + 1}</i><div><b>{t}</b> <small>{r ? SAY[r.state] : 'ಕಾಯುತ್ತಿದೆ'}</small>{r && <p>{r.text}</p>}{r?.state === 'now' && !asking && <progress value={r.part} max={1} aria-label={t} />}</div></li>; })}</ol>}
      {asking && <div className="ag-ok" role="status"><p>ದೃಶ್ಯಗಳು ಸಿದ್ಧ. ಕೆಳಗೆ ನೋಡಿ. ಸರಿಯಿದ್ದರೆ ವಿಡಿಯೋ ಶುರು ಮಾಡಿ. ಅದಕ್ಕೆ ಸಮಯ ಬೇಕು, ಮುಗಿಯುವವರೆಗೆ ಪುಟ ತೆರೆದಿಡಿ.</p><div className="row"><button type="button" className="main" id="ag-yes" onClick={() => yes.current?.()}>ಸರಿ, ವಿಡಿಯೋ ಮಾಡು</button><button type="button" id="ag-edit" onClick={() => { const f = film; ctl.current?.abort(); if (f) pass('film3d', f); }}>3D Film Studio ದಲ್ಲಿ ತಿದ್ದಿ</button></div></div>}
      <p id="ag-msg" role="status" className={msg[1]}>{msg[0]}</p>
      {rows.video?.state === 'now' && <canvas ref={view} className="g3-live" width={1280} height={720} aria-label="ತಯಾರಾಗುತ್ತಿರುವ ವಿಡಿಯೋ" />}
      {out && <div className="m3-out" id="ag-out"><video src={out.url} poster={pics[0]} controls playsInline /><div className="row"><button type="button" className="main" id="ag-down" onClick={() => save(out.blob, out.name)}>Download</button><button type="button" onClick={() => send('player', out.blob, out.name)}>Player ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-edit="1" onClick={() => toEditor(out.blob, out.name)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-poster="1" onClick={() => toPoster(out.blob, out.name)}>Poster ಮಾಡಿ</button>{film && <button type="button" onClick={() => pass('film3d', film)}>3D Film Studio ದಲ್ಲಿ ತಿದ್ದಿ</button>}</div></div>}
      {film && pics.length > 0 && <><h2>{film.title}</h2><ol className="g3-scenes">{film.scenes.map((s, i) => <li key={s.id}><div className="g3-pic" style={{ aspectRatio: film.aspect.replace(':', '/') }}>{pics[i] ? <img src={pics[i]} alt={`ದೃಶ್ಯ ${i + 1}: ${PLACES[s.place]}`} /> : <span>ಕಾಯುತ್ತಿದೆ…</span>}</div><b>ದೃಶ್ಯ {i + 1}: {PLACES[s.place]}</b></li>)}</ol></>}
      {story && <details className="ag-story"><summary>ಕಥೆ ಓದಿ</summary><p>{story}</p></details>}
      {!running && <p className="dim ag-hint"><Icon n="film3d" /> ಎಲ್ಲಾ ಕೆಲಸ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ನಡೆಯುತ್ತದೆ, ಉಚಿತ.</p>}
    </section>
  );
}
