# Panduan B: Microservice atau micro-frontend

## B. Kapan cocok

- Ada beberapa aplikasi frontend, masing-masing punya repo sendiri.
- Setiap tim merilis aplikasinya sendiri, dengan jadwal sendiri.
- Perusahaan punya registry npm privat.

Tidak cocok jika hanya ada satu aplikasi (pakai Panduan A), atau jika semua aplikasi berada dalam satu repo (pakai Panduan C).

Di cara ini DoT UI dibangun dengan Vite "library mode". Library mode adalah mode Vite untuk membangun pustaka, bukan aplikasi. Hasilnya satu file `dist/dot-ui.js` yang dipasang oleh setiap layanan sebagai paket `@globalxtreme/dot-ui` dengan nomor versi.

## B. Diagram folder

```text
dot-ui/                        repo DoT UI, dirilis ke registry privat
  .npmrc                       alamat registry
  package.json                 nama paket dan nomor versi
  vite.config.ts               library mode
  dist/dot-ui.js               hasil build, ikut dirilis
  dist/css/dot-ui.css          hasil build, ikut dirilis
  dist/types/                  tipe TypeScript, ikut dirilis

layanan-tiket/                 satu layanan pemakai (repo terpisah)
  .npmrc                       alamat registry
  AGENTS.md                    petunjuk untuk AI agent
  skills/dot-ui/               skill DoT UI (salinan dari paket)
  index.html
  package.json                 versi DoT UI ditulis persis
  tsconfig.json
  vite.config.ts
  src/
    main.tsx
    App.tsx
    app.css
  node_modules/@globalxtreme/dot-ui/   paket DoT UI
```

## B. Bagian 1: merilis DoT UI ke registry

Bagian ini dikerjakan satu kali oleh pengelola DoT UI, lalu diulang setiap ada versi baru.

1. Ambil repo DoT UI dan pasang paketnya:

```bash
git clone GANTI_URL_REPO_DOT_UI dot-ui
cd dot-ui
npm install
```

2. Buat file `.npmrc` di folder `dot-ui` dengan isi berikut. File ini memberi tahu npm bahwa semua paket berawalan `@globalxtreme` disimpan di registry privat:

```text
@globalxtreme:registry=https://GANTI_ALAMAT_REGISTRY/
```

3. Masuk ke registry. Perintah ini meminta username dan password registry Anda:

```bash
npm login --scope=@globalxtreme --registry=https://GANTI_ALAMAT_REGISTRY/
```

4. Bangun paket. Perintah ini menjalankan `ds:check`, `docs:build`, build Vite, dan pembuatan tipe TypeScript:

```bash
npm run build
```

5. Rilis:

```bash
npm publish
```

Konfigurasi library mode sudah ada di `vite.config.ts` repo DoT UI. Isinya:

```ts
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
```

Bagian penting dari `package.json` repo DoT UI:

```json
{
  "name": "@globalxtreme/dot-ui",
  "version": "{{dotui}}",
  "exports": {
    ".": {
      "types": "./dist/types/src/index.d.ts",
      "import": "./dist/dot-ui.js"
    },
    "./tokens.json": "./tokens/tokens.json",
    "./dot-ui.css": "./dist/css/dot-ui.css",
    "./assets/*": "./assets/*"
  },
  "peerDependencies": {
    "@floating-ui/dom": "{{floating}}",
    "bootstrap": "{{bootstrap}}",
    "react": ">=19.0.0",
    "react-dom": ">=19.0.0"
  }
}
```

Arti `peerDependencies`: paket ini butuh React dan Bootstrap, tetapi tidak membawanya sendiri. Layanan pemakai yang memasangnya. Dengan begitu hanya ada satu salinan React dan satu salinan Bootstrap.

## B. Bagian 2: memasang di satu layanan

1. Buat folder layanan:

```bash
mkdir -p layanan-tiket/src
cd layanan-tiket
```

2. Buat file `.npmrc` dengan isi berikut:

```text
@globalxtreme:registry=https://GANTI_ALAMAT_REGISTRY/
```

