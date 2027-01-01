import { useEffect, useRef, useState } from 'react';
import { BEARD, EXTRAS, EYES, FEEL, HAIR, MOVES, OUTFITS, PRINTS, toneOf, type Paint, type Spec, flags, STYLES, styleOf, type Style } from '../human';
import { all, blank, FACE, random, READY, save, uid, type Person } from '../people';
import { taken } from '../open';
import { Stage } from '../stage';
import PhotoFace from './PhotoFace';

const TABS = [['body', 'ದೇಹ'], ['face', 'ಮುಖ'], ['hair', 'ಕೂದಲು'], ['cloth', 'ಉಡುಪು'], ['move', 'ಚಲನೆ']] as const;
/** the face sliders an anime person follows */
const DRAWN = ['faceWide', 'eyeSize', 'eyeApart', 'mouthWide', 'jaw'];
/** the face sliders a cartoon person follows */
const TOONY = ['faceWide', 'faceLong', 'faceFat', 'cheek', 'ears', 'eyeSize', 'eyeApart', 'noseWidth', 'noseLong', 'noseOut', 'jaw', 'chinWide'];
const HAIRC = ['#15100e', '#2b1a12', '#4a2c1b', '#7a4a26', '#5d5a57', '#bdb8b0', '#f0eee8'];
const get = (s: Blob) => new Promise<string>((ok) => { const f = new FileReader(); f.onload = () => ok(f.result as string); f.readAsDataURL(s); });
const down = (b: Blob, n: string) => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
const file = (s: string) => (s || 'ಪಾತ್ರ').replace(/[\\/:*?"<>|]/g, ' ').trim();

function Range({ t, v, set, lo = -1, hi = 1, step = 0.05, show }: { t: string; v: number; set: (n: number) => void; lo?: number; hi?: number; step?: number; show?: string }) {
  return <label className="rng"><span>{t}{show && <b>{show}</b>}</span><input type="range" min={lo} max={hi} step={step} value={v} onChange={(e) => set(+e.target.value)} onDoubleClick={() => lo < 0 && set(0)} /></label>;
}
const Pick = ({ t, v, o, set, id }: { t: string; v: string; o: [string, string][]; set: (s: string) => void; id?: string }) => <label>{t}<select id={id} value={v} onChange={(e) => set(e.target.value)}>{o.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>;

export default function People3D() {
  const box = useRef<HTMLDivElement>(null), stage = useRef<Stage | null>(null), [list, setList] = useState<Person[]>(all), [s, setS] = useState<Spec>(() => all()[0]?.spec || blank({ name: 'ಮಾಧವ', ...READY[1][1], toon: true })), [clean, setClean] = useState(() => JSON.stringify(all()[0]?.spec || null));
  const [tab, setTab] = useState<string>('body'), [move, setMove] = useState('stand'), [feel, setFeel] = useState('none'), [view, setView] = useState('full'), [back, setBack] = useState(''), [msg, setMsg] = useState<[string, string]>(['3D ಪಾತ್ರ ತೆರೆಯುತ್ತಿದೆ…', '']), [ready, setReady] = useState(false), [busy, setBusy] = useState(''), wait = useRef(0), last = useRef(s), working = useRef(false), shown = useRef(''), broke = useRef(0);
  const g = s.sex > 0.5 ? 'f' : 'm', can = (x: string) => x.includes(g), kid = s.age < 15, dirty = JSON.stringify(s) !== clean;

  // one build at a time; changes that arrive meanwhile are built once it ends
  const build = async () => {
    if (working.current || !stage.current) return; working.current = true; let did = '';
    try { while (did !== JSON.stringify(last.current)) { const x = last.current; did = JSON.stringify(x); await stage.current.show(x); shown.current = did; } setReady(true); setMsg((m) => (m[0].endsWith('…') || m[1] === 'err' ? ['', ''] : m)); }
    catch (e) { broke.current++; console.error(e); setMsg(['3D ಪಾತ್ರ ತೆರೆಯಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'err']); }
    working.current = false;
  };
  useEffect(() => { try { stage.current = new Stage(box.current!); } catch (e) { console.error(e); setMsg(['ಈ browser ನಲ್ಲಿ 3D (WebGL) ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ. Chrome ಅಥವಾ Edge ನ ಹೊಸ ಆವೃತ್ತಿ ಬಳಸಿ.', 'err']); return; } build(); return () => { clearTimeout(wait.current); stage.current?.dispose(); stage.current = null; }; }, []);
  useEffect(() => { last.current = s; clearTimeout(wait.current); wait.current = window.setTimeout(build, 60); }, [s]);
  useEffect(() => { stage.current?.setBack(back); }, [back]);
  useEffect(() => { const x = stage.current; if (x) { x.move = move; x.feel = feel; } }, [move, feel]);
  useEffect(() => { const f = (e: BeforeUnloadEvent) => { if (dirty && clean !== 'null') e.preventDefault(); }; addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [dirty, clean]);
  useEffect(() => { const f = () => setList(all()); addEventListener('zkmap-people', f); return () => removeEventListener('zkmap-people', f); }, []);
  /* a person that another page wants to change */ const asked = useRef<() => void>(() => {}); useEffect(() => { const f = () => asked.current(); f(); addEventListener('zkmap-pass', f); return () => removeEventListener('zkmap-pass', f); }, []);
  const look = (v: string) => { setView(v); stage.current?.frame(v); }, up = (o: Partial<Spec>) => setS({ ...s, ...o }), leave = () => !dirty || clean === 'null' || confirm('ಉಳಿಸದ ಬದಲಾವಣೆಗಳು ಹೋಗುತ್ತವೆ. ಮುಂದುವರಿಸಲೇ?');
  const open = (x: Spec, saved: boolean, how?: { move: string; feel: string; back: string }) => { if (!leave()) return; if (how) { setMove(how.move); setFeel(how.feel); setBack(how.back); look('full'); } setS(x); setClean(saved ? JSON.stringify(x) : 'null'); setMsg(['', '']); };
  asked.current = () => { const id = taken<string>('characters'), p = id && all().find((x) => x.spec.id === id); if (p) { setList(all()); open(p.spec, true); } };
  const sex = (n: number) => { const f = n > 0.5 ? 'f' : 'm', ok = (x: string) => x.includes(f); up({ sex: n, outfit: ok(OUTFITS[s.outfit].for) ? s.outfit : f === 'f' ? 'saree' : 'panche', hair: ok(HAIR[s.hair][1]) ? s.hair : f === 'f' ? 'braid01' : 'short02', beard: f === 'f' ? 'none' : s.beard, brows: f === 'f' ? 3 : 1, extras: s.extras.filter((e) => ok(EXTRAS[e][1])), lips: f === 'f' ? 0.35 : 0.08 }); };
  const keep = async (copy: boolean) => {
    const name = s.name.trim(); if (!name) { setMsg(['ಮೊದಲು ಪಾತ್ರದ ಹೆಸರು ಬರೆಯಿರಿ.', 'err']); document.getElementById('p3-name')?.focus(); return; }
    setBusy('save'); try { const x = { ...s, name: copy ? `${name} 2` : name, id: copy ? uid() : s.id }, pic = await get(await stage.current!.photo(330, 390, 'half', 'image/jpeg', '#33406b')), now = all(), i = now.findIndex((p) => p.spec.id === x.id); if (i >= 0) now[i] = { spec: x, pic }; else now.unshift({ spec: x, pic }); if (!save(now)) throw new Error('Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲಲಿಲ್ಲ. ಬೇಡದ ಪಾತ್ರ ಅಳಿಸಿ.'); setList(now); setS(x); setClean(JSON.stringify(x)); setMsg([`"${x.name}" ಉಳಿಸಲಾಗಿದೆ.`, 'ok']); } catch (e) { setMsg([(e as Error).message, 'err']); } setBusy('');
  };
  const drop = (p: Person) => { if (!confirm(`"${p.spec.name}" ಪಾತ್ರವನ್ನು ಅಳಿಸಲೇ? ಇದನ್ನು ಮರಳಿ ತರಲಾಗುವುದಿಲ್ಲ.`)) return; const now = all().filter((x) => x.spec.id !== p.spec.id); save(now); setList(now); if (p.spec.id === s.id) setClean('null'); setMsg(['ಪಾತ್ರ ಅಳಿಸಲಾಗಿದೆ.', '']); };
  const out = async (k: string) => { setBusy(k); setMsg([k === 'glb' ? '3D file ತಯಾರಾಗುತ್ತಿದೆ…' : 'ಚಿತ್ರ ತಯಾರಾಗುತ್ತಿದೆ…', '']); await new Promise((r) => setTimeout(r, 50)); try { const b = k === 'glb' ? await stage.current!.glb(file(s.name)) : await stage.current!.photo(1536, 2048, 'now'); down(b, `${file(s.name)}.${k}`); setMsg([`Download ಆಯಿತು, ${(b.size / 1e6).toFixed(1)} MB.`, 'ok']); } catch (e) { console.error(e); setMsg(['ಆಗಲಿಲ್ಲ: ' + (e as Error).message, 'err']); } setBusy(''); };
  const paint = (k: string, d: Paint, o: Partial<Paint>) => up({ cloth: { ...s.cloth, [k]: { ...d, ...s.cloth[k], ...o } } }), slots = (Object.entries(OUTFITS[s.outfit].slots) as [string, [string, Paint]][]); if (s.extras.includes('turban')) slots.push(['turban', ['ಪೇಟ', { color: '#d8602a', edge: '#d4a02c', print: 'plain' }]]); if (s.extras.includes('cape')) slots.push(['cape', ['Cape', { color: '#b3122e', edge: '#d9a62e', print: 'plain' }]]);
  return (
    <section className="page p3" id="people3d"><h1>Character Studio</h1><p className="lead">Cartoon, anime ಅಥವಾ ನಿಜ ಮನುಷ್ಯರ ಆಕಾರದ 3D ಪಾತ್ರ ಮಾಡಿ, ಮುಖ ಮತ್ತು ಉಡುಪು ಬದಲಿಸಿ, ನಡೆಸಿ ನೋಡಿ.</p>
      <div className="p3-grid">
        <div>
          <div className="p3-stage" ref={box} role="img" aria-label={`3D ಪಾತ್ರ ${s.name}`} data-ready={ready} />
          <div className="row p3-bar">{([['full', 'ಪೂರ್ತಿ'], ['half', 'ಅರ್ಧ'], ['face', 'ಮುಖ']] as const).map(([k, t]) => <button type="button" key={k} aria-pressed={view === k} onClick={() => look(k)}>{t}</button>)}<button type="button" id="p3-back" aria-pressed={back === 'light'} onClick={() => setBack(back ? '' : 'light')}>ತಿಳಿ ಹಿನ್ನೆಲೆ</button><span className="dim">ಎಳೆದು ತಿರುಗಿಸಿ</span></div>
          <p id="p3-msg" role="status" className={msg[1]}>{msg[0]}</p>
        </div>
        <div className="form">
          <label>ಪಾತ್ರದ ಹೆಸರು<input id="p3-name" type="text" maxLength={40} value={s.name} onChange={(e) => up({ name: e.target.value })} /></label>
          <div className="row"><button type="button" className="main" id="p3-save" disabled={!ready || !!busy} onClick={() => keep(false)}>{list.some((p) => p.spec.id === s.id) ? 'ಬದಲಾವಣೆ ಉಳಿಸಿ' : 'ಪಾತ್ರ ಉಳಿಸಿ'}</button>{list.some((p) => p.spec.id === s.id) && <button type="button" disabled={!!busy} onClick={() => keep(true)}>ಪ್ರತಿ ಮಾಡಿ</button>}<button type="button" id="p3-new" onClick={() => open({ ...random(s.sex), toon: s.toon }, false)}>ಹೊಸ ಮುಖ</button></div>
          <div className="p3-tabs" role="tablist">{TABS.map(([k, t]) => <button type="button" role="tab" key={k} id={`p3-t-${k}`} aria-selected={tab === k} onClick={() => { setTab(k); if (k === 'face' || k === 'hair') look('face'); else look('full'); }}>{t}</button>)}</div>
          <div className="p3-panel" role="tabpanel" aria-labelledby={`p3-t-${tab}`}>
            {tab === 'body' && <>
              <div className="row" role="group" aria-label="ಪಾತ್ರದ ರೂಪ">{(Object.keys(STYLES) as Style[]).map((k) => <button type="button" key={k} id={`p3-${k}`} aria-pressed={styleOf(s) === k} onClick={() => up(flags(k))}>{STYLES[k]}</button>)}</div>
              <div className="row" role="group" aria-label="ಲಿಂಗ"><button type="button" aria-pressed={g === 'm'} onClick={() => sex(0)}>ಗಂಡು</button><button type="button" id="p3-f" aria-pressed={g === 'f'} onClick={() => sex(1)}>ಹೆಣ್ಣು</button></div>
              {s.toon && <label className="row chk"><input type="checkbox" id="p3-clay" checked={s.clay !== false} onChange={(e) => up({ clay: e.target.checked ? undefined : false })} /><span>ಜೇಡಿಮಣ್ಣಿನ ನೋಟ (clay)</span></label>}
              <Range t="ವಯಸ್ಸು" v={s.age} lo={5} hi={85} step={1} show={`${s.age}`} set={(n) => up({ age: n })} /><Range t="ಎತ್ತರ" v={s.height} set={(n) => up({ height: n })} /><Range t="ತೂಕ" v={s.weight} set={(n) => up({ weight: n })} /><Range t="ಗಟ್ಟಿ ದೇಹ" v={s.muscle} set={(n) => up({ muscle: n })} />
              <Range t="ಚರ್ಮದ ಬಣ್ಣ" v={s.skin} lo={0} hi={1} step={0.02} set={(n) => up({ skin: n })} /><i className="tone" style={{ background: `linear-gradient(90deg, ${[0, 0.17, 0.33, 0.5, 0.67, 0.83, 1].map((x) => '#' + toneOf(x).getHexString()).join()})` }} />
            </>}
            {tab === 'face' && <><PhotoFace s={s} put={(o) => setS((x) => ({ ...x, ...o }))} done={async (photo) => { look('face'); const n = broke.current; /* ready only when this very face stands on the stage */ while (stage.current && broke.current === n && !(last.current.photo === photo && shown.current === JSON.stringify(last.current))) await new Promise((r) => setTimeout(r, 100)); return !!stage.current && broke.current === n; }} />{FACE.map(([t, l]) => [t, s.toon || s.anime ? l.filter(([k]) => (s.toon ? TOONY : DRAWN).includes(k)) : l] as const).filter(([, l]) => l.length).map(([t, l]) => <fieldset key={t}><legend>{t}</legend>{l.map(([k, n]) => <Range key={k} t={n} v={s.face[k] || 0} set={(x) => up({ face: { ...s.face, [k]: x } })} />)}</fieldset>)}{!s.toon && !s.anime && <fieldset><legend>ಮುಖದ ಬಗೆ</legend>{['ಚೂಪು', 'ಚಪ್ಪಟೆ', 'ಅಗಲ'].map((n, i) => <Range key={n} t={n} lo={0} hi={1} v={s.race[i]} set={(x) => { const r = [...s.race] as Spec['race']; r[i] = x; if (r[0] + r[1] + r[2] > 0.05) up({ race: r }); }} />)}</fieldset>}{!s.toon && !s.anime && s.age >= 25 && <Range t="ಮುಖದ ಸುಕ್ಕು, ಗಾಂಭೀರ್ಯ" lo={0} hi={1} v={s.lines || 0} set={(x) => up({ lines: x || undefined })} />}<Pick t="ಕಣ್ಣಿನ ಬಣ್ಣ" v={s.eyes} o={Object.entries(EYES)} set={(x) => up({ eyes: x })} /><Range t="ತುಟಿ ಬಣ್ಣ" lo={0} hi={1} v={s.lips} set={(x) => up({ lips: x })} /><button type="button" onClick={() => up({ face: {}, photo: undefined })}>ಮುಖ ಮೊದಲಿನಂತೆ</button></>}
            {tab === 'hair' && <><Pick id="p3-hair" t="ಕೂದಲು" v={s.hair} o={Object.entries(HAIR).filter(([, v]) => can(v[1])).map(([k, v]) => [k, v[0]])} set={(x) => up({ hair: x })} />{!s.toon && !s.anime && s.hair !== 'none' && <Range t="ಕಿವಿ ಪಕ್ಕ ನರೆ" lo={0} hi={1} v={s.grey || 0} set={(x) => up({ grey: x || undefined })} />}<div className="row" role="group" aria-label="ಕೂದಲಿನ ಬಣ್ಣ">{HAIRC.map((c) => <button type="button" className="sw" key={c} style={{ background: c }} aria-label={c} aria-pressed={s.hairColor === c} onClick={() => up({ hairColor: c })} />)}<input type="color" aria-label="ಬೇರೆ ಬಣ್ಣ" value={s.hairColor} onChange={(e) => up({ hairColor: e.target.value })} /></div>
              {g === 'm' && (kid ? <p className="dim">15 ವರ್ಷದ ಕೆಳಗಿನ ಪಾತ್ರಕ್ಕೆ ಮೀಸೆ, ಗಡ್ಡ ಇಲ್ಲ.</p> : <Pick id="p3-beard" t="ಮೀಸೆ, ಗಡ್ಡ" v={s.beard} o={Object.entries(BEARD)} set={(x) => up({ beard: x })} />)}{s.photo?.skin && !s.toon && !s.anime ? <p className="dim">ಹುಬ್ಬು photo ದಿಂದ ಬಂದಿದೆ.</p> : <Pick t="ಹುಬ್ಬು" v={`${s.brows}`} o={[['1', 'ಸಾಮಾನ್ಯ'], ['2', 'ತೆಳು'], ['3', 'ಬಾಗಿದ'], ['4', 'ದಪ್ಪ']]} set={(x) => up({ brows: +x })} />}</>}
            {tab === 'cloth' && <><Pick id="p3-outfit" t="ಉಡುಪು" v={s.outfit} o={Object.entries(OUTFITS).filter(([, o]) => can(o.for)).map(([k, o]) => [k, o.t])} set={(x) => up({ outfit: x })} />
              {slots.map(([k, [t, d]]) => { const c = { ...d, ...s.cloth[k] }, pr = !/^(jeans|suit|tie|tee|officer|inner)/.test(k); return <div className="row slot" key={k}><b>{t}</b><input type="color" aria-label={`${t} ಬಣ್ಣ`} value={c.color} onChange={(e) => paint(k, d, { color: e.target.value })} />{d.edge && <input type="color" aria-label={`${t} ಅಂಚಿನ ಬಣ್ಣ`} value={c.edge || d.edge} onChange={(e) => paint(k, d, { edge: e.target.value })} />}{pr && <select aria-label={`${t} ವಿನ್ಯಾಸ`} value={c.print || 'plain'} onChange={(e) => paint(k, d, { print: e.target.value })}>{Object.entries(PRINTS).filter(([q]) => k !== 'shirt' || q === 'plain' || q === 'stripes').map(([q, n]) => <option key={q} value={q}>{n}</option>)}</select>}</div>; })}
              <Pick t="ಕಾಲಿಗೆ" v={s.feet} o={[['bare', 'ಬರಿಗಾಲು'], ['sandals', 'ಚಪ್ಪಲಿ'], ['shoes', 'ಶೂ']]} set={(x) => up({ feet: x })} />
              <fieldset><legend>ಆಭರಣ, ಅಲಂಕಾರ</legend><div className="row">{Object.entries(EXTRAS).filter(([, v]) => can(v[1])).map(([k, v]) => <label key={k} className="row chk"><input type="checkbox" checked={s.extras.includes(k)} onChange={(e) => up({ extras: e.target.checked ? [...s.extras, k] : s.extras.filter((x) => x !== k) })} />{v[0]}</label>)}</div></fieldset></>}
            {tab === 'move' && <><div className="row" role="group" aria-label="ಚಲನೆ">{Object.entries(MOVES).map(([k, t]) => <button type="button" key={k} data-move={k} aria-pressed={move === k} onClick={() => setMove(k)}>{t}</button>)}</div><p>ಭಾವನೆ</p><div className="row" role="group" aria-label="ಭಾವನೆ">{Object.entries(FEEL).map(([k, t]) => <button type="button" key={k} data-feel={k} aria-pressed={feel === k} onClick={() => { setFeel(k); if (view === 'full') look('half'); }}>{t}</button>)}</div></>}
          </div>
          <div className="row"><button type="button" id="p3-png" disabled={!ready || !!busy} onClick={() => out('png')}>ಚಿತ್ರ (PNG)</button><button type="button" id="p3-glb" disabled={!ready || !!busy} onClick={() => out('glb')}>3D file (GLB, Blender ಗೆ)</button></div>
        </div>
      </div>
      <h2>ಸಿದ್ಧ ಪಾತ್ರಗಳಿಂದ ಶುರು ಮಾಡಿ</h2><div className="row" id="p3-ready">{READY.map(([t, o, how]) => <button type="button" key={t} onClick={() => open(blank({ name: t, toon: s.toon, anime: s.anime, ...o }), false, how)}>{t}</button>)}</div>
      <h2>ನನ್ನ 3D ಪಾತ್ರಗಳು</h2>{list.length ? <div className="cards ppl" id="p3-list">{list.map((p) => <div key={p.spec.id}><button type="button" onClick={() => open(p.spec, true)} aria-pressed={p.spec.id === s.id}><img src={p.pic} alt="" /><span><b>{p.spec.name}</b></span></button><button type="button" className="del" onClick={() => drop(p)}>ಅಳಿಸಿ</button></div>)}</div> : <p className="dim">ಇನ್ನೂ ಪಾತ್ರ ಉಳಿಸಿಲ್ಲ.</p>}
    </section>
  );
}
