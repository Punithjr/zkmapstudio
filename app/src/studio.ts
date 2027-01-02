// Bridge to the story engine in /js. Its markup is created once and never re-made, so no work is lost when pages change.
import type { Clip } from './film';
import markup from './studio.html?raw';

export interface Project { P: { title: string; key?: string; about?: string; scenes: unknown[]; chars: unknown[] }; story: string; day?: string; pic?: string }
export interface Tools {
  story(): any; read(text: string): any; isKannada(t: string): boolean; loadVoice(): Promise<unknown>; speak(text: string, voice: string, pitch: number, rate: number): Promise<Clip>; envelope(c: Clip): number[];
  mixFilm(film: unknown, opt: { music: string; musicVol: number; sfx: boolean }): Promise<AudioBuffer>; exportMp4(src: { W: number; H: number; fps: number; total: number; frame(t: number): Promise<HTMLCanvasElement>; keep?: import('./half').Keep; /** bits a second, when it is not the usual number */ bits?: number }, audio: AudioBuffer | null, onProgress: (p: number, from?: number) => void, cancelled: () => boolean): Promise<Blob | null>;
  EL: { getKey(): string; voiceList(): { id: string; name: string; g: string }[]; lineKey(b: { text: string; emo: string }, voice: string): string; make(b: { text: string; emo: string }, voice: string): Promise<Blob>; toClip(b: Blob): Promise<Clip> };
  backdrop: import('./anima').Backdrop; getPic(k: string): Promise<Blob | undefined>; putPic(k: string, b: Blob): Promise<unknown>; delPic(k: string): Promise<unknown>;
}
export interface Engine {
  readonly tools: Tools;
  /** set here: the music of the Audio Studio in a 2D story */
  mix?: Tools['mixFilm']; why?: (e: unknown) => string;
  moments(): { id: string; n: number; text: string; words: string; has: boolean }[]; wordsOf(text: string): { words: string; who: string[] } | null; addPic(id: string, b: Blob): Promise<boolean>;
  readonly video: { blob: Blob; name: string } | null; readonly busy: boolean; readonly title: string;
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
    addEventListener('studio-ready', () => {
      const e = window.__studio!; let told: ((x: unknown) => string) | null = null;
      e.mix = async (film, o) => { const a = await import('./mixer'); told = a.why; return a.master(await a.filmMix(e.tools, film as never, o), a.GOALS.web[1]); }; e.why = (x) => told?.(x) || ''; ok(e);
    }, { once: true });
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
