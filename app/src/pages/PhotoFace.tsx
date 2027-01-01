import { useEffect, useRef, useState } from 'react';
import type { Spec } from '../human';
import type { Found } from '../photoface';

type Before = Pick<Spec, 'face' | 'skin' | 'photo' | 'toon' | 'anime' | 'beard'>;
/** a face made from the person's own photo, on this device only */
export default function PhotoFace({ s, put, done }: { s: Spec; put: (o: Partial<Spec>) => void; done: (photo: Spec['photo']) => Promise<boolean> }) {
  const [mine, setMine] = useState(false), [skin, setSkin] = useState(true), [busy, setBusy] = useState(false), [msg, setMsg] = useState<[string, string]>(['', '']), [notes, setNotes] = useState<string[]>([]), [got, setGot] = useState<{ c: HTMLCanvasElement; l: Found[] } | null>(null), [at, setAt] = useState(0), [was, setWas] = useState<Before | null>(null);
  const view = useRef<HTMLCanvasElement>(null), live = useRef(true), job = useRef(0), say = (t: string, c = '') => { if (live.current) setMsg([t, c]); };
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  useEffect(() => { setWas(null); setNotes([]); setMsg(['', '']); }, [s.id]); /* another person was opened */
  useEffect(() => {
    const v = view.current; if (!v || !got) return; const k = Math.min(1, 640 / Math.max(got.c.width, got.c.height)), g = v.getContext('2d')!; v.width = Math.round(got.c.width * k); v.height = Math.round(got.c.height * k); g.drawImage(got.c, 0, 0, v.width, v.height);
    got.l.forEach((f, i) => { g.fillStyle = g.strokeStyle = i === at ? '#ffc83d' : '#ffffffb0'; if (i === at) for (let j = 0; j < 468; j += 2) g.fillRect(f.p[j].x * k - 0.7, f.p[j].y * k - 0.7, 1.4, 1.4); const x = f.p.map((q) => q.x * k), y = f.p.map((q) => q.y * k), l = Math.min(...x), t = Math.min(...y), w = Math.max(...x) - l, h = Math.max(...y) - t; g.lineWidth = i === at ? 3 : 2; g.strokeRect(l - w * 0.06, t - h * 0.06, w * 1.12, h * 1.12); if (got.l.length > 1) { g.font = '600 20px sans-serif'; g.fillText(String(i + 1), l, t - h * 0.06 - 5); } });
  }, [got, at]);
  const fail = (e: unknown, t: string) => { console.error(e); say(t, 'err'); };
  const choose = async (f?: File) => {
    if (!f) return; const n = ++job.current; setBusy(true); setGot(null); setAt(0); setNotes([]); say('Photo ತೆರೆಯುತ್ತಿದೆ…');
    try {
      const P = await import('../photoface'); let c: HTMLCanvasElement; try { c = await P.open(f); } catch (e) { if (live.current && n === job.current) fail(e, 'ಈ photo ತೆರೆಯಲಿಲ್ಲ. JPG ಅಥವಾ PNG ಬಳಸಿ.'); setBusy(false); return; }
      say('ಮುಖ ಹುಡುಕುತ್ತಿದೆ… (ಮೊದಲ ಬಾರಿ 4 MB ಕಡತ ಇಳಿಯುತ್ತದೆ)'); const l = await P.faces(c); if (!live.current || n !== job.current) return;
      l.sort((a, b) => P.wide(b.p) - P.wide(a.p)); setGot({ c, l }); if (l.length) { setNotes(P.remarks(l[0])); say(l.length > 1 ? `${l.length} ಮುಖ ಸಿಕ್ಕಿವೆ. ಬೇಕಾದ ಮುಖ ಒತ್ತಿ.` : 'ಮುಖ ಸಿಕ್ಕಿತು.', 'ok'); } else say('ಈ photo ದಲ್ಲಿ ಮುಖ ಸಿಗಲಿಲ್ಲ. ಮುಖ ದೊಡ್ಡದಾಗಿ, ನೇರವಾಗಿ, ಬೆಳಕಿನಲ್ಲಿ ಕಾಣುವ photo ಕೊಡಿ.', 'err');
    } catch (e) { fail(e, 'ಮುಖ ಹುಡುಕುವ ಕಡತ ತೆರೆಯಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); } if (live.current) setBusy(false);
  };
  const pick = async (i: number) => { if (!got || busy) return; setAt(i); setNotes((await import('../photoface')).remarks(got.l[i])); };
  const tap = (e: React.MouseEvent<HTMLCanvasElement>) => { if (!got) return; const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * got.c.width, y = (e.clientY - b.top) / b.height * got.c.height; let to = -1, d = 1e9; got.l.forEach((f, i) => { const q = Math.hypot(f.p[1].x - x, f.p[1].y - y); if (q < d) { d = q; to = i; } }); if (to >= 0) pick(to); };
  const make = async () => {
    if (!got?.l[at] || busy) return; setBusy(true);
    try { const P = await import('../photoface'), r = await P.fromPhoto(got.c, got.l[at], { ...s, photo: undefined }, skin, (t) => say(t)); if (!live.current) return; if (!was) setWas({ face: s.face, skin: s.skin, photo: s.photo, toon: s.toon, anime: s.anime, beard: s.beard }); put({ ...r.spec, toon: undefined, anime: undefined, ...(skin ? { beard: 'none' } : {}) }); say('3D ಪಾತ್ರ ಕಟ್ಟುತ್ತಿದೆ…'); if (!await done(r.spec.photo)) throw new Error('not built'); say('ಮುಖ ಸಿದ್ಧ. 3D ಯಲ್ಲಿ ತಿರುಗಿಸಿ ನೋಡಿ, ಇಷ್ಟವಾದರೆ ಪಾತ್ರ ಉಳಿಸಿ.', 'ok'); }
    catch (e) { fail(e, 'ಈ photo ದಿಂದ ಮುಖ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಬೇರೆ photo ಪ್ರಯತ್ನಿಸಿ.'); } if (live.current) setBusy(false);
  };
  return (
    <fieldset id="p3-photo"><legend>Photo ಯಿಂದ ಮುಖ</legend>
      <p className="dim wide">Photo ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ, ಎಲ್ಲೂ ಹೋಗುವುದಿಲ್ಲ. ಹೋಲಿಕೆ ಹತ್ತಿರ ಬರುತ್ತದೆ, ಪೂರ್ತಿ ಒಂದೇ ಆಗಿರುವುದಿಲ್ಲ. ಮೊದಲು "ದೇಹ" ದಲ್ಲಿ ಲಿಂಗ, ವಯಸ್ಸು ಆಯ್ಕೆಮಾಡಿ.</p>
      <label className="row chk wide"><input id="ph-mine" type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} />ಇದು ನನ್ನ photo, ಅಥವಾ ಅವರ ಅನುಮತಿ ಇದೆ</label>
      {mine && <label className="wide">Photo ಆಯ್ಕೆಮಾಡಿ<input id="ph-file" type="file" accept="image/*" disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; choose(f); }} /></label>}
      {mine && got && <canvas ref={view} id="ph-view" className="wide" onClick={tap} role="img" aria-label={`ನಿಮ್ಮ photo, ${got.l.length} ಮುಖ`} />}
      {mine && got && got.l.length > 1 && <div className="row" role="group" aria-label="ಯಾವ ಮುಖ">{got.l.map((_, i) => <button type="button" key={i} aria-pressed={i === at} disabled={busy} onClick={() => pick(i)}>ಮುಖ {i + 1}</button>)}</div>}
      {mine && got && got.l.length > 0 && <><label className="row chk wide"><input id="ph-skin" type="checkbox" checked={skin} onChange={(e) => setSkin(e.target.checked)} />ಚರ್ಮ, ಹುಬ್ಬು, ಮೀಸೆಯೂ photo ದಿಂದ ಬರಲಿ</label><div className="row"><button type="button" className="main" id="ph-make" disabled={busy} onClick={make}>3D ಮುಖ ಮಾಡಿ</button></div></>}
      <p id="ph-msg" role="status" className={`wide ${msg[1]}`}>{msg[0]}</p>{notes.map((n) => <p key={n} className="dim wide">{n}</p>)}
      {(was || s.photo) && <div className="row">{was && <button type="button" id="ph-undo" disabled={busy} onClick={() => { put(was); setWas(null); say('ಮೊದಲಿನ ಮುಖ ಮರಳಿ ಬಂತು.'); }}>ಮೊದಲಿನ ಮುಖ</button>}{s.photo && <button type="button" id="ph-off" disabled={busy} onClick={() => { put({ photo: undefined, face: {} }); setWas(null); say('Photo ದ ಮುಖ ತೆಗೆದಿದೆ.'); }}>Photo ದ ಮುಖ ತೆಗೆಯಿರಿ</button>}</div>}
    </fieldset>
  );
}
