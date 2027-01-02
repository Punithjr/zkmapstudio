import { useEffect, useRef, useState } from 'react';
import * as Q from '../cuts';
import * as F from '../film';
import * as G from '../gemini';
import * as I from '../imagine';
import type { Service } from '../imagine';
import * as L from '../long';
import type { Book, Cell } from '../long';
import { clock, dims, now, safe, save, SHAPES, SIZES, why, type Clips } from '../make3d';
import { toEditor, send } from '../open';
import * as P from '../painter';
import type { Engine } from '../studio';
import { PLACES } from '../world';

const firsts = (o: Record<string, readonly unknown[]>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, String(v[0])])), KN = /[ಅ-ಹ]/, span = (s: number) => (s > 90 ? `${Math.round(s / 60)} ನಿಮಿಷ` : `${Math.ceil(s)} ಸೆಕೆಂಡ್`);
const Pick = ({ t, v, o, set, id, off }: { t: string; v: string; o: Record<string, string>; set: (s: string) => void; id: string; off?: boolean }) => <label>{t}<select id={id} value={v} disabled={off} onChange={(e) => set(e.target.value)}>{Object.entries(o).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>;
const WAYS = { ready: 'Studio ದ ಸಿದ್ಧ ಕಥೆ', own: 'ನನ್ನ ಕಥೆ', ai: 'Gemini ಬರೆಯಲಿ' };

export default function Long({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [book, setBook] = useState<Book | null>(L.load), [way, setWay] = useState('ready'), [text, setText] = useState(''), [idea, setIdea] = useState(''), [every, setEvery] = useState('14'), [look] = useState(I.LOOK), [service, setService] = useState<Service>(I.chosen), [how, setHow] = useState<Q.How>(() => { const b = L.load(); return (b && Q.howOf(b.film.id)) || { shape: '16:9', p: 720, fps: 24 }; });
  const [msg, setMsg] = useState<[string, string]>(['', '']), [busy, setBusy] = useState(false), [prog, setProg] = useState(0), [pics, setPics] = useState<Record<string, string>>({}), [cuts, setCuts] = useState<Record<string, Q.Cut>>({}), [out, setOut] = useState<{ blob: Blob; url: string; secs: number } | null>(null), [files, setFiles] = useState(true);
  const ctl = useRef<AbortController | null>(null), at = useRef(book), urls = useRef(pics), live = useRef<HTMLCanvasElement>(null), clips = useRef<Clips>(new Map()), tools = engine?.tools; urls.current = pics;
  const say = (t: string, c = '') => setMsg([t, c]), put = (b: Book | null) => { at.current = b; setBook(b); if (b && !L.keep(b)) throw new Error('Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲಲಿಲ್ಲ. ಬೇಡದ film ಅಥವಾ ಚಿತ್ರ ಅಳಿಸಿ.'); }, upCell = (id: string, o: Partial<Cell>) => { const b = at.current; if (b) put({ ...b, cells: b.cells.map((c) => (c.id === id ? { ...c, ...o } : c)) }); };
  const shut = () => setOut((o) => { if (o) URL.revokeObjectURL(o.url); return null; }), marked = (b: Book): Q.How => ({ ...how, marks: Object.fromEntries(b.film.scenes.map((s) => [s.id, b.cells.filter((c) => c.scene === s.id).map((c) => c.pic || '-').join()])) });
  const told = (e: unknown) => { const m = (e as Error).message || ''; return (e as Error).name === 'AbortError' || m === 'stop' ? '' : KN.test(m) ? m : m === 'story' ? 'ಕಥೆಯಲ್ಲಿ ದೃಶ್ಯ ಸಿಗಲಿಲ್ಲ. ಮೊದಲ ಸಾಲಿನಲ್ಲಿ ಹೆಸರು, ಕೆಳಗೆ ಕಥೆ ಬರೆಯಿರಿ.' : m === 'room' ? 'ಸಾಧನದಲ್ಲಿ ಜಾಗ ಸಾಲಲಿಲ್ಲ. ಜಾಗ ಖಾಲಿ ಮಾಡಿ ಮತ್ತೆ ಒತ್ತಿ.' : why(e); };
  useEffect(() => () => { ctl.current?.abort(); Object.values(urls.current).forEach(URL.revokeObjectURL); }, []);
  useEffect(() => { if (active) void P.kept().then(setFiles); }, [active, busy, service]);
  /* pictures and scenes that were made before */
  useEffect(() => { const b = at.current; if (!tools || !b) return; let on = true; (async () => { for (const c of b.cells) if (c.pic && !urls.current[c.pic]) { const x = await tools.getPic(L.slot(b, c)).catch(() => undefined); if (!on) return; if (x) setPics((o) => ({ ...o, [c.pic!]: URL.createObjectURL(x) })); else upCell(c.id, { pic: undefined }); } })(); return () => { on = false; }; }, [tools, book?.film.id]);
  const sig = book ? [how.shape, how.p, how.fps, book.cells.map((c) => c.pic).join()].join() : '';
  useEffect(() => { if (!tools || !book || busy) return; let on = true; shut(); Q.ready(book.film, marked(book), tools).then(async (c) => { if (!on) return; setCuts(c); if (book.film.scenes.every((s) => c[s.id])) { const r = await Q.whole(book.film, marked(book), tools); if (on) setOut({ blob: r.blob, secs: r.secs, url: URL.createObjectURL(r.blob) }); } }).catch((e) => console.warn(e)); return () => { on = false; }; }, [tools, sig, busy]);

  const task = async (f: (c: AbortController) => Promise<void>) => { if (busy || !tools) return; const c = ctl.current = new AbortController(); setBusy(true); setProg(0); let wake: { release(): Promise<void> } | undefined; try { wake = await (navigator as any).wakeLock?.request('screen'); } catch { /* the screen may sleep */ } navigator.storage?.persist?.().catch(() => {}); try { await f(c); } catch (e) { const t = told(e); if (t) { console.error(e); say(t, 'err'); } else say('ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಆದದ್ದು ಉಳಿದಿದೆ, ಮತ್ತೆ ಒತ್ತಿದರೆ ಮುಂದುವರಿಯುತ್ತದೆ.'); } wake?.release().catch(() => {}); setBusy(false); setProg(0); };
  const begin = () => task(async (c) => {
    const t = tools!, hear = (s: string, p: number) => { if (!c.signal.aborted) { say(s); setProg(p); } }; let words = text; if (way === 'own' && !text.trim()) throw new Error('ಮೊದಲು ಕಥೆ ಬರೆಯಿರಿ.'); if (way === 'own' && I.refused(text)) throw new Error('ಇಂತಹ ಕಥೆಗೆ ಇಲ್ಲಿ ಚಿತ್ರ ಮಾಡಲಾಗುವುದಿಲ್ಲ.');
    if (way === 'ai') { if (!G.key()) throw new Error('ಹೊಸ ಕಥೆ ಬರೆಯಲು ನಿಮ್ಮ ಉಚಿತ Gemini key ಬೇಕು. AI Engines ಪುಟದಲ್ಲಿ ಹಾಕಿ.'); words = await L.write(idea, t, hear, c.signal); setText(words); }
    say('ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯ ಆಯ್ಕೆ…'); await new Promise((r) => setTimeout(r)); const f0 = way === 'ready' ? L.readyFilm() : L.fromText(words, t); clips.current = new Map(); const r = await L.measure(f0, t, clips.current, hear, () => c.signal.aborted), old = at.current;
    if (r.line.total < L.LEAST) { const lack = L.LEAST - r.line.total; if (!confirm(`ನಿಮ್ಮ ಕಥೆ ${clock(r.line.total)} ಉದ್ದ ಮಾತ್ರ. 10 ನಿಮಿಷಕ್ಕೆ ಇನ್ನೂ ಸುಮಾರು ${Math.ceil(lack * L.WORDS / 10) * 10} ಪದ ಬೇಕು. ಇಷ್ಟೇ ಉದ್ದದಲ್ಲಿ ಮಾಡಲೇ?`)) { setWay('own'); setText(words); say(`10 ನಿಮಿಷಕ್ಕೆ ಇನ್ನೂ ${clock(lack)} ಬೇಕು. ಕಥೆಗೆ ಹೆಚ್ಚು ದೃಶ್ಯ ಸೇರಿಸಿ.`, 'err'); return; } }
    if (old?.cells.some((x) => x.pic) && !confirm(`ಈಗಿನ "${old.film.title}" ಮತ್ತು ಅದರ ಚಿತ್ರಗಳು ಅಳಿಯುತ್ತವೆ. ಹೊಸದು ಶುರು ಮಾಡಲೇ?`)) { say(''); return; } if (old) { await L.drop(old, t); await Q.clear(old.film.id, t); }
    Object.values(urls.current).forEach(URL.revokeObjectURL); setPics({}); setCuts({}); const b: Book = { film: r.film, cells: L.cellsOf(r.film, r.line, +every), look, secs: r.line.total }; put(b); say(`"${b.film.title}" ಸಿದ್ಧ: ${clock(b.secs)} ಉದ್ದ, ${b.film.scenes.length} ದೃಶ್ಯ, ${b.cells.length} ಚಿತ್ರ ಬೇಕು. ಈಗ "ಚಿತ್ರ ಮತ್ತು ವಿಡಿಯೋ ತಯಾರಿಸಿ" ಒತ್ತಿ.`, 'ok');
  });

  /** pictures that are missing, or the named ones again */
  const paint = async (c: AbortController, only?: string) => {
    const t = tools!, todo = at.current!.cells.filter((x) => (only ? x.id === only : !x.pic || x.old)); if (!todo.length) return; if (!I.ready(service)) throw new Error('ಈ ಸೇವೆಗೆ ಮೊದಲು AI Image Studio ದಲ್ಲಿ key ಅಥವಾ ವಿಳಾಸ ಹಾಕಿ.');
    if (service === 'self' && !await P.kept()) { if (!confirm(`ಚಿತ್ರ ತಯಾರಿಸುವ AI ಕಡತ (${P.GB}) ಒಮ್ಮೆ ಇಳಿಯಬೇಕು. ಈಗ ಇಳಿಸಲೇ?`)) throw new DOMException('stop', 'AbortError'); await P.get((s, p) => { if (!c.signal.aborted) { say(s); setProg(p); } }, c.signal); setFiles(true); }
    const t0 = performance.now(); let n = 0, bad = 0, next = 0, pace = 0, last: Error | undefined, row = 0; const hear = (s: string) => { if (c.signal.aborted) return; const left = Math.max(0, pace * todo.length - (performance.now() - t0) / 1000); setProg(n / todo.length); say(`ಚಿತ್ರ ${n + 1} / ${todo.length}${left ? `, ಎಲ್ಲಾ ಚಿತ್ರಕ್ಕೆ ಇನ್ನೂ ಸುಮಾರು ${span(left)}` : ''}: ${s}`); };
    const work = async () => { while (next < todo.length && !c.signal.aborted && row < 3) { const x = todo[next++]; for (let go = 0; go < 2; go++) try {
      const cell = at.current!.cells.find((q) => q.id === x.id)!, seed = only || cell.old ? 1 + Math.floor(Math.random() * 999999) : cell.seed + go, beat = `long:${cell.id}`, sent = service === 'horde' && !only ? I.waiting().find((w) => w.beat === beat) : undefined, r = sent ? await I.resume(sent, hear, c.signal) : await I.make({ words: L.wordsFor(cell, service), look, shape: how.shape, seed, service, model: '', faces: true, eyes: true, clear: true }, hear, c.signal, beat), blob = await L.pack(r.blob), pic = F.shot().id; try { await t.putPic(L.slot(at.current!, cell), blob); } catch { throw new Error('room'); } if (r.id) I.settled(r.id);
      upCell(cell.id, { pic, seed, old: undefined, sq: r.w === r.h }); setPics((o) => { if (cell.pic && o[cell.pic]) URL.revokeObjectURL(o[cell.pic]); return { ...o, [pic]: URL.createObjectURL(blob) }; }); n++; pace = (performance.now() - t0) / 1000 / n; row = 0; break; } catch (e) { if (c.signal.aborted || (e as Error).message === 'room') throw e; last = e as Error; console.warn('picture', e); if (go) { bad++; row++; } } } };
    await Promise.all(Array.from({ length: service === 'horde' ? Math.min(3, todo.length) : 1 }, (_, i) => new Promise((r) => { setTimeout(r, i * 1500); }).then(work))); if (c.signal.aborted) throw new DOMException('stop', 'AbortError'); const miss = at.current!.cells.filter((x) => !x.pic || x.old).length; if (bad && last) throw new Error(`${miss || bad} ಚಿತ್ರ ಬರಲಿಲ್ಲ. ${KN.test(last.message) ? last.message : ''} ಮತ್ತೆ ಒತ್ತಿದರೆ ಅವನ್ನು ಮಾತ್ರ ಮಾಡುತ್ತದೆ.`);
  };
  const film = async (c: AbortController) => {
    if (now.making) throw new Error('ಬೇರೆ ಪುಟದಲ್ಲಿ ಒಂದು ವಿಡಿಯೋ ತಯಾರಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಒತ್ತಿ.'); shut(); const b = at.current!, h = marked(b), have = await Q.ready(b.film, h, tools!), todo = b.film.scenes.map((_, i) => i).filter((i) => !have[b.film.scenes[i].id]), len = (i: number) => b.cells.length && b.film.scenes[i].shots.length, all = todo.reduce((s, i) => s + len(i), 0), t0 = performance.now(); let done = 0; setCuts({ ...have });
    for (const i of todo) { const k = await Q.make(b.film, i, h, { tools: tools!, halted: () => c.signal.aborted, say: (s, p) => { if (c.signal.aborted) return; const q = (done + p * len(i)) / all, left = q > 0.02 ? (performance.now() - t0) / q * (1 - q) / 1000 : 0; setProg(q); say(`ವಿಡಿಯೋ: ದೃಶ್ಯ ${i + 1} / ${b.film.scenes.length}. ${s.split(',')[0]}${left ? `. ಒಟ್ಟು ಇನ್ನೂ ಸುಮಾರು ${span(left)}` : ''}`); }, see: (x) => { const v = live.current; if (!v) return; v.width = Math.min(960, x.width); v.height = Math.round(v.width * x.height / x.width); v.getContext('2d')!.drawImage(x, 0, 0, v.width, v.height); } }, L.stillMp4(b)); done += len(i); have[b.film.scenes[i].id] = k; setCuts({ ...have }); }
    say('ದೃಶ್ಯಗಳನ್ನು ಜೋಡಿಸಲಾಗುತ್ತಿದೆ…'); const r = await Q.whole(b.film, h, tools!), W = dims(how.shape, how.p); say(`ವಿಡಿಯೋ ಸಿದ್ಧ: ${W.join('×')}, ${clock(r.secs)}, ${(r.blob.size / 1e6).toFixed(0)} MB.${r.secs < L.LEAST ? ' 10 ನಿಮಿಷಕ್ಕಿಂತ ಕಡಿಮೆ.' : ''}`, 'ok');
  };
  const go = () => task(async (c) => { await paint(c); await film(c); }), anew = () => { if (!book || !confirm('ಎಲ್ಲಾ ಚಿತ್ರಗಳನ್ನು ಈಗಿನ ಸೇವೆ ಮತ್ತು ಶೈಲಿಯಲ್ಲಿ ಮತ್ತೆ ಮಾಡಲೇ? ಹೊಸದು ಬರುವವರೆಗೆ ಹಳೆಯದು ಉಳಿಯುತ್ತದೆ.')) return; put({ ...book, look, cells: book.cells.map((c) => ({ ...c, old: c.pic ? true : undefined })) }); void go(); }, again = (id: string) => task(async (c) => { await paint(c, id); say('ಹೊಸ ಚಿತ್ರ ಬಂದಿದೆ. ಆ ದೃಶ್ಯದ ವಿಡಿಯೋ ಮತ್ತೆ ಮಾಡಬೇಕು, ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.', 'ok'); });
  const nPic = book ? book.cells.filter((c) => c.pic && !c.old).length : 0, nCut = book ? book.film.scenes.filter((s) => cuts[s.id]).length : 0, name = book ? `${safe(book.film.title)}.mp4` : '', lineText = (c: Cell) => book!.film.scenes.find((s) => s.id === c.scene)!.shots.filter((q) => c.shots.includes(q.id)).map((q) => q.text).join(' ');
  return (
    <section className="page cn lg" id="long">
      <h1>10 ನಿಮಿಷ ವಿಡಿಯೋ</h1><p className="lead">ಕಥೆಯ ಪ್ರತಿ ಕ್ಷಣಕ್ಕೆ AI ಚಿತ್ರ, ನಿಧಾನವಾಗಿ ಸಾಗುವ camera, ಕನ್ನಡ ಧ್ವನಿ, ಸಂಗೀತ. ಕನಿಷ್ಠ 10 ನಿಮಿಷದ MP4.</p>
      <div className="cn-two"><div className="form">
        <h2>1. ಕಥೆ</h2><Pick id="lg-way" t="ಕಥೆ ಎಲ್ಲಿಂದ" v={way} o={WAYS} set={setWay} off={busy} />
        {way === 'ready' && <p className="dim">"ಸುವರ್ಣಗಿರಿಯ ವೀರರು": 20 ಪಾತ್ರ, 10 ದೃಶ್ಯ, ಸುಮಾರು 10 ನಿಮಿಷ.</p>}
        {way === 'own' && <label>ಕಥೆ<textarea id="lg-text" rows={9} disabled={busy} value={text} placeholder={'ಕಥೆಯ ಹೆಸರು\n\nಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ರಾಮಣ್ಣ ಎಂಬ ರೈತ ಇದ್ದನು.\nರಾಮಣ್ಣ: "ಇಂದು ಮಳೆ ಬರುತ್ತದೆ!"'} onChange={(e) => setText(e.target.value)} /></label>}
        {way === 'own' && <p className="dim">10 ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು 900 ರಿಂದ 1100 ಪದ ಬೇಕು. ಈಗ {text.trim() ? text.trim().split(/\s+/).length : 0} ಪದ.</p>}
        {way === 'ai' && <label>ಕಥೆಯ ವಿಷಯ<textarea id="lg-idea" rows={3} maxLength={600} disabled={busy} value={idea} placeholder="ಉದಾ: ಬಡ ರೈತನಿಗೆ ಮಾತನಾಡುವ ಗಿಳಿ ಸಿಗುತ್ತದೆ" onChange={(e) => setIdea(e.target.value)} /></label>}{way === 'ai' && <p className="dim">{G.key() ? 'ನಿಮ್ಮ Gemini key ಬಳಸುತ್ತದೆ. ಕಥೆ ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಭಾಗಗಳಲ್ಲಿ ಬರುತ್ತದೆ.' : <>ಇದಕ್ಕೆ ಉಚಿತ Gemini key ಬೇಕು. <a href="#engines">AI Engines</a> ನಲ್ಲಿ ಹಾಕಿ.</>}</p>}
        <Pick id="lg-every" t="ಒಂದು ಚಿತ್ರ ಎಷ್ಟು ಹೊತ್ತು" v={every} o={{ 10: 'ಸುಮಾರು 10 ಸೆಕೆಂಡ್', 14: 'ಸುಮಾರು 14 ಸೆಕೆಂಡ್', 20: 'ಸುಮಾರು 20 ಸೆಕೆಂಡ್ (ಬೇಗ)' }} set={setEvery} off={busy} />
        <div className="row"><button type="button" id="lg-begin" className={book ? '' : 'main'} disabled={!tools || busy} onClick={begin}>{book ? 'ಹೊಸ ಕಥೆ ಶುರು ಮಾಡಿ' : 'ಕಥೆ ಸಿದ್ಧ ಮಾಡಿ'}</button></div>
      </div>
      <div className="form"><h2>2. ಚಿತ್ರ ಮತ್ತು ವಿಡಿಯೋ</h2>
        {book ? <p><b>{book.film.title}</b> <span className="dim">{clock(book.secs)} ಉದ್ದ. ಚಿತ್ರ {nPic} / {book.cells.length}, ವಿಡಿಯೋ ದೃಶ್ಯ {nCut} / {book.film.scenes.length}.</span></p> : <p className="dim">ಮೊದಲು ಕಥೆ ಸಿದ್ಧ ಮಾಡಿ.</p>}
        <Pick id="lg-service" t="ಚಿತ್ರ ಮಾಡುವ ಸೇವೆ" v={service} o={I.services()} off={busy} set={(v) => { setService(v as Service); I.setSetting('service', v); }} />
        {service === 'self' && <p className="dim">ಬೇಗ ಬರುತ್ತದೆ, ಆದರೆ 3D ಗುಣಮಟ್ಟ ಕಡಿಮೆ. ಒಳ್ಳೆಯ ಚಿತ್ರಕ್ಕೆ AI Horde ಆಯ್ಕೆಮಾಡಿ.{!files && ` AI ಕಡತ (${P.GB}) ಒಮ್ಮೆ ಇಳಿಯಬೇಕು.`}</p>}{service === 'horde' && <p className="dim">ಉಚಿತ, ಒಳ್ಳೆಯ 3D ಗುಣಮಟ್ಟ. ಸರತಿಯಿಂದ ಪ್ರತಿ ಚಿತ್ರಕ್ಕೆ ಹಲವು ನಿಮಿಷ ಬೇಕಾಗಬಹುದು, ಎಲ್ಲಾ ಚಿತ್ರಕ್ಕೆ ಹಲವು ಗಂಟೆ.</p>}
        <div className="two"><Pick id="lg-shape" t="ಆಕಾರ" v={how.shape} o={SHAPES} off={busy} set={(v) => setHow({ ...how, shape: v })} /><Pick id="lg-size" t="ಗಾತ್ರ" v={String(how.p)} o={firsts(SIZES)} off={busy} set={(v) => setHow({ ...how, p: +v })} /></div>
        <div className="row"><button type="button" id="lg-go" className={book ? 'main' : ''} disabled={!tools || (!book && !busy)} onClick={() => (busy ? ctl.current?.abort() : go())}>{busy ? 'ನಿಲ್ಲಿಸಿ' : nPic && nPic === book?.cells.length ? 'ವಿಡಿಯೋ ತಯಾರಿಸಿ' : nPic ? 'ಮುಂದುವರಿಸಿ' : 'ಚಿತ್ರ ಮತ್ತು ವಿಡಿಯೋ ತಯಾರಿಸಿ'}</button></div>
        <p id="lg-msg" role="status" className={msg[1]}>{msg[0]}</p>{busy && <progress value={prog || undefined} max={1} aria-label="ಪ್ರಗತಿ" />}{busy && <canvas ref={live} className="lg-live" width={16} height={9} aria-label="ತಯಾರಾಗುತ್ತಿರುವ ವಿಡಿಯೋ" />}
        {out && <div><video id="lg-film" src={out.url} controls playsInline /><div className="row"><button type="button" className="main" id="lg-down" onClick={() => save(out.blob, name)}>Download</button><button type="button" onClick={() => send('player', out.blob, name)}>Player ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-edit="1" onClick={() => toEditor(out.blob, name)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button></div></div>}
        <p className="dim">ಪುಟ ತೆರೆದಿಡಿ. ನಿಂತರೂ ಆದ ಚಿತ್ರ ಮತ್ತು ದೃಶ್ಯಗಳು ಉಳಿಯುತ್ತವೆ. AI ಚಿತ್ರಗಳಲ್ಲಿ ಒಂದೇ ಪಾತ್ರದ ಮುಖ ಪ್ರತಿ ಸಲ ಪೂರ್ತಿ ಒಂದೇ ತರ ಬರುವುದಿಲ್ಲ, ಬಾಯಿ ಚಲಿಸುವುದಿಲ್ಲ. ಅದು ಬೇಕಾದರೆ <a href="#cinema">20 ಪಾತ್ರ ಸಿನಿಮಾ</a> ಬಳಸಿ.</p></div></div>
      {book && <><h2>ಚಿತ್ರಗಳು</h2>{nPic > 0 && <div className="row"><button type="button" id="lg-anew" disabled={busy} onClick={anew}>ಎಲ್ಲಾ ಚಿತ್ರ ಮತ್ತೆ ಮಾಡಿ</button></div>}<ol className="lg-pics">{book.cells.map((c, n) => <li key={c.id} data-has={!!c.pic}>{c.pic && pics[c.pic] ? <img src={pics[c.pic]} alt={`ಚಿತ್ರ ${n + 1}`} loading="lazy" /> : <div className="lg-none">ಚಿತ್ರ {n + 1}</div>}<p>{lineText(c)}</p><details><summary>{n + 1}. {PLACES[book.film.scenes.find((s) => s.id === c.scene)!.place]}: ಪದ ತಿದ್ದಿ, ಮತ್ತೆ ಮಾಡಿ</summary><textarea rows={4} aria-label={`ಚಿತ್ರ ${n + 1} ರ English ಪದಗಳು`} maxLength={900} disabled={busy} value={L.wordsFor(c, service)} onChange={(e) => upCell(c.id, { words: e.target.value, solo: undefined })} /><button type="button" data-again={n} disabled={busy || !tools || !c.words.trim() || I.refused(c.words)} onClick={() => again(c.id)}>ಈ ಚಿತ್ರ ಮತ್ತೆ ಮಾಡಿ</button></details></li>)}</ol></>}
    </section>
  );
}
