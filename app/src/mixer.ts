// The audio engine: tracks of voices, music, sounds, places and own files are mixed into one finished sound.
// The page, the 3D films, the cartoons and the video dubbing all use this same mixer.
import { STYLES, tune, type Tune } from './compose';
import { BEDS, EFFECTS } from './effects';
import { VOICES, type Clip as Voice } from './film';
import type { Ask } from './maker';
import { uid } from './people';
import type { Tools } from './studio';
import { SR, type Sound } from './synth';
import { VOICEFX } from './voicefx';

export const LANES: Record<string, string> = { voice: 'ಮಾತು', music: 'ಸಂಗೀತ', fx: 'ಶಬ್ದ', bed: 'ವಾತಾವರಣ', own: 'ನನ್ನ file' };
/** one piece on the time line. `d` is its true length in seconds, `cut` and `len` say which part of it is heard */
export interface Piece { id: string; lane: string; kind: 'voice' | 'music' | 'fx' | 'bed' | 'file'; name: string; t: number; d: number; cut: number; len: number; vol: number; pan: number; up: number; down: number; fx: string; tidy: boolean; text: string; voice: string; pitch: number; rate: number; tune?: Tune; what: string; v: number }
export interface Lane { vol: number; pan: number; off: boolean; low: number; mid: number; high: number; room: number; echo: number }
export interface Mix { id: string; title: string; pieces: Piece[]; lanes: Record<string, Lane>; duck: number; goal: string }
export interface Kept { mix: Mix; secs: number; at: number }
/** how loud the finished sound is, in LUFS */
export const GOALS: Record<string, [string, number]> = { web: ['YouTube, Reels', -14], loud: ['ಜೋರು', -10], talk: ['Podcast, ಕಥೆ', -16], film: ['ಸಿನಿಮಾ', -20], none: ['ಬದಲಿಸಬೇಡ', 0] };
export const MOST = 200, LONGEST = 900;
const num = (v: unknown, d: number, a: number, b: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d), str = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : ''), one = (v: unknown, o: object, d: string) => (typeof v === 'string' && Object.hasOwn(o, v) ? v : d);
export const lane = (o: Partial<Lane> = {}): Lane => ({ vol: num(o.vol, 100, 0, 200), pan: num(o.pan, 0, -100, 100), off: !!o.off, low: num(o.low, 0, -18, 18), mid: num(o.mid, 0, -18, 18), high: num(o.high, 0, -18, 18), room: num(o.room, 0, 0, 100), echo: num(o.echo, 0, 0, 100) });
export function piece(kind: Piece['kind'], o: Partial<Piece> = {}): Piece {
  const secs = num(o.d, kind === 'fx' ? EFFECTS[o.what || '']?.secs || 1 : 30, 0.05, LONGEST), at = one(o.lane, LANES, kind === 'file' ? 'own' : kind), cut = num(o.cut, 0, 0, secs - 0.05);
  return { id: str(o.id, 40) || uid(), kind, lane: at, name: str(o.name, 80), t: +num(o.t, 0, 0, LONGEST).toFixed(3), d: secs, cut, len: num(o.len, secs - cut, 0.05, secs - cut), vol: num(o.vol, 100, 0, 300), pan: num(o.pan, 0, -100, 100), up: num(o.up, 0, 0, 20), down: num(o.down, 0, 0, 20), fx: one(o.fx, VOICEFX, 'none'), tidy: !!o.tidy, text: str(o.text, 2000), voice: one(o.voice, VOICES, 'kn+f2'), pitch: num(o.pitch, 50, 0, 99), rate: num(o.rate, 135, 80, 260), tune: kind === 'music' ? tune(o.tune) : undefined, what: kind === 'fx' ? one(o.what, EFFECTS, 'pop') : kind === 'bed' ? one(o.what, BEDS, 'wind') : kind === 'file' ? str(o.what, 40) || str(o.id, 40) : '', v: Math.floor(num(o.v, 1, 1, 999)) };
}
const BASE: Record<string, Partial<Lane>> = { music: { vol: 70 }, bed: { vol: 60 }, fx: { vol: 90 }, voice: { room: 6 } };
export const mix = (o: Partial<Mix> = {}): Mix => ({ id: str(o.id, 40) || uid(), title: str(o.title, 80), pieces: (Array.isArray(o.pieces) ? o.pieces : []).slice(0, MOST).filter((p) => p && ['voice', 'music', 'fx', 'bed', 'file'].includes(p.kind)).map((p) => piece(p.kind, p)), lanes: Object.fromEntries(Object.keys(LANES).map((k) => [k, lane(o.lanes?.[k] || BASE[k])])), duck: num(o.duck, 65, 0, 100), goal: one(o.goal, GOALS, 'web') });
export const endOf = (p: Piece) => p.t + p.len, total = (m: Mix) => Math.min(LONGEST, Math.max(0, ...m.pieces.filter((p) => !m.lanes[p.lane].off).map(endOf)));
export const nameOf = (p: Piece) => p.name || (p.kind === 'voice' ? p.text : p.kind === 'music' ? STYLES[p.tune!.style].t : p.kind === 'fx' ? EFFECTS[p.what].t : p.kind === 'bed' ? BEDS[p.what][0] : 'File');

