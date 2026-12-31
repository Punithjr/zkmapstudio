// 5D: the viewer chooses the way of the story. A scene may end with a question; each answer leads to another scene.
import { uid } from './people';
import { shot, where, type Film, type Line, type Scene } from './film';

export const ASK = 'ಮುಂದೆ ಏನಾಗಬೇಕು?', MOST = 4;
export const branched = (f: Film) => f.scenes.some((s) => s.ways?.length || s.next);
const find = (f: Film, id: string) => (id === 'end' ? -1 : f.scenes.findIndex((s) => s.id === id));
/** the scene that comes by itself after this one, -1 when the story ends */
export function after(f: Film, i: number) { const n = f.scenes[i]?.next; if (n) return find(f, n); return i + 1 < f.scenes.length ? i + 1 : -1; }
/** where an answer leads */
export const goal = (f: Film, i: number, way: number) => { const w = f.scenes[i].ways?.[way]; return w ? find(f, w.to) : -1; };
/** scenes a viewer can arrive at */
export function reach(f: Film) { const seen = new Set<number>(), go = [0]; while (go.length) { const i = go.pop()!; if (i < 0 || seen.has(i)) continue; seen.add(i); const w = f.scenes[i].ways; if (w?.length) w.forEach((_, k) => go.push(goal(f, i, k))); else go.push(after(f, i)); } return seen; }
/** the scenes of one way through the story; it stops when it would come back to a scene */
export function route(f: Film, picks: Record<string, number>): number[] { const o: number[] = []; let i = 0; while (i >= 0 && !o.includes(i)) { o.push(i); const s = f.scenes[i]; i = s.ways?.length ? goal(f, i, Math.min(picks[s.id] || 0, s.ways.length - 1)) : after(f, i); } return o; }
/** a film of only these scenes, one after the other */
export const only = (f: Film, l: number[]): Film => ({ ...f, scenes: l.map((i) => ({ ...f.scenes[i], ways: undefined, next: undefined, ask: undefined })) });
/** the same story with only these scenes; the ways between them stay */
export const keep = (f: Film, l: number[]): Film => ({ ...f, scenes: l.map((i) => { const n = after(f, i); return { ...f.scenes[i], next: n < 0 || !l.includes(n) ? 'end' : f.scenes[n].id }; }) });

/** a question at the end of scene i and two new scenes, which then meet again where the story went before */
export function branch(f: Film, i: number): Film {
  const s = f.scenes[i], n = after(f, i), to = n < 0 ? 'end' : f.scenes[n].id, made = (): Scene => ({ ...s, id: uid(), ask: undefined, ways: undefined, next: to, on: s.on.map((o) => ({ ...o, ...where(s, o.id, s.shots.length)! })), props: s.props.map((p) => ({ ...p, id: uid() })), shots: [shot()] }), a = made(), b = made();
  return { ...f, scenes: [...f.scenes.slice(0, i), { ...s, next: undefined, ask: s.ask || ASK, ways: [{ t: 'ದಾರಿ 1', to: a.id }, { t: 'ದಾರಿ 2', to: b.id }] }, a, b, ...f.scenes.slice(i + 1)] };
}
/** puts a new scene after scene i, on the way the story takes there */
export function insert(f: Film, i: number, fresh: Scene): Film { const s = f.scenes[i], n = s.next; return { ...f, scenes: [...f.scenes.slice(0, i), n ? { ...s, next: undefined } : s, n ? { ...fresh, next: n } : fresh, ...f.scenes.slice(i + 1)] }; }
/** takes scene i out; what led to it goes on to the scene after it, answers that led to it go away */
export function without(f: Film, i: number): Film {
  const gone = f.scenes[i].id, n = after(f, i), to = n < 0 || n === i ? 'end' : f.scenes[n].id;
  return { ...f, scenes: f.scenes.map((s, j) => { const w = s.ways?.filter((x) => x.to !== gone), next = s.next === gone ? to : j === i - 1 && !s.next && !s.ways?.length && f.scenes[i].next ? to : s.next; return { ...s, ways: w?.length ? w : undefined, ask: w?.length ? s.ask : undefined, next }; }).filter((_, j) => j !== i) };
}

