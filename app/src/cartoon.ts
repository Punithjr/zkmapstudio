// Cartoon videos the way AI cartoon channels make them: the same people in every picture, many short shots with a clear feeling,
// each picture brought to life by an AI video app, and everything joined here with voices, music and words.
import { filmMix, GOALS, master } from './mixer';
import { ANIMALS, PARTS, fix, movesOf, type Clip, type Film } from './film';
import { filmed, stage, told as film3d, turbanFilm } from './cartoon3d';
import { PLACES } from './world';
import type { Tools } from './studio';

export interface Part { id: string; name: string; /** how the person looks, in English for the picture app */ look: string; voice: string; pitch: number; /** another figure for the 3D shots, see PARTS and ANIMALS */ kind?: string }
export interface Cut { id: string; /** what happens, as the user reads it */ act: string; /** the same in English; dropped when the user changes act */ en?: string; place: string; who: string[]; from: string; to: string; cam: string; secs: number; by: string; say: string; /** sound of the clip itself */ keep: boolean; /** kind of what was added */ got?: 'video' | 'image'; own?: boolean; /** the shot of the 3D film behind it, what was chosen there by hand, and how it was at first */ shot?: string; at?: string; move?: string; was?: { who: string; to: string; cam: string } }
export interface Kit { id: string; title: string; look: string; aspect: '16:9' | '9:16' | '1:1'; music: string; vol: number; subs: boolean; mark: string; cast: Part[]; cuts: Cut[]; film?: Film }
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const LOOKS: Record<string, [string, string]> = {
  soft: ['3D cartoon', 'High-end 3D animated family film still, stylised proportions with large expressive eyes and soft round cheeks, finely detailed hair, real fabric texture, warm golden sunlight with soft long shadows, shallow depth of field, rich cheerful colours'],
  anime: ['Anime', 'Hand-drawn anime film still, clean ink lines, large expressive eyes, painted background, soft evening light'],
  real: ['ನಿಜದಂತೆ', 'Photorealistic cinematic film still, natural skin and fabric, 35mm lens, warm side light, shallow depth of field']
};
export const FEEL: Record<string, [string, string]> = { calm: ['ಶಾಂತ', 'calm'], happy: ['ನಗು', 'laughing with joy'], smile: ['ಮುಗುಳ್ನಗೆ', 'smiling softly'], proud: ['ಹೆಮ್ಮೆ', 'proud, chin up'], pout: ['ಮುನಿಸು', 'pouting with a deep frown and puffed cheeks'], angry: ['ಕೋಪ', 'angry'], wow: ['ಆಶ್ಚರ್ಯ', 'astonished, eyes wide, mouth round'], scared: ['ಭಯ', 'frightened'], sad: ['ದುಃಖ', 'sad, eyes full of tears'], naughty: ['ತುಂಟತನ', 'mischievous sideways grin'], love: ['ಪ್ರೀತಿ', 'full of love, eyes gently closed'] };
export const CAM: Record<string, [string, string, string]> = {
  low: ['ಮಗುವಿನ ಎತ್ತರದಿಂದ', 'low camera at the height of a small child, full body in frame', 'slow push-in'], mid: ['ಸೊಂಟದಿಂದ ಮೇಲೆ', 'medium shot from the waist up', 'very slow push-in'], close: ['ಮುಖ ಹತ್ತಿರದಿಂದ', 'close-up of the face, blurred background', 'camera almost still'],
  over: ['ಭುಜದ ಹಿಂದಿನಿಂದ', 'over-the-shoulder view, the nearer person partly in frame and out of focus', 'camera still'], run: ['ಜೊತೆಗೆ ಓಡುವ camera', 'side tracking shot at the height of the runner, full body', 'camera moves along with the runner'], wide: ['ಇಡೀ ಸ್ಥಳ', 'wide shot that shows the whole place', 'slow pan'], two: ['ಇಬ್ಬರೂ ಹತ್ತಿರ', 'close two-shot, both faces clearly visible', 'slow gentle circle around them']
};
const LOOK: Record<string, string> = {
  man: 'a man in his 30s, short black hair, light blue kurta', woman: 'a woman in her late 20s, long black braid with jasmine flowers, small red bindi, mustard cotton saree with a green blouse', boy: 'a 7-year-old boy, messy black hair, big brown eyes, yellow t-shirt and blue shorts', girl: 'a 6-year-old girl, two short black braids with orange ribbons, big brown eyes, turquoise frock', farmer: 'a farmer in his 40s, moustache, white turban, white dhoti, red towel on his shoulder', king: 'a king in his 40s, moustache, gold crown, deep red silk robe', queen: 'a queen in her 30s, long black hair, gold crown, purple silk saree', prince: 'a prince aged 20, wavy black hair, thin gold crown, blue silk robe', princess: 'a princess aged 18, long black hair, gold tiara, pink silk dress',
  minister: 'a royal minister in his 50s, moustache, red turban, cream robe', soldier: 'an ancient Indian soldier, steel helmet, leather armour, spear', officer: 'an army commander aged 50, grey combed-back hair, dark green uniform', general: 'a grey-haired army general in his 60s, dark uniform with medals', pilot: 'a pilot in his 30s, dark flight suit', grandpa: 'a grandfather aged 70, white moustache, round glasses, white dhoti and cream shawl', grandma: 'a grandmother aged 70, white hair in a bun, round glasses, maroon cotton saree', sage: 'an old sage, long white beard, orange robe', merchant: 'a stout merchant in his 50s, yellow turban', business: 'a businessman in his 30s, brown suit, striped tie', teacher: 'a teacher in his 40s, glasses, checked shirt', teacherF: 'a teacher in her 30s, glasses, green saree', doctor: 'a doctor in his 40s, white coat, stethoscope', police: 'a police officer in his 30s, khaki uniform, moustache', thief: 'a thin thief in his 30s, striped shirt, black cap', demon: 'a huge purple-skinned demon with small horns and wild black hair',
  lion: 'a young lion with a full golden mane', tiger: 'a Bengal tiger', fox: 'a red fox', rabbit: 'a small white rabbit', bear: 'a brown bear', monkey: 'a small brown monkey', elephant: 'a baby Indian elephant with big ears', dog: 'a brown village puppy', cat: 'an orange kitten', mouse: 'a tiny grey mouse', cow: 'a white cow with a small brass bell', turtle: 'a small green turtle', crow: 'a black crow', parrot: 'a green parrot with a red beak', horse: 'a chestnut horse', deer: 'a spotted deer', buffalo: 'a black water buffalo with curved horns', boar: 'a wild boar', eagle: 'a brown eagle', peacock: 'an Indian peacock with a blue neck', swan: 'a white swan', snake: 'a cobra with its hood open', crocodile: 'a green crocodile'
};
const PLACE: Record<string, string> = { village: 'a Karnataka village street with tiled-roof houses and coconut palms', forest: 'a green Western Ghats forest', home: 'the bright hall of a traditional Karnataka house with wooden pillars and a red floor', palace: 'a grand Mysore-style palace hall', river: 'a riverbank with green hills', field: 'a green paddy field', hill: 'a rocky hill top above the clouds', city: 'a busy Indian city street', school: 'the front of an Indian village school', temple: 'the courtyard of a South Indian stone temple', beach: 'a Karnataka beach with palms' };
const TIME: Record<string, string> = { morning: 'early morning light', day: 'bright daylight', evening: 'golden sunset light', night: 'moonlit night' }, SKY: Record<string, string> = { rain: 'heavy rain', storm: 'thunderstorm', wind: 'strong wind with flying leaves', fire: 'a fire burning', magic: 'glowing magical particles', party: 'festival decorations', snow: 'falling snow' };
const MOVE: Record<string, string> = { walk: 'walks', run: 'runs', jump: 'jumps', sleep: 'sleeps', dance: 'dances' }, MOOD: Record<string, string> = { calm: 'calm', happy: 'happy', sad: 'sad', angry: 'angry', scared: 'scared', wow: 'wow' };

