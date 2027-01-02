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
- `lib/mediapipe/`: MediaPipe Tasks Vision, the pose landmarker model and the face landmarker model (`face.task`), Apache-2.0 (`lib/mediapipe/LICENSE.txt`, `NOTICE.txt`)

## 3D / realistic look (`js/look.js`)
ಪ್ರತಿ ಪಾತ್ರ ಮತ್ತು ಸಾಲಿಗೆ AI ಚಿತ್ರದ prompt ಬರೆಯುತ್ತದೆ. ಹಾಕಿದ ಚಿತ್ರಗಳು camera ಚಲನೆಯೊಂದಿಗೆ video ಆಗುತ್ತವೆ. ಚಿತ್ರಗಳು browser ನ IndexedDB ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.

AI video ಮಾಡಲು (GPU ಬೇಕು: Colab, Kaggle ಅಥವಾ ಸ್ವಂತ PC) ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೆ ಒಂದು video prompt ಮತ್ತು `prompt-pack.json` ಸಿಗುತ್ತದೆ.

## Film Studio
ಮೊದಲು `film-studio/` ನಲ್ಲಿ ಬೇರೆ page ಆಗಿತ್ತು. ಈಗ ಈ studio ಜೊತೆ ಸೇರಿದೆ. ಹಳೆಯ link ಇಲ್ಲಿಗೆ ಬರುತ್ತದೆ, ಹಳೆಯ ಕಥೆ Projects ನಲ್ಲಿ ಸಿಗುತ್ತದೆ.

## Super power ಮತ್ತು technology (`app/src/powers.ts`, `app/src/tech.ts`)

- **ಶಕ್ತಿಗಳು**: ಆಕಾಶದಲ್ಲಿ ಹಾರಾಟ, ಮಿಂಚಿನ ವೇಗದ ಓಟ, ಕೈಯಿಂದ ಬೆಂಕಿ ಮತ್ತು ಮಿಂಚು, ರಕ್ಷಾ ಕವಚ, ಶಕ್ತಿ ಪಡೆಯುವುದು, ಮನಸ್ಸಿನಿಂದ ಎತ್ತುವುದು, ಲೇಸರ್, ಹಾಲೊಗ್ರಾಮ್. ಮೂರೂ ರೂಪದ ಪಾತ್ರಗಳಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಶಬ್ದವೂ ಇದೆ.
- **ಕಥೆಯಿಂದ ತಾನಾಗಿ**: "ಆಕಾಶದಲ್ಲಿ ಹಾರಿದನು", "ಬೆಂಕಿ ಎಸೆದನು", "ಮಿಂಚು ಬಿಟ್ಟನು", "ರಕ್ಷಾ ಕವಚ", "ಲೇಸರ್", "ಮಿಂಚಿನ ವೇಗ" (ಪದಗಳು `told.ts` ನಲ್ಲಿ). ಸಾಲಿನಲ್ಲಿ ಹೆಸರಿರುವ ಇನ್ನೊಂದು ಪಾತ್ರದ ಮೇಲೆ ಗುರಿ ಇಡುತ್ತದೆ; ಕೈಯಿಂದಲೂ ಆರಿಸಬಹುದು.
- **ಸಿನಿಮಾ Agent**: ವಿಷಯ ಅಥವಾ ಕಥೆ ಕೊಟ್ಟರೆ ಕಥೆ, ಪಾತ್ರ, ದೃಶ್ಯ, ಧ್ವನಿ, ವಿಡಿಯೋ ಒಂದಾದ ಮೇಲೆ ಒಂದು ತಾನೇ ಮಾಡುತ್ತದೆ. ದೃಶ್ಯಗಳನ್ನು ಮತ್ತು ಕೊನೆಯ MP4 ಅನ್ನು ತೆರೆದು ಪರೀಕ್ಷಿಸುತ್ತದೆ. ವಿಷಯದಿಂದ ಹೊಸ ಕಥೆಗೆ ನಿಮ್ಮ ಉಚಿತ Gemini key ಬೇಕು; ಇಲ್ಲದಿದ್ದರೆ studio ದ ಕಥೆ ಬಳಸುತ್ತದೆ ಮತ್ತು ಹಾಗೆಂದು ಹೇಳುತ್ತದೆ.
- **ನಿಂತ ವಿಡಿಯೋ ಮುಂದುವರಿಯುತ್ತದೆ**: 3D ವಿಡಿಯೋ ತಯಾರಿ ಮಧ್ಯದಲ್ಲಿ ನಿಂತರೆ (ಪುಟ ಮುಚ್ಚಿದರೂ), film ಬದಲಿಸದೆ ಅದೇ ಗಾತ್ರದಲ್ಲಿ ಮತ್ತೆ ಒತ್ತಿದರೆ ನಿಂತಲ್ಲಿಂದ ಮುಂದುವರಿಯುತ್ತದೆ. ಮುಗಿದ ಭಾಗಗಳು browser ನಲ್ಲೇ ಇರುತ್ತವೆ, ವಿಡಿಯೋ ಮುಗಿದ ಮೇಲೆ ತಾವೇ ಅಳಿಯುತ್ತವೆ.
- **ಕಥೆಯಲ್ಲಿ ಹೇಳಿದ್ದು ಕಾಣುತ್ತದೆ**: "ಗಿಡ ನೆಟ್ಟರು" ಎಂದರೆ ಅಗೆಯುವ ಚಲನೆ ಮತ್ತು ಎಳೆಯ ಗಿಡ, "ದೊಡ್ಡ ಮಾವಿನ ಮರ" ಎಂದರೆ ಆ ಮರ. "ಮೊಮ್ಮಗಳು ಗೌರಿ", "ಹುಡುಗ ಕಿಟ್ಟು" ಒಬ್ಬರೇ ಪಾತ್ರ. ಎಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಮಾಡುವುದನ್ನು ಕ್ಯಾಮೆರಾ ಒಟ್ಟಿಗೆ ತೋರಿಸುತ್ತದೆ.
- **ಪಾತ್ರಗಳು**: ಸೂಪರ್ ಹೀರೋ (ಗಂಡು, ಹೆಣ್ಣು), ರೋಬೋಟ್, ವಿಜ್ಞಾನಿ. Character Studio ದಲ್ಲಿ cape ಮತ್ತು jet pack.
- **ಜಾಗ ಮತ್ತು ವಸ್ತು**: Technology ಲ್ಯಾಬ್, ರೋಬೋಟ್, ಡ್ರೋನ್, ಹಾಲೊಗ್ರಾಮ್ ಪರದೆ, ಸರ್ವರ್, ಲ್ಯಾಪ್‌ಟಾಪ್.

