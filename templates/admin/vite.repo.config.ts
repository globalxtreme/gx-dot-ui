// Hanya untuk repo DoT UI: menjalankan template langsung dari kode sumber DoT UI, tanpa memasang paket.
// File ini tidak ikut disalin oleh `npm run admin:new`.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const akar = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: akar('.'),
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@globalxtreme/dot-ui/dot-ui.css', replacement: akar('../../dist/css/dot-ui.css') },
      { find: '@globalxtreme/dot-ui', replacement: akar('../../src/index.ts') },
    ],
    dedupe: ['react', 'react-dom', 'bootstrap', '@floating-ui/dom'],
  },
  base: './',
  build: { outDir: akar('../../dist/admin'), emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
