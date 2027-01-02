import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Engine } from '../studio';
import { receive, send, toEditor, toPoster } from '../open';

const Dub = lazy(() => import('./Dub'));
const clock = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
export const toVtt = (t: string) => { t = t.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim(); return /^WEBVTT/.test(t) ? t : 'WEBVTT\n\n' + t.replace(/(\d{1,2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2'); };
export default function Player({ engine, active }: { engine: Engine | null; active: boolean }) {
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<{ url: string; file: File } | null>(null), [sub, setSub] = useState<{ url: string; name: string } | null>(null), [err, setErr] = useState(''), [on, setOn] = useState(false), [t, setT] = useState(0), [d, setD] = useState(0), [vol, setVol] = useState(1), [rate, setRate] = useState(1), [lock, setLock] = useState(false);
  const take = (f: File | undefined) => { if (!f) return; setErr(''); setT(0); setD(0); setOn(false); setSub((s) => { if (s) URL.revokeObjectURL(s.url); return null; }); setSrc((s) => { if (s) URL.revokeObjectURL(s.url); return { url: URL.createObjectURL(f), file: f }; }); };
  useEffect(() => { receive('player', take); const f = (e: Event) => { if ((e.target as HTMLElement).closest('[data-play=result]') && window.__studio?.video) { const x = window.__studio.video; take(new File([x.blob], x.name, { type: 'video/mp4' })); } }; addEventListener('click', f); return () => removeEventListener('click', f); }, []);
  useEffect(() => { if (!active) v.current?.pause(); }, [active]);
  const subs = async (f: File | undefined) => { if (!f) return; const x = toVtt(await f.text()); if (!/\d{2}:\d{2}[.:]\d.*-->/.test(x)) return setErr('ಈ subtitle file ಸರಿಯಿಲ್ಲ. SRT ಅಥವಾ VTT ಬಳಸಿ.'); setErr(''); setSub((s) => { if (s) URL.revokeObjectURL(s.url); return { url: URL.createObjectURL(new Blob([x], { type: 'text/vtt' })), name: f.name }; }); };
  const play = () => { const x = v.current!; if (x.paused) x.play().catch(() => {}); else x.pause(); };
  const full = () => { const b = box.current!, x = v.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void }; if (document.fullscreenElement) document.exitFullscreen(); else if (b.requestFullscreen) b.requestFullscreen().catch(() => setErr('Fullscreen ತೆರೆಯಲಿಲ್ಲ.')); else x.webkitEnterFullscreen?.(); };
  return (
    <div className="page" id="player"><h1>Video Player</h1><p className="lead">ನಿಮ್ಮ 3D ಅಥವಾ ಯಾವುದೇ video ಹಾಕಿ ನೋಡಿ, ಕನ್ನಡ ಮಾತು ಸೇರಿಸಿ. Video ಎಲ್ಲಿಗೂ ಹೋಗುವುದಿಲ್ಲ.</p>
      <div className="row" style={{ margin: '16px 0' }}><label className="file">Video <input id="pl-file" type="file" disabled={lock} accept="video/*,.mkv,.mov" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }} /></label>{engine?.video && <button type="button" onClick={() => take(new File([engine.video!.blob], engine.video!.name, { type: 'video/mp4' }))}>ಈಗ ತಯಾರಿಸಿದ video</button>}{src && <label className="file">Subtitle (SRT, VTT) <input id="pl-sub" type="file" accept=".srt,.vtt" onChange={(e) => { subs(e.target.files?.[0]); e.target.value = ''; }} /></label>}{src && <><button type="button" data-edit="1" onClick={() => toEditor(src.file, src.file.name)}>Editor ನಲ್ಲಿ ತೆರೆಯಿರಿ</button><button type="button" data-poster="1" onClick={() => toPoster(src.file, src.file.name)}>Poster ಮಾಡಿ</button></>}</div>
      {src && <><div className="pl" ref={box}>
        <video ref={v} src={src.url} playsInline onClick={play} onPlay={() => setOn(true)} onPause={() => setOn(false)} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onLoadedMetadata={(e) => { setD(e.currentTarget.duration); e.currentTarget.playbackRate = rate; e.currentTarget.volume = vol; }} onDurationChange={(e) => setD(e.currentTarget.duration)} onError={() => setErr('ಈ browser ಈ video ಯನ್ನು ತೆರೆಯಲಾರದು. MP4 ಗೆ ಪರಿವರ್ತಿಸಿ ನೋಡಿ.')}>{sub && <track key={sub.url} kind="subtitles" src={sub.url} label={sub.name} default />}</video>
        <div className="bar"><button type="button" id="pl-play" onClick={play}>{on ? 'ನಿಲ್ಲಿಸಿ' : 'ನೋಡಿ'}</button><input type="range" id="pl-seek" aria-label="ಸಮಯ" min={0} max={Number.isFinite(d) ? d : 0} step={0.05} value={t} onChange={(e) => { v.current!.currentTime = +e.target.value; setT(+e.target.value); }} /><span id="pl-time">{clock(t)} / {clock(d)}</span>
          <label className="row">ಧ್ವನಿ<input className="vol" type="range" id="pl-vol" min={0} max={1} step={0.05} value={vol} onChange={(e) => { setVol(+e.target.value); v.current!.volume = +e.target.value; }} /></label>
          <select id="pl-rate" aria-label="ವೇಗ" value={rate} onChange={(e) => { setRate(+e.target.value); v.current!.playbackRate = +e.target.value; }}>{[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((r) => <option key={r} value={r}>{r}x</option>)}</select><button type="button" id="pl-full" onClick={full}>Fullscreen</button></div></div>
        <p className="dim" style={{ marginTop: 10, overflowWrap: 'anywhere' }}>{src.file.name}{sub ? `, subtitle: ${sub.name}` : ''}</p><Suspense fallback={<p>ತೆರೆಯುತ್ತಿದೆ…</p>}><Dub tools={engine?.tools || null} file={src.file} video={v} secs={d} done={take} lock={setLock} /></Suspense></>}
      <p role="status" id="pl-msg" className="err">{err}</p>{err && src && <button type="button" onClick={() => send('convert', src.file, src.file.name)}>Converter ನಲ್ಲಿ ತೆರೆಯಿರಿ</button>}
    </div>
  );
}
