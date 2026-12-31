// Music and sounds are calculated beside the page, so that the page never freezes.
import { compose, type Tune } from './compose';
import { effect, place } from './effects';
import { clean, shape } from './voicefx';
export type Ask = { kind: 'tune'; tune: Tune } | { kind: 'fx'; id: string; v: number } | { kind: 'bed'; id: string; secs: number; v: number } | { kind: 'voice'; l: Float32Array; r: Float32Array; fx: string; tidy: boolean };
self.onmessage = async (e: MessageEvent<{ n: number; ask: Ask }>) => {
  const { n, ask: a } = e.data, post = (x: object, t: Transferable[] = []) => (self as unknown as Worker).postMessage(x, t);
  try { const o = a.kind === 'tune' ? await compose(a.tune) : a.kind === 'fx' ? effect(a.id, a.v) : a.kind === 'bed' ? place(a.id, a.secs, a.v) : { l: shape(a.tidy ? clean(a.l) : a.l, a.fx), r: a.r === undefined || !a.r.length ? new Float32Array() : shape(a.tidy ? clean(a.r) : a.r, a.fx) }; post({ n, l: o.l, r: o.r }, [o.l.buffer, o.r.buffer]); } catch (x) { post({ n, bad: String(x) }); }
};