/* ---------- what is kept ---------- */
const KEY = 'zkmap-audio-v1';
export const fileKey = (id: string) => `au:${id}`;
export const mixes = (): Kept[] => { try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.mix?.id && Array.isArray(x.mix.pieces)).map((x) => ({ mix: mix(x.mix), secs: num(x.secs, 0, 0, LONGEST), at: num(x.at, 0, 0, 1e15) })) : []; } catch { return []; } };
export const keep = (l: Kept[]) => { try { localStorage.setItem(KEY, JSON.stringify(l)); dispatchEvent(new Event('zkmap-audio')); return true; } catch { return false; } };

/* ---------- making the pieces ---------- */
let helper: Worker | null = null, count = 0; const open = new Map<number, [(s: Sound) => void, (e: Error) => void]>();
export function make(ask: Ask): Promise<Sound> {
  if (!helper) { const w = helper = new Worker(new URL('./maker.ts', import.meta.url), { type: 'module', name: 'maker' }); w.onmessage = ({ data: d }) => { const p = open.get(d.n); open.delete(d.n); if (d.bad) p?.[1](new Error(d.bad)); else p?.[0]({ l: d.l, r: d.r }); }; w.onerror = (e) => { e.preventDefault(); for (const p of open.values()) p[1](new Error('maker')); open.clear(); w.terminate(); if (helper === w) helper = null; }; }
  return new Promise((ok, no) => { open.set(++count, [ok, no]); helper!.postMessage({ n: count, ask }); });
}
export const buffer = (s: Sound) => { const b = new AudioBuffer({ length: Math.max(1, s.l.length), sampleRate: SR, numberOfChannels: s.r.length ? 2 : 1 }); b.copyToChannel(s.l as Float32Array<ArrayBuffer>, 0); if (s.r.length) b.copyToChannel(s.r as Float32Array<ArrayBuffer>, 1); return b; };
/** any sound file, or the sound of a video, at the rate of the engine */
export async function decode(b: Blob): Promise<AudioBuffer> { return new OfflineAudioContext(2, 1, SR).decodeAudioData(await b.arrayBuffer()); }
async function atRate(v: Voice): Promise<Float32Array> { const x = new OfflineAudioContext(1, Math.max(1, Math.ceil(v.data.length / v.sr * SR)), SR), b = x.createBuffer(1, v.data.length, v.sr), s = x.createBufferSource(); b.copyToChannel(v.data as Float32Array<ArrayBuffer>, 0); s.buffer = b; s.connect(x.destination); s.start(); return (await x.startRendering()).getChannelData(0); }
export const makeKey = (p: Piece) => JSON.stringify(p.kind === 'voice' ? ['v', p.text, p.voice, p.pitch, p.rate, p.fx] : p.kind === 'music' ? ['m', p.tune] : p.kind === 'fx' ? ['f', p.what, p.v] : p.kind === 'bed' ? ['b', p.what, p.v, p.d] : ['o', p.what || p.id, p.fx, p.tidy]);
const made = new Map<string, Promise<AudioBuffer>>();
/** pieces cut from one file share it: `what` is the name it is stored under */
export const fileOf = (p: Piece) => fileKey(p.what || p.id);
export function sourceOf(p: Piece, t: Tools): Promise<AudioBuffer> {
  const key = makeKey(p); let b = made.get(key); if (b) { made.delete(key); made.set(key, b); return b; }
  b = (async () => {
    if (p.kind === 'music') return buffer(await make({ kind: 'tune', tune: p.tune! })); if (p.kind === 'fx') return buffer(await make({ kind: 'fx', id: p.what, v: p.v })); if (p.kind === 'bed') return buffer(await make({ kind: 'bed', id: p.what, secs: p.d, v: p.v }));
    let l: Float32Array, r = new Float32Array(); if (p.kind === 'voice') { await t.loadVoice(); const c = await t.speak(p.text, t.isKannada(p.text) ? p.voice : p.voice.replace('kn', 'en'), p.pitch, p.rate); if (!c.data.length) throw new Error('silent'); l = await atRate(c); } else { const f = await t.getPic(fileOf(p)); if (!f) throw new Error('lost'); const a = await decode(f); if (p.fx === 'none' && !p.tidy) return a; l = a.getChannelData(0).slice(); if (a.numberOfChannels > 1) r = a.getChannelData(1).slice(); }
    return buffer(p.fx === 'none' && !p.tidy ? { l, r } : await make({ kind: 'voice', l, r, fx: p.fx, tidy: p.tidy }));
  })();
  made.set(key, b); b.catch(() => made.delete(key)); let size = 0; void Promise.allSettled([...made.values()]).then((l) => { const keys = [...made.keys()]; for (let i = l.length - 1; i >= 0; i--) { const x = l[i]; if (x.status === 'fulfilled') size += x.value.length * x.value.numberOfChannels * 4; if (size > 3e8) made.delete(keys[i]); } });
  return b;
}
/** the heights of the wave, for the picture on the time line */
export function peaks(b: AudioBuffer, n: number): Float32Array { const o = new Float32Array(n), d = b.getChannelData(0), e = b.numberOfChannels > 1 ? b.getChannelData(1) : d, k = d.length / n; for (let i = 0; i < n; i++) { let m = 0; const z = Math.min(d.length, (i + 1) * k), s = Math.max(1, Math.floor(k / 200)); for (let j = Math.floor(i * k); j < z; j += s) m = Math.max(m, Math.abs(d[j]), Math.abs(e[j])); o[i] = m; } return o; }

