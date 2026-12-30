// hands a video from any page to the player or the converter
type Take = (f: File) => void;
const to: Record<string, Take | undefined> = {};
export const receive = (page: string, f: Take) => { to[page] = f; };
export const send = (page: string, blob: Blob, name: string) => { to[page]?.(new File([blob], name, { type: blob.type })); location.hash = page; };
