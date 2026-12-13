# Panduan C: Monorepo

## C. Kapan cocok

- Ada beberapa aplikasi frontend dan semuanya berada dalam satu repo.
- Anda ingin perubahan token atau komponen langsung terasa di semua aplikasi, tanpa merilis paket dulu.
- Satu tim, atau beberapa tim yang merilis bersama.

Tidak cocok jika tiap aplikasi punya repo dan jadwal rilis sendiri. Untuk itu pakai Panduan B.

Panduan ini memakai npm workspaces. Workspaces adalah fitur npm untuk mengelola banyak paket dalam satu repo dengan satu kali `npm install`.

## C. Diagram folder

```text
gx-monorepo/
  AGENTS.md                    petunjuk untuk AI agent
  package.json                 daftar workspaces dan perintah bersama
  node_modules/                satu folder untuk semua paket
  packages/
    tokens/                    paket @globalxtreme/dot-ui-tokens
      package.json
      tokens.json              SUMBER token
    ui/                        paket @globalxtreme/dot-ui (isi repo DoT UI)
      dot-ui.config.json       menunjuk ke ../tokens/tokens.json
      package.json
      components/              SUMBER komponen
      content/
      scripts/
      skills/dot-ui/           skill DoT UI
      docs/                    hasil build
      dist/                    hasil build
  apps/
    web/                       satu aplikasi pemakai
      index.html
      package.json
      tsconfig.json
      vite.config.ts
      src/
        main.tsx
        App.tsx
        app.css
```

## C. Langkah pemasangan

1. Buat folder monorepo:

```bash
mkdir -p gx-monorepo/packages/tokens gx-monorepo/apps/web/src
cd gx-monorepo
git init
```

2. Buat file `package.json` dengan isi berikut:

```json
{
  "name": "gx-monorepo",
  "private": true,
  "version": "0.1.0",
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "ui:check": "npm run ds:check --workspace @globalxtreme/dot-ui",
    "ui:build": "npm run build --workspace @globalxtreme/dot-ui",
    "ui:new": "npm run ds:new --workspace @globalxtreme/dot-ui --",
    "web:dev": "npm run dev --workspace web",
    "web:build": "npm run build --workspace web"
  }
}
```

3. Masukkan isi repo DoT UI ke `packages/ui`. Folder `.git` dan `package-lock.json` miliknya dihapus, karena sekarang DoT UI menjadi bagian dari monorepo:

```bash
git clone GANTI_URL_REPO_DOT_UI packages/ui
rm -rf packages/ui/.git packages/ui/package-lock.json
```

4. Pindahkan sumber token ke paket tersendiri:

```bash
mv packages/ui/tokens/tokens.json packages/tokens/tokens.json
rmdir packages/ui/tokens
```

5. Buat file `packages/tokens/package.json` dengan isi berikut:

```json
{
  "name": "@globalxtreme/dot-ui-tokens",
  "version": "{{dotui}}",
  "description": "Sumber token DoT UI.",
  "type": "module",
  "exports": {
    "./tokens.json": "./tokens.json"
  },
  "files": [
    "tokens.json"
  ],
  "license": "UNLICENSED"
}
```

6. Buat file `packages/ui/dot-ui.config.json` dengan isi berikut. File ini memberi tahu script DoT UI bahwa token sekarang ada di paket `tokens`:

```json
{
  "tokensFile": "../tokens/tokens.json"
}
```

7. Hapus pintu `./tokens.json` dari paket `ui`, karena file itu sudah pindah:

```bash
cd packages/ui
npm pkg delete "exports[./tokens.json]"
cd ../..
```

8. Buat file `apps/web/package.json` dengan isi berikut:

```json
{
  "name": "web",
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
    "@globalxtreme/dot-ui": "{{dotui}}",
    "@globalxtreme/dot-ui-tokens": "{{dotui}}",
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

9. Buat file `apps/web/tsconfig.json` dengan isi berikut:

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
    "resolveJsonModule": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

10. Buat file `apps/web/vite.config.ts` dengan isi berikut:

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

11. Buat file `apps/web/index.html` dengan isi berikut:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Web</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

12. Buat file `apps/web/src/main.tsx` dengan isi berikut:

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

13. Buat file `apps/web/src/app.css` dengan isi berikut. File ini memakai token DoT UI:

```css
.kotak-token {
  padding: var(--xui-space-5);
  border: var(--xui-border-width-thin) solid var(--xui-border-subtle);
  border-radius: var(--xui-radius-lg);
  background-color: var(--xui-primary-subtle);
  color: var(--xui-text);
}
```

14. Buat file `apps/web/src/App.tsx` dengan isi berikut. File ini memakai satu komponen dari paket `ui` dan membaca nama design system dari paket `tokens`:

```tsx
import { useState } from 'react';
import { Button } from '@globalxtreme/dot-ui';
import tokens from '@globalxtreme/dot-ui-tokens/tokens.json';

