# DoT UI

Design system GlobalXtreme. Dibangun dengan React 19, TypeScript, Vite, dan Bootstrap 6 (alpha). Versi persis ada di `package.json`.

## Mulai

```bash
npm install
npm run docs:build
```

Lalu buka `docs/design-system.html` dengan browser.

## Peta repo

| Lokasi | Isi | Jenis |
| --- | --- | --- |
| `tokens/tokens.json` | Semua token desain | Sumber |
| `components/registry.json` | Daftar komponen | Sumber |
| `components/<nama>/` | Spesifikasi, React, CSS, dan contoh HTML | Sumber |
| `content/` | Teks dokumen | Sumber |
| `assets/logo/` | File logo resmi | Sumber |
| `skills/dot-ui/SKILL.md` | Petunjuk kerja untuk AI agent | Ditulis tangan |
| `skills/dot-ui/references/` | Rujukan untuk AI agent | Hasil build |
| `docs/` | Dokumen lengkap (`.md` dan `.html`) | Hasil build |
| `dist/css/dot-ui.css` | CSS token dan komponen | Hasil build |
| `scripts/` | Script `docs:build`, `ds:check`, `ds:new`, dan `install-skill` | Alat |

## Dokumen lain

- Dokumentasi lengkap: `docs/DESIGN_SYSTEM.md` atau `docs/design-system.html`.
- Cara berkontribusi: `CONTRIBUTING.md`.
- Catatan perubahan: `CHANGELOG.md`.
- Petunjuk untuk AI agent: `AGENTS.md`.
