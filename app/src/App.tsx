import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { host, PAGES, showPart, startEngine, type Engine } from './studio';
import { Icon } from './icons';
import * as Phone from './phone';
import Dashboard from './pages/Dashboard';
import StoryAI from './pages/StoryAI';
import Converter from './pages/Converter';
import Player from './pages/Player';
import Settings from './pages/Settings';
const Agent = lazy(() => import('./pages/Agent')), Cinema = lazy(() => import('./pages/Cinema')), People3D = lazy(() => import('./pages/People3D')), Film3D = lazy(() => import('./pages/Film3D')), Motion3D = lazy(() => import('./pages/Motion3D')), Generate3D = lazy(() => import('./pages/Generate3D')), Export3D = lazy(() => import('./pages/Export3D')), Cartoon = lazy(() => import('./pages/Cartoon')), Anima = lazy(() => import('./pages/Anima')), Audio = lazy(() => import('./pages/Audio')), Images = lazy(() => import('./pages/Images')), Engines = lazy(() => import('./pages/Engines')), Mobile = lazy(() => import('./pages/Mobile')), Long = lazy(() => import('./pages/Long')), Editor = lazy(() => import('./pages/Editor')), Posters = lazy(() => import('./pages/Posters')), PicVid = lazy(() => import('./pages/PicVid')); // three.js only when it is needed

export const NAV = [
  ['home', 'Dashboard'], ['agent', 'ಸಿನಿಮಾ Agent'], ['story', 'AI Story Studio'], ['characters', 'Character Studio'], ['long', '10 ನಿಮಿಷ ವಿಡಿಯೋ'], ['cinema', '20 ಪಾತ್ರ ಸಿನಿಮಾ'], ['film3d', '3D Film Studio'], ['cartoon', 'AI Cartoon'], ['animation', 'Animation Studio'], ['images', 'AI Image Studio'], ['audio', 'Audio Studio'], ['generate', 'Video Generator'],
  ['picvid', 'ಚಿತ್ರದಿಂದ ವಿಡಿಯೋ'], ['editor', 'Video Editor'], ['poster', 'Poster, Thumbnail'], ['convert', 'Video Converter'], ['player', 'Video Player'], ['export', 'Render & Export'], ['projects', 'My Projects'], ['engines', 'AI Engines'], ['mobile', 'Mobile App'], ['settings', 'Settings']
] as const;
const read = () => { const h = location.hash.slice(1); return NAV.some(([k]) => k === h) ? h : 'home'; };