3. Buat file `package.json` dengan isi berikut:

```json
{
  "name": "layanan-tiket",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@floating-ui/dom": "{{floating}}",
    "bootstrap": "{{bootstrap}}",
    "bootstrap-icons": "{{icons}}",
    "react": "{{react}}",
    "react-dom": "{{reactdom}}"
  },
  "devDependencies": {
    "@types/react": "{{typesreact}}",
    "@types/react-dom": "{{typesreactdom}}",
    "@vitejs/plugin-react": "{{pluginreact}}",
    "typescript": "{{typescript}}",
    "vite": "{{vite}}"
  }
}
```

4. Buat file `tsconfig.json` dengan isi berikut:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

5. Buat file `vite.config.ts` dengan isi berikut:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // dedupe: memaksa Vite memakai satu salinan saja untuk paket-paket ini.
    dedupe: ['react', 'react-dom', 'bootstrap', '@floating-ui/dom'],
  },
});
```

6. Buat file `index.html` dengan isi berikut:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Layanan Tiket</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

7. Buat file `src/main.tsx` dengan isi berikut:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import '@globalxtreme/dot-ui/dot-ui.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

8. Buat file `src/app.css` dengan isi berikut. File ini memakai token DoT UI:

```css
.kotak-token {
  padding: var(--xui-space-5);
  border: var(--xui-border-width-thin) solid var(--xui-border-subtle);
  border-radius: var(--xui-radius-lg);
  background-color: var(--xui-primary-subtle);
  color: var(--xui-text);
}
```

9. Buat file `src/App.tsx` dengan isi berikut. File ini memakai satu komponen DoT UI, yaitu Button:

```tsx
import { useState } from 'react';
import { Button } from '@globalxtreme/dot-ui';

export function App() {
  const [jumlah, setJumlah] = useState(0);
  return (
    <main className="p-4 vstack gap-4">
      <h1 className="fs-2xl fw-bold mb-0">Halo DoT UI</h1>
      <p className="kotak-token mb-0">Kotak ini memakai token warna, jarak, dan radius DoT UI.</p>
      <div>
        <Button onClick={() => setJumlah(jumlah + 1)}>Diklik {jumlah} kali</Button>
      </div>
    </main>
  );
}
```

10. Pasang paket dasar, lalu pasang DoT UI dengan versi persis:

```bash
npm install
npm install --save-exact @globalxtreme/dot-ui@{{dotui}}
```

Belum punya registry? Anda tetap bisa mencoba. Di repo DoT UI jalankan `npm run build`, lalu `npm pack`. Perintah `npm pack` membuat file `globalxtreme-dot-ui-{{dotui}}.tgz`. Lalu di folder layanan, ganti perintah kedua di atas dengan perintah ini (sesuaikan lokasi filenya):

```bash
npm install --save-exact ../dot-ui/globalxtreme-dot-ui-{{dotui}}.tgz
```

11. Jalankan layanan:

```bash
npm run dev
```

12. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`. Anda akan melihat judul "Halo DoT UI", kotak berlatar kuning muda, dan tombol kuning. Klik tombolnya. Angkanya bertambah. Selesai.

## B. Menghindari React dan Bootstrap ganda

Jika ada dua salinan React di satu halaman, hooks akan error. Jika ada dua salinan CSS Bootstrap, ukuran file membesar dan urutan gaya bisa kacau. Lima aturan berikut mencegahnya:

1. DoT UI tidak membundel React, Bootstrap, dan Floating UI. Ini sudah diatur oleh `external` di `vite.config.ts` dan `peerDependencies` di `package.json` repo DoT UI.
2. Setiap layanan menulis versi yang sama persis untuk `react`, `react-dom`, `bootstrap`, `@floating-ui/dom`, dan `@globalxtreme/dot-ui`.
3. Setiap layanan memakai `resolve.dedupe` seperti di langkah 5.
4. Periksa dengan perintah berikut. Setiap paket hanya boleh muncul dengan satu nomor versi:

```bash
npm ls react react-dom bootstrap @floating-ui/dom @globalxtreme/dot-ui
```

5. Jika beberapa micro-frontend tampil di satu halaman, hanya aplikasi induk yang memuat CSS. Aplikasi induk adalah aplikasi yang menampung micro-frontend lain. Micro-frontend di dalamnya tidak mengimpor CSS Bootstrap dan CSS DoT UI lagi. Caranya: pisahkan pintu masuk. File `src/main.tsx` (langkah 7) dipakai saat layanan dijalankan sendiri. Untuk dipasang di aplikasi induk, buat file `src/mount.tsx` dengan isi berikut:

```tsx
import { createRoot } from 'react-dom/client';
import './app.css';
import { App } from './App';

// Dipanggil oleh aplikasi induk. CSS Bootstrap dan DoT UI sudah dimuat oleh aplikasi induk.
export function mount(wadah: HTMLElement) {
  const root = createRoot(wadah);
  root.render(<App />);
  return () => root.unmount();
}
```

Cara aplikasi induk memuat micro-frontend saat berjalan (misalnya Module Federation atau import map) tidak dibahas di sini. Tim belum memilih caranya. Apa pun pilihannya, tandai `react`, `react-dom`, `bootstrap`, dan `@globalxtreme/dot-ui` sebagai paket bersama dengan satu versi.

## B. Memasang skill dan AGENTS.md

Jalankan di folder layanan, setelah langkah 10:

```bash
npx dot-ui-install-skill
```

Perintah ini membuat:

- `skills/dot-ui/`: skill DoT UI, disalin dari paket.
- `AGENTS.md`: berisi bagian "DoT UI" yang menunjuk ke skill dan ke `node_modules/@globalxtreme/dot-ui/`.

Simpan keduanya ke Git. Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu dengan satu baris: `Baca AGENTS.md.`

## B. Menerima update

1. Lihat versi terbaru yang tersedia:

```bash
npm view @globalxtreme/dot-ui versions
```

2. Baca `CHANGELOG.md` versi itu. Cari tulisan "breaking change". Breaking change adalah perubahan yang membuat kode lama tidak jalan.
3. Pasang versi baru dengan nomor persis, lalu perbarui skill. Contoh untuk versi 0.6.0:

```bash
npm install --save-exact @globalxtreme/dot-ui@0.6.0
npx dot-ui-install-skill
npm run build
```

4. Jika versi Bootstrap di `peerDependencies` DoT UI berubah, pasang versi Bootstrap yang sama di layanan.
5. Jika `npm run build` gagal, perbaiki kode sesuai petunjuk di CHANGELOG.

Arti nomor versi `MAJOR.MINOR.PATCH`: PATCH naik untuk perbaikan kecil, MINOR naik untuk tambahan yang aman, MAJOR naik jika ada breaking change. Selama DoT UI masih versi 0, breaking change boleh terjadi di kenaikan MINOR. Karena itu versi selalu ditulis persis.

## B. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Menulis `"@globalxtreme/dot-ui": "^{{dotui}}"`. | Layanan bisa mendapat versi berbeda tanpa disadari. | Pakai `--save-exact`. |
| Tidak membuat `.npmrc`. | `npm install` mencari paket di registry publik dan gagal. | Buat `.npmrc` seperti langkah 2. |
| Menulis `import '@globalxtreme/dot-ui/dist/css/dot-ui.css'`. | Error, karena path itu tidak dibuka oleh paket. | Tulis `import '@globalxtreme/dot-ui/dot-ui.css'`. |
| Setiap micro-frontend memuat CSS Bootstrap sendiri. | CSS termuat berkali-kali. | Hanya aplikasi induk yang memuat CSS. |
| Versi React berbeda antar layanan di satu halaman. | Error "Invalid hook call". | Samakan versi, lalu periksa dengan `npm ls react`. |
| Lupa `npx dot-ui-install-skill` setelah update. | AI agent memakai aturan versi lama. | Jalankan setiap kali versi DoT UI naik. |
