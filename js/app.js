import { parseStory, makeChar, SAMPLES, KINDS, BGS, TIMES, FX, EMO, ACT } from './story.js';
import { drawFrame, drawChar, sizeOf, backdrop } from './draw.js';
import { speak, loadVoice, envelope, mixFilm } from './audio.js';
import { exportMp4, filmSource } from './export.js';
import { isKannada, parseEnglish, fromFilmStudio, SAMPLE_EN } from './english.js';
import { STYLES, sheetPrompt, shotPrompt, sceneWords, videoShots, putPic, delPic, getPic, allKeys, shrink } from './look.js';
import * as EL from './voice.js';
import { findFaces, handMade, mouthOn } from './face.js';

const $ = (id) => document.getElementById(id), KEY = 'zkmap-studio-v1', esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const opts = (o, v) => Object.entries(o).map(([k, l]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(l.l || l)}</option>`).join('');
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let P = null, film = null, audio = null, dirty = true, busy = false, stop = false, play = null, pos = 0, undo = [], video = null, dl = null;
const cpics = new Map(); // c.pic -> reference picture; never reused, unlike character ids
const pics = new Map(), pkey = (id) => `${P.key}:${id}`; // beat id -> picture (AI image)
const own = new Map(); // beat id -> recorded clip
const ai = new Map(), made = new Set(); // ElevenLabs audio: line key -> clip, and which lines are already stored
const elVoice = (b) => (b.speaker ? P.chars.find((c) => c.id === b.speaker)?.el : P.el) || '', aiLine = (b) => { const v = elVoice(b); return v && !own.has(b.id) && (b.speaker || P.narr !== 'none') && /[\p{L}\p{N}]/u.test(b.text) ? EL.lineKey(b, v) : null; };
async function aiClip(b) { const k = P.ai && aiLine(b); if (!k || !made.has(k)) return null; if (!ai.has(k)) try { ai.set(k, await EL.toClip(await getPic(k))); } catch { made.delete(k); return null; } return ai.get(k); }
const setOwn = async (b, blob) => { const c = await EL.toClip(blob); own.set(b.id, c); await putPic(pkey('o:' + b.id), blob).catch(() => {}); }, dropOwn = (b) => { if (own.delete(b.id)) delPic(pkey('o:' + b.id)).catch(() => {}); };
const stage = $('stage'), g = stage.getContext('2d', { alpha: false });
const say = (m, bad) => { $('status').textContent = m; $('status').classList.toggle('bad', !!bad); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ story: $('story').value, P })); } catch {} };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const snap = () => { undo.push(JSON.stringify(P)); if (undo.length > 40) undo.shift(); $('undo').disabled = false; };
// ids are random, never reused: a deleted line's picture stays stored (for undo) and must not reach a new line
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
const stamp = () => P.scenes.forEach((s) => s.beats.forEach((b) => { b.id ||= newId(); }));

/* timeline: guessed durations until the voices are made */
function timeline(clips) {
  const [W, H] = P.aspect === '9:16' ? [720, 1280] : [1280, 720], items = [], spans = []; let t = 0, i = 0;
  const list = P.scenes, first = list[0], put = (o) => { items.push({ ...o, t, i: i++ }); t += o.d; };
  if (!first) return null;
  put({ kind: 'title', d: 3, scene: first, cast: [] });
  for (const s of list) {
    const a = t; let seen = [];
    s.beats.forEach((b, k) => {
      const clip = clips && clips.get(b.id), say = clip ? clip.data.length / clip.sr : Math.max(1.4, b.text.length * 0.085), lead = 0.25;
      put({ kind: 'beat', scene: s, beat: b, d: lead + say + (b.speaker ? 0.35 : 0.5), lead, say, clip, env: clip && b.speaker ? envelope(clip) : null, first: k === 0, fresh: b.cast.filter((id) => k > 0 && !seen.includes(id)) }); seen = b.cast;
    });
    const wait = (s.dur || 0) - (t - a); if (wait > 0) { items.at(-1).d += wait; t += wait; } // a scene can be held longer
    spans.push({ a, b: t, fx: s.fx, time: s.time, bg: s.bg });
  }
  const last = list.at(-1); put({ kind: 'end', d: 3, scene: last, cast: last.beats.at(-1)?.cast || [] });
  return { W, H, items, spans, total: t, chars: P.chars, title: P.title, sub: P.sub, subs: P.subs, lang: P.lang, pic: (it) => picFor(it) };
}
// a line without its own picture borrows the nearest earlier one in the scene, else the scene's first
const shotOf = (b) => ({ img: pics.get(b.id), faces: b.faces, own: b });
function mouthOf(own, id, used) { // chosen by hand, else speakers take the faces from the largest down
  if (own.mouth && id in own.mouth) return own.mouth[id]; const f = own.faces || []; if (!id || !f.length) return null; const who = [...new Set(used.map((b) => b.speaker).filter((x) => x && !(own.mouth && x in own.mouth)))], left = f.filter((x) => !Object.values(own.mouth || {}).some((m) => m && m.x === x.x && m.y === x.y)); return left[who.indexOf(id)] || null; }
function picFor(it) { const o = ownerOf(it); if (!o) return null; const s = shotOf(o); if (it.beat && it.beat.speaker) { const all = it.scene.beats; s.mouth = mouthOf(o, it.beat.speaker, all.filter((b) => ownerOf({ beat: b, scene: it.scene }) === o)); } return s; }
function ownerOf(it) { if (!pics.size) return null; const bs = it.scene.beats, i = it.beat ? bs.indexOf(it.beat) : it.kind === 'end' ? bs.length - 1 : 0; for (let k = i; k >= 0; k--) if (pics.has(bs[k]?.id)) return bs[k]; for (const b of bs) if (pics.has(b.id)) return b; return null; }
async function loadPics() { pics.clear(); cpics.clear(); const me = P; if (!me.key) return; for (const c of me.chars) { if (c.pic) try { const f = await getPic(`${me.key}:c:${c.pic}`); if (f && P === me) cpics.set(c.pic, await createImageBitmap(f)); } catch {} } for (const b of me.scenes.flatMap((s) => s.beats)) { try { const f = await getPic(`${me.key}:${b.id}`); if (f && P === me) pics.set(b.id, await createImageBitmap(f)); } catch {} } for (const b of me.scenes.flatMap((s) => s.beats)) { try { const f = !own.has(b.id) && await getPic(`${me.key}:o:${b.id}`); if (f) { const c = await EL.toClip(f); if (P === me) { own.set(b.id, c); dirty = true; } } } catch {} } if (P === me && (pics.size || cpics.size || own.size)) { paint(); render(); } }
const usePic = async (b, file, nth = '') => { const f = await shrink(file); await putPic(pkey(b.id), f).catch(() => {}); pics.set(b.id, await createImageBitmap(f)); delete b.mouth; delete b.faces; say(`ಮುಖ ಹುಡುಕಲಾಗುತ್ತಿದೆ… ${nth}`); try { b.faces = await findFaces(pics.get(b.id)); } catch (e) { console.warn(e); b.faces = []; } };
function paint(T = pos) { if (!film) return; if (stage.width !== film.W) { stage.width = film.W; stage.height = film.H; } drawFrame(g, film, KINDS, Math.min(T, film.total - 0.01)); $('seek').value = T / film.total * 1000; $('time').textContent = `${clock(T)} / ${clock(film.total)}`; }
function changed(rebuild = true) { P.quality ||= 1.5; P.key ||= 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); P.look ||= 'real'; dirty = true; halt(); video = null; $('result').hidden = true; const keep = film ? pos / film.total : 0; film = timeline(null); pos = Math.min(keep * film.total, film.total - 0.1); paint(); if (rebuild) render(); save(); }

const AUDIO = 'zkmap-audio-v1', audios = () => { try { const l = JSON.parse(localStorage.getItem(AUDIO) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.mix?.id && Array.isArray(x.mix.pieces)) : []; } catch { return []; } }, audioKeys = ({ mix: m }) => m.pieces.filter((p) => p.kind === 'file').map((p) => `au:${p.what || p.id}`); // mixes of the Audio Studio, see app/src/mixer.ts
/* music from the Audio Studio: "au:" and the id of a saved mix; it is made anew when that mix was changed */
let usedAt = 0; const isMix = (m) => /^au:/.test(m || ''), mixOf = (m) => audios().find((x) => `au:${x.mix.id}` === m), mixAt = () => (isMix(P.music) ? mixOf(P.music)?.at || 1 : 0), noSound = (e) => (/^(gone|lost|silent)/.test(e?.message) ? window.__studio.why(e) : '');
const TUNES = { auto: 'ಕಥೆಗೆ ತಕ್ಕಂತೆ', happy: 'ಸಂತೋಷ', calm: 'ಶಾಂತ', sad: 'ದುಃಖ', scared: 'ಭಯ', none: 'ಬೇಡ' };
function musicMenu() { const l = { ...TUNES, ...Object.fromEntries(audios().map(({ mix: m }) => [`au:${m.id}`, `♪ ${m.title || 'Audio'}`])) }, now = P?.music; if (isMix(now)) l[now] ||= '(ಅಳಿಸಿದ audio)'; $('music').innerHTML = opts(l, now); }
addEventListener('zkmap-audio', () => { musicMenu(); if (P && !busy && audio && isMix(P.music) && mixAt() !== usedAt) changed(false); });
async function prepare() {
  if (!dirty && audio && mixAt() === usedAt) return; busy = true; const clips = new Map(), all = P.scenes.flatMap((s) => s.beats);
  try {
    say('ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…'); await loadVoice();
    for (let i = 0; i < all.length; i++) {
      const b = all[i], c = P.chars.find((x) => x.id === b.speaker); say(`ಧ್ವನಿ ${i + 1} / ${all.length}`); $('bar').style.width = `${i / all.length * 100}%`; await new Promise((r) => setTimeout(r));
      const clip = own.get(b.id) || (!c && P.narr === 'none') ? own.get(b.id) || { data: [] } : await aiClip(b) || await speak(b.text, isKannada(b.text) ? c ? c.voice : P.narr : (c ? c.voice : P.narr).replace('kn', 'en'), c ? c.pitch : P.narr.includes('f') ? 52 : 40, P.rate + (b.emo === 'angry' || b.emo === 'scared' ? 14 : b.emo === 'sad' ? -14 : 0)); if (clip.data.length) clips.set(b.id, clip);
    }
    film = timeline(clips); built('voice', `${clips.size} ಧ್ವನಿ`); say('ಸಂಗೀತ ಸೇರಿಸಲಾಗುತ್ತಿದೆ…'); const at = mixAt(), mix = isMix(P.music) ? window.__studio.mix : mixFilm; audio = await mix(film, { music: P.music, musicVol: P.musicVol / 100, sfx: P.sfx }); usedAt = at; dirty = false; if (P.music !== 'none') built('music', 'ಸಂಗೀತ'); if (P.sfx && P.scenes.some((s) => s.fx !== 'none')) built('fx', 'ಶಬ್ದ effects'); if (P.subs) built('subs', 'Subtitle'); say('ಸಿದ್ಧ');
  } finally { busy = false; $('bar').style.width = 0; }
}
/* what has joined the video so far, one piece at a time */
const built = (id, label, c) => { const box = $('built'); let el = box.querySelector(`[data-p="${id}"]`); if (!el) { el = document.createElement('li'); el.dataset.p = id; box.append(el); } el.textContent = label; if (c) { const k = document.createElement('canvas'); k.width = 88; k.height = 100; face(k, c); el.prepend(k); } };
async function assemble() { $('built').replaceChildren(); for (const c of P.chars) { say(`ಪಾತ್ರ ಸೇರುತ್ತಿದೆ: ${c.name}`); built(c.id, c.name, c); await new Promise((r) => setTimeout(r, 350)); } say('ದೃಶ್ಯಗಳು ಸೇರುತ್ತಿವೆ…'); built('scenes', `${P.scenes.length} ದೃಶ್ಯ`); await new Promise((r) => setTimeout(r, 350)); }
/* who is on screen: at most three at a time, the speaker always stays */
const enter = (b, id) => { if (b.cast.includes(id)) return; b.cast.push(id); if (b.was === id && !b.speaker) { b.speaker = b.focus = id; delete b.was; } while (b.cast.length > 3) b.cast.splice(b.cast.findIndex((x) => x !== b.speaker && x !== id), 1); };
const leave = (b, id) => { b.cast = b.cast.filter((x) => x !== id); if (b.focus === id) b.focus = b.cast[0] || null; if (b.speaker === id) { b.speaker = null; b.was = id; } };
const names = (b, c) => b.text.split(/[^\p{L}\p{M}]+/u).some((w) => w && w.toLowerCase().startsWith(c.name.toLowerCase().replace(/[ಾಿೆು]$/, '')));
// a new character joins the lines that name them, or else every line with room
function place(c) { const all = P.scenes.flatMap((s) => s.beats), said = all.filter((b) => names(b, c)); all.forEach((b) => leave(b, c.id)); (said.length ? said : all.filter((b) => b.cast.length < 3)).forEach((b) => enter(b, c.id)); }
// a line that was edited brings in whoever it names, new characters included
function castLine(b) { const r = (isKannada(b.text) ? parseStory : parseEnglish)(b.text); let n = 0; for (const c of [...P.chars.filter((x) => names(b, x)), ...r.chars]) { const have = P.chars.find((x) => x.id === c.id && x === c) || P.chars.find((x) => x.name === c.name) || (c.name === KINDS[c.kind].l || !isKannada(b.text) ? P.chars.find((x) => x.kind === c.kind) : null); let me = have; if (!me) { me = makeChar(c.name, c.kind, nextId()); P.chars.push(me); n++; } enter(b, me.id); if (!b.focus) b.focus = me.id; } return n; }
const nextId = () => Math.max(-1, ...P.chars.map((c) => +c.id.slice(1))) + 1;
function halt() { if (play) { play.src.onended = null; try { play.src.stop(); } catch {} cancelAnimationFrame(play.raf); play.ctx.close(); play = null; } $('play').textContent = 'ನೋಡಿ'; }
async function start(ctx) {
  if (busy) return; if (play) { halt(); return; } ctx ||= new AudioContext(); // made inside the click
  try { await prepare(); } catch (e) { console.error(e); ctx.close(); say(noSound(e) || 'ಧ್ವನಿ ಸಿದ್ಧವಾಗಲಿಲ್ಲ. ಪುಟವನ್ನು refresh ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 1); return; }
  if ($('v-story').hidden) { ctx.close(); return; } // the person has moved to another view
  if (pos >= film.total - 0.2) pos = 0; const src = ctx.createBufferSource(); src.buffer = audio; src.connect(ctx.destination); await ctx.resume(); const t0 = ctx.currentTime - pos; src.start(0, pos); play = { ctx, src, raf: 0 }; $('play').textContent = 'ನಿಲ್ಲಿಸಿ';
  const tick = () => { if (!play) return; pos = ctx.currentTime - t0; if (pos >= film.total) { pos = 0; halt(); paint(); return; } paint(); play.raf = requestAnimationFrame(tick); }; tick();
}
async function make() {
  if (busy) { stop = true; return; } halt(); stop = false; const btn = $('make');
  try {
    await prepare(); busy = true; btn.textContent = 'ರದ್ದು ಮಾಡಿ'; await document.fonts.ready;
    const blob = await exportMp4(filmSource(film, KINDS, P.quality), audio, (p) => { say(`Video ತಯಾರಾಗುತ್ತಿದೆ ${Math.round(p * 100)}%`); $('bar').style.width = `${p * 100}%`; }, () => stop);
    if (!blob) { say('ರದ್ದಾಯಿತು'); return; } if (video) URL.revokeObjectURL(video.url); video = { blob, url: URL.createObjectURL(blob) }; $('out').src = video.url; $('result').hidden = false; $('size').textContent = `${clock(film.total)} ನಿಮಿಷ, ${(blob.size / 1e6).toFixed(1)} MB, ${film.W * P.quality}×${film.H * P.quality}`; built('mp4', 'MP4'); say('Video ಸಿದ್ಧವಾಗಿದೆ'); $('result').scrollIntoView({ block: 'nearest' });
  } catch (e) { console.error(e); say(noSound(e) || (/no-/.test(e.message) ? 'ಈ browser ನಲ್ಲಿ MP4 ಮಾಡಲು ಆಗುವುದಿಲ್ಲ. ಹೊಸ Chrome ಅಥವಾ Edge ಬಳಸಿ.' : 'Video ತಯಾರಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'), 1); }
  finally { busy = false; btn.textContent = 'MP4 ತಯಾರಿಸಿ'; $('bar').style.width = 0; paint(); }
}
async function give(blob, name) {
  try { if (dl) { await dl.save({ filename: name, data: blob }); return; } } catch { say('Download ಆಗಲಿಲ್ಲ.', 1); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}
const fname = (x) => (P.title.replace(/[^\p{L}\p{M}\p{N} _-]/gu, '').trim() || 'video') + x;

/* ---------- editor ---------- */
function render() {
  $('title').value = P.title; $('sub').value = P.sub; $('aspect').value = P.aspect; $('quality').value = P.quality; $('look').value = P.look; musicMenu(); $('mvol').value = P.musicVol; $('rate').value = P.rate; $('narr').value = P.narr; $('subs').checked = P.subs; $('sfx').checked = P.sfx;
  $('cast').innerHTML = P.chars.map((c) => `<article data-c="${c.id}"><canvas width="260" height="300" aria-label="${esc(c.name)}"></canvas><div><input id="${c.id}-n" data-k="name" value="${esc(c.name)}" aria-label="ಹೆಸರು"><select id="${c.id}-k" data-k="kind" aria-label="ಪಾತ್ರದ ಬಗೆ">${opts(KINDS, c.kind)}</select><p><label>ಉಡುಪು <input id="${c.id}-c" type="color" data-k="cloth" value="${c.cloth}"></label><label>ಧ್ವನಿ <input id="${c.id}-p" type="range" min="0" max="99" data-k="pitch" value="${c.pitch}"></label></p><button type="button" data-a="sheet">AI ಚಿತ್ರ prompt</button></div></article>`).join('') || '<p>ಈ ಕಥೆಯಲ್ಲಿ ಪಾತ್ರ ಸಿಗಲಿಲ್ಲ. ಕೆಳಗಿನ ಬಟನ್‌ನಿಂದ ಸೇರಿಸಿ.</p>';
  P.chars.forEach((c) => portrait(c)); const people = { '': 'ನಿರೂಪಕ', ...Object.fromEntries(P.chars.map((c) => [c.id, c.name])) };
  $('scenes').innerHTML = P.scenes.map((s, i) => `<li data-s="${i}"><header><button type="button" class="thumb" data-a="go" aria-label="ದೃಶ್ಯ ${i + 1} ನೋಡಿ"><canvas width="320" height="180"></canvas></button><h3>ದೃಶ್ಯ ${i + 1}</h3><label>ಸ್ಥಳ<select id="s${i}b" data-f="bg">${opts(BGS, s.bg)}</select></label><label>ಸಮಯ<select id="s${i}t" data-f="time">${opts(TIMES, s.time)}</select></label><label>Effect<select id="s${i}x" data-f="fx">${opts(FX, s.fx)}</select></label><label>ಕನಿಷ್ಠ ಸೆಕೆಂಡ್<input id="s${i}d" data-f="dur" type="number" min="0" max="60" step="0.5" placeholder="auto" value="${s.dur || ''}"></label></header><fieldset class="who"><legend>ಈ ದೃಶ್ಯದಲ್ಲಿ ಯಾರು?</legend>${P.chars.map((c) => `<label><input type="checkbox" id="s${i}w${c.id}" data-who="${c.id}"${s.beats.some((b) => b.cast.includes(c.id)) ? ' checked' : ''}>${esc(c.name)}</label>`).join('')}</fieldset>${s.beats.map((b, j) => `<div class="beat" data-b="${j}"><select id="b${b.id}s" data-f="speaker" aria-label="ಯಾರು">${opts(people, b.speaker || '')}</select><textarea id="b${b.id}x" data-f="text" rows="2" aria-label="ಮಾತು">${esc(b.text)}</textarea><select id="b${b.id}e" data-f="emo" aria-label="ಭಾವನೆ">${opts(EMO, b.emo)}</select><select id="b${b.id}a" data-f="act" aria-label="ಚಲನೆ">${opts(ACT, b.act)}</select><span><button type="button" data-a="prompt">AI prompt</button><button type="button" data-a="pic"${pics.has(b.id) ? ' class="has"' : ''}>${pics.has(b.id) ? 'ಚಿತ್ರ ತೆಗೆಯಿರಿ' : 'ಚಿತ್ರ ಹಾಕಿ'}</button>${b.speaker && ownerOf({ beat: b, scene: s }) ? '<button type="button" data-a="mouth">ಬಾಯಿ</button>' : ''}<button type="button" data-a="rec">${own.has(b.id) ? 'ನನ್ನ ಧ್ವನಿ ಇದೆ' : 'ನನ್ನ ಧ್ವನಿ'}</button><button type="button" data-a="vfile">ಧ್ವನಿ file</button><button type="button" data-a="del" aria-label="ಈ ಸಾಲು ಅಳಿಸಿ">ಅಳಿಸಿ</button></span></div>`).join('')}<button type="button" data-a="add">ಸಾಲು ಸೇರಿಸಿ</button> <button type="button" data-a="delscene">ದೃಶ್ಯ ಅಳಿಸಿ</button></li>`).join('');
  thumbs(); const names = P.chars.map((c) => c.name), first = P.scenes[0]?.beats.slice(0, 2).map((b) => b.text).join(' ') || '', tags = [...names, 'ಕನ್ನಡ ಕಥೆ', 'Kannada Story', 'Kannada Cartoon', 'ಮಕ್ಕಳ ಕಥೆ']; $('yt').value = P.lang === 'en' ? `${P.title} | Animated Story for Kids\n\n${first}\n\nIf you enjoyed this story, like and subscribe.\n\n#Story #Cartoon #KidsStory\n\nTags: ${[...names, 'Animated Story', 'Cartoon', 'Kids Story'].join(', ')}` : `${P.title} | ಕನ್ನಡ ಕಥೆ | Kannada Cartoon Story\n\n${P.scenes[0]?.beats.slice(0, 2).map((b) => b.text).join(' ') || ''}\n\nಈ ಕಥೆ ಇಷ್ಟವಾದರೆ Like ಮಾಡಿ, Subscribe ಆಗಿ.\n\n#KannadaStory #KannadaCartoon #ಕನ್ನಡಕಥೆ\n\nTags: ${tags.join(', ')}`; voicePanel();
}
function portrait(c) { const k = document.querySelector(`[data-c="${c.id}"] canvas`); if (!k) return; const im = cpics.get(c.pic); if (!im) return face(k, c); const z = Math.min(260 / im.width, 300 / im.height); k.getContext('2d').drawImage(im, 130 - im.width * z / 2, 150 - im.height * z / 2, im.width * z, im.height * z); }
function face(k, c) { const x = k.getContext('2d'), s = 0.8 / Math.max(1, sizeOf(c.kind, KINDS[c.kind])) * sizeOf(c.kind, KINDS[c.kind]), z = k.width / 260; x.setTransform(z, 0, 0, z, 0, 0); x.clearRect(0, 0, 260, 300); x.translate(130, 288); x.scale(s, s); drawChar(x, c, { t: 1.2, talk: 0, dir: 1, emo: 'happy', act: 'stand' }); }
function thumbs() { const k = document.createElement('canvas'); k.width = film.W; k.height = film.H; const x = k.getContext('2d'); document.querySelectorAll('#scenes .thumb canvas').forEach((c, i) => { const s = P.scenes[i], its = film.items.filter((q) => q.scene === s && q.kind === 'beat'), it = its.find((q) => q.beat.cast.length) || its[0]; if (!it) return; drawFrame(x, { ...film, subs: false, items: film.items.map((q) => q === it ? { ...q, kind: 'thumb' } : q), ...{} }, KINDS, it.t + it.d * 0.6); const d = c.getContext('2d'), r = Math.max(320 / film.W, 180 / film.H); d.drawImage(k, (320 - film.W * r) / 2, (180 - film.H * r) / 2, film.W * r, film.H * r); }); }
const SUB = { kn: 'ಒಂದು ಕನ್ನಡ ಕಥೆ', en: 'An animated story' }, STORIES = { ...SAMPLES, ...SAMPLE_EN };
function fresh(text) {
  const r = isKannada(text) ? { lang: 'kn', ...parseStory(text) } : parseEnglish(text); if (!r.scenes.length) { say('ಮೊದಲು ಕಥೆ ಬರೆಯಿರಿ.', 1); return false; } if (P) snap(); own.clear(); pics.clear(); cpics.clear();
  P = { quality: 1.5, sub: 'ಒಂದು ಕನ್ನಡ ಕಥೆ', aspect: '16:9', music: 'auto', musicVol: 55, rate: 135, narr: 'kn+f2', subs: true, sfx: true, ...(P ? { look: P.look, quality: P.quality, sub: P.sub, aspect: P.aspect, music: P.music, musicVol: P.musicVol, rate: P.rate, narr: P.narr, subs: P.subs, sfx: P.sfx, ai: P.ai, el: P.el } : {}), ...r }; if (Object.values(SUB).includes(P.sub)) P.sub = SUB[P.lang]; stamp(); film = null; pos = 0; changed(); pos = 4; paint(); return true;
}
$('samples').innerHTML = Object.keys(STORIES).map((k) => `<button type="button" data-k="${esc(k)}">${esc(k)}</button>`).join('');
$('samples').onclick = (e) => { const k = e.target.dataset.k; if (k && !busy) { $('story').value = STORIES[k]; fresh(STORIES[k]); say(`"${P.title}" ಮಾದರಿ ಕಥೆ ಸಿದ್ಧ. ನೋಡಿ ಒತ್ತಿ.`); } };
$('go').onclick = async () => { if (busy) return; if (fresh($('story').value)) { const ctx = new AudioContext(); pos = 0; $('stage').scrollIntoView({ block: 'nearest' }); busy = true; try { await assemble(); } finally { busy = false; } start(ctx); } };
$('story').oninput = save; $('play').onclick = () => start(); $('make').onclick = make; $('seek').oninput = (e) => { halt(); pos = e.target.value / 1000 * film.total; paint(); };
$('undo').onclick = () => { if (busy || !undo.length) return; P = JSON.parse(undo.pop()); $('undo').disabled = !undo.length; changed(); loadPics(); };
$('save').onclick = () => video && give(video.blob, fname('.mp4'));
$('thumbnail').onclick = () => { if (busy) return; const it = film.items.filter((q) => q.beat).sort((a, b) => (b.beat.cast.length * 2 + (b.beat.emo !== 'calm')) - (a.beat.cast.length * 2 + (a.beat.emo !== 'calm')))[0], k = document.createElement('canvas'); k.width = film.W; k.height = film.H; const x = k.getContext('2d'); drawFrame(x, { ...film, subs: true, items: film.items.map((q) => q === it ? { ...q, beat: { ...q.beat, speaker: null, act: 'stand', text: P.title }, lead: 0, say: 99 } : q) }, KINDS, it.t + it.d * 0.6); k.toBlob((b) => give(b, fname('-thumbnail.png'))); };
$('srt').onclick = async () => { if (busy) return; try { await prepare(); } catch (e) { console.error(e); say(noSound(e) || 'Subtitle ತಯಾರಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 1); return; } const f = (s) => new Date(s * 1000).toISOString().slice(11, 23).replace('.', ','); give(new Blob([film.items.filter((q) => q.beat).map((q, i) => `${i + 1}\n${f(q.t + q.lead)} --> ${f(q.t + q.lead + q.say)}\n${q.beat.text}\n`).join('\n')], { type: 'text/plain' }), fname('.srt')); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('yt').value); $('copy').textContent = 'Copy ಆಯಿತು'; } catch { $('yt').select(); } setTimeout(() => ($('copy').textContent = 'Copy ಮಾಡಿ'), 1800); };
for (const [id, k, f] of [['title', 'title'], ['sub', 'sub'], ['aspect', 'aspect'], ['quality', 'quality', Number], ['look', 'look'], ['music', 'music'], ['mvol', 'musicVol', Number], ['rate', 'rate', Number], ['narr', 'narr']]) $(id).onchange = (e) => { if (busy) return render(); snap(); P[k] = f ? f(e.target.value) : e.target.value; changed(); };
for (const id of ['subs', 'sfx']) $(id).onchange = (e) => { if (busy) return render(); snap(); P[id] = e.target.checked; changed(false); };
$('cast').onchange = (e) => { const k = e.target.dataset.k, c = P.chars.find((x) => x.id === e.target.closest('[data-c]').dataset.c); if (!k || busy) return render(); snap(); if (k === 'kind') { const n = makeChar(c.name, e.target.value, P.chars.indexOf(c)); Object.assign(c, { kind: n.kind, voice: n.voice, pitch: n.pitch }); } else c[k] = k === 'pitch' ? +e.target.value : e.target.value || c[k]; if (k === 'name' && c.auto) place(c); changed(); };
$('addc').onclick = () => { if (busy) return; snap(); const c = makeChar('ಹೊಸ ಪಾತ್ರ', 'man', nextId()); c.auto = true; P.chars.push(c); place(c); changed(); say('ಹೊಸ ಪಾತ್ರ ದೃಶ್ಯಗಳಿಗೆ ಸೇರಿತು. ಹೆಸರು ಮತ್ತು ಬಗೆ ಬದಲಿಸಿ.'); };
$('scenes').onchange = (e) => { const cid = e.target.dataset.who; if (cid && !busy) { snap(); const s = P.scenes[e.target.closest('[data-s]').dataset.s], c = P.chars.find((x) => x.id === cid); delete c.auto; s.beats.forEach((b) => (e.target.checked ? enter : leave)(b, cid)); return changed(); } const f = e.target.dataset.f, s = P.scenes[e.target.closest('[data-s]').dataset.s], bx = e.target.closest('[data-b]'); if (!f || busy) return render(); snap(); if (!bx) s[f] = f === 'dur' ? Math.max(0, Math.min(60, +e.target.value || 0)) : e.target.value; else { const b = s.beats[bx.dataset.b]; if (f === 'speaker') { b.speaker = e.target.value || null; if (b.speaker) { b.focus = b.speaker; if (!b.cast.includes(b.speaker)) b.cast = [...b.cast, b.speaker].slice(-3); } } else b[f] = e.target.value; if (f === 'text') { dropOwn(b); const n = castLine(b); if (n) say(`${n} ಹೊಸ ಪಾತ್ರ ಸೇರಿತು: ${P.chars.slice(-n).map((c) => c.name).join(', ')}`); return changed(); } if ((f === 'act' || f === 'emo') && !b.focus) b.focus = b.cast[0] || null; } changed(f !== 'text'); };
$('addscene').onclick = () => { if (busy) return; snap(); const p = P.scenes.at(-1), cast = [...(p.beats.at(-1)?.cast || [])]; P.scenes.push({ bg: p.bg, time: p.time, fx: 'none', beats: [{ text: P.lang === 'en' ? 'Write the new line here.' : 'ಹೊಸ ಸಾಲು ಇಲ್ಲಿ ಬರೆಯಿರಿ.', speaker: null, focus: null, cast, emo: 'calm', act: 'stand' }] }); stamp(); changed(); document.querySelector('#scenes li:last-child textarea').select(); };
let rec = null, target = null;
const copy = async (text, bt) => { let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; } $('ptext').value = text; $('pbox').hidden = ok; if (!ok) { $('ptext').focus(); $('ptext').select(); } const w = bt.textContent; bt.textContent = ok ? 'Copy ಆಯಿತು' : 'ಮೇಲೆ ಇದೆ'; setTimeout(() => (bt.textContent = w), 1800); };
$('cast').onclick = (e) => { const bt = e.target.closest('[data-a=sheet]'); if (bt) copy(sheetPrompt(P.chars.find((c) => c.id === bt.closest('[data-c]').dataset.c), KINDS, P.look), bt); };
$('picone').onchange = async (e) => { const f = e.target.files[0], b = target; e.target.value = ''; if (!f || !b || busy) return; try { await usePic(b, f); changed(); showBeat(b); say(b.faces.length ? `ಚಿತ್ರ ಸೇರಿತು. ${b.faces.length} ಮುಖ ಸಿಕ್ಕಿದೆ, ಮಾತನಾಡುವಾಗ ಬಾಯಿ ಚಲಿಸುತ್ತದೆ.` : 'ಚಿತ್ರ ಸೇರಿತು. ಮುಖ ತಾನಾಗಿ ಸಿಗಲಿಲ್ಲ, "ಬಾಯಿ" ಒತ್ತಿ ತೋರಿಸಿ.'); } catch { say('ಈ ಚಿತ್ರ ತೆರೆಯಲಾಗಲಿಲ್ಲ. JPG, PNG ಅಥವಾ WebP ಬಳಸಿ.', 1); } };
$('picmany').onchange = async (e) => { const fs = [...e.target.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })); e.target.value = ''; if (!fs.length || busy) return; const free = P.scenes.flatMap((s) => s.beats).filter((b) => !pics.has(b.id)); let n = 0; for (const f of fs) { if (!free[n]) break; try { await usePic(free[n], f, `${n + 1} / ${Math.min(fs.length, free.length)}`); n++; } catch {} } changed(); say(`${n} ಚಿತ್ರಗಳು ಸಾಲುಗಳಿಗೆ ಕ್ರಮವಾಗಿ ಸೇರಿದವು.`); };
$('allprompts').onclick = (e) => { let n = 0; copy([...P.chars.map((c) => `ಪಾತ್ರ: ${c.name}\n${sheetPrompt(c, KINDS, P.look)}`), ...P.scenes.flatMap((s) => s.beats.map((b) => `ಚಿತ್ರ ${++n}\n${shotPrompt(P, s, b, KINDS)}`))].join('\n\n'), e.target); };
$('vprompts').onclick = (e) => copy(videoShots(P, KINDS).map((s) => `Shot ${s.scene} (${s.seconds}s, seed ${s.seed})\n${s.prompt}\nNegative: ${s.negative}`).join('\n\n'), e.target);
$('vpack').onclick = () => give(new Blob([JSON.stringify({ title: P.title, characters: P.chars.map((c) => ({ name: c.name, kind: c.kind, prompt: sheetPrompt(c, KINDS, P.look) })), shots: videoShots(P, KINDS) }, null, 2)], { type: 'application/json' }), 'prompt-pack.json');
/* step-by-step guide: each step goes to its place on the page */
$('steps').onclick = (e) => { const to = $(e.target.closest('[data-to]')?.dataset.to); if (!to) return; const on = to.closest('[data-on]')?.dataset.on.split(' ') || [], here = document.body.dataset.page; if (on.length && !on.includes(here)) { dispatchEvent(new Event('zkmap-2d')); location.hash = on[0]; } setTimeout(() => { to.scrollIntoView({ block: 'center' }); to.focus({ preventScroll: true }); to.classList.add('here'); setTimeout(() => to.classList.remove('here'), 1600); }, 60); };
/* natural voices from ElevenLabs, with the user's own key */
let elStop = false;
const lines = () => P.scenes.flatMap((s) => s.beats), todo = () => { const seen = new Set(); return lines().filter((b) => { const k = aiLine(b); return k && !made.has(k) && !seen.has(k) && seen.add(k); }); };
const vsay = (m, bad) => { $('elmsg').textContent = m; $('elmsg').classList.toggle('bad', !!bad); };
function assign() { const l = EL.voiceList(); if (!l.length) return; const has = (id) => l.some((v) => v.id === id), used = [P.el, ...P.chars.map((c) => c.el)].filter(has); if (!has(P.el)) used.push(P.el = EL.pick(l, P.narr !== 'kn+m3', false, used)); for (const c of P.chars) if (!has(c.el)) used.push(c.el = EL.pick(l, /\+f/.test(c.voice), ['grandpa', 'grandma', 'sage'].includes(c.kind), used)); }
function voicePanel() {
  const l = EL.voiceList(), on = !!(EL.getKey() && l.length); if (on) assign(); $('elkeybox').hidden = on; $('elready').hidden = !on; $('useai').checked = !!P.ai;
  const names = Object.fromEntries(l.map((v) => [v.id, `${v.name}${v.g ? ` (${v.g === 'female' ? 'ಹೆಣ್ಣು' : v.g === 'male' ? 'ಗಂಡು' : v.g})` : ''}`]));
  $('elwho').innerHTML = on ? [{ id: '', name: 'ನಿರೂಪಕ', el: P.el }, ...P.chars].map((c) => `<p data-v="${c.id}"><label>${esc(c.name)}<select id="el-${c.id || 'n'}">${opts(names, c.el)}</select></label><button type="button" aria-label="${esc(c.name)}: ಈ ಧ್ವನಿ ಕೇಳಿ">ಕೇಳಿ</button></p>`).join('') : '';
  const t = todo(), n = t.reduce((s, b) => s + EL.lineText(b).length, 0), ok = lines().filter((b) => made.has(aiLine(b))).length;
  $('elcount').textContent = t.length ? `${ok} ಸಾಲು ಸಿದ್ಧ. ಇನ್ನು ${t.length} ಸಾಲು, ಸುಮಾರು ${n} credit ಬೇಕು.` : 'ಎಲ್ಲಾ ಸಾಲುಗಳ ಧ್ವನಿ ಸಿದ್ಧ.'; $('elmake').disabled = !t.length; $('eluse').hidden = !ok && !P.ai;
  if (P.ai && ok) $('yt').value = $('yt').value.replace('\n\nTags:', '\n\nVoice: elevenlabs.io\n\nTags:');
}
$('elconnect').onclick = async () => { const k = $('elkey').value.trim(); if (!k) return vsay('ಮೊದಲು API key ಹಾಕಿ.', 1); $('elconnect').disabled = true; vsay('ಧ್ವನಿಗಳನ್ನು ತರಲಾಗುತ್ತಿದೆ…'); try { const l = await EL.connect(k); $('elkey').value = ''; assign(); save(); voicePanel(); vsay(`${l.length} ಧ್ವನಿ ಸಿಕ್ಕಿದೆ. ಪ್ರತಿ ಪಾತ್ರಕ್ಕೂ ಒಂದು ಆಯ್ಕೆಯಾಗಿದೆ, ಬೇಕಿದ್ದರೆ ಬದಲಿಸಿ.`); } catch (e) { vsay(e.message, 1); } $('elconnect').disabled = false; };
$('elforget').onclick = () => { if (busy) return; EL.forget(); voicePanel(); vsay('Key ಅಳಿಸಲಾಗಿದೆ. ತಯಾರಾದ ಧ್ವನಿಗಳು ಉಳಿದಿವೆ.'); };
addEventListener('zkmap-keys', () => { if (P && !busy) voicePanel(); }); // a key given on the page AI Engines
$('useai').onchange = (e) => { if (busy) return voicePanel(); snap(); P.ai = e.target.checked; changed(); };
$('elwho').onchange = (e) => { if (busy) return voicePanel(); snap(); const id = e.target.closest('[data-v]').dataset.v; (id ? P.chars.find((c) => c.id === id) : { set el(v) { P.el = v; } }).el = e.target.value; changed(); };
let listen = null; $('elwho').onclick = (e) => { if (!e.target.closest('button')) return; const v = EL.voiceList().find((x) => x.id === e.target.closest('p').querySelector('select').value); listen?.pause(); if (!v?.pre) return vsay('ಈ ಧ್ವನಿಗೆ ಮಾದರಿ ಇಲ್ಲ.', 1); listen = new Audio(v.pre); listen.play().catch(() => vsay('ಮಾದರಿ ಕೇಳಿಸಲಾಗಲಿಲ್ಲ.', 1)); };
$('elstop').onclick = () => { elStop = true; vsay('ಈ ಸಾಲು ಮುಗಿದ ಮೇಲೆ ನಿಲ್ಲುತ್ತದೆ…'); };
$('elmake').onclick = async () => {
  if (busy) return; const t = todo(); if (!t.length) return; halt(); busy = true; elStop = false; $('elstop').hidden = false; $('elmake').disabled = true; let n = 0, err = '';
  try { for (const b of t) { if (elStop) break; vsay(`ಧ್ವನಿ ತಯಾರಾಗುತ್ತಿದೆ: ${n + 1} / ${t.length}`); const k = aiLine(b), f = await EL.make(b, elVoice(b)); await putPic(k, f).catch(() => {}); ai.set(k, await EL.toClip(f)); made.add(k); n++; } } catch (e) { err = e.message; }
  busy = false; $('elstop').hidden = true; if (n) P.ai = true; changed(); vsay(err || (n < t.length ? `ನಿಲ್ಲಿಸಲಾಗಿದೆ. ${n} ಸಾಲು ಸಿದ್ಧ.` : 'ಎಲ್ಲಾ ಧ್ವನಿ ಸಿದ್ಧ. ನೋಡಿ ಒತ್ತಿ.'), !!err);
};
$('elfile').onchange = async (e) => { const f = e.target.files[0], b = target; e.target.value = ''; if (!f || !b || busy) return; try { await setOwn(b, f); changed(); say('ಧ್ವನಿ file ಈ ಸಾಲಿಗೆ ಸೇರಿತು.'); } catch { say('ಈ ಧ್ವನಿ file ತೆರೆಯಲಾಗಲಿಲ್ಲ. MP3 ಅಥವಾ WAV ಬಳಸಿ.', 1); } };
allKeys().then((l) => { for (const k of l) if (String(k).startsWith('el:')) made.add(k); if (made.size && P) { if (P.ai) dirty = true; voicePanel(); } }).catch(() => {});
/* real-look guide: one picture at a time, the characters first and then every line */
let rg = null;
const rlist = () => [...P.chars.filter((c) => P.scenes.some((s) => s.beats.some((b) => b.cast.includes(c.id)))).map((c) => ({ c })), ...P.scenes.flatMap((s, i) => s.beats.map((b) => ({ s, b, i })))];
const rhas = (x) => (x.c ? cpics.get(x.c.pic) : pics.get(x.b.id));
function rshow() {
  const all = rlist(), x = all[rg.i = Math.max(0, Math.min(rg.i, all.length - 1))], im = rhas(x), k = $('rpic'), done = all.filter(rhas).length;
  $('rcount').textContent = `${rg.i + 1} / ${all.length} (${done} ಚಿತ್ರ ಸಿದ್ಧ)`; $('rname').textContent = x.c ? `ಪಾತ್ರ: ${x.c.name}` : `ದೃಶ್ಯ ${x.i + 1}: ${x.b.text}`;
  $('rprompt').value = x.c ? sheetPrompt(x.c, KINDS, P.look) : shotPrompt(P, x.s, x.b, KINDS); $('rbar').style.width = `${done / all.length * 100}%`;
  k.hidden = !im; if (im) { const z = Math.min(1, 640 / im.width); k.width = im.width * z; k.height = im.height * z; k.getContext('2d').drawImage(im, 0, 0, k.width, k.height); }
  $('rprev').disabled = !rg.i; $('rnext').textContent = rg.i === all.length - 1 ? 'ಮುಗಿಸಿ' : im ? 'ಮುಂದೆ' : 'ಈಗ ಬೇಡ, ಮುಂದೆ';
}
const rsay = (m, bad) => { $('rmsg').textContent = m; $('rmsg').classList.toggle('bad', !!bad); };
async function rtake(file) {
  if (!rg || rg.wait) return; if (!file || !/^image\//.test(file.type)) return rsay('ಚಿತ್ರ ಸಿಗಲಿಲ್ಲ. ಮೊದಲು AI app ನಲ್ಲಿ ಚಿತ್ರವನ್ನು copy ಮಾಡಿ.', 1);
  const x = rlist()[rg.i]; rg.wait = true; rsay('ಚಿತ್ರ ಸೇರುತ್ತಿದೆ…');
  try { if (x.c) { const f = await shrink(file), id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), im = await createImageBitmap(f); await putPic(pkey('c:' + id), f).catch(() => {}); cpics.set(id, im); snap(); x.c.pic = id; changed(); rsay('ಪಾತ್ರದ ಚಿತ್ರ ಸೇರಿತು.'); } else { await usePic(x.b, file); changed(); rsay(x.b.speaker ? x.b.faces.length ? 'ಚಿತ್ರ ಸೇರಿತು. ಮಾತನಾಡುವಾಗ ಬಾಯಿ ಚಲಿಸುತ್ತದೆ.' : 'ಚಿತ್ರ ಸೇರಿತು. ಮುಖ ಸಿಗಲಿಲ್ಲ, ನಂತರ ಆ ಸಾಲಿನ “ಬಾಯಿ” ಒತ್ತಿ ತೋರಿಸಿ.' : 'ಚಿತ್ರ ಸೇರಿತು.'); } } catch { rsay('ಈ ಚಿತ್ರ ತೆರೆಯಲಾಗಲಿಲ್ಲ. JPG, PNG ಅಥವಾ WebP ಬಳಸಿ.', 1); }
  rg.wait = false; rshow();
}
$('real').onclick = () => { if (busy) return; halt(); if (P.look !== 'real') { snap(); P.look = 'real'; changed(); } const i = rlist().findIndex((x) => !rhas(x)); rg = { i: i < 0 ? 0 : i, wait: false }; rsay(''); rshow(); $('rdlg').showModal(); };
$('rcopy').onclick = async (e) => { const bt = e.target; try { await navigator.clipboard.writeText($('rprompt').value); bt.textContent = 'Copy ಆಯಿತು'; } catch { $('rprompt').select(); bt.textContent = 'ಮೇಲಿನದನ್ನು copy ಮಾಡಿ'; } setTimeout(() => (bt.textContent = '1. Prompt copy'), 1800); };
$('rpaste').onclick = async () => { try { for (const it of await navigator.clipboard.read()) { const ty = it.types.find((q) => q.startsWith('image/')); if (ty) return rtake(await it.getType(ty)); } rtake(null); } catch { rsay('Paste ಗೆ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. Ctrl+V ಒತ್ತಿ, ಅಥವಾ ಚಿತ್ರದ file ಆಯ್ಕೆಮಾಡಿ.', 1); } };
$('rfile').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) rtake(f); };
$('rdlg').addEventListener('paste', (e) => { const f = [...e.clipboardData.files].find((q) => q.type.startsWith('image/')); if (f) { e.preventDefault(); rtake(f); } });
$('rdlg').ondragover = (e) => e.preventDefault(); $('rdlg').ondrop = (e) => { e.preventDefault(); if (e.dataTransfer.files[0]) rtake(e.dataTransfer.files[0]); };
$('rprev').onclick = () => { if (rg.wait) return; rg.i--; rsay(''); rshow(); };
$('rnext').onclick = () => { if (rg.wait) return; if (rg.i < rlist().length - 1) { rg.i++; rsay(''); return rshow(); } $('rdlg').close(); };
$('rclose').onclick = () => $('rdlg').close();
$('rdlg').onclose = () => { const bare = P.scenes.map((s, i) => (s.beats.some((b) => pics.has(b.id)) ? 0 : i + 1)).filter(Boolean); if (pics.size) say(bare.length ? `ದೃಶ್ಯ ${bare.join(', ')} ಕ್ಕೆ ಇನ್ನೂ ಚಿತ್ರ ಇಲ್ಲ, ಅಲ್ಲಿ cartoon ಕಾಣುತ್ತದೆ.` : 'ಎಲ್ಲಾ ದೃಶ್ಯಗಳಿಗೆ ಚಿತ್ರ ಸೇರಿದೆ. ನೋಡಿ ಒತ್ತಿ.'); };
/* mouth picker: tap the face that speaks, or the mouth itself */
let mb = null;
function mouthBox(s, b) { const o = ownerOf({ beat: b, scene: s }); if (!o) return; halt(); const img = pics.get(o.id), used = s.beats.filter((x) => ownerOf({ beat: x, scene: s }) === o); mb = { o, id: b.speaker, img, m: mouthOf(o, b.speaker, used), t: 0 }; $('mname').textContent = P.chars.find((c) => c.id === b.speaker)?.name || ''; const c = $('mcanvas'); c.width = Math.min(1200, img.width); c.height = c.width * img.height / img.width; $('msize').value = mb.m ? mb.m.w * 1000 : 60; $('mdlg').showModal(); const step = (t) => { if (!$('mdlg').open) return; const x = c.getContext('2d'), k = c.width / img.width; x.setTransform(k, 0, 0, k, 0, 0); x.drawImage(img, 0, 0); if (mb.m) mouthOn(x, img, mb.m, Math.max(0, Math.sin(t / 130)) * (0.6 + 0.4 * Math.sin(t / 410))); x.lineWidth = 2 / k; for (const f of o.faces || []) { const on = mb.m && mb.m.x === f.x && mb.m.y === f.y; x.strokeStyle = on ? '#ffc629' : 'rgba(255,255,255,.7)'; x.lineWidth = (on ? 4 : 2) / k; x.strokeRect(...f.box.map((v) => v * img.width)); } requestAnimationFrame(step); }; requestAnimationFrame(step); }
$('mcanvas').onclick = (e) => { const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.width, f = (mb.o.faces || []).find(({ box: q }) => x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]); const near = f && (mb.m?.x !== f.x || Math.hypot(x - f.x, y - f.y) < f.w * 0.3); mb.m = near ? f : handMade(x, y, f ? f.w : $('msize').value / 1000); if (f) $('msize').value = f.w * 1000; };
$('msize').oninput = (e) => { if (mb?.m) mb.m = { ...mb.m, w: e.target.value / 1000, chin: mb.m.hand ? e.target.value / 1000 * 0.95 : mb.m.chin }; };
const mdone = (m) => { snap(); mb.o.mouth = { ...mb.o.mouth, [mb.id]: m }; $('mdlg').close(); changed(); };
$('mok').onclick = () => mdone(mb.m); $('mno').onclick = () => mdone(null); $('mclose').onclick = () => $('mdlg').close();
const showBeat = (b) => { const it = film.items.find((q) => q.beat === b); if (it) { pos = it.t + it.d * 0.4; paint(); } };
$('scenes').onclick = async (e) => {
  const bt = e.target.closest('[data-a]'); if (!bt || busy) return; const i = +bt.closest('[data-s]').dataset.s, s = P.scenes[i], bx = bt.closest('[data-b]'), j = bx ? +bx.dataset.b : 0, b = s.beats[j], a = bt.dataset.a;
  if (a === 'prompt') return copy(shotPrompt(P, s, b, KINDS), bt);
  if (a === 'mouth') return mouthBox(s, b);
  if (a === 'vfile') { target = b; return $('elfile').click(); }
  if (a === 'pic') { if (pics.has(b.id)) { pics.delete(b.id); delPic(pkey(b.id)).catch(() => {}); changed(); } else { target = b; $('picone').click(); } return; }
  if (a === 'go') { halt(); const it = film.items.find((q) => q.scene === s && q.beat); if (it) { pos = it.t + 0.6; paint(); stage.scrollIntoView({ block: 'center' }); } }
  if (a === 'add') { snap(); const p = s.beats.at(-1); s.beats.push({ text: 'ಹೊಸ ಸಾಲು ಇಲ್ಲಿ ಬರೆಯಿರಿ.', speaker: null, focus: null, cast: p ? [...p.cast] : [], emo: 'calm', act: 'stand' }); stamp(); changed(); }
  if (a === 'delscene') { if (P.scenes.length === 1) return say('ಕನಿಷ್ಠ ಒಂದು ದೃಶ್ಯ ಇರಬೇಕು.', 1); snap(); P.scenes.splice(i, 1); changed(); say('ದೃಶ್ಯ ಅಳಿಸಲಾಗಿದೆ. ಬೇಕಿದ್ದರೆ “ಹಿಂದಿನ ಸ್ಥಿತಿಗೆ” ಒತ್ತಿ.'); }
  if (a === 'del') { if (P.scenes.length === 1 && s.beats.length === 1) return say('ಕನಿಷ್ಠ ಒಂದು ಸಾಲು ಇರಬೇಕು.', 1); snap(); s.beats.splice(j, 1); if (!s.beats.length) P.scenes.splice(i, 1); changed(); }
  if (a === 'rec') {
    if (rec) { rec.stop(); return; } if (own.has(b.id)) { dropOwn(b); changed(); return say('ತಾನಾಗಿ ಬರುವ ಧ್ವನಿಗೆ ಮರಳಿದೆ.'); }
    try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = []; rec = new MediaRecorder(st); rec.ondataavailable = (x) => parts.push(x.data); rec.onstop = async () => { rec = null; st.getTracks().forEach((t) => t.stop()); try { await setOwn(b, new Blob(parts)); changed(); say('ನಿಮ್ಮ ಧ್ವನಿ ಸೇರಿತು.'); } catch { render(); say('ಧ್ವನಿ ದಾಖಲಾಗಲಿಲ್ಲ.', 1); } }; rec.start(); bt.textContent = 'ಮುಗಿಸಿ'; bt.classList.add('live'); say('ಮಾತನಾಡಿ. ಮುಗಿದ ಮೇಲೆ "ಮುಗಿಸಿ" ಒತ್ತಿ.'); }
    catch { rec = null; say('Microphone ಸಿಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸ್ವಂತ website ನಲ್ಲಿ, browser ಅನುಮತಿ ಕೊಟ್ಟು ಪ್ರಯತ್ನಿಸಿ.', 1); }
  }
};
$('look').innerHTML = opts(STYLES); $('narr').innerHTML = opts({ 'kn+f2': 'ಹೆಣ್ಣು ಧ್ವನಿ', 'kn+m3': 'ಗಂಡು ಧ್ವನಿ', none: 'ಧ್ವನಿ ಬೇಡ' });
const old = load(); if (old && old.P && old.P.scenes && old.P.scenes.length) { P = old.P; stamp(); $('story').value = old.story || ''; changed(); pos = 4; paint(); loadPics(); } else { $('story').value = Object.values(SAMPLES)[0]; fresh($('story').value); say('ಇದು ಮಾದರಿ ಕಥೆ. ಅಳಿಸಿ ನಿಮ್ಮ ಕಥೆ ಬರೆಯಿರಿ.'); }
if (window.claude?.use) window.claude.use('downloads').then((d) => (dl = d)).catch(() => {});
Promise.all(['700', '800', '600'].map((w) => document.fonts.load(`${w} 40px "Baloo Tamma 2"`, 'ಕನ್ನಡ abc'))).then(() => { if (!play) paint(); }).catch(() => {});