const cut = (o: Partial<Cut>): Cut => ({ id: uid(), act: '', place: '', who: [], from: 'calm', to: 'calm', cam: 'mid', secs: 4, by: '', say: '', keep: true, ...o });
const joined = (c: Cut): Cut => ({ ...c, was: { who: c.who.join(), to: c.to, cam: c.cam } });
export const newCut = (after?: Cut): Cut => cut(after ? { place: after.place, who: [...after.who], from: after.to, to: after.to, by: '', shot: after.shot, at: after.at, move: 'stand' } : {});
export const newPart = (): Part => ({ id: uid(), name: '', look: '', voice: 'kn+f2', pitch: 52 });
const kit = (o: Partial<Kit>): Kit => ({ id: uid(), title: 'ಹೊಸ cartoon', look: 'soft', aspect: '16:9', music: 'happy', vol: 40, subs: false, mark: '', cast: [], cuts: [], ...o });

/** any story becomes a list of shots, one for every line */
export function kitOf(P: any): Kit | null {
  if (!P?.scenes?.length) return null; const { film, shots } = film3d(P), ids = new Map<string, string>(); let n = 0; const cast = (P.chars || []).map((c: any, i: number): Part => { const id = film.cast[i].id; ids.set(c.id, id); return { id, name: c.name, look: LOOK[c.kind] || LOOK.man, voice: String(c.voice || 'kn+m3').replace(/^en/, 'kn'), pitch: +c.pitch || 45 }; });
  const cuts = P.scenes.flatMap((s: any) => s.beats.map((b: any, i: number) => {
    const by = ids.get(b.speaker) || '', all = (b.cast || []).map((x: string) => ids.get(x)).filter(Boolean) as string[], first = by || ids.get(b.focus) || '', who = first ? [first, ...all.filter((x) => x !== first)] : all, f = cast.find((c: Part) => c.id === (by || ids.get(b.focus))), m = MOOD[b.emo] || 'calm', place = `${PLACE[s.bg] || PLACE.village}, ${TIME[s.time] || TIME.day}${SKY[s.fx] ? `, ${SKY[s.fx]}` : ''}`;
    return joined(cut({ shot: shots[n++], secs: 3, act: by ? `${f?.name || ''} ಮಾತನಾಡುವುದು` : b.text, en: by ? `${f?.name || 'The character'} speaks to the others` : MOVE[b.act] && f ? `${f.name} ${MOVE[b.act]}` : undefined, place, who, from: 'calm', to: m, cam: !i ? 'wide' : by ? (i % 2 ? 'close' : 'mid') : MOVE[b.act] === 'runs' ? 'run' : 'mid', by, say: b.text }));
  })); return kit({ film, title: P.title || 'ಹೊಸ cartoon', music: 'auto', subs: true, cast, cuts });
}
/** an original small comedy that shows how such a video is built */
export function turban(): Kit {
  const film = turbanFilm(), [ca, ma] = film.cast, c: Part = { id: ca.id, name: 'ಚಿನ್ನು', look: "a chubby little Indian boy, very round cheeks, big dark brown eyes, short black hair, turquoise t-shirt and jeans, an adult's huge red and gold silk turban on his head", voice: 'kn+f4', pitch: 80 }, m: Part = { id: ma.id, name: 'ಅಮ್ಮ', look: 'a kind Indian mother in her late 20s, warm brown skin, black hair in a bun, small red bindi, small gold earrings, mustard-yellow saree with a green blouse', voice: 'kn+f2', pitch: 54 };
  const hall = 'the bright hall of an Indian home', yard = 'a sunny village street with tiled-roof houses and coconut palms', ids = film.scenes.flatMap((s) => s.shots.map((x) => x.id)), l: Partial<Cut>[] = [
    { act: 'ಅಜ್ಜನ ದೊಡ್ಡ ಪೇಟ ಹಾಕಿಕೊಂಡು ಚಿನ್ನು ಗತ್ತಿನಿಂದ ನಡೆದು ಬರುತ್ತಾನೆ', en: 'The boy stomps toward the camera in the huge turban', place: hall, who: [c.id], to: 'pout', cam: 'low', secs: 3 },
    { act: 'ಅಮ್ಮ ನೋಡಿ ಬೆಚ್ಚಿಬೀಳುತ್ತಾಳೆ', en: 'The mother sees him and gasps', place: hall, who: [m.id, c.id], to: 'wow', cam: 'mid', secs: 2.5, by: m.id, say: 'ಚಿನ್ನು! ಅದು ಅಜ್ಜನ ಪೇಟ!' },
    { act: 'ಅಮ್ಮ ಪೇಟ ಕೇಳುತ್ತಾಳೆ, ಚಿನ್ನು ಮುನಿಯುತ್ತಾನೆ', en: 'The mother points at the turban; the boy frowns and refuses', place: hall, who: [c.id, m.id], to: 'pout', cam: 'mid', secs: 2.5, by: c.id, say: 'ಬೇಡ! ಇದು ನಂದು!' },
    { act: 'ಚಿನ್ನು ನಗುತ್ತಾ ಓಡುತ್ತಾನೆ', en: 'The boy laughs and runs away', place: hall, who: [c.id, m.id], to: 'happy', cam: 'run', secs: 2 },
    { act: 'ಮನೆ ಮುಂದೆ ಚಿನ್ನು ಮುಂದೆ, ಅಮ್ಮ ಹಿಂದೆ ಓಡುತ್ತಾರೆ', en: 'The boy runs along the street, the mother runs after him', place: yard, who: [c.id, m.id], to: 'happy', cam: 'wide', secs: 3.5 },
    { act: 'ಚಿನ್ನು ನಿಂತು ಗತ್ತಿನಿಂದ ಬೆರಳು ಎತ್ತುತ್ತಾನೆ', en: 'The boy stops and proudly lifts one finger', place: yard, who: [c.id, m.id], to: 'proud', cam: 'low', secs: 2.5, by: c.id, say: 'ನಾನೇ ರಾಜ!' },
    { act: 'ಅಮ್ಮ ಹಿಂದೆಯೇ ಬಂದದ್ದು ಗೊತ್ತಾಗಿ ಚಿನ್ನು ಬೆಚ್ಚುತ್ತಾನೆ', en: 'The boy notices that his mother is right behind him; his eyes go wide', place: yard, who: [c.id, m.id], to: 'wow', cam: 'close', secs: 1.8 },
    { act: 'ಅಮ್ಮ ಚಿನ್ನುವನ್ನು ಮೇಲೆ ಎತ್ತುತ್ತಾಳೆ', en: 'The mother lifts the boy up; he kicks his feet and laughs', place: yard, who: [m.id, c.id], to: 'happy', cam: 'two', secs: 2.8 },
    { act: 'ಅಮ್ಮ ಕಚಗುಳಿ ಇಡುತ್ತಾಳೆ, ಚಿನ್ನು ಜೋರಾಗಿ ನಗುತ್ತಾನೆ', en: 'The mother kneels and tickles the boy; he bursts out laughing', place: yard, who: [m.id, c.id], to: 'happy', cam: 'two', secs: 2.8 },
    { act: 'ಇಬ್ಬರೂ ಕೆನ್ನೆಗೆ ಕೆನ್ನೆ ತಾಗಿಸಿ ಅಪ್ಪಿಕೊಳ್ಳುತ್ತಾರೆ', en: 'They hug cheek to cheek with closed smiling eyes', place: yard, who: [m.id, c.id], to: 'love', cam: 'two', secs: 3.5, by: m.id, say: 'ಸರಿ, ನೀನೇ ನಮ್ಮ ಮನೆಯ ರಾಜ!' }
  ]; return kit({ title: 'ಅಜ್ಜನ ಪೇಟ', music: 'comedy', film, cast: [c, m], cuts: l.map((x, i) => joined(cut({ ...x, shot: ids[i] }))) });
}
export const MOVES3: Record<string, string> = movesOf({ kind: 'man', ref: '' } as Parameters<typeof movesOf>[0]);
/** a stored list, made safe to use */
export function fixKits(l: any): Kit[] {
  const s = (v: any, d = '') => (typeof v === 'string' ? v : d), n = (v: any, d: number, a: number, b: number) => (Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d), of = (o: object, v: any, d: string) => (Object.hasOwn(o, v) ? v : d);
  return (Array.isArray(l) ? l : []).filter((k) => k && Array.isArray(k.cast) && Array.isArray(k.cuts)).map((k) => { const cast = k.cast.map((c: any): Part => ({ id: s(c.id) || uid(), name: s(c.name), look: s(c.look), voice: s(c.voice, 'kn+f2'), pitch: n(c.pitch, 50, 0, 99), kind: Object.hasOwn(PARTS, c.kind) || Object.hasOwn(ANIMALS, c.kind) ? c.kind : undefined })), has = (id: any) => cast.some((c: Part) => c.id === id); return { id: s(k.id) || uid(), title: s(k.title), look: of(LOOKS, k.look, 'soft'), aspect: ['16:9', '9:16', '1:1'].includes(k.aspect) ? k.aspect : '16:9', music: s(k.music, 'happy'), vol: n(k.vol, 40, 0, 100), subs: !!k.subs, mark: s(k.mark), film: k.film ? fix(k.film) : undefined, cast, cuts: k.cuts.map((c: any) => cut({ ...c, id: s(c.id) || uid(), act: s(c.act), en: s(c.en) || undefined, place: s(c.place), who: (Array.isArray(c.who) ? c.who : []).filter(has), from: of(FEEL, c.from, 'calm'), to: of(FEEL, c.to, 'calm'), cam: of(CAM, c.cam, 'mid'), secs: n(c.secs, 4, 1, 20), by: has(c.by) ? c.by : '', say: s(c.say), keep: c.keep !== false, shot: s(c.shot) || undefined, at: Object.hasOwn(PLACES, c.at) ? c.at : undefined, move: Object.hasOwn(MOVES3, c.move) ? c.move : undefined, was: c.was ? { who: s(c.was.who), to: s(c.was.to), cam: s(c.was.cam) } : undefined })) }; });
}