export default function App() {
  const [page, setPage] = useState(read), [engine, setEngine] = useState<Engine | null>(null), [failed, setFailed] = useState(false), [open, setOpen] = useState(false), [seen, setSeen] = useState(false), [seenF, setSeenF] = useState(false), [seenM, setSeenM] = useState(false), [seenG, setSeenG] = useState(false), [seenE, setSeenE] = useState(false), [seenC, setSeenC] = useState(false), [flat, setFlat] = useState(() => localStorage.getItem('zkmap-anim') === '2d'), [pet, setPet] = useState(() => localStorage.getItem('zkmap-anim-pet') === '1'), [seenA, setSeenA] = useState(false), [seenS, setSeenS] = useState(false), [seenL, setSeenL] = useState(false), [seenI, setSeenI] = useState(false), [seenN, setSeenN] = useState(false), [seenR, setSeenR] = useState(false), [seenV, setSeenV] = useState(false), [seenD, setSeenD] = useState(false), [seenP, setSeenP] = useState(false), [seenW, setSeenW] = useState(false), anima = page === 'animation' && pet, solid = BOTH.includes(page) && !flat && !anima;
  useEffect(() => { if (page === 'characters') setSeen(true); if (page === 'film3d') setSeenF(true); if (page === 'cartoon') setSeenC(true); if (page === 'cinema') setSeenV(true); if (page === 'editor') setSeenD(true); if (page === 'poster') setSeenP(true); if (page === 'picvid') setSeenW(true); if (page === 'audio') setSeenS(true); if (page === 'long') setSeenL(true); if (page === 'images') setSeenI(true); if (page === 'engines') setSeenN(true); if (page === 'agent') setSeenR(true); if (anima) setSeenA(true); if (solid) ({ animation: setSeenM, generate: setSeenG, export: setSeenE })[page]!(true); }, [page, solid, anima]);
  const alive = (k: boolean) => { setPet(k); try { localStorage.setItem('zkmap-anim-pet', k ? '1' : ''); } catch { /* only a wish */ } };
  const which = (k: boolean) => { alive(false); setFlat(k); try { localStorage.setItem('zkmap-anim', k ? '2d' : '3d'); } catch { /* only a wish */ } };
  useEffect(() => { const f = () => { setPet(false); setFlat(true); }, g = () => { setPet(false); setFlat(false); }; /* the steps of the 2D story lead to its 2D pages */ addEventListener('zkmap-2d', f); addEventListener('zkmap-3d', g); return () => { removeEventListener('zkmap-2d', f); removeEventListener('zkmap-3d', g); }; }, []);
  const [fresh, setFresh] = useState(Phone.newer); useEffect(() => { const f = () => setFresh(true); addEventListener('zkmap-new', f); return () => removeEventListener('zkmap-new', f); }, []);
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
        {fresh && <div className="newer" role="status"><span>Studio ದ ಹೊಸ version ಬಂದಿದೆ.</span><button type="button" className="main" id="newer" onClick={Phone.renew}>ಈಗ ತೆರೆಯಿರಿ</button></div>}
        {failed && <p className="page err" role="alert">Studio engine ತೆರೆಯಲಿಲ್ಲ. Internet ನೋಡಿ, ಪುಟವನ್ನು refresh ಮಾಡಿ.</p>}
        {page === 'home' && <Dashboard engine={engine} />}
        {page === 'story' && <StoryAI engine={engine} />}
        {/* these two stay alive, so a running conversion or an open video is not lost */}
        <div hidden={page !== 'convert'}><Converter engine={engine} /></div>
        <div hidden={page !== 'player'}><Player engine={engine} active={page === 'player'} /></div>
        {page === 'settings' && <Settings />}
        {page === 'mobile' && <Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Mobile /></Suspense>}
        {seen && <div hidden={page !== 'characters'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><People3D /></Suspense></div>}
        {seenF && <div hidden={page !== 'film3d'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Film3D engine={engine} active={page === 'film3d'} /></Suspense></div>}
        {seenV && <div hidden={page !== 'cinema'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Cinema engine={engine} active={page === 'cinema'} /></Suspense></div>}
        {seenC && <div hidden={page !== 'cartoon'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Cartoon engine={engine} active={page === 'cartoon'} /></Suspense></div>}
        {BOTH.includes(page) && <div className="page" style={{ paddingBottom: 0 }}><h1>{TEXT[page][0]}</h1><p className="lead">{anima ? 'ತಾವಾಗಿ ನಡೆದು, ಅಲೆದು, ಆಡುವ ಪಾತ್ರಗಳು. ಮುಟ್ಟಿದರೆ ಮಾತನಾಡುತ್ತವೆ, ಎಳೆದು ಎಸೆಯಬಹುದು. ಆಡಿದ್ದನ್ನು record ಮಾಡಿ MP4 ಮಾಡಿ.' : TEXT[page][flat ? 1 : 2]}</p><div className="row m3-pick" role="group" aria-label="3D ಅಥವಾ 2D" style={{ marginTop: 12 }}><button type="button" id="anim-3d" aria-pressed={!flat && !anima} onClick={() => which(false)}>3D</button><button type="button" id="anim-2d" aria-pressed={flat && !anima} onClick={() => which(true)}>2D</button>{page === 'animation' && <button type="button" id="anim-pet" aria-pressed={anima} onClick={() => alive(true)}>Anima</button>}</div></div>}
        {seenM && <div hidden={!solid || page !== 'animation'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Motion3D engine={engine} active={solid && page === 'animation'} /></Suspense></div>}
        {seenI && <div hidden={page !== 'images'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Images engine={engine} active={page === 'images'} /></Suspense></div>}
        {seenR && <div hidden={page !== 'agent'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Agent engine={engine} active={page === 'agent'} /></Suspense></div>}
        {seenL && <div hidden={page !== 'long'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Long engine={engine} active={page === 'long'} /></Suspense></div>}
        {seenD && <div hidden={page !== 'editor'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Editor engine={engine} active={page === 'editor'} /></Suspense></div>}
        {seenW && <div hidden={page !== 'picvid'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><PicVid engine={engine} active={page === 'picvid'} /></Suspense></div>}
        {seenP && <div hidden={page !== 'poster'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Posters engine={engine} active={page === 'poster'} /></Suspense></div>}
        {seenN && <div hidden={page !== 'engines'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Engines engine={engine} active={page === 'engines'} /></Suspense></div>}
        {seenS && <div hidden={page !== 'audio'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Audio engine={engine} active={page === 'audio'} /></Suspense></div>}
        {seenA && <div hidden={!anima}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Anima engine={engine} active={anima} /></Suspense></div>}
        {seenG && <div hidden={!solid || page !== 'generate'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Generate3D engine={engine} active={solid && page === 'generate'} /></Suspense></div>}
        {seenE && <div hidden={!solid || page !== 'export'}><Suspense fallback={<p className="page">ತೆರೆಯುತ್ತಿದೆ…</p>}><Export3D engine={engine} active={solid && page === 'export'} /></Suspense></div>}
        {page === 'characters' && <div className="page" style={{ paddingBottom: 0 }}><h2>{TEXT.characters[0]}</h2><p className="lead">{TEXT.characters[1]}</p></div>}
        <div ref={slot} hidden={(!PAGES.includes(page) && page !== 'projects') || solid || anima} />
      </main>
      <nav className="tabs" aria-label="ಮುಖ್ಯ ಪುಟಗಳು">{TABS.map(([k, t]) => <a key={k} href={`#${k}`} aria-current={page === k ? 'page' : undefined}><Icon n={k} size={22} />{t}</a>)}</nav>
    </div>
  );
}
/** the bar at the bottom of a phone */
const TABS = [['home', 'Home'], ['story', 'ಕಥೆ'], ['film3d', '3D Film'], ['cartoon', 'Cartoon'], ['projects', 'Projects']];
const BOTH = ['animation', 'generate', 'export'];
/** title, about the 2D page, about the 3D page */
const TEXT: Record<string, [string, string, string]> = {
  characters: ['2D ಕಥೆಯ ಪಾತ್ರಗಳು', 'ಈಗ ತೆರೆದಿರುವ ಕಥೆಯ cartoon ಪಾತ್ರಗಳು. ಮೇಲಿನ 3D ಪಾತ್ರಗಳು 3D Film Studio ದಲ್ಲಿ ಬಳಕೆಯಾಗುತ್ತವೆ.', ''],
  animation: ['Animation Studio', '2D animation. ಪ್ರತಿ ಸಾಲಿಗೆ ಭಾವನೆ, ಚಲನೆ, ಸ್ಥಳ ಮತ್ತು effect ಆಯ್ಕೆಮಾಡಿ. ಮಾತಿಗೆ ತಕ್ಕಂತೆ ಬಾಯಿ ತಾನಾಗಿ ಚಲಿಸುತ್ತದೆ.', '3D ಪಾತ್ರ ಮತ್ತು ಪ್ರಾಣಿಗಳ ಚಲನೆ, ಭಂಗಿ, ಮುಖಭಾವ, ಮಾತು. ನಿಮ್ಮದೇ ವಿಡಿಯೋದಿಂದಲೂ ಚಲನೆ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.'],
  generate: ['Video Generator', '2D ಕಥೆಯ ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೆ ನೈಜ ಚಿತ್ರ ಮತ್ತು ಸಹಜ ಧ್ವನಿ ಸೇರಿಸಿ. ಚಿತ್ರಗಳನ್ನು ಉಚಿತ AI app ನಲ್ಲಿ ಮಾಡಿ ಇಲ್ಲಿ ಹಾಕಬೇಕು.', 'ಕಥೆ ಕೊಡಿ. 3D ಪಾತ್ರ, ಸ್ಥಳ, camera, ಧ್ವನಿ ಮತ್ತು ಸಂಗೀತ ತಾನಾಗಿ ಸೇರಿ ಪೂರ್ತಿ ವಿಡಿಯೋ ಆಗುತ್ತದೆ.'],
  export: ['Render & Export', '2D ಕಥೆಯನ್ನು 720p, 1080p ಅಥವಾ 4K MP4 ಮಾಡಿ. ಮುಗಿದ ಮೇಲೆ ಮಾತ್ರ download ಬರುತ್ತದೆ.', 'ಉಳಿಸಿದ 3D film ಮತ್ತು ಚಲನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಒಂದಾದ ಮೇಲೆ ಒಂದರಂತೆ MP4 ತಯಾರಾಗುತ್ತವೆ.']
};
