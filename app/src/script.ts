// A sentence becomes a movement: "ಓಡಿ ಬಂದು ಎರಡು ಬಾರಿ ಜಿಗಿದು ಬಲಕ್ಕೆ ತಿರುಗಿ ಕೈ ಬೀಸಿದನು" gives run, two jumps, a turn and a wave, one after the other.
import { movesOf, type Actor } from './film';
import { block, sayLong, total, type Block, type FaceKey, type Motion, type PlaceKey, type Say } from './motion';
import { uid } from './people';
import { ONCE } from './powers';
import { BEAT } from './sounds';
import { DO } from './told';

/** plain movements; Kannada words also in their linking forms (ಓಡಿ, ಜಿಗಿದು), which a story sentence does not have */
const WORDS: [string, RegExp][] = [
  ['turn', /ತಿರುಗಿ|ತಿರುಗು|\bturn(s|ed|ing)?\b/i], ['come', /ಬಂದ|ಬಂದು|ಬರು|ಬರಲಿ|\b(come|comes|came|coming|arrives?|arrived)\b/i], ['go', /ಹೋಗಿ|ಹೋಗು|ಹೋದ|\b(go|goes|went|going|leaves?)\b/i],
  ['run', /ಓಡಿ|ಓಡು|ಓಡುತ್ತ|ಓಟ|\b(run|runs|ran|running)\b/i], ['walk', /ನಡೆದು|ನಡೆದ|ನಡೆಯು|ನಡೆಯಲಿ|ನಡಿಗೆ|ನಡೆ(?=[\s,.]|$)|(\S+ )ಹೆಜ್ಜೆ( ಇಟ್ಟು| ಇಟ್ಟ| ಹಾಕಿ)?(?! ನಡೆ)|\b(walk|walks|walked|walking|takes? (\w+ )?steps?)\b/i],
  ['jump', /ಜಿಗಿ|ನೆಗೆದು?|ಹಾರಿ(?!ಸಿ)|\b(jump|leap|hop)(s|ed|ing)?\b/i], ['stand', /ನಿಂತು|ನಿಂತ|ನಿಲ್ಲು|ನಿಲ್ಲಲಿ|ಕಾದು|\b(stand|stands|stood|stops?|stopped|waits?|waited)\b/i],
  ['floor', /ನೆಲದ ?ಮೇಲೆ (ಕುಳಿತ|ಕೂತ|ಕುಳಿತು|ಕೂತು|ಕೂರು|ಕುಳಿತುಕೊ)|ಚಕ್ಕಳಮಕ್ಕಳ|\b(sit|sits|sat) on the (floor|ground)\b/i], ['sit', /ಕುಳಿತ|ಕೂತ|ಕೂರು|ಕುಳಿತು|\b(sit|sits|sat|sitting)\b/i], ['sleep', /ಮಲಗಿ|ಮಲಗು|ನಿದ್ದೆ|\b(sleep|sleeps|slept|lies down|lay down)\b/i],
  ['dance', /ಕುಣಿ|ನೃತ್ಯ|ಡ್ಯಾನ್ಸ್|\bdanc(e|es|ed|ing)\b/i], ['wave', /ಕೈ ?(ಬೀಸಿ|ಬೀಸು|ಆಡಿಸಿ)|ಟಾಟಾ|\bwav(e|es|ed|ing)\b/i], ['namaste', /ನಮಸ್ಕಾರ( ಮಾಡಿ)?|ನಮಸ್ಕರಿಸ|ಕೈ ?ಮುಗಿ|\b(namaste|greets?|greeted|bows?|bowed)\b/i],
  ['point', /(ಬೆರಳು|ಕೈ) ?(\S+ )?ತೋರಿಸ|\bpoint(s|ed|ing)?\b/i], ['idea', /ಐಡಿಯಾ|\bidea\b/i], ['think', /ಯೋಚಿಸ|ಯೋಚನೆ ಮಾಡಿ|ಆಲೋಚಿಸ|\bthink(s|ing)?\b|\bthought\b/i], ['laugh', /ನಕ್ಕು|ನಕ್ಕ|ನಗು(?!ತ್ತ)|\blaugh(s|ed|ing)?\b/i],
  ['cry', /ಅತ್ತು|ಅತ್ತ(?=ನು|ಳು|ರು|\s|$)|ಅಳು(?!ತ್ತ)|\b(cry|cries|cried)\b/i], ['talk', /ಮಾತ(ನಾಡಿ|ಾಡಿ|ನಾಡು|ಾಡು)|\b(talk|speak)(s|ed|ing)?\b|\bspoke\b/i], ['eat', /ತಿಂದು|ತಿಂದ|ತಿನ್ನು|ಊಟ ಮಾಡಿ|\b(eat|eats|ate|eating)\b/i],
  ['punch', /ಗುದ್ದಿ|ಗುದ್ದು|ಗುದ್ದಿದ|ಹೊಡೆದು|ಹೊಡೆದ|\b(punch|hit)(es|s|ed|ing)?\b/i], ['sword', /ಕತ್ತಿ\S*( ಬೀಸಿ| ತಿರುಗಿಸಿ| ಝಳಪಿಸಿ)?|\bsword\b/i], ['bow', /(ಬಾಣ|ಬಿಲ್ಲು)\S*( ಬಿಟ್ಟು?| ಹೂಡಿ)?|\barrows?\b/i], ['spear', /ಈಟಿ\S*( ಎಸೆದು?)?|\bspear\b/i],
  ['clap', /ಚಪ್ಪಾಳೆ( ತಟ್ಟಿ| ಹೊಡೆದು?)?|\bclap(s|ped|ping)?\b/i], ['salute', /ಸೆಲ್ಯೂಟ್( ಹೊಡೆದು?| ಮಾಡಿ)?|\bsalut(e|es|ed)\b/i], ['cheer', /ಜಯಕಾರ|ಸಂಭ್ರಮಿಸ|\bcheer(s|ed|ing)?\b/i], ['drum', /ಡೋಲು\S*( ಬಾರಿಸಿ| ಹೊಡೆದು?)?|\bdrum(s|med)?\b/i], ['read', /ಓದಿ|ಓದು|\breads?\b/i], ['sweep', /ಗುಡಿಸ|\bsweeps?\b|\bswept\b/i],
  ['dig', /ಅಗೆದು|ಅಗೆದ|\bdigs?\b/i], ['crawl', /ಅಂಬೆಗಾಲ\S*|ತೆವಳಿ|\bcrawl(s|ed|ing)?\b/i], ['faint', /ಕುಸಿದು( ?ಬಿದ್ದು?)?|ಬಿದ್ದು|ಬಿದ್ದ|\b(fell|falls|faints?|fainted|collapses?)\b/i], ['sad', /ತಲೆ ?ತಗ್ಗಿಸ|\bhangs? (his|her) head\b/i],
  ['fly', /ಹಾರಾಡ|ರೆಕ್ಕೆ ?ಬಡಿ|\b(fly|flies|flew|flying)\b/i], ['spell', /ಮಂತ್ರ(?!ಿ)\S* ?(ಹಾಕಿ|ಪ್ರಯೋಗ)/], ['blaze', /ಬೆಂಕಿ\S* ?(ಎಸೆ|ಉಗುಳಿ|ಬಿಟ್ಟು)/], ['bolt', /ಮಿಂಚು?\S* ?(ಎಸೆ|ಹೊಡೆ|ಬಿಟ್ಟು)/], ['soar', /ಆಕಾಶ\S* ?(ಹಾರಿ|ಹಾರು|ನೆಗೆ)/]
];
const FACE: [string, RegExp][] = [['smile', /ನಗುತ್ತ|ಸಂತೋಷ|ಖುಷಿ|\b(smil|happ)/i], ['angry', /ಕೋಪ|ಸಿಟ್ಟ|\bangr(y|ily)/i], ['sad', /ದುಃಖ|ಬೇಸರ|ಅಳುತ್ತ|\bsad(ly)?\b/i], ['fear', /ಭಯ|ಹೆದರಿ|ಗಾಬರಿ|\b(scared|afraid|fearful)/i], ['surprise', /ಆಶ್ಚರ್ಯ|ಅಚ್ಚರಿ|ಬೆರಗ|\bsurpris/i]];
const MANY: [number, RegExp][] = [[2, /ಎರಡು|\b(two|twice)\b/i], [3, /ಮೂರು|\b(three|thrice)\b/i], [4, /ನಾಲ್ಕು|\bfour\b/i], [5, /ಐದು|\bfive\b/i], [6, /ಆರು(?=\s)|\bsix\b/i], [7, /ಏಳು(?=\s)|\bseven\b/i], [8, /ಎಂಟು|\beight\b/i], [10, /ಹತ್ತು(?=\s)|\bten\b/i], [1, /ಒಂದು|ಒಮ್ಮೆ|\b(one|once)\b/i]];
const digits = (s: string) => s.replace(/[೦-೯]/g, (c) => String(c.charCodeAt(0) - 0xce6));
const number = (s: string) => { const d = s.match(/\d+(\.\d+)?/); return d ? +d[0] : MANY.find(([, r]) => r.test(s))?.[0]; };
/** the number that stands before a word such as "times" or "seconds" */
const before = (s: string, unit: RegExp) => { const m = unit.exec(s); return m ? number(s.slice(Math.max(0, m.index - 14), m.index)) : undefined; };
const TRAVEL = /^(walk|run|soar|dash|fly)$/, REST = /^(sleep|sit|floor|faint|tapas|vanish)$/, r2 = (n: number) => +n.toFixed(2);
interface Hit { move: string; a: number; b: number; say?: string }
/** what the words ask for, in the order in which they stand */
export function hitsOf(text: string): Hit[] {
  const found: Hit[] = [], said: Hit[] = []; let bare = text; for (const m of text.matchAll(/["“”]([^"“”]+)["“”]/g)) { said.push({ move: 'say', a: m.index, b: m.index + m[0].length, say: m[1].trim() }); bare = bare.slice(0, m.index) + '\n'.repeat(m[0].length) + bare.slice(m.index + m[0].length); }
  for (const [move, r] of [...WORDS, ...DO]) for (const m of bare.matchAll(new RegExp(r.source, r.flags.replace('g', '') + 'g'))) if (m[0].trim() && !m[0].includes('\n')) found.push({ move, a: m.index, b: m.index + m[0].length });
  found.sort((x, y) => y.b - y.a - (x.b - x.a)); const keep: Hit[] = []; for (const f of found) if (!keep.some((k) => f.a < k.b && k.a < f.b)) keep.push(f); return [...keep, ...said].sort((x, y) => x.a - y.a);
}
export interface Written { motion: Partial<Motion>; /** parts of the text that asked for nothing we know */ left: string[]; /** movements that this animal or person does not have */ cannot: string[] }
export function written(input: string, actor: Actor, rate = 135): Written | null {
  const text = digits(input).replace(/\s+/g, ' ').trim(), hits = hitsOf(text), can = movesOf(actor), latin = !/[\u0c80-\u0cff]/.test(text), cannot: string[] = [], blocks: Block[] = [], places: PlaceKey[] = [], faces: FaceKey[] = [], says: Say[] = []; let T = 0, yaw = 0, turning = 0, came = false;
  const put = (move: string, d: number, o: Partial<Block> = {}) => { const b = block(move, { d: r2(Math.max(0.2, d)), mix: 0.35, ...o }); blocks.push(b); T = r2(T + b.d); return b; }, look = (to: number, secs: number) => { if (Math.abs(to - yaw) < 1e-3) return; places.push({ id: uid(), t: r2(T), x: 0, y: 0, z: 0, yaw }, { id: uid(), t: r2(T + secs), x: 0, y: 0, z: 0, yaw: to }); yaw = to; };
  const side = (s: string) => (/ಬಲಕ್ಕೆ|ಬಲಗಡೆ|ಬಲ ಕಡೆ|\bright\b/i.test(s) ? -Math.PI / 2 : /ಎಡಕ್ಕೆ|ಎಡಗಡೆ|ಎಡ ಕಡೆ|\bleft\b/i.test(s) ? Math.PI / 2 : /ಹಿಂದಕ್ಕೆ|ಹಿಂದೆ|ಹಿಂತಿರುಗಿ|\b(back|around)\b/i.test(s) ? Math.PI : 0);
  hits.forEach((h, i) => {
    const from = i ? hits[i - 1].b : 0, to = i + 1 < hits.length ? hits[i + 1].a : text.length, part = latin ? text.slice(h.a, to) : text.slice(from, h.b), all = latin ? text.slice(from, to) : part, prev = hits[i - 1], next = hits[i + 1], joined = next && /^[\s\p{M}\p{L}]{0,6}$/u.test(text.slice(h.b, next.a)) && !/[,.]/.test(text.slice(h.b, next.a));
    const face = FACE.find(([, r]) => r.test(all))?.[0]; if (face && actor.kind === 'man') faces.push({ id: uid(), t: T, feel: face, k: 0.9 });
    if (h.say) { const s: Say = { id: uid(), t: r2(T + 0.15), text: h.say, secs: 0, own: false }; says.push(s); const last = blocks[blocks.length - 1], long = sayLong(s) * 135 / rate + 0.4; if (last && /^(sit|floor)$/.test(last.move)) { last.d = r2(last.d + long); T = r2(T + long); } else put(actor.kind === 'man' ? 'talk' : 'stand', long); return; }
    const secs = before(part, /ಸೆಕೆಂಡ|sec/i), times = Math.min(20, Math.max(1, before(part, /ಬಾರಿ|ಸಲ|times/i) ?? (/ಮತ್ತೆ ಮತ್ತೆ|again and again/i.test(part) ? 3 : /\btwice\b/i.test(part) ? 2 : 1))), slow = /ನಿಧಾನ|ಮೆಲ್ಲ|\bslow/i.test(part), fast = /ವೇಗ(?!ದಲ್ಲಿ ಮಿಂಚಿ)|ಬೇಗ|ಜೋರಾಗಿ|\b(fast|quick)/i.test(part), speed = slow ? 0.65 : fast ? 1.4 : 1, turn = side(part) || turning; turning = 0;
    if (h.move === 'turn') { const by = side(part) || (/ಸುತ್ತ|ಪೂರ್ತಿ|spin|full/i.test(part) ? Math.PI * 2 * times : Math.PI); if (next && joined && /^(walk|run|go|come|dash)$/.test(next.move)) { turning = by; return; } look(yaw + by, 0.35 + 0.28 * Math.abs(by)); put(can.walk ? 'walk' : 'stand', 0.35 + 0.28 * Math.abs(by), { mix: 0.2 }); return; }
    let move = h.move; if (move === 'come' || move === 'go') { if (prev && TRAVEL.test(prev.move) && !/[,.]/.test(text.slice(prev.b, h.a)) && h.a - prev.b < 8) { if (move === 'come' && blocks.length === 1) came = true; return; } if (move === 'come' && !blocks.length) came = true; move = 'walk'; }
    if (!can[move]) { cannot.push(text.slice(h.a, h.b)); return; }
    if (TRAVEL.test(move)) { if (turn) look(yaw + turn, 0.7); const steps = before(part, /ಹೆಜ್ಜೆ|steps?\b/i); put(move, secs ?? (steps ? steps * (move === 'run' ? 0.37 : 0.58) / speed : (move === 'walk' ? 2.8 : move === 'soar' ? 3.5 : 2.2) * times), { go: true, speed }); return; }
    if (turn) { look(yaw + turn, 0.8); if (blocks.length) put('walk', 0.8, { mix: 0.2 }); }
    if (move === 'jump') { const last = blocks[blocks.length - 1], run = !!last?.go && !/[.]/.test(text.slice(from, h.a)); for (let n = 0; n < times; n++) put('jump', 1.05 / speed, { mix: 0.12, speed, go: run && /^(run|walk)$/.test(last!.move) }); return; }
    const round = Object.hasOwn(ONCE, move) ? 3.2 : BEAT[move]?.[0] ? Math.max(1, Math.ceil(1.7 / BEAT[move][0])) * BEAT[move][0] : ({ dance: 4.84, wave: 1.8, namaste: 2.2, stand: 1.5, sit: 2.5, floor: 2.5, sleep: 4, faint: 3, point: 1.8, idea: 2, talk: 2.5 } as Record<string, number>)[move] || 2.4; put(move, secs ?? round * times / speed, { speed });
  });
  if (!blocks.length) return null; if (!REST.test(blocks[blocks.length - 1].move)) put('stand', 1);
  // a run that goes on after a jump keeps its speed; where someone comes, they arrive in the middle
  const left = text.split(/[.,!?।]+/).map((s) => s.trim()).filter((s) => s && !hits.some((h) => { const a = text.indexOf(s); return h.a < a + s.length && h.b > a; }) && !FACE.some(([, r]) => r.test(s))), motion: Partial<Motion> = { blocks, places: places.sort((a, b) => a.t - b.t), faces, says, poses: [], caps: [], flow: true, name: input.trim().slice(0, 40) };
  if (came) { const v = actor.kind === 'man' ? (actor.spec?.toon ? 0.62 : 1) : 1, D = blocks.filter((b, i) => b.go && (!i || blocks.slice(0, i).every((x) => x.go))).reduce((q, b) => q + (b.move === 'run' || b.move === 'jump' ? 3 : b.move === 'walk' ? 1.2 : 5) * b.speed * b.d * v, 0), z = -r2(Math.min(25, D)); if (!places.length) places.push({ id: uid(), t: 0, x: 0, y: 0, z, yaw: 0 }); else places.forEach((p) => { p.z = z; }); }
  if (faces.length && faces[0].t > 0.3) faces.unshift({ id: uid(), t: 0, feel: 'none', k: 0.9 }); void total; return { motion, left, cannot };
}
