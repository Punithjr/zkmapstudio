// Realistic mode: builds shot prompts and a fixed character sheet for
// open-source video models you run yourself (ComfyUI + Wan / LTX-Video).
(function () {
  const COLOR_NAME = { '#d64545': 'red', '#2f7fd6': 'blue', '#e0a106': 'mustard yellow', '#2b9d6f': 'green', '#9b4dca': 'violet', '#e86a1c': 'orange', '#1aa3a3': 'teal', '#c2407e': 'pink' };
  function colorName(hex) {
    if (COLOR_NAME[hex]) return COLOR_NAME[hex];
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const max = Math.max(r, g, b);
    if (max < 60) return 'black'; if (Math.min(r, g, b) > 200) return 'white';
    return max === r ? (g > 150 ? 'yellow' : 'red') : max === g ? 'green' : 'blue';
  }
  const PERSON = {
    boy: 'a 10-year-old Indian boy, short black hair, warm brown skin, {c} cotton shirt and dark shorts',
    girl: 'a 9-year-old Indian girl, two long black braids with jasmine flowers, warm brown skin, {c} langa-blouse dress',
    man: 'an Indian man in his 30s, neat black hair and moustache, {c} shirt and white dhoti',
    woman: 'an Indian woman in her 30s, hair in a bun, {c} cotton saree',
    grandpa: 'an elderly Indian man in his 70s, bald with white side hair and white moustache, {c} shawl, walking stick',
    grandma: 'an elderly Indian woman in her 70s, white hair in a bun, {c} saree',
    king: 'an Indian king from an old Karnataka kingdom, gold crown, black moustache, {c} silk robes and jewellery',
    queen: 'an Indian queen, gold crown and jewellery, {c} silk saree',
    farmer: 'a Karnataka farmer in his 40s, white turban (peta), moustache, {c} shirt and white dhoti, sun-tanned skin',
    teacher: 'an Indian schoolteacher in her 40s, round glasses, {c} cotton saree, holding a book'
  };
  const ANIMAL = {
    elephant: 'a gentle Indian elephant', fox: 'a red fox with a bushy white-tipped tail', crow: 'an Indian house crow, glossy black feathers',
    rabbit: 'a small white rabbit', tortoise: 'an Indian star tortoise', tiger: 'a Bengal tiger', lion: 'an Asiatic lion with a dark mane',
    monkey: 'a bonnet macaque monkey', dog: 'a brown Indian street dog', cat: 'a grey tabby cat', cow: 'a white Hallikar cow with long horns'
  };
  const PLACE = {
    forest: 'a dense green forest in the Western Ghats', village: 'a small Karnataka village with tiled-roof houses and coconut trees',
    river: 'the rocky bank of a calm river lined with trees', sea: 'a quiet beach on the Karnataka coast with palm trees',
    house: 'inside a simple village home with a wooden window and brass vessels', school: 'a government school classroom with a blackboard and wooden benches',
    city: 'a busy Bengaluru street with small shops and buses', temple: 'in front of an old stone temple with a tall carved gopura',
    field: 'green paddy fields with a wooden fence', mountain: 'misty green hills with rocky peaks', palace: 'a grand Mysore-style palace courtyard'
  };
  const LIGHT = { morning: 'soft golden morning light', day: 'bright natural daylight', evening: 'warm orange sunset light with long shadows', night: 'moonlit night, cool blue tones, warm lamp glow' };
  const MOOD = { calm: 'peaceful', happy: 'joyful', sad: 'quiet and sad', angry: 'tense and angry', scared: 'frightened, suspenseful' };
  const CAMERA = ['Wide establishing shot, slow pan', 'Medium shot, slow push-in', 'Two-shot at eye level, gentle handheld', 'Close-up on the face, shallow focus'];
  const NEG = 'cartoon, anime, distorted face, extra fingers, extra limbs, blurry, low quality, text, watermark, flicker';

  FS.describe = function (a) {
    const c = colorName(a.color);
    if (PERSON[a.kind]) return PERSON[a.kind].replace('{c}', c);
    return (ANIMAL[a.kind] || 'an animal') + `, wearing a small ${c} neck scarf`;
  };

  FS.shotList = function (film) {
    const cast = id => film.cast.find(c => c.id === id);
    return film.scenes.map((s, i) => {
      const who = s.chars.map(cast).filter(Boolean);
      const speak = s.lines.length && cast(s.lines[0].who);
      const parts = [
        `Cinematic realistic film shot. ${CAMERA[i % CAMERA.length]}.`,
        who.length ? who.map(a => `${a.name} (${FS.describe(a)})`).join(' and ') + ',' : '',
        `${PLACE[s.place] || PLACE.forest}, ${LIGHT[s.time] || LIGHT.day}.`,
        `Mood: ${MOOD[s.mood] || 'peaceful'}.`,
        speak ? `${speak.name} is talking.` : '',
        '35mm film look, natural texture, shallow depth of field, 24 fps, 5 seconds.'
      ];
      return {
        scene: i + 1, seconds: s.dur, seed: 1000 + i,
        prompt: parts.filter(Boolean).join(' '),
        negative: NEG,
        story_text: s.text,
        dialogue: s.lines.map(l => ({ speaker: (cast(l.who) || {}).name || '', line: l.text })),
        add_action_here: 'Write what happens in this shot in one English sentence, e.g. "the fox looks up at the crow".'
      };
    });
  };

  FS.ROUTES = [
    { h: 'Works now: this browser', need: 'No GPU', pts: ['Cartoon look, made from shapes', 'Records a WebM video with music', 'Runs on any phone or laptop'] },
    { h: 'Free cloud GPU notebook', need: 'Google or Kaggle account', pts: ['Google Colab free tier or Kaggle free GPU hours each week', 'Runs Wan 2.1 (1.3B) or LTX-Video at 480p', 'A 5-second clip takes several minutes; sessions time out'] },
    { h: 'Your own PC', need: 'NVIDIA GPU, 8 GB+ (24 GB best)', pts: ['ComfyUI (free) to run the models', 'Wan 2.1 1.3B needs about 8 GB; Wan 2.2 5B at 720p wants 24 GB', 'Kannada voice: AI4Bharat Indic TTS (open source)', 'Lip-sync: LatentSync (open source)'] }
  ];
})();