/* ---------- loudness ---------- */
/** the loudness people hear (ITU-R BS.1770), in LUFS; silence gives -Infinity */
export function loudness(b: { getChannelData(i: number): Float32Array; numberOfChannels: number; sampleRate: number; length: number }): number {
  const sr = b.sampleRate, hop = Math.round(sr * 0.1), n = Math.floor(b.length / hop), pow = new Float64Array(n);
  const shelf = () => { const f = 1681.974450955533, G = 3.999843853973347, Q = 0.7071752369554196, K = Math.tan(Math.PI * f / sr), V = 10 ** (G / 20), W = V ** 0.4996667741545416, a = 1 + K / Q + K * K; return [(V + W * K / Q + K * K) / a, 2 * (K * K - V) / a, (V - W * K / Q + K * K) / a, 2 * (K * K - 1) / a, (1 - K / Q + K * K) / a]; }, high = () => { const f = 38.13547087602444, Q = 0.5003270373238773, K = Math.tan(Math.PI * f / sr), a = 1 + K / Q + K * K; return [1, -2, 1, 2 * (K * K - 1) / a, (1 - K / Q + K * K) / a]; }, A = shelf(), B = high();
  for (let c = 0; c < Math.min(2, b.numberOfChannels); c++) { const d = b.getChannelData(c); let a1 = 0, a2 = 0, b1 = 0, b2 = 0; for (let i = 0; i < n; i++) { let s = 0; for (let j = i * hop; j < (i + 1) * hop; j++) { const x = d[j], y = A[0] * x + a1; a1 = A[1] * x - A[3] * y + a2; a2 = A[2] * x - A[4] * y; const z = B[0] * y + b1; b1 = B[1] * y - B[3] * z + b2; b2 = B[2] * y - B[4] * z; s += z * z; } pow[i] += s / hop * (b.numberOfChannels === 1 ? 2 : 1); } }
  const blocks: number[] = []; for (let i = 0; i + 4 <= n; i++) blocks.push((pow[i] + pow[i + 1] + pow[i + 2] + pow[i + 3]) / 4); if (!blocks.length && n) blocks.push(pow.reduce((x, y) => x + y, 0) / n);
  const L = (p: number) => -0.691 + 10 * Math.log10(p), mean = (l: number[]) => l.reduce((x, y) => x + y, 0) / l.length, one = blocks.filter((p) => L(p) > -70); if (!one.length) return -Infinity; const gate = L(mean(one)) - 10, two = one.filter((p) => L(p) > gate); return L(mean(two.length ? two : one));
}
/** brings a finished sound to the wanted loudness; no sample passes the ceiling, and the gain moves too slowly to be heard as a crackle */
export function master(b: AudioBuffer, goal: number, most = 14): AudioBuffer {
  const top = 0.84, was = loudness(b); if (!Number.isFinite(was)) return b; const g = goal ? 10 ** (Math.max(-30, Math.min(most, goal - was)) / 20) : 1, ch = Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i)), n = b.length, W = Math.round(b.sampleRate * 0.005), need = new Float32Array(n);
  let over = false; for (let i = 0; i < n; i++) { let m = 0; for (const d of ch) m = Math.max(m, Math.abs(d[i])); m *= g; need[i] = m > top ? top / m : 1; if (m > top) over = true; }
  if (!over) { if (g !== 1) for (const d of ch) for (let i = 0; i < n; i++) d[i] *= g; return b; }
  // the lowest gain needed in the next moments, then an average over the same time, so it is always down before the peak comes
  const low = new Float32Array(n), q = new Int32Array(n); let a = 0, z = 0, sum = 0, k = 1; const back = 1 - Math.exp(-1 / (b.sampleRate * 0.12)); for (let i = n - 1; i >= 0; i--) { while (z > a && need[q[z - 1]] >= need[i]) z--; q[z++] = i; while (q[a] > i + W) a++; low[i] = need[q[a]]; }
  const held = new Float32Array(n); for (let i = 0; i < n; i++) { k = low[i] < k ? low[i] : k + (low[i] - k) * back; held[i] = k; }
  for (let i = 0; i < n; i++) { sum += held[i]; if (i > W) sum -= held[i - W - 1]; const s = Math.min(1, sum / Math.min(i + 1, W + 1)); for (const d of ch) d[i] *= g * s; } return b;
}

