import { useEffect, useRef, useState } from 'react';
import type { Engine } from '../studio';
import { cancel, canCopy, convert, FORMATS, isAudio, probe, type Info } from '../ffmpeg';
import { toEditor, receive, send } from '../open';

const mb = (n: number) => `${(n / 1e6).toFixed(n < 1e7 ? 2 : 1)} MB`, clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export default function Converter({ engine }: { engine: Engine | null }) {
  const [file, setFile] = useState<File | null>(null), [info, setInfo] = useState<Info | null>(null), [over, setOver] = useState(false);
  const [to, setTo] = useState('mp4'), [size, setSize] = useState(0), [fps, setFps] = useState(0), [q, setQ] = useState('normal');
  const [state, setState] = useState<'idle' | 'read' | 'run'>('idle'), [p, setP] = useState(0), [msg, setMsg] = useState<[string, string]>(['', '']), [done, setDone] = useState<{ blob: Blob; name: string; url: string } | null>(null);
  const run = useRef(0), began = useRef(0);
  const clear = () => setDone((d) => { if (d) URL.revokeObjectURL(d.url); return null; });
  const take = async (f: File | undefined) => {
    if (!f) return; const id = ++run.current; cancel(); clear(); setFile(f); setInfo(null); setState('read'); setMsg(['Video ಓದಲಾಗುತ್ತಿದೆ. ಮೊದಲ ಸಲ FFmpeg download ಆಗಲು ಸ್ವಲ್ಪ ಸಮಯ ಬೇಕು…', '']);
    try { const i = await probe(f); if (id !== run.current) return; setInfo(i); setMsg(['', '']); if (!i.video) setTo('mp3'); } catch (e) { if (id !== run.current) return; setFile(null); setMsg([(e as Error).message || 'ಈ file ತೆರೆಯಲಾಗಲಿಲ್ಲ.', 'err']); }
    setState('idle');
  };
  useEffect(() => { receive('convert', take); }, []);
  const copy = !!info && canCopy(to, info) && !size && !fps, quality = q === 'copy' && !copy ? 'normal' : q;
  const start = async () => {
    if (!file || !info) return; const id = ++run.current; clear(); setState('run'); setP(0); setMsg(['', '']); began.current = Date.now();
    try {
      const blob = await convert({ file, to, size, fps, quality }, info, (x) => id === run.current && setP(x)); if (id !== run.current) return;
      const name = `${file.name.replace(/\.[^.]+$/, '')}-zkmap.${to}`; setP(1); setDone({ blob, name, url: URL.createObjectURL(blob) }); setMsg([`ಮುಗಿಯಿತು. ${mb(file.size)} ಇದ್ದದ್ದು ${mb(blob.size)} ಆಯಿತು.`, 'ok']);
    } catch (e) { if (id !== run.current) return; const m = (e as Error).message || String(e); cancel(); setMsg([/memory|abort|bounds|RuntimeError/i.test(m) ? 'ಈ video ಗೆ browser ನ memory ಸಾಲಲಿಲ್ಲ. ಕಡಿಮೆ resolution ಅಥವಾ ಚಿಕ್ಕ video ಪ್ರಯತ್ನಿಸಿ.' : /[ಅ-ಹ]/.test(m) ? m : `ಪರಿವರ್ತನೆ ಆಗಲಿಲ್ಲ: ${m}`, 'err']); }
    setState('idle');
  };
  const stop = () => { run.current++; cancel(); setState('idle'); setP(0); setMsg(['ನಿಲ್ಲಿಸಲಾಗಿದೆ.', '']); };
  const left = p > 0.03 ? (Date.now() - began.current) / 1000 * (1 - p) / p : 0, audioMissing = isAudio(to) && !!info && !info.audio;
  return (
    <div className="page" id="converter"><h1>Video Converter</h1><p className="lead">ನಿಮ್ಮ video ಯನ್ನು ಬೇರೆ format, resolution ಅಥವಾ frame rate ಗೆ ಬದಲಿಸಿ, ಚಿಕ್ಕದಾಗಿಸಿ, ಅಥವಾ ಧ್ವನಿ ಮಾತ್ರ ತೆಗೆಯಿರಿ. ಎಲ್ಲವೂ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಆಗುತ್ತದೆ.</p>
      <div className="grid2">
        <div className="form">
          <div className={`drop${over ? ' over' : ''}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); if (state !== 'run') take(e.dataTransfer.files[0]); }}>
            {file ? <b style={{ overflowWrap: 'anywhere' }}>{file.name}</b> : <span>Video ಯನ್ನು ಇಲ್ಲಿಗೆ ಎಳೆದು ಬಿಡಿ, ಅಥವಾ ಆಯ್ಕೆಮಾಡಿ</span>}
            {file && info && <span className="dim" id="cv-info">{[clock(info.seconds), info.w ? `${info.w}×${info.h}` : '', info.fps ? `${info.fps} fps` : '', [info.video, info.audio].filter(Boolean).join(' + '), mb(file.size)].filter(Boolean).join(', ')}</span>}
            <input id="cv-file" type="file" accept="video/*,audio/*,.mkv,.avi,.mov,.flv,.wmv,.3gp" disabled={state === 'run'} aria-label="Video file" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }} />
            {engine?.video && <button type="button" disabled={state === 'run'} onClick={() => take(new File([engine.video!.blob], engine.video!.name, { type: 'video/mp4' }))}>ಈಗ ತಯಾರಿಸಿದ video ಬಳಸಿ</button>}
          </div>
          <p className="dim">Browser ಒಳಗೆ ಆಗುವುದರಿಂದ desktop software ಗಿಂತ ನಿಧಾನ. ದೊಡ್ಡ 4K video ಗಳಿಗೆ memory ಸಾಲದಿರಬಹುದು.</p>
        </div>
        <div className="form">
          <div className="two">
            <label>ಹೊಸ format<select id="cv-to" value={to} disabled={state === 'run'} onChange={(e) => setTo(e.target.value)}>{Object.entries(FORMATS).map(([k, [t]]) => <option key={k} value={k} disabled={!!info && !info.video && !isAudio(k)}>{t}</option>)}</select></label>
            {!isAudio(to) && <><label>Resolution<select id="cv-size" value={size} disabled={state === 'run'} onChange={(e) => setSize(+e.target.value)}><option value={0}>ಇದ್ದಂತೆ</option><option value={360}>360p</option><option value={480}>480p</option><option value={720}>720p</option><option value={1080}>1080p</option><option value={2160}>4K (2160p)</option></select></label>
              <label>Frame rate<select id="cv-fps" value={fps} disabled={state === 'run'} onChange={(e) => setFps(+e.target.value)}><option value={0}>ಇದ್ದಂತೆ</option>{[24, 25, 30, 60].map((n) => <option key={n} value={n}>{n} fps</option>)}</select></label>
              <label>ಗಾತ್ರ / ಗುಣಮಟ್ಟ<select id="cv-q" value={quality} disabled={state === 'run'} onChange={(e) => setQ(e.target.value)}>{copy && <option value="copy">ಗುಣಮಟ್ಟ ಬದಲಿಸಬೇಡ (ಬಹಳ ಬೇಗ)</option>}<option value="high">ಉತ್ತಮ, ದೊಡ್ಡ file</option><option value="normal">ಸಾಮಾನ್ಯ</option><option value="small">ಚಿಕ್ಕ file</option></select></label></>}
          </div>
          {size > 0 && info && size > Math.min(info.w, info.h) && <p className="dim">ಮೂಲ video ಇದಕ್ಕಿಂತ ಚಿಕ್ಕದು. ದೊಡ್ಡದಾಗುತ್ತದೆ, ಆದರೆ ಹೊಸ ವಿವರ ಸೇರುವುದಿಲ್ಲ.</p>}
          {audioMissing && <p className="err">ಈ video ದಲ್ಲಿ ಧ್ವನಿ ಇಲ್ಲ.</p>}
          <div className="row">{state === 'run' ? <button type="button" id="cv-stop" onClick={stop}>ನಿಲ್ಲಿಸಿ</button> : <button type="button" id="cv-go" className="main" disabled={!info || audioMissing || state === 'read'} onClick={start}>ಪರಿವರ್ತಿಸಿ</button>}</div>
          {state === 'run' && <div><progress value={p || undefined} /><p id="cv-p">{Math.floor(p * 100)}%{left > 2 ? `, ಸುಮಾರು ${clock(left)} ಬಾಕಿ` : ''}</p></div>}
          <p id="cv-msg" role="status" className={msg[1]}>{msg[0]}</p>
          {done && <div className="row" id="cv-done"><button type="button" className="main" onClick={() => { const a = document.createElement('a'); a.href = done.url; a.download = done.name; a.click(); }}>Download</button><button type="button" onClick={() => send('player', done.blob, done.name)}>Player ನಲ್ಲಿ ನೋಡಿ</button><button type="button" data-edit="1" onClick={() => toEditor(done.blob, done.name)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button></div>}
        </div>
      </div>
    </div>
  );
}
