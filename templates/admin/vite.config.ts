import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Satu salinan saja untuk paket-paket ini, supaya React dan Bootstrap tidak termuat ganda.
    dedupe: ['react', 'react-dom', 'bootstrap', '@floating-ui/dom'],
  },
  // Bootstrap 6 dan semua halaman dibundel jadi satu file sekitar 1 MB sebelum dikompres. Batas peringatan dinaikkan supaya build tetap bersih.
  build: { chunkSizeWarningLimit: 1500 },
});
