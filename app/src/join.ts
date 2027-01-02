// Puts the MP4 files of the scenes together into one MP4. Nothing is drawn or encoded again and the pictures are never copied
// into memory: only a new table of contents is written, and the picture data of each file follows it.
type Box = { type: string; at: number; end: number };
export interface Track { kind: string; scale: number; desc: Uint8Array; size: number[]; dur: number[]; off: number[] | null; key: number[] | null; chunk: number[]; per: number[]; box: Uint8Array }

const view = (b: Uint8Array) => new DataView(b.buffer, b.byteOffset, b.byteLength), name = (b: Uint8Array, i: number) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
export function kids(b: Uint8Array, at: number, end: number): Box[] { const v = view(b), l: Box[] = []; while (at + 8 <= end) { let n = v.getUint32(at), h = 8; if (n === 1) { n = Number(v.getBigUint64(at + 8)); h = 16; } else if (!n) n = end - at; if (n < h || at + n > end) throw new Error('join'); l.push({ type: name(b, at + 4), at: at + h, end: at + n }); at += n; } return l; }
export const find = (b: Uint8Array, at: number, end: number, path: string): Box | undefined => { let r: Box | undefined; for (const p of path.split('/')) { r = kids(b, at, end).find((k) => k.type === p); if (!r) return undefined; at = r.at; end = r.end; } return r; };
const bytes = async (b: Blob, a: number, z: number) => new Uint8Array(await b.slice(a, z).arrayBuffer());

/** the table of contents of one file, and where its data lies */
export async function read(f: Blob): Promise<{ ftyp: Uint8Array; moov: Uint8Array; data: [number, number] }> {
  let at = 0, ftyp: Uint8Array | undefined, moov: Uint8Array | undefined, data: [number, number] | undefined;
  while (at + 8 <= f.size) { const h = await bytes(f, at, at + 16), v = view(h); let n = v.getUint32(0), s = 8; if (n === 1) { n = Number(v.getBigUint64(8)); s = 16; } else if (!n) n = f.size - at; if (n < s || at + n > f.size) throw new Error('join'); const t = name(h, 4); if (t === 'ftyp') ftyp = await bytes(f, at, at + n); else if (t === 'moov') moov = await bytes(f, at + s, at + n); else if (t === 'mdat') data = [at + s, at + n]; at += n; }
  if (!ftyp || !moov || !data) throw new Error('join'); return { ftyp, moov, data };
}
export function track(m: Uint8Array, t: Box): Track {
  const v = view(m), get = (p: string) => find(m, t.at, t.end, p), st = get('mdia/minf/stbl')!, tab = (k: string) => kids(m, st.at, st.end).find((x) => x.type === k), need = (k: string) => { const b = tab(k); if (!b) throw new Error('join'); return b; };
  const hd = get('mdia/mdhd')!, kind = name(m, get('mdia/hdlr')!.at + 8), scale = v.getUint32(hd.at + (m[hd.at] ? 20 : 12)), d = need('stsd'), runs = (b: Box, sign = false) => { const l: number[] = []; for (let i = 0, n = v.getUint32(b.at + 4); i < n; i++) { const c = v.getUint32(b.at + 8 + i * 8), x = sign ? v.getInt32(b.at + 12 + i * 8) : v.getUint32(b.at + 12 + i * 8); for (let j = 0; j < c; j++) l.push(x); } return l; };
  const z = need('stsz'), all = v.getUint32(z.at + 4), n = v.getUint32(z.at + 8), size = Array.from({ length: n }, (_, i) => all || v.getUint32(z.at + 12 + i * 4)), c4 = tab('stco'), c8 = tab('co64'), cb = c4 || c8; if (!cb) throw new Error('join');
  const chunk = Array.from({ length: v.getUint32(cb.at + 4) }, (_, i) => (c4 ? v.getUint32(cb.at + 8 + i * 4) : Number(v.getBigUint64(cb.at + 8 + i * 8)))), sc = need('stsc'), per: number[] = [], sn = v.getUint32(sc.at + 4); for (let i = 0; i < sn; i++) { const a = v.getUint32(sc.at + 8 + i * 12), b = i + 1 < sn ? v.getUint32(sc.at + 20 + i * 12) : chunk.length + 1; for (let j = a; j < b; j++) per.push(v.getUint32(sc.at + 12 + i * 12)); }
  const ct = tab('ctts'), ss = tab('stss'); return { kind, scale, desc: m.slice(d.at, d.end), size, dur: runs(need('stts')), off: ct ? runs(ct, m[ct.at] === 1) : null, key: ss ? Array.from({ length: v.getUint32(ss.at + 4) }, (_, i) => v.getUint32(ss.at + 8 + i * 4)) : null, chunk, per, box: m.slice(t.at, t.end) };
}
/* ---------- writing ---------- */
const cat = (l: Uint8Array[]) => { const o = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of l) { o.set(x, i); i += x.length; } return o; };
const box = (t: string, ...l: Uint8Array[]) => { const n = l.reduce((s, x) => s + x.length, 8), h = new Uint8Array(8); view(h).setUint32(0, n); for (let i = 0; i < 4; i++) h[4 + i] = t.charCodeAt(i); return cat([h, ...l]); };
const nums = (l: ArrayLike<number>) => { const o = new Uint8Array(l.length * 4), v = view(o); for (let i = 0; i < l.length; i++) v.setUint32(i * 4, l[i] >>> 0); return o; };
const pairs = (l: number[]) => { const o: number[] = []; for (const x of l) if (o.length && o[o.length - 1] === x) o[o.length - 2]++; else o.push(1, x); return o; };
/** the same box with one part put in the place of the old one */
const swap = (b: Uint8Array, by: Record<string, (old: Uint8Array) => Uint8Array>): Uint8Array => cat(kids(b, 0, b.length).map((k) => { const old = b.slice(k.at, k.end); return box(k.type, by[k.type] ? by[k.type](old) : old); }));
/** writes a length into mvhd, tkhd or mdhd */
const long = (at4: number, at8: number, n: number) => (b: Uint8Array) => { const o = b.slice(), v = view(o); if (o[0]) v.setBigUint64(at8, BigInt(Math.round(n))); else v.setUint32(at4, Math.min(0xffffffff, Math.round(n))); return o; };

