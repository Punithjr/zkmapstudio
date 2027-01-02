// A long film of pictures: a story of ten minutes or more, a picture for every moment, a slow camera over each of them,
// with the voices, music and sounds of the 3D films. Every picture and every finished scene is kept, so work goes on where it stopped.
import { epic } from './epic';
import * as F from './film';
import type { Actor, Film, Item, Line } from './film';
import { overlay } from './filmstage';
import * as G from './gemini';
import { filmSound, lineOf, run, voices, type Clips, type Job, type Made } from './make3d';
import { toText } from './pages/StoryAI';
import { shown } from './shown';
import type { Tools } from './studio';

/** seconds a film has at least */
export const LEAST = 600, /** words for a second of film, with some to spare */ WORDS = 1.5;
export interface Cell { id: string; scene: string; /** the lines it is shown for */ shots: string[]; words: string; /** the same with one person: the small engine on this device spoils small faces, and AI Horde likes to add a third to two. Gone once the person wrote own words */ solo?: string; seed: number; /** changes with every new picture */ pic?: string; /** to be made again; shown until the new one is there */ old?: boolean; /** the picture is a square, made on this device */ sq?: boolean }
export interface Book { film: Film; cells: Cell[]; look: string; /** length with the real voices */ secs: number }

/* ---------- keeping it ---------- */
const K = 'zkmap-long-v1';
export const slot = (b: Book, c: Cell) => `long:${b.film.id}:${c.id}`;
export function load(): Book | null { try { const b = JSON.parse(localStorage.getItem(K) || 'null'); if (!b?.film?.scenes?.length || !Array.isArray(b.cells)) return null; return { ...b, film: F.fix(b.film) }; } catch { return null; } }
export function keep(b: Book) { try { localStorage.setItem(K, JSON.stringify(b)); return true; } catch { return false; } }
export async function drop(b: Book, t: Tools) { for (const c of b.cells) await t.delPic(slot(b, c)).catch(() => {}); localStorage.removeItem(K); }

/* ---------- the story ---------- */
/** the film as it is told with pictures: no 3D effects on the glass, everybody in it stays the same person */
const told = (f: Film, title = f.title): Film => ({ ...f, id: `long-${F.shot().id}`, title, four: 'none', cards: undefined, reel: undefined, art: undefined, subs: true });
export const readyFilm = () => told(epic({ lang: 'kn', level: 3 }));
export function fromText(text: string, t: Tools): Film { const s = t.read(text); if (!s?.scenes?.length) throw new Error('story'); return told(F.fromStory(s)); }
const MOST = 8, PLACE = 'village, forest, home, palace, river, field, hill, city, school, temple, beach';
/** Gemini writes one part after the other, until the story is long enough */
export async function write(idea: string, t: Tools, say: (s: string, p: number) => void, signal: AbortSignal): Promise<string> {
  let out = '', gist = '', secs = 0; for (let n = 1; n <= MOST; n++) {
    const last = n > 1 && secs * n / (n - 1) >= LEAST * 1.05; say(`Gemini ಕಥೆಯ ಭಾಗ ${n} ಬರೆಯುತ್ತಿದೆ…`, Math.min(0.9, secs / LEAST));
    const s = await G.write(`Write part ${n} of a long animated family film in simple, natural spoken Kannada (Kannada script). The whole film lasts more than ten minutes and is written in several parts.
The idea: ${idea.trim() || 'an original story from a Karnataka village'}
${out ? `The story so far:\n${gist}\nGo on exactly from there, with the same people and the same names. Do not repeat anything.` : 'Begin the story. Introduce the people: when somebody first appears, the narration says the name and what they are, for example "ರಾಮಣ್ಣ ಎಂಬ ರೈತ".'}
${last ? 'This is the last part: bring the story to a satisfying end.' : 'Do not end the story in this part.'}
Exactly 6 scenes with 6 or 7 lines each. Each line has 10 to 18 words. Mix narration and dialogue; for narration the speaker is "ನಿರೂಪಕ". In the first narration of every scene name the place (one of: ${PLACE}, said in Kannada) and who is there. At most 5 speaking people in the whole film. Suitable for families, original, no real people.
Answer only with JSON: {"title": string, "description": what happened in this part in three sentences, "scenes": [{"place": string, "lines": [{"speaker": string, "text": string}]}]}`, signal);
    const text = toText(s); out = out ? `${out}\n\n${text.split('\n\n').slice(1).join('\n\n')}` : text; gist += `${n}. ${s.description}\n`; gist = gist.slice(-2400); secs = F.timeline(fromText(out, t)).total; if (last && secs >= LEAST) break;
  } return out;
}