/* ---------- the mixer ---------- */
export interface Ctl { say?: (s: string, p: number) => void; halted?: () => boolean }
/** where people speak, every twentieth of a second, from 0 to 1 */
function talk(list: [Piece, AudioBuffer][], secs: number): Float32Array { const n = Math.ceil(secs * 20) + 2, o = new Float32Array(n); for (const [p, b] of list) { const d = b.getChannelData(0), h = b.sampleRate / 20; for (let i = 0; i < p.len * 20; i++) { const a = Math.floor((p.cut * 20 + i) * h); let m = 0; for (let j = a; j < a + h && j < d.length; j += 8) m = Math.max(m, Math.abs(d[j])); const at = Math.round(p.t * 20 + i); if (m * p.vol / 100 > 0.03 && at < n) for (let k = Math.max(0, at - 4); k < Math.min(n, at + 8); k++) o[k] = 1; } } const s = new Float32Array(n); let v = o[0]; for (let i = 0; i < n; i++) { v += (o[i] - v) * (o[i] > v ? 0.4 : 0.12); s[i] = v; } return s; }
function hall(x: BaseAudioContext) { const secs = 2.4, b = x.createBuffer(2, SR * secs, SR); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let s = 91 + c * 57, q = 0; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; const k = i / d.length, bright = 0.75 * Math.exp(-k * 3) + 0.08; q += (s / 1073741823.5 - 1 - q) * bright; d[i] = i < 500 ? 0 : q * Math.exp(-6.2 * k) * 0.5; } } return b; }
export async function render(m: Mix, t: Tools, ctl: Ctl = {}): Promise<AudioBuffer> {
  const use = m.pieces.filter((p) => !m.lanes[p.lane].off && p.vol > 0), got: [Piece, AudioBuffer][] = []; if (!use.length) throw new Error('empty');
  for (const [i, p] of use.entries()) { ctl.say?.(`${nameOf(p).slice(0, 40)}: ${i + 1} / ${use.length}`, (i + 0.5) / (use.length + 2)); if (ctl.halted?.()) throw new Error('stop'); try { got.push([p, await sourceOf(p, t)]); } catch (e) { throw /lost|silent/.test((e as Error).message) ? new Error(`${(e as Error).message}:${nameOf(p).slice(0, 40)}`) : e; } }
  if (ctl.halted?.()) throw new Error('stop'); ctl.say?.('ಸೇರಿಸಲಾಗುತ್ತಿದೆ…', use.length / (use.length + 2));
  const live = Object.keys(LANES).filter((k) => use.some((p) => p.lane === k)), wet = live.some((k) => m.lanes[k].room > 12 || m.lanes[k].echo > 0), end = Math.max(...use.map(endOf)), secs = Math.min(LONGEST, end + (wet ? 1.6 : 0.05)), x = new OfflineAudioContext(2, Math.ceil(secs * SR), SR), out = x.createGain(); out.connect(x.destination);
  const room = x.createConvolver(); room.normalize = true; room.buffer = hall(x); const rg = x.createGain(); rg.gain.value = 1.5; room.connect(rg).connect(out); const late = x.createDelay(1), fb = x.createGain(), dark = x.createBiquadFilter(); late.delayTime.value = 0.32; fb.gain.value = 0.42; dark.type = 'lowpass'; dark.frequency.value = 2800; late.connect(dark).connect(fb).connect(late); dark.connect(out);
  const said = got.filter(([p]) => p.lane === 'voice' || p.kind === 'voice'), low = m.duck && said.length ? talk(said, secs) : null, bus: Record<string, AudioNode> = {};
  for (const k of live) {
    const L = m.lanes[k], a = x.createGain(), v = x.createGain(), pan = x.createStereoPanner(); let n: AudioNode = a; const eq = (type: BiquadFilterType, f: number, g: number) => { if (!g) return; const b = x.createBiquadFilter(); b.type = type; b.frequency.value = f; b.gain.value = g; b.Q.value = 0.8; n.connect(b); n = b; };
    if (k === 'voice') { const h = x.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 75; n.connect(h); n = h; } eq('lowshelf', 180, L.low); eq('peaking', 1400, L.mid); eq('highshelf', 5200, L.high);
    if (k === 'voice') { const c = x.createDynamicsCompressor(); c.threshold.value = -20; c.ratio.value = 3; c.attack.value = 0.005; c.release.value = 0.16; c.knee.value = 8; n.connect(c); n = c; }
    if (low && ['music', 'bed', 'own'].includes(k)) { const d = x.createGain(), most = 1 - m.duck / 100 * (k === 'bed' ? 0.6 : 0.85); d.gain.setValueCurveAtTime(low.map((q) => 1 - q * (1 - most)), 0, secs); n.connect(d); n = d; }
    v.gain.value = (L.vol / 100) ** 1.6; pan.pan.value = L.pan / 100; n.connect(v).connect(pan).connect(out); if (L.room) { const s = x.createGain(); s.gain.value = L.room / 100; pan.connect(s).connect(room); } if (L.echo) { const s = x.createGain(); s.gain.value = L.echo / 100 * 0.7; pan.connect(s).connect(late); } bus[k] = a;
  }
  for (const [p, b] of got) {
    if (p.t >= secs) continue; const s = x.createBufferSource(), g = x.createGain(), n = x.createStereoPanner(), v = (p.vol / 100) ** 1.6, len = Math.min(p.len, b.duration - p.cut, secs - p.t); if (len <= 0.01) continue; s.buffer = b; n.pan.value = p.pan / 100;
    const edge = 0.004, up = Math.min(len / 2, Math.max(edge, p.up)), dn = Math.min(len / 2, Math.max(edge, p.down)); g.gain.setValueAtTime(0, p.t); g.gain.linearRampToValueAtTime(v, p.t + up); g.gain.setValueAtTime(v, p.t + len - dn); g.gain.linearRampToValueAtTime(0, p.t + len); s.connect(g).connect(n).connect(bus[p.lane]); s.start(p.t, p.cut, len);
  }
  const b = await x.startRendering(); if (ctl.halted?.()) throw new Error('stop'); ctl.say?.('ಶಬ್ದದ ಮಟ್ಟ ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ…', 0.97); return master(b, GOALS[m.goal][1], 24);
}
export const why = (e: unknown) => { const [m, n] = String((e as Error)?.message || e).split(':'); return m === 'stop' ? 'ನಿಲ್ಲಿಸಲಾಗಿದೆ.' : m === 'empty' ? 'ಮೊದಲು ಮಾತು, ಸಂಗೀತ ಅಥವಾ ಶಬ್ದ ಸೇರಿಸಿ.' : m === 'lost' ? `ಈ file ಸಿಗಲಿಲ್ಲ: ${n}. ಅದನ್ನು ತೆಗೆದು ಮತ್ತೆ ಸೇರಿಸಿ.` : m === 'silent' ? `ಈ ಮಾತನ್ನು ಓದಲಾಗಲಿಲ್ಲ: ${n}. ಅಕ್ಷರಗಳಿರುವ ಮಾತು ಬರೆಯಿರಿ.` : m === 'gone' ? 'Film ಗೆ ಆಯ್ಕೆ ಮಾಡಿದ audio ಈಗ ಇಲ್ಲ. ಬೇರೆ ಸಂಗೀತ ಆಯ್ಕೆಮಾಡಿ.' : 'ಧ್ವನಿ ತಯಾರಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'; };

