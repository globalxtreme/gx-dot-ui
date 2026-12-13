# AGENTS.md

Petunjuk untuk AI agent yang bekerja di repo ini. File ini adalah satu-satunya pintu masuk. File lain (`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/dot-ui.md`, `.github/copilot-instructions.md`) hanya menunjuk ke sini.

## Apa repo ini

DoT UI adalah design system GlobalXtreme. Isinya token desain, komponen React 19 dengan TypeScript, dan dokumentasi. Fondasi CSS-nya Bootstrap 6. Versi persis setiap paket ada di `package.json`.

## Lokasi skill

Petunjuk kerja untuk membuat atau mengubah antarmuka ada di `skills/dot-ui/SKILL.md`. Baca file itu sebelum menulis kode antarmuka apa pun. Aturan kode antarmuka hanya ditulis di sana.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Memasang paket. Jalankan satu kali setelah repo diunduh. |
| `npm run ds:check` | Memeriksa konsistensi sumber. Gagal jika ada pelanggaran. |
| `npm run docs:build` | Membangkitkan `docs/`, `skills/dot-ui/references/`, `dist/css/dot-ui.css`, dan `src/index.ts`. |
| `npm run ds:new <nama>` | Membuat komponen baru dari template dan mendaftarkannya. |
| `npm run admin:dev` | Menjalankan Template Admin dari kode sumber DoT UI. |
| `npm run admin:build` | Memeriksa tipe dan membangun Template Admin ke `dist/admin/`. |
| `npm run admin:new <folder>` | Membuat proyek admin baru dari Template Admin. |
| `npm run typecheck` | Memeriksa tipe TypeScript. |
| `npm run build` | Menjalankan `ds:check`, `docs:build`, membangun paket dengan Vite, lalu membuat file tipe TypeScript di `dist/types/`. |

## Aturan wajib repo

1. Sumber kebenaran hanya tiga: `tokens/tokens.json`, `components/registry.json`, dan isi folder `components/<nama>/`. Teks dokumen ada di `content/`.
2. Jangan mengedit hasil build dengan tangan: `docs/DESIGN_SYSTEM.md`, `docs/design-system.html`, `skills/dot-ui/references/`, `dist/`, `src/index.ts`, dan `templates/admin/src/pages/`. Ubah sumbernya lalu jalankan `npm run docs:build`.
3. Setiap perubahan pada token, komponen, atau isi `content/` harus diakhiri dengan `npm run ds:check` lalu `npm run docs:build`. Keduanya harus selesai tanpa error.
4. Untuk menambah atau mengubah komponen dan token, ikuti alur di `CONTRIBUTING.md`.
5. Versi paket di `package.json` ditulis persis, tanpa `^` atau `~`.
6. Tulis dokumentasi dalam Bahasa Indonesia dengan kalimat pendek. Jelaskan setiap istilah teknis saat pertama kali muncul.
