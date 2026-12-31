import { FFmpeg } from '@ffmpeg/ffmpeg';

export interface Info { seconds: number; w: number; h: number; fps: number; video: string; audio: string }
export interface Job { file: File; to: string; size: number; fps: number; quality: string }
export const FORMATS: Record<string, [string, string]> = { mp4: ['MP4 (H.264)', 'video/mp4'], webm: ['WebM (VP8)', 'video/webm'], mov: ['MOV (H.264)', 'video/quicktime'], mp3: ['MP3, ಧ್ವನಿ ಮಾತ್ರ', 'audio/mpeg'], m4a: ['M4A, ಧ್ವನಿ ಮಾತ್ರ', 'audio/mp4'], wav: ['WAV, ಧ್ವನಿ ಮಾತ್ರ', 'audio/wav'] };
export const isAudio = (f: string) => ['mp3', 'm4a', 'wav'].includes(f);

let ff: FFmpeg | null = null, log: string[] = [], onTime: ((s: number) => void) | null = null;
async function engine() {
  if (ff) return ff;
  const f = new FFmpeg(), u = (p: string) => new URL(`lib/ffmpeg/${p}`, document.baseURI).href;
  f.on('log', ({ message }) => { log.push(message); if (log.length > 400) log.shift(); });
  f.on('progress', ({ time }) => { if (onTime && time > 0) onTime(time / 1e6); }); // the log arrives only at the end, this one while it works
  try { await f.load({ coreURL: u('ffmpeg-core.js'), wasmURL: u('ffmpeg-core.wasm') }); } catch (e) { f.terminate(); console.error(e); throw new Error('FFmpeg ತೆರೆಯಲಿಲ್ಲ. ಸುಮಾರು 35 MB download ಬೇಕು. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'); }
  return (ff = f);
}
export function cancel() { ff?.terminate(); ff = null; }