## ಪುರಾಣ (`app/src/gods.ts`, `myth.ts`, `emblem.ts`, `siddhi.ts`, `realms.ts`)

- **ದೇವರು ಮತ್ತು ಇತರರು** (43 ರೂಪ): ಗಣೇಶ, ಶಿವ, ವಿಷ್ಣು, ಬ್ರಹ್ಮ, ರಾಮ, ಸೀತೆ, ಕೃಷ್ಣ, ಹನುಮಂತ, ಸುಬ್ರಹ್ಮಣ್ಯ, ಲಕ್ಷ್ಮಿ, ಸರಸ್ವತಿ, ಪಾರ್ವತಿ, ದುರ್ಗೆ, ಕಾಳಿ, ನರಸಿಂಹ, ಅಯ್ಯಪ್ಪ, ಇಂದ್ರ, ಯಮ, ನಾರದ, ರಾವಣ, ಮಹಿಷಾಸುರ, ಅಪ್ಸರೆ, ಗಂಧರ್ವ, ಯಕ್ಷ. ಯಾರು ಏನು ಹಿಡಿದಿದ್ದಾರೆ ಎಂಬುದು `gods.ts` ನಲ್ಲಿ, ಆಕಾರ `myth.ts` ನಲ್ಲಿ.
- **ಸಿದ್ಧಿಗಳು**: ಅಣಿಮಾ, ಮಹಿಮಾ, ಗರಿಮಾ, ಲಘಿಮಾ, ಪ್ರಾಪ್ತಿ, ಪ್ರಾಕಾಮ್ಯ, ಈಶಿತ್ವ, ವಶಿತ್ವ. ಜೊತೆಗೆ ಮಂತ್ರ ಜಪ (ಕಥೆಯ ದೇವರಿಗೆ ತಕ್ಕ ಮಂತ್ರ ಸುತ್ತ ತಿರುಗುತ್ತದೆ), ತಪಸ್ಸು, ಆಶೀರ್ವಾದ, ಕೊಳಲು, ತಾಂಡವ, ಸುದರ್ಶನ ಚಕ್ರ, ತ್ರಿಶೂಲ, ಮೂರನೇ ಕಣ್ಣು.
- **ಪ್ರಾಣಿಗಳು** (`beast.ts`): ಕುದುರೆ, ಜಿಂಕೆ, ಕೋಣ, ಹಂದಿ, ಹದ್ದು, ನವಿಲು, ಹಂಸ, ಹಾವು, ಮೊಸಳೆ. ವಿಚಿತ್ರ ಪ್ರಾಣಿಗಳು: ನಂದಿ, ಕಾಮಧೇನು, ಐರಾವತ, ಉಚ್ಚೈಃಶ್ರವಸ್, ಶರಭ, ಯಾಳಿ, ಗಂಡಭೇರುಂಡ, ಗರುಡ, ಆದಿಶೇಷ, ಮಕರ.
- **ಸ್ಥಳಗಳು**: ಕೈಲಾಸ, ಸ್ವರ್ಗ, ಪಾತಾಳ, ಋಷಿ ಆಶ್ರಮ. **ವಸ್ತುಗಳು**: ಶಿವಲಿಂಗ, ತ್ರಿಶೂಲ, ಯಜ್ಞಕುಂಡ, ಕಲ್ಪವೃಕ್ಷ, ರಥ, ಅಮೃತ ಕಲಶ, ಪುಷ್ಪಕ ವಿಮಾನ, ಗಂಟೆ, ತಾವರೆ ಪೀಠ.
- **ಹೆಸರು**: ಕಥೆ ಪುರಾಣದ್ದಾದಾಗ ಮಾತ್ರ ರಾಮ, ಲಕ್ಷ್ಮಿ, ಕೃಷ್ಣ ದೇವರ ರೂಪದಲ್ಲಿ ಬರುತ್ತಾರೆ. "ರಾಮ ಎಂಬ ರೈತ" ಸಾಮಾನ್ಯ ವ್ಯಕ್ತಿಯಾಗಿಯೇ ಇರುತ್ತಾನೆ.

## Animation engine ಮತ್ತು Anime film (`app/src/script.ts`, `flow.ts`, `animefx.ts`)
- **ಬರೆದರೆ ಚಲಿಸುತ್ತದೆ** (Animation Studio): "ಓಡಿ ಬಂದು ಎರಡು ಬಾರಿ ಜಿಗಿದು ಬಲಕ್ಕೆ ತಿರುಗಿ ಕೈ ಬೀಸಿದನು" ಎಂಬ ವಾಕ್ಯ timeline ಆಗುತ್ತದೆ. ಪದಗಳ ಪಟ್ಟಿ `script.ts` ನಲ್ಲಿದೆ; ಅರ್ಥವಾಗದ ಭಾಗವನ್ನು ಪುಟ ಹೇಳುತ್ತದೆ. Internet ಬೇಡ.
- **ನಡಿಗೆ, ಓಟ** (`human.ts` ನ `steps`): ನೆಲದ ಮೇಲಿರುವ ಪಾದ ಜಾರುವುದಿಲ್ಲ; ಹೆಜ್ಜೆಯ ಉದ್ದ ವೇಗದಿಂದ ಲೆಕ್ಕವಾಗುತ್ತದೆ.
- **ಸಹಜ ತೂಕ** (`motion.flow`): ವೇಗ ನಿಧಾನವಾಗಿ ಏರಿ ಇಳಿಯುತ್ತದೆ, ನಿಂತಾಗ ಎದೆ ಅಲುಗಾಡಿ ನಿಲ್ಲುತ್ತದೆ. ಹಿಂದೆ ಉಳಿಸಿದ ಚಲನೆಗಳಲ್ಲಿ ಇದು off ಇರುತ್ತದೆ.
- **Anime film** (`film.art = 'anime'`): ಚಿತ್ರಿಸಿದಂತಹ ಹಿನ್ನೆಲೆ, ಅಂಚಿನ ಗೆರೆ, ವೇಗದ ಗೆರೆ, ಹೊಡೆತದ ಎರಡು ಚಿತ್ರ (1.1 ಸೆಕೆಂಡಿಗೆ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚಿಲ್ಲ), ಪಾತ್ರಗಳು ಸೆಕೆಂಡಿಗೆ 12 ಚಿತ್ರ. ಕಡಿಮೆ ಚಲನೆ ಕೇಳಿದ ಸಾಧನದಲ್ಲಿ ಪುಟದಲ್ಲಿ ಹೊಡೆತದ ಚಿತ್ರ ಬರುವುದಿಲ್ಲ.