/* ---------- words for the AI apps ---------- */
const END = 'Original character design, not based on any existing film, game, channel or real person. No text, no logo, no watermark.', SHAPE = { '16:9': 'Wide 16:9 picture', '9:16': 'Vertical 9:16 picture', '1:1': 'Square 1:1 picture' };
const people = (k: Kit, c: Cut) => k.cast.filter((p) => c.who.includes(p.id)), told = (c: Cut) => c.en || (/[\u0c80-\u0cff]/.test(c.act) ? `(in Kannada) "${c.act}"` : c.act);
export const sheetWords = (k: Kit, p: Part) => `${LOOKS[k.look][1]}. Character reference sheet of one character: ${p.look}. The same character four times: full body from the front, three-quarter view, side view, and a large face with a happy smile. Same face, hair, clothes and colours each time. Plain light background. ${END}`;
export function pictureWords(k: Kit, c: Cut): string {
  const l = people(k, c); return `${LOOKS[k.look][1]}. ${SHAPE[k.aspect]}. ${CAM[c.cam][1]}. ${l.length ? `Characters: ${l.map((p, i) => `(${i + 1}) ${p.name ? `${p.name}: ` : ''}${p.look}`).join('; ')}. Use the attached reference pictures and keep every face, hairstyle and outfit exactly the same. ` : 'No people. '}Place: ${c.place || 'a simple bright place'}. The first moment of this action: ${told(c)}. ${l.length ? `Feeling: ${FEEL[c.from][1]}. ` : ''}${k.subs ? 'Keep the lowest part of the picture free of faces. ' : ''}${END}`;
}
export function motionWords(k: Kit, c: Cut): string {
  const by = k.cast.find((p) => p.id === c.by); return `Bring this picture to life as one unbroken ${Math.max(3, Math.ceil(c.secs))}-second shot. Action: ${told(c)}. ${c.who.length ? `The face changes from ${FEEL[c.from][1]} to ${FEEL[c.to][1]}, with blinking eyes and small natural movements; hair and cloth move softly. ` : ''}Camera: ${CAM[c.cam][2]}. ${c.say.trim() && by ? `${by.name || 'The character'} speaks a short line with matching lip movement. ` : 'Nobody speaks. '}Keep the same faces, clothes, place and light from beginning to end. No cuts, no extra people, no extra fingers, no text.`;
}
export const allWords = (k: Kit) => [k.title, `1. ಪಾತ್ರಗಳ ಚಿತ್ರ (ಮೊದಲು ಇವನ್ನು ಮಾಡಿ, ಪ್ರತಿ ದೃಶ್ಯಕ್ಕೂ ಜೊತೆಗೆ ಕೊಡಿ)`, ...k.cast.map((p) => `[${p.name}]\n${sheetWords(k, p)}`), '2. ದೃಶ್ಯಗಳು', ...k.cuts.map((c, i) => `ದೃಶ್ಯ ${i + 1}: ${c.act}\n\nಚಿತ್ರ:\n${pictureWords(k, c)}\n\nಚಲನೆ:\n${motionWords(k, c)}${c.say.trim() ? `\n\nಮಾತು: ${k.cast.find((p) => p.id === c.by)?.name || 'ನಿರೂಪಕ'}: ${c.say}` : ''}`)].join('\n\n----------\n\n');

