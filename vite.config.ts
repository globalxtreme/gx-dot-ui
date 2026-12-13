import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Library mode: membangun src/index.ts menjadi dist/dot-ui.js.
// React, Bootstrap, dan Floating UI tidak ikut dibundel supaya proyek pemakai hanya punya satu salinan.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'dot-ui',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'bootstrap', '@floating-ui/dom'],
    },
  },
});