/* ---------- one file that anybody can open and play ---------- */
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** f holds only scenes that can be reached, l is its time line and video shows them all in that order */
export async function page(f: Film, l: Line, video: Blob): Promise<Blob> {
  const way = { title: f.title, scenes: f.scenes.map((s, i) => ({ a: l.spans[i].a, b: l.spans[i].b, next: after(f, i), ask: s.ask || ASK, ways: (s.ways || []).map((w, k) => ({ t: w.t, to: goal(f, i, k) })) })) }, parts: string[] = [], step = 3 << 20;
  for (let i = 0; i < video.size; i += step) { const b = video.slice(i, i + step); parts.push('<script type="text/plain" class="v">', await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(b); }), '</script>'); }
  return new Blob([`<!doctype html><html lang="kn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(f.title)}</title><style>
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#000;color:#fff;font:600 18px/1.4 "Noto Sans Kannada",Tunga,"Nirmala UI",sans-serif}video{position:fixed;inset:0;width:100%;height:100%;object-fit:contain}
#box{position:fixed;inset:0;display:grid;align-content:center;justify-items:center;gap:12px;padding:20px;background:#0009;text-align:center;overflow:auto}#box[hidden]{display:none}h1{margin:0 0 6px;font-size:clamp(22px,5vw,40px);color:#ffd45c}
button{font:inherit;color:#fff;background:#2563eb;border:2px solid transparent;border-radius:12px;padding:12px 22px;min-height:48px;width:min(420px,100%);cursor:pointer}button:hover,button:focus-visible{border-color:#fff;outline:0}button.two{background:#1f2937}
</style></head><body><video id="film" playsinline preload="auto"></video><div id="box" role="dialog" aria-labelledby="t"><h1 id="t"></h1></div>`, ...parts, `<script>
var W=${JSON.stringify(way).replace(/</g, '\\u003c')},v=document.getElementById('film'),box=document.getElementById('box'),at=0,past=[],live=false;
var bits=[].map.call(document.querySelectorAll('.v'),function(s){var t=atob(s.textContent),a=new Uint8Array(t.length);for(var i=0;i<t.length;i++)a[i]=t.charCodeAt(i);s.remove();return a});v.src=URL.createObjectURL(new Blob(bits,{type:'video/mp4'}));bits=null;
function show(title,list){live=false;v.pause();box.textContent='';var h=document.createElement('h1');h.id='t';h.textContent=title;box.append(h);list.forEach(function(x,i){var b=document.createElement('button');b.textContent=x[0];if(x[2])b.className='two';b.onclick=x[1];box.append(b);if(!i)setTimeout(function(){b.focus()})});box.hidden=false}
function go(i){at=i;box.hidden=true;v.currentTime=W.scenes[i].a;live=true;v.play().catch(function(){show(W.title,[['ನೋಡಿ',function(){go(i)}]])})}
function ask(){var s=W.scenes[at],me=at;show(s.ask,s.ways.map(function(w){return[w.t,function(){past.push(me);w.to<0?end():go(w.to)}]}))}
function end(){var l=[['ಮೊದಲಿನಿಂದ ನೋಡಿ',function(){past=[];go(0)}]];if(past.length)l.unshift(['ಬೇರೆ ದಾರಿ ಆಯ್ಕೆಮಾಡಿ',function(){at=past.pop();v.currentTime=W.scenes[at].b-.5;ask()}]);show('ಮುಗಿಯಿತು',l)}
function look(){if(!live||v.seeking)return;var s=W.scenes[at],t=v.currentTime;if(s.ways.length){if(t>=s.b-.5)ask()}else if(t>=s.b-.06||v.ended){if(s.next<0)end();else if(s.next===at+1&&!v.ended)at=s.next;else go(s.next)}}
(function loop(){requestAnimationFrame(loop);look()})();v.ontimeupdate=v.onended=look;v.onclick=function(){if(live)v.paused?v.play():v.pause()};onkeydown=function(e){if(e.key===' '&&live){e.preventDefault();v.onclick()}};
show(W.title,[['ನೋಡಿ',function(){past=[];go(0)}]]);
</script></body></html>`], { type: 'text/html' });
}
