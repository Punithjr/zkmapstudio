# ZKMAP Studio

ಕನ್ನಡ ಅಥವಾ English ಕಥೆ ಬರೆದರೆ cartoon video ಮಾಡುವ website. ಪಾತ್ರ, ಹಿನ್ನೆಲೆ, ಧ್ವನಿ, ಸಂಗೀತ, effects, subtitle ಎಲ್ಲವೂ browser ಒಳಗೇ ತಯಾರಾಗುತ್ತವೆ. Server, API key ಅಥವಾ ಪಾವತಿ ಬೇಕಿಲ್ಲ.

## ನಡೆಸುವುದು
`python3 -m http.server 8000` ನಡೆಸಿ, Chrome ಅಥವಾ Edge ನಲ್ಲಿ `http://localhost:8000` ತೆರೆಯಿರಿ.

## Render ನಲ್ಲಿ ಹಾಕುವುದು
New → Static Site → ಈ repo ಆಯ್ಕೆಮಾಡಿ. Build Command ಖಾಲಿ ಬಿಡಿ, Publish Directory: `.`

## Files
- `js/story.js`: ಕಥೆಯನ್ನು ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ. ಹೊಸ ಪದಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ.
- `js/english.js`: English ಕಥೆಗಳು, ಮತ್ತು ಹಳೆಯ Film Studio project ಗಳನ್ನು ತೆರೆಯುವುದು
- `js/draw.js`: ಪಾತ್ರ, ಹಿನ್ನೆಲೆ, effects ಚಿತ್ರಗಳು
- `js/audio.js`: ಧ್ವನಿ, ಸಂಗೀತ, ಶಬ್ದಗಳು
- `js/export.js`: MP4
- `js/app.js`: ಪುಟದ ನಿಯಂತ್ರಣ

## Licences
- `lib/espeak-ng.js`, `lib/voice-data.js`: eSpeak NG, GPL-3.0 (`lib/espeak-ng-COPYING.txt`). Source: https://github.com/espeak-ng/espeak-ng, build: npm `@echogarden/espeak-ng-emscripten` 0.3.5, ಕನ್ನಡ ಮತ್ತು English data ಮಾತ್ರ ಉಳಿಸಲಾಗಿದೆ.
- `lib/mp4-muxer.js`: MIT (`lib/mp4-muxer-LICENSE.txt`)

## VR Studio (`js/vr.js`)
ಕಥೆ ಅಥವಾ upload ಮಾಡಿದ video ವನ್ನು VR 180° (ಎಡ/ಬಲ) ಅಥವಾ 360° ಗೆ ಪರಿವರ್ತಿಸುತ್ತದೆ, Spherical Video V2 ಗುರುತು ಸೇರಿಸುತ್ತದೆ. Headset ಗೆ WebXR (https ಬೇಕು).

## 3D / realistic look (`js/look.js`)
ಪ್ರತಿ ಪಾತ್ರ ಮತ್ತು ಸಾಲಿಗೆ AI ಚಿತ್ರದ prompt ಬರೆಯುತ್ತದೆ. ಹಾಕಿದ ಚಿತ್ರಗಳು camera ಚಲನೆಯೊಂದಿಗೆ video ಆಗುತ್ತವೆ. ಚಿತ್ರಗಳು browser ನ IndexedDB ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.

AI video ಮಾಡಲು (GPU ಬೇಕು: Colab, Kaggle ಅಥವಾ ಸ್ವಂತ PC) ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೆ ಒಂದು video prompt ಮತ್ತು `prompt-pack.json` ಸಿಗುತ್ತದೆ.

## Film Studio
ಮೊದಲು `film-studio/` ನಲ್ಲಿ ಬೇರೆ page ಆಗಿತ್ತು. ಈಗ ಈ studio ಜೊತೆ ಸೇರಿದೆ. ಹಳೆಯ link ಇಲ್ಲಿಗೆ ಬರುತ್ತದೆ, ಹಳೆಯ ಕಥೆ Projects ನಲ್ಲಿ ಸಿಗುತ್ತದೆ.

## ಚಿತ್ರದ ಬಾಯಿ ಚಲನೆ (`js/face.js`)
ಮುಖ ಗುರುತಿಸಲು `lib/face-api.js` ಮತ್ತು `lib/face-data.js` (@vladmandic/face-api 1.7.15, MIT, `lib/face-api-LICENSE.txt`). ಚಿತ್ರ ಯಾವ server ಗೂ ಹೋಗುವುದಿಲ್ಲ. ತುಟಿ, ಹಲ್ಲು, ನಾಲಿಗೆಯ ವಿಧಾನ Film-and-video-studio- ದ `mouth.mjs` ನಿಂದ.

## ನೈಜ ರೂಪ
"ನೈಜ ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ" ಒತ್ತಿದರೆ ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯಗಳ prompt ಒಂದೊಂದಾಗಿ ಸಿಗುತ್ತದೆ. ಉಚಿತ AI app ನಲ್ಲಿ ಚಿತ್ರ ಮಾಡಿ paste ಮಾಡಿ. Studio ತಾನಾಗಿ ಯಾವ ಸೇವೆಗೂ ಏನನ್ನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.

## ಸಹಜ ಧ್ವನಿ (`js/voice.js`)
ElevenLabs v3, ಬಳಸುವವರ ಸ್ವಂತ API key ಜೊತೆ. Key `localStorage` ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ, project ಅಥವಾ backup ನಲ್ಲಿ ಸೇರುವುದಿಲ್ಲ. ತಯಾರಾದ ಧ್ವನಿ IndexedDB ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದೇ ಸಾಲಿಗೆ ಮತ್ತೆ credit ಬೇಡ. Key ಇಲ್ಲದಿದ್ದರೆ ಮೊದಲಿನಂತೆ eSpeak ಧ್ವನಿ.