/* ---------- what each picture shows ---------- */
const PLACES: Record<string, string> = { village: 'a Karnataka village street with tiled-roof houses and palms', forest: 'a dense green forest', home: 'inside a traditional Karnataka house', palace: 'a grand Indian palace hall', river: 'a riverbank with green hills', field: 'a green paddy field', hill: 'a rocky mountain', city: 'an Indian city street', school: 'in front of an Indian village school', temple: 'the courtyard of a South Indian stone temple', beach: 'a beach with palms', command: 'an army control room', space: 'a space station', hall: 'a modern Indian living room', kitchen: 'an Indian kitchen', battle: 'a dusty battlefield with banners', fort: 'a stone fort with high walls', workshop: 'an Indian blacksmith workshop', hearth: 'a village kitchen with a clay stove', market: 'a busy Indian market', lab: 'a science laboratory', digital: 'a glowing digital world', wedding: 'a decorated Indian wedding stage', hospital: 'an Indian hospital ward', police: 'an Indian police station', court: 'an Indian courtroom', haunted: 'an old abandoned house', graveyard: 'a misty graveyard', kailasa: 'snowy Mount Kailash', heaven: 'a heavenly palace above the clouds', patala: 'a glowing underground cave', ashrama: 'a forest hermitage with thatched huts' };
const TIME: Record<string, string> = { morning: 'early morning light', day: 'daylight', evening: 'golden sunset light', night: 'moonlit night' }, SKY: Record<string, string> = { rain: 'heavy rain', storm: 'thunderstorm', wind: 'strong wind', fog: 'fog', snow: 'falling snow' }, MOOD: Record<string, string> = { happy: 'smiling', sad: 'sad', angry: 'angry', scared: 'frightened', wow: 'surprised' };
const ACT: Record<string, string> = { walk: 'walking', run: 'running', jump: 'jumping', sleep: 'sleeping', dance: 'dancing', cheer: 'cheering', clap: 'clapping', namaste: 'hands joined in namaste', sword: 'holding a sword', bow: 'aiming a bow', spear: 'holding a spear', ride: 'riding', eat: 'eating', cry: 'crying', laugh: 'laughing', sit: 'sitting', raise: 'one hand raised' };
const COLS: [string, number, number, number][] = [['red', 200, 45, 45], ['dark red', 115, 22, 35], ['blue', 45, 90, 180], ['dark blue', 30, 40, 90], ['orange', 225, 125, 35], ['green', 40, 125, 75], ['purple', 95, 40, 140], ['pink', 214, 70, 140], ['teal', 20, 130, 145], ['brown', 125, 80, 45], ['white', 240, 238, 230], ['black', 25, 24, 26], ['yellow', 235, 190, 60], ['grey', 140, 140, 140], ['cream', 226, 212, 178]];
const colour = (h = '#ffffff') => { const n = parseInt(h.slice(1), 16), a = [n >> 16, (n >> 8) & 255, n & 255]; return COLS.map((c): [string, number] => [c[0], (c[1] - a[0]) ** 2 + (c[2] - a[1]) ** 2 + (c[3] - a[2]) ** 2]).sort((x, y) => x[1] - y[1])[0][0]; };
const WEAR: Record<string, [string, string]> = { panche: ['shirt', 'shirt and white dhoti'], raitha: ['shirt', 'shirt and dhoti'], divya: ['kurta', 'silk tunic'], kurta: ['kurta', 'kurta'], saree: ['saree', 'saree'], langa: ['langa', 'half-saree'], frock: ['frock', 'frock'], jeans: ['shirt', 'shirt'], school: ['', 'white school shirt'], tee: ['tee', 't-shirt'], officer: ['officer', 'military uniform'], suit: ['suit', 'suit'], kameez: ['kameez', 'salwar kameez'] };
/** the same words for the same person in every picture; fewer when two are in it */
export function person(a: Actor, short = false): string {
  if (a.kind === 'animal' || !a.spec) return `${/^[aeiou]/.test(a.ref) ? 'an' : 'a'} ${a.ref.replace(/bird$/, '')}`;
  const s = a.spec, f = s.sex > 0.5, n = Math.round(s.age), who = n < 15 ? `a ${n}-year-old Indian ${f ? 'girl' : 'boy'}` : n > 64 ? `an old Indian ${f ? 'woman' : 'man'}` : n < 30 ? `a young Indian ${f ? 'woman' : 'man'}` : `an Indian ${f ? 'woman' : 'man'} in ${f ? 'her' : 'his'} ${Math.floor(n / 10) * 10}s`, grey = n > 64 || parseInt((s.hairColor || '#000').slice(1, 3), 16) > 120, w = WEAR[s.outfit] || ['', ''], c = s.cloth?.[w[0]]?.color;
  const hair = s.hair === 'none' ? 'bald' : s.hair === 'bun' ? `${grey ? 'grey ' : ''}hair in a bun` : s.hair === 'braid01' ? 'long black braid' : s.hair === 'long01' ? 'long black hair' : s.hair === 'afro01' ? 'wild curly hair' : grey ? 'grey hair' : '', face = s.beard === 'beard2' ? 'long beard' : s.beard === 'beard1' ? 'beard' : /tache/.test(s.beard) && !f ? 'moustache' : '';
  const top = a.hat === 'crown' ? 'large gold crown on the head' : s.extras?.includes('turban') ? `${s.cloth?.turban ? colour(s.cloth.turban.color) : 'white'} turban` : '', wear = w[1] ? `${c ? `${colour(c)} ` : ''}${w[1]}` : '';
  const royal = a.hat === 'crown' ? (f ? (n < 30 ? 'princess' : 'queen') : n < 30 ? 'prince' : 'king') : ''; const look = [face, short && top ? '' : hair].filter(Boolean).join(' and '); return `${royal ? `${n < 30 ? 'a young' : 'an'} Indian ${royal}${n < 30 ? '' : `, ${f ? 'woman' : 'man'} in ${f ? 'her' : 'his'} ${Math.floor(n / 10) * 10}s`}` : who}${look ? ` with ${look}` : ''} wearing ${[top && `${/^[aeiou]/.test(top) ? 'an' : 'a'} ${top}`, wear].filter(Boolean).join(' and ') || 'simple clothes'}`;
}
/** an animal as this moment tells of it: a young one, its mother, or both */
const CALF: Record<string, string> = { dog: 'puppy', cat: 'kitten', lion: 'lion cub', tiger: 'tiger cub', bear: 'bear cub', cow: 'calf', hen: 'chick' };
function animal(a: Actor, text: string, all: string): string {
  const n = a.name.replace(/[ು]$/, ''), plain = person(a), ref = a.ref.replace(/bird$/, ''), baby = `a cute small ${CALF[a.ref] || `baby ${ref}`}`, young = new RegExp(`${n}[^\\s]* ಮರಿ|ಮರಿ ${n}`), dam = `a big mother ${ref}`; if (!young.test(all)) return plain;
  if (new RegExp(`(ತಾಯಿ|ಅಮ್ಮ|ದೊಡ್ಡ) ${n}`).test(text)) return young.test(text.replace(new RegExp(`(ತಾಯಿ|ಅಮ್ಮ) ${n}`, 'g'), '')) ? `${baby} next to ${dam}` : dam; return young.test(text) && /(ಅಮ್ಮನ|ತಾಯಿಯ)[^.]*(ಸೇರಿ|ಅಪ್ಪಿ|ಸಿಕ್ಕ|ಕಂಡ)/.test(text) ? `${baby} next to ${dam}` : baby;
}
/** one person with one animal: said so plainly, as AI Horde draws everybody twice otherwise (see ALONE in imagine.ts) */
const pair = (who: Actor[], say: (a: Actor) => string) => (who.length === 2 && who.some((a) => a.kind === 'animal') && who.some((a) => a.kind !== 'animal') ? [...who].sort((a, b) => +(a.kind === 'animal') - +(b.kind === 'animal')).map((a) => say(a).replace(/^an? /, 'only one ')).join(' beside ') : who.map(say).join(' next to '));
/** what is asked from a service for this picture */
export const wordsFor = (c: Cell, service: string) => ((service === 'self' || service === 'horde') && c.solo) || c.words;
/** lines are put together until a picture has been there long enough; talk between two shows both */
export function cellsOf(f: Film, l: Line, every: number): Cell[] {
  const out: Cell[] = [], all = f.scenes.flatMap((s) => s.shots.map((q) => q.text)).join(' '); f.scenes.forEach((s, si) => {
    const its = l.items.filter((i) => i.si === si), groups: Item[][] = []; let sum = 0; for (const i of its) { const g = groups[groups.length - 1]; if (!g || sum >= every - i.d * 0.4) { groups.push([i]); sum = i.d; } else { g.push(i); sum += i.d; } } const tail = groups[groups.length - 1]; if (groups.length > 1 && tail.reduce((a, i) => a + i.d, 0) < every * 0.4) { groups.pop(); groups[groups.length - 1].push(...tail); }
    groups.forEach((g, n) => {
      const talk = [...new Set(g.map((i) => i.shot.who).filter(Boolean))], text = g.map((i) => i.shot.text).join(' '), named = s.on.map((o) => f.cast.find((c) => c.id === o.id)!).filter((a) => a && a.name.length > 1 && text.includes(a.name.slice(0, -1))).map((a) => a.id), busy = s.on.map((o) => o.id).filter((id) => g.some((i) => ACT[i.shot.acts[id]?.move])), found = [...new Set([...talk, ...named, ...busy])], ids = (found.length || !n ? found : s.on.map((o) => o.id).slice(n % s.on.length || 0)).slice(0, found.length ? 2 : 1), kindOf = (id: string) => f.cast.find((c) => c.id === id)?.kind, upTo = groups.slice(0, n + 1).flat().map((i) => i.shot.text).join(' '), near = ids.length === 1 && kindOf(ids[0]) === 'man' ? s.on.map((o) => o.id).find((id) => kindOf(id) === 'animal' && upTo.includes(f.cast.find((c) => c.id === id)!.name.slice(0, -1))) : undefined; if (near) ids.push(near); /* the animal somebody has met stays with them */ const who = ids.map((id) => f.cast.find((c) => c.id === id)).filter(Boolean) as Actor[];
      const move = who.length ? ACT[g.map((i) => i.shot.acts[who[0].id]?.move).find((m) => m && ACT[m]) || ''] : '', mood = MOOD[g.find((i) => i.shot.who === ids[0] && MOOD[i.shot.emo])?.shot.emo || ''], place = `${PLACES[s.place] || s.place}, ${TIME[s.time] || 'daylight'}${SKY[s.weather] ? `, ${SKY[s.weather]}` : ''}`;
      const group = (who: Actor[]) => (who.length ? `${who.filter((a) => a.kind === 'man').length > 1 ? 'two people, ' : ''}${pair(who, (a) => (a.kind === 'animal' ? animal(a, text, all) : person(a, who.length > 1)))}${[mood, move].filter(Boolean).map((x) => `, ${x}`).join('')}` : 'scenery without people'), word = (who: Actor[]) => { const people = group(who); return f.cast[0]?.id === 'P01' ? `${people}. ${place}` /* the ready film says itself what everybody does */ : shown(text, `${people}. ${place}`); }; out.push({ id: F.shot().id, scene: s.id, shots: g.map((i) => i.shot.id), words: word(who), solo: word(who.filter((a, i) => a.kind === 'animal' ? who.findIndex((q) => q.kind === 'animal') === i : who.findIndex((q) => q.kind === 'man') === i)), seed: 1000 + (out.length * 7919) % 900000 });
    });
  }); return out;
}

