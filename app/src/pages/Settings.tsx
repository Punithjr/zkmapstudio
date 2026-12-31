import { useEffect, useState } from 'react';
import * as G from '../gemini';

export default function Settings() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark'), [use, setUse] = useState<{ used: number; all: number; safe: boolean } | null>(null), [msg, setMsg] = useState(''), [gem, setGem] = useState(!!G.key());
  const look = async () => { try { const e = await navigator.storage.estimate(); setUse({ used: e.usage || 0, all: e.quota || 0, safe: await navigator.storage.persisted() }); } catch { /* not offered here */ } };
  useEffect(() => { look(); }, []);
  const pick = (t: string) => { setTheme(t); document.documentElement.dataset.theme = t; try { localStorage.setItem('zkmap-theme', t); } catch { /* private mode */ } };
  return <div className="page" id="settings"><h1>Settings</h1>
    <div className="form" style={{ maxWidth: 640, marginTop: 20 }}>
      <label>ಬಣ್ಣ<select id="st-theme" value={theme} onChange={(e) => pick(e.target.value)}><option value="dark">Dark</option><option value="light">Light</option><option value="auto">Computer ನಂತೆ</option></select></label>
      <h3>Project ಉಳಿಯುವ ಜಾಗ</h3><p>Project, 3D film, ಚಿತ್ರ ಮತ್ತು ಧ್ವನಿ ಈ browser ನಲ್ಲಿ ಮಾತ್ರ ಇವೆ. Browser data ಅಳಿಸಿದರೆ ಅವೂ ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ <a href="#projects" style={{ color: 'inherit' }}>My Projects</a> ನಲ್ಲಿ ಆಗಾಗ backup ತೆಗೆಯಿರಿ.</p>
      {use && <><p id="st-use">{(use.used / 1e6).toFixed(1)} MB ಬಳಸಲಾಗಿದೆ. {use.safe ? 'ತಾನಾಗಿ ಅಳಿಸದಂತೆ browser ಒಪ್ಪಿದೆ.' : 'ಜಾಗ ಕಡಿಮೆಯಾದರೆ browser ತಾನಾಗಿ ಅಳಿಸಬಹುದು.'}</p>{!use.safe && <div><button type="button" onClick={async () => { setMsg(await navigator.storage.persist() ? 'ಸರಿ, browser ಇದನ್ನು ತಾನಾಗಿ ಅಳಿಸುವುದಿಲ್ಲ.' : 'Browser ಒಪ್ಪಲಿಲ್ಲ. Backup ತೆಗೆದುಕೊಳ್ಳಿ.'); look(); }}>ತಾನಾಗಿ ಅಳಿಸದಂತೆ ಕೇಳಿ</button></div>}</>}
      <h3>AI ಸೇವೆಗಳು</h3><p><a href="#engines" style={{ color: 'inherit' }}>AI Engines</a> ನಲ್ಲಿ ಎಲ್ಲಾ engine ಗಳ ಸ್ಥಿತಿ ನೋಡಿ, ಪರೀಕ್ಷಿಸಿ.</p><p>Gemini (ಕಥೆ): {gem ? 'key ಇದೆ' : 'key ಇಲ್ಲ'}. {gem ? <button type="button" onClick={() => { G.forget(); setGem(false); }}>Gemini key ಅಳಿಸಿ</button> : <a href="#story" style={{ color: 'inherit' }}>Story Studio ನಲ್ಲಿ ಜೋಡಿಸಿ</a>}</p><p>ElevenLabs (ಧ್ವನಿ): <a href="#generate" style={{ color: 'inherit' }}>Video Generator ನಲ್ಲಿ ಜೋಡಿಸಿ</a></p><p>ಚಿತ್ರ: ಈ ಸಾಧನದಲ್ಲೇ ಅಥವಾ AI Horde, ಎರಡೂ ಉಚಿತ. <a href="#images" style={{ color: 'inherit' }}>AI Image Studio ತೆರೆಯಿರಿ</a></p>
      <p role="status">{msg}</p>
      <h3>ಗೌಪ್ಯತೆ ಮತ್ತು ದೂರು</h3><p>ನಿಮ್ಮ ಮಾಹಿತಿ ಎಲ್ಲಿ ಉಳಿಯುತ್ತದೆ: <a id="st-privacy" href="privacy.html" style={{ color: 'inherit' }}>Privacy</a>. ತೊಂದರೆ ಅಥವಾ AI ಮಾಡಿದ ಕೆಟ್ಟ ಚಿತ್ರ, ಕಥೆ ಬಗ್ಗೆ <a href="https://github.com/Punithjr/zkmapstudio/issues" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>ತಿಳಿಸಿ</a>.</p>
      <h3>ಬಳಸಿದ software</h3><p className="dim">FFmpeg (GPL, <a href="https://github.com/ffmpegwasm/ffmpeg.wasm" style={{ color: 'inherit' }}>ffmpeg.wasm</a>), eSpeak NG (GPL-3.0), mp4-muxer, face-api, React, three.js (MIT), <a href="https://github.com/google-ai-edge/mediapipe" style={{ color: 'inherit' }}>MediaPipe</a> (Apache-2.0, ವಿಡಿಯೋದಿಂದ ಚಲನೆ). 3D ಮನುಷ್ಯರ ಆಕಾರ, ಚರ್ಮ, ಕೂದಲು: <a href="https://github.com/makehumancommunity" style={{ color: 'inherit' }}>MakeHuman</a> (CC0). 3D ಪ್ರಾಣಿ, ಸ್ಥಳ, ವಸ್ತುಗಳು ಈ studio ದಲ್ಲೇ ತಯಾರಾದವು.</p>
    </div></div>;
}
