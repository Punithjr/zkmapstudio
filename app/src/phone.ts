// The studio as an app on a phone: installing, opening without internet, and a screen that stays on during work.
interface Ask extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: string }> }
let ask: Ask | null = null, done = false;
const told = () => dispatchEvent(new Event('zkmap-app'));
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e as Ask; told(); });
addEventListener('appinstalled', () => { ask = null; done = true; told(); });
/** open as an app now, not as a page of the browser */
export const inside = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
export const state = (): 'in' | 'done' | 'can' | 'no' => (inside() ? 'in' : done ? 'done' : ask ? 'can' : 'no');
export async function install() { const a = ask; if (!a) return false; ask = null; await a.prompt(); const ok = (await a.userChoice).outcome === 'accepted'; told(); return ok; }

/* ---------- without internet ---------- */
export const able = 'serviceWorker' in navigator && 'caches' in window;
const KEEP = 'zkmap-lib', LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if (import.meta.env.PROD && able && (location.protocol === 'https:' || LOCAL)) addEventListener('load', () => { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch((e) => console.warn('offline copy:', e)); });
if (inside()) navigator.storage?.persist?.().catch(() => false);
type List = Record<string, [string, number]>;
const at = (p: string, v: string) => new URL(`${p}?v=${v}`, document.baseURI).href;
/** what is kept of all the big parts; the AI picture engine has its own download */
export async function parts() {
  const r = await fetch(new URL('assets/offline.json', document.baseURI)); if (!r.ok) throw new Error('list'); const l = Object.entries(await r.json() as List).filter(([p]) => !p.startsWith('lib/paint/')), box = await caches.open(KEEP), kept = new Set((await box.keys()).map((q) => q.url));
  const left = l.filter(([p, [v]]) => !kept.has(at(p, v))), size = (x: typeof l) => x.reduce((s, [, [, n]]) => s + n, 0); return { left, all: size(l), have: size(l) - size(left), shell: (await caches.keys()).some((n) => n.startsWith('zkmap-app-')) && !!(await navigator.serviceWorker.getRegistration())?.active };
}
/** fetches what is missing, four at a time; what has come stays, so a stopped download goes on from there */
export async function fetchAll(tell: (have: number, all: number) => void, signal: AbortSignal) {
  const s = await parts(), box = await caches.open(KEEP), l = s.left; let have = s.have; tell(have, s.all);
  const one = async () => { for (let x = l.shift(); x; x = l.shift()) { const [p, [v, n]] = x, r = await fetch(new URL(p, document.baseURI), { signal }); if (!r.ok) throw new Error(p); const b = await r.arrayBuffer(); if (b.byteLength !== n) throw new Error('changed'); await box.put(at(p, v), new Response(b, { headers: r.headers })); have += n; tell(have, s.all); } };
  await Promise.all([one(), one(), one(), one()]);
}
export async function dropAll() { await caches.delete(KEEP); }

/* ---------- the screen stays on while something is being made; a phone that sleeps stops the work ---------- */
let lock: WakeLockSentinel | null = null, asking = false;
const working = () => !!(window as { __studio?: { busy?: boolean } }).__studio?.busy || [...document.querySelectorAll('progress')].some((p) => p.isConnected && !p.closest('[data-idle]'));
setInterval(async () => {
  const on = working(); if (!on && lock) { const l = lock; lock = null; l.release().catch(() => {}); return; }
  if (!on || lock || asking || document.hidden || !('wakeLock' in navigator)) return; asking = true;
  try { const l = await navigator.wakeLock.request('screen'); lock = l; l.addEventListener('release', () => { if (lock === l) lock = null; }); } catch { /* battery saver: the phone decides */ } asking = false;
}, 2000);
