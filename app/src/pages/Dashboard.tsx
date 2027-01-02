import { useMemo, type CSSProperties } from 'react';
import type { Engine } from '../studio';
import { Icon } from '../icons';

const TILES: [string, string, string, string][] = [
  ['agent', 'ಸಿನಿಮಾ Agent', 'ಹೇಳಿ, ಸಿನಿಮಾ ಆಗುತ್ತದೆ', '#a21caf'], ['long', '10 ನಿಮಿಷ ವಿಡಿಯೋ', 'AI ಚಿತ್ರ, ಧ್ವನಿ, ಸಂಗೀತ', '#4d7c0f'], ['cinema', '20 ಪಾತ್ರ ಸಿನಿಮಾ', 'ಪೂರ್ಣ 3D ಸಿನಿಮಾ', '#b91c1c'], ['film3d', '3D Film Studio', '3D ದೃಶ್ಯ, camera', '#1d4ed8'], ['cartoon', 'AI Cartoon', 'ಮುದ್ದು cartoon reel', '#be185d'], ['story', 'AI Story Studio', 'ಕಥೆ ರಚನೆ', '#c2410c'], ['characters', 'Character Studio', '3D ಪಾತ್ರಗಳು', '#9333ea'], ['animation', 'Animation Studio', '3D ಮತ್ತು 2D ಚಲನೆ', '#15803d'], ['images', 'AI Image Studio', 'ಪದಗಳಿಂದ ಚಿತ್ರ', '#0f766e'], ['audio', 'Audio Studio', 'ಧ್ವನಿ, ಸಂಗೀತ, ಶಬ್ದ', '#a16207'], ['generate', 'Video Generator', 'ಕಥೆಯಿಂದ 3D ವಿಡಿಯೋ', '#0369a1'],
  ['picvid', 'ಚಿತ್ರದಿಂದ ವಿಡಿಯೋ', 'Prompt, ಚಲನೆ, MP4', '#155e75'], ['editor', 'Video Editor', 'ಕತ್ತರಿಸಿ, ಜೋಡಿಸಿ', '#9f1239'], ['poster', 'Poster, Thumbnail', 'ಸಿನಿಮಾದ ಮುಖಚಿತ್ರ', '#92400e'], ['convert', 'Video Converter', 'ವಿಡಿಯೋ ಪರಿವರ್ತನೆ', '#7e22ce'], ['player', 'Video Player', 'ವಿಡಿಯೋ ವೀಕ್ಷಣೆ', '#047857'], ['export', 'Render & Export', 'MP4 ತಯಾರಿ', '#4338ca'], ['projects', 'My Projects', 'ಉಳಿಸಿದ ಕಥೆಗಳು', '#475569'], ['engines', 'AI Engines', 'ಎಲ್ಲಾ engine ಗಳು, ಪರೀಕ್ಷೆ', '#b45309'], ['mobile', 'Mobile App', 'Phone ನಲ್ಲಿ install', '#0e7490'], ['settings', 'Settings', 'ಆಯ್ಕೆಗಳು', '#475569']
];
const Dusk = () => (
  <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14204d" /><stop offset=".55" stopColor="#a84a3c" /><stop offset=".8" stopColor="#ffb648" /></linearGradient></defs>
    <rect width="1200" height="300" fill="url(#sky)" /><circle cx="330" cy="205" r="46" fill="#ffe9a8" />
    <path d="M0 215 120 160l90 40 130-70 140 85 160-55 170 60 190-75 200 70v90H0z" fill="#6a2f45" />
    <g fill="#2d1430"><path d="M170 250V178h12l6-26h10l5-26h9l5-24h8l4-18 4 18h8l5 24h9l5 26h10l6 26h12v72z" /><path d="M0 240q150-22 330 4t420-6 450 8v54H0z" /></g>
    <g stroke="#1a0c22" strokeWidth="5" fill="none"><path d="M60 262Q66 200 58 160M430 262q-8-56 6-98" /><path strokeWidth="7" strokeLinecap="round" d="M58 160q-26-14-42 8M58 160q22-18 42 4M58 160q-8-24-30-24M58 160q10-24 32-20M436 164q-26-14-42 8M436 164q22-18 42 4M436 164q-8-24-30-24M436 164q10-24 32-20" /></g>
    <path d="M0 262q300-20 600 2t600-2v38H0z" fill="#1a0c22" />
  </svg>
);
export default function Dashboard({ engine }: { engine: Engine | null }) {
  const recent = useMemo(() => (engine ? engine.list().map((x, i) => ({ x, i })).slice(0, 4) : []), [engine]);
  return (
    <div className="page">
      <section className="hero"><Dusk /><div><h1>Create Your <span>Dream Movie</span></h1><p>ಕಥೆಯಿಂದ ಸಿನಿಮಾವರೆಗೆ, ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ</p><button type="button" id="new-project" disabled={!engine} onClick={() => { if (engine!.busy) return; location.hash = 'story'; setTimeout(() => engine!.blank(), 60); }}>New Project</button></div></section>
      <ul className="tiles">{TILES.map(([k, t, d, c]) => <li key={k}><a href={`#${k}`} style={{ '--c': c, height: '100%' } as CSSProperties}><Icon n={k} size={30} />{t}<small>{d}</small></a></li>)}</ul>
      <div className="row end"><h2>Recent Projects</h2><a className="btn" href="#projects">My Projects</a></div>
      {recent.length ? <div className="cards">{recent.map(({ x, i }) => <button type="button" key={x.P.key || x.P.title} onClick={() => engine!.open(i)}>{x.pic?.startsWith('data:image/jpeg') ? <img src={x.pic} alt="" /> : <i className="noimg" />}<span><b>{x.P.title}</b><span className="dim" style={{ padding: 0 }}>{x.day}, {x.P.scenes.length} ದೃಶ್ಯ</span></span></button>)}</div>
        : <p className="dim" style={{ marginTop: 12 }}>{engine ? 'ಇನ್ನೂ project ಉಳಿಸಿಲ್ಲ. New Project ಒತ್ತಿ ಕಥೆ ಬರೆಯಿರಿ, ನಂತರ My Projects ನಲ್ಲಿ ಉಳಿಸಿ.' : 'ತೆರೆಯುತ್ತಿದೆ…'}</p>}
    </div>
  );
}