/* ---------- a mix as the music of a film ---------- */
export const isMix = (music: string) => /^au:[\w-]{1,40}$/.test(music);
export const mine = (): Record<string, string> => Object.fromEntries(mixes().map((x) => [`au:${x.mix.id}`, `♪ ${x.mix.title || 'Audio'}`]));
/** the same list for a chooser; one that was deleted is still named, so that the choice is not empty */
export const songs = (now = ''): Record<string, string> => { const l = mine(); return isMix(now) && !l[now] ? { ...l, [now]: '(ಅಳಿಸಿದ audio)' } : l; };
/** changes when the mix behind a film changes */
export const stamp = (music: string) => (isMix(music) ? mixes().find((x) => `au:${x.mix.id}` === music)?.at || 0 : 0);
type Items = { total: number; items: { t: number; d: number; lead: number; clip?: Voice }[] };
/** the sound of a film: its own mixer makes voices and nature; a mix of the Audio Studio may take the place of the music, and steps back while people speak */
export async function filmMix(t: Tools, film: Items & Record<string, unknown>, o: { music: string; musicVol: number; sfx: boolean }): Promise<AudioBuffer> {
  if (!isMix(o.music)) return t.mixFilm(film, o); const m = mixes().find((x) => `au:${x.mix.id}` === o.music)?.mix; if (!m) throw new Error('gone'); const [base, own] = [await t.mixFilm(film, { ...o, music: 'none' }), await render({ ...m, goal: 'film' }, t)];
  const x = new OfflineAudioContext(2, base.length, base.sampleRate), a = x.createBufferSource(), g = x.createGain(), secs = base.duration, talks = m.pieces.some((p) => p.kind === 'voice' || p.lane === 'voice'), v = (o.musicVol * 2) ** 1.6; a.buffer = base; a.connect(x.destination); a.start(); g.gain.value = 0; g.connect(x.destination);
  // music that is too short comes again, one laid over the other; a mix with speech is heard once
  const lap = Math.min(1.5, own.duration / 4), round = own.duration - lap; for (let at = 0, i = 0; at < secs; at += round, i++) { if (i && talks) break; const s = x.createBufferSource(), k = x.createGain(), more = !talks && at + own.duration < secs; s.buffer = own; k.gain.setValueAtTime(i ? 0 : 1, at); if (i) k.gain.linearRampToValueAtTime(1, at + lap); if (more) { k.gain.setValueAtTime(1, at + round); k.gain.linearRampToValueAtTime(0, at + own.duration); } s.connect(k).connect(g); s.start(at); if (round < 1) break; }
  g.gain.setValueAtTime(v, 0); for (const it of film.items) if (it.clip) { const b = it.t + it.lead, e = b + it.clip.data.length / it.clip.sr; g.gain.setTargetAtTime(v * 0.35, Math.max(0, b - 0.15), 0.12); g.gain.setTargetAtTime(v, e, 0.3); } const z = Math.max(0, secs - 1.2); g.gain.setTargetAtTime(0, z, 0.35); return x.startRendering();
}
export const wav = (b: AudioBuffer): Blob => { const c = Math.min(2, b.numberOfChannels), n = b.length, o = new DataView(new ArrayBuffer(44 + n * c * 2)), w = (p: number, s: string) => [...s].forEach((q, i) => o.setUint8(p + i, q.charCodeAt(0))); w(0, 'RIFF'); o.setUint32(4, 36 + n * c * 2, true); w(8, 'WAVEfmt '); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, c, true); o.setUint32(24, b.sampleRate, true); o.setUint32(28, b.sampleRate * c * 2, true); o.setUint16(32, c * 2, true); o.setUint16(34, 16, true); w(36, 'data'); o.setUint32(40, n * c * 2, true); const d = Array.from({ length: c }, (_, i) => b.getChannelData(i)); let p = 44; for (let i = 0; i < n; i++) for (const q of d) { o.setInt16(p, Math.max(-32768, Math.min(32767, Math.round(q[i] * 32767))), true); p += 2; } return new Blob([o.buffer as ArrayBuffer], { type: 'audio/wav' }); };

