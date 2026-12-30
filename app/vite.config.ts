import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served straight from the repository root (GitHub Pages, branch main),
// so the build writes index.html and assets/ there. File names stay fixed.
export default defineConfig({
  base: './',
  plugins: [react()],
  worker: { format: 'es', rollupOptions: { output: { entryFileNames: 'assets/[name].js' } } },
  build: {
    outDir: '..', emptyOutDir: false, target: 'es2022',
    rollupOptions: { output: { entryFileNames: 'assets/studio.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } }
  }
});
