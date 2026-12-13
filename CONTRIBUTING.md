# Cara Berkontribusi ke DoT UI

Dokumen ini menjelaskan cara mengubah DoT UI dengan aman. Ada tiga alur: menambah komponen baru, mengubah komponen, dan mengubah atau menambah token.

Sebelum mulai, pasang paket satu kali:

```bash
npm install
```

Ingat dua hal:

- Yang diubah hanya sumber: `tokens/tokens.json`, `components/registry.json`, isi `components/<nama>/`, dan `content/`.
- File di `docs/`, `skills/dot-ui/references/`, `dist/`, `src/index.ts`, dan `templates/admin/src/pages/` dibuat otomatis oleh `npm run docs:build`.
- Template Admin ada di `templates/admin/`. Halaman contohnya diambil dari `content/pages/` (daftarnya di `templates/admin/halaman.json`). File lain di template, misalnya `src/App.tsx` dan `src/menu.tsx`, ditulis tangan.

## Alur 1: Menambah komponen baru

1. Pastikan komponen itu belum ada. Buka `components/registry.json` atau bagian Komponen di `docs/DESIGN_SYSTEM.md`.
2. Buat kerangkanya. Nama memakai huruf kecil dan tanda hubung. Contoh untuk komponen bernama `stat-card`:

```bash
npm run ds:new stat-card
```

   Perintah ini membuat folder `components/stat-card/` berisi empat file dan mendaftarkannya di `components/registry.json` dengan status `draft` dan versi `0.1.0`.

3. Tulis kode React di `components/stat-card/StatCard.tsx`. Pakai function component dan TypeScript. Ekspor tipe props-nya.
4. Tulis gaya di `components/stat-card/stat-card.css`. Semua nilai memakai token `--xui-`. Class diawali `xui-stat-card`.
5. Tulis contoh HTML di `components/stat-card/stat-card.example.html`. Contoh harus menunjukkan semua varian dan state.
6. Lengkapi `components/stat-card/spec.md`. Semua judul bagian dari template wajib diisi. Tabel State wajib memuat baris default, hover, focus, active, disabled, loading, dan error.
7. Atur `category` komponen di `components/registry.json`. Pilih salah satu yang sudah dipakai: Aksi, Form, Tampilan data, Umpan balik, Navigasi, Overlay.
8. Periksa:

```bash
npm run ds:check
npm run typecheck
```

9. Bangun dokumen:

```bash
npm run docs:build
```

10. Buka `docs/design-system.html`. Periksa komponen baru di mode terang dan mode gelap.
11. Jika komponen sudah siap dipakai, ubah `status` menjadi `stable` dan `version` menjadi `1.0.0` di `components/registry.json`. Lalu ulangi langkah 8 dan 9.
12. Naikkan versi paket. Komponen baru berarti versi MINOR naik:

```bash
npm version minor --no-git-tag-version
```

13. Catat di `CHANGELOG.md` pada bagian "Ditambah". Lalu jalankan `npm run docs:build` sekali lagi supaya nomor versi di dokumen ikut berubah.

## Alur 2: Mengubah komponen

1. Buka folder komponennya, misalnya `components/button/`.
2. Tentukan jenis perubahan:

| Jenis perubahan | Contoh | Versi komponen dan paket |
| --- | --- | --- |
| Perbaikan | Memperbaiki warna hover yang salah | PATCH naik |
| Tambahan yang tidak merusak | Prop baru yang opsional, varian baru | MINOR naik |
| Breaking change | Menghapus atau mengganti nama prop, mengganti nama class | MAJOR naik |

3. Ubah file `.tsx`, `.css`, dan `.example.html` sesuai kebutuhan.
4. Perbarui `spec.md` supaya sama dengan kode: tabel Varian, Ukuran, State, Props, dan contoh.
5. Naikkan `version` komponen itu di `components/registry.json`.
6. Periksa:

```bash
npm run ds:check
npm run typecheck
```

7. Bangun dokumen:

```bash
npm run docs:build
```

8. Naikkan versi paket sesuai tabel di langkah 2. Pilih salah satu:

```bash
npm version patch --no-git-tag-version
npm version minor --no-git-tag-version
npm version major --no-git-tag-version
```

9. Catat di `CHANGELOG.md`. Untuk breaking change, tulis "Catatan migrasi" yang berisi kode sebelum dan sesudah. Lalu jalankan `npm run docs:build` sekali lagi.

## Alur 3: Mengubah atau menambah token

1. Buka `tokens/tokens.json`. Cari kelompoknya di dalam `groups`, misalnya `space` atau `semantic`.
2. Untuk mengubah nilai, ganti isi `value`. Untuk mode gelap, ganti isi `dark`.
3. Untuk menambah token, tambahkan satu entri baru di kelompok yang sesuai. Bentuknya:

```json
"success-strong": { "value": "{color.green-700}", "dark": "{color.green-300}", "source": "KETETAPAN", "note": "Dipakai untuk teks sukses yang ditebalkan. Tidak terlihat di referensi." }
```

   Isi `source` dengan `PPT`, `UI`, atau `KETETAPAN`. Jika `KETETAPAN`, tulis alasannya di `note`.

