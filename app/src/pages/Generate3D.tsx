import { songs } from '../mixer';
import { useEffect, useRef, useState } from 'react';
import { ANIMALS } from '../animal';
import * as F from '../film';
import type { Actor, Film } from '../film';
import { dress } from '../genres';
import { halfOf, partOf } from '../half';
import { FilmStage } from '../filmstage';
import { clock, dims, filmMp4, now, safe, save, scenePic, SHAPES, SIZES, why, type Clips, type Made } from '../make3d';
import { toEditor, toPoster, pass, send, taken } from '../open';
import { all } from '../people';
import StoryWays from '../StoryWays';
import type { Engine } from '../studio';
import { INSIDE, PLACES, TIMES, WEATHER } from '../world';

const DRAFT = 'zkmap-gen3d-draft';
const old = (): { text: string; f: Film | null } => { try { const d = JSON.parse(localStorage.getItem(DRAFT) || 'null'); return { text: String(d?.text || ''), f: d?.f?.scenes ? F.fix(d.f) : null }; } catch { return { text: '', f: null }; } };
const Pick = ({ t, v, o, set, id }: { t: string; v: string; o: Record<string, string>; set: (s: string) => void; id?: string }) => <label>{t}<select id={id} value={v} onChange={(e) => set(e.target.value)}>{Object.entries(o).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>;

export default function Generate3D({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [first] = useState(old), [text, setText] = useState(first.text), [f, setF] = useState<Film | null>(first.f), [pics, setPics] = useState<Record<string, { key: string; url: string }>>({}), [drawing, setDrawing] = useState(''), [msg, setMsg] = useState<[string, string]>(['', '']), [busy, setBusy] = useState(false), [prog, setProg] = useState(0), [size, setSize] = useState('720'), [out, setOut] = useState<(Made & { url: string; name: string }) | null>(null), [people, setPeople] = useState(all), [touched, setTouched] = useState(false);
  const cur = useRef(f), stop = useRef(false), clips = useRef<Clips>(new Map()), pic = useRef(pics), view = useRef<HTMLCanvasElement>(null), turn = useRef(0), tools = engine?.tools, say = (t: string, c = '') => setMsg([t, c]); cur.current = f; pic.current = pics;
  const fresh = () => setOut((o) => { if (o) URL.revokeObjectURL(o.url); return null; });
  const put = (g: Film) => { if (busy) return; fresh(); setF(g); setTouched(true); }, upS = (i: number, o: Partial<F.Scene>) => f && put({ ...f, scenes: f.scenes.map((s, j) => (j === i ? { ...s, ...o } : s)) });
  useEffect(() => { const k = setTimeout(() => { try { localStorage.setItem(DRAFT, JSON.stringify({ text, f })); } catch { say('Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲುತ್ತಿಲ್ಲ. ಬೇಡದ film ಅಳಿಸಿ.', 'err'); } }, 300); return () => clearTimeout(k); }, [text, f]);
  useEffect(() => { const a = () => setPeople(all()); addEventListener('zkmap-people', a); return () => removeEventListener('zkmap-people', a); }, []);

  /* ---------- the story becomes scenes ---------- */
  const told = useRef({ head: '', kind: '' }); // the kind of film that came with the story of StoryWays
  const plan = (src: any, kind = '') => { if (busy) return; if (!src?.scenes?.length) { say('ಕಥೆ ಸಿಗಲಿಲ್ಲ. ಕೆಲವು ಸಾಲು ಕಥೆ ಬರೆಯಿರಿ.', 'err'); return; } if (f && touched && !confirm('ಈಗಿನ ದೃಶ್ಯಗಳಲ್ಲಿ ಮಾಡಿದ ಬದಲಾವಣೆಗಳು ಹೋಗುತ್ತವೆ. ಮುಂದುವರಿಸಲೇ?')) return; const g = dress(F.fromStory(src), kind); if (f) Object.assign(g, { aspect: f.aspect, music: kind ? g.music : f.music, subs: f.subs, narr: f.narr }); clips.current.clear(); fresh(); setPics({}); setF(g); setTouched(false); say(`${g.scenes.length} ದೃಶ್ಯ, ${g.cast.length} ಪಾತ್ರ ಸಿದ್ಧ. ನೋಡಿ, ಬೇಕಿದ್ದರೆ ಬದಲಿಸಿ, ನಂತರ ವಿಡಿಯೋ ತಯಾರಿಸಿ.`, 'ok'); };
  useEffect(() => { if (!active || !engine) return; setPeople(all()); const s = taken<any>('generate'); if (s) plan(s); }, [active, engine]);

  /* ---------- a real 3D picture of every scene ---------- */
  const keyOf = (g: Film, i: number) => { const s = g.scenes[i]; return JSON.stringify([g.aspect, s.place, s.time, s.weather, s.on, s.shots, g.cast.filter((c) => s.on.some((o) => o.id === c.id)).map((c) => (c.kind === 'man' ? [people.find((p) => p.spec.id === c.ref)?.spec || c.spec, c.hat, c.size] : [c.ref, c.size]))]); };
  const want = f ? f.scenes.map((_, i) => keyOf(f, i)).join('\n') : '';
  useEffect(() => {
    if (!f || !active || busy) return; const me = ++turn.current; let x: FilmStage | null = null;
    const k = setTimeout(async () => { try { for (let i = 0; i < f.scenes.length; i++) { const s = f.scenes[i], key = keyOf(f, i); if (pic.current[s.id]?.key === key) continue; if (me !== turn.current) break; setDrawing(s.id); x ??= new FilmStage(document.createElement('div')); const url = await scenePic(x, f, i); if (me !== turn.current) break; pic.current = { ...pic.current, [s.id]: { key, url } }; setPics(pic.current); await new Promise((r) => setTimeout(r, 20)); } } catch (e) { if (me === turn.current) say(/webgl/i.test((e as Error).message) ? why(e) : 'ದೃಶ್ಯದ ಚಿತ್ರ ಬರಲಿಲ್ಲ. Internet ನೋಡಿ, ಪುಟವನ್ನು refresh ಮಾಡಿ.', 'err'); console.error(e); } x?.dispose(); if (me === turn.current) setDrawing(''); }, 350);
    return () => { clearTimeout(k); turn.current++; };
  }, [want, active, busy]);

  /* ---------- the video ---------- */
  const make = async () => {
    if (busy) { stop.current = true; say('ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…'); return; } if (!f || !tools) return; if (now.making) { say('Render & Export ನಲ್ಲಿ ಒಂದು ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಒತ್ತಿ.', 'err'); return; } stop.current = false; fresh(); setBusy(true); setDrawing('');
    try { const r = await filmMp4(f, { tools, shape: f.aspect, p: SIZES[size][1], fps: 24, halted: () => stop.current, say: (t, p) => { if (!stop.current) say(t); setProg(p); }, see: (c) => { const v = view.current; if (!v) return; v.width = Math.min(1280, c.width); v.height = Math.round(v.width * c.height / c.width); v.getContext('2d')!.drawImage(c, 0, 0, v.width, v.height); } }, clips.current); setOut({ ...r, url: URL.createObjectURL(r.blob), name: `${safe(f.title)}.mp4` }); say(`ವಿಡಿಯೋ ಸಿದ್ಧ: ${r.W}×${r.H}, ${clock(r.secs)}, ${(r.blob.size / 1e6).toFixed(1)} MB.`, 'ok'); }
    catch (e) { say(why(e), (e as Error).message === 'stop' ? '' : 'err'); } setBusy(false); setProg(0);
  };
  const keep = (open: boolean) => { if (!f || busy) return; const g = { ...f, title: f.title.trim() || 'ಹೊಸ 3D film' }, l = F.films(), i = l.findIndex((x) => x.film.id === g.id); if (i >= 0 && JSON.stringify(l[i].film) !== JSON.stringify(g) && !confirm(`3D Film Studio ದಲ್ಲಿ "${l[i].film.title}" ಈಗಾಗಲೇ ಇದೆ. ಅದರ ಬದಲು ಇದನ್ನು ಇಡಲೇ?`)) return; const one = { film: g, pic: pics[g.scenes[0].id]?.url || '' }; if (i >= 0) l[i] = one; else l.unshift(one); if (!F.keep(l)) { say('Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲಲಿಲ್ಲ. ಬೇಡದ film ಅಳಿಸಿ.', 'err'); return; } dispatchEvent(new Event('zkmap-films')); setF(g); say(`"${g.title}" ಉಳಿಸಲಾಗಿದೆ. 3D Film Studio ದಲ್ಲಿ ಸಿಗುತ್ತದೆ.`, 'ok'); if (open) pass('film3d', g); };
  /** another person or animal plays the part; the name and the lines stay */
  const recast = (a: Actor, v: string) => { if (!f) return; const id = v.slice(2), p = people.find((x) => x.spec.id === id), n = v[0] === 's' && p ? { ...F.actorOf(a.name, 'man'), ref: id, spec: p.spec, hat: 'none', voice: p.spec.age < 15 ? 'kn+f4' : p.spec.sex > 0.5 ? 'kn+f2' : 'kn+m3', pitch: p.spec.age < 15 ? 75 : p.spec.sex > 0.5 ? 56 : 38 } : F.actorOf(a.name, id); put(F.fix({ ...f, cast: f.cast.map((c) => (c.id === a.id ? { ...n, id: a.id, name: a.name, el: a.el } : c)), scenes: f.scenes.map((s) => ({ ...s, shots: s.shots.map((q) => { const act = q.acts[a.id]; return !act || Object.hasOwn(F.movesOf(n), act.move) ? q : { ...q, acts: { ...q.acts, [a.id]: { ...act, move: act.x === undefined ? 'stand' : 'walk' } } }; }) })) })); };
  const half = busy ? undefined : halfOf(f); const secs = f ? F.timeline(f).total : 0;
  return (
    <section className="page p3 g3" id="generate3d">
      <StoryWays text={text} disabled={!tools || busy} next="ಕೆಳಗೆ ಓದಿ, ಬೇಕಿದ್ದರೆ ತಿದ್ದಿ, ನಂತರ “ಕಥೆಯಿಂದ 3D ದೃಶ್ಯ ಮಾಡಿ” ಒತ್ತಿ." onStory={(t, k) => { setText(t); told.current = { head: t.split('\n')[0], kind: k }; }} />
      <div className="form f3-begin"><label>ಕಥೆ (ನೀವೇ ಪೂರ್ತಿ ಬರೆಯಬಹುದು ಅಥವಾ paste ಮಾಡಬಹುದು)<textarea id="g3-story" rows={f ? 4 : 8} value={text} onChange={(e) => setText(e.target.value)} placeholder={'ರಾಮು ಮತ್ತು ಹಸು\n\nಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ರಾಮು ಎಂಬ ರೈತ ಇದ್ದನು.\nರಾಮು: "ಬಾ ಗೌರಿ, ಹೊಲಕ್ಕೆ ಹೋಗೋಣ."'} /></label><div className="row"><button type="button" className={f ? '' : 'main'} id="g3-plan" disabled={!tools || busy} onClick={() => plan(tools!.read(text), text.trimStart().split('\n')[0] === told.current.head ? told.current.kind : '')}>ಕಥೆಯಿಂದ 3D ದೃಶ್ಯ ಮಾಡಿ</button><button type="button" id="g3-cur" disabled={!tools || busy} onClick={() => plan(tools!.story())}>AI Story Studio ದ ಕಥೆ ಬಳಸಿ</button></div></div>
      {!f && <p id="g3-msg" role="status" className={msg[1]}>{msg[0]}</p>}
      {f && <>
        <h2>ದೃಶ್ಯಗಳು</h2><fieldset className="g3-set" disabled={busy}><ol className="g3-scenes" id="g3-scenes">{f.scenes.map((s, i) => <li key={s.id}>
          <div className="g3-pic" style={{ aspectRatio: f.aspect.replace(':', '/') }}>{pics[s.id] && <img src={pics[s.id].url} alt={`ದೃಶ್ಯ ${i + 1}: ${PLACES[s.place]}`} data-old={drawing === s.id} />}{(!pics[s.id] || drawing === s.id) && <span>{drawing === s.id ? 'ಚಿತ್ರ ಬರುತ್ತಿದೆ…' : 'ಕಾಯುತ್ತಿದೆ…'}</span>}</div>
          <div className="form"><b>ದೃಶ್ಯ {i + 1}</b><div className="two"><Pick t="ಸ್ಥಳ" v={s.place} o={PLACES} set={(v) => { const lim = INSIDE.includes(v); upS(i, { place: v, ...(lim ? { on: s.on.map((o) => ({ ...o, x: Math.max(-3.6, Math.min(3.6, o.x)), z: Math.max(-2, Math.min(3, o.z)) })) } : {}) }); }} /><Pick t="ಸಮಯ" v={s.time} o={TIMES} set={(v) => upS(i, { time: v })} /><Pick t="ಹವಾಮಾನ" v={s.weather} o={WEATHER} set={(v) => upS(i, { weather: v })} /></div>
            <details><summary>{s.shots.filter((q) => q.text.trim()).length} ಸಾಲು</summary>{s.shots.map((q) => q.text.trim() && <p key={q.id}><b>{f.cast.find((c) => c.id === q.who)?.name || 'ನಿರೂಪಕ'}: </b>{q.text}</p>)}</details></div></li>)}</ol>
        {f.cast.length > 0 && <><h2>ಯಾರು ಯಾವ ಪಾತ್ರ</h2><div className="g3-cast" id="g3-cast">{f.cast.map((a) => <label key={a.id}>{a.name || '?'}<select value="" onChange={(e) => e.target.value && recast(a, e.target.value)}><option value="">{a.kind === 'animal' ? ANIMALS[a.ref] : people.find((p) => p.spec.id === a.ref)?.spec.name || 'ತಾನಾಗಿ ಮಾಡಿದ ಪಾತ್ರ'} (ಬದಲಿಸಿ)</option>{people.length > 0 && <optgroup label="ನನ್ನ 3D ಪಾತ್ರಗಳು">{people.map((p) => <option key={p.spec.id} value={`s:${p.spec.id}`}>{p.spec.name}</option>)}</optgroup>}<optgroup label="ಸಿದ್ಧ ಪಾತ್ರಗಳು">{Object.entries(F.PARTS).map(([c, n]) => <option key={c} value={`k:${c}`}>{n}</option>)}</optgroup><optgroup label="ಪ್ರಾಣಿ, ಹಕ್ಕಿ">{Object.entries(ANIMALS).map(([c, n]) => <option key={c} value={`a:${c}`}>{n}</option>)}</optgroup></select></label>)}</div></>}</fieldset>
        <h2>ವಿಡಿಯೋ</h2><div className="g3-make"><fieldset className="g3-set form" disabled={busy}><label>ಹೆಸರು<input id="g3-title" type="text" maxLength={80} value={f.title} onChange={(e) => put({ ...f, title: e.target.value })} /></label><div className="two"><Pick id="g3-shape" t="ಆಕಾರ" v={f.aspect} o={SHAPES} set={(v) => put({ ...f, aspect: v as Film['aspect'] })} /><Pick id="g3-size" t="ಗಾತ್ರ" v={size} o={Object.fromEntries(Object.entries(SIZES).map(([c, [n, p]]) => [c, `${n}: ${dims(f.aspect, p).join('×')}`]))} set={setSize} /><Pick t="ಸಂಗೀತ" v={f.music} o={{ ...F.MUSIC, ...songs(f.music) }} set={(v) => put({ ...f, music: v })} /><Pick t="ನಿರೂಪಕರ ಧ್ವನಿ" v={f.narr} o={{ ...F.VOICES, none: 'ಬೇಡ' }} set={(v) => put({ ...f, narr: v })} /></div><label className="row chk"><input type="checkbox" checked={f.subs} onChange={(e) => put({ ...f, subs: e.target.checked })} />Subtitle ತೋರಿಸಿ</label></fieldset>
          <div><div className="row"><button type="button" className="main" id="g3-make" disabled={!tools} onClick={make}>{busy ? 'ನಿಲ್ಲಿಸಿ' : 'ವಿಡಿಯೋ ತಯಾರಿಸಿ (MP4)'}</button><span className="dim">ಸುಮಾರು {clock(secs)} ಉದ್ದ</span></div><p id="g3-msg" role="status" className={msg[1]}>{msg[0]}</p>{half && <p className="dim" id="g3-half">ಈ ವಿಡಿಯೋ {partOf(half)}% ಆಗಿ ನಿಂತಿದೆ ({half.W}×{half.H}). ಏನೂ ಬದಲಿಸದೆ ಅದೇ ಗಾತ್ರದಲ್ಲಿ ಮತ್ತೆ ತಯಾರಿಸಿದರೆ ಅಲ್ಲಿಂದ ಮುಂದುವರಿಯುತ್ತದೆ.</p>}{prog > 0 && <progress value={prog} max={1} aria-label="ಪ್ರಗತಿ" />}{busy && <canvas ref={view} className="g3-live" width={1280} height={720} aria-label="ತಯಾರಾಗುತ್ತಿರುವ ವಿಡಿಯೋ" />}
            {out ? <div className="m3-out" id="g3-out"><video src={out.url} poster={pics[f.scenes[0].id]?.url} controls playsInline /><div className="row"><button type="button" className="main" id="g3-down" onClick={() => save(out.blob, out.name)}>Download</button><button type="button" onClick={() => send('player', out.blob, out.name)}>Player ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-edit="1" onClick={() => toEditor(out.blob, out.name)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-poster="1" onClick={() => toPoster(out.blob, out.name)}>Poster ಮಾಡಿ</button></div></div> : <p className="dim">ವಿಡಿಯೋ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ತಯಾರಾಗುತ್ತದೆ. ಮುಗಿಯುವವರೆಗೆ ಈ tab ತೆರೆದಿಡಿ.</p>}
            <div className="row" style={{ marginTop: 12 }}><button type="button" id="g3-keep" disabled={busy} onClick={() => keep(false)}>Film ಉಳಿಸಿ</button><button type="button" id="g3-open" disabled={busy} onClick={() => keep(true)}>3D Film Studio ದಲ್ಲಿ ತಿದ್ದಿ</button></div></div></div>
      </>}
    </section>
  );
}