## Anima: ತಾವಾಗಿ ಆಡುವ ಪಾತ್ರಗಳು

Animation Studio → **Anima**. ಪಾತ್ರಗಳು ತಾವಾಗಿ ನಡೆಯುತ್ತವೆ, ಅಲೆಯುತ್ತವೆ, ಜಿಗಿಯುತ್ತವೆ, ಒಬ್ಬರನ್ನೊಬ್ಬರು ಹಿಂಬಾಲಿಸುತ್ತವೆ, ಮುಟ್ಟಾಟ ಆಡುತ್ತವೆ. ಮುಟ್ಟಿದರೆ ಮಾತನಾಡುತ್ತವೆ; ಎಳೆದು ಎಸೆಯಬಹುದು, ಮಲಗಿಸಬಹುದು.

- 10 ಸಿದ್ಧ ಪಾತ್ರ, ಅಥವಾ ನಿಮ್ಮ ಚಿತ್ರ, GIF, WebP, sprite sheet, ಚಿತ್ರಗಳ ಸಾಲು, ಚಿಕ್ಕ ವಿಡಿಯೋ, ಅಥವಾ studio ದ 3D ಪಾತ್ರ ಮತ್ತು ಪ್ರಾಣಿ.
- **Record** ಒತ್ತಿ ಆಡಿದ್ದು ಹಾಗೆಯೇ MP4 ಆಗುತ್ತದೆ (720p, 1080p, 4K), ಮಾತಿನ ಧ್ವನಿ ಮತ್ತು ಸಂಗೀತದ ಜೊತೆ.
- ಉಳಿಸಿದ ಆಟಗಳು backup ನಲ್ಲಿ ಸೇರುತ್ತವೆ.