4. Jika token adalah pasangan teks dan latar, tambahkan pasangannya ke daftar `contrast` di file yang sama. Dengan begitu rasio kontrasnya ikut diperiksa.
5. Jika token harus sampai ke Bootstrap, tambahkan pemetaannya ke daftar `bootstrap` di file yang sama.
6. Periksa. `ds:check` gagal jika ada rujukan token yang salah atau kontras di bawah batas:

```bash
npm run ds:check
```

7. Bangun dokumen dan CSS:

```bash
npm run docs:build
```

8. Buka `docs/design-system.html`. Periksa komponen yang memakai token itu di mode terang dan mode gelap.
9. Naikkan versi paket. Token baru: MINOR. Perubahan nilai: PATCH. Menghapus atau mengganti nama token: MAJOR.

```bash
npm version minor --no-git-tag-version
```

10. Catat di `CHANGELOG.md`. Lalu jalankan `npm run docs:build` sekali lagi.

## Aturan versi (semver)

Semver adalah aturan penomoran versi dengan tiga angka: MAJOR.MINOR.PATCH. Contoh: `1.4.2`.

| Angka | Naik saat | Contoh |
| --- | --- | --- |
| PATCH | Perbaikan yang tidak mengubah cara pakai | `1.4.2` menjadi `1.4.3` |
| MINOR | Ada tambahan, dan kode lama tetap jalan | `1.4.2` menjadi `1.5.0` |
| MAJOR | Ada breaking change | `1.4.2` menjadi `2.0.0` |

Ada dua nomor versi:

- Versi paket di `package.json`. Ini yang dipasang proyek pemakai.
- Versi setiap komponen di `components/registry.json`. Ini menunjukkan seberapa sering komponen itu berubah.

Selama versi paket masih `0.x`, DoT UI dianggap belum stabil. Breaking change boleh masuk di versi MINOR, tetapi tetap wajib ditulis di changelog.

## Breaking change

Breaking change adalah perubahan yang membuat kode pemakai harus diubah. Contoh: mengganti nama prop, menghapus class, mengganti nama token.

Aturan:

1. Versi MAJOR naik.
2. `CHANGELOG.md` wajib memuat "Catatan migrasi" untuk versi itu.
3. Catatan migrasi berisi: apa yang berubah, kode sebelum, kode sesudah, dan cara mencari pemakaian lama.

Contoh catatan migrasi:

```md
### Catatan migrasi

Prop `color` pada Badge diganti menjadi `tone`.

Sebelum: `<Badge color="success">Aktif</Badge>`
Sesudah: `<Badge tone="success">Aktif</Badge>`

Cari pemakaian lama dengan mencari teks `<Badge color=` di proyek Anda.
```

## Menghapus komponen (deprecated)

Komponen tidak boleh langsung dihapus. Urutannya:

1. Ubah `status` komponen menjadi `deprecated` di `components/registry.json`. Tambahkan `replacedBy` berisi nama komponen pengganti. Contoh:

```json
{ "name": "tag", "component": "Tag", "title": "Tag", "category": "Tampilan data", "status": "deprecated", "replacedBy": "badge", "version": "1.2.0", "path": "components/tag" }
```

2. Tulis di `CHANGELOG.md` pada bagian "Deprecated": nama komponen, penggantinya, dan versi rencana penghapusan.
3. Rilis sebagai versi MINOR.
4. Biarkan komponen itu ada minimal satu versi MINOR penuh. Contoh: ditandai deprecated di `1.5.0`, paling cepat dihapus di `2.0.0` setelah `1.6.0` dirilis.
5. Saat menghapus, hapus foldernya dan entri registry-nya, naikkan versi MAJOR, dan tulis catatan migrasi.

Aturan yang sama berlaku untuk token dan untuk prop komponen.

## Menambah teks dokumen

Teks dokumen ada di folder `content/`. Urutan bagian diatur di `content/index.json`. Setelah mengubahnya, jalankan `npm run ds:check` lalu `npm run docs:build`.

## Memindahkan lokasi tokens.json

Secara bawaan, sumber token ada di `tokens/tokens.json`. Di monorepo, sumber token bisa dipindah ke paket lain. Caranya: buat file `dot-ui.config.json` di akar repo DoT UI dengan isi berikut:

```json
{
  "tokensFile": "../tokens/tokens.json"
}
```

Nilai `tokensFile` adalah lokasi file token, dihitung dari akar repo DoT UI. Semua script (`ds:check`, `docs:build`, `ds:new`) membaca token dari lokasi itu. Jika file `dot-ui.config.json` tidak ada, lokasi bawaan yang dipakai.

## Merilis versi baru

1. Pastikan nomor `version` di `package.json` sudah dinaikkan dan `CHANGELOG.md` sudah diisi.
   Judul setiap versi di `CHANGELOG.md` harus berbentuk `## X.Y.Z - YYYY-MM-DD`, dan versi teratas harus sama dengan `package.json`. Bagian "Yang Baru" di dokumen dibangkitkan dari file ini, jadi `docs:build` berhenti jika aturan ini dilanggar.
2. Jalankan `npm run build`. Perintah ini menjalankan `ds:check`, `docs:build`, build Vite, dan pembuatan tipe TypeScript.
3. Rilis dengan `npm publish`. Cara menyiapkan registry ada di dokumen, bagian "Panduan Implementasi", Panduan B.

Proyek pemakai memasang skill dengan perintah `npx dot-ui-install-skill`. Script-nya ada di `scripts/install-skill.mjs`.
