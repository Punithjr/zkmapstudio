import { useEffect, useRef, useState } from 'react';
import { fonts } from '../edit';
import { player, seek } from '../frames';
import * as I from '../imagine';
import { safe, save } from '../make3d';
import { taken } from '../open';
import * as P from '../poster';
import type { Poster } from '../poster';
import type { Engine } from '../studio';

const Pick = ({ t, v, o, set, id }: { t: string; v: string; o: Record<string, string>; set: (s: string) => void; id: string }) => <label>{t}<select id={id} value={v} onChange={(e) => set(e.target.value)}>{Object.entries(o).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>;
const Pull = ({ t, v, lo, hi, set, id }: { t: string; v: number; lo: number; hi: number; set: (n: number) => void; id: string }) => <label>{t}<input id={id} type="range" min={lo} max={hi} step={0.01} value={v} onChange={(e) => set(+e.target.value)} /></label>;

export default function Posters({ engine, active }: { engine: Engine | null; active: boolean }) {
  const [p, setP] = useState<Poster>(P.load), [bg, setBg] = useState<ImageBitmap | null>(null), [msg, setMsg] = useState<[string, string]>(['', '']), [ai, setAi] = useState<{ id: string; words: string; url: string }[] | null>(null), [vid, setVid] = useState<{ url: string; secs: number; name: string } | null>(null), [t, setT] = useState(0), [busy, setBusy] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null), v = useRef<HTMLVideoElement | null>(null), want = useRef(-1), drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null), tools = engine?.tools, say = (s: string, c = '') => setMsg([s, c]);
  const up = (o: Partial<Poster>) => setP((q) => ({ ...q, ...o }));
  useEffect(() => { P.keep(p); P.draw(cv.current!, p, bg); }, [p, bg]);
  useEffect(() => { void fonts().then(() => document.fonts.load('600 30px "Noto Sans Kannada"', 'ಅ')).catch(() => {}).then(() => setP((q) => ({ ...q }))); return () => { v.current?.removeAttribute('src'); }; }, []);
  useEffect(() => { if (!tools) return; let on = true; tools.getPic(P.SLOT).then(async (b) => { if (b && on) { const m = await createImageBitmap(b); if (on) setBg((q) => q || m); } }).catch(() => {}); return () => { on = false; }; }, [tools]);
  useEffect(() => { if (!active) v.current?.pause(); }, [active]);

  const put = async (b: Blob, fresh = true) => { setBg(await createImageBitmap(b)); if (fresh) up({ zoom: 1, x: 0.5, y: 0.3 }); await tools?.putPic(P.SLOT, b).catch(() => say('ಚಿತ್ರ ಸೇರಿತು, ಆದರೆ ಜಾಗ ಸಾಲದ್ದರಿಂದ page ಮುಚ್ಚಿದರೆ ಉಳಿಯುವುದಿಲ್ಲ.', 'err')); };
  const noVideo = () => { if (vid) URL.revokeObjectURL(vid.url); v.current?.removeAttribute('src'); v.current = null; setVid(null); };
  const moment = async (x: number, fresh = false) => { setT(x); const m = v.current; if (!m) return; const busyNow = want.current >= 0; want.current = x; if (busyNow) return; try { while (want.current >= 0 && v.current === m) { const at = want.current; await seek(m, at); const c = document.createElement('canvas'); c.width = m.videoWidth; c.height = m.videoHeight; c.getContext('2d')!.drawImage(m, 0, 0); const b = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', 0.95)); if (want.current === at) want.current = -1; if (b) await put(b, fresh); fresh = false; } } catch { say('ವಿಡಿಯೋದ ಈ ಕ್ಷಣ ತೆರೆಯಲಿಲ್ಲ.', 'err'); } want.current = -1; };
  const take = async (f: File | undefined) => {
    if (!f) return; setBusy(true); say('ತೆರೆಯುತ್ತಿದೆ…'); noVideo(); try {
      if (f.type.startsWith('image/')) { await put(f); say('ಚಿತ್ರ ಸೇರಿತು.', 'ok'); } else { const url = URL.createObjectURL(f); try { const m = await player(url); if (!m.videoWidth) throw new Error('open'); v.current = m; setVid({ url, secs: m.duration, name: f.name }); await moment(Math.min(m.duration / 4, 8), true); say('ವಿಡಿಯೋ ಸೇರಿತು. ಕೆಳಗಿನ "ಯಾವ ಕ್ಷಣ" ಎಳೆದು ಒಳ್ಳೆಯ ಚಿತ್ರ ಆರಿಸಿ.', 'ok'); } catch (e) { URL.revokeObjectURL(url); throw e; } }
      setP((q) => ({ ...q, title: q.title || (/^(image|IMG|VID|AI ಚಿತ್ರ|\d)/i.test(f.name) || f.type.startsWith('image/') ? '' : f.name.replace(/\.[^.]+$/, '').slice(0, 80)) }));
    } catch { say(`"${f.name}" ತೆರೆಯಲಿಲ್ಲ. ಬೇರೆ ಚಿತ್ರ ಅಥವಾ MP4 ಪ್ರಯತ್ನಿಸಿ.`, 'err'); } setBusy(false);
  };
  const ref = useRef(take); ref.current = take;
  useEffect(() => { if (!tools) return; const f = () => { const x = taken<File>('poster'); if (x) void ref.current(x); }; f(); addEventListener('zkmap-pass', f); return () => removeEventListener('zkmap-pass', f); }, [tools]);
  const gallery = async () => { if (ai) { ai.forEach((x) => URL.revokeObjectURL(x.url)); setAi(null); return; } const l: { id: string; words: string; url: string }[] = []; for (const s of I.shots().slice(0, 24)) { const b = await tools!.getPic(I.slot(s.id)).catch(() => undefined); if (b) l.push({ id: s.id, words: s.words, url: URL.createObjectURL(b) }); } setAi(l); };
  const down = async (type: 'png' | 'jpg') => { try { await fonts(); P.draw(cv.current!, p, bg); const b = await P.file(cv.current!, type); save(b, `${safe(p.title.replace(/\n/g, ' ') || 'ZKMAP poster')}.${type}`); say(`Download ಆಯಿತು: ${P.SHAPES[p.shape][1]}×${P.SHAPES[p.shape][2]}, ${(b.size / 1e6).toFixed(2)} MB.`, 'ok'); } catch (e) { console.error(e); say('ಚಿತ್ರ ಉಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಒತ್ತಿ.', 'err'); } };
  const grab = (e: React.PointerEvent) => { if (!bg) return; drag.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y }; (e.target as HTMLElement).setPointerCapture(e.pointerId); }, pull = (e: React.PointerEvent) => { const d = drag.current; if (!d || !bg) return; const r = cv.current!.getBoundingClientRect(), [, W, H] = P.SHAPES[p.shape], k = P.scale(p, bg), fx = (bg.width * k - W) * r.width / W, fy = (bg.height * k - H) * r.height / H, cut = (n: number) => Math.min(1, Math.max(0, n)); up({ x: Math.abs(fx) > 1 ? cut(d.px - (e.clientX - d.x) / fx) : d.px, y: Math.abs(fy) > 1 ? cut(d.py - (e.clientY - d.y) / fy) : d.py }); };
  return (
    <section className="page cn ve po" id="poster">
      <h1>Poster ಮತ್ತು Thumbnail</h1><p className="lead">ಚಿತ್ರ ಅಥವಾ ನಿಮ್ಮ ವಿಡಿಯೋದ ಒಂದು ಕ್ಷಣ ಆರಿಸಿ, ಸಿನಿಮಾದ ಹೆಸರು ಬರೆಯಿರಿ, ಚಿತ್ರ download ಮಾಡಿ.</p>
      <div className="row ve-add"><label className="file">ಚಿತ್ರ ಅಥವಾ ವಿಡಿಯೋ ಆರಿಸಿ <input id="po-file" type="file" accept="image/*,video/*,.mkv,.mov" disabled={busy || !tools} onChange={(e) => { void take(e.target.files?.[0]); e.target.value = ''; }} /></label><button type="button" id="po-ai" aria-expanded={!!ai} disabled={busy || !tools} onClick={gallery}>AI ಚಿತ್ರಗಳಿಂದ</button></div>
      {ai && (ai.length ? <div className="ve-ai">{ai.map((x) => <button type="button" key={x.id} title={x.words} disabled={busy} onClick={async () => { const b = await tools!.getPic(I.slot(x.id)); if (b) await take(new File([b], 'AI ಚಿತ್ರ', { type: b.type || 'image/png' })); }}><img src={x.url} alt={x.words} loading="lazy" /></button>)}</div> : <p className="dim">AI Image Studio ದಲ್ಲಿ ಇನ್ನೂ ಚಿತ್ರ ಮಾಡಿಲ್ಲ.</p>)}
      <p id="po-msg" role="status" className={msg[1]}>{msg[0]}</p>
      <div className="ve-two"><div className="ve-see">
        <canvas ref={cv} id="po-view" role="img" aria-label={`Poster: ${p.title || 'ಹೆಸರಿಲ್ಲ'}`} data-drag={!!bg} onPointerDown={grab} onPointerMove={pull} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} />
        {vid && <label>ಯಾವ ಕ್ಷಣ: {t.toFixed(1)} ಸೆಕೆಂಡ್<input id="po-time" type="range" min={0} max={Math.max(0.1, vid.secs - 0.05)} step={0.1} value={t} onChange={(e) => void moment(+e.target.value)} /></label>}
        {bg && <div className="two po-pos"><Pull id="po-zoom" t="ದೂರ, ಹತ್ತಿರ" v={p.zoom} lo={0.3} hi={3} set={(n) => up({ zoom: n })} /><Pull id="po-x" t="ಎಡ, ಬಲ" v={p.x} lo={0} hi={1} set={(n) => up({ x: n })} /><Pull id="po-y" t="ಮೇಲೆ, ಕೆಳಗೆ" v={p.y} lo={0} hi={1} set={(n) => up({ y: n })} /></div>}
      </div>
      <div className="ve-side"><div className="form">
        <Pick id="po-shape" t="ಅಳತೆ" v={p.shape} o={Object.fromEntries(Object.entries(P.SHAPES).map(([k, x]) => [k, x[0]]))} set={(x) => up({ shape: x })} />
        <label>ಹೆಸರು<textarea id="po-title" rows={2} maxLength={80} value={p.title} placeholder="ಸಿನಿಮಾದ ಹೆಸರು" onChange={(e) => up({ title: e.target.value })} /></label>
        <label>ಚಿಕ್ಕ ಸಾಲು (ಬೇಕಿದ್ದರೆ)<input id="po-line" type="text" maxLength={100} value={p.line} onChange={(e) => up({ line: e.target.value })} /></label>
        <label>ತಂಡದ ಹೆಸರುಗಳು (ಬೇಕಿದ್ದರೆ)<input id="po-names" type="text" maxLength={160} value={p.names} onChange={(e) => up({ names: e.target.value })} /></label>
        <label>ಕೆಂಪು ಪಟ್ಟಿಯ ಪದ (ಬೇಕಿದ್ದರೆ)<input id="po-badge" type="text" maxLength={24} value={p.badge} placeholder="ಹೊಸ ಕಥೆ" onChange={(e) => up({ badge: e.target.value })} /></label>
        <div className="two"><Pick id="po-look" t="ಅಕ್ಷರದ ಶೈಲಿ" v={p.look} o={P.LOOKS} set={(x) => up({ look: x })} /><Pick id="po-at" t="ಹೆಸರಿನ ಜಾಗ" v={p.at} o={P.AT} set={(x) => up({ at: x as Poster['at'] })} /></div>
        <div className="two"><Pull id="po-big" t="ಹೆಸರಿನ ಗಾತ್ರ" v={p.big} lo={0.5} hi={1.3} set={(n) => up({ big: n })} /><Pull id="po-dark" t="ಹಿಂದಿನ ಕಪ್ಪು" v={p.dark} lo={0} hi={1} set={(n) => up({ dark: n })} /></div>
        <div className="row"><button type="button" id="po-jpg" className="main" disabled={busy} onClick={() => down('jpg')}>JPG download</button><button type="button" id="po-png" disabled={busy} onClick={() => down('png')}>PNG download</button></div>
        <p className="dim">YouTube ಗೆ JPG ಒಳ್ಳೆಯದು, ಅದು 2 MB ಒಳಗೆ ಇರುತ್ತದೆ.</p>
      </div></div></div>
    </section>
  );
}
