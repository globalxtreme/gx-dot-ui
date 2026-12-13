# Panduan A: Monolith

## A. Kapan cocok

- Anda hanya punya satu aplikasi frontend.
- Tim kecil, dan semua orang bekerja di repo yang sama.
- Anda belum punya registry npm privat.

Tidak cocok jika ada dua aplikasi atau lebih yang memakai DoT UI. Untuk itu pakai Panduan B atau C, supaya DoT UI tidak disalin ke banyak tempat.

## A. Diagram folder

```text
kerja/
  dot-ui/                      repo DoT UI (sumber)
  aplikasi-saya/               aplikasi Anda
    AGENTS.md                  petunjuk untuk AI agent
    skills/dot-ui/             skill DoT UI (salinan)
    scripts/sync-dot-ui.mjs    script penyalin DoT UI
    index.html
    package.json
    tsconfig.json
    vite.config.ts
    src/
      main.tsx
      App.tsx
      app.css
      design-system/           salinan DoT UI, jangan diedit
        VERSION
        components/
        tokens/tokens.json
        assets/logo/             file logo, dipakai oleh dot-ui.css
        src/index.ts
        src/cx.ts
        dist/css/dot-ui.css
```

## A. Langkah pemasangan

1. Buat folder kerja, lalu ambil repo DoT UI dan bangun file CSS-nya:

```bash
mkdir kerja
cd kerja
git clone GANTI_URL_REPO_DOT_UI dot-ui
cd dot-ui
npm install
npm run docs:build
cd ..
```

2. Buat folder aplikasi:

```bash
mkdir -p aplikasi-saya/src aplikasi-saya/scripts
cd aplikasi-saya
```

3. Buat file `package.json` dengan isi berikut:

```json
{
  "name": "aplikasi-saya",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "ds:sync": "node scripts/sync-dot-ui.mjs"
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
    "types": ["vite/client"],
    "paths": {
      "@globalxtreme/dot-ui": ["./src/design-system/src/index.ts"]
    }
  },
  "include": ["src"]
}
```

5. Buat file `vite.config.ts` dengan isi berikut:

```ts
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Alias: nama paket diarahkan ke salinan di src/design-system.
    // Dengan begitu kode aplikasi tetap menulis import dari '@globalxtreme/dot-ui'.
    alias: {
      '@globalxtreme/dot-ui': fileURLToPath(new URL('./src/design-system/src/index.ts', import.meta.url)),
    },
  },
});
```

6. Buat file `scripts/sync-dot-ui.mjs` dengan isi berikut:

```js
// Menyalin DoT UI dari repo sumber ke src/design-system, lalu memasang skill dan AGENTS.md.
// Pakai: node scripts/sync-dot-ui.mjs [lokasi repo dot-ui]   (default: ../dot-ui)
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const sumber = resolve(process.argv[2] ?? '../dot-ui');
const tujuan = resolve('src/design-system');
const css = join(sumber, 'dist', 'css', 'dot-ui.css');

if (!existsSync(css)) {
  console.error(`File ${css} tidak ada. Jalankan "npm install" dan "npm run docs:build" di repo DoT UI dulu.`);
  process.exit(1);
}

rmSync(tujuan, { recursive: true, force: true });
mkdirSync(join(tujuan, 'src'), { recursive: true });
mkdirSync(join(tujuan, 'dist', 'css'), { recursive: true });
cpSync(join(sumber, 'components'), join(tujuan, 'components'), { recursive: true });
cpSync(join(sumber, 'tokens'), join(tujuan, 'tokens'), { recursive: true });
cpSync(join(sumber, 'assets'), join(tujuan, 'assets'), { recursive: true });
cpSync(join(sumber, 'src', 'index.ts'), join(tujuan, 'src', 'index.ts'));
cpSync(join(sumber, 'src', 'cx.ts'), join(tujuan, 'src', 'cx.ts'));
cpSync(css, join(tujuan, 'dist', 'css', 'dot-ui.css'));

const versi = JSON.parse(readFileSync(join(sumber, 'package.json'), 'utf8')).version;
writeFileSync(join(tujuan, 'VERSION'), `${versi}\n`);

execFileSync(process.execPath, [join(sumber, 'scripts', 'install-skill.mjs'), '--lokasi', 'src/design-system'], { stdio: 'inherit' });
console.log(`DoT UI ${versi} disalin ke src/design-system`);
```

7. Buat file `index.html` dengan isi berikut:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Aplikasi Saya</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

8. Buat file `src/main.tsx` dengan isi berikut:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './design-system/dist/css/dot-ui.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

9. Buat file `src/app.css` dengan isi berikut. File ini memakai token DoT UI:

```css
.kotak-token {
  padding: var(--xui-space-5);
  border: var(--xui-border-width-thin) solid var(--xui-border-subtle);
  border-radius: var(--xui-radius-lg);
  background-color: var(--xui-primary-subtle);
  color: var(--xui-text);
}
```

10. Buat file `src/App.tsx` dengan isi berikut. File ini memakai satu komponen DoT UI, yaitu Button:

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

11. Pasang paket, salin DoT UI, lalu jalankan aplikasi:

```bash
npm install
npm run ds:sync
npm run dev
```

12. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`. Anda akan melihat judul "Halo DoT UI", kotak berlatar kuning muda, dan tombol kuning. Klik tombolnya. Angkanya bertambah. Selesai.

## A. Memasang skill dan AGENTS.md

Sudah dikerjakan oleh `npm run ds:sync` di langkah 11. Perintah itu membuat:

- `skills/dot-ui/`: skill DoT UI.
- `AGENTS.md`: berisi bagian "DoT UI" yang menunjuk ke skill dan ke `src/design-system/`.

Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu dengan satu baris: `Baca AGENTS.md.`

## A. Menerima update

1. Ambil versi terbaru DoT UI dan bangun ulang:

```bash
cd ../dot-ui
git pull
npm install
npm run docs:build
cd ../aplikasi-saya
```

2. Baca `../dot-ui/CHANGELOG.md`. Cari tulisan "breaking change". Breaking change adalah perubahan yang membuat kode lama tidak jalan.
3. Salin ulang dan periksa:

```bash
npm run ds:sync
npm run build
```

4. Jika `npm run build` gagal, perbaiki kode aplikasi sesuai petunjuk di CHANGELOG. Lalu simpan perubahan ke Git, termasuk folder `src/design-system/`.

## A. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Mengedit file di `src/design-system/`. | Perubahan hilang saat `npm run ds:sync` berikutnya. | Ubah di repo DoT UI, lalu sync. |
| Menulis import CSS DoT UI sebelum Bootstrap. | Warna dan ukuran kembali ke bawaan Bootstrap. | Ikuti urutan di `src/main.tsx` langkah 8. |
| Lupa `npm run docs:build` di repo DoT UI. | Script sync berhenti karena `dist/css/dot-ui.css` tidak ada. | Jalankan `npm run docs:build` dulu. |
| Memasang versi Bootstrap yang berbeda dari DoT UI. | Tampilan komponen rusak. | Samakan dengan versi di `package.json` repo DoT UI. |
| Menulis `import { Button } from './design-system/components/button/Button'`. | Path import tidak seragam dan sulit dipindah ke Panduan B nanti. | Selalu import dari `@globalxtreme/dot-ui`. |