/* ---------- views ---------- */
// the React shell shows and hides the parts of the page; it calls this when the page changes
const onPage = (studio, page) => { if (!studio) halt(); if (page === 'projects') shelf(); };

/* ---------- projects: kept in this browser, with a file backup ---------- */
const PK = 'zkmap-projects-v1', books = () => { try { return JSON.parse(localStorage.getItem(PK)) || []; } catch { return []; } }, keep = (l) => { try { localStorage.setItem(PK, JSON.stringify(l)); return true; } catch { $('pstatus').textContent = 'Browser ನಲ್ಲಿ ಜಾಗ ಸಾಲದು. Backup download ಮಾಡಿ, ಹಳೆಯದನ್ನು ಅಳಿಸಿ.'; return false; } };
const picture = () => { const k = document.createElement('canvas'); k.width = 320; k.height = 180; const x = k.getContext('2d'); x.fillStyle = '#1a0710'; x.fillRect(0, 0, 320, 180); const s = Math.min(320 / stage.width, 180 / stage.height); x.drawImage(stage, (320 - stage.width * s) / 2, (180 - stage.height * s) / 2, stage.width * s, stage.height * s); return k.toDataURL('image/jpeg', 0.7); };
const sameP = (x) => (x.P.key && P.key ? x.P.key === P.key : x.P.title === P.title);
const item = () => ({ P: JSON.parse(JSON.stringify(P)), story: $('story').value, day: new Date().toLocaleDateString('kn-IN'), at: Date.now(), pic: picture() });
// a project is replaced only by itself: two stories may share a title
function keepNow() { const l = books(), x = item(), i = l.findIndex(sameP); if (i >= 0) l.splice(i, 1); l.unshift(x); const ok = keep(l); if (ok) $('pstatus').textContent = `"${P.title}" ಉಳಿಸಲಾಗಿದೆ.`; shelf(); return ok; }
const isSample = () => Object.values(STORIES).includes($('story').value);
const unsaved = () => { if (!P || isSample()) return false; const x = books().find(sameP); return !x || JSON.stringify(x.P) !== JSON.stringify(P); };
// before the current story leaves the screen, offer to keep it
const mayLeave = () => { if (busy) return false; if (unsaved() && confirm(`"${P.title}" ಉಳಿಸಿಲ್ಲ. ಮೊದಲು Projects ನಲ್ಲಿ ಉಳಿಸಲೇ?`)) return keepNow(); return true; };
const openP = (x) => { if (!mayLeave()) return false; if (P) snap(); own.clear(); P = x.P; stamp(); $('story').value = x.story || ''; film = null; pos = 0; changed(); pos = 4; paint(); loadPics(); location.hash = 'story'; return true; };
function shelf() { const l = books(); $('shelf').innerHTML = l.map((x, i) => `<article data-i="${i}"><img alt="" src="${/^data:image\/jpeg;base64,[\w+/=]+$/.test(x.pic) ? x.pic : ''}"><h3>${esc(x.P.title)}</h3><p>${esc(x.day || '')}, ${x.P.scenes.length} ದೃಶ್ಯ</p><div><button type="button" class="main" data-a="open">ತೆರೆಯಿರಿ</button><button type="button" data-a="del">ಅಳಿಸಿ</button></div></article>`).join('') || '<p>ಇನ್ನೂ ಯಾವುದನ್ನೂ ಉಳಿಸಿಲ್ಲ. "ಈಗಿನ ಕಥೆ ಉಳಿಸಿ" ಒತ್ತಿ.</p>'; }
$('keep').onclick = () => { if (!busy) keepNow(); };
$('shelf').onclick = (e) => { const b = e.target.closest('[data-a]'); if (!b) return; const l = books(), i = +b.closest('[data-i]').dataset.i; if (b.dataset.a === 'open') return openP(l[i]); if (!b.classList.contains('live')) { b.classList.add('live'); b.textContent = 'ಖಚಿತವಾಗಿ ಅಳಿಸಿ'; return; } l.splice(i, 1); keep(l); shelf(); };
/* backup: the projects together with their pictures and voices */
const asUrl = (b) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(b); });
const PEOPLE = 'zkmap-people-v1', people = () => { try { const l = JSON.parse(localStorage.getItem(PEOPLE) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; } }; // the 3D characters, see app/src/people.ts
const FILMS = 'zkmap-film3d-v1', films3d = () => { try { const l = JSON.parse(localStorage.getItem(FILMS) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.film?.id && Array.isArray(x.film.scenes)) : []; } catch { return []; } }; // the 3D films, see app/src/film.ts
const filmKeys = ({ film: f }) => f.scenes.flatMap((s) => s.shots || []).flatMap((q) => { const v = q.who ? (f.cast || []).find((c) => c.id === q.who)?.el : f.narrEl; return [`f3:${f.id}:${q.id}`, ...(q.src ? [q.src] : []), ...(v ? [EL.lineKey(q, v)] : [])]; });
const MOVES3D = 'zkmap-moves3d-v1', moves3d = () => { try { const l = JSON.parse(localStorage.getItem(MOVES3D) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.motion?.id && Array.isArray(x.motion.blocks)) : []; } catch { return []; } }; // own 3D movements, see app/src/motion.ts
const ANIMA = 'zkmap-anima-v1', anima = () => { try { const l = JSON.parse(localStorage.getItem(ANIMA) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.play?.id && Array.isArray(x.play.pets)) : []; } catch { return []; } }, animaKeys = ({ play: p }) => [`an:bg:${p.id}`, ...Object.keys(p.arts || {}).map((k) => `an:${k}`)]; // plays of living characters, see app/src/anima.ts
const IMAGES = 'zkmap-images-v1', images = () => { try { const l = JSON.parse(localStorage.getItem(IMAGES) || '[]'); return Array.isArray(l) ? l.filter((x) => x?.id && typeof x.words === 'string') : []; } catch { return []; } }; // pictures of the Image Studio, see app/src/imagine.ts
const moveKeys = ({ motion: m }) => [...(m.caps || []).map((c) => 'mo:' + c.id), ...(m.says || []).filter((s) => s.own).map((s) => `mv:${m.id}:${s.id}`)];
const mediaKeys = (x) => { const k = x.P.key, el = (b) => (b.speaker ? x.P.chars.find((c) => c.id === b.speaker)?.el : x.P.el), bs = x.P.scenes.flatMap((s) => s.beats); return [...(k ? [...bs.flatMap((b) => [`${k}:${b.id}`, `${k}:o:${b.id}`]), ...x.P.chars.filter((c) => c.pic).map((c) => `${k}:c:${c.pic}`)] : []), ...bs.filter(el).map((b) => EL.lineKey(b, el(b)))]; };
$('backup').onclick = async () => {
  const bt = $('backup'); bt.disabled = true; $('pstatus').textContent = 'Backup ತಯಾರಾಗುತ್ತಿದೆ…';
  try { const l = books(), have = new Set((await allKeys().catch(() => [])).map(String)), keys = [...new Set([...l.flatMap(mediaKeys), ...films3d().flatMap(filmKeys), ...moves3d().flatMap(moveKeys), ...anima().flatMap(animaKeys), ...audios().flatMap(audioKeys), ...images().map((x) => `im:${x.id}`)])].filter((k) => have.has(k)), parts = [`{"app":"zkmap-studio","v":2,"projects":${JSON.stringify(l)},"people":${JSON.stringify(people())},"films3d":${JSON.stringify(films3d())},"moves3d":${JSON.stringify(moves3d())},"anima":${JSON.stringify(anima())},"audio":${JSON.stringify(audios())},"images":${JSON.stringify(images())},"media":{`]; let n = 0; for (const k of keys) { const f = await getPic(k); if (f) parts.push(`${n++ ? ',' : ''}${JSON.stringify(k)}:${JSON.stringify(await asUrl(f))}`); } parts.push('}}'); const b = new Blob(parts, { type: 'application/json' }); await give(b, 'zkmap-projects.json'); $('pstatus').textContent = `Backup ಸಿದ್ಧ: ${l.length} project, ${people().length} 3D ಪಾತ್ರ, ${films3d().length} 3D film, ${moves3d().length} 3D ಚಲನೆ, ${n} ಚಿತ್ರ ಮತ್ತು ಧ್ವನಿ, ${(b.size / 1e6).toFixed(1)} MB.`; } catch (e) { console.error(e); $('pstatus').textContent = 'Backup ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'; }
  bt.disabled = false;
};
/* a project from the older Film Studio page: its saved story is copied to the shelf once, and its project files open here */
const fromOld = (d) => ({ P: { quality: 1.5, look: 'real', aspect: '16:9', music: 'auto', musicVol: 55, rate: 135, narr: 'kn+f2', subs: true, sfx: true, ...(({ r }) => ({ ...r, sub: SUB[r.lang] }))({ r: fromFilmStudio(d) }) }, story: `${d.title || ''}\n\n${d.story || ''}`.trim(), day: new Date().toLocaleDateString('kn-IN'), pic: '' });
try { const d = JSON.parse(localStorage.getItem('zkmap-film-studio-v1')); if (d && d.film && !localStorage.getItem('zkmap-film-moved')) { const x = fromOld(d), l = books(); if (!x.P.scenes.length || l.some((y) => y.P.title === x.P.title) || keep([x, ...l])) localStorage.setItem('zkmap-film-moved', '1'); } } catch {}
$('restore').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return; $('pstatus').textContent = 'Backup ತೆರೆಯಲಾಗುತ್ತಿದೆ…';
  try {
    const got = JSON.parse(await f.text()), all = got.app === 'zkmap-film-studio' ? [fromOld(got)] : Array.isArray(got) ? got : got.projects, add = all.filter((x) => x && x.P && Array.isArray(x.P.scenes) && Array.isArray(x.P.chars)), l = books(); let n = 0, m = 0;
    // nothing already saved here is replaced
    for (const x of add) if (!l.some((y) => (x.P.key && y.P.key ? x.P.key === y.P.key : x.P.title === y.P.title))) { l.push(x); n++; }
    const mine = people(), more = (Array.isArray(got.people) ? got.people : []).filter((x) => x?.spec?.id && !mine.some((y) => y.spec?.id === x.spec.id)); if (more.length) { localStorage.setItem(PEOPLE, JSON.stringify([...mine, ...more])); dispatchEvent(new Event('zkmap-people')); }
    const mineF = films3d(), moreF = (Array.isArray(got.films3d) ? got.films3d : []).filter((x) => x?.film?.id && Array.isArray(x.film.scenes) && !mineF.some((y) => y.film.id === x.film.id)); if (moreF.length) { localStorage.setItem(FILMS, JSON.stringify([...mineF, ...moreF])); dispatchEvent(new Event('zkmap-films')); }
    const mineM = moves3d(), moreM = (Array.isArray(got.moves3d) ? got.moves3d : []).filter((x) => x?.motion?.id && Array.isArray(x.motion.blocks) && !mineM.some((y) => y.motion.id === x.motion.id)); if (moreM.length) { localStorage.setItem(MOVES3D, JSON.stringify([...mineM, ...moreM])); dispatchEvent(new Event('zkmap-moves')); }
    const mineA = anima(), moreA = (Array.isArray(got.anima) ? got.anima : []).filter((x) => x?.play?.id && Array.isArray(x.play.pets) && !mineA.some((y) => y.play.id === x.play.id)); if (moreA.length) { localStorage.setItem(ANIMA, JSON.stringify([...mineA, ...moreA])); dispatchEvent(new Event('zkmap-anima')); }
    const mineS = audios(), moreS = (Array.isArray(got.audio) ? got.audio : []).filter((x) => x?.mix?.id && Array.isArray(x.mix.pieces) && !mineS.some((y) => y.mix.id === x.mix.id)); if (moreS.length) { localStorage.setItem(AUDIO, JSON.stringify([...mineS, ...moreS])); dispatchEvent(new Event('zkmap-audio')); }
    const mineI = images(), moreI = (Array.isArray(got.images) ? got.images : []).filter((x) => x?.id && typeof x.words === 'string' && !mineI.some((y) => y.id === x.id)); if (moreI.length) { localStorage.setItem(IMAGES, JSON.stringify([...mineI, ...moreI])); dispatchEvent(new Event('zkmap-images')); }
    if (n && !keep(l)) return; const have = new Set((await allKeys().catch(() => [])).map(String));
    for (const [k, u] of Object.entries(got.media || {})) if (!have.has(k) && /^data:(image|audio|video|application\/octet-stream)[^,]*,/.test(u)) { await putPic(k, await (await fetch(u)).blob()); if (k.startsWith('el:')) made.add(k); m++; }
    shelf(); $('pstatus').textContent = `${n} project ಸೇರಿತು, ${add.length - n} ಈಗಾಗಲೇ ಇತ್ತು. ${more.length} 3D ಪಾತ್ರ, ${moreF.length} 3D film, ${moreM.length} 3D ಚಲನೆ, ${moreA.length} Anima ಆಟ, ${moreS.length} audio, ${moreI.length} AI ಚಿತ್ರ, ${m} ಚಿತ್ರ ಮತ್ತು ಧ್ವನಿ ಸೇರಿತು.`;
  } catch (err) { console.error(err); $('pstatus').textContent = 'ಈ file ಸರಿಯಾದ backup ಅಲ್ಲ.'; }
  e.target.value = '';
};
/* what the React shell uses */
window.__studio = {
  get film() { return film; }, get audio() { return audio; }, get video() { return video && { blob: video.blob, name: fname('.mp4') }; }, get busy() { return busy; }, get title() { return P.title; },
  // for the 3D film: the open story, the story reader, voices, music and the MP4 maker
  tools: { story: () => P && { ...P, title: P.title }, read: (text) => (isKannada(text) ? { lang: 'kn', ...parseStory(text) } : parseEnglish(text)), isKannada, speak, loadVoice, envelope, mixFilm, exportMp4, backdrop, EL, getPic, putPic, delPic },
  // for the Image Studio: the moments of the open story and what they show, and a picture given to one of them
  moments: () => (P ? P.scenes.filter((s) => s.beats.length).map((s, i) => { const b = s.beats.reduce((a, x) => (x.cast.length > a.cast.length ? x : a)); return { id: s.beats[0].id, n: i + 1, text: s.beats.map((x) => x.text).join(' '), words: sceneWords(P, s, b, KINDS), has: !!ownerOf({ beat: s.beats[0], scene: s }) }; }) : []),
  wordsOf: (text) => { const r = window.__studio.tools.read(`_\n\n${text}`), s = r.scenes[0], all = s?.beats || [], b = all.length && { cast: [...new Set(all.flatMap((x) => x.cast))].slice(0, 3), emo: all.find((x) => x.emo !== 'calm')?.emo || 'calm', act: all.find((x) => x.act !== 'stand')?.act || 'stand' }; return b ? { words: sceneWords(r, s, b, KINDS), who: r.chars.map((c) => c.name) } : null; },
  async addPic(id, blob) { const b = P?.scenes.flatMap((s) => s.beats).find((x) => x.id === id); if (!b || busy) return false; await usePic(b, blob); changed(); say('AI ಚಿತ್ರ ಸೇರಿತು.'); return true; },
  prepare, KINDS, onPage, list: books, keep: keepNow, open: (i) => { const x = books()[i]; return !!x && openP(x); }, give,
  // a new project starts from an empty page; the story on screen stays until a new one is made
  blank() { if (!mayLeave()) return false; $('story').value = ''; $('story').focus(); return true; },
  use(text) { if (!mayLeave()) return false; $('story').value = text; const ok = fresh(text); if (ok) say(`"${P.title}" ಸಿದ್ಧ. ನೋಡಿ ಒತ್ತಿ.`); return ok; }
};
dispatchEvent(new Event('studio-ready'));
