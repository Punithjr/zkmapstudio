// Words to the numbers that the CLIP text model reads. The word list is OpenAI's (MIT), kept in lib/paint.
export const LONG = 77, START = 49406, END = 49407;
export function reader(list: string) {
  const bytes: string[] = []; { const plain = (b: number) => (b >= 33 && b <= 126) || (b >= 161 && b <= 172) || (b >= 174 && b <= 255); let n = 0; for (let b = 0; b < 256; b++) bytes[b] = plain(b) ? String.fromCharCode(b) : String.fromCharCode(256 + n++); }
  const order = [...Array(256).keys()].sort((a, b) => +(bytes[a].charCodeAt(0) > 255) - +(bytes[b].charCodeAt(0) > 255) || a - b).map((b) => bytes[b]);
  const pairs = list.split('\n').slice(1, 49152 - 256 - 2 + 1), rank = new Map(pairs.map((p, i) => [p, i])), ids = new Map([...order, ...order.map((c) => `${c}</w>`), ...pairs.map((p) => p.replace(' ', ''))].map((w, i) => [w, i]));
  const split = (word: string) => { let w = [...word]; w[w.length - 1] += '</w>'; while (w.length > 1) { let best = Infinity, at = ''; for (let i = 0; i < w.length - 1; i++) { const p = `${w[i]} ${w[i + 1]}`, r = rank.get(p) ?? Infinity; if (r < best) { best = r; at = p; } } if (best === Infinity) break; const o: string[] = []; for (let i = 0; i < w.length; i++) if (i < w.length - 1 && `${w[i]} ${w[i + 1]}` === at) { o.push(w[i] + w[i + 1]); i++; } else o.push(w[i]); w = o; } return w; };
  const raw = (text: string) => (text.replace(/\s+/g, ' ').trim().toLowerCase().match(/'s|'t|'re|'ve|'m|'ll|'d|\p{L}+|\p{N}|[^\s\p{L}\p{N}]+/gu) || []).flatMap((t) => split([...new TextEncoder().encode(t)].map((b) => bytes[b]).join(''))).map((w) => ids.get(w)!);
  /** exactly 77 numbers; words that do not fit are left out, the rest is filled with `pad` */
  return { raw, ids: (text: string, pad = 0) => { const t = [START, ...raw(text).slice(0, LONG - 2), END]; return Int32Array.from({ length: LONG }, (_, i) => t[i] ?? pad); } };
}
