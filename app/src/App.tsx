import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { host, PAGES, showPart, startEngine, type Engine } from './studio';
import { Icon } from './icons';
import Dashboard from './pages/Dashboard';
import StoryAI from './pages/StoryAI';
import Converter from './pages/Converter';
import Player from './pages/Player';
import Settings from './pages/Settings';
const People3D = lazy(() => import('./pages/People3D')), Film3D = lazy(() => import('./pages/Film3D')), Motion3D = lazy(() => import('./pages/Motion3D')); // three.js only when it is needed

export const NAV = [
  ['home', 'Dashboard'], ['story', 'AI Story Studio'], ['characters', 'Character Studio'], ['film3d', '3D Film Studio'], ['animation', 'Animation Studio'], ['generate', 'Video Generator'],
  ['convert', 'Video Converter'], ['player', 'Video Player'], ['export', 'Render & Export'], ['projects', 'My Projects'], ['settings', 'Settings']
] as const;
const read = () => { const h = location.hash.slice(1); return NAV.some(([k]) => k === h) ? h : 'home'; };

export default function App() {
  const [page, setPage] = useState(read), [engine, setEngine] = useState<Engine | null>(null), [failed, setFailed] = useState(false), [open, setOpen] = useState(false), [seen, setSeen] = useState(false), [seenF, setSeenF] = useState(false), [seenM, setSeenM] = useState(false), [flat, setFlat] = useState(() => localStorage.getItem('zkmap-anim') === '2d'), solid = page === 'animation' && !flat;
  useEffect(() => { if (page === 'characters') setSeen(true); if (page === 'film3d') setSeenF(true); if (solid) setSeenM(true); }, [page, solid]);
  const slot = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { slot.current!.append(host); startEngine().then(setEngine, () => setFailed(true)); }, []);
  useEffect(() => { const f = () => { setPage(read()); setOpen(false); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useLayoutEffect(() => { showPart(page); document.title = page === 'home' ? 'ZKMAP Studio' : `${NAV.find(([k]) => k === page)![1]} · ZKMAP Studio`; }, [page, engine]);
  return (
    <div className="shell">
      <header className="side">
        <div><a className="logo" href="#home"><Icon n="generate" size={28} /><span><b>ZKMAP</b> Studio</span></a><button type="button" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button></div>
        <nav aria-label="ಮುಖ್ಯ ಮೆನು" className={open ? 'open' : ''}>{NAV.map(([k, t]) => <a key={k} href={`#${k}`} aria-current={page === k ? 'page' : undefined} onClick={() => setOpen(false)}><Icon n={k} />{t}</a>)}</nav>
      </header>
      <main>
        {failed && <p className="page err" role="alert">Studio engine ತೆರೆಯಲಿಲ್ಲ. Internet ನೋಡಿ, ಪುಟವನ್ನು refresh ಮಾಡಿ.</p>}
        {page === 'home' && <Dashboard engine={engine} />}
        {page === 'story' && <StoryAI engine={engine} />}
        {/* these two stay alive, so a running conversion or an open video is not lost */}
        <div hidden={page !== 'convert'}><Converter engine={engine} /></div>
        <div hidden={page !== 'player'}><Player engine={engine} active={page === 'player'} /></div>
        {page === 'settings' && <Settings />}
        {seen && <div hidden={page !== 'characters'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><People3D /></Suspense></div>}
        {seenF && <div hidden={page !== 'film3d'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Film3D engine={engine} active={page === 'film3d'} /></Suspense></div>}
        {page === 'animation' && <div className="page" style={{ paddingBottom: 0 }}><h1>Animation Studio</h1><p className="lead">{flat ? TEXT.animation[1] : '3D ಪಾತ್ರ ಮತ್ತು ಪ್ರಾಣಿಗಳ ಚಲನೆ, ಭಂಗಿ, ಮುಖಭಾವ, ಮಾತು. ನಿಮ್ಮದೇ ವಿಡಿಯೋದಿಂದಲೂ ಚಲನೆ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.'}</p><div className="row m3-pick" role="group" aria-label="ಯಾವ animation" style={{ marginTop: 12 }}>{([[false, '3D animation'], [true, '2D animation']] as const).map(([k, n]) => <button type="button" key={n} id={k ? 'anim-2d' : 'anim-3d'} aria-pressed={flat === k} onClick={() => { setFlat(k); try { localStorage.setItem('zkmap-anim', k ? '2d' : '3d'); } catch { /* only a wish */ } }}>{n}</button>)}</div></div>}
        {seenM && <div hidden={!solid}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Motion3D engine={engine} active={solid} /></Suspense></div>}
        {(page === 'characters' || page === 'generate' || page === 'export') && <Intro page={page} />}
        <div ref={slot} hidden={(!PAGES.includes(page) && page !== 'projects') || solid} />
      </main>
    </div>
  );
}
const TEXT: Record<string, [string, string]> = {
  characters: ['2D ಕಥೆಯ ಪಾತ್ರಗಳು', 'ಈಗ ತೆರೆದಿರುವ ಕಥೆಯ cartoon ಪಾತ್ರಗಳು. ಮೇಲಿನ 3D ಪಾತ್ರಗಳು 3D Film Studio ದಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತವೆ.'],
  animation: ['Animation Studio', '2D animation. ಪ್ರತಿ ಸಾಲಿಗೆ ಭಾವನೆ, ಚಲನೆ, ಸ್ಥಳ ಮತ್ತು effect ಆಯ್ಕೆಮಾಡಿ. ಮಾತಿಗೆ ತಕ್ಕಂತೆ ಬಾಯಿ ತಾನಾಗಿ ಚಲಿಸುತ್ತದೆ.'],
  generate: ['Video Generator', 'ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೆ ನೈಜ ಚಿತ್ರ ಮತ್ತು ಸಹಜ ಧ್ವನಿ ಸೇರಿಸಿ. ಚಿತ್ರಗಳನ್ನು ಉಚಿತ AI app ನಲ್ಲಿ ಮಾಡಿ ಇಲ್ಲಿ ಹಾಕಬೇಕು.'],
  export: ['Render & Export', '720p, 1080p ಅಥವಾ 4K ಆಯ್ಕೆಮಾಡಿ MP4 ತಯಾರಿಸಿ. ಮುಗಿದ ಮೇಲೆ ಮಾತ್ರ download ಬರುತ್ತದೆ.']
};
const Intro = ({ page }: { page: string }) => <div className="page" style={{ paddingBottom: 0 }}>{page === 'characters' ? <h2>{TEXT[page][0]}</h2> : <h1>{TEXT[page][0]}</h1>}<p className="lead">{TEXT[page][1]}</p></div>;