// one at a time: there is one FFmpeg, with one place for files and one log
let work = 0, last: Promise<unknown> = Promise.resolve();
export const busy = () => work > 0;
function mounted<T>(file: File, run: (f: FFmpeg, path: string) => Promise<T>): Promise<T> { work++; const p = last.then(() => inPlace(file, run)); last = p.catch(() => {}).then(() => { work--; }); return p; }
// the file is read in place, not copied into memory
async function inPlace<T>(file: File, run: (f: FFmpeg, path: string) => Promise<T>): Promise<T> {
  const f = await engine(), ext = (file.name.match(/\.([a-z0-9]{2,5})$/i)?.[1] || 'bin').toLowerCase();
  await f.createDir('/in').catch(() => {});
  await f.mount('WORKERFS' as never, { files: [new File([file], `v.${ext}`, { type: file.type })] }, '/in');
  try { return await run(f, `/in/v.${ext}`); } finally { if (ff === f) { await f.unmount('/in').catch(() => {}); } }
}
export async function probe(file: File): Promise<Info> {
  return mounted(file, async (f, path) => {
    log = []; await f.exec(['-hide_banner', '-i', path]); const t = log.join('\n');
    const d = t.match(/Duration: (\d+):(\d+):(\d+\.?\d*)/), v = t.match(/Stream #.*Video: (\w+)(.*)/), a = t.match(/Stream #.*Audio: (\w+)/), s = v?.[2].match(/ (\d{2,5})x(\d{2,5})/), r = v?.[2].match(/([\d.]+) (?:fps|tbr)/), turn = Math.abs(+(t.match(/rotation of (-?\d+)/)?.[1] || 0)) % 180 === 90;
    if (!v && !a) throw new Error('ಈ file ತೆರೆಯಲಾಗಲಿಲ್ಲ. ಇದು video ಅಥವಾ audio ಅಲ್ಲ, ಅಥವಾ ಹಾಳಾಗಿದೆ.');
    const [w, h] = s ? [+s[1], +s[2]] : [0, 0]; return { seconds: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0, w: turn ? h : w, h: turn ? w : h, fps: r ? +r[1] : 0, video: v?.[1] || '', audio: a?.[1] || '' };
  });
}
const CRF: Record<string, [string, string]> = { high: ['18', '6'], normal: ['23', '14'], small: ['30', '30'] };
export function argsFor(j: Job, i: Info, input: string, out: string): string[] {
  const a = ['-hide_banner', '-y', '-i', input];
  if (isAudio(j.to)) return [...a, '-vn', '-map', '0:a:0', ...(j.to === 'mp3' ? ['-c:a', 'libmp3lame', '-b:a', '192k'] : j.to === 'm4a' ? ['-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart'] : ['-c:a', 'pcm_s16le']), out];
  const map = ['-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '0'];
  // same picture in another container: nothing is encoded again
  if (j.quality === 'copy') return [...a, ...map, '-c', 'copy', '-movflags', '+faststart', out];
  const land = i.w >= i.h, vf = [j.size ? (land ? `scale=-2:${j.size}` : `scale=${j.size}:-2`) : 'scale=trunc(iw/2)*2:trunc(ih/2)*2', 'format=yuv420p'].join(','), [x, v] = CRF[j.quality];
  const pix = (j.size ? j.size * j.size * (land ? i.w / i.h : i.h / i.w) : i.w * i.h) || 921600;
  return [...a, ...map, '-vf', vf, ...(j.fps ? ['-r', String(j.fps)] : []),
    ...(j.to === 'webm' ? ['-c:v', 'libvpx', '-deadline', 'realtime', '-cpu-used', '6', '-crf', v, '-b:v', `${Math.round(pix * ({ high: 6, normal: 3.5, small: 1.5 }[j.quality]!) / 1000)}k`, '-c:a', 'libopus', '-b:a', '128k'] : ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', x, '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart']), out];
}
/** the pictures of a video stay as they are, the new sound takes the place of the old one */
export async function dub(file: File, wav: Blob, seconds: number, progress: (p: number) => void): Promise<Blob> {
  return mounted(file, async (f, path) => {
    const s = new Uint8Array(await wav.arrayBuffer()), go = (video: string[]) => f.exec(['-hide_banner', '-y', '-i', path, '-i', 'new.wav', '-map', '0:v:0', '-map', '1:a:0', ...video, '-af', 'apad', '-c:a', 'aac', '-b:a', '192k', ...(seconds ? ['-t', seconds.toFixed(3)] : ['-shortest']), '-movflags', '+faststart', 'dub.mp4']); await f.writeFile('new.wav', s); log = []; onTime = (t) => seconds && progress(Math.min(0.99, t / seconds));
    try { await f.exec(['-hide_banner', '-i', path]); const plain = /Video: (h264|hevc)/.test(log.join('\n')); let code = await go(plain ? ['-c:v', 'copy'] : ['-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '20']); if (code !== 0) { console.error(log.slice(-15).join('\n')); throw new Error('ಈ video ಗೆ ಧ್ವನಿ ಸೇರಿಸಲಾಗಲಿಲ್ಲ. ಮೊದಲು Video Converter ನಲ್ಲಿ MP4 ಮಾಡಿ.'); } const d = await f.readFile('dub.mp4') as Uint8Array; return new Blob([d as BlobPart], { type: 'video/mp4' }); } finally { onTime = null; if (ff === f) { await f.deleteFile('new.wav').catch(() => {}); await f.deleteFile('dub.mp4').catch(() => {}); } }
  });
}
export const canCopy = (to: string, i: Info) => (to === 'mp4' || to === 'mov') && /^(h264|hevc)$/.test(i.video) && /^(aac|mp3|)$/.test(i.audio);
export async function convert(j: Job, i: Info, progress: (p: number) => void): Promise<Blob> {
  const out = `out.${j.to}`;
  return mounted(j.file, async (f, path) => {
    log = []; onTime = (s) => i.seconds && progress(Math.min(0.99, s / i.seconds));
    try {
      const code = await f.exec(argsFor(j, i, path, out));
      if (code !== 0) { console.error(log.slice(-15).join('\n')); throw new Error('FFmpeg ಈ file ಅನ್ನು ಪರಿವರ್ತಿಸಲಾಗಲಿಲ್ಲ. ಬೇರೆ format ಅಥವಾ ಕಡಿಮೆ resolution ಪ್ರಯತ್ನಿಸಿ.'); }
      const d = await f.readFile(out) as Uint8Array; if (!d.length) throw new Error('ಪರಿವರ್ತನೆಯಾದ file ಖಾಲಿ ಬಂದಿದೆ.');
      return new Blob([d as BlobPart], { type: FORMATS[j.to][1] });
    } finally { onTime = null; if (ff === f) await f.deleteFile(out).catch(() => {}); }
  });
}