export function App() {
  const [jumlah, setJumlah] = useState(0);
  return (
    <main className="p-4 vstack gap-4">
      <h1 className="fs-2xl fw-bold mb-0">Halo {tokens.meta.name}</h1>
      <p className="kotak-token mb-0">Kotak ini memakai token warna, jarak, dan radius DoT UI.</p>
      <div>
        <Button onClick={() => setJumlah(jumlah + 1)}>Diklik {jumlah} kali</Button>
      </div>
    </main>
  );
}
```

15. Buat file `AGENTS.md` dengan isi berikut:

```markdown
# AGENTS.md

Petunjuk untuk AI agent yang bekerja di monorepo ini.

## C. DoT UI

1. Design system DoT UI ada di `packages/ui`. Aturan repo DoT UI ada di `packages/ui/AGENTS.md`.
2. Sebelum menulis kode antarmuka di `apps/`, baca `packages/ui/skills/dot-ui/SKILL.md` dan ikuti isinya.
3. Path yang diawali `components/` di dalam skill berarti `packages/ui/components/`.
4. Sumber token ada di `packages/tokens/tokens.json`, bukan di `packages/ui/tokens/`.
5. Setelah mengubah token atau komponen, jalankan `npm run ui:build` dari akar monorepo.
```

16. Pasang semua paket, bangun DoT UI, lalu jalankan aplikasi. Semua perintah dijalankan dari folder `gx-monorepo`:

```bash
npm install
npm run ui:build
npm run web:dev
```

17. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`. Anda akan melihat judul "Halo DoT UI", kotak berlatar kuning muda, dan tombol kuning. Klik tombolnya. Angkanya bertambah. Selesai.

## C. Memasang skill dan AGENTS.md

Skill tidak perlu disalin. Skill sudah ada di `packages/ui/skills/dot-ui/` dan selalu sama dengan versi DoT UI di monorepo. File `AGENTS.md` di akar monorepo (langkah 15) menunjuk ke sana.

Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu di akar monorepo dengan satu baris: `Baca AGENTS.md.`

## C. Menerima update

Di monorepo, DoT UI diubah langsung di tempat. Alurnya:

1. Ubah sumbernya. Token di `packages/tokens/tokens.json`. Komponen di `packages/ui/components/<nama>/`. Komponen baru dibuat dengan `npm run ui:new nama-komponen`.
2. Naikkan nomor `version` di `packages/ui/package.json` dan `packages/tokens/package.json`, lalu tulis perubahan di `packages/ui/CHANGELOG.md`. Samakan nomor versi di `dependencies` setiap aplikasi.
3. Periksa dan bangun:

```bash
npm run ui:check
npm run ui:build
npm run web:build
```

4. Simpan semua perubahan dalam satu commit. Commit adalah satu catatan perubahan di Git. Dengan begitu DoT UI dan aplikasi selalu cocok.

Jika GlobalXtreme juga punya repo DoT UI terpisah, tentukan satu tempat sebagai sumber. Jangan mengubah keduanya.

## C. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Lupa `npm run ui:build` setelah mengubah komponen. | Aplikasi masih memakai `dist/dot-ui.js` yang lama. | Jalankan `npm run ui:build`, lalu muat ulang browser. |
| Menjalankan `npm install` di dalam `apps/web`. | Muncul `node_modules` kedua dan paket bisa ganda. | Selalu jalankan `npm install` dari akar monorepo. |
| Versi `@globalxtreme/dot-ui` di aplikasi berbeda dari `packages/ui/package.json`. | npm mencari paket di registry dan gagal. | Samakan kedua nomor versi. |
| Mengedit `packages/ui/tokens/tokens.json`. | File itu sudah tidak ada. Token dibaca dari `packages/tokens`. | Ubah `packages/tokens/tokens.json`. |
| Aplikasi mengimpor file dari `packages/ui/components/` secara langsung. | Aplikasi bergantung pada susunan folder DoT UI. | Import hanya dari `@globalxtreme/dot-ui`. |
| Versi React berbeda antar aplikasi. | npm memasang dua salinan React. | Samakan versi di semua `package.json`. |
