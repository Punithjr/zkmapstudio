const NEXT: [string, string][] = [
  ['ನೈಜ 3D ಪಾತ್ರಗಳು', 'ಉಚಿತ (CC0) ಮಾನವ model ಗಳನ್ನು Blender ನಲ್ಲಿ ತಯಾರಿಸಿ, ಮುಖ, ಕೂದಲು, ಬಣ್ಣ ಮತ್ತು ಉಡುಪು ಬದಲಿಸುವ ಸೌಲಭ್ಯ.'],
  ['3D ದೃಶ್ಯ', 'ಮನೆ, ಮರ, ಬೆಟ್ಟ, ಬೆಳಕು, ನೆರಳು ಮತ್ತು camera. Three.js ನಲ್ಲಿ ನೇರ ನೋಟ.'],
  ['3D animation', 'ನಡಿಗೆ, ಓಟ, ಮುಖದ ಭಾವನೆ, ಬಾಯಿ ಚಲನೆ ಮತ್ತು timeline.'],
  ['Blender render', 'ಉತ್ತಮ ಗುಣಮಟ್ಟಕ್ಕೆ ದೃಶ್ಯವನ್ನು Blender file ಆಗಿ ತೆಗೆದು ನಿಮ್ಮ computer ನಲ್ಲಿ render.']
];
export default function Film3D() {
  return <div className="page"><h1>3D Film Studio</h1><p className="lead">ಈ ಭಾಗ ಇನ್ನೂ ತಯಾರಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಯಾವ button ಇಲ್ಲ. ಇದು ಈ ಕ್ರಮದಲ್ಲಿ ಬರುತ್ತದೆ:</p>
    <ol className="stages">{NEXT.map(([t, d], i) => <li key={t}><i>{i + 1}</i><b>{t}</b><span className="dim">{d}</span></li>)}</ol>
    <p style={{ marginTop: 20 }}>ಈಗ ನೈಜ ರೂಪದ video ಬೇಕಿದ್ದರೆ <a href="#generate" style={{ color: 'inherit' }}>Video Generator</a> ನಲ್ಲಿ AI ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ.</p></div>;
}
