import { useEffect, useRef, useState } from 'react';
import * as F from '../film';
import type { Film } from '../film';
import { about, clock, dims, filmMp4, lineOf, moveMp4, now, oneWay, safe, save, SHAPES, SIZES, why, type Clips } from '../make3d';
import * as M from '../motion';
import type { Motion } from '../motion';
import { BACKS } from '../movestage';
import { toEditor, send } from '../open';
import type { Engine } from '../studio';

type Row = { key: string; name: string; pic: string; secs: number; draft: boolean; film?: Film; move?: Motion };
type State = { s: 'wait' | 'now' | 'done' | 'err' | 'off'; t: string; url?: string; blob?: Blob; file?: string; about?: string };
const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
/** everything that can become a video: what was saved, and work that is open but not saved yet */
function rows(): Row[] {
  const films = F.films(), moves = M.motions(), o: Row[] = [], d = read('zkmap-film3d-draft'), e = read('zkmap-moves3d-draft'), len = (f: Film) => F.timeline(oneWay(f)).total;
  if (d?.scenes) { const f = F.fix(d), x = films.find((y) => y.film.id === f.id); if (!x || JSON.stringify(x.film) !== JSON.stringify(f)) o.push({ key: 'fd', name: f.title || 'ಹೆಸರಿಲ್ಲದ film', pic: x?.pic || '', secs: len(f), draft: true, film: f }); }
  for (const x of films) o.push({ key: 'f:' + x.film.id, name: x.film.title, pic: x.pic, secs: len(x.film), draft: false, film: x.film });
  if (e?.blocks) { const m = M.fixMotion(e), x = moves.find((y) => y.motion.id === m.id); if (!x || JSON.stringify(x.motion) !== JSON.stringify(m)) o.push({ key: 'md', name: m.name || 'ಹೆಸರಿಲ್ಲದ ಚಲನೆ', pic: x?.pic || '', secs: M.total(m), draft: true, move: m }); }
  for (const x of moves) o.push({ key: 'm:' + x.motion.id, name: x.motion.name, pic: x.pic, secs: M.total(x.motion), draft: false, move: x.motion }); return o;
}
export default function Export3D({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [list, setList] = useState<Row[]>(rows), [on, choose] = useState<string[]>([]), [state, setState] = useState<Record<string, State>>({}), [busy, setBusy] = useState(false), [prog, setProg] = useState(0), [msg, setMsg] = useState<[string, string]>(['', '']), [size, setSize] = useState('1080'), [shape, setShape] = useState('own'), [fps, setFps] = useState('24'), [back, setBack] = useState('studio'), [copied, setCopied] = useState('');
  const stop = useRef(false), view = useRef<HTMLCanvasElement>(null), tools = engine?.tools, clips = useRef<Clips>(new Map());
  const setOn = (l: string[]) => { choose(l); setMsg(['', '']); };
  const load = () => { const l = rows(); setList(l); choose((o) => o.filter((k) => l.some((x) => x.key === k))); };
  useEffect(() => { if (active && !busy) load(); }, [active]);
  useEffect(() => { const a = () => { if (!now.making) load(); }; addEventListener('zkmap-films', a); addEventListener('zkmap-moves', a); return () => { removeEventListener('zkmap-films', a); removeEventListener('zkmap-moves', a); }; }, []);
  const mark = (k: string, s: State) => setState((o) => { if (o[k]?.url && o[k].url !== s.url) URL.revokeObjectURL(o[k].url!); return { ...o, [k]: s }; }), shapeOf = (r: Row) => (shape === 'own' ? r.film?.aspect || '16:9' : shape);
  const picked = list.filter((x) => on.includes(x.key)), sum = picked.reduce((a, x) => a + x.secs, 0), hasMove = picked.some((x) => x.move);
  const make = async () => {
    if (busy) { stop.current = true; setMsg(['ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…', '']); return; } if (!tools) return; if (!picked.length) { setMsg(['ಮೊದಲು ಪಟ್ಟಿಯಲ್ಲಿ film ಅಥವಾ ಚಲನೆ ಆಯ್ಕೆಮಾಡಿ.', 'err']); return; } if (now.making) { setMsg(['Video Generator ನಲ್ಲಿ ಒಂದು ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಒತ್ತಿ.', 'err']); return; }
    stop.current = false; setBusy(true); picked.forEach((r) => mark(r.key, { s: 'wait', t: 'ಸರದಿಯಲ್ಲಿದೆ' })); let ok = 0, bad = 0;
    for (const [i, r] of picked.entries()) {
      if (stop.current) { mark(r.key, { s: 'off', t: 'ಮಾಡಲಿಲ್ಲ' }); continue; } mark(r.key, { s: 'now', t: 'ತಯಾರಾಗುತ್ತಿದೆ…' });
      try {
        const job = { tools, shape: shapeOf(r), p: SIZES[size][1], fps: +fps, halted: () => stop.current, say: (t: string, p: number) => { if (!stop.current) setMsg([`${picked.length > 1 ? `${i + 1} / ${picked.length}. ` : ''}${r.name}: ${t}`, '']); setProg((i + p) / picked.length); }, see: (c: HTMLCanvasElement) => { const v = view.current; if (!v) return; v.width = Math.min(1280, c.width); v.height = Math.round(v.width * c.height / c.width); v.getContext('2d')!.drawImage(c, 0, 0, v.width, v.height); } };
        const x = r.film ? await filmMp4(r.film, job, clips.current) : await moveMp4(r.move!, back, job); ok++; mark(r.key, { s: 'done', t: `${x.W}×${x.H}, ${clock(x.secs)}, ${(x.blob.size / 1e6).toFixed(1)} MB`, url: URL.createObjectURL(x.blob), blob: x.blob, file: `${safe(r.name)} ${SIZES[size][0].split(' ')[0]}.mp4`, about: r.film ? about(oneWay(r.film), lineOf(oneWay(r.film), clips.current)) : undefined });
      } catch (e) { const off = (e as Error).message === 'stop', t = why(e); if (!off) bad++; mark(r.key, { s: off ? 'off' : 'err', t }); }
    }
    setBusy(false); setProg(0); setMsg(stop.current ? [`ನಿಲ್ಲಿಸಲಾಗಿದೆ. ${ok} ವಿಡಿಯೋ ಸಿದ್ಧ.`, ''] : bad ? [`${ok} ಸಿದ್ಧ, ${bad} ಆಗಲಿಲ್ಲ. ಕಾರಣ ಪಟ್ಟಿಯಲ್ಲಿದೆ.`, 'err'] : [`${ok} ವಿಡಿಯೋ ಸಿದ್ಧ. ಪುಟ ಮುಚ್ಚುವ ಮೊದಲು download ಮಾಡಿ.`, 'ok']); load();
  };
  const Pick = (t: string, v: string, o: Record<string, string>, set: (s: string) => void, id: string) => <label>{t}<select id={id} value={v} disabled={busy} onChange={(e) => set(e.target.value)}>{Object.entries(o).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>;
  const group = (t: string, l: Row[]) => l.length > 0 && <><h2>{t}</h2><ul className="e3-list">{l.map((r) => { const s = state[r.key]; return <li key={r.key} data-s={s?.s}><label className="e3-row"><input type="checkbox" data-key={r.key} disabled={busy} checked={on.includes(r.key)} onChange={(e) => setOn(e.target.checked ? [...on, r.key] : on.filter((k) => k !== r.key))} />{r.pic ? <img src={r.pic} alt="" /> : <i className="noimg" />}<span><b>{r.name}</b><small className="dim">{r.draft ? 'ಇನ್ನೂ ಉಳಿಸಿಲ್ಲ, ' : ''}{clock(r.secs)}, {SHAPES[shapeOf(r)]}</small>{s && <small className={s.s === 'err' ? 'err' : s.s === 'done' ? 'ok' : ''}>{s.t}</small>}</span></label>
    {s?.url && <div className="m3-out"><video src={s.url} poster={r.pic || undefined} controls playsInline preload="metadata" /><div className="row"><button type="button" className="main" data-down={r.key} onClick={() => save(s.blob!, s.file!)}>Download</button><button type="button" onClick={() => send('player', s.blob!, s.file!)}>Player ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-edit="1" onClick={() => toEditor(s.blob!, s.file!)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" onClick={() => send('convert', s.blob!, s.file!)}>ಬೇರೆ format ಗೆ</button></div>{s.about && <details><summary>YouTube ಗೆ ಶೀರ್ಷಿಕೆ, ವಿವರಣೆ</summary><textarea readOnly rows={7} value={s.about} aria-label="YouTube ವಿವರಣೆ" /><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(s.about!); setCopied(r.key); } catch { setMsg(['Copy ಗೆ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಬರಹ ಆಯ್ಕೆಮಾಡಿ copy ಮಾಡಿ.', 'err']); } }}>{copied === r.key ? 'Copy ಆಯಿತು' : 'Copy ಮಾಡಿ'}</button></details>}</div>}</li>; })}</ul></>;
  return (
    <section className="page p3 e3" id="export3d">
      <div className="p3-grid"><div className="e3-all">
        {!list.length && <p>ಇನ್ನೂ 3D film ಇಲ್ಲ. <a href="#generate" style={{ color: 'inherit' }}>Video Generator</a> ಅಥವಾ <a href="#film3d" style={{ color: 'inherit' }}>3D Film Studio</a> ದಲ್ಲಿ ಒಂದು ಮಾಡಿ.</p>}
        {list.length > 1 && <div className="row"><button type="button" id="e3-all" disabled={busy} onClick={() => setOn(on.length === list.length ? [] : list.map((x) => x.key))}>{on.length === list.length ? 'ಎಲ್ಲಾ ಬಿಡಿ' : 'ಎಲ್ಲಾ ಆಯ್ಕೆಮಾಡಿ'}</button></div>}
        {group('3D films', list.filter((r) => r.film))}{group('3D ಚಲನೆಗಳು', list.filter((r) => r.move))}</div>
        <div className="form e3-side"><div className="two">{Pick('ಗಾತ್ರ', size, Object.fromEntries(Object.entries(SIZES).map(([k, [n, p]]) => [k, shape === 'own' ? n : `${n}: ${dims(shape, p).join('×')}`])), setSize, 'e3-size')}{Pick('ಆಕಾರ', shape, { own: 'Film ನಲ್ಲಿ ಇರುವಂತೆ', ...SHAPES }, setShape, 'e3-shape')}{Pick('ಸೆಕೆಂಡಿಗೆ ಚಿತ್ರಗಳು', fps, { '24': '24 fps (ಸಿನಿಮಾ)', '30': '30 fps' }, setFps, 'e3-fps')}{hasMove && Pick('ಚಲನೆಯ ಹಿನ್ನೆಲೆ', back, Object.fromEntries(Object.entries(BACKS).map(([k, [n]]) => [k, n])), setBack, 'e3-back')}</div>
          <button type="button" className="main" id="e3-make" disabled={!tools || !list.length} onClick={make}>{busy ? 'ರದ್ದು ಮಾಡಿ' : picked.length > 1 ? `${picked.length} ವಿಡಿಯೋ ತಯಾರಿಸಿ` : 'ವಿಡಿಯೋ ತಯಾರಿಸಿ (MP4)'}</button>
          <p id="e3-msg" role="status" className={msg[1]}>{msg[0] || (picked.length ? `ಆಯ್ಕೆ: ${picked.length}, ಒಟ್ಟು ಸುಮಾರು ${clock(sum)}` : '')}</p>{prog > 0 && <progress value={prog} max={1} aria-label="ಪ್ರಗತಿ" />}{busy && <canvas ref={view} className="g3-live" width={1280} height={720} aria-label="ತಯಾರಾಗುತ್ತಿರುವ ವಿಡಿಯೋ" />}
          <p className="dim">ವಿಡಿಯೋ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ತಯಾರಾಗುತ್ತದೆ. 4K ಗೆ ಹೆಚ್ಚು ಸಮಯ ಮತ್ತು ಮೆಮೊರಿ ಬೇಕು. ಮುಗಿಯುವವರೆಗೆ ಈ tab ತೆರೆದಿಡಿ.</p><p className="dim">ಎಲ್ಲಾ project ಗಳ backup: <a href="#projects" style={{ color: 'inherit' }}>My Projects</a></p></div></div>
    </section>
  );
}