/* ---------- pictures and clips become one video ---------- */
export const slot = (k: Kit, c: { id: string }, what = '') => `ac:${k.id}:${c.id}${what}`;
export interface Ready { cut: Cut; t: number; d: number; lead: number; clip?: Clip; video?: HTMLVideoElement; image?: ImageBitmap; long: number; url?: string; sound?: AudioBuffer; /** made by the studio: the 3D film and the second in it */ film?: { stage?: Awaited<ReturnType<typeof stage>>; at: number } }
export async function openVideo(b: Blob): Promise<{ v: HTMLVideoElement; url: string }> {
  const v = document.createElement('video'), url = URL.createObjectURL(b); v.muted = true; v.playsInline = true; v.preload = 'auto';
  try { await new Promise<void>((ok, no) => { const w = setTimeout(() => no(new Error('clip')), 20000); v.onloadeddata = () => { clearTimeout(w); ok(); }; v.onerror = () => { clearTimeout(w); no(new Error('clip')); }; v.src = url; }); if (!Number.isFinite(v.duration)) { await seek(v, 1e7); } if (!v.videoWidth || !Number.isFinite(v.duration)) throw new Error('clip'); return { v, url }; } catch { URL.revokeObjectURL(url); throw new Error('clip'); }
}
export const seek = (v: HTMLVideoElement, t: number) => new Promise<void>((ok) => { if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return ok(); const w = setTimeout(done, 5000); function done() { clearTimeout(w); v.onseeked = null; ok(); } v.onseeked = done; v.currentTime = t; });
/** everything that was added, with its place in time; the studio films the shots without a picture itself */
export async function prepare(k: Kit, t: Tools, say: (s: string) => void, halted: () => boolean): Promise<Ready[]> {
  const l: Ready[] = []; let at = 0; const use = k.cuts; if (use.some((c) => c.say.trim() && !c.own)) { say('ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…'); await t.loadVoice(); }
  try {
    for (const c of use) {
      if (halted()) throw new Error('stop'); say(`ದೃಶ್ಯ ${k.cuts.indexOf(c) + 1} ತೆರೆಯುತ್ತಿದೆ…`); const b = c.got ? await t.getPic(slot(k, c)) : undefined; const r: Ready = { cut: c, t: at, d: 0, lead: 0.35, long: 0 }; l.push(r);
      if (!b) r.film = { at: 0 }; else if (c.got === 'video') { const o = await openVideo(b).catch(() => { throw new Error(`clip:${k.cuts.indexOf(c) + 1}`); }); r.video = o.v; r.url = o.url; r.long = o.v.duration; if (c.keep) r.sound = await b.arrayBuffer().then((a) => new OfflineAudioContext(2, 1, 44100).decodeAudioData(a)).catch(() => undefined); /* many clips have no sound */ } else r.image = await createImageBitmap(b);
      if (c.own) { const o = await t.getPic(slot(k, c, ':v')); if (o) r.clip = await t.EL.toClip(o); } else if (c.say.trim()) { const p = k.cast.find((x) => x.id === c.by), v = p?.voice || 'kn+f2'; r.clip = await t.speak(c.say, t.isKannada(c.say) ? v : v.replace('kn', 'en'), p?.pitch ?? 50, 135); if (!r.clip?.data.length) r.clip = undefined; }
      if (r.film) continue; r.d = Math.max(r.video ? Math.min(r.long, 20) : c.secs, r.clip ? r.lead + r.clip.data.length / r.clip.sr + 0.3 : 0); at += r.d;
    }
    const own = l.filter((r) => r.film); if (own.length) { if (halted()) throw new Error('stop'); const f = filmed(k, own, t.envelope), s = await stage(f, say); own.forEach((r, i) => { const it = f.line.items[i]; r.film = { stage: s, at: it.t }; r.d = it.d; r.lead = it.lead; }); at = 0; for (const r of l) { r.t = at; at += r.d; } }
  } catch (e) { release(l); throw e; } return l;
}
export const release = (l: Ready[]) => { l.find((r) => r.film?.stage)?.film!.stage!.dispose(); for (const r of l) { if (r.url) { r.video!.removeAttribute('src'); r.video!.load(); URL.revokeObjectURL(r.url); } r.image?.close(); } };
export const lengthOf = (l: Ready[]) => l.reduce((a, r) => a + r.d, 0);
export async function soundOf(k: Kit, l: Ready[], t: Tools): Promise<AudioBuffer> {
  const mood: Record<string, string> = { smile: 'happy', proud: 'happy', naughty: 'happy', love: 'happy', pout: 'sad' }, base = await filmMix(t, { total: lengthOf(l), spans: [], items: l.map((r) => ({ t: r.t, d: r.d, lead: r.lead, clip: r.clip, beat: { emo: mood[r.cut.to] || r.cut.to } })) }, { music: k.music, musicVol: k.vol / 100, sfx: false }); if (!l.some((r) => r.sound)) return master(base, GOALS.web[1]);
  const x = new OfflineAudioContext(2, base.length, base.sampleRate), put = (b: AudioBuffer, at: number, g: number, end: number) => { const s = x.createBufferSource(), a = x.createGain(); s.buffer = b; a.gain.setValueAtTime(g, at); a.gain.setValueAtTime(g, Math.max(at, end - 0.08)); a.gain.linearRampToValueAtTime(0, end); s.connect(a).connect(x.destination); s.start(at); s.stop(end); };
  put(base, 0, 0.8, base.duration); for (const r of l) if (r.sound) put(r.sound, r.t, r.clip ? 0.3 : 0.8, r.t + Math.min(r.d, r.sound.duration)); return master(await x.startRendering(), GOALS.web[1]);
}
/** still pictures get a slow movement of the camera, clips play as they are */
export async function drawAt(k: Kit, l: Ready[], t: number, cv: HTMLCanvasElement): Promise<HTMLCanvasElement> {
  const g = cv.getContext('2d')!, W = cv.width, H = cv.height, r = l.find((x) => t < x.t + x.d) || l[l.length - 1], u = Math.max(0, Math.min(1, (t - r.t) / r.d)); let src: CanvasImageSource, w: number, h: number, zoom = 1, px = 0.5;
  if (r.film) { src = await r.film.stage!.frame(r.film.at + Math.min(t - r.t, r.d - 0.001), W, H, true); w = W; h = H; } else if (r.video) { await seek(r.video, Math.min(t - r.t, Math.max(0, r.long - 0.05))); src = r.video; w = r.video.videoWidth; h = r.video.videoHeight; } else { src = r.image!; w = r.image!.width; h = r.image!.height; zoom = r.cut.cam === 'wide' || r.cut.cam === 'run' ? 1.12 : 1.02 + 0.1 * u; if (r.cut.cam === 'wide' || r.cut.cam === 'run') px = 0.1 + 0.8 * u; else if (r.cut.cam === 'two') px = 0.35 + 0.3 * u; }
  const s = Math.max(W / w, H / h) * zoom, dw = w * s, dh = h * s; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(src, (W - dw) * px, (H - dh) * 0.45, dw, dh); const q = Math.min(W, H);
  if (k.subs && r.cut.say.trim() && t - r.t >= r.lead - 0.15) {
    const z = q * 0.058, max = W * 0.86, rows: string[] = []; g.font = `800 ${z}px "Baloo Tamma 2","Noto Sans Kannada",sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round'; let row = ''; for (const x of r.cut.say.trim().split(/\s+/)) { const n = row ? `${row} ${x}` : x; if (row && g.measureText(n).width > max) { rows.push(row); row = x; } else row = n; } rows.push(row);
    rows.forEach((x, i) => { const y = H * (H > W ? 0.84 : 0.93) - (rows.length - 1 - i) * z * 1.25; g.lineWidth = z * 0.24; g.strokeStyle = '#1a0c22'; g.strokeText(x, W / 2, y); g.fillStyle = '#fff'; g.fillText(x, W / 2, y); });
  }
  if (k.mark.trim()) { g.font = `600 ${q * 0.03}px "Noto Sans Kannada",sans-serif`; g.textAlign = 'right'; g.fillStyle = '#ffffffb8'; g.shadowColor = '#0009'; g.shadowBlur = q * 0.008; g.fillText(k.mark.trim(), W - q * 0.025, H - q * 0.022); g.shadowBlur = 0; }
  return cv;
}
