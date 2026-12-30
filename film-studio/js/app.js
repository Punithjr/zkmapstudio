// Page wiring: story box, cast, scene list, player, saving, realistic tab.
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'zkmap-film-studio-v1';
  const engine = new FS.Engine($('screen'));
  let state = null;
  let current = -1;

  const opts = (map, val) => Object.entries(map).map(([k, v]) => `<option value="${k}"${k === val ? ' selected' : ''}>${esc(v)}</option>`).join('');
  const note = t => { $('note').textContent = t || ''; };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
  }
  function changed() {
    state.film.title = state.title;
    engine.setFilm(state.film);
    $('clock').textContent = `${fmt(engine.T)} / ${fmt(engine.total())}`;
    renderReal();
    persist();
  }

  function make() {
    const old = state && state.film ? state.film.cast : [];
    const film = FS.parseStory(state.story);
    for (const c of film.cast) {
      const o = old.find(x => x.name === c.name);
      if (o) { c.color = o.color; c.kind = o.kind; }
    }
    film.title = state.title;
    state.film = film;
    renderAll();
    engine.draw(film.scenes.length ? 3.5 : 0);
    const v = FS.voiceStatus(film);
    note(!film.scenes.length ? 'Write a story first.' :
      `${film.scenes.length} scenes and ${film.cast.length} characters found.` +
      (v === 'no-kannada' ? ' No Kannada voice was found on this device, so narration may stay silent; subtitles still show.' : ''));
  }

  // ---- Cast ----
  function renderCast() {
    const box = $('cast');
    if (!state.film.cast.length) { box.innerHTML = '<p class="muted">No characters found yet. Name one like “ರಾಮು ಎಂಬ ಹುಡುಗ” or “a fox named Chaana”.</p>'; return; }
    box.innerHTML = state.film.cast.map(a => `
      <div class="actor" data-id="${a.id}">
        <canvas width="440" height="240"></canvas>
        <input type="text" id="nm-${a.id}" value="${esc(a.name)}" aria-label="Name">
        <div class="pair">
          <select id="kd-${a.id}" aria-label="Type">${opts(FS.KIND_LABEL, a.kind)}</select>
          <input type="color" id="cl-${a.id}" value="${a.color}" aria-label="Colour">
        </div>
      </div>`).join('');
    drawCast();
  }
  function drawCast() {
    for (const el of document.querySelectorAll('.actor')) {
      const a = state.film.cast.find(c => c.id === el.dataset.id);
      const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      const h = FS.actorHeight(a), s = Math.min(0.75, 200 / h);
      FS.drawActor(ctx, a, 220, 225, s, 1.2, { face: 1, mood: 'happy' });
    }
  }

  // ---- Scenes ----
  function renderScenes() {
    const cast = state.film.cast;
    $('scenes').innerHTML = state.film.scenes.map((s, i) => `
      <div class="scene" data-i="${i}">
        <div><canvas width="320" height="180" title="Show this scene"></canvas></div>
        <div>
          <span class="num">ದೃಶ್ಯ ${i + 1}</span>
          <textarea id="tx-${i}" aria-label="Scene ${i + 1} text">${esc(s.text)}</textarea>
          <div class="meta">
            <select id="pl-${i}" aria-label="Place">${opts(FS.PLACE_LABEL, s.place)}</select>
            <select id="tm-${i}" aria-label="Time">${opts(FS.TIME_LABEL, s.time)}</select>
            <select id="md-${i}" aria-label="Mood">${opts(FS.MOOD_LABEL, s.mood)}</select>
            <label class="chk">Seconds <input type="number" id="du-${i}" min="2" max="60" step="0.5" value="${s.dur}"></label>
          </div>
          <div class="meta">
            ${cast.map(a => `<label class="chk"><input type="checkbox" id="in-${i}-${a.id}"${s.chars.includes(a.id) ? ' checked' : ''}> ${esc(a.name)}</label>`).join('')}
          </div>
          <div class="meta">
            <button data-act="from" data-i="${i}">▶ Play from here</button>
            <button data-act="del" data-i="${i}">Remove</button>
          </div>
        </div>
      </div>`).join('') + '<button id="btnAdd">+ Add scene</button>';
    drawThumbs();
  }
  function drawThumbs() {
    document.querySelectorAll('.scene').forEach(el => {
      const i = +el.dataset.i, cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
      ctx.save(); ctx.scale(cv.width / FS.W, cv.height / FS.H);
      FS.drawScene(ctx, state.film, i, Math.min(2.5, state.film.scenes[i].dur / 2), { noSubs: true, noFade: true });
      ctx.restore();
    });
  }
  function sceneStart(i) { return FS.timeline(state.film).segs.find(s => s.type === 'scene' && s.i === i).at; }
  function mark(i) {
    if (i === current) return;
    current = i;
    document.querySelectorAll('.scene').forEach(el => el.classList.toggle('on', +el.dataset.i === i));
  }

  // ---- Realistic tab ----
  function renderReal() {
    $('routes').innerHTML = FS.ROUTES.map(r => `<div class="route"><h4>${esc(r.h)}</h4><span class="need">${esc(r.need)}</span><ul>${r.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('');
    $('sheet').innerHTML = state.film.cast.map(a => `<div><b>${esc(a.name)}</b> · ${esc(FS.KIND_LABEL[a.kind])}<br><span class="small">${esc(FS.describe(a))}. Use the same seed and this exact description in every shot.</span></div>`).join('') || '<p class="muted">No characters yet.</p>';
    $('shots').innerHTML = FS.shotList(state.film).map(s => `<div class="shot"><b>Shot ${s.scene}</b> · ${s.seconds}s · seed ${s.seed}<br><span class="small muted">${esc(s.story_text)}</span><code>${esc(s.prompt)}</code></div>`).join('');
  }

  function renderAll() {
    $('title').value = state.title;
    $('story').value = state.story;
    renderCast(); renderScenes(); changed();
  }

  // ---- Saving files ----
  let dl = null;
  if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { dl = d; }).catch(() => { });
  async function saveFile(filename, data) {
    if (!window.claude) { // running on your own computer or server
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      a.download = filename; a.click(); return true;
    }
    if (!dl) { note('Saving files works when this page is opened on claude.ai in a browser, or when you run the studio from your own site.'); return false; }
    try { await dl.save({ filename, data }); note('Saved.'); return true; }
    catch (e) { note(e && e.code === 'declined' ? 'Not saved.' : 'This file could not be saved here.'); return false; }
  }

  // ---- Events ----
  $('btnMake').onclick = () => { state.story = $('story').value; state.title = $('title').value.trim(); make(); };
  $('btnSampleKn').onclick = () => { Object.assign(state, FS.SAMPLES.kn); make(); };
  $('btnSampleEn').onclick = () => { Object.assign(state, FS.SAMPLES.en); make(); };
  $('title').oninput = e => { state.title = e.target.value; changed(); };
  $('story').oninput = e => { state.story = e.target.value; persist(); };

  $('cast').addEventListener('input', e => {
    const m = e.target.id.match(/^(nm|kd|cl)-(c\d+)$/); if (!m) return;
    const a = state.film.cast.find(c => c.id === m[2]);
    if (m[1] === 'nm') a.name = e.target.value || a.name;
    if (m[1] === 'kd') a.kind = e.target.value;
    if (m[1] === 'cl') a.color = e.target.value;
    drawCast(); drawThumbs(); changed();
    if (m[1] === 'nm') document.querySelectorAll(`[id$="-${a.id}"]`).forEach(cb => { if (cb.type === 'checkbox') cb.parentNode.lastChild.textContent = ' ' + a.name; });
  });

  $('scenes').addEventListener('input', e => {
    const m = e.target.id.match(/^(tx|pl|tm|md|du|in)-(\d+)(?:-(c\d+))?$/); if (!m) return;
    const s = state.film.scenes[+m[2]];
    if (m[1] === 'tx') {
      s.text = e.target.value;
      const re = FS.parseStory(s.text);
      // keep the scene's own settings, refresh who talks
      s.lines = re.scenes[0] ? re.scenes[0].lines.map(l => {
        const c = re.cast.find(x => x.id === l.who);
        const mine = c && state.film.cast.find(x => x.name === c.name || (!c.named && x.kind === c.kind));
        return { who: mine ? mine.id : s.chars[0] || null, text: l.text };
      }) : [];
    }
    if (m[1] === 'pl') s.place = e.target.value;
    if (m[1] === 'tm') s.time = e.target.value;
    if (m[1] === 'md') s.mood = e.target.value;
    if (m[1] === 'du') s.dur = Math.max(2, Math.min(60, +e.target.value || 5));
    if (m[1] === 'in') s.chars = e.target.checked ? [...new Set([...s.chars, m[3]])] : s.chars.filter(x => x !== m[3]);
    drawThumbs(); changed();
  });

  $('scenes').addEventListener('click', e => {
    const b = e.target.closest('button'), cv = e.target.closest('canvas');
    if (cv) { const i = +cv.closest('.scene').dataset.i; engine.stop(); engine.draw(sceneStart(i) + 1.5); mark(i); return; }
    if (!b) return;
    if (b.id === 'btnAdd') {
      const last = state.film.scenes[state.film.scenes.length - 1];
      state.film.scenes.push({ text: 'ಹೊಸ ದೃಶ್ಯ · New scene', place: last ? last.place : 'forest', time: last ? last.time : 'day', mood: 'calm', chars: last ? [...last.chars] : [], lines: [], dur: 5 });
      renderScenes(); changed(); return;
    }
    const i = +b.dataset.i;
    if (b.dataset.act === 'from') play(sceneStart(i));
    if (b.dataset.act === 'del') { state.film.scenes.splice(i, 1); renderScenes(); changed(); }
  });

  engine.onTick = (T, seg) => {
    $('prog').style.width = `${(T / engine.total()) * 100}%`;
    $('clock').textContent = `${fmt(T)} / ${fmt(engine.total())}`;
    if (seg) mark(seg.type === 'scene' ? seg.i : -1);
  };
  engine.onEnd = () => { $('btnRec').disabled = false; $('btnPlay').disabled = false; };

  function play(from = 0) {
    if (!state.film.scenes.length) { note('Make scenes first.'); return; }
    note('');
    engine.play({ music: $('optMusic').checked, voice: $('optVoice').checked, from });
  }
  $('btnPlay').onclick = () => play(0);
  $('btnStop').onclick = () => { engine.stop(); $('btnRec').disabled = false; $('btnPlay').disabled = false; };

  let lastVideo = null;
  $('btnRec').onclick = () => {
    if (!window.MediaRecorder || !$('screen').captureStream) { note('This browser cannot record video. Try Chrome or Edge on a computer.'); return; }
    if (!state.film.scenes.length) { note('Make scenes first.'); return; }
    $('btnRec').disabled = true; $('btnPlay').disabled = true;
    note(`Recording the ${fmt(engine.total())} film. Keep this tab open and in front until it ends. Music and subtitles go into the video; the narration voice does not.`);
    engine.onRecorded = (blob, ext) => {
      lastVideo = { blob, ext };
      const v = $('outVideo'); v.hidden = false; v.src = URL.createObjectURL(blob);
      note(`Your video is ready (${(blob.size / 1048576).toFixed(1)} MB). Watch it below.`);
      $('btnSaveVid').hidden = false;
    };
    engine.play({ music: $('optMusic').checked, voice: false, record: true });
  };
  const sv = document.createElement('button');
  sv.id = 'btnSaveVid'; sv.className = 'primary'; sv.hidden = true; sv.textContent = '⬇ Save video';
  $('btnRec').after(sv);
  sv.onclick = () => lastVideo && saveFile(`${(state.title || 'film').replace(/[\\/:*?"<>|]/g, '').slice(0, 60) || 'film'}.${lastVideo.ext}`, lastVideo.blob);

  $('btnSave').onclick = () => saveFile('film-project.json', JSON.stringify({ app: 'zkmap-film-studio', v: 1, title: state.title, story: state.story, film: state.film }, null, 2));
  $('fileOpen').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d.film || !Array.isArray(d.film.scenes) || !Array.isArray(d.film.cast)) throw 0;
      state = { title: String(d.title || ''), story: String(d.story || ''), film: d.film };
      renderAll(); engine.draw(3.5); note('Project opened.');
    } catch (err) { note('That file is not a film project.'); }
    e.target.value = '';
  };

  $('btnCopyPrompts').onclick = () => {
    const txt = FS.shotList(state.film).map(s => `Shot ${s.scene} (${s.seconds}s, seed ${s.seed})\n${s.prompt}\nNegative: ${s.negative}`).join('\n\n');
    navigator.clipboard.writeText(txt).then(() => note('Prompts copied.'), () => note('Copy was blocked here. Select the prompts and copy them by hand.'));
  };
  $('btnSavePack').onclick = () => saveFile('prompt-pack.json', JSON.stringify({
    title: state.title,
    characters: state.film.cast.map(a => ({ name: a.name, kind: a.kind, description: FS.describe(a) })),
    shots: FS.shotList(state.film)
  }, null, 2));

  function tab(real) {
    $('tabAnim').setAttribute('aria-selected', !real); $('tabReal').setAttribute('aria-selected', real);
    $('animPanel').hidden = real; $('realPanel').hidden = !real;
  }
  $('tabAnim').onclick = () => tab(false);
  $('tabReal').onclick = () => tab(true);

  // ---- Start ----
  function start(data) {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
    const from = data && data.film ? data : saved && saved.film ? saved : null;
    if (from) { state = from; renderAll(); engine.draw(3.5); }
    else { state = { ...FS.SAMPLES.kn }; make(); }
    window.claude?.hot?.snapshot?.(() => state);
  }
  const hot = window.claude?.hot;
  hot && hot.ready ? hot.ready(start) : start(hot?.data ?? {});

  // Redraw once the Kannada fonts arrive, so text on the canvas is sharp.
  if (document.fonts) Promise.all([
    document.fonts.load('500 32px "Noto Sans Kannada"', 'ಕನ್ನಡ'),
    document.fonts.load('700 84px "Baloo Tamma 2"', 'ಕನ್ನಡ')
  ]).then(() => { if (state && !engine.playing) { engine.draw(engine.T); drawThumbs(); } }).catch(() => { });
}
