// English stories, and projects saved by the older Film Studio page, turned into the same characters, scenes and lines as story.js.
import { KINDS, makeChar } from './story.js';

export const isKannada = (t) => /[\u0C80-\u0CFF]/.test(t);
const table = (o) => new Map(Object.entries(o).flatMap(([k, v]) => v.split(' ').map((w) => [w, k])));
// Add your own words here.
const KIND = table({
  man: 'man father dad uncle husband hunter woodcutter', woman: 'woman mother mom aunt wife', boy: 'boy son brother', girl: 'girl daughter sister', farmer: 'farmer', king: 'king emperor', queen: 'queen empress', prince: 'prince', princess: 'princess',
  minister: 'minister', soldier: 'soldier warrior guard', officer: 'commander colonel major captain officer', general: 'general', pilot: 'pilot', grandpa: 'grandpa grandfather', grandma: 'grandma grandmother granny', sage: 'sage guru saint monk', merchant: 'merchant trader', teacher: 'teacher', business: 'businessman entrepreneur', hero: 'superhero', heroF: 'superheroine superwoman supergirl', robot: 'robot android', scientist: 'scientist inventor', wizard: 'wizard magician sorcerer', witch: 'witch sorceress enchantress', coder: 'hacker', doctor: 'doctor', police: 'police policeman', thief: 'thief robber', demon: 'demon ghost monster giant',
  lion: 'lion', tiger: 'tiger', fox: 'fox jackal wolf', rabbit: 'rabbit hare bunny', bear: 'bear', monkey: 'monkey', elephant: 'elephant', dog: 'dog puppy', cat: 'cat kitten', mouse: 'mouse mice rat', cow: 'cow ox bull', turtle: 'turtle tortoise', crow: 'crow', parrot: 'parrot bird sparrow', horse: 'horse pony stallion', deer: 'deer stag doe', buffalo: 'buffalo', boar: 'boar pig', eagle: 'eagle hawk vulture', peacock: 'peacock', swan: 'swan', snake: 'snake cobra serpent', crocodile: 'crocodile'
});
const PLACE = table({ forest: 'forest jungle woods', village: 'village', home: 'house home hut room kitchen', palace: 'palace court castle', river: 'river lake pond stream well', field: 'field farm garden crop', hill: 'mountain hill cave', city: 'city town road street market', school: 'school classroom', temple: 'temple', beach: 'sea beach ocean shore' });
const TIME = table({ night: 'night midnight moon', evening: 'evening sunset dusk', morning: 'morning dawn sunrise', day: 'afternoon noon' });
const FXW = table({ storm: 'storm thunder lightning', rain: 'rain raining rained', wind: 'wind windy', fire: 'fire', magic: 'magic magical spell', party: 'festival wedding party feast', speed: 'war battle', snow: 'snow snowing' });
const EMO = table({ happy: 'happy happily laughed laugh laughing smiled smile smiling joy joyful glad thank thanks danced', sad: 'sad sadly cried cry crying tears wept sorry hungry', angry: 'angry angrily shouted shout furious roared anger', scared: 'afraid scared fear frightened trembling help', wow: 'surprised amazed wow oh wonder' });
const ACT = table({ run: 'run ran running chased', jump: 'jump jumped leapt', sleep: 'sleep slept sleeping asleep', dance: 'dance danced dancing', walk: 'walk walked walking went came followed reached returned' });
const FEMALE = /^(Sit[ah]+|Seeth?a|G[ei]+th?a|Lakshmi|Rad?ha|Gow?ri|Lath?a|Saraswath?i|Kaveri|Parvath?i|Meera|Anu|Pooja|Kavith?a|Ganga|Chaitra|Divya|Anith?a|Sunith?a|Ramya|Nandini|Mary|Anna|Lucy|Emma|Sara|Sarah)$/;
const SAY = /\b(said|asked|shouted|replied|cried|told|called|answered|whispered|roared|says|asks)\b/i;

