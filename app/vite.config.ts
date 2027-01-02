import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';

/** makes the site an app that opens without internet: the head of the page, and sw.js with the fingerprint of every file */
const app = () => ({
  name: 'zkmap-app', apply: 'build' as const,
  transformIndexHtml: { order: 'post' as const, handler: () => [
    { tag: 'link', attrs: { rel: 'manifest', href: './manifest.webmanifest' } }, { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: './lib/app/icon-192.png' } }, { tag: 'link', attrs: { rel: 'apple-touch-icon', href: './lib/app/icon-180.png' } },
    ...[['theme-color', '#0b1020'], ['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-title', 'ZKMAP']].map(([name, content]) => ({ tag: 'meta', attrs: { name, content } }))
  ] },
  closeBundle() {
    const all = (d: string): string[] => readdirSync(`../${d}`).sort().flatMap((n) => (statSync(`../${d}/${n}`).isDirectory() ? all(`${d}/${n}`) : [`${d}/${n}`]));
    const list = (l: string[]) => Object.fromEntries(l.map((p) => { const b = readFileSync(`../${p}`); return [p, [createHash('sha256').update(b).digest('hex').slice(0, 12), b.length]]; }));
    const lib = JSON.stringify(list(all('lib').filter((p) => !/\.(txt|md)$|LICENSE|COPYING/.test(p)))); writeFileSync('../assets/offline.json', lib);
    const shell = JSON.stringify(list(['index.html', 'privacy.html', 'manifest.webmanifest', ...all('assets'), ...all('js'), 'lib/mp4-muxer.js' /* js/export.js cannot start without it */])), code = readFileSync('src/sw.js', 'utf8');
    writeFileSync('../sw.js', code.replace('__SHELL__', () => shell).replace('__LIB__', () => lib).replace('__BUILD__', createHash('sha256').update(code + shell + lib).digest('hex').slice(0, 12)));
  }
});

/** changes when anything that draws a film changes: pieces of an unfinished video from before are then not used (src/half.ts) */
const draw = () => { const h = createHash('sha256'); for (const d of ['src', '../js']) for (const n of readdirSync(d).sort()) if (/\.[jt]s$/.test(n) && n !== 'sw.js') h.update(n).update(readFileSync(`${d}/${n}`)); return h.digest('hex').slice(0, 12); };

// The site is served straight from the repository root (GitHub Pages, branch main),
// so the build writes index.html and assets/ there. File names stay fixed.
export default defineConfig({
  base: './', define: { __DRAW__: JSON.stringify(draw()) },
  plugins: [react(), app()],
  worker: { format: 'es', rollupOptions: { output: { entryFileNames: 'assets/[name].js' } } },
  build: {
    outDir: '..', emptyOutDir: false, target: 'es2022',
    rollupOptions: { output: { entryFileNames: 'assets/studio.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } }
  }
});