ನಡವಳಿಕೆಯ ನಿಯಮಗಳು ಮತ್ತು 10 ಪಾತ್ರಗಳು [animaEngine](https://github.com/Alexandru2984/animaEngine) ಯಿಂದ ಬಂದವು (MIT, `lib/anima/LICENSE.txt`). ಅದು Rust desktop app; ಇಲ್ಲಿ browser ಗಾಗಿ TypeScript ನಲ್ಲಿ ಹೊಸದಾಗಿ ಬರೆಯಲಾಗಿದೆ (`app/src/anima.ts`).

## AI Image Studio (`app/src/imagine.ts`, `pages/Images.tsx`)

ಪದಗಳಿಂದ ನಿಜವಾದ AI ಚಿತ್ರ. ಕನ್ನಡ ವಾಕ್ಯದಿಂದ ಪಾತ್ರ, ಸ್ಥಳ, ಸಮಯ, ಕೆಲಸ ತಿಳಿದು English ಪದಗಳನ್ನು studio ತಾನೇ ಬರೆಯುತ್ತದೆ (`js/look.js` ನ `sceneWords`). ತೆರೆದ ಕಥೆಯ ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೂ ಚಿತ್ರ ಮಾಡಿ 2D ಕಥೆಗೆ ಸೇರಿಸಬಹುದು.

- **ಸಿದ್ಧ ಮಾದರಿಗಳು** (`IDEAS`): ಒಂದು ಆಯ್ಕೆಯಿಂದ prompt, ಶೈಲಿ, ಆಕಾರ ತುಂಬುತ್ತದೆ ("ಹಿಮದಲ್ಲಿ ಪ್ರೇಮಿಗಳು", "ಹಿಮಾಲಯದಲ್ಲಿ ಭಾರತೀಯ ಜೋಡಿ"). "3D cartoon, ಬಣ್ಣದ ಬೆಳಕು" ಶೈಲಿ: ಮುಖದ ಮೇಲೆ ಬೆಚ್ಚನೆಯ ಬೆಳಕು, ನೀಲಿ ಹಿನ್ನೆಲೆ.
- **ಈ computer ನಲ್ಲೇ** (`painter.ts`, `painter.worker.ts`, `clip.ts`): computer ನಲ್ಲಿ ಮೊದಲ ಆಯ್ಕೆ. [SD-Turbo](https://huggingface.co/gizza-ai/sd-turbo-web) model (1.7 GB) ಒಮ್ಮೆ ಇಳಿಸಿ browser ನಲ್ಲಿ ಉಳಿಸುತ್ತದೆ. ONNX Runtime Web (`lib/paint/`, MIT) ಅದನ್ನು GPU (WebGPU) ಅಥವಾ processor ನಲ್ಲಿ ಓಡಿಸುತ್ತದೆ. ಸೇವೆ, key, ಸರತಿ ಬೇಡ; ಪದಗಳು ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ. 512×512. Processor ನಲ್ಲಿ ವೇಗಕ್ಕೆ [TAESD](https://github.com/madebyollin/taesd) (MIT). ಚಿಕ್ಕ ಮುಖಗಳನ್ನು [YuNet](https://huggingface.co/opencv/face_detection_yunet) (MIT) ಹುಡುಕುತ್ತದೆ; ಪ್ರತಿ ಮುಖವನ್ನು ದೊಡ್ಡದು ಮಾಡಿ ಮತ್ತೆ ಬಿಡಿಸಿ ಅದೇ ಜಾಗಕ್ಕೆ ಸೇರಿಸುತ್ತದೆ. `lib/paint/room.html` ಮತ್ತು `sw.js` ಇಂದ processor ನ ಎಲ್ಲಾ core ಬಳಕೆ (Chrome, Edge); ಅವು ಉಳಿದ site ಅನ್ನು ಮುಟ್ಟುವುದಿಲ್ಲ. Phone ನಲ್ಲಿ ಆಗುವುದಿಲ್ಲ. Powered by Stability AI: ಪರವಾನಗಿ Stability AI Community License (ವರ್ಷಕ್ಕೆ $1M ಗಿಂತ ಕಡಿಮೆ ಆದಾಯ; ವಾಣಿಜ್ಯ ಬಳಕೆಗೆ ನೋಂದಣಿ ಬೇಕು)
- **ಸ್ಪಷ್ಟ ಮಾಡಿ** (`clear` in `painter.worker.ts`): ಯಾವುದೇ ಚಿತ್ರವನ್ನು 4 ಪಟ್ಟು (640 ಕ್ಕಿಂತ ದೊಡ್ಡದಾದರೆ 2 ಪಟ್ಟು) ದೊಡ್ಡದು, ಸ್ಪಷ್ಟ ಮಾಡುತ್ತದೆ. [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) ನ `realesr-general-x4v3` (BSD-3-Clause), `lib/paint/realesr-clear.onnx`, 4.9 MB. ತಪ್ಪಾಗಿ ಬಂದ ಕೈ, ತುಟಿಯ ಆಕಾರ ಇದರಿಂದ ಸರಿಯಾಗುವುದಿಲ್ಲ.
- **ಕಣ್ಣು, ಬಾಯಿ ಸರಿಪಡಿಸಿ** (`whole` in `painter.worker.ts`, `eyes.ts`): ಮೊದಲು ಎರಡು ಕಣ್ಣು ಹೊಂದಿಸಿ, ನಂತರ ಕಣ್ಣು, ಮೂಗು, ಬಾಯಿಯನ್ನು [RestoreFormer++](https://github.com/wzhouxiff/RestoreFormerPlusPlus) (Apache-2.0, `lib/paint/face/`, 74 MB, ಮೊದಲ ಬಳಕೆಯಲ್ಲಿ ಒಮ್ಮೆ ಇಳಿಯುತ್ತದೆ) ನಿಂದ ಹೊಸದಾಗಿ ಬಿಡಿಸುತ್ತದೆ. ತೆರೆದ ಕಣ್ಣು ತೀರಾ ಕೆಟ್ಟಿದ್ದರೆ ಮೊದಲು ಅಲ್ಲಿ ಸರಳ ಕಣ್ಣಿನ ರೇಖಾಚಿತ್ರ ಹಾಕುತ್ತದೆ (`sketch`), AI ಅದನ್ನು ನೈಜ ಕಣ್ಣಾಗಿಸುತ್ತದೆ. ಚರ್ಮದ ಬಣ್ಣದ ತೇಪೆ ಮತ್ತು ಗಾಢ ನೆರಳನ್ನು ಸಮ ಮಾಡುತ್ತದೆ (`evenSkin`). ಹೊಸ ಚಿತ್ರಕ್ಕೆ ತಾನಾಗಿ (3D cartoon, ನೈಜ, poster ಶೈಲಿ). GFPGAN ಬಳಸಿಲ್ಲ: ಅದರ license ನಲ್ಲಿ ವಾಣಿಜ್ಯ ಬಳಕೆಗೆ ಅಲ್ಲದ ಭಾಗಗಳಿವೆ.
- **Phone ನಲ್ಲೇ**: phone ಮತ್ತು tablet ನಲ್ಲಿ ಮೊದಲ ಆಯ್ಕೆ. ಚಿಕ್ಕ model [SDXS-512-DreamShaper](https://huggingface.co/IDKiro/sdxs-512-dreamshaper) (332 MB, `lib/paint/small/`, CreativeML Open RAIL++-M) ಒಮ್ಮೆ ಇಳಿಸಿಕೊಂಡು processor ನಲ್ಲಿ ಒಂದೇ ಹಂತದಲ್ಲಿ 512×512 ಚಿತ್ರ ಮಾಡುತ್ತದೆ. ಸುಮಾರು 1.5 GB memory ಬೇಕು. ಚಿಕ್ಕ ಮುಖಗಳನ್ನು ಮತ್ತೆ ಬಿಡಿಸಲು ಇದಕ್ಕೆ ಆಗುವುದಿಲ್ಲ.
- **GPU**: computer ನಲ್ಲಿ, ಮತ್ತು 8 GB ಅಥವಾ ಹೆಚ್ಚು memory ಇರುವ phone ನಲ್ಲಿ ತಾನಾಗಿ ಬಳಸುತ್ತದೆ (WebGPU). ವಿಫಲವಾದರೆ ಅದೇ ಚಿತ್ರವನ್ನು processor ನಲ್ಲಿ ಮಾಡುತ್ತದೆ, ಮುಂದಿನ ಸಲವೂ processor ಬಳಸುತ್ತದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು "ಎಲ್ಲಿ ಮಾಡಬೇಕು" ನಲ್ಲಿ GPU ಆಯ್ಕೆಮಾಡಬೇಕು.
- **AI Horde** (`aihorde.net`): ಉಚಿತ, key ಬೇಡ. ಸ್ವಯಂಸೇವಕರ computer ಗಳಿಗೆ ಪದಗಳು ಕಾಣಬಹುದು; ಸರತಿ ಇದ್ದರೆ ಕಾಯಬೇಕು
- **Pollinations**: ನಿಮ್ಮದೇ key ಬೇಕು
- **ನನ್ನ server**: OpenAI ತರದ `/images/generations` ಇರುವ ಯಾವುದೇ ವಿಳಾಸ
- Key ಗಳು ಈ browser ನಲ್ಲಿ ಮಾತ್ರ, backup ನಲ್ಲಿ ಹೋಗುವುದಿಲ್ಲ. ಚಿತ್ರಗಳು backup ನಲ್ಲಿ ಹೋಗುತ್ತವೆ

## Mobile App (`app/src/phone.ts`, `app/src/pages/Mobile.tsx`, `app/src/sw.js`)
Studio ಅನ್ನು phone ನಲ್ಲಿ app ಆಗಿ install ಮಾಡಬಹುದು (`#mobile`). Android: Chrome, iPhone: Safari ಯ "Add to Home Screen".
- `sw.js` ಮತ್ತು `assets/offline.json` ಅನ್ನು build ತಾನೇ ಬರೆಯುತ್ತದೆ. `js/` ಅಥವಾ `lib/` ಬದಲಿಸಿದರೂ `npm run build` ಮಾಡಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ offline ಪ್ರತಿ ಹೊಸದಾಗುವುದಿಲ್ಲ.
- Internet ಇದ್ದಾಗ program ಯಾವಾಗಲೂ site ನಿಂದಲೇ ಬರುತ್ತದೆ. ಇಲ್ಲದಿದ್ದಾಗ ಉಳಿಸಿದ ಪ್ರತಿ. Project ಗಳನ್ನು ಇದು ಮುಟ್ಟುವುದಿಲ್ಲ.

### Android app (`android/`)
Play Store ಗೆ app. ಒಳಗೆ ಇದೇ site ತೆರೆಯುತ್ತದೆ (Trusted Web Activity), ಆದ್ದರಿಂದ site ಬದಲಾದರೆ app ಗೆ ಹೊಸ file ಬೇಡ.
- ಸಹಿ ಮಾಡುವ key ಇಲ್ಲಿ ಇಲ್ಲ, ಎಂದಿಗೂ commit ಮಾಡಬಾರದು. `key.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`) ಮತ್ತು `.jks` ಒಂದೇ folder ನಲ್ಲಿ ಇಡಿ.
- Build: `cd android && ZKMAP_KEY=/path/key.properties gradle assembleRelease bundleRelease` (JDK 17+, Android SDK 36, Gradle 8.13+).
- Play Store ಗೆ ಹೊಸ file ಕೊಡುವಾಗ `versionCode` ಒಂದು ಹೆಚ್ಚಿಸಿ.
- `https://punithjr.github.io/.well-known/assetlinks.json` ಇದ್ದರೆ ಮಾತ್ರ ಮೇಲಿನ ವಿಳಾಸದ ಪಟ್ಟಿ ಹೋಗುತ್ತದೆ. ಅದರಲ್ಲಿ upload key ಮತ್ತು Play App Signing key ಎರಡರ SHA-256 ಇರಬೇಕು.
- Store ನಲ್ಲಿ ತುಂಬುವ ಬರಹ, ಚಿತ್ರ: `android/store/`.

## AI Engines (`app/src/engines.ts`, `app/src/pages/Engines.tsx`)
Studio ದ ಎಲ್ಲಾ engine ಗಳು ಒಂದೇ page ನಲ್ಲಿ (`#engines`): ಕಥೆ, ಚಿತ್ರ, ಧ್ವನಿ, ಸಂಗೀತ, 3D, animation, ಚಲನೆ, ವಿಡಿಯೋ. ಪ್ರತಿಯೊಂದರ ಸ್ಥಿತಿ (ಸಿದ್ಧ, key ಬೇಕು, ಈ browser ನಲ್ಲಿ ಇಲ್ಲ), ಅದನ್ನು ಬಳಸುವ page ಗೆ link, ಮತ್ತು "ಪರೀಕ್ಷಿಸಿ" button ಇದೆ. ಪರೀಕ್ಷೆ ನಿಜವಾಗಿ ಚಿಕ್ಕ ಕೆಲಸ ಮಾಡಿ ಫಲಿತಾಂಶವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. Online ಸೇವೆಗಳಲ್ಲಿ ಸಂಪರ್ಕ ಮಾತ್ರ ನೋಡುತ್ತದೆ, credit ಬಳಸುವುದಿಲ್ಲ. ಹೊಸ engine ಸೇರಿಸಲು `GROUPS` ಪಟ್ಟಿಗೆ ಒಂದು ಸಾಲು ಸೇರಿಸಿ.

Mic ಮತ್ತು ಮಾತು ಕೇಳುವ engine ಪರೀಕ್ಷಿಸಲು ನೀವು ಮಾತನಾಡಬೇಕು. Mic ಪರೀಕ್ಷೆಯ ಧ್ವನಿ ಎಲ್ಲೂ ಉಳಿಯುವುದಿಲ್ಲ.

Gemini, ElevenLabs, Pollinations ಮತ್ತು ಸ್ವಂತ ಚಿತ್ರ server ಅನ್ನು ಇದೇ page ನಲ್ಲಿ "ಜೋಡಿಸಿ" ಒತ್ತಿ ಜೋಡಿಸಬಹುದು: ಹಂತಗಳು, key ಹಾಕುವ ಜಾಗ, ಮತ್ತು ನಿಜವಾದ ಚಿಕ್ಕ ಕೆಲಸ ಮಾಡಿಸುವ button (ಇದು ನಿಮ್ಮ credit ಬಳಸುತ್ತದೆ). Key ಗಳು ಈ browser ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ, ಈ repo ಗೆ ಎಂದೂ ಸೇರಿಸಬೇಡಿ.

## ಸ್ವಂತ ಚಿತ್ರ server (`server/pictures.py`)
ನಿಮ್ಮ computer ನಲ್ಲೇ ಚಿತ್ರ ಮಾಡುವ ಚಿಕ್ಕ server. ಅದೇ computer ನಿಂದ, ಈ studio ಮಾತ್ರ ಬಳಸಬಹುದು.
- `pip install torch diffusers transformers accelerate`
- `python server/pictures.py`, ನಂತರ studio ದಲ್ಲಿ `http://localhost:8080/v1` ಹಾಕಿ
- ಬೇರೆ ವಿಳಾಸದಲ್ಲಿ studio ನಡೆಸಿದರೆ `--site http://...`, key ಬೇಕಿದ್ದರೆ `--key ...`, ಬೇರೆ model ಗೆ `--model ...`
- SD-Turbo model ಗೆ ಅದರದೇ licence ಇದೆ: https://huggingface.co/stabilityai/sd-turbo

All new pictures are made in one look (`LOOK`) and by the services that can draw it (`OFFERED`, both in `imagine.ts`). The other looks and the drawing on the device are hidden, not removed: add their keys there to offer them again.

## 10 ನಿಮಿಷ ವಿಡಿಯೋ (`app/src/long.ts`, `app/src/pages/Long.tsx`)
A film of at least ten minutes made of AI pictures: story → a picture for every moment (about 14 seconds) → voices, music, subtitles → one MP4.
- Story: the ready film of `epic.ts`, the person's own text, or Gemini with their own key (written in parts until it is long enough).
- The voices are made first, so the length is the true one. Up to 30 % may be added as pauses to reach ten minutes; a story that is shorter than that is said to be too short, with the number of words that are missing.
- Pictures come from any service of AI Image Studio. Each is kept (`long:<film>:<picture>` in IndexedDB, the film in `zkmap-long-v1`), only missing ones are asked for, and one picture can be made again: then only its scene is rendered anew (`cuts.ts`, `How.marks`). One such film is kept at a time. It is not part of the backup.
- The mouths do not move, and the same person does not look exactly the same in every picture. For that there is "20 ಪಾತ್ರ ಸಿನಿಮಾ".

## Video Editor (`app/src/edit.ts`, `frames.ts`, `pages/Editor.tsx`)
- Clips of videos and pictures in a row: cut in two, shorten, move, copy, speed (the pitch stays), loudness, words, dissolve or from black, music under all of it. One arrangement is kept (`zkmap-edit-v1`, its files as `edit:<id>` in IndexedDB); it is not part of the backup.
- `frames.ts` reads the pictures of an MP4 (H.264, VP9) directly with WebCodecs. Every other file, a turned phone video for example, is stepped through with the browser's own player, which is slower. When the first way fails, the second goes on.
- The MP4 is made by `exportMp4` like all others, and only one video is made at a time. Other pages hand a video over with `toEditor` (`open.ts`).

## Prompts and pictures to video (`app/src/prompts.ts`, `picvid.ts`, `pages/PicVid.tsx`)
- `prompts.ts` holds ready prompts in groups. Each has the words for the picture (AI Image Studio) and the movement that suits it: what happens, camera, air, sound.
- The page "ಚಿತ್ರದಿಂದ ವಿಡಿಯೋ" makes an MP4 of up to 30 pictures on the device: the camera moves, snow, rain, petals and so on fall, and the place can be heard. What is typed in Kannada or English sets these (`read`). The people in the picture do not move in that MP4. The prompt for other AI video apps is written too (`videoWords`). 
- **AI video** (`aivid.ts`): the picture really comes alive. Three open models on free Hugging Face Spaces: Wan 2.2, LTX-2.3 (with sound), LTX-Video. The page speaks Gradio's queue (`/config`, `/upload`, `/queue/join`, `/queue/data`) and stays on one replica (`/--replicas/<id>`). Hugging Face limits the free time a day per internet address; the person's own free token gives more and stays in the browser (`zkmap-img-hf`). Spaces belong to others and can change or stop, so the function is looked up by its name each time and the next model takes over. The videos are kept as `pv:<id>:v`.
- The video AI makes up speech that means nothing, so the sound track is taken out (`mute` renames its `trak` box to `free`) unless the person wants it.
- **Kannada dubbing** (`kanvoice.ts`, `pages/Dub.tsx`, in the Video Player): lines with a time and a character, a search over the characters, music; the old sound is replaced. Voices: Indic Parler-TTS of AI4Bharat and Svara-TTS (both Apache 2.0, free Hugging Face Spaces), Google Gemini with the person's own key, eSpeak as the last resort, which is said when it happens. Made lines are kept as `kv:<character>:<text>`. Lips do not follow the Kannada words. Piper `kn_IN` and MMS `kan` were left out: their licences forbid commercial use.
- The list is kept (`zkmap-picvid-v1`, pictures as `pv:<id>` in IndexedDB), not in the backup.

## Poster, Thumbnail (`app/src/poster.ts`, `pages/Posters.tsx`)
- A picture, or one moment of a video, with the name of the film, a small line, names and a red badge. Four sizes: YouTube 1280×720, poster 1200×1800, Shorts 1080×1920, square. The words are made as large as they fit, so a long name gets smaller and is never cut.
- Everything is drawn on the device. A JPG is kept under 2 MB, as YouTube asks. The last one is kept (`zkmap-poster-v1`, its picture as `poster:bg` in IndexedDB), not in the backup. Other pages hand a video over with `toPoster` (`open.ts`).

## Audio Studio (`app/src/mixer.ts`, `synth.ts`, `compose.ts`, `effects.ts`, `voicefx.ts`)

ಮಾತು, ಸಂಗೀತ, ಶಬ್ದ ಮತ್ತು ವಾತಾವರಣವನ್ನು ಒಂದು time line ಮೇಲೆ ಸೇರಿಸುವ audio engine. ಎಲ್ಲವೂ browser ಒಳಗೆ ಲೆಕ್ಕ ಹಾಕಿ ತಯಾರಾಗುತ್ತದೆ; ಹೊರಗಿನ sound file ಅಥವಾ ಪಾವತಿ ಸೇವೆ ಇಲ್ಲ.

- **ಸಂಗೀತ:** 17 ಶೈಲಿ (ಸಿತಾರ್, ತಬಲ, ಕೊಳಲು, ಶಹನಾಯಿ, ವೀಣೆ, ಡೊಳ್ಳು ಮುಂತಾದ ವಾದ್ಯಗಳು). ಉದ್ದ, ವೇಗ, ಶ್ರುತಿ ಬದಲಿಸಬಹುದು; ಸಂಖ್ಯೆ ಬದಲಿಸಿದರೆ ಬೇರೆ ರಾಗ.
- **ಶಬ್ದ ಮತ್ತು ವಾತಾವರಣ:** EFFECTS ಮತ್ತು BEDS ಪಟ್ಟಿಗಳು `effects.ts` ನಲ್ಲಿ.
- **ಧ್ವನಿ:** eSpeak ಮಾತು, mic record, ಸ್ವಂತ file; 11 ಧ್ವನಿ ರೂಪ; ಗದ್ದಲ ತೆಗೆಯುವುದು.
- **Mixer:** ಪ್ರತಿ ಸಾಲಿಗೆ ಶಬ್ದ, EQ, reverb, echo; ಮಾತು ಬಂದಾಗ ಸಂಗೀತ ತಗ್ಗುತ್ತದೆ; ಕೊನೆಯ ಮಟ್ಟ LUFS ನಲ್ಲಿ (ITU-R BS.1770).
- **ಕಥೆಯಿಂದ:** ಕಥೆ ಕೊಟ್ಟರೆ ಮಾತು, ಶಬ್ದ, ವಾತಾವರಣ, ಸಂಗೀತ ತಾನಾಗಿ ಸೇರುತ್ತದೆ.
- **ಹೊರಗೆ:** MP3, M4A, WAV; video ದ ಧ್ವನಿ ಬದಲಿಸುವುದು; 2D ಕಥೆ, 3D film, AI Cartoon ಮತ್ತು Anima ದ ಸಂಗೀತ ಪಟ್ಟಿಯಲ್ಲಿ (`filmMix`).

## ಮಾಯಾವಿ ಶಕ್ತಿಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಲೋಕ (`app/src/powers.ts`, `app/src/digital.ts`)

- **ಮಾಯೆ**: ಮಂತ್ರ ಪ್ರಯೋಗ, ಮಂಜಿನ ಶಕ್ತಿ, ಗುಣಪಡಿಸುವ ಬೆಳಕು, ಮಾಯಾ ದ್ವಾರ, ಮಾಯವಾಗುವುದು, ಪ್ರತ್ಯಕ್ಷವಾಗುವುದು, ಅನೇಕ ರೂಪ. ಮಾಯವಾದ ಪಾತ್ರ ಮತ್ತೆ ಮಾತನಾಡುವವರೆಗೆ ಅಥವಾ ಏನಾದರೂ ಮಾಡುವವರೆಗೆ ಕಾಣುವುದಿಲ್ಲ.
- **ಡಿಜಿಟಲ್ ಲೋಕ**: ಕನ್ನಡ ಅಕ್ಷರಗಳ code ಮಳೆ, slow motion ನಲ್ಲಿ ಗುಂಡು ತಪ್ಪಿಸುವುದು, ಹಸಿರು ಬಣ್ಣ.
- **ಪಾತ್ರಗಳು**: ಮಾಯಾವಿ, ಮಾಯಾವಿನಿ, ಡಿಜಿಟಲ್ ಯೋಧ (ಕಪ್ಪು ಕನ್ನಡಕ). ಕಥೆಯ ಪದಗಳು `told.ts` ನಲ್ಲಿ, ಮಾದರಿ ಕಥೆಗಳು `genres.ts` ನಲ್ಲಿ.

## ಚಿತ್ರದ ಬಾಯಿ ಚಲನೆ (`js/face.js`)
ಮುಖ ಗುರುತಿಸಲು `lib/face-api.js` ಮತ್ತು `lib/face-data.js` (@vladmandic/face-api 1.7.15, MIT, `lib/face-api-LICENSE.txt`). ಚಿತ್ರ ಯಾವ server ಗೂ ಹೋಗುವುದಿಲ್ಲ. ತುಟಿ, ಹಲ್ಲು, ನಾಲಿಗೆಯ ವಿಧಾನ Film-and-video-studio- ದ `mouth.mjs` ನಿಂದ.

## ನೈಜ ರೂಪ
"ನೈಜ ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ" ಒತ್ತಿದರೆ ಪಾತ್ರ ಮತ್ತು ದೃಶ್ಯಗಳ prompt ಒಂದೊಂದಾಗಿ ಸಿಗುತ್ತದೆ. ಉಚಿತ AI app ನಲ್ಲಿ ಚಿತ್ರ ಮಾಡಿ paste ಮಾಡಿ. Studio ತಾನಾಗಿ ಯಾವ ಸೇವೆಗೂ ಏನನ್ನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.

## ಸಹಜ ಧ್ವನಿ (`js/voice.js`)
ElevenLabs v3, ಬಳಸುವವರ ಸ್ವಂತ API key ಜೊತೆ. Key `localStorage` ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ, project ಅಥವಾ backup ನಲ್ಲಿ ಸೇರುವುದಿಲ್ಲ. ತಯಾರಾದ ಧ್ವನಿ IndexedDB ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದೇ ಸಾಲಿಗೆ ಮತ್ತೆ credit ಬೇಡ. Key ಇಲ್ಲದಿದ್ದರೆ ಮೊದಲಿನಂತೆ eSpeak ಧ್ವನಿ.

## App (`app/`)
React + TypeScript (Vite). ಕಥೆಯ engine `js/` ನಲ್ಲೇ ಇದೆ; `app/src/studio.html` ಅದರ ಪುಟ, `app/src/studio.ts` ಎರಡನ್ನೂ ಜೋಡಿಸುತ್ತದೆ.
Site `main` ನ root ನಿಂದ ನೇರವಾಗಿ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ `index.html` ಮತ್ತು `assets/` build ನಿಂದ ಬಂದವು. ಅವನ್ನು ಕೈಯಿಂದ ತಿದ್ದಬೇಡಿ. `app/` ಬದಲಿಸಿದ ಮೇಲೆ:

```
cd app
npm ci
npm run build
```

- `app/src/ffmpeg.ts`: Video Converter. `lib/ffmpeg/` ನಲ್ಲಿ `@ffmpeg/core` 0.13.0 (FFmpeg, x264 ಸೇರಿ, GPL-2.0-or-later: `COPYING.GPLv2`). Source: https://github.com/ffmpegwasm/ffmpeg.wasm
- `app/src/gemini.ts`: AI ಕಥೆ, ಬಳಸುವವರ ಸ್ವಂತ Gemini key ಜೊತೆ
- Backup ನಲ್ಲಿ ಈಗ ಚಿತ್ರ ಮತ್ತು ಧ್ವನಿ ಕೂಡ ಸೇರುತ್ತವೆ. ಹಳೆಯ backup file ಗಳೂ ತೆರೆಯುತ್ತವೆ.

ಹಂತಗಳು: Dashboard, AI Story, 3D Character Studio, 3D Film Studio, 3D Animation Studio, 3D Video Generator, 3D Render & Export, 20 ಪಾತ್ರ ಸಿನಿಮಾ (ದೃಶ್ಯ ದೃಶ್ಯವಾಗಿ render, ಜೋಡಣೆ), Converter, Player ಆಗಿವೆ. ಹಳೆಯ 2D animation, generator ಮತ್ತು export ಆಯಾ ಪುಟದ "2D" button ನಲ್ಲಿ ಇವೆ. VR ತೆಗೆಯಲಾಗಿದೆ.

## 3D characters (`app/src/human.ts`, `lib/humans/`, `tools/humans/`)

`lib/humans/` holds one human body with its shape changes, clothes, hair and skin pictures. The browser reads it with `app/src/human.ts` (three.js) and builds the person: age, weight, face, clothes, expressions and movement. Nothing is sent to a server.

- Source: MakeHuman base mesh, targets, rig, skins, hair and modern clothes, all CC0 (github.com/makehumancommunity/mpfb2 and the CC0 release of github.com/Makehuman-2/MH2_Asset_Repository_CCO).
- Made in this project: saree, panche, kurta, kameez, langa, frock, towel, turban, jewellery, moustache and beard. `tools/humans/tailor.py` sews them with the Blender cloth simulation (`pip install bpy scipy pillow`), `tools/humans/build.py` writes the files.
- Skin of the chest and hips is never drawn, also not in the GLB export.

### Anime people (`app/src/anime.ts`)

`spec.anime` gives a drawn figure: the lifelike body and clothes in flat colours with an ink outline, and a head, face and hair grown by code. The face is drawn on a canvas, again for every look, blink and lip shape. The bones are the lifelike ones, so every movement works. GLB files leave out the ink outline, and the drawn face stays still in them.

### Cartoon people (`app/src/toon.ts`)

Every person can be a cartoon figure (big head, big eyes, short soft body) or a lifelike one: `spec.toon`. The cartoon is grown by code from the same choices (age, clothes, hair, jewellery) and needs no files. Its bones have the names of the lifelike body, so `pose()`, looks and speech work for both. New people and new films start as cartoon; people and films saved earlier stay lifelike until the user changes them.

Cartoon people are of clay: matte skin, combed hair, woven cloth, leather shoes, glassy eyes and bigger hands. `spec.clay: false` (the checkbox in Character Studio) gives the plain figure.

People made for a story have Indian faces, skin tones and builds (`INDIAN` in `app/src/people.ts`), and women can wear jasmine in the hair (`flowers`). Outdoor places have green hills with trees and granite domes around them (`ghats` in `app/src/world.ts`).

### A studio picture with Blender (`tools/blender/portrait.py`)

The website cannot run Blender. On a computer: choose a character and a move in Character Studio, save the GLB file, then

```bash
pip install bpy
python tools/blender/portrait.py character.glb picture.png --move idea --feel smile
```

It poses the figure, adds hair strands, weave, leather and clay to the materials, sets three studio lights and renders with Cycles (1536x2048, some minutes without a graphics card). `--blend file.blend` keeps the Blender scene, `--look x,y,w,h` renders one part for a quick check.

## 3D film (`app/src/film.ts`, `app/src/filmstage.ts`, `app/src/world.ts`, `app/src/beast.ts`, `app/src/four.ts`)

A story becomes a film: scenes, people, animals, camera, voice and subtitles join by themselves, and all of it can be changed. Everything runs in the browser.

- `film.ts`: what a film is (scenes, lines, cast), story to film, timing, lip sync, saving. Films are kept in the browser and are part of the backup.
- `filmstage.ts`: shows one moment of the film: movement, automatic camera, subtitles, frames for the MP4, Blender file (GLB) of a scene.
- `reel.ts`: the reel way (`film.reel`): 9:16, many quick shots, near faces, no title and no fades. The ready reel "ಲಡ್ಡು ಕಳ್ಳ ಯಾರು?" is there to watch and change.
- `house.ts`: new-style hall and kitchen, and the things people hold in the hand (`act.hold`).
- A baby (`baby` in `film.ts`) sits and crawls where others stand and walk. New movements: point, laugh, eat, sit on the floor, crawl, faint.
- `world.ts`: 13 places, 4 times of day, weather and things, all drawn by code.
- `look.ts`: the finished picture for page, PNG and MP4: soft lamp on faces, dark corners (ambient occlusion), soft background in close shots, glow and colour. Phones skip dark corners and blur.
- `beast.ts`: 19 animals and birds with fur or feathers, faces and speaking mouths, all grown by code in the browser. Only the skin goes into the GLB, not the fur layers.
- `four.ts`: 4D effects: camera shake, rain drops and frost on the glass, deep sound, vibration on Android (only while watching in the page). Older films open with these off.
- `five.ts`: 5D: a scene can end with a question, and the viewer's answer decides which scene comes next. The page plays it that way. The MP4 holds one chosen way. The 5D file (HTML) holds all ways in one file with the video and the buttons.
- Watching: the page can follow behind an actor or look through their eyes. PNG, MP4 and GLB always use the film camera.
- While a film plays, a device that cannot keep up (under about 22 pictures a second) gets a lighter picture step by step. The MP4 and PNG are not changed.
- `animal.ts`, `lib/animals/` and `tools/animals/build.py`: the earlier 17 animals. The studio does not use them now.
- MP4 is made by `js/export.js` (WebCodecs) on the user's own device. It needs a new Chrome or Edge.

Eyes: besides the six feelings there are nine that the eyes tell (`GAZE` in `human.ts`): sideways, doubt, sly, shy, thinking, bored, sleepy, closed with a smile, shining. The story reader sets them from words such as ಅನುಮಾನ, ನಾಚಿ, ಯೋಚಿಸ (`EYES_SAY` in `film.ts`).

## 3D animation (`app/src/motion.ts`, `app/src/movestage.ts`, `app/src/capture.ts`)

The user makes own movements for people and animals on a timeline: ready movements with soft changes between them, own poses, faces, speech and places. Everything runs in the browser.

- `motion.ts`: what a movement is, how it is played, pulling a hand or foot (two-bone IK), ready poses, saving. Movements are kept in the browser, are part of the backup and appear with ★ in the 3D Film Studio.
- People (cartoon or lifelike) and animals are the same ones as in the 3D film, so a movement looks the same in both. Animal poses saved with the earlier animals are read with the new bone names.
- Hands of cartoon people go beside or in front of the big head, never into it.
- `movestage.ts`: the stage with joints to pull, frames for the MP4, Blender file (GLB) with the movement inside.
- `capture.ts`: movement from the user's own video (MediaPipe, on the device, first 60 seconds, one person, no fingers or face) or from a BVH file.
- `photoface.ts`, `facemap.ts`: a 3D face from the user's own photo. The 478 points of the MediaPipe face landmarker are fitted to the face sliders (with pose and expression), what is left becomes a smooth bend, and the skin is taken from the photo. All on the device; only the measures and the small skin picture are saved with the person. `lib/humans/face-map.json` ties the 478 points to the MakeHuman mesh.
- `eyes.ts`: makes the two eyes of an AI picture match, by laying the better eye mirrored over the other. Faces from the side or looking sideways stay as they are.

## 3D videos (`app/src/make3d.ts`, `app/src/pages/Generate3D.tsx`, `app/src/pages/Export3D.tsx`)

- `make3d.ts`: turns a film or a movement into an MP4 away from its editing page: voices, music, frames, progress, cancel. One video is made at a time.
- `epic.ts`: the ready film with twenty people: who they are (look, clothes, voice; no two share a face or a voice), ten scenes with their lines and movements in Kannada and English, in three lengths. `alike` finds people who share a face or a voice.
- `cuts.ts`: a long film is made scene by scene. Every finished scene is kept in IndexedDB with a fingerprint of what it was made from, so work goes on after a stop or a closed tab and only changed scenes are made again. Kept scenes are not part of the backup, they can be made again.
- `join.ts`: joins the MP4 files of the scenes without encoding again; it only writes a new table of contents.
- `pages/Cinema.tsx` ("20 ಪಾತ್ರ ಸಿನಿಮಾ"): project, cast (360° view, front/side/back sheet with expressions), who is in which scene, render queue. Download opens only when every scene is really made and joined.
- Video Generator: a story becomes scenes with a real 3D picture of each; place, time, weather and who plays whom can be changed, then the video is made. It can be kept and edited in the 3D Film Studio.
- Render & Export: all saved 3D films and movements in one list; the chosen ones are made one after another. A failed one does not stop the rest.