/* ---------- long enough ---------- */
/** makes the voices, so that the length is the true one, and lets every line stay a little longer when a short while is missing */
export async function measure(f: Film, t: Tools, clips: Clips, say: (s: string, p: number) => void, halted: () => boolean): Promise<{ film: Film; line: Line }> {
  const plain = { ...f, scenes: f.scenes.map((s) => ({ ...s, shots: s.shots.map((q) => ({ ...q, secs: 0 })) })) }; await voices(plain, t, clips, say, halted); const l = lineOf(plain, clips), need = LEAST + 4 - l.total; if (need <= 0) return { film: plain, line: l };
  const part = Math.min(0.3, need / l.total), d = new Map(l.items.map((i) => [i.shot.id, i.d])), film = { ...plain, scenes: plain.scenes.map((s) => ({ ...s, shots: s.shots.map((q) => ({ ...q, secs: +(d.get(q.id)! * (1 + part)).toFixed(2) })) })) }; return { film, line: lineOf(film, clips) };
}

/* ---------- the pictures become a video ---------- */
const soft = (x: number) => x * x * (3 - 2 * x), SOFT = 0.7;
/** a slow camera: nearer or away, and along the longer side. A square in a wide film shows its upper part, where the faces are */
export function glide(c: CanvasRenderingContext2D, b: ImageBitmap, u: number, n: number, W: number, H: number, sq?: boolean) {
  const k = soft(Math.max(0, Math.min(1, u))), z = n % 2 ? 1.14 - 0.11 * k : 1.03 + 0.11 * k, s = Math.max(W / b.width, H / b.height) * z, w = b.width * s, h = b.height * s, side = [0.35, 0.65, 0.5][n % 3], x = side + (1 - 2 * side) * k, y = sq && H < W ? (n % 2 ? 0.02 + 0.12 * k : 0.14 - 0.12 * k) : 0.5; c.drawImage(b, -(w - W) * x, -(h - H) * y, w, h);
}
/** one scene, or a whole film, of pictures */
export function stillMp4(book: Book) {
  return (f0: Film, j: Job, clips: Clips = new Map()): Promise<Made> => {
    const f: Film = { ...f0, aspect: j.shape as Film['aspect'] }, seen = new Map<string, ImageBitmap>();
    return run(j, async (W, H) => {
      await voices(f, j.tools, clips, j.say, j.halted); const l = lineOf(f, clips, j.tools.envelope); j.say('ಸಂಗೀತ ಸೇರಿಸಲಾಗುತ್ತಿದೆ…', 0.001); const audio = await filmSound(f, l, j.tools); await document.fonts.load('800 40px "Baloo Tamma 2"', 'ಅ').catch(() => {}); await document.fonts.ready;
      const here = new Set(l.items.map((i) => i.shot.id)), cells = book.cells.map((c, n) => ({ c, n })).filter(({ c }) => c.shots.some((s) => here.has(s))).map(({ c, n }) => { const its = l.items.filter((i) => c.shots.includes(i.shot.id)); return { c, n, a: its[0].t, b: its[its.length - 1].t + its[its.length - 1].d }; });
      for (const { c } of cells) { const b = c.pic && await j.tools.getPic(slot(book, c)).catch(() => undefined); if (!b) throw new Error('pics'); seen.set(c.id, await createImageBitmap(b)); }
      const o = document.createElement('canvas'); o.width = W; o.height = H; const x = o.getContext('2d', { alpha: false })!; x.imageSmoothingQuality = 'high'; const draw = (i: number, t: number) => { const q = cells[i]; glide(x, seen.get(q.c.id)!, (t - q.a + SOFT) / (q.b - q.a + 2 * SOFT), q.n, W, H, q.c.sq); };
      return { total: l.total, audio, max: 16384, bits: Math.round(W * H * j.fps * 0.085), frame: async (t) => { let i = cells.findIndex((q) => t < q.b); if (i < 0) i = cells.length - 1; draw(i, t); const m = t - cells[i].a; if (i && m < SOFT) { x.save(); x.globalAlpha = 1 - soft(m / SOFT); draw(i - 1, t); x.restore(); } let it = l.items[0]; for (const q of l.items) if (q.t <= t) it = q; overlay(x, f, l, it, t, W, H); return o; } };
    }, () => { for (const b of seen.values()) b.close(); });
  };
}
/** a smaller file of the picture, as large as the video can use */
export async function pack(b: Blob): Promise<Blob> { const m = await createImageBitmap(b), c = document.createElement('canvas'); c.width = m.width; c.height = m.height; c.getContext('2d')!.drawImage(m, 0, 0); m.close(); return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('room'))), 'image/jpeg', 0.9)); }
