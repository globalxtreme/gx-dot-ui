# Apa itu DoT UI

DoT UI adalah design system milik GlobalXtreme. Design system adalah satu paket aturan tampilan dan komponen siap pakai. Dengan paket ini, semua aplikasi GlobalXtreme terlihat dan terasa sama.

DoT UI berisi tiga hal:

1. **Token**. Token adalah nama untuk sebuah nilai desain, misalnya `--xui-primary` untuk warna emas tombol utama. Kode memakai namanya, bukan nilainya.
2. **Komponen**. Komponen adalah potongan antarmuka yang bisa dipakai ulang, misalnya Button dan Table. Setiap komponen tersedia sebagai HTML dan sebagai komponen React.
3. **Panduan**. Aturan penamaan, pola halaman, dan cara memasang DoT UI di berbagai jenis proyek.

Teknologi yang dipakai:

| Teknologi | Versi | Fungsi |
| --- | --- | --- |
| React | {{react}} | Pustaka untuk membangun antarmuka dari komponen. Semua komponen ditulis sebagai function component dengan TypeScript. |
| TypeScript | {{typescript}} | JavaScript dengan tipe data. Salah ketik nama prop ketahuan sebelum aplikasi dijalankan. |
| Vite | {{vite}} | Alat untuk menjalankan dan membangun proyek frontend. |
| Bootstrap | {{bootstrap}} | Kerangka CSS. Menyediakan grid, utilitas, dan gaya dasar komponen. |
| Floating UI | {{floating}} | Pustaka penghitung posisi. Dipakai Bootstrap 6 untuk Tooltip dan Menu. |
| Bootstrap Icons | {{icons}} | Kumpulan ikon. |

> Bootstrap {{bootstrap}} masih versi alpha. Alpha berarti belum final dan masih bisa berubah. Baca bagian "Risiko Alpha dan Cara Upgrade" sebelum memakai DoT UI di aplikasi produksi.

DoT UI tidak memakai Tailwind. Bootstrap 6 sudah menyediakan utilitas jarak, flex, dan grid, serta sistem variabel CSS yang bisa diisi token. Memasang Tailwind di sampingnya berarti ada dua cara menulis hal yang sama, dua sumber nilai desain, dan ukuran CSS yang lebih besar.

# Kenapa dibuat

- **Konsisten**. Tombol emas di Project Connect sama persis dengan tombol emas di GX CS Connect.
- **Cepat**. Halaman baru disusun dari komponen yang sudah ada. Tidak perlu menulis CSS dari nol.
- **Mudah diubah**. Warna merek berubah? Ubah satu nilai di `tokens/tokens.json`. Semua komponen ikut berubah.
- **Aksesibel**. Aksesibel berarti bisa dipakai semua orang, termasuk pengguna keyboard dan pembaca layar. Kontras warna dan perilaku keyboard sudah diurus di dalam komponen.
- **Siap untuk AI agent**. AI agent adalah asisten kode berbasis AI. Aturan DoT UI ditulis sebagai file teks biasa, sehingga agent apa pun bisa membacanya.

# Cara membaca dokumen ini

Dokumen ini punya dua bentuk dengan isi yang sama:

- `docs/DESIGN_SYSTEM.md`. Teks biasa. Cocok dibaca di editor kode atau oleh AI agent.
- `docs/design-system.html`. Halaman web. Buka dengan browser. Ada pratinjau komponen, pencarian, dan mode gelap.

Keduanya adalah hasil build. Build berarti dibuat otomatis oleh script dari file sumber. Jangan mengedit keduanya dengan tangan. Ubah sumbernya, lalu jalankan `npm run docs:build`.

Urutan membaca yang disarankan:

1. Pemula: baca "Mulai Cepat 5 Menit" di bawah, lalu bagian Komponen.
2. Ingin membuat halaman: baca bagian Komponen dan bagian Token.
3. Ingin menambah atau mengubah komponen: baca `CONTRIBUTING.md` di akar repo.
4. AI agent: baca `AGENTS.md` di akar repo, lalu `skills/dot-ui/SKILL.md`.

Sumber kebenaran DoT UI hanya ada tiga. Sumber kebenaran berarti tempat asli sebuah informasi. Tempat lain hanya salinan.

| Sumber | Isi |
| --- | --- |
| `tokens/tokens.json` | Semua token. |
| `components/registry.json` | Daftar komponen: nama, status, versi, dan lokasi. |
| `components/<nama>/` | Spesifikasi, kode React, CSS, dan contoh HTML satu komponen. |

Teks penjelasan seperti halaman ini disimpan di folder `content/`.

# Mulai Cepat 5 Menit

Tujuan: melihat satu tombol DoT UI tampil di browser.

Yang dibutuhkan: Node.js versi 20.19 ke atas atau 22.12 ke atas. Node.js adalah program untuk menjalankan JavaScript di luar browser. Periksa dengan perintah `node --version`.

1. Buka terminal di folder repo `dot-ui`. Terminal adalah jendela untuk mengetik perintah.
2. Pasang semua paket yang dibutuhkan:

```bash
npm install
```

3. Bangun dokumen dan file CSS:

```bash
npm run docs:build
```

4. Buka file `docs/design-system.html` dengan browser. Anda akan melihat semua token dan komponen.
5. Buat file baru bernama `coba.html` di akar repo. Salin isi berikut:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Coba DoT UI</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@{{bootstrap}}/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@{{icons}}/font/bootstrap-icons.min.css">
    <link rel="stylesheet" href="dist/css/dot-ui.css">
  </head>
  <body class="p-4">
    <button type="button" class="xui-button btn-solid theme-primary"><span>Simpan</span></button>
    <script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@{{bootstrap}}/dist/js/bootstrap.bundle.min.js"></script>
  </body>
</html>
```

6. Buka `coba.html` dengan browser. Tombol emas bertuliskan "Simpan" tampil. Selesai.

Penjelasan singkat:

- Baris `bootstrap.min.css` memuat gaya dasar Bootstrap 6.
- Baris `dot-ui.css` memuat token dan gaya komponen DoT UI. Baris ini harus ditulis sesudah Bootstrap.
- Class `xui-button btn-solid theme-primary` adalah resep tombol utama. Resep semua komponen ada di bagian Komponen.

Untuk memakai DoT UI di proyek React, lihat contoh "Kode React" pada setiap komponen. Impor komponen dari paket `@globalxtreme/dot-ui`:

```tsx
import '@globalxtreme/dot-ui/dot-ui.css';
import { Button } from '@globalxtreme/dot-ui';

export function App() {
  return <Button>Simpan</Button>;
}
```
