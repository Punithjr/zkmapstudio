// Story → cast + scenes, using only the word lists in lexicon.js. No AI service.
(function () {
  const isKn = s => /[\u0C80-\u0CFF]/.test(s);
  const SPLIT = /[\s.,!?;:।|“”"‘’'()\-—…]+/;

  // Build lookup tables once.
  const exact = new Map();   // English word -> {cat,id}
  const stems = [];          // Kannada stems, longest first
  for (const cat of ['place', 'time', 'mood', 'kind']) {
    for (const [id, words] of Object.entries(FS.LEX[cat])) {
      for (const w of words) {
        if (isKn(w)) stems.push({ w, cat, id });
        else exact.set(w.toLowerCase(), { cat, id });
      }
    }
  }
  stems.sort((a, b) => b.w.length - a.w.length);

  function lookup(token) {
    if (!token) return null;
    if (isKn(token)) {
      for (const s of stems) if (token.startsWith(s.w)) return s;
      return null;
    }
    const t = token.toLowerCase();
    return exact.get(t) || (t.endsWith('es') && exact.get(t.slice(0, -2))) ||
      (t.endsWith('s') && exact.get(t.slice(0, -1))) || null;
  }
  const tokens = s => s.split(SPLIT).filter(Boolean);
  const tags = s => tokens(s).map(lookup).filter(Boolean);
  const first = (list, cat) => (list.find(x => x.cat === cat) || {}).id;

  const PALETTE = ['#d64545', '#2f7fd6', '#e0a106', '#2b9d6f', '#9b4dca', '#e86a1c', '#1aa3a3', '#c2407e'];
  function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) >>> 0; return h; }

  function findCast(story) {
    const kn = isKn(story);
    const cast = [];
    const add = (name, kind, named) => {
      if (!kind || cast.some(c => c.name === name)) return;
      cast.push({ id: 'c' + cast.length, name, kind, named, color: PALETTE[hash(name) % PALETTE.length] });
    };
    // Kannada: "<name> ಎಂಬ (ಹೆಸರಿನ) <kind>"
    for (const m of story.matchAll(/([^\s.,!?“”"]+)\s+ಎಂಬ(?:\s+ಹೆಸರಿನ)?\s+([^\s.,!?“”"]+)/g)) {
      const t = lookup(m[2]);
      if (t && t.cat === 'kind') add(m[1], t.id, true);
    }
    // English: "a rabbit named Chinnu"
    for (const m of story.matchAll(/\b(?:named|called)\s+([A-Z][\w]+)/g)) {
      const before = tokens(story.slice(Math.max(0, m.index - 40), m.index)).map(lookup).filter(t => t && t.cat === 'kind');
      add(m[1], before.length ? before[before.length - 1].id : (kn ? 'boy' : 'boy'), true);
    }
    // Any other kind word becomes an unnamed character.
    const seen = new Set(cast.map(c => c.kind));
    for (const t of tags(story)) {
      if (t.cat !== 'kind' || seen.has(t.id)) continue;
      seen.add(t.id);
      const label = FS.KIND_LABEL[t.id].split(' · ');
      add(kn ? label[0] : label[1], t.id, false);
    }
    return cast;
  }

  // Which cast members are in this piece of text?
  function present(text, cast) {
    const toks = tokens(text);
    const ids = [];
    for (const c of cast) {
      const byName = c.named && toks.some(t => t.startsWith(c.name));
      const byKind = toks.some(t => { const x = lookup(t); return x && x.cat === 'kind' && x.id === c.kind; }) &&
        cast.find(o => o.kind === c.kind) === c;
      if (byName || byKind) ids.push(c.id);
    }
    return ids;
  }

  // Positions where a cast member is mentioned, outside quotes.
  function mentions(text, c, cast) {
    const out = [];
    for (const m of text.matchAll(/[^\s.,!?;:।|“”"‘’'()\-—…]+/g)) {
      const t = m[0], x = lookup(t);
      if ((c.named && t.startsWith(c.name)) || (x && x.cat === 'kind' && x.id === c.kind && cast.find(o => o.kind === c.kind) === c)) out.push(m.index);
    }
    return out;
  }
  // The speaker of a quote: the nearest character named before it, else after it.
  function speaker(s, at, len, cast) {
    const outside = s.slice(0, at).replace(/[“"][^”"]*[”"]/g, q => ' '.repeat(q.length)) + ' '.repeat(len) + s.slice(at + len).replace(/[“"][^”"]*[”"]/g, q => ' '.repeat(q.length));
    let best = null, bestAt = -1, after = null, afterAt = Infinity;
    for (const c of cast) for (const i of mentions(outside, c, cast)) {
      if (i < at && i > bestAt) { best = c.id; bestAt = i; }
      if (i > at && i < afterAt) { after = c.id; afterAt = i; }
    }
    return best || after;
  }

  function sentences(p) {
    // Quoted speech stays whole even when it has a full stop inside it.
    // A quote that ends with . ! or ? also ends its sentence.
    return p.replace(/([.!?।]["”])\s+/g, '$1\n').split('\n').flatMap(x => x.match(/(?:“[^”]*”|"[^"]*"|[^.!?।“"])+(?:[.!?।]+|$)/g) || []).map(s => s.trim()).filter(Boolean);
  }

  function makeScenes(story, cast) {
    let paras = story.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    if (paras.length === 1) {
      const ss = sentences(paras[0]);
      if (ss.length > 3) { paras = []; for (let i = 0; i < ss.length; i += 2) paras.push(ss.slice(i, i + 2).join(' ')); }
    }
    paras = paras.slice(0, 20);
    let place = 'forest', time = 'day';
    let firstScene = true;
    return paras.map(text => {
      const tg = tags(text.replace(/[“"][^”"]*[”"]/g, ' '));
      const p = first(tg, 'place'), tm = first(tg, 'time');
      if (p) place = p; else if (firstScene) place = first(tags(story), 'place') || 'forest';
      if (tm) time = tm;
      firstScene = false;
      const mood = first(tags(text), 'mood') || 'calm';
      let chars = present(text, cast);
      const lines = [];
      for (const s of sentences(text)) {
        for (const m of s.matchAll(/[“"]([^”"]+)[”"]/g)) {
          lines.push({ who: speaker(s, m.index, m[0].length, cast) || chars[0] || null, text: m[1].trim() });
        }
      }
      for (const l of lines) if (l.who && !chars.includes(l.who)) chars.push(l.who);
      chars = chars.slice(0, 5);
      const dur = Math.round(Math.min(18, Math.max(4.5, text.length / 13 + 1.5)) * 2) / 2;
      return { text, place, time, mood, chars, lines, dur };
    });
  }

  FS.parseStory = function (story) {
    const cast = findCast(story);
    const scenes = makeScenes(story, cast);
    return { cast, scenes };
  };
  FS.isKn = isKn;
  FS.hash = hash;
})();