/* ---------- a story becomes a sound play ---------- */
const PLACE: Record<string, string> = { forest: 'forest', village: 'morning', river: 'river', sea: 'sea', beach: 'sea', city: 'city', road: 'city', temple: 'temple', market: 'crowd', cave: 'cave', space: 'space', field: 'morning', hill: 'wind', mountain: 'wind', desert: 'wind' }, MOOD: Record<string, string> = { happy: 'happy', wow: 'happy', calm: 'calm', sad: 'sad', scared: 'suspense', angry: 'war' };
/** the reader of the story engine finds scenes, speakers and feelings; the lines are spoken one after another, and words such as rain or lion bring their sound */
export async function fromStory(text: string, t: Tools, ctl: Ctl = {}): Promise<Mix> {
  const P = t.read(text), out: Piece[] = [], beats: number = P.scenes.reduce((n: number, s: any) => n + s.beats.length, 0); if (!beats) throw new Error('empty'); let at = 0.8, i = 0; const mood: Record<string, number> = {};
  for (const s of P.scenes) {
    const from = at, seen = new Set<string>(); let bed = s.fx === 'rain' ? 'rain' : s.fx === 'storm' ? 'storm' : s.fx === 'fire' ? 'fire' : s.fx === 'wind' || s.fx === 'snow' ? 'wind' : s.time === 'night' && !['home', 'palace', 'city'].includes(s.bg) ? 'night' : PLACE[s.bg] || '';
    for (const b of s.beats) {
      i++; if (out.length > MOST - 8 || at > LONGEST - 40) break; if (ctl.halted?.()) throw new Error('stop'); const line = String(b.text || '').trim(); if (!/[\p{L}\p{N}]/u.test(line)) continue; ctl.say?.(`ಧ್ವನಿ ${i} / ${beats}…`, i / beats); if (b.emo) mood[b.emo] = (mood[b.emo] || 0) + 1;
      const who = P.chars.find((c: any) => c.id === b.speaker), p = piece('voice', { t: at, text: line, voice: who?.voice || 'kn+f2', pitch: who?.pitch ?? 46, name: who?.name ? `${who.name}: ${line}`.slice(0, 80) : '', rate: /angry|scared/.test(b.emo) ? 148 : b.emo === 'sad' ? 120 : 134 }); const a = await sourceOf(p, t); p.d = p.len = +a.duration.toFixed(3); out.push(p);
      if (!b.speaker) { let n = 0; for (const [k, e] of Object.entries(EFFECTS)) if (n < 2 && !seen.has(k) && e.words?.test(line)) { seen.add(k); out.push(piece('fx', { what: k, t: at + p.len + n * 0.4, vol: 85 })); n++; } if (n) at += 0.9; }
      at += p.len + (b.speaker ? 0.35 : 0.5);
    }
    if (bed && at - from > 1.5) out.push(piece('bed', { what: bed, t: Math.max(0, from - 0.8), d: Math.min(LONGEST, at - from + 1.4), up: 1, down: 1.2, v: out.length + 1 })); at += 0.7;
  }
  const top = Object.entries(mood).sort((a, b) => b[1] - a[1])[0]?.[0] || 'calm', secs = Math.min(600, at + 2); out.push(piece('music', { t: 0, d: secs, vol: 75, up: 0.5, down: 2, tune: tune({ style: MOOD[top] || 'calm', secs, seed: 1 + (text.length % 900) }) })); return mix({ title: P.title || '', pieces: out, goal: 'talk' });
}
