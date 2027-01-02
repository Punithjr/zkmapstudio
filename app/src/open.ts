// hands a video, a story or a film from any page to the page that opens it
type Take = (f: File) => void;
const to: Record<string, Take | undefined> = {};
export const receive = (page: string, f: Take) => { to[page] = f; };
export const send = (page: string, blob: Blob, name: string) => { to[page]?.(new File([blob], name, { type: blob.type })); location.hash = page; };
/** a page may not be loaded yet, so what was handed over waits for it */
const waiting = new Map<string, unknown>();
export const pass = (page: string, what: unknown) => { waiting.set(page, what); dispatchEvent(new Event('zkmap-pass')); location.hash = page; };
export const taken = <T,>(page: string): T | undefined => { const x = waiting.get(page) as T | undefined; waiting.delete(page); return x; };
/** a video or a picture goes to the Video Editor, as one more clip */
export const toEditor = (blob: Blob, name: string) => pass('editor', new File([blob], name, { type: blob.type }));
/** several videos at once, in their order */
export const allToEditor = (l: File[]) => pass('editor', l);
/** pictures, with the words they were made from, to become a video */
export interface Still { blob: Blob; name: string; words?: string }
export const toVideo = (l: Still[]) => pass('picvid', l);
/** a video or a picture becomes the picture of a poster */
export const toPoster = (blob: Blob, name: string) => pass('poster', new File([blob], name, { type: blob.type }));
