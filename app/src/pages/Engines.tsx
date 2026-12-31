import { useEffect, useRef, useState } from 'react';
import type { Engine } from '../studio';
import { GROUPS, test, UNITS, why, type State, type Unit } from '../engines';

type Res = { s: 'run' | 'ok' | 'bad'; text: string; secs?: number; pic?: string; audio?: string; video?: string };
const free = (r?: Res) => { for (const u of [r?.pic, r?.audio, r?.video]) if (u) URL.revokeObjectURL(u); };

export default function Engines({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [st, setSt] = useState<Record<string, State>>({}), [res, setRes] = useState<Record<string, Res>>({}), [busy, setBusy] = useState(''), [msg, setMsg] = useState(''), ctl = useRef<AbortController | null>(null), kept = useRef(res); kept.current = res;
  const look = async () => { const l = await Promise.all(UNITS.map(async (u) => [u.id, u.state ? await Promise.resolve().then(u.state).catch((): State => ({ s: 'no', text: 'ಸ್ಥಿತಿ ಗೊತ್ತಾಗಲಿಲ್ಲ' })) : { s: 'ready', text: '' }] as [string, State])); setSt(Object.fromEntries(l)); return Object.fromEntries(l) as Record<string, State>; };
  // a key or a download may have changed on another page
  useEffect(() => { if (active) void look(); }, [active]);
  useEffect(() => () => { ctl.current?.abort(); Object.values(kept.current).forEach(free); }, []);
  const put = (id: string, r?: Res) => setRes((o) => { if (o[id] !== r) free(o[id]); const n = { ...o }; if (r) n[id] = r; else delete n[id]; return n; });
  const one = async (u: Unit, stop: AbortSignal) => {
    put(u.id, { s: 'run', text: 'ಪರೀಕ್ಷೆ ನಡೆಯುತ್ತಿದೆ…' }); const t0 = performance.now(), secs = () => (performance.now() - t0) / 1000;
    try { const o = await test(u, engine!.tools, (text) => { if (!stop.aborted) put(u.id, { s: 'run', text }); }, stop), at = (b?: Blob) => (b ? URL.createObjectURL(b) : undefined); put(u.id, { s: 'ok', text: o.text, secs: secs(), pic: at(o.pic), audio: at(o.audio), video: at(o.video) }); return true; }
    catch (e) { if (stop.aborted) { put(u.id); return false; } put(u.id, { s: 'bad', text: why(e), secs: secs() }); return false; }
  };
  const go = async (l: Unit[], name: string) => {
    if (busy || !engine) return; const c = ctl.current = new AbortController(); setBusy(name); setMsg(''); const now = await look(), todo = l.filter((u) => u.run && now[u.id].s === 'ready'); let ok = 0, n = 0;
    for (const u of todo) { if (c.signal.aborted) break; if (name === 'all') setMsg(`${n + 1} / ${todo.length}: ${u.t}`); if (await one(u, c.signal)) ok++; if (!c.signal.aborted) n++; }
    if (name === 'all') { const left = UNITS.length - todo.length; setMsg(c.signal.aborted ? `ನಿಲ್ಲಿಸಲಾಯಿತು. ${n} ಪರೀಕ್ಷೆ ಮುಗಿದಿವೆ.` : `${todo.length} ರಲ್ಲಿ ${ok} engine ಕೆಲಸ ಮಾಡುತ್ತಿವೆ.${n > ok ? ` ${n - ok} ಕೆಲಸ ಮಾಡಲಿಲ್ಲ, ಕಾರಣ ಕೆಳಗಿದೆ.` : ''}${left ? ` ${left} ಪರೀಕ್ಷಿಸಿಲ್ಲ.` : ''}`); }
    setBusy(''); void look();
  };
  const badge = (u: Unit): [string, string] => { const r = res[u.id], s = st[u.id]; return r?.s === 'run' ? ['dim', 'ಪರೀಕ್ಷೆ ನಡೆಯುತ್ತಿದೆ'] : r?.s === 'ok' ? ['ok', u.net ? 'ಸೇವೆ ಸಿಗುತ್ತಿದೆ' : 'ಕೆಲಸ ಮಾಡುತ್ತಿದೆ'] : r?.s === 'bad' ? ['err', 'ಕೆಲಸ ಮಾಡಲಿಲ್ಲ'] : !s ? ['dim', 'ನೋಡುತ್ತಿದೆ…'] : s.s === 'ready' ? ['dim', u.run ? 'ಇನ್ನೂ ಪರೀಕ್ಷಿಸಿಲ್ಲ' : 'ಲಭ್ಯವಿದೆ'] : ['need', s.text]; };
  return <div className="page" id="engines"><h1>AI Engines</h1><p className="lead">Studio ದ ಎಲ್ಲಾ engine ಗಳು ಒಂದೇ ಕಡೆ. ಪ್ರತಿಯೊಂದನ್ನೂ ಇಲ್ಲೇ ಪರೀಕ್ಷಿಸಬಹುದು. ಪರೀಕ್ಷೆ ನಿಜವಾಗಿ ಒಂದು ಚಿಕ್ಕ ಕೆಲಸ ಮಾಡಿ ಫಲಿತಾಂಶ ತೋರಿಸುತ್ತದೆ.</p>
    <div className="row" style={{ marginTop: 18 }}>{busy === 'all' ? <button type="button" id="en-stop" onClick={() => ctl.current?.abort()}>ನಿಲ್ಲಿಸಿ</button> : <button type="button" className="main" id="en-all" disabled={!engine || !!busy} onClick={() => go(UNITS.filter((u) => !u.slow), 'all')}>ಎಲ್ಲವನ್ನೂ ಪರೀಕ್ಷಿಸಿ</button>}<span className="dim">ಮೊದಲ ಸಲ ಸುಮಾರು 80 MB ಇಳಿಯುತ್ತದೆ.</span></div>
    <p id="en-msg" role="status" style={{ marginTop: 10, minHeight: 26 }}>{msg}</p>
    {GROUPS.map(([g, l]) => <section key={g}><h2>{g}</h2><ul className="eng">{l.map((u) => { const r = res[u.id], s = st[u.id], [k, b] = badge(u); return <li key={u.id} id={`en-${u.id}`} data-s={r?.s || s?.s || ''}>
      <div><h3>{u.t}</h3><p className="dim">{u.about}</p>{s?.s === 'ready' && s.text && !r && <p className="dim">{s.text}.</p>}</div>
      <div className="side2"><b className={k}>{b}{r?.s === 'ok' && r.secs! >= 0.05 ? <small> {r.secs!.toFixed(1)} ಸೆ</small> : null}</b><span className="dim">{u.net ? 'Online' : 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ'}</span></div>
      <div className="row">{busy === u.id ? <button type="button" onClick={() => ctl.current?.abort()}>ನಿಲ್ಲಿಸಿ</button> : u.run && s?.s === 'ready' && <button type="button" aria-label={`${u.t} ಪರೀಕ್ಷಿಸಿ`} disabled={!engine || !!busy} onClick={() => go([u], u.id)}>ಪರೀಕ್ಷಿಸಿ</button>}<a className="btn" href={`#${u.page}`} aria-label={`${u.t}: ${u.at} ತೆರೆಯಿರಿ`}>{u.at}</a></div>
      {(r || (u.slow && s?.s === 'ready')) && <div className="res">{r ? <p className={r.s === 'bad' ? 'err' : ''} role={r.s === 'bad' ? 'alert' : undefined}>{r.text}</p> : <p className="dim">{u.slow}, ಆದ್ದರಿಂದ "ಎಲ್ಲವನ್ನೂ ಪರೀಕ್ಷಿಸಿ" ಯಲ್ಲಿ ಸೇರಿಲ್ಲ.</p>}{r?.pic && <img src={r.pic} alt={`${u.t} ತಯಾರಿಸಿದ ಚಿತ್ರ`} />}{r?.audio && <audio controls src={r.audio} />}{r?.video && <video controls playsInline preload="auto" src={r.video} />}</div>}
    </li>; })}</ul></section>)}
  </div>;
}