const words = (t) => t.split(/[^\p{L}\p{M}']+/u).filter(Boolean).map((w) => w.replace(/'s?$/, ''));
const look = (w, tb) => { const x = w.toLowerCase(); return tb.get(x) || (x.endsWith('es') && tb.get(x.slice(0, -2))) || (x.endsWith('s') && tb.get(x.slice(0, -1))) || null; };
const find = (t, tb) => { for (const w of words(t)) { const k = look(w, tb); if (k) return k; } return null; };
const sentences = (t) => (t.match(/[^.!?।]+[.!?।]*/g) || []).map((s) => s.trim()).filter((s) => words(s).length);

// who is named in the text, in order
const mentioned = (t, chars) => { const ids = []; for (const w of words(t)) { const k = look(w, KIND), c = chars.find((x) => (x.name.length > 1 && (w === x.name || (isKannada(w) && w.startsWith(x.name.replace(/[ುಾಿೆ]$/, ''))))) ) || (k && chars.find((x) => x.kind === k)); if (c && !ids.includes(c.id)) ids.push(c.id); } return ids; };
// cut text into narration and quoted speech
function pieces(t) {
  const out = [], parts = t.split(/["“”]/);
  parts.forEach((p, i) => {
    if (i % 2) { if (words(p).length) out.push({ text: p.trim().replace(/[,;]$/, '.'), quote: true, before: sentences(parts[i - 1]).pop() || '', after: sentences(parts[i + 1] || '')[0] || '' }); return; }
    const ss = sentences(p);
    ss.forEach((s, j) => { const tag = SAY.test(s) || /(ಹೇಳಿ|ಕೇಳಿ|ಕೂಗಿ|ಎಂದ)/.test(s); // "The lion shouted," is not read out
      if (tag && words(s).length <= 6 && ((j === ss.length - 1 && i + 1 < parts.length) || (j === 0 && i > 0))) return; out.push({ text: s, quote: false }); });
  });
  return out;
}
function beatsOf(t, chars, state, who) {
  return pieces(t).map((p) => {
    let ids = [], speaker = null;
    if (p.quote) {
      speaker = who ? who.shift() || null : null;
      if (!speaker) { const near = SAY.test(p.after) && !/[.!?]\s*$/.test(p.text + '') ? p.after : /[.!?]$/.test(p.before) ? '' : p.before; speaker = mentioned(near, chars)[0] || mentioned(p.before, chars).pop() || mentioned(p.after, chars)[0] || state.recent.at(-1) || null; }
      ids = speaker ? [speaker] : [];
    } else { ids = mentioned(p.text, chars); if (!ids.length && /^(he|she|it|his|her)\b/i.test(p.text)) ids = (state.recent.length ? state.recent : state.before || []).slice(-1); else if (!ids.length && /^(they|both|we)\b/i.test(p.text)) ids = [...(state.recent.length ? state.recent : state.before || [])]; }
    for (const id of ids) state.recent = [...state.recent.filter((x) => x !== id), id].slice(-3);
    return { text: p.text, speaker, focus: ids[0] || null, cast: [...state.recent], emo: find(p.text, EMO) || (p.quote && find(p.before, EMO)) || state.mood || (p.quote && /!/.test(p.text) ? 'wow' : 'calm'), act: !p.quote && ids.length ? find(p.text, ACT) || 'stand' : 'stand' };
  });
}
// same left-to-right order all through a scene
const settle = (scenes) => { for (const s of scenes) { const o = []; s.beats.forEach((b) => b.cast.forEach((id) => o.includes(id) || o.push(id))); s.beats.forEach((b) => b.cast.sort((x, y) => o.indexOf(x) - o.indexOf(y))); } return scenes; };

export function parseEnglish(text) {
  let body = text.replace(/\r/g, '').trim(), title = ''; const head = body.split('\n')[0].trim(), marked = head.match(/^title\s*:\s*(.+)$/i);
  if (marked) title = marked[1]; else if (body.includes('\n') && head.length < 50 && !/[.!?:"“]/.test(head)) title = head; if (title) body = body.slice(body.indexOf('\n') < 0 ? body.length : body.indexOf('\n')).trim();
  const chars = [], add = (name, kind) => chars.find((c) => c.name === name) || (chars.push(makeChar(name, kind, chars.length)), chars.at(-1)), guess = (n) => (FEMALE.test(n) ? 'woman' : 'man');
  for (const m of body.matchAll(/\b(?:named|called)\s+([A-Z]\w+)/g)) add(m[1], words(body.slice(Math.max(0, m.index - 40), m.index)).map((w) => look(w, KIND)).filter(Boolean).pop() || guess(m[1]));
  for (const m of body.matchAll(/\b([A-Z]\w+),? (?:was |is )?(?:a|an|the) (?:\w+ ){0,2}?(\w+)/g)) { const k = look(m[2], KIND); if (k && !look(m[1], KIND) && !/^(The|A|An|In|On|At|One|There|Then|When|He|She|It|They|This|That|Once)$/.test(m[1])) add(m[1], k); }
  const LINE = /^([A-Z][\w ]{0,28}?)\s*:\s*(.+)$/, narr = /^(narrator|story)$/i;
  for (const l of body.split('\n')) { const m = l.trim().match(LINE); if (m && !narr.test(m[1])) { const k = find(m[1], KIND); if (!mentioned(m[1], chars).length) add(m[1], k || guess(m[1])); } }
  for (const w of words(body)) { const k = look(w, KIND); if (k && !chars.some((c) => c.kind === k)) add(w[0].toUpperCase() + w.slice(1).toLowerCase().replace(/s$/, ''), k); }

  const scenes = [], state = { recent: [] }; let bg = find(body, PLACE) || 'village', time = 'day', cur = null;
  for (const para of body.split(/\n\s*\n/)) {
    let fresh = true;
    for (const line of para.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const m = line.match(LINE), id = m && !narr.test(m[1]) ? mentioned(m[1], chars)[0] : null, plain = id ? '' : line.replace(/["“][^"”]*["”]/g, ' '), nb = find(plain, PLACE) || bg, nt = find(plain, TIME) || time, fx = find(plain, FXW);
      if (!cur || fresh || nb !== bg || nt !== time) { cur = { bg: nb, time: nt, fx: 'none', beats: [] }; scenes.push(cur); state.before = state.recent; state.recent = []; bg = nb; time = nt; fresh = false; }
      if (fx) cur.fx = fx;
      cur.beats.push(...beatsOf(id ? `"${m[2].replace(/["“”]/g, '')}"` : m && narr.test(m[1]) ? m[2] : line, chars, state, id ? [id] : null));
    }
  }
  return { lang: 'en', title: title || chars.slice(0, 2).map((c) => c.name).join(' and ') || 'My Story', chars, scenes: settle(scenes.filter((s) => s.beats.length)) };
}

/* ---------- projects from the older Film Studio page ---------- */
const OLDKIND = { tortoise: 'turtle' }, OLDBG = { sea: 'beach', house: 'home', mountain: 'hill' };
export function fromFilmStudio(d) {
  const film = d.film, ids = new Map(), chars = film.cast.map((a, i) => { const k = OLDKIND[a.kind] || a.kind, c = makeChar(String(a.name || ''), KINDS[k] ? k : 'man', i); if (/^#[0-9a-f]{6}$/i.test(a.color)) c.cloth = a.color; ids.set(a.id, c.id); return c; });
  const scenes = film.scenes.map((s) => { const state = { recent: (s.chars || []).map((x) => ids.get(x)).filter(Boolean).slice(0, 3), mood: s.mood === 'calm' ? null : s.mood }; return { bg: OLDBG[s.place] || s.place, time: s.time, fx: 'none', dur: Math.max(0, Math.min(60, +s.dur || 0)), beats: beatsOf(String(s.text || ''), chars, state, (s.lines || []).map((l) => ids.get(l.who))) }; }).filter((s) => s.beats.length);
  return { lang: isKannada(film.scenes.map((s) => s.text).join('')) ? 'kn' : 'en', title: String(d.title || 'Film'), chars, scenes: settle(scenes) };
}
export const SAMPLE_EN = { 'The Clever Rabbit (English)': `The Clever Rabbit

In a big forest lived a lion who frightened every animal. One morning a little rabbit named Chinnu was sent to the lion.

Chinnu reached the lion very late. The lion shouted, “Why are you so late?” The rabbit said, “Another lion stopped me on the way!”

The angry lion followed the rabbit to an old well near the river. He looked down and saw his own face in the water.

He jumped in to fight and was never seen again. That evening all the animals of the forest danced with Chinnu.` };
