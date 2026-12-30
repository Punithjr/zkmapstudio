# ZKMAP Film Studio

Type a story in Kannada or English and get an animated film. Everything runs in the
browser: no paid AI service, no API key, no server.

## What it does now

1. **Reads the story** (`js/parser.js`, `js/lexicon.js`). Each paragraph becomes a scene.
   Word lists find places (ಕಾಡು, ಹಳ್ಳಿ, ನದಿ, ಶಾಲೆ …), time of day, mood and characters.
   A character is named with `ರಾಮು ಎಂಬ ಹುಡುಗ` or `a boy named Ramu`.
   Dialogue in quotes “…” goes to the nearest character named before it.
2. **Makes the characters** (`js/characters.js`). 21 kinds: boy, girl, man, woman,
   grandpa, grandma, king, queen, farmer, teacher, elephant, fox, bird, rabbit, tortoise,
   tiger, lion, monkey, dog, cat, cow. All drawn from shapes, with blinking, walking,
   talking mouths and moods.
3. **Builds the scenes** (`js/draw.js`). 11 places, 4 times of day, moving clouds, water,
   stars, a slow camera push-in, walk-ins, speech bubbles and subtitles.
4. **Plays and records** (`js/engine.js`). Generated background music by mood, narration
   with the device's own voice (Kannada only where the device has a Kannada voice),
   and recording to a WebM video (music + subtitles; the narration voice is not recorded).
5. **Realistic tab** (`js/realistic.js`). A character sheet with a fixed look per
   character and one shot prompt per scene, ready for open-source video models.

To teach it new words, add them to `js/lexicon.js`.

## Run it

Open `index.html` in Chrome or Edge, or serve the folder with any static host
(Render static site, GitHub Pages). Nothing to install.

## Realistic, actor-like video: what it really needs

A web page cannot make realistic video. It needs an open-source video model on a GPU:

| Route | Needs | Notes |
| --- | --- | --- |
| Free cloud notebook | Google Colab free tier or Kaggle free GPU hours | Wan 2.1 (1.3B) or LTX-Video at 480p, several minutes per 5-second clip |
| Your own PC | NVIDIA GPU, 8 GB minimum, 24 GB best | ComfyUI + Wan 2.1 1.3B (~8 GB) or Wan 2.2 5B at 720p (24 GB) |
| Render (zkmapstudio.onrender.com) | — | No GPU, so it can host this studio but cannot run the models |

Other open-source parts: AI4Bharat Indic TTS for a Kannada voice, LatentSync for lip-sync,
SDXL with a fixed seed or a small LoRA to keep each actor's face the same across shots.
Check each model's licence before commercial use, and only create fictional actors.

## Next steps

- Stage 2: a local "render worker" (Python + ComfyUI API on the user's own GPU or Colab)
  that takes `prompt-pack.json` from this studio and returns one clip per shot.
- Kannada voice in the video: run Indic TTS in the worker and mix it into the clip.
- Join clips + voice + music with ffmpeg (or ffmpeg.wasm in the browser).
