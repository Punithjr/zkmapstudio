// Bridge to the story engine in /js. Its markup is created once and never re-made, so no work is lost when pages change.
import markup from './studio.html?raw';

export interface Project { P: { title: string; key?: string; about?: string; scenes: unknown[]; chars: unknown[] }; story: string; day?: string; pic?: string }
export interface Engine {
  readonly video: { blob: Blob; name: string } | null; readonly busy: boolean; readonly title: string; readonly story: Project['P'];
  list(): Project[]; keep(): boolean; open(i: number): boolean; blank(): boolean; use(text: string): boolean;
  give(blob: Blob, name: string): Promise<void>; onPage(studio: boolean, page: string): void;
}
declare global { interface Window { __studio?: Engine } }

export const PAGES = ['story', 'characters', 'animation', 'generate', 'export'];
export const host = document.createElement('div');
host.id = 'studio-host'; host.innerHTML = markup;

let started: Promise<Engine> | null = null;
export function startEngine(): Promise<Engine> {
  return (started ??= new Promise((ok, no) => {
    addEventListener('studio-ready', () => ok(window.__studio!), { once: true });
    const s = document.createElement('script'); s.type = 'module'; s.src = new URL('js/app.js', document.baseURI).href;
    s.onerror = () => no(new Error('engine')); document.head.append(s);
  }));
}
export function showPart(page: string) {
  document.body.dataset.page = page;
  const studio = PAGES.includes(page);
  host.hidden = !studio && page !== 'projects';
  host.querySelector<HTMLElement>('#v-story')!.hidden = !studio;
  host.querySelector<HTMLElement>('#v-projects')!.hidden = page !== 'projects';
  for (const el of host.querySelectorAll<HTMLElement>('[data-on]')) el.classList.toggle('off', !el.dataset.on!.split(' ').includes(page));
  window.__studio?.onPage(studio, page);
}