export interface Joined { blob: Blob; secs: number; /** where each file begins, in seconds */ starts: number[] }
/** all files must have the same size and codec, as they have when the same device made them with the same choices */
export async function join(files: Blob[]): Promise<Joined> {
  if (!files.length) throw new Error('join'); const l: { ftyp: Uint8Array; moov: Uint8Array; data: [number, number]; tracks: Track[] }[] = []; for (const f of files) { const r = await read(f); l.push({ ...r, tracks: kids(r.moov, 0, r.moov.length).filter((k) => k.type === 'trak').map((k) => track(r.moov, k)) }); }
  const a = l[0], same = (x: Uint8Array, y: Uint8Array) => x.length === y.length && x.every((q, i) => q === y[i]);
  for (const f of l) if (f.tracks.length !== a.tracks.length || f.tracks.some((t, i) => t.kind !== a.tracks[i].kind || t.scale !== a.tracks[i].scale || !same(t.desc, a.tracks[i].desc))) throw new Error('differ');
  // sound and picture of a scene end together, so nothing drifts apart however many scenes follow
  const starts: number[] = [], sum = (x: number[]) => x.reduce((s, q) => s + q, 0), ends: number[] = []; let T = 0; for (const f of l) { starts.push(T); T += Math.max(...f.tracks.map((t) => sum(t.dur) / t.scale)); ends.push(T); }
  const mv = find(a.moov, 0, a.moov.length, 'mvhd')!, ms = view(a.moov).getUint32(mv.at + (a.moov[mv.at] ? 20 : 12)), payload = l.reduce((s, f) => s + f.data[1] - f.data[0], 0), wide = payload > 4.2e9;
  const made = (base: number) => {
    const traks = a.tracks.map((t0, ti) => {
      const size: number[] = [], dur: number[] = [], off: number[] = [], key: number[] = [], chunk: number[] = [], per: number[] = [], shifts = l.some((f) => f.tracks[ti].off), keys = l.some((f) => f.tracks[ti].key); let at = base, now = 0;
      l.forEach((f, i) => { const t = f.tracks[ti], n0 = size.length, d = t.dur.slice(), end = Math.round(ends[i] * t.scale); now += sum(d); if (d.length) { const more = end - now; if (d[d.length - 1] + more > 0) { d[d.length - 1] += more; now = end; } } for (const x of t.size) size.push(x); for (const x of d) dur.push(x); for (let j = 0; j < t.size.length; j++) off.push(t.off ? t.off[j] : 0); if (t.key) for (const x of t.key) key.push(n0 + x); else if (keys) for (let j = 0; j < t.size.length; j++) key.push(n0 + j + 1); for (const x of t.chunk) chunk.push(x - f.data[0] + at); for (const x of t.per) per.push(x); at += f.data[1] - f.data[0]; });
      const sc: number[] = []; per.forEach((p, i) => { if (!i || per[i - 1] !== p) sc.push(i + 1, p, 1); }); const z = new Uint8Array(4), tt = pairs(dur), ct = pairs(off), co = wide ? (() => { const o = new Uint8Array(chunk.length * 8), v = view(o); chunk.forEach((x, i) => v.setBigUint64(i * 8, BigInt(x))); return box('co64', z, nums([chunk.length]), o); })() : box('stco', z, nums([chunk.length]), nums(chunk));
      const stbl = cat([box('stsd', t0.desc), box('stts', z, nums([tt.length / 2]), nums(tt)), ...(shifts ? [box('ctts', new Uint8Array([1, 0, 0, 0]), nums([ct.length / 2]), nums(ct))] : []), ...(keys ? [box('stss', z, nums([key.length]), nums(key))] : []), box('stsc', z, nums([sc.length / 3]), nums(sc)), box('stsz', z, nums([0, size.length]), nums(size)), co]);
      return box('trak', swap(t0.box, { tkhd: long(20, 28, T * ms), mdia: (m) => swap(m, { mdhd: long(16, 24, T * t0.scale), minf: (q) => swap(q, { stbl: () => stbl }) }) }));
    });
    let i = 0; return box('moov', cat(kids(a.moov, 0, a.moov.length).map((k) => { const old = a.moov.slice(k.at, k.end); return k.type === 'trak' ? traks[i++] : box(k.type, k.type === 'mvhd' ? long(16, 24, T * ms)(old) : old); })));
  };
  const head = new Uint8Array(wide ? 16 : 8), h = view(head); if (wide) { h.setUint32(0, 1); h.setBigUint64(8, BigInt(payload + 16)); } else h.setUint32(0, payload + 8); head.set([0x6d, 0x64, 0x61, 0x74], 4);
  const moov = made(a.ftyp.length + made(0).length + head.length); return { blob: new Blob([a.ftyp, moov, head, ...files.map((f, i) => f.slice(...l[i].data))] as BlobPart[], { type: 'video/mp4' }), secs: T, starts };
}
