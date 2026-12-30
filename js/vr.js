// VR Studio: 180° / 360° ನೋಡುವುದು, ಪರಿವರ್ತಿಸುವುದು, headset ನಲ್ಲಿ ನೋಡುವುದು (WebGL + WebXR).
import { drawFrame } from './draw.js';
import { exportMp4, filmSource } from './export.js';

const VS = 'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
// look(): what one eye sees in a direction. The viewer, the headset and the converter all use it.
const FS = `precision highp float;varying vec2 q;
uniform sampler2D L,R,B;uniform int src,mode;uniform float eye,arc,asp,hemi;uniform mat3 rot;uniform vec4 fov;
const float PI=3.14159265;
vec3 look(vec3 d,float e){
  float lon=atan(d.x,-d.z),lat=asin(clamp(d.y,-1.,1.));
  if(src==1)return texture2D(L,vec2(lon/(2.*PI)+.5,.5-lat/PI)).rgb;
  if(src==2){if(abs(lon)>PI*.5)return vec3(0.);float u=(lon/PI+.5)*.5;return texture2D(L,vec2(clamp(u,.001,.499)+(e>0.?.5:0.),.5-lat/PI)).rgb;}
  float w=arc,h=arc/asp,u=lon/w+.5,v=.5-tan(clamp(lat,-1.5,1.5))/h;
  vec3 amb=texture2D(B,vec2(.5+.33*sin(lon),.5-.33*sin(lat))).rgb*(.5-.2*smoothstep(.4,1.5,abs(lat)));
  if(hemi>.5&&abs(lon)>PI*.5)return vec3(0.);
  vec2 o=max(vec2(-u,-v),vec2(u,v)-1.);float s=1.-smoothstep(-.012,.002,max(o.x,o.y));
  vec2 c=clamp(vec2(u,v),0.,1.);vec3 p=e>0.?texture2D(R,c).rgb:texture2D(L,c).rgb;return mix(amb,p,s);
}
void main(){
  if(mode==1){float lon=q.x*PI;float lat=q.y*PI*.5;gl_FragColor=vec4(look(vec3(sin(lon)*cos(lat),sin(lat),-cos(lon)*cos(lat)),eye),1.);return;}
  if(mode==2){float e=q.x<0.?-1.:1.;float x=q.x<0.?q.x*2.+1.:q.x*2.-1.;float lon=x*PI*.5,lat=q.y*PI*.5;gl_FragColor=vec4(look(vec3(sin(lon)*cos(lat),sin(lat),-cos(lon)*cos(lat)),e),1.);return;}
  vec3 d=normalize(vec3(mix(fov.x,fov.y,q.x*.5+.5),mix(fov.z,fov.w,q.y*.5+.5),-1.));gl_FragColor=vec4(look(rot*d,eye),1.);
}`;
function renderer(canvas) {
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true, xrCompatible: true, antialias: false }); if (!gl) return null;
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(pr, o); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(pr, n), u = Object.fromEntries(['L', 'R', 'B', 'src', 'mode', 'eye', 'arc', 'asp', 'hemi', 'rot', 'fov'].map((n) => [n, U(n)])), tex = ['L', 'R', 'B'].map((n, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(u[n], i); return t; });
  const small = document.createElement('canvas'); small.width = small.height = 3; const sc = small.getContext('2d'), mid = document.createElement('canvas'); mid.width = mid.height = 24; const mc = mid.getContext('2d'); sc.imageSmoothingQuality = mc.imageSmoothingQuality = 'high';
  return {
    gl, max: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    feed(l, r) { const put = (i, s) => { gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s); }; put(0, l); put(1, r || l); mc.drawImage(l, 0, 0, 24, 24); sc.drawImage(mid, 0, 0, 3, 3); put(2, small); },
    set({ src, arc, asp, hemi }) { gl.uniform1i(u.src, src); gl.uniform1f(u.arc, arc); gl.uniform1f(u.asp, asp); gl.uniform1f(u.hemi, hemi ? 1 : 0); },
    equirect(sbs) { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform1i(u.mode, sbs ? 2 : 1); gl.uniform1f(u.eye, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    view(vp, rot, fov, eye) { gl.viewport(...vp); gl.uniform1i(u.mode, 0); gl.uniform1f(u.eye, eye); gl.uniformMatrix3fv(u.rot, false, rot); gl.uniform4f(u.fov, ...fov); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  };
}

export function initVr({ $, say, clock, opts, give, fname, storyFilm }) {
  const cv = $('vcanvas'); let R = null, yaw = 0, pitch = 0, zoom = 1.65, S = null, playing = null, pos = 0, busy = false, stop = false, out = null, xr = null, tick = 0, draft = null, gen = 0, opening = null, pending = false, key = null;
  // VR choices are kept in this browser; the chosen character belongs to one story, so its key is kept too
  const VK = 'zkmap-vr-v1', KEPT = { fmt: 'vfmt', size: 'vsize', q: 'vq' }, old = (() => { try { return JSON.parse(localStorage.getItem(VK)) || {}; } catch { return {}; } })();
  for (const [k, id] of Object.entries(KEPT)) if (old[k] && (id === 'vsize' || [...$(id).options].some((o) => o.value === old[k]))) $(id).value = old[k];
  const keep = () => { try { localStorage.setItem(VK, JSON.stringify({ ...Object.fromEntries(Object.entries(KEPT).map(([k, id]) => [k, $(id).value])), key, char: $('vchar').value, pov: $('vpov').checked })); } catch {} };
  const kind = () => $('vsrc').value, fmt = () => (kind() === 'story' || kind() === 'flat' ? $('vfmt').value : kind()), arc = () => $('vsize').value / 180 * Math.PI;
  try { R = renderer(cv); } catch (e) { console.error(e); } if (!R) say('ಈ browser ನಲ್ಲಿ WebGL ಇಲ್ಲ. Chrome ಬಳಸಿ.', 1);

  // S: {total, W, H, stereo, audio, video, at(t) -> [left, right]}
  function fromFilm({ film, audio }, scale) { const mk = () => { const c = document.createElement('canvas'); c.width = film.W * scale; c.height = film.H * scale; return [c, c.getContext('2d', { alpha: false })]; }, [a, ax] = mk(), [b, bx] = mk(); const kinds = window.__studio.KINDS; return { total: film.total, W: film.W, H: film.H, film, audio, at(t, two) { drawFrame(ax, film, kinds, t, { scale, eye: two ? -1 : 0 }); if (two) drawFrame(bx, film, kinds, t, { scale, eye: 1 }); return [a, two ? b : a]; } }; }
  // one load at a time: preview and play share it, and a load made for older choices is dropped
  async function open() {
    while (!S) {
      if (opening && opening.gen !== gen) { await opening.job.catch(() => {}); continue; }
      const g = gen, o = (opening ||= { gen, job: load().finally(() => (opening = null)) });
      let s; try { s = await o.job; } catch (e) { if (g !== gen) continue; throw e; }
      if (g === gen) S = s;
    }
    draft = null; return S;
  }
  // the story's picture can be shown at once; the voices take a few seconds
  function sketch() { const film = window.__studio?.film, ch = $('vchar').value, it = film?.items.find((x) => x.beat && (!ch || x.beat.cast.includes(ch))); if (!it) return; draft = fromFilm({ film: ch && $('vpov').checked ? { ...film, pov: ch } : film }, 1); draft.pos = it.t + it.d * 0.4; paint(); }
  async function load() {
    if (kind() === 'story') { say('ಕಥೆ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…'); const r = await storyFilm($('vchar').value, $('vpov').checked && !!$('vchar').value); if (!r) throw new Error('none'); const s = fromFilm(r, 1); s.raw = r; say($('vchar').value ? 'ಆಯ್ದ ಪಾತ್ರದ ದೃಶ್ಯಗಳು ಮಾತ್ರ' : 'ಪರದೆಯನ್ನು ಎಳೆದು ಸುತ್ತ ನೋಡಿ.'); return s; }
    const f = $('vfile').files[0]; if (!f) throw new Error('file');
    const v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(f); await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error('type')); });
    if (!isFinite(v.duration)) { v.currentTime = 1e7; await new Promise((ok) => (v.onseeked = ok)); v.currentTime = 0; await new Promise((ok) => (v.onseeked = ok)); }
    const s = { total: v.duration, W: v.videoWidth, H: v.videoHeight, video: v, blob: f, at: () => [v, v] }; say('ಪರದೆಯನ್ನು ಎಳೆದು ಸುತ್ತ ನೋಡಿ.'); return s;
  }
  const reset = () => { halt(); if (S?.video) URL.revokeObjectURL(S.video.src); S = draft = null; gen++; pos = 0; out = null; $('vresult').hidden = true; };
  const setup = (r, V = S || draft) => r.set({ src: kind() === 'eq360' ? 1 : kind() === 'sbs180' ? 2 : 0, arc: arc(), asp: V.W / V.H, hemi: fmt() === '180' });
  const rot = () => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch); return new Float32Array([a, 0, -b, b * d, c, a * d, b * c, -d, a * c]); };
  function paint(feed = true) {
    const V = S || draft; if (!R || !V || busy || xr) return; const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio)) || 960, h = Math.round(w * 9 / 16); if (cv.width !== w) { cv.width = w; cv.height = h; }
    if (feed) R.feed(...V.at(S ? pos : V.pos, false)); setup(R); const t = 0.75 * zoom, plain = fmt() === 'normal';
    if (plain) { R.set({ src: 0, arc: 0.1, asp: V.W / V.H, hemi: false }); const y = Math.max(1 / (V.W / V.H) / 2, 9 / 16 / 2) * 0.1; R.view([0, 0, w, h], new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), [-y * 16 / 9, y * 16 / 9, -y, y], -1); }
    else R.view([0, 0, w, h], rot(), [-t, t, -t * 9 / 16, t * 9 / 16], -1);
    if (S) $('vseek').value = pos / S.total * 1000; $('vtime').textContent = `${clock(S ? pos : 0)} / ${clock(V.total)}`;
  }
  function halt() { pending = false; if (!playing) return; cancelAnimationFrame(playing.raf); if (playing.src) { playing.src.onended = null; try { playing.src.stop(); } catch {} playing.ctx.close(); } else S?.video?.pause(); playing = null; $('vplay').textContent = 'ನೋಡಿ'; }
  const now = () => (playing ? (playing.src ? playing.ctx.currentTime - playing.t0 : S.video.currentTime) : pos);
  const fail = (e) => { console.error(e); say({ file: 'ಮೊದಲು video file ಆಯ್ಕೆಮಾಡಿ.', type: 'ಈ video ತೆರೆಯಲಾಗಲಿಲ್ಲ. MP4 (H.264) ಅಥವಾ WebM ಬಳಸಿ.', none: 'ಈ ಪಾತ್ರಕ್ಕೆ ದೃಶ್ಯಗಳಿಲ್ಲ.', busy: 'ಇನ್ನೊಂದು ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ, ಸ್ವಲ್ಪ ಕಾಯಿರಿ.', 'no-codec': 'ಈ ಗುಣಮಟ್ಟ ಈ computer ನಲ್ಲಿ ಆಗುವುದಿಲ್ಲ. 2K ಆಯ್ಕೆಮಾಡಿ.', 'no-webcodecs': 'ಹೊಸ Chrome ಅಥವಾ Edge ಬಳಸಿ.' }[e.message] || 'ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 1); };
  async function play() {
    if (busy || pending) return; if (playing) { halt(); return; } pending = true; const ctx = kind() === 'story' ? new AudioContext() : null;
    try { await open(); if (!pending) { ctx?.close(); return; } if (pos >= S.total - 0.1) pos = 0; if (S.video) { S.video.currentTime = pos; await S.video.play(); playing = {}; ctx?.close(); } else { const src = ctx.createBufferSource(); src.buffer = S.audio; src.connect(ctx.destination); await ctx.resume(); src.start(0, pos); playing = { src, ctx, t0: ctx.currentTime - pos }; } }
    catch (e) { pending = false; ctx?.close(); return fail(e); }
    pending = false; $('vplay').textContent = 'ನಿಲ್ಲಿಸಿ'; const step = () => { if (!playing) return; pos = now(); if (pos >= S.total - 0.03 || S.video?.ended) { halt(); pos = 0; return; } paint(); playing.raf = requestAnimationFrame(step); }; step();
  }
  async function make() {
    if (busy) { stop = true; return; } if (kind() !== 'story' && kind() !== 'flat') return; halt(); stop = false;
    try {
      await open(); busy = true; $('vmake').textContent = 'ರದ್ದು ಮಾಡಿ'; const f = fmt(), wide = +$('vq').value, show = (p) => { say(`Video ತಯಾರಾಗುತ್ತಿದೆ ${Math.round(p * 100)}%`); $('vbar').style.width = `${p * 100}%`; };
      let audio = S.audio, src; if (S.video) { say('ಶಬ್ದ ಓದಲಾಗುತ್ತಿದೆ…'); try { const c = new OfflineAudioContext(2, 1, 48000); audio = await c.decodeAudioData(await S.blob.arrayBuffer()); } catch { audio = null; } }
      const seek = (t) => new Promise((ok) => { const v = S.video, T = Math.min(t, S.total - 0.001); if (Math.abs(v.currentTime - T) < 1e-4 && v.readyState > 1) return ok(); const end = setTimeout(ok, 3000); v.onseeked = () => { clearTimeout(end); ok(); }; v.currentTime = T; });
      const fps = S.video ? 30 : 24;
      if (f === 'normal' && !S.video) src = filmSource(S.film, window.__studio.KINDS, wide / Math.max(S.W, S.H));
      else if (f === 'normal') { const k = Math.min(1, wide / Math.max(S.W, S.H)), c = document.createElement('canvas'); c.width = Math.round(S.W * k / 2) * 2; c.height = Math.round(S.H * k / 2) * 2; const x = c.getContext('2d'); src = { W: c.width, H: c.height, fps, total: S.total, frame: async (t) => { await seek(t); x.drawImage(S.video, 0, 0, c.width, c.height); return c; } }; }
      else {
        const k = document.createElement('canvas'); k.width = wide; k.height = wide / 2; const r = renderer(k), q = S.video ? S : fromFilm(S.raw, wide > 2000 ? 1.5 : 1); if (!r || r.max < wide) throw new Error('no-codec'); setup(r);
        src = { W: k.width, H: k.height, fps, total: S.total, frame: async (t) => { if (S.video) await seek(t); r.feed(...q.at(t, f === '180')); r.equirect(f === '180'); return k; }, done: () => r.gl.getExtension('WEBGL_lose_context')?.loseContext() };
      }
      let blob; try { blob = await exportMp4(src, audio, show, () => stop, f === 'normal' ? null : f); } finally { src.done?.(); }
      if (!blob) { say('ರದ್ದಾಯಿತು'); return; } out = { blob, f }; $('vresult').hidden = false; $('vinfo').textContent = `${{ 180: 'VR 180° 3D', 360: '360°', normal: 'ಸಾಮಾನ್ಯ' }[f]}, ${src.W}×${src.H}, ${clock(S.total)} ನಿಮಿಷ, ${(blob.size / 1e6).toFixed(1)} MB`; say('Video ಸಿದ್ಧವಾಗಿದೆ. ಕೆಳಗೆ download ಮಾಡಿ.');
    } catch (e) { fail(e); } finally { busy = false; $('vmake').textContent = 'VR MP4 ತಯಾರಿಸಿ'; $('vbar').style.width = 0; if (S?.video) S.video.onseeked = null; paint(); }
  }
  async function headset() {
    if (xr) { xr.end(); return; } if (!navigator.xr || !(await navigator.xr.isSessionSupported('immersive-vr').catch(() => false))) return say('Headset ಸಿಗಲಿಲ್ಲ. VR headset ನ browser ನಲ್ಲಿ (ಉದಾ: Quest Browser) ನಿಮ್ಮ website ತೆರೆದು ಇದನ್ನು ಒತ್ತಿ.', 1);
    try {
      const s = await navigator.xr.requestSession('immersive-vr'), gl = R.gl; await gl.makeXRCompatible(); s.updateRenderState({ baseLayer: new XRWebGLLayer(s, gl) }); const ref = await s.requestReferenceSpace('local'); xr = s; if (!playing) await play();
      s.onend = () => { xr = null; halt(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); paint(); }; s.onselect = () => (playing ? halt() : play());
      const step = (_, fr) => { if (!xr) return; s.requestAnimationFrame(step); const pose = fr.getViewerPose(ref); if (!pose || !S) return; const two = kind() === 'story' && fmt() !== 'normal'; R.feed(...S.at(Math.min(now(), S.total - 0.05), two)); setup(R); const l = s.renderState.baseLayer; gl.bindFramebuffer(gl.FRAMEBUFFER, l.framebuffer); for (const v of pose.views) { const p = v.projectionMatrix, m = v.transform.matrix, b = l.getViewport(v); R.view([b.x, b.y, b.width, b.height], new Float32Array([m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]]), [(p[8] - 1) / p[0], (p[8] + 1) / p[0], (p[9] - 1) / p[5], (p[9] + 1) / p[5]], v.eye === 'right' ? 1 : -1); } }; s.requestAnimationFrame(step);
    } catch (e) { xr = null; fail(e); }
  }
  const ui = () => { const st = kind() === 'story', conv = st || kind() === 'flat'; $('vfileL').hidden = st; $('vstory').style.display = st ? 'grid' : 'none'; for (const id of ['vfmtL', 'vsizeL', 'vqL', 'vmake']) $(id).hidden = !conv; $('vsizeL').hidden = !conv || fmt() === 'normal'; $('vpov').disabled = !$('vchar').value; };
  $('vsrc').onchange = () => { if (busy) return; reset(); $('vfile').value = ''; ui(); if (kind() === 'story') preview(); else say('Video file ಆಯ್ಕೆಮಾಡಿ.'); };
  const preview = async () => { reset(); if (kind() === 'story') sketch(); try { await open(); if (pending || playing) return; pos = Math.min(3.8, S.total / 2); if (S.video) { S.video.currentTime = pos; await new Promise((r) => (S.video.onseeked = r)); } paint(); } catch (e) { fail(e); } };
  $('vfile').onchange = () => { if (!busy) preview(); }; for (const id of ['vchar', 'vpov']) $(id).onchange = () => { if (!busy) { ui(); keep(); preview(); } }; $('vq').onchange = keep; $('vsize').onchange = keep; $('vfmt').onchange = () => { ui(); keep(); yaw = pitch = 0; paint(); }; $('vsize').oninput = () => paint(false);
  $('vplay').onclick = play; $('vmake').onclick = make; $('vxr').onclick = headset; $('vsave').onclick = () => out && give(out.blob, fname(out.f === 'normal' ? '-video.mp4' : `-VR${out.f}.mp4`));
  $('vseek').oninput = (e) => { if (!S || busy) return; halt(); pos = e.target.value / 1000 * S.total; if (S.video) { S.video.onseeked = () => paint(); S.video.currentTime = pos; } else paint(); };
  const turn = (x, y) => { yaw += x; pitch = Math.max(-1.45, Math.min(1.45, pitch + y)); if (!playing) paint(false); }; let drag = null;
  cv.onpointerdown = (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch {} }; cv.onpointermove = (e) => { if (!drag) return; const k = 1.5 * zoom / cv.clientWidth; turn((e.clientX - drag[0]) * k, (e.clientY - drag[1]) * k); drag = [e.clientX, e.clientY]; }; cv.onpointerup = cv.onpointercancel = () => (drag = null);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.max(0.4, Math.min(2.2, zoom * (1 + e.deltaY * 0.001))); if (!playing) paint(false); }, { passive: false });
  cv.onkeydown = (e) => { const k = { ArrowLeft: [0.1, 0], ArrowRight: [-0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key]; if (k) { e.preventDefault(); turn(...k); } };
  addEventListener('hashchange', () => { if (location.hash === '#vr' && !S && kind() === 'story') preview(); }); if (location.hash === '#vr') tick = setTimeout(preview, 50); void tick; ui();
  return { halt, story(P) { const again = key === null && old.key === P.key, v = again ? old.char : $('vchar').value; key = P.key; if (again) $('vpov').checked = !!old.pov; $('vchar').innerHTML = opts({ '': 'ಎಲ್ಲಾ ಪಾತ್ರಗಳು (ಪೂರ್ತಿ ಕಥೆ)', ...Object.fromEntries(P.chars.map((c) => [c.id, `${c.name} ಮಾತ್ರ`])) }, v); ui(); if (kind() === 'story' && !busy) { if (location.hash === '#vr') preview(); else reset(); } } };
}
