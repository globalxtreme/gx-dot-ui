<!-- HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build -->
# DoT UI Design System

Versi DoT UI: 0.9.0. Bootstrap: 6.0.0-alpha.2. React: 19.3.1. Vite: 8.4.2. TypeScript: 7.0.2.

## Daftar isi

1. [Pendahuluan](#1-pendahuluan)
2. [Brand](#2-brand)
3. [Token](#3-token)
4. [Aturan Penamaan](#4-aturan-penamaan)
5. [Komponen](#5-komponen)
6. [Pola Layout dan Contoh Halaman](#6-pola-layout-dan-contoh-halaman)
7. [Template Admin](#7-template-admin)
8. [Ikon dan Ilustrasi](#8-ikon-dan-ilustrasi)
9. [Temuan Inkonsistensi dan Daftar Ketetapan](#9-temuan-inkonsistensi-dan-daftar-ketetapan)
10. [Risiko Alpha dan Cara Upgrade](#10-risiko-alpha-dan-cara-upgrade)
11. [Panduan Implementasi](#11-panduan-implementasi)
12. [Glosarium](#12-glosarium)
13. [Yang Baru](#13-yang-baru)

## 1. Pendahuluan

### Apa itu DoT UI

DoT UI adalah design system milik GlobalXtreme. Design system adalah satu paket aturan tampilan dan komponen siap pakai. Dengan paket ini, semua aplikasi GlobalXtreme terlihat dan terasa sama.

DoT UI berisi tiga hal:

1. **Token**. Token adalah nama untuk sebuah nilai desain, misalnya `--xui-primary` untuk warna emas tombol utama. Kode memakai namanya, bukan nilainya.
2. **Komponen**. Komponen adalah potongan antarmuka yang bisa dipakai ulang, misalnya Button dan Table. Setiap komponen tersedia sebagai HTML dan sebagai komponen React.
3. **Panduan**. Aturan penamaan, pola halaman, dan cara memasang DoT UI di berbagai jenis proyek.

Teknologi yang dipakai:

| Teknologi | Versi | Fungsi |
| --- | --- | --- |
| React | 19.3.1 | Pustaka untuk membangun antarmuka dari komponen. Semua komponen ditulis sebagai function component dengan TypeScript. |
| TypeScript | 7.0.2 | JavaScript dengan tipe data. Salah ketik nama prop ketahuan sebelum aplikasi dijalankan. |
| Vite | 8.4.2 | Alat untuk menjalankan dan membangun proyek frontend. |
| Bootstrap | 6.0.0-alpha.2 | Kerangka CSS. Menyediakan grid, utilitas, dan gaya dasar komponen. |
| Floating UI | 1.8.0 | Pustaka penghitung posisi. Dipakai Bootstrap 6 untuk Tooltip dan Menu. |
| Bootstrap Icons | 1.13.2 | Kumpulan ikon. |

> Bootstrap 6.0.0-alpha.2 masih versi alpha. Alpha berarti belum final dan masih bisa berubah. Baca bagian "Risiko Alpha dan Cara Upgrade" sebelum memakai DoT UI di aplikasi produksi.

DoT UI tidak memakai Tailwind. Bootstrap 6 sudah menyediakan utilitas jarak, flex, dan grid, serta sistem variabel CSS yang bisa diisi token. Memasang Tailwind di sampingnya berarti ada dua cara menulis hal yang sama, dua sumber nilai desain, dan ukuran CSS yang lebih besar.

### Kenapa dibuat

- **Konsisten**. Tombol emas di Project Connect sama persis dengan tombol emas di GX CS Connect.
- **Cepat**. Halaman baru disusun dari komponen yang sudah ada. Tidak perlu menulis CSS dari nol.
- **Mudah diubah**. Warna merek berubah? Ubah satu nilai di `tokens/tokens.json`. Semua komponen ikut berubah.
- **Aksesibel**. Aksesibel berarti bisa dipakai semua orang, termasuk pengguna keyboard dan pembaca layar. Kontras warna dan perilaku keyboard sudah diurus di dalam komponen.
- **Siap untuk AI agent**. AI agent adalah asisten kode berbasis AI. Aturan DoT UI ditulis sebagai file teks biasa, sehingga agent apa pun bisa membacanya.

### Cara membaca dokumen ini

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

### Mulai Cepat 5 Menit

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
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css">
    <link rel="stylesheet" href="dist/css/dot-ui.css">
  </head>
  <body class="p-4">
    <button type="button" class="xui-button btn-solid theme-primary"><span>Simpan</span></button>
    <script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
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

## 2. Brand

Semua isi bagian ini diambil dari dokumen merek GlobalXtreme (file PPT). Jika ada perbedaan dengan screenshot aplikasi, dokumen merek yang diikuti.

### Identitas merek

| Hal | Isi | Sumber |
| --- | --- | --- |
| Tagline | "Committed to better quality" | PPT |
| Pesan untuk GX Business | "THINK FIRST CLASS" | PPT |
| Arketipe | The Ruler: stabil, bertanggung jawab, percaya diri | PPT |
| Nada suara | Confident, Clarity, Dominant | PPT |

Arketipe adalah watak merek. The Ruler berarti merek tampil sebagai pemimpin yang tenang dan bisa diandalkan.

### Logo

Logo GlobalXtreme punya dua bentuk:

- Wordmark: tulisan "globalxtreme" dengan slogan "committed to better quality" di bawahnya.
- Ikon: bulatan dengan potongan kuning. Ikon yang sama menjadi huruf "o" di wordmark.

Masing-masing punya versi gelap untuk latar terang dan versi terang untuk latar gelap. File aslinya ada di folder `assets/logo/`.

```html
<div class="row g-4">
  <div class="col-12 md:col-6">
    <div class="card xui-card" data-bs-theme="light">
      <div class="card-body hstack gap-5 flex-wrap align-items-center">
        <span class="xui-logo xui-logo-wordmark xui-logo-lg" role="img" aria-label="GlobalXtreme"></span>
        <span class="xui-logo xui-logo-icon xui-logo-lg" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
      </div>
    </div>
  </div>
  <div class="col-12 md:col-6">
    <div class="card xui-card" data-bs-theme="dark">
      <div class="card-body hstack gap-5 flex-wrap align-items-center">
        <span class="xui-logo xui-logo-wordmark xui-logo-lg" role="img" aria-label="GlobalXtreme"></span>
        <span class="xui-logo xui-logo-icon xui-logo-lg" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
      </div>
    </div>
  </div>
</div>
```
PREVIEW

Di kode, logo dipasang dengan komponen Logo. Lihat bagian Komponen, lalu Logo.

Aturan pemakaian:

1. Pakai file logo resmi lewat komponen Logo. Jangan menggambar ulang, memiringkan, atau mengganti warnanya.
2. Di atas latar terang, pakai logo versi gelap. Di atas latar gelap, pakai logo versi terang. Komponen Logo memilihnya otomatis.
3. Beri ruang kosong di sekeliling logo. Jarak minimal sama dengan tinggi ikon.
4. Jangan menaruh logo di atas foto yang ramai tanpa bidang polos di belakangnya.
5. Di Navbar, pakai ikon diikuti nama aplikasi. Di halaman login, pakai wordmark.
6. Tinggi wordmark paling besar 51px, karena file PNG-nya setinggi 103 piksel. Untuk ukuran lebih besar, minta file vektor ke tim merek.

> Ketetapan: aturan nomor 2 sampai 5 adalah praktik umum pemakaian logo. Dokumen merek hanya menunjukkan variasi logonya. Wordmark hanya tersedia sebagai PNG, belum sebagai vektor.

### Warna merek

| Nama | Nilai | Token | Pemakaian |
| --- | --- | --- | --- |
| Kuning GlobalXtreme | `#F9C900` | `--xui-color-yellow-500` | Warna merek: logo dan gradasi. |
| Emas antarmuka | `#EDC75B` | `--xui-color-gold-500` | Tombol utama dan penanda aktif. Diukur dari screenshot, bukan dari PPT. Lihat bagian Temuan Inkonsistensi nomor 1. |
| Kuning muda | `#FBD94D` | `--xui-color-yellow-300` | Tint, yaitu versi lebih terang dari warna utama. |
| Putih | `#FFFFFF` | `--xui-color-white` | Latar permukaan. |
| Hitam | `#000000` | `--xui-color-black` | Teks di atas kuning. |
| Gradasi 1 | `#F9C900` ke `#F5991B` | `--xui-gradient-brand-1` | Hiasan, bukan untuk teks. |
| Gradasi 2 | `#F9C900` ke `#F3731D` | `--xui-gradient-brand-2` | Hiasan. |
| Gradasi 3 | `#F9C900` ke `#EF541F` | `--xui-gradient-brand-3` | Hiasan. |

Teks di atas kuning dan emas selalu gelap (`--xui-primary-contrast`). Teks putih di atasnya tidak lolos kontras.

### Huruf

| Peran | Huruf menurut PPT | Token |
| --- | --- | --- |
| Judul dan tagline | Neue Haas Grotesk Display | `--xui-font-display` |
| Teks isi | Nimbus Sans | `--xui-font-body` |

Kedua huruf itu berlisensi komersial. DoT UI tidak menyertakan file hurufnya. Token berisi daftar cadangan: jika huruf merek tidak terpasang, browser memakai Manrope, lalu Inter, lalu huruf bawaan sistem.

### Nada suara di antarmuka

| Nada | Artinya di teks antarmuka | Contoh |
| --- | --- | --- |
| Confident | Kalimat aktif dan pasti. Tanpa "mungkin" atau "sepertinya". | "Perubahan disimpan." |
| Clarity | Kata sederhana, satu gagasan per kalimat. | "Password minimal 8 karakter." |
| Dominant | Langsung ke aksi. Tombol menyebut hasilnya. | "Buat board", bukan "OK". |

### Prinsip desain

1. **Jelas lebih dulu**. Satu aksi utama per layar, ditandai tombol emas.
2. **Tenang dan rapi**. Latar abu-abu sangat muda, permukaan putih, garis tipis. Kuning hanya untuk hal penting.
3. **Stabil**. Komponen yang sama selalu terlihat dan berperilaku sama.
4. **Bertanggung jawab**. Setiap aksi berbahaya meminta konfirmasi. Setiap kesalahan menjelaskan cara memperbaikinya.
5. **Untuk semua orang**. Kontras minimal WCAG AA, bisa dipakai dengan keyboard.

WCAG adalah standar aksesibilitas web. Tingkat AA meminta kontras teks minimal 4,5 banding 1.

### Gaya gambar

Menurut dokumen merek, foto memakai komposisi rule of thirds dengan nuansa terang dan hangat. Rule of thirds berarti objek utama ditaruh di sepertiga bidang gambar, bukan tepat di tengah.

## 3. Token

Token adalah nama untuk nilai desain. Semua token DoT UI berawalan `--xui-` dan tersedia sebagai variabel CSS. Sumbernya satu file: `tokens/tokens.json`.

Cara memakai token di CSS:

```css
.kotak-saya {
  padding: var(--xui-space-5);
  border-radius: var(--xui-radius-lg);
  background-color: var(--xui-bg-surface);
  color: var(--xui-text);
}
```

Ada dua lapis token warna:

- **Primitif**. Warna mentah, misalnya `--xui-color-yellow-500`. Jangan dipakai langsung di komponen.
- **Semantik**. Warna menurut perannya, misalnya `--xui-primary` atau `--xui-text-muted`. Ini yang dipakai di komponen. Nilainya berganti otomatis di mode gelap.

Mode gelap aktif jika elemen `<html>` diberi atribut `data-bs-theme="dark"`. Token semantik ditulis dengan fungsi CSS `light-dark()`, sehingga satu variabel menyimpan dua nilai.

Kolom "Sumber" pada tabel berarti:

- `PPT`: nilai dari dokumen merek.
- `UI`: nilai diukur dari screenshot aplikasi.
- `KETETAPAN`: nilai tidak terlihat di referensi dan ditetapkan sebagai standar DoT UI. Alasannya ada di kolom catatan.

### Warna primitive

Warna mentah. Jangan dipakai langsung di komponen. Pakai warna semantic.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-color-white` | `#FFFFFF` | PPT |  |
| `--xui-color-black` | `#000000` | PPT |  |
| `--xui-color-yellow-500` | `#F9C900` | PPT | Kuning brand utama. |
| `--xui-color-yellow-300` | `#FBD94D` | PPT | Tint resmi dari slide Tints & Shades. |
| `--xui-color-yellow-600` | `#E0B500` | KETETAPAN | Hover tombol utama. PPT tidak memberi shade gelap, jadi dibuat 10% lebih gelap dari yellow-500. |
| `--xui-color-yellow-700` | `#C7A100` | KETETAPAN | Active tombol utama. 20% lebih gelap dari yellow-500. |
| `--xui-color-yellow-200` | `#F8E7B5` | UI | Garis tepi banner judul. |
| `--xui-color-yellow-100` | `#FFF8E7` | UI | Latar banner judul. |
| `--xui-color-yellow-050` | `#FFFBEB` | UI | Latar kartu statistik kuning. |
| `--xui-color-amber-700` | `#8A5A00` | UI | Teks di atas tint kuning. |
| `--xui-color-amber-800` | `#92400D` | UI | Teks status peringatan. |
| `--xui-color-orange-brand-1` | `#F5991B` | PPT | Ujung gradien 1. |
| `--xui-color-orange-brand-2` | `#F3731D` | PPT | Ujung gradien 2. |
| `--xui-color-orange-brand-3` | `#EF541F` | PPT | Ujung gradien 3. |
| `--xui-color-slate-025` | `#F8FAFC` | UI |  |
| `--xui-color-slate-050` | `#F6F8FC` | UI | Latar halaman. |
| `--xui-color-slate-100` | `#F1F5F9` | UI |  |
| `--xui-color-slate-150` | `#EEF2F6` | UI | Garis pemisah baris. |
| `--xui-color-slate-200` | `#E2E8F0` | UI | Garis tepi kartu. |
| `--xui-color-slate-300` | `#DBE2EA` | UI | Garis tepi input. |
| `--xui-color-slate-400` | `#94A4B8` | UI |  |
| `--xui-color-slate-450` | `#7E8EA2` | KETETAPAN | Garis tepi kontrol form. Garis input di screenshot (slate-300) hanya 1.3:1, di bawah syarat 3:1 WCAG 1.4.11. |
| `--xui-color-slate-500` | `#64758B` | UI |  |
| `--xui-color-slate-550` | `#5A6B82` | KETETAPAN | Teks keterangan. slate-500 dari screenshot hanya 4.43:1 di atas latar halaman, jadi digelapkan sedikit agar lolos AA. |
| `--xui-color-slate-600` | `#475569` | UI |  |
| `--xui-color-slate-700` | `#334155` | UI |  |
| `--xui-color-slate-900` | `#101827` | UI | Teks utama. |
| `--xui-color-navy-700` | `#13192C` | UI | Panel gelap halaman login. |
| `--xui-color-navy-750` | `#1B2238` | KETETAPAN | Latar lembut mode gelap. Satu tingkat lebih terang dari navy-700. |
| `--xui-color-navy-600` | `#2A3350` | KETETAPAN | Garis tepi mode gelap. Tidak ada screenshot mode gelap penuh. |
| `--xui-color-navy-800` | `#0E1324` | UI |  |
| `--xui-color-navy-900` | `#0B1020` | UI |  |
| `--xui-color-blue-050` | `#EFF6FF` | UI |  |
| `--xui-color-blue-100` | `#E7F0FE` | UI | Latar input terisi otomatis. |
| `--xui-color-blue-200` | `#BFDBFE` | UI |  |
| `--xui-color-blue-300` | `#93B4F5` | KETETAPAN | Teks info di mode gelap. Diturunkan dari blue-600. |
| `--xui-color-blue-600` | `#2463EB` | UI |  |
| `--xui-color-blue-700` | `#1C4ED8` | UI |  |
| `--xui-color-blue-950` | `#14213F` | KETETAPAN | Tint info mode gelap. |
| `--xui-color-red-050` | `#FEF2F2` | UI |  |
| `--xui-color-red-200` | `#FECACA` | UI |  |
| `--xui-color-red-300` | `#F5A3A3` | KETETAPAN | Teks bahaya di mode gelap. |
| `--xui-color-red-600` | `#DC2625` | UI |  |
| `--xui-color-red-700` | `#B91C1B` | UI |  |
| `--xui-color-red-950` | `#3A1618` | KETETAPAN | Tint bahaya mode gelap. |
| `--xui-color-green-050` | `#EFFDF4` | UI |  |
| `--xui-color-green-200` | `#BBF7D0` | UI |  |
| `--xui-color-green-300` | `#86E0A6` | KETETAPAN | Teks sukses di mode gelap. |
| `--xui-color-green-600` | `#16A34A` | UI |  |
| `--xui-color-green-700` | `#15803D` | KETETAPAN | Teks sukses. green-600 di atas tint hijau hanya 3:1, jadi dibuat lebih gelap agar lolos AA. |
| `--xui-color-green-950` | `#11301F` | KETETAPAN | Tint sukses mode gelap. |
| `--xui-color-orange-050` | `#FFF7ED` | UI |  |
| `--xui-color-orange-200` | `#FED7AA` | UI |  |
| `--xui-color-orange-500` | `#F97315` | UI |  |
| `--xui-color-orange-700` | `#C2410B` | UI |  |
| `--xui-color-yellow-950` | `#352B05` | KETETAPAN | Tint kuning mode gelap. |
| `--xui-color-gold-500` | `#EDC75B` | UI | Warna tombol utama di semua screenshot (Sign in, Save, New user, Search). |
| `--xui-color-gold-600` | `#E3B947` | KETETAPAN | Hover tombol utama. Tidak ada screenshot state hover, jadi dibuat sedikit lebih gelap dari gold-500. |
| `--xui-color-gold-700` | `#D4A937` | KETETAPAN | Active tombol utama. Tidak ada screenshot state ditekan. |
| `--xui-color-gold-400` | `#D0AC46` | UI | Garis tepi kartu pilihan yang terpilih. |
| `--xui-color-gold-200` | `#FAEDC0` | UI | Latar pilihan terpilih di daftar Select. |
| `--xui-color-gold-150` | `#F2E6AD` | UI | Latar avatar inisial. |
| `--xui-color-gold-100` | `#FDF6DC` | UI | Latar kartu pilihan terpilih dan tombol bulat muat ulang. |
| `--xui-color-gold-050` | `#FEF9EC` | UI | Latar banner kepala halaman. |
| `--xui-color-amber-750` | `#835C1C` | UI | Teks di atas tint emas: label kecil banner, pilihan terpilih. |
| `--xui-color-indigo-050` | `#EFF2FE` | UI | Latar chip filter yang aktif. |
| `--xui-color-indigo-600` | `#4138C2` | UI | Teks chip filter yang aktif. |
| `--xui-color-slate-250` | `#E8EAF0` | UI | Garis tepi kartu, input, dan baris tabel di GX CS Connect. |
| `--xui-color-rose-800` | `#92243B` | UI | Judul panel tindak lanjut. |
| `--xui-color-gold-250` | `#F5ECD3` | UI | Garis tepi banner kepala halaman. |
| `--xui-color-navy-650` | `#3A3418` | KETETAPAN | Garis tepi banner di mode gelap. Tidak ada screenshot mode gelap. |

### Warna semantic

Warna berdasarkan fungsi. Setiap token punya nilai light dan dark. Inilah yang dipakai komponen.

| Variabel CSS | Nilai light | Nilai dark | Sumber | Catatan |
| --- | --- | --- | --- | --- |
| `--xui-bg-page` | `var(--xui-color-slate-050)` = `#F6F8FC` | `var(--xui-color-navy-900)` = `#0B1020` | UI | Latar halaman. |
| `--xui-bg-surface` | `var(--xui-color-white)` = `#FFFFFF` | `var(--xui-color-navy-700)` = `#13192C` | UI | Latar kartu, dialog, menu. Nilai dark dari panel login. |
| `--xui-bg-subtle` | `var(--xui-color-slate-025)` = `#F8FAFC` | `var(--xui-color-navy-800)` = `#0E1324` | UI | Latar kepala tabel. |
| `--xui-bg-muted` | `var(--xui-color-slate-100)` = `#F1F5F9` | `var(--xui-color-navy-750)` = `#1B2238` | UI | Latar chip netral, input nonaktif, hover baris. Nilai dark ditetapkan DoT UI. |
| `--xui-bg-inverse` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-100)` = `#F1F5F9` | UI | Latar tooltip dan segmen aktif gelap. |
| `--xui-text` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-100)` = `#F1F5F9` | UI | Teks utama. |
| `--xui-text-secondary` | `var(--xui-color-slate-600)` = `#475569` | `var(--xui-color-slate-200)` = `#E2E8F0` | UI | Teks pendukung. |
| `--xui-text-muted` | `var(--xui-color-slate-550)` = `#5A6B82` | `var(--xui-color-slate-400)` = `#94A4B8` | KETETAPAN | Teks keterangan dan placeholder. Lihat catatan slate-550. |
| `--xui-text-inverse` | `var(--xui-color-white)` = `#FFFFFF` | `var(--xui-color-slate-900)` = `#101827` | UI | Teks di atas bg-inverse. |
| `--xui-border` | `var(--xui-color-slate-250)` = `#E8EAF0` | `var(--xui-color-navy-600)` = `#2A3350` | UI | Garis tepi umum. Nilai dark ditetapkan DoT UI. |
| `--xui-border-subtle` | `var(--xui-color-slate-150)` = `#EEF2F6` | `var(--xui-color-navy-750)` = `#1B2238` | UI | Garis pemisah baris. |
| `--xui-border-strong` | `var(--xui-color-slate-300)` = `#DBE2EA` | `var(--xui-color-slate-500)` = `#64758B` | UI | Garis tepi input. |
| `--xui-border-control` | `var(--xui-color-slate-300)` = `#DBE2EA` | `var(--xui-color-navy-600)` = `#2A3350` | UI | Garis tepi kontrol form. Mengikuti screenshot. Kontrasnya di bawah 3:1, lihat Temuan Inkonsistensi. |
| `--xui-primary` | `var(--xui-color-gold-500)` = `#EDC75B` | `var(--xui-color-gold-500)` = `#EDC75B` | UI | Warna tombol utama. Diukur dari screenshot. Kuning brand PPT tetap ada di color.yellow-500. |
| `--xui-primary-hover` | `var(--xui-color-gold-600)` = `#E3B947` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | PPT tidak mendefinisikan state hover. |
| `--xui-primary-active` | `var(--xui-color-gold-700)` = `#D4A937` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | PPT tidak mendefinisikan state active. |
| `--xui-primary-contrast` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-900)` = `#101827` | UI | Teks di atas tombol utama. |
| `--xui-primary-subtle` | `var(--xui-color-gold-100)` = `#FDF6DC` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar banner dan item terpilih. |
| `--xui-primary-muted` | `var(--xui-color-gold-200)` = `#FAEDC0` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar pilihan terpilih di daftar Select dan Combobox. |
| `--xui-primary-soft` | `var(--xui-color-gold-150)` = `#F2E6AD` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar avatar inisial. |
| `--xui-primary-border` | `var(--xui-color-gold-400)` = `#D0AC46` | `var(--xui-color-amber-700)` = `#8A5A00` | UI | Garis tepi di atas primary-subtle. |
| `--xui-primary-border-subtle` | `var(--xui-color-gold-250)` = `#F5ECD3` | `var(--xui-color-navy-650)` = `#3A3418` | UI | Garis tepi banner kepala halaman. |
| `--xui-primary-text` | `var(--xui-color-amber-750)` = `#835C1C` | `var(--xui-color-yellow-300)` = `#FBD94D` | UI | Teks beraksen kuning di atas latar terang. |
| `--xui-success` | `var(--xui-color-green-600)` = `#16A34A` | `var(--xui-color-green-600)` = `#16A34A` | UI |  |
| `--xui-success-subtle` | `var(--xui-color-green-050)` = `#EFFDF4` | `var(--xui-color-green-950)` = `#11301F` | UI |  |
| `--xui-success-border` | `var(--xui-color-green-200)` = `#BBF7D0` | `var(--xui-color-green-700)` = `#15803D` | UI |  |
| `--xui-success-text` | `var(--xui-color-green-700)` = `#15803D` | `var(--xui-color-green-300)` = `#86E0A6` | KETETAPAN | Lihat catatan green-700. |
| `--xui-danger` | `var(--xui-color-red-600)` = `#DC2625` | `var(--xui-color-red-600)` = `#DC2625` | UI |  |
| `--xui-danger-hover` | `var(--xui-color-red-700)` = `#B91C1B` | `var(--xui-color-red-700)` = `#B91C1B` | UI |  |
| `--xui-danger-subtle` | `var(--xui-color-red-050)` = `#FEF2F2` | `var(--xui-color-red-950)` = `#3A1618` | UI |  |
| `--xui-danger-border` | `var(--xui-color-red-200)` = `#FECACA` | `var(--xui-color-red-700)` = `#B91C1B` | UI |  |
| `--xui-danger-text` | `var(--xui-color-red-700)` = `#B91C1B` | `var(--xui-color-red-300)` = `#F5A3A3` | UI |  |
| `--xui-warning` | `var(--xui-color-orange-500)` = `#F97315` | `var(--xui-color-orange-500)` = `#F97315` | UI |  |
| `--xui-warning-subtle` | `var(--xui-color-orange-050)` = `#FFF7ED` | `var(--xui-color-yellow-950)` = `#352B05` | UI |  |
| `--xui-warning-border` | `var(--xui-color-orange-200)` = `#FED7AA` | `var(--xui-color-orange-700)` = `#C2410B` | UI |  |
| `--xui-warning-text` | `var(--xui-color-amber-800)` = `#92400D` | `var(--xui-color-orange-200)` = `#FED7AA` | UI |  |
| `--xui-info` | `var(--xui-color-blue-600)` = `#2463EB` | `var(--xui-color-blue-600)` = `#2463EB` | UI |  |
| `--xui-info-subtle` | `var(--xui-color-blue-050)` = `#EFF6FF` | `var(--xui-color-blue-950)` = `#14213F` | UI |  |
| `--xui-info-border` | `var(--xui-color-blue-200)` = `#BFDBFE` | `var(--xui-color-blue-700)` = `#1C4ED8` | UI |  |
| `--xui-info-text` | `var(--xui-color-blue-700)` = `#1C4ED8` | `var(--xui-color-blue-300)` = `#93B4F5` | UI |  |
| `--xui-accent-subtle` | `var(--xui-color-indigo-050)` = `#EFF2FE` | `var(--xui-color-blue-950)` = `#14213F` | UI | Latar chip filter dan tab pil yang aktif. |
| `--xui-accent-text` | `var(--xui-color-indigo-600)` = `#4138C2` | `var(--xui-color-blue-300)` = `#93B4F5` | UI | Teks chip filter yang aktif. |
| `--xui-focus-ring` | `var(--xui-color-amber-700)` = `#8A5A00` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | Cincin fokus harus kontras 3:1 dengan latar. Kuning brand di atas putih tidak cukup, jadi dipakai amber gelap. |
| `--xui-backdrop` | `var(--xui-color-navy-900)` = `#0B1020` | `var(--xui-color-black)` = `#000000` | UI | Lapisan gelap di belakang dialog. Dipakai dengan opacity. |

### Gradien brand

Tiga gradien resmi dari PPT. Hanya untuk ilustrasi dan banner pemasaran, bukan untuk tombol.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-gradient-brand-1` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-1))` | PPT | Arah 135deg ditetapkan DoT UI. PPT hanya menulis dua warna ujung. |
| `--xui-gradient-brand-2` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-2))` | PPT |  |
| `--xui-gradient-brand-3` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-3))` | PPT |  |
| `--xui-gradient-hero` | `linear-gradient(100deg, var(--xui-bg-surface), var(--xui-primary-subtle))` | UI | Banner judul halaman: putih ke kuning muda. |

### Tipografi: font family

Font PPT ada di urutan pertama. Keduanya berlisensi komersial, jadi browser memakai fallback bila font belum dipasang.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-display` | `'Neue Haas Grotesk Display', 'Manrope', 'Helvetica Neue', Arial, sans-serif` | PPT | Fallback Manrope ditetapkan DoT UI: tampak dipakai di screenshot Project Connect. |
| `--xui-font-body` | `'Nimbus Sans', 'Manrope', 'Inter', 'Helvetica Neue', Arial, sans-serif` | PPT | Fallback Manrope dan Inter ditetapkan dari screenshot. |
| `--xui-font-mono` | `ui-monospace, 'SF Mono', Menlo, Consolas, monospace` | KETETAPAN | Kode tiket di screenshot memakai font monospace. Namanya tidak terbaca. |

### Tipografi: skala ukuran

Ukuran huruf. 1rem = 16px. Diperkirakan dari tinggi huruf di screenshot (skala layar 2x).

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-size-2xs` | `0.6875rem` | UI | 11px. Label kecil huruf besar. |
| `--xui-font-size-xs` | `0.75rem` | UI | 12px. Badge dan keterangan. |
| `--xui-font-size-sm` | `0.8125rem` | UI | 13px. Sel tabel. |
| `--xui-font-size-md` | `0.875rem` | UI | 14px. Teks isi dan kontrol form. |
| `--xui-font-size-lg` | `1rem` | UI | 16px. Judul kartu. |
| `--xui-font-size-xl` | `1.25rem` | UI | 20px. Judul dialog. |
| `--xui-font-size-2xl` | `1.5rem` | UI | 24px. Judul halaman login. |
| `--xui-font-size-3xl` | `1.875rem` | UI | 30px. Judul banner. |

### Tipografi: weight

Ketebalan huruf.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-weight-regular` | `400` | UI |  |
| `--xui-font-weight-medium` | `500` | UI |  |
| `--xui-font-weight-semibold` | `600` | UI |  |
| `--xui-font-weight-bold` | `700` | UI |  |
| `--xui-font-weight-extrabold` | `800` | UI | Judul banner dan angka statistik. |

### Tipografi: line-height

Jarak antar baris teks.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-line-height-tight` | `1.2` | KETETAPAN | Untuk judul. Tidak bisa diukur pasti dari screenshot. |
| `--xui-line-height-snug` | `1.4` | KETETAPAN | Untuk teks kecil. |
| `--xui-line-height-normal` | `1.5` | KETETAPAN | Untuk teks isi. Sama dengan bawaan Bootstrap 6. |

### Tipografi: letter-spacing

Jarak antar huruf.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-letter-spacing-normal` | `0` | UI |  |
| `--xui-letter-spacing-wide` | `0.08em` | KETETAPAN | Label kecil huruf besar di screenshot tampak renggang. Nilai persisnya tidak terukur. |

### Spacing

Jarak antar elemen. Kelipatan 4px.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-space-0` | `0` | UI |  |
| `--xui-space-1` | `0.125rem` | UI | 2px |
| `--xui-space-2` | `0.25rem` | UI | 4px |
| `--xui-space-3` | `0.5rem` | UI | 8px. Jarak antar tombol di login. |
| `--xui-space-4` | `0.75rem` | UI | 12px |
| `--xui-space-5` | `1rem` | UI | 16px |
| `--xui-space-6` | `1.25rem` | UI | 20px |
| `--xui-space-7` | `1.5rem` | UI | 24px. Padding halaman dan kartu. |
| `--xui-space-8` | `2rem` | UI | 32px |
| `--xui-space-9` | `2.5rem` | KETETAPAN | 40px. Melengkapi skala. |
| `--xui-space-10` | `3rem` | KETETAPAN | 48px. Melengkapi skala. |
| `--xui-space-11` | `4rem` | KETETAPAN | 64px. Melengkapi skala. |

### Ukuran kontrol dan layout

Tinggi kontrol dan ukuran kerangka aplikasi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-size-control-xs` | `1.75rem` | UI | 28px. Tombol nomor halaman di Pagination. |
| `--xui-size-control-sm` | `2rem` | UI | 32px. Tombol toolbar. |
| `--xui-size-control-md` | `2.375rem` | UI | 38px. Tinggi input cari dan Select di halaman Users. |
| `--xui-size-control-lg` | `2.75rem` | UI | 44px. Terukur 43px di form login. |
| `--xui-size-topbar` | `3.5rem` | UI | 56px. Terukur 55px. |
| `--xui-size-sidebar` | `20rem` | UI | 320px. Terukur sekitar 325px. |
| `--xui-size-sidebar-rail` | `3.5rem` | UI | 56px. Sidebar yang diciutkan. |
| `--xui-size-icon-sm` | `1rem` | UI | 16px |
| `--xui-size-icon-md` | `1.25rem` | UI | 20px |
| `--xui-size-icon-lg` | `1.5rem` | UI | 24px |
| `--xui-size-avatar-sm` | `1.75rem` | UI | 28px |
| `--xui-size-avatar-md` | `2.25rem` | UI | 36px |
| `--xui-size-avatar-lg` | `3.5rem` | UI | 56px |
| `--xui-size-form` | `26rem` | UI | 416px. Lebar form login terukur 410px. |
| `--xui-size-dialog` | `32rem` | UI | 512px. Lebar dialog Board settings sekitar 500px. |
| `--xui-size-drawer` | `36rem` | UI | 576px. Panel samping Edit employee. Perkiraan visual. |
| `--xui-size-hero` | `11.25rem` | UI | 180px. Tinggi banner kepala halaman di halaman Users. |
| `--xui-size-row` | `3.5625rem` | UI | 57px. Tinggi baris tabel yang berisi avatar. |
| `--xui-size-menu` | `18rem` | UI | 288px. Lebar menu profil. |

### Radius

Kelengkungan sudut.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-radius-none` | `0` | UI |  |
| `--xui-radius-xs` | `0.25rem` | UI | 4px. Checkbox. |
| `--xui-radius-sm` | `0.375rem` | UI | 6px. Badge persegi. |
| `--xui-radius-md` | `0.5rem` | UI | 10px. Input dan tombol. Terukur 8 sampai 10px. |
| `--xui-radius-lg` | `0.75rem` | UI | 12px. Menu dan kartu kecil. |
| `--xui-radius-xl` | `1rem` | UI | 16px. Kartu, dialog, banner. Perkiraan visual. |
| `--xui-radius-pill` | `999px` | UI | Chip, segmented control, tombol pil. |

### Shadow

Bayangan. Di screenshot bayangan sangat tipis.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-shadow-none` | `none` | UI |  |
| `--xui-shadow-xs` | `0 1px 2px color-mix(in srgb, var(--xui-color-slate-900) 5%, transparent)` | UI | Kartu. |
| `--xui-shadow-sm` | `0 2px 6px color-mix(in srgb, var(--xui-color-slate-900) 6%, transparent)` | UI | Kartu yang terangkat. |
| `--xui-shadow-md` | `0 8px 24px color-mix(in srgb, var(--xui-color-slate-900) 12%, transparent)` | UI | Menu dan popover. |
| `--xui-shadow-lg` | `0 24px 48px color-mix(in srgb, var(--xui-color-slate-900) 18%, transparent)` | UI | Dialog dan drawer. |

### Border

Tebal garis tepi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-border-width-none` | `0` | UI |  |
| `--xui-border-width-thin` | `1px` | UI | Semua garis tepi di screenshot 1px. |
| `--xui-border-width-thick` | `2px` | UI | Garis aksen kiri grup dan kartu kanban. |
| `--xui-border-width-focus` | `3px` | KETETAPAN | Tebal cincin fokus. Sama dengan bawaan Bootstrap 6. |

### Z-index

Urutan tumpukan. Nilainya sama dengan Bootstrap 6 supaya tidak bentrok.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-z-base` | `0` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-menu` | `1000` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-sticky` | `1010` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-fixed` | `1020` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-drawer` | `1030` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-dialog` | `1040` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-popover` | `1050` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-tooltip` | `1060` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-toast` | `1070` | KETETAPAN | Mengikuti Bootstrap 6. |

### Breakpoint dan grid

Lebar layar tempat layout berubah. Sama dengan Bootstrap 6. Variabel CSS tidak bisa dipakai di dalam media query, jadi token ini untuk dokumentasi dan JavaScript.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-breakpoint-sm` | `576px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-md` | `768px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-lg` | `1024px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-xl` | `1280px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-2xl` | `1536px` | KETETAPAN | Mengikuti Bootstrap 6. |

### Grid

Grid 12 kolom milik Bootstrap 6.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-grid-columns` | `12` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-grid-gutter` | `1.5rem` | UI | 24px. Jarak antar kartu di dashboard sekitar 16 sampai 24px. |
| `--xui-grid-page-padding` | `1.5rem` | UI | 24px. Terukur sekitar 22px. |

### Motion

Durasi dan easing animasi. Screenshot tidak menunjukkan gerak, jadi semuanya ditetapkan sebagai standar DoT UI.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-motion-duration-none` | `1ms` | KETETAPAN | Dipakai saat pengguna meminta gerak dikurangi (prefers-reduced-motion). |
| `--xui-motion-duration-fast` | `100ms` | KETETAPAN | Hover dan focus. |
| `--xui-motion-duration-base` | `150ms` | KETETAPAN | Sama dengan transisi kontrol Bootstrap 6. |
| `--xui-motion-duration-slow` | `250ms` | KETETAPAN | Dialog, drawer, toast. |
| `--xui-motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | KETETAPAN | Gerak umum. |
| `--xui-motion-ease-overlay` | `cubic-bezier(0.22, 1, 0.36, 1)` | KETETAPAN | Sama dengan overlay Bootstrap 6. |

### Opacity

Tingkat transparansi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-opacity-disabled` | `0.55` | UI | Tombol nonaktif di halaman lupa password. |
| `--xui-opacity-backdrop` | `0.45` | UI | Lapisan di belakang dialog. |

### Rasio kontras

Dihitung otomatis dari nilai token dengan rumus WCAG 2. Teks biasa minimal 4.5:1. Elemen grafis seperti cincin fokus minimal 3:1.

| Teks | Latar | Light | Dark | Minimal | Hasil |
| --- | --- | --- | --- | --- | --- |
| `--xui-text` | `--xui-bg-surface` | 17.77:1 | 15.93:1 | 4.5:1 | Lolos |
| `--xui-text` | `--xui-bg-page` | 16.71:1 | 17.28:1 | 4.5:1 | Lolos |
| `--xui-text-secondary` | `--xui-bg-surface` | 7.58:1 | 14.16:1 | 4.5:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-surface` | 5.44:1 | 6.87:1 | 4.5:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-page` | 5.12:1 | 7.45:1 | 4.5:1 | Lolos |
| `--xui-text-inverse` | `--xui-bg-inverse` | 17.77:1 | 16.22:1 | 4.5:1 | Lolos |
| `--xui-primary-contrast` | `--xui-primary` | 10.93:1 | 10.93:1 | 4.5:1 | Lolos |
| `--xui-primary-contrast` | `--xui-primary-hover` | 9.56:1 | 12.80:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-primary-subtle` | 5.52:1 | 10.10:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-bg-surface` | 5.98:1 | 12.58:1 | 4.5:1 | Lolos |
| `--xui-success-text` | `--xui-success-subtle` | 4.78:1 | 9.02:1 | 4.5:1 | Lolos |
| `--xui-danger-text` | `--xui-danger-subtle` | 5.92:1 | 8.14:1 | 4.5:1 | Lolos |
| `--xui-warning-text` | `--xui-warning-subtle` | 6.68:1 | 10.35:1 | 4.5:1 | Lolos |
| `--xui-info-text` | `--xui-info-subtle` | 6.16:1 | 7.65:1 | 4.5:1 | Lolos |
| `--xui-color-white` | `--xui-danger` | 4.83:1 | 4.83:1 | 4.5:1 | Lolos |
| `--xui-focus-ring` | `--xui-bg-surface` | 5.93:1 | 12.58:1 | 3:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-muted` | 4.97:1 | 6.20:1 | 4.5:1 | Lolos |
| `--xui-accent-text` | `--xui-accent-subtle` | 7.32:1 | 7.65:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-primary-muted` | 5.11:1 | 10.10:1 | 4.5:1 | Lolos |

### Pemetaan token DoT UI ke variabel Bootstrap 6

Bootstrap 6 membaca warnanya dari variabel CSS berawalan `--bs-`. DoT UI mengisi variabel itu dengan token `--xui-`. Hasilnya, semua class Bootstrap otomatis memakai warna dan ukuran GlobalXtreme tanpa menimpa class satu per satu.

| Variabel Bootstrap 6 | Token DoT UI | Catatan |
| --- | --- | --- |
| `--bs-body-font-family` | `--xui-font-body` | Font seluruh halaman. |
| `--bs-body-font-size` | `--xui-font-size-md` | Ukuran teks isi. |
| `--bs-body-line-height` | `--xui-line-height-normal` |  |
| `--bs-font-mono` | `--xui-font-mono` |  |
| `--bs-bg-body` | `--xui-bg-page` | Latar halaman. |
| `--bs-bg-1` | `--xui-bg-subtle` |  |
| `--bs-bg-2` | `--xui-bg-muted` |  |
| `--bs-bg-3` | `--xui-bg-muted` |  |
| `--bs-fg-body` | `--xui-text` | Teks utama. |
| `--bs-fg-1` | `--xui-text` |  |
| `--bs-fg-2` | `--xui-text-secondary` |  |
| `--bs-fg-3` | `--xui-text-muted` |  |
| `--bs-fg-4` | `--xui-text-muted` |  |
| `--bs-border-color` | `--xui-border` |  |
| `--bs-border-body` | `--xui-border-strong` |  |
| `--bs-border-muted` | `--xui-border` |  |
| `--bs-border-subtle` | `--xui-border-subtle` |  |
| `--bs-border-width` | `--xui-border-width-thin` |  |
| `--bs-primary-base` | `--xui-primary` | Dipakai .theme-primary. |
| `--bs-primary-bg` | `--xui-primary` |  |
| `--bs-primary-contrast` | `--xui-primary-contrast` | Teks di atas tombol utama. |
| `--bs-primary-fg` | `--xui-primary-text` |  |
| `--bs-primary-fg-emphasis` | `--xui-primary-text` |  |
| `--bs-primary-bg-subtle` | `--xui-primary-subtle` |  |
| `--bs-primary-bg-muted` | `--xui-primary-border` |  |
| `--bs-primary-border` | `--xui-primary-border` |  |
| `--bs-primary-focus-ring` | `--xui-focus-ring` |  |
| `--bs-success-base` | `--xui-success` |  |
| `--bs-success-bg` | `--xui-success` |  |
| `--bs-success-fg` | `--xui-success-text` |  |
| `--bs-success-fg-emphasis` | `--xui-success-text` |  |
| `--bs-success-bg-subtle` | `--xui-success-subtle` |  |
| `--bs-success-border` | `--xui-success-border` |  |
| `--bs-danger-base` | `--xui-danger` |  |
| `--bs-danger-bg` | `--xui-danger` |  |
| `--bs-danger-fg` | `--xui-danger-text` |  |
| `--bs-danger-fg-emphasis` | `--xui-danger-text` |  |
| `--bs-danger-bg-subtle` | `--xui-danger-subtle` |  |
| `--bs-danger-border` | `--xui-danger-border` |  |
| `--bs-warning-base` | `--xui-warning` |  |
| `--bs-warning-bg` | `--xui-warning` |  |
| `--bs-warning-fg` | `--xui-warning-text` |  |
| `--bs-warning-fg-emphasis` | `--xui-warning-text` |  |
| `--bs-warning-bg-subtle` | `--xui-warning-subtle` |  |
| `--bs-warning-border` | `--xui-warning-border` |  |
| `--bs-info-base` | `--xui-info` |  |
| `--bs-info-bg` | `--xui-info` |  |
| `--bs-info-contrast` | `--xui-color-white` | Biru UI cukup gelap untuk teks putih. |
| `--bs-info-fg` | `--xui-info-text` |  |
| `--bs-info-fg-emphasis` | `--xui-info-text` |  |
| `--bs-info-bg-subtle` | `--xui-info-subtle` |  |
| `--bs-info-border` | `--xui-info-border` |  |
| `--bs-link-color` | `--xui-info-text` | Tautan. |
| `--bs-focus-ring-color` | `--xui-focus-ring` |  |
| `--bs-focus-ring-width` | `--xui-border-width-focus` |  |
| `--bs-control-checked-bg` | `--xui-primary` | Checkbox, radio, switch aktif. |
| `--bs-control-active-bg` | `--xui-primary` |  |
| `--bs-control-disabled-bg` | `--xui-bg-muted` |  |
| `--bs-control-disabled-opacity` | `--xui-opacity-disabled` |  |
| `--bs-btn-input-min-height` | `--xui-size-control-md` | Tinggi tombol dan input ukuran sedang. |
| `--bs-btn-input-font-size` | `--xui-font-size-md` |  |
| `--bs-btn-input-border-radius` | `--xui-radius-md` |  |
| `--bs-btn-input-sm-min-height` | `--xui-size-control-sm` |  |
| `--bs-btn-input-sm-font-size` | `--xui-font-size-sm` |  |
| `--bs-btn-input-sm-border-radius` | `--xui-radius-md` |  |
| `--bs-btn-input-lg-min-height` | `--xui-size-control-lg` |  |
| `--bs-btn-input-lg-font-size` | `--xui-font-size-md` |  |
| `--bs-btn-input-lg-border-radius` | `--xui-radius-md` |  |
| `--bs-transition-timing-overlay` | `--xui-motion-ease-overlay` |  |

### Token dalam bentuk JSON

File `tokens/tokens.json` adalah sumbernya. Potongan di bawah menunjukkan bentuk satu token.

```json
{
  "yellow-500": {
    "value": "#F9C900",
    "source": "PPT",
    "note": "Kuning brand utama."
  }
}
```

## 4. Aturan Penamaan

### Token

Pola: `--xui-<kelompok>-<nama>`.

| Aturan | Contoh benar | Contoh salah |
| --- | --- | --- |
| Selalu berawalan `--xui-`. | `--xui-space-5` | `--space-5` |
| Huruf kecil, kata dipisah tanda hubung. | `--xui-font-size-lg` | `--xui-fontSizeLg` |
| Warna primitif: `--xui-color-<warna>-<tingkat>`. Tingkat 050 paling terang, 950 paling gelap. | `--xui-color-yellow-500` | `--xui-kuning` |
| Warna semantik menyebut peran, bukan warna. | `--xui-danger-text` | `--xui-red-text` |
| Skala memakai angka berurutan atau ukuran baju. | `--xui-space-3`, `--xui-radius-lg` | `--xui-space-kecil` |

Variabel CSS yang hanya dipakai di dalam satu komponen berawalan `--_`, misalnya `--_toast-accent`. Variabel itu bukan token dan tidak boleh dipakai di luar komponennya.

### Class CSS

Pola: `xui-<komponen>` untuk akar, `xui-<komponen>-<bagian>` untuk bagian, `xui-<komponen>-<varian>` untuk varian.

| Jenis | Contoh |
| --- | --- |
| Akar komponen | `xui-card` |
| Bagian | `xui-card-title` |
| Varian atau ukuran | `xui-card-sm`, `xui-card-interactive` |
| Keadaan | Class Bootstrap (`active`, `disabled`, `show`, `is-invalid`) atau atribut ARIA (`aria-selected="true"`). |

Aturan:

1. Class DoT UI selalu berawalan `xui-`. Class tanpa awalan itu milik Bootstrap 6.
2. Akar komponen memakai class Bootstrap 6 dan class `xui-` bersama-sama. Contoh: `class="card xui-card"`.
3. Warna diatur dengan class `theme-*` Bootstrap 6. Contoh: `btn-solid theme-primary`.
4. Jarak dan tata letak di halaman memakai utilitas Bootstrap 6, misalnya `vstack gap-4` dan `md:d-none`.
5. Jangan menulis atribut `style` untuk warna atau ukuran.

### Komponen React

| Hal | Aturan | Contoh |
| --- | --- | --- |
| Nama komponen | PascalCase, yaitu setiap kata diawali huruf besar. Sama dengan judul komponen. | `EmptyState` |
| Nama file | Sama dengan nama komponen. | `EmptyState.tsx` |
| Nama folder | kebab-case, yaitu huruf kecil dengan tanda hubung. | `components/empty-state/` |
| Tipe props | `<Nama>Props`, diekspor. | `EmptyStateProps` |
| Prop pilihan gaya | `variant`, `tone`, `size`. Nilainya string. | `size="sm"` |
| Prop ya atau tidak | Kata sifat tanpa "is". | `loading`, `disabled`, `pill` |
| Prop peristiwa | Diawali `on`. | `onClose`, `onChange` |
| Prop isi | `children` untuk isi utama. Isi lain diberi nama bagiannya. | `title`, `footer`, `actions` |
| Ekspor | Named export. Tidak ada default export. | `export function Button` |

Semua komponen adalah function component dan memakai hooks. Hooks adalah fungsi React yang namanya diawali `use`, misalnya `useState`.

### File dan folder

| Jenis | Aturan | Contoh |
| --- | --- | --- |
| Spesifikasi | Selalu `spec.md`. | `components/button/spec.md` |
| CSS komponen | `<nama>.css`. | `components/button/button.css` |
| Contoh HTML | `<nama>.example.html`. | `components/button/button.example.html` |
| Atribut `id` di contoh | Diawali nama komponen supaya tidak bentrok. | `id="modalContohForm"` |

## 5. Komponen

Setiap komponen tersedia dalam dua bentuk: HTML dengan class, dan komponen React. Keduanya menghasilkan tampilan yang sama.

Setiap komponen punya status:

| Status | Arti |
| --- | --- |
| `stable` | Siap dipakai. Perubahan mengikuti aturan versi. |
| `draft` | Masih dikerjakan. Boleh dicoba, belum boleh dipakai di produksi. |
| `deprecated` | Akan dihapus. Jangan dipakai di kode baru. Pakai penggantinya. |

Setiap spesifikasi komponen punya urutan yang sama: kegunaan, kapan dipakai, kapan tidak dipakai, anatomi, varian, ukuran, state, kode HTML, kode React, props, aksesibilitas, lalu contoh benar dan salah.

Beberapa istilah yang sering muncul:

- **Varian**: pilihan gaya dari komponen yang sama, misalnya tombol utama dan tombol sekunder.
- **State**: keadaan komponen pada satu waktu, misalnya hover (kursor di atasnya), focus (dipilih dengan keyboard), dan disabled (tidak bisa dipakai).
- **Props**: pengaturan yang dikirim ke komponen React, misalnya `size="sm"`.
- **ARIA**: atribut HTML yang memberi keterangan tambahan kepada pembaca layar, misalnya `aria-label`.

Daftar komponen:

| Komponen | React | Status | Versi | Kategori | Kegunaan | Path |
| --- | --- | --- | --- | --- | --- | --- |
| Button | `<Button>` | stable | 1.1.1 | Aksi | Button memicu satu aksi, misalnya menyimpan form atau membuka dialog. Satu layar sebaiknya hanya punya satu tombol primary. | `components/button` |
| Input | `<Input>` | stable | 1.1.0 | Form | Input menerima satu baris teks dari pengguna, misalnya nama, email, atau password. Label, teks bantuan, dan pesan error sudah menjadi satu paket. | `components/input` |
| Select | `<Select>` | stable | 2.0.0 | Form | Select membiarkan pengguna memilih satu nilai dari daftar. Tampilannya mengikuti screenshot "50 rows": tombol pemicu dengan panah, lalu daftar pilihan dengan centang pada pilihan aktif. Daftarnya dibuka oleh Menu Bootstrap 6. | `components/select` |
| Checkbox | `<Checkbox>` | stable | 1.1.0 | Form | Checkbox dipakai untuk memilih nol, satu, atau beberapa pilihan sekaligus. Ia juga dipakai untuk satu persetujuan, misalnya "Saya setuju". | `components/checkbox` |
| Radio | `<Radio>` | stable | 1.0.1 | Form | Radio dipakai untuk memilih tepat satu dari beberapa pilihan. Semua pilihan terlihat sekaligus, jadi pengguna mudah membandingkan. | `components/radio` |
| Switch | `<Switch>` | stable | 1.1.1 | Form | Switch menyalakan atau mematikan satu pengaturan. Perubahannya langsung berlaku, tanpa tombol simpan. | `components/switch` |
| Card | `<Card>` | stable | 1.1.0 | Tampilan data | Card adalah wadah putih bergaris tepi. Card mengelompokkan isi yang saling berhubungan, misalnya satu bagian form atau satu ringkasan data. | `components/card` |
| Modal | `<Modal>` | stable | 1.0.0 | Overlay | Modal adalah jendela kecil yang muncul di atas halaman. Halaman di belakangnya digelapkan dan tidak bisa diklik sampai Modal ditutup. Di Bootstrap 6 komponen ini bernama Dialog dan memakai elemen HTML `<dialog>`. | `components/modal` |
| Table | `<Table>` | stable | 1.1.0 | Tampilan data | Table menampilkan banyak data dalam baris dan kolom supaya mudah dibandingkan. Contohnya daftar pengguna, daftar tiket, dan daftar tugas. | `components/table` |
| Badge | `<Badge>` | stable | 1.1.0 | Tampilan data | Badge adalah label kecil. Badge memberi tahu status sebuah data, misalnya "Selesai" atau "Terlambat", atau menampilkan jumlah, misalnya jumlah notifikasi. | `components/badge` |
| Alert | `<Alert>` | stable | 1.1.0 | Umpan balik | Alert adalah kotak pesan berwarna di dalam halaman. Alert memberi tahu hal penting yang berhubungan dengan isi di dekatnya, misalnya form gagal disimpan. | `components/alert` |
| Toast | `<Toast>` | stable | 1.0.0 | Umpan balik | Toast adalah pemberitahuan kecil yang muncul di sudut kanan bawah layar lalu hilang sendiri. Toast memberi tahu hasil sebuah aksi tanpa mengganggu pekerjaan pengguna. | `components/toast` |
| Tabs | `<Tabs>` | stable | 1.1.0 | Navigasi | Tabs membagi isi satu halaman menjadi beberapa panel. Hanya satu panel yang terlihat. Pengguna berpindah panel dengan mengklik nama tab. | `components/tabs` |
| Navbar | `<Navbar>` | stable | 1.1.0 | Navigasi | Navbar adalah bilah di bagian paling atas halaman. Navbar menampilkan nama aplikasi, tautan ke bagian utama, dan aksi umum seperti notifikasi dan profil. | `components/navbar` |
| Sidebar | `<Sidebar>` | stable | 1.1.1 | Navigasi | Sidebar adalah daftar menu tegak di sisi kiri halaman. Sidebar dipakai saat menu terlalu banyak untuk Navbar, atau saat menu dikelompokkan. | `components/sidebar` |
| Pagination | `<Pagination>` | stable | 2.0.0 | Navigasi | Pagination membagi daftar panjang menjadi beberapa halaman. Pengguna berpindah halaman dengan tombol nomor atau tombol panah. | `components/pagination` |
| Tooltip | `<Tooltip>` | stable | 1.0.0 | Overlay | Tooltip adalah keterangan kecil berlatar gelap. Tooltip muncul saat kursor diam di atas sebuah elemen atau saat elemen itu mendapat fokus keyboard. | `components/tooltip` |
| Empty State | `<EmptyState>` | stable | 1.0.0 | Umpan balik | Empty State mengisi ruang yang seharusnya berisi data, saat datanya belum ada. Empty State menjelaskan mengapa kosong dan apa yang bisa dilakukan berikutnya. | `components/empty-state` |
| Skeleton | `<Skeleton>` | stable | 1.0.0 | Umpan balik | Skeleton adalah kerangka abu-abu yang berdenyut. Skeleton menempati ruang isi yang sedang dimuat, supaya tata letak tidak melompat saat data datang. Komponen ini juga disebut Loading. | `components/skeleton` |
| Avatar | `<Avatar>` | stable | 1.1.0 | Tampilan data | Avatar menampilkan foto pengguna di dalam lingkaran. Jika foto tidak ada, Avatar menampilkan inisial nama. | `components/avatar` |
| Menu | `<Menu>` | stable | 1.0.0 | Overlay | Menu adalah daftar aksi yang muncul saat sebuah tombol diklik. Di Bootstrap 5 komponen ini bernama Dropdown. Di Bootstrap 6 namanya Menu. | `components/menu` |
| Drawer | `<Drawer>` | stable | 1.0.0 | Overlay | Drawer adalah panel yang masuk dari sisi layar dan menutupi sebagian halaman. Di Bootstrap 5 komponen ini bernama Offcanvas. Di Bootstrap 6 namanya Drawer dan memakai elemen HTML `<dialog>`. | `components/drawer` |
| Search Input | `<SearchInput>` | stable | 1.0.0 | Form | Search Input adalah kotak cari. Ada ikon kaca pembesar di kiri dan tombol hapus di kanan yang muncul setelah pengguna mengetik. | `components/search-input` |
| Password Input | `<PasswordInput>` | stable | 1.1.0 | Form | Password Input menerima password. Isinya tersembunyi, dan ada tombol bergambar mata untuk menampilkannya sebentar. | `components/password-input` |
| Chip Filter | `<ChipFilter>` | stable | 1.1.0 | Form | Chip Filter adalah deretan pil kecil yang bisa ditekan. Setiap pil menyalakan atau mematikan satu saringan data, misalnya status tiket. | `components/chip-filter` |
| Segmented Control | `<SegmentedControl>` | stable | 1.1.0 | Form | Segmented Control adalah bilah berisi dua sampai lima pilihan. Hanya satu pilihan yang aktif. Contohnya pengganti bahasa ID dan EN, atau rentang waktu 7 hari, 30 hari, dan 90 hari. | `components/segmented-control` |
| Stat Card | `<StatCard>` | stable | 2.0.0 | Tampilan data | Stat Card menampilkan satu angka penting dengan labelnya, misalnya "Tiket terbuka: 128". Stat Card juga bisa menunjukkan apakah angka itu naik atau turun. | `components/stat-card` |
| Page Hero | `<PageHero>` | stable | 2.0.0 | Navigasi | Page Hero adalah banner kepala halaman. Isinya label kecil, judul halaman, keterangan singkat, lalu tombol aksi di bawahnya. Bentuknya sama di setiap halaman pada screenshot: latar krem bergradasi, garis tepi tipis, dan ikon samar di pojok kanan bawah. | `components/page-hero` |
| Choice Card | `<ChoiceCard>` | stable | 1.1.0 | Form | Choice Card adalah pilihan tunggal berbentuk kartu. Setiap kartu punya ikon, judul, dan penjelasan. Contohnya memilih jenis board di dialog "Board baru". | `components/choice-card` |
| Accordion | `<Accordion>` | stable | 1.1.0 | Tampilan data | Accordion adalah daftar bagian yang bisa dibuka dan ditutup. Setiap bagian punya judul. Isi baru terlihat setelah judulnya diklik. Contohnya daftar pengaturan di System Settings. | `components/accordion` |
| Activity Feed | `<ActivityFeed>` | stable | 1.1.0 | Tampilan data | Activity Feed adalah daftar kejadian yang diurutkan menurut waktu, dari yang terbaru. Dipakai untuk log aktivitas dan daftar notifikasi. | `components/activity-feed` |
| Combobox | `<Combobox>` | stable | 2.0.0 | Form | Combobox adalah kotak pilih yang bisa diketik. Pengguna mengetik beberapa huruf, lalu daftar pilihan menyempit. Combobox memudahkan memilih satu dari banyak pilihan. | `components/combobox` |
| Date Range | `<DateRange>` | stable | 2.0.0 | Form | Date Range dipakai untuk memilih rentang tanggal: tanggal awal dan tanggal akhir. Contoh: periode laporan atau filter tanggal tiket. Kalendernya dibuat sendiri, bukan kalender bawaan browser, supaya tampilannya sama di semua browser dan sama dengan screenshot referensi. | `components/date-range` |
| Chart Card | `<ChartCard>` | stable | 1.0.0 | Tampilan data | Chart Card menampilkan grafik batang sederhana di dalam Card. Grafik dibuat dengan CSS, tanpa pustaka grafik. Setiap batang punya label dan angka yang bisa dibaca. | `components/chart-card` |
| Kanban | `<Kanban>` | stable | 1.0.0 | Tampilan data | Kanban adalah papan berisi beberapa kolom status, misalnya "Belum mulai", "Dikerjakan", dan "Selesai". Setiap tugas tampil sebagai kartu. Kartu dipindah ke kolom lain saat statusnya berubah. | `components/kanban` |
| Calendar | `<Calendar>` | stable | 1.0.0 | Tampilan data | Calendar menampilkan satu bulan dalam bentuk kotak-kotak tanggal. Acara atau tugas ditaruh di tanggalnya. Pengguna bisa pindah bulan, memilih tanggal, dan membuka acara. | `components/calendar` |
| Timeline | `<Timeline>` | stable | 1.0.0 | Tampilan data | Timeline menampilkan setiap tugas sebagai batang mendatar di atas garis waktu. Ujung kiri batang adalah tanggal mulai. Ujung kanan adalah tanggal selesai. Tampilan ini juga dikenal sebagai diagram Gantt. | `components/timeline` |
| Logo | `<Logo>` | stable | 1.0.0 | Brand | Logo menampilkan logo resmi GlobalXtreme. Ada dua bentuk: wordmark (tulisan "globalxtreme" lengkap dengan slogan) dan ikon (bulatan saja). Logo otomatis memakai versi gelap di mode terang dan versi terang di mode gelap. | `components/logo` |
| Profile Menu | `<ProfileMenu>` | stable | 1.0.0 | Navigasi | Profile Menu adalah tombol profil di ujung kanan Navbar beserta panel akun yang muncul saat tombol itu ditekan. Panelnya berisi identitas pengguna, dua ubin pintasan, daftar aksi akun, dan tombol keluar. Susunannya mengikuti screenshot menu profil. | `components/profile-menu` |
| Board Table | `<BoardTable>` | stable | 1.0.0 | Tampilan data | Board Table adalah tabel tugas yang dibagi per grup, misalnya "Hari ini" dan "Minggu ini". Setiap baris bisa digeser (drag and drop, artinya tekan, tahan, lalu pindahkan) ke urutan lain atau ke grup lain. Susunannya mengikuti screenshot board "Daily Task". | `components/board-table` |
| Breadcrumb | `<Breadcrumb>` | stable | 1.0.0 | Navigasi | Breadcrumb adalah jejak lokasi halaman. Isinya urutan halaman dari yang paling atas sampai halaman yang sedang dibuka, misalnya "Beranda > Manajemen > Pengguna". Pengguna bisa kembali ke halaman di atasnya dengan satu klik. | `components/breadcrumb` |
| Admin Layout | `<AdminLayout>` | stable | 1.0.1 | Navigasi | Admin Layout adalah kerangka siap pakai untuk aplikasi admin. Isinya menu samping setinggi layar dengan nama aplikasi di atasnya, bilah atas berisi judul halaman, jejak lokasi (Breadcrumb), isi halaman, dan kaki halaman. Pola ini mirip template admin populer seperti AdminLTE, tetapi seluruh tampilannya memakai komponen dan token DoT UI. | `components/admin-layout` |


### Button

Status: stable. Versi: 1.1.1. React: `<Button>`. Sumber: `components/button`.

#### Kegunaan

Button memicu satu aksi, misalnya menyimpan form atau membuka dialog. Satu layar sebaiknya hanya punya satu tombol primary.

#### Kapan dipakai

- Menjalankan aksi: simpan, kirim, hapus, tambah data.
- Membuka dialog, drawer, atau menu.

#### Kapan tidak dipakai

- Pindah halaman. Pakai tautan `<a>`.
- Tombol yang hanya berisi ikon. Pakai Icon Button.
- Memilih satu dari beberapa tampilan. Pakai Tabs atau Segmented Control.

#### Anatomi

1. Wadah: elemen `<button>` dengan class `xui-button`.
2. Ikon awal (opsional): ikon di kiri teks.
3. Label: teks aksi. Pakai kata kerja, misalnya "Simpan".
4. Ikon akhir (opsional): ikon di kanan teks.
5. Spinner: menggantikan ikon awal saat loading.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| primary | `btn-solid theme-primary` | Aksi utama di layar. Emas `--xui-primary` dengan teks gelap, seperti tombol "Sign in" dan "Save" di screenshot. |
| secondary | `btn-outline theme-secondary` | Aksi pendamping, misalnya "Batal". Latar putih, garis tepi tipis, teks gelap. |
| subtle | `btn-subtle theme-secondary` | Aksi di toolbar, misalnya "Filter". |
| ghost | `btn-text theme-secondary` | Aksi paling ringan, misalnya "Lewati". |
| danger | `btn-solid theme-danger` | Aksi yang merusak dan sudah dikonfirmasi. |
| danger-outline | `btn-outline theme-danger` | Aksi merusak yang belum dikonfirmasi. |
| danger-ghost | `btn-text theme-danger` | Aksi merusak berbentuk teks di dalam daftar, misalnya "Cabut". |

Tambahkan `xui-button-pill` untuk sudut membulat penuh. Tombol di dalam banner Page Hero selalu pil dan berukuran sm, seperti "Trash" dan "New user" di screenshot.

##### Tombol ikon

Tombol ikon hanya berisi ikon. Pakai class `xui-icon-button`, bukan `xui-button`.

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| lingkaran netral | `xui-icon-button` | Aksi "ubah" di baris tabel. |
| lingkaran bahaya | `xui-icon-button xui-icon-button-danger` | Aksi "hapus" di baris tabel. |
| kotak | tambahkan `xui-icon-button-square` | Aksi di baris daftar pengaturan. |
| emas muda | `xui-icon-button xui-icon-button-primary` | Tombol muat ulang di bilah atas. |
| garis tipis | tambahkan `xui-icon-button-soft` | Lonceng notifikasi di bilah atas. |
| polos | tambahkan `xui-icon-button-ghost` | Tombol menu dan tombol mode gelap di bilah atas. |

Ukuran tombol ikon: 32px (default) dan 38px (`xui-icon-button-md`).

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `btn-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `btn-lg` | `--xui-size-control-lg` (44px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Warna sesuai varian. | Tidak perlu apa pun. |
| hover | Primary memakai `--xui-primary-hover`. Varian lain sedikit lebih gelap. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` setebal `--xui-border-width-focus`. | Tekan Tab. |
| active | Primary memakai `--xui-primary-active`. | Klik atau tekan Enter atau Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Tidak bisa diklik. | Atribut `disabled`. |
| loading | Spinner di kiri teks. Tidak bisa diklik. `aria-busy="true"`. | Prop `loading`. |
| error | Tidak berlaku. Tombol tidak punya state error. Tampilkan pesan lewat Alert atau Toast. | Tidak ada. |

#### Kode HTML

```html
<div class="hstack gap-3 flex-wrap">
  <button type="button" class="xui-button btn-solid theme-primary">Simpan</button>
  <button type="button" class="xui-button btn-outline theme-secondary">Batal</button>
  <button type="button" class="xui-button btn-subtle theme-secondary">Filter</button>
  <button type="button" class="xui-button btn-text theme-secondary">Lewati</button>
  <button type="button" class="xui-button btn-solid theme-danger">Hapus</button>
  <button type="button" class="xui-button btn-outline theme-danger">Cabut akses</button>
</div>
<div class="hstack gap-3 flex-wrap mt-4">
  <button type="button" class="xui-button btn-solid theme-primary btn-sm">Kecil</button>
  <button type="button" class="xui-button btn-solid theme-primary">Sedang</button>
  <button type="button" class="xui-button btn-solid theme-primary btn-lg">Besar</button>
  <button type="button" class="xui-button xui-button-pill btn-solid theme-primary">
    <i class="bi bi-plus-lg" aria-hidden="true"></i>
    <span>Tiket baru</span>
  </button>
  <button type="button" class="xui-button btn-solid theme-primary" disabled>Nonaktif</button>
  <button type="button" class="xui-button btn-solid theme-primary" disabled aria-busy="true">
    <span class="spinner-border spinner-sm" aria-hidden="true"></span>
    <span>Menyimpan</span>
  </button>
</div>
<div class="hstack gap-3 flex-wrap align-items-center mt-4">
  <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
  <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Pengguna baru</span></button>
  <button type="button" class="xui-icon-button" aria-label="Ubah Abdillah Azmi"><i class="bi bi-pencil" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Abdillah Azmi"><i class="bi bi-trash3" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah kategori"><i class="bi bi-pencil" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus kategori"><i class="bi bi-trash3" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi"><i class="bi bi-bell" aria-hidden="true"></i></button>
  <button type="button" class="xui-icon-button" aria-label="Ubah, tidak tersedia" disabled><i class="bi bi-pencil" aria-hidden="true"></i></button>
</div>
```

#### Kode React

```tsx
import { Button, IconButton } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-3">
      <Button onClick={() => console.log('disimpan')}>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button variant="danger" loading>
        Menghapus
      </Button>
      <Button pill iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />}>
        Tiket baru
      </Button>
      <IconButton label="Ubah Abdillah Azmi" icon={<i className="bi bi-pencil" aria-hidden="true" />} />
      <IconButton label="Hapus Abdillah Azmi" tone="danger" icon={<i className="bi bi-trash3" aria-hidden="true" />} />
    </div>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'subtle' \| 'ghost' \| 'danger' \| 'danger-outline' \| 'danger-ghost'` | `'primary'` | Gaya tombol. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran tombol. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `block` | `boolean` | `false` | Selebar wadahnya. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |
| `iconStart` | `ReactNode` | tidak ada | Ikon sebelum teks. |
| `iconEnd` | `ReactNode` | tidak ada | Ikon sesudah teks. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipe tombol HTML. |
| `children` | `ReactNode` | wajib | Label tombol. |

Semua atribut `<button>` lain, misalnya `onClick` dan `disabled`, diteruskan apa adanya.

Props `IconButton`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama tombol untuk pembaca layar. |
| `icon` | `ReactNode` | wajib | Nama ikon Bootstrap Icons tanpa awalan `bi-`, misalnya `"pencil"`. Boleh juga elemen ikon sendiri. |
| `tone` | `'neutral' \| 'danger' \| 'primary'` | `'neutral'` | Warna. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Bentuk. |
| `size` | `'sm' \| 'md'` | `'sm'` | 32px atau 38px. |
| `soft` | `boolean` | `false` | Garis tepi abu-abu tipis. |
| `ghost` | `boolean` | `false` | Tanpa garis tepi dan tanpa latar. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |

#### Aksesibilitas

- Keyboard: Tab untuk fokus, Enter atau Spasi untuk menekan.
- Selalu pakai elemen `<button>`, bukan `<div>`.
- Ikon di dalam tombol diberi `aria-hidden="true"` karena label sudah menjelaskan aksinya.
- Tombol ikon wajib punya `aria-label` yang menyebut aksinya dan sasarannya, misalnya "Hapus Abdillah Azmi".
- Saat loading, tombol diberi `aria-busy="true"` dan `disabled`.

#### Contoh benar dan salah

Benar: satu tombol primary, sisanya secondary.

```tsx
<Button type="submit">Simpan</Button>
<Button variant="secondary">Batal</Button>
```

Salah: class Bootstrap 5 dan warna hardcode.

<!-- salah:mulai -->
```html
<button class="btn btn-primary" style="background: #f9c900">Simpan</button>
```
<!-- salah:selesai -->

### Input

Status: stable. Versi: 1.1.0. React: `<Input>`. Sumber: `components/input`.

#### Kegunaan

Input menerima satu baris teks dari pengguna, misalnya nama, email, atau password. Label, teks bantuan, dan pesan error sudah menjadi satu paket.

#### Kapan dipakai

- Teks pendek satu baris.
- Data bertipe khusus: `email`, `password`, `number`, `tel`, `date`.

#### Kapan tidak dipakai

- Memilih dari daftar tetap. Pakai Select, Radio, atau Checkbox.
- Kotak pencarian dengan ikon. Pakai Search Input.
- Pilihan ya atau tidak. Pakai Switch atau Checkbox.

#### Anatomi

1. Wadah: `div.form-field.xui-field`. Mengatur jarak antar bagian.
2. Label: `label.form-label`. Wajib ada.
3. Tanda wajib: bintang merah `xui-field-required` jika `required`.
4. Kontrol: `input.form-control.xui-input`.
5. Teks bantuan (opsional): `div.form-text`.
6. Pesan error (opsional): `div.invalid-feedback`.
7. Pembungkus ikon (opsional): `div.xui-input-group`. Dipakai hanya jika ada ikon kiri (`xui-input-icon-start`) atau ikon kanan (`xui-input-icon-end`).
8. Baris label (opsional): `div.xui-field-label-row`. Label di kiri, tautan kecil di kanan, misalnya "Lupa password?".

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `form-control xui-input` | Semua input teks. |
| readonly | atribut `readonly` | Nilai boleh disalin tetapi tidak boleh diubah. |
| tinted | tambahkan `xui-input-tinted` | Latar biru muda. Hanya untuk halaman login. |
| dengan ikon | bungkus dengan `xui-input-group` | Ikon orang, gembok, atau centang di dalam kotak. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px). Dipakai di halaman login. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis tepi `--xui-border-control`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis tepi menjadi `--xui-border-strong`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin emas tipis di luarnya. | Klik atau tekan Tab. |
| active | Sama dengan focus. Kursor teks berkedip. | Sedang mengetik. |
| disabled | Latar `--xui-bg-muted`, teks tetap `--xui-text`, seperti kotak Email di halaman My profile. | Atribut `disabled`. |
| loading | Spinner kecil dan teks "Memeriksa" di bawah kontrol. `aria-busy="true"`. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan `--xui-danger-text` di bawah kontrol. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-4 xui-form-narrow">
  <div class="form-field xui-field">
    <label for="inputContohNama" class="form-label">Nama lengkap<span class="xui-field-required" aria-hidden="true"> *</span></label>
    <input type="text" class="form-control xui-input" id="inputContohNama" placeholder="Contoh: Arbianto Mauday" required>
  </div>
  <div class="form-field xui-field">
    <div class="xui-field-label-row">
      <label for="inputContohAkun" class="form-label">Email atau username</label>
      <a href="#inputContohLupa">Lupa password?</a>
    </div>
    <div class="xui-input-group">
      <span class="xui-input-icon xui-input-icon-start" aria-hidden="true"><i class="bi bi-person"></i></span>
      <input type="text" class="form-control form-control-lg xui-input xui-input-tinted" id="inputContohAkun" value="orin.connect">
      <span class="xui-input-icon xui-input-icon-end xui-input-icon-success" aria-hidden="true"><i class="bi bi-check-circle-fill"></i></span>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="inputContohEmail" class="form-label">Email</label>
    <input type="email" class="form-control xui-input" id="inputContohEmail" value="software@globalxtreme.dev" aria-describedby="inputContohEmailHint">
    <div class="form-text" id="inputContohEmailHint">Dipakai untuk masuk dan menerima notifikasi.</div>
  </div>
  <div class="form-field xui-field">
    <label for="inputContohUser" class="form-label">Username</label>
    <input type="text" class="form-control xui-input is-invalid" id="inputContohUser" value="admin" aria-invalid="true" aria-describedby="inputContohUserError">
    <div class="invalid-feedback d-block" id="inputContohUserError">Username sudah dipakai. Coba yang lain.</div>
  </div>
  <div class="form-field xui-field">
    <label for="inputContohDomain" class="form-label">Subdomain</label>
    <input type="text" class="form-control xui-input" id="inputContohDomain" value="tim-support" aria-busy="true">
    <div class="xui-field-busy" role="status">
      <span class="spinner-border spinner-sm" aria-hidden="true"></span>
      <span>Memeriksa</span>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="inputContohRole" class="form-label">Role</label>
    <input type="text" class="form-control xui-input" id="inputContohRole" value="Super Admin" disabled>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Input } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [email, setEmail] = useState('');
  const salah = email !== '' && !email.includes('@');
  return (
    <Input
      label="Email"
      type="email"
      required
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      hint="Dipakai untuk masuk."
      error={salah ? 'Format email belum benar.' : undefined}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan di bawah kontrol. |
| `error` | `ReactNode` | tidak ada | Pesan error. Mengaktifkan state error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran kontrol. |
| `loading` | `boolean` | `false` | Menampilkan spinner. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan label secara visual saja. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri dalam kotak. |
| `iconEnd` | `ReactNode` | tidak ada | Ikon di kanan dalam kotak. |
| `tinted` | `boolean` | `false` | Latar biru muda seperti kotak isian halaman login. |
| `labelAction` | `ReactNode` | tidak ada | Elemen di kanan label, misalnya tautan. |
| `required` | `boolean` | `false` | Menambah bintang merah dan validasi wajib. |

Semua atribut `<input>` lain, misalnya `type`, `value`, `onChange`, `placeholder`, dan `disabled`, diteruskan apa adanya.

#### Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak, lalu ketik. Shift+Tab kembali ke kontrol sebelumnya.
- Label terhubung ke kontrol lewat `for` dan `id`. Di React, `id` dibuat otomatis.
- Teks bantuan dan pesan error terhubung lewat `aria-describedby`.
- State error memakai `aria-invalid="true"`. Jangan hanya mengandalkan warna merah, selalu tulis pesannya.
- Placeholder bukan pengganti label.

#### Contoh benar dan salah

Benar: label selalu ada, pesan error menjelaskan cara memperbaiki.

```tsx
<Input label="Username" error="Username sudah dipakai. Coba yang lain." />
```

Salah: tanpa label, hanya placeholder.

<!-- salah:mulai -->
```html
<input class="form-control" placeholder="Username">
```
<!-- salah:selesai -->

### Select

Status: stable. Versi: 2.0.0. React: `<Select>`. Sumber: `components/select`.

#### Kegunaan

Select membiarkan pengguna memilih satu nilai dari daftar. Tampilannya mengikuti screenshot "50 rows": tombol pemicu dengan panah, lalu daftar pilihan dengan centang pada pilihan aktif. Daftarnya dibuka oleh Menu Bootstrap 6.

#### Kapan dipakai

- Daftar berisi 3 sampai 15 pilihan dan hanya satu yang boleh dipilih.
- Filter tabel, misalnya "Semua role" atau "50 baris".

#### Kapan tidak dipakai

- Pilihan 2 sampai 4 yang perlu selalu terlihat. Pakai Radio atau Choice Card.
- Daftar panjang yang perlu dicari, misalnya zona waktu. Pakai Combobox.
- Memilih lebih dari satu nilai. Pakai Checkbox.

#### Anatomi

1. Wadah: `div.form-field.xui-field.xui-select`.
2. Label: `span.form-label` dengan `id`. Tombol pemicu menunjuknya lewat `aria-labelledby`.
3. Pembungkus: `span.xui-menu-wrap.xui-select-wrap`.
4. Tombol pemicu: `button.xui-select-trigger` dengan `data-bs-toggle="menu"`. Berisi nilai (`xui-select-value`) dan panah (`xui-select-caret`).
5. Daftar: `div.menu.xui-menu.xui-select-menu` dengan `role="listbox"`.
6. Pilihan: `button.menu-item.xui-select-option` dengan `role="option"`. Pilihan aktif diberi `aria-selected="true"` dan centangnya (`xui-select-check`) terlihat.
7. Teks bantuan dan pesan error (opsional).

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-select-trigger` | Semua kebutuhan pilih satu. |
| pil | tambahkan `xui-select-trigger-pill` | Bilah filter, misalnya "All statuses". Boleh diberi ikon di kiri. |
| daftar statis | tambahkan `xui-select-menu-static` pada daftar | Daftar yang selalu terlihat, misalnya di dokumentasi. |
| dengan placeholder | tambahkan `xui-select-placeholder` pada nilai | Belum ada nilai awal. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `xui-select-trigger-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `xui-select-trigger-lg` | `--xui-size-control-lg` (44px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis tepi `--xui-border-control`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-border-strong`. Pilihan yang ditunjuk berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin emas tipis. | Tekan Tab. |
| active | Daftar terbuka, panah berputar. Pilihan aktif berlatar `--xui-primary-muted`, teks `--xui-primary-text`, dan bercentang. | Klik, Enter, atau Spasi. |
| disabled | Latar `--xui-bg-muted`. Kursor dilarang. | Atribut `disabled`. |
| loading | Tombol nonaktif berisi spinner dan teks "Memuat pilihan". | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah kontrol. | Class `is-invalid` atau prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5 xui-form-narrow">
  <div class="form-field xui-field xui-select">
    <span class="form-label" id="selectContohBarisLabel">Baris per halaman</span>
    <span class="xui-menu-wrap xui-select-wrap">
      <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="selectContohBarisLabel selectContohBarisNilai">
        <span class="xui-select-value" id="selectContohBarisNilai">50 baris</span>
        <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
      </button>
      <div class="menu xui-menu xui-select-menu" role="listbox" aria-labelledby="selectContohBarisLabel">
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>25 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>100 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
      </div>
    </span>
  </div>

  <div class="form-field xui-field xui-select">
    <span class="form-label" id="selectContohRoleLabel">Role (daftar terbuka)</span>
    <span class="xui-select-wrap">
      <button type="button" class="xui-select-trigger" aria-haspopup="listbox" aria-expanded="true" aria-labelledby="selectContohRoleLabel selectContohRoleNilai">
        <span class="xui-select-value" id="selectContohRoleNilai">Editor</span>
        <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
      </button>
      <div class="menu xui-menu xui-select-menu xui-select-menu-static mt-2" role="listbox" aria-labelledby="selectContohRoleLabel">
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Super Admin</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Editor</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option disabled" role="option" aria-selected="false" aria-disabled="true" disabled><span>Viewer</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
      </div>
    </span>
  </div>

  <div class="hstack gap-3 flex-wrap align-items-center">
    <span class="xui-menu-wrap">
      <button type="button" class="xui-select-trigger xui-select-trigger-pill" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Status: Semua status">
        <i class="bi bi-circle-half" aria-hidden="true"></i>
        <span class="xui-select-value">Semua status</span>
        <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
      </button>
      <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Status">
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Semua status</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Baru</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Sedang dikerjakan</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
      </div>
    </span>
    <span class="xui-menu-wrap">
      <button type="button" class="xui-select-trigger xui-select-trigger-sm" aria-haspopup="listbox" aria-expanded="false" aria-label="Kategori, sedang dimuat" aria-busy="true" disabled>
        <span class="spinner-border spinner-sm" aria-hidden="true"></span>
        <span class="xui-select-value">Memuat pilihan</span>
        <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
      </button>
    </span>
  </div>

  <div class="form-field xui-field xui-select">
    <span class="form-label" id="selectContohCabangLabel">Kantor cabang<span class="xui-field-required" aria-hidden="true"> *</span></span>
    <span class="xui-menu-wrap xui-select-wrap">
      <button type="button" class="xui-select-trigger is-invalid" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="selectContohCabangLabel selectContohCabangNilai" aria-describedby="selectContohCabangError" aria-invalid="true">
        <span class="xui-select-value xui-select-placeholder" id="selectContohCabangNilai">Pilih kantor cabang</span>
        <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
      </button>
      <div class="menu xui-menu xui-select-menu" role="listbox" aria-labelledby="selectContohCabangLabel">
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>GlobalXtreme Bali</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
        <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>GlobalXtreme Malang</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
      </div>
    </span>
    <div class="invalid-feedback d-block" id="selectContohCabangError">Pilih salah satu kantor cabang.</div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Select } from '@globalxtreme/dot-ui';

const ROLE = [
  { value: 'super-admin', label: 'Super Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

export function Contoh() {
  const [role, setRole] = useState('');
  return (
    <Select
      label="Role"
      placeholder="Semua role"
      options={ROLE}
      value={role}
      onChange={setRole}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `SelectOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan nilai pilihan baru. |
| `placeholder` | `string` | tidak ada | Teks saat belum ada pilihan. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran kontrol. |
| `pill` | `boolean` | `false` | Bentuk pil untuk bilah filter. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri nilai. |
| `loading` | `boolean` | `false` | Menonaktifkan kontrol dan menampilkan spinner. |
| `disabled` | `boolean` | `false` | Menonaktifkan kontrol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan label secara visual saja. |
| `name` | `string` | tidak ada | Jika diisi, nilai ikut terkirim saat form dikirim. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SelectOption`: `value: string`, `label: string`, `meta?: string` (keterangan kecil di kanan), `disabled?: boolean`.

#### Aksesibilitas

- Keyboard: Tab untuk fokus, Enter atau Spasi untuk membuka, panah atas dan bawah untuk berpindah pilihan, Enter untuk memilih, Escape untuk menutup.
- Tombol pemicu memakai `aria-haspopup="listbox"` dan `aria-expanded`. Namanya dibaca dari label dan nilai lewat `aria-labelledby`.
- Daftar memakai `role="listbox"`. Setiap pilihan memakai `role="option"` dan `aria-selected`.
- Label wajib ada. Untuk filter di toolbar, pakai `hideLabel` supaya label tetap dibaca pembaca layar.
- Pesan error terhubung lewat `aria-describedby`.

#### Contoh benar dan salah

Benar: tombol pemicu dan daftar memakai class DoT UI dan Menu Bootstrap 6.

```html
<span class="xui-menu-wrap xui-select-wrap">
  <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Baris per halaman: 50 baris">
    <span class="xui-select-value">50 baris</span>
    <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
  </button>
  <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Baris per halaman">
    <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
  </div>
</span>
```

Salah: class Bootstrap 5.

<!-- salah:mulai -->
```html
<select class="form-select"></select>
```
<!-- salah:selesai -->

### Checkbox

Status: stable. Versi: 1.1.0. React: `<Checkbox>`. Sumber: `components/checkbox`.

#### Kegunaan

Checkbox dipakai untuk memilih nol, satu, atau beberapa pilihan sekaligus. Ia juga dipakai untuk satu persetujuan, misalnya "Saya setuju".

#### Kapan dipakai

- Memilih beberapa item dari daftar.
- Memilih baris tabel.
- Satu pernyataan yang perlu disetujui sebelum mengirim form.

#### Kapan tidak dipakai

- Hanya satu pilihan yang boleh aktif. Pakai Radio.
- Pengaturan yang langsung berlaku tanpa tombol simpan. Pakai Switch.

#### Anatomi

1. Wadah: `div.form-field.xui-field.xui-checkbox`. Menyusun kotak dan label dalam dua kolom.
2. Kotak: `input[type=checkbox].check`. Class langsung di elemen input.
3. Label: `<label>` yang terhubung lewat `for`.
4. Keterangan (opsional): `small.form-text` di dalam `div.form-field-content`.
5. Pesan error (opsional): `div.invalid-feedback`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `check` | Pilihan biasa. |
| dengan keterangan | bungkus label dengan `form-field-content` | Pilihan perlu penjelasan. |
| indeterminate | properti `indeterminate` lewat JavaScript | Sebagian anak terpilih. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `check-sm` | Baris tabel yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `check-lg` | Layar sentuh. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Kotak kosong dengan garis `--xui-border-control`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary` dengan centang hitam. | Klik atau tekan Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Kursor dilarang. | Atribut `disabled`. |
| loading | Kotak nonaktif dan spinner kecil setelah label. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah label. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-3">
  <div class="form-field xui-field xui-checkbox">
    <input type="checkbox" id="checkboxContohIngat" class="check" checked>
    <label for="checkboxContohIngat">Ingat saya di perangkat ini</label>
  </div>
  <div class="form-field xui-field xui-checkbox">
    <input type="checkbox" id="checkboxContohNotif" class="check">
    <div class="form-field-content">
      <label for="checkboxContohNotif">Kirim ringkasan mingguan</label>
      <small class="form-text">Dikirim setiap Senin pagi ke email Anda.</small>
    </div>
  </div>
  <div class="form-field xui-field xui-checkbox">
    <input type="checkbox" id="checkboxContohSetuju" class="check is-invalid" aria-invalid="true" aria-describedby="checkboxContohSetujuError">
    <div class="form-field-content">
      <label for="checkboxContohSetuju">Saya setuju dengan syarat layanan</label>
      <div class="invalid-feedback d-block" id="checkboxContohSetujuError">Centang kotak ini untuk melanjutkan.</div>
    </div>
  </div>
  <div class="form-field xui-field xui-checkbox">
    <input type="checkbox" id="checkboxContohSimpan" class="check" checked disabled aria-busy="true">
    <div class="form-field-content">
      <label for="checkboxContohSimpan">Tampilkan di dashboard<span class="spinner-border spinner-sm ms-2" role="status" aria-label="Menyimpan"></span></label>
    </div>
  </div>
  <div class="form-field xui-field xui-checkbox">
    <input type="checkbox" id="checkboxContohMati" class="check" disabled>
    <label for="checkboxContohMati">Pilihan nonaktif</label>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Checkbox } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [setuju, setSetuju] = useState(false);
  return (
    <Checkbox
      label="Saya setuju dengan syarat layanan"
      checked={setuju}
      onChange={(event) => setSetuju(event.target.checked)}
      error={setuju ? undefined : 'Centang kotak ini untuk melanjutkan.'}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping kotak. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil di bawah label. |
| `hideLabel` | `boolean` | `false` | Label disembunyikan dari layar, tetap dibaca pembaca layar. Pakai di dalam tabel. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `indeterminate` | `boolean` | `false` | Tampilan setengah terpilih. |
| `loading` | `boolean` | `false` | Menonaktifkan kotak dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, `name`, dan `disabled`, diteruskan apa adanya.

#### Aksesibilitas

- Keyboard: Tab untuk fokus, Spasi untuk mencentang.
- Label bisa diklik karena terhubung lewat `for` dan `id`.
- Kelompok checkbox dibungkus `<fieldset>` dengan `<legend>` sebagai judul kelompok.
- State error memakai `aria-invalid` dan `aria-describedby`.

#### Contoh benar dan salah

Benar: class `check` langsung di input, di dalam `form-field`.

```html
<div class="form-field xui-field xui-checkbox">
  <input type="checkbox" id="ingat" class="check">
  <label for="ingat">Ingat saya</label>
</div>
```

Salah: struktur Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="ingat">
  <label class="form-check-label" for="ingat">Ingat saya</label>
</div>
```
<!-- salah:selesai -->

### Radio

Status: stable. Versi: 1.0.1. React: `<Radio>`. Sumber: `components/radio`.

#### Kegunaan

Radio dipakai untuk memilih tepat satu dari beberapa pilihan. Semua pilihan terlihat sekaligus, jadi pengguna mudah membandingkan.

#### Kapan dipakai

- Pilihan berjumlah 2 sampai 5 dan hanya satu yang boleh dipilih.
- Pengguna perlu melihat semua pilihan tanpa membuka daftar.

#### Kapan tidak dipakai

- Pilihan lebih dari 5. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Checkbox.
- Pilihan berupa kartu besar dengan ikon. Pakai Choice Card.

#### Anatomi

1. Kelompok: `fieldset.form-group.xui-field.xui-radio`.
2. Judul kelompok: `legend.form-label`.
3. Baris pilihan: `div.form-field` untuk setiap pilihan.
4. Titik: `input[type=radio].radio`.
5. Label dan keterangan: di dalam `div.form-field-content`.
6. Teks bantuan dan pesan error kelompok (opsional).

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| vertikal | `vstack gap-3` pada pembungkus pilihan | Bawaan. Paling mudah dibaca. |
| inline | `hstack gap-5 flex-wrap` pada pembungkus pilihan | Label pendek, misalnya "Ya" dan "Tidak". |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `radio-sm` | Area yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `radio-lg` | Layar sentuh. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Lingkaran kosong dengan garis `--xui-border-control`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Lingkaran `--xui-primary` dengan titik hitam. | Klik, atau panah saat fokus di kelompok. |
| disabled | Opacity `--xui-opacity-disabled`. | Prop `disabled`, atau `disabled` pada satu pilihan. |
| loading | Semua pilihan nonaktif dan spinner di samping judul kelompok. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah kelompok. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <fieldset class="form-group xui-field xui-radio">
    <legend class="form-label">Status akun</legend>
    <div class="vstack gap-3">
      <div class="form-field">
        <input type="radio" class="radio" id="radioContohAktif" name="radioContohStatus" value="aktif" checked>
        <div class="form-field-content">
          <label for="radioContohAktif">Aktif</label>
          <small class="form-text">Bisa masuk ke aplikasi.</small>
        </div>
      </div>
      <div class="form-field">
        <input type="radio" class="radio" id="radioContohNonaktif" name="radioContohStatus" value="nonaktif">
        <div class="form-field-content">
          <label for="radioContohNonaktif">Nonaktif</label>
          <small class="form-text">Diblokir sampai diaktifkan lagi.</small>
        </div>
      </div>
      <div class="form-field">
        <input type="radio" class="radio" id="radioContohArsip" name="radioContohStatus" value="arsip" disabled>
        <div class="form-field-content">
          <label for="radioContohArsip">Diarsipkan</label>
        </div>
      </div>
    </div>
  </fieldset>
  <fieldset class="form-group xui-field xui-radio" aria-busy="true">
    <legend class="form-label">Bahasa laporan<span class="spinner-border spinner-sm ms-2" role="status" aria-label="Menyimpan"></span></legend>
    <div class="vstack gap-3">
      <div class="form-field">
        <input type="radio" class="radio" id="radioContohId" name="radioContohBahasa" value="id" checked disabled>
        <div class="form-field-content">
          <label for="radioContohId">Bahasa Indonesia</label>
        </div>
      </div>
      <div class="form-field">
        <input type="radio" class="radio" id="radioContohEn" name="radioContohBahasa" value="en" disabled>
        <div class="form-field-content">
          <label for="radioContohEn">English</label>
        </div>
      </div>
    </div>
  </fieldset>
  <fieldset class="form-group xui-field xui-radio" aria-describedby="radioContohPrioritasError">
    <legend class="form-label">Prioritas tiket</legend>
    <div class="hstack gap-5 flex-wrap">
      <div class="form-field">
        <input type="radio" class="radio is-invalid" id="radioContohRendah" name="radioContohPrioritas" value="rendah" aria-invalid="true">
        <div class="form-field-content">
          <label for="radioContohRendah">Rendah</label>
        </div>
      </div>
      <div class="form-field">
        <input type="radio" class="radio is-invalid" id="radioContohTinggi" name="radioContohPrioritas" value="tinggi" aria-invalid="true">
        <div class="form-field-content">
          <label for="radioContohTinggi">Tinggi</label>
        </div>
      </div>
    </div>
    <div id="radioContohPrioritasError" class="invalid-feedback d-block">Pilih salah satu prioritas.</div>
  </fieldset>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Radio } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [status, setStatus] = useState('aktif');
  return (
    <Radio
      label="Status akun"
      name="status"
      value={status}
      onChange={setStatus}
      options={[
        { value: 'aktif', label: 'Aktif', description: 'Bisa masuk ke aplikasi.' },
        { value: 'nonaktif', label: 'Nonaktif', description: 'Diblokir sampai diaktifkan lagi.' },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Judul kelompok. |
| `name` | `string` | wajib | Nama field yang sama untuk semua pilihan. |
| `options` | `{ value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan kelompok. |
| `error` | `ReactNode` | tidak ada | Pesan error kelompok. |
| `disabled` | `boolean` | `false` | Menonaktifkan semua pilihan. |
| `loading` | `boolean` | `false` | Menonaktifkan semua pilihan dan menampilkan spinner. |
| `inline` | `boolean` | `false` | Menyusun pilihan ke samping. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Tab masuk ke kelompok, panah atas, bawah, kiri, kanan untuk berpindah pilihan.
- Kelompok memakai `<fieldset>` dan `<legend>` supaya pembaca layar menyebut judul kelompok.
- Semua radio dalam satu kelompok wajib punya `name` yang sama.
- Radio yang salah diberi `aria-invalid="true"`. Pesan error dihubungkan ke `fieldset` lewat `aria-describedby`.

#### Contoh benar dan salah

Benar: `fieldset` dengan `legend`, class `radio` langsung di input.

```tsx
<Radio label="Status" name="status" value={status} onChange={setStatus} options={pilihan} />
```

Salah: radio tanpa judul kelompok dan dengan `name` berbeda.

<!-- salah:mulai -->
```html
<input type="radio" name="a"> Aktif
<input type="radio" name="b"> Nonaktif
```
<!-- salah:selesai -->

### Switch

Status: stable. Versi: 1.1.1. React: `<Switch>`. Sumber: `components/switch`.

#### Kegunaan

Switch menyalakan atau mematikan satu pengaturan. Perubahannya langsung berlaku, tanpa tombol simpan.

#### Kapan dipakai

- Pengaturan hidup atau mati yang langsung berlaku, misalnya notifikasi.
- Menampilkan atau menyembunyikan sesuatu, misalnya "Tampilkan yang selesai".

#### Kapan tidak dipakai

- Pilihan yang baru berlaku setelah form dikirim. Pakai Checkbox.
- Memilih satu dari beberapa nilai. Pakai Radio atau Segmented Control.

#### Anatomi

1. Wadah: `div.form-field.xui-field.xui-switch`.
2. Saklar: `div.switch` yang membungkus `input[type=checkbox][role=switch]`.
3. Label: `<label>` yang terhubung lewat `for`.
4. Keterangan dan pesan error (opsional): di dalam `div.form-field-content`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `switch` | Semua pengaturan hidup atau mati. |
| dengan keterangan | bungkus label dengan `form-field-content` | Pengaturan perlu penjelasan. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `switch-sm` pada `div.switch` | Baris daftar yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `switch-lg` pada `div.switch` | Layar sentuh. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Mati: latar `--xui-border-control`, tombol bulat di kiri. | Tidak perlu apa pun. |
| hover | Kursor tangan. Warna tidak berubah. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hidup: latar `--xui-primary`, tombol bulat di kanan. | Klik atau tekan Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Kursor dilarang. | Atribut `disabled`. |
| loading | Saklar nonaktif dan spinner kecil setelah label. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah label. Kembalikan saklar ke posisi semula. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-3">
  <div class="form-field xui-field xui-switch">
    <div class="switch">
      <input type="checkbox" role="switch" id="switchContohTelegram" checked>
    </div>
    <label for="switchContohTelegram">Notifikasi Telegram untuk board ini</label>
  </div>
  <div class="form-field xui-field xui-switch">
    <div class="switch">
      <input type="checkbox" role="switch" id="switchContohSuara">
    </div>
    <div class="form-field-content">
      <label for="switchContohSuara">Suara notifikasi</label>
      <small class="form-text">Berbunyi saat ada tiket yang perlu ditindaklanjuti.</small>
    </div>
  </div>
  <div class="form-field xui-field xui-switch">
    <div class="switch">
      <input type="checkbox" role="switch" id="switchContohEmail" checked disabled aria-busy="true">
    </div>
    <div class="form-field-content">
      <label for="switchContohEmail">Notifikasi email<span class="spinner-border spinner-sm ms-2" role="status" aria-label="Menyimpan"></span></label>
    </div>
  </div>
  <div class="form-field xui-field xui-switch">
    <div class="switch">
      <input type="checkbox" role="switch" id="switchContohWa" class="is-invalid" aria-invalid="true" aria-describedby="switchContohWa-error">
    </div>
    <div class="form-field-content">
      <label for="switchContohWa">Notifikasi WhatsApp</label>
      <div id="switchContohWa-error" class="invalid-feedback d-block">Nomor WhatsApp belum diisi di profil.</div>
    </div>
  </div>
  <div class="form-field xui-field xui-switch">
    <div class="switch">
      <input type="checkbox" role="switch" id="switchContohMati" disabled>
    </div>
    <label for="switchContohMati">Pengaturan terkunci oleh admin</label>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Switch } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [aktif, setAktif] = useState(true);
  return (
    <Switch
      label="Notifikasi Telegram untuk board ini"
      checked={aktif}
      onChange={(event) => setAktif(event.target.checked)}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping saklar. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Menonaktifkan saklar dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, dan `disabled`, diteruskan apa adanya.

#### Aksesibilitas

- Keyboard: Tab untuk fokus, Spasi untuk mengubah.
- `role="switch"` membuat pembaca layar menyebut "hidup" atau "mati".
- Label menjelaskan pengaturannya, bukan keadaannya. Tulis "Notifikasi Telegram", bukan "Nyalakan".

#### Contoh benar dan salah

Benar: `div.switch` membungkus input dengan `role="switch"`.

```html
<div class="form-field xui-field xui-switch">
  <div class="switch"><input type="checkbox" role="switch" id="notif"></div>
  <label for="notif">Notifikasi</label>
</div>
```

Salah: struktur Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="notif">
</div>
```
<!-- salah:selesai -->

### Card

Status: stable. Versi: 1.1.0. React: `<Card>`. Sumber: `components/card`.

#### Kegunaan

Card adalah wadah putih bergaris tepi. Card mengelompokkan isi yang saling berhubungan, misalnya satu bagian form atau satu ringkasan data.

#### Kapan dipakai

- Mengelompokkan isi satu topik di dalam halaman.
- Menampilkan ringkasan yang bisa diklik menuju halaman detail.
- Membungkus tabel, grafik, atau form supaya punya judul dan batas yang jelas.

#### Kapan tidak dipakai

- Angka ringkasan tunggal seperti "Total tiket". Pakai Stat Card.
- Isi yang menutupi halaman dan meminta keputusan. Pakai Modal.
- Card di dalam card. Pakai garis pemisah atau judul bagian.

#### Anatomi

1. Wadah: `section.card.xui-card`.
2. Kepala (opsional): `header.card-header`. Berisi judul `h3.xui-card-title`, keterangan `p.xui-card-subtitle`, dan tombol aksi.
3. Isi: `div.card-body`. Wajib ada.
4. Kaki (opsional): `footer.card-footer`.

Tambahan untuk kepala bagian dengan ikon: `div.xui-card-heading` membungkus `span.xui-card-icon` dan blok judul. Tombol sembunyikan isi memakai `button.xui-icon-button` dengan `aria-expanded` dan `aria-controls`. Saat isi tersembunyi, `div.card-body` diberi atribut `hidden` dan Card diberi class `xui-card-collapsed`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `card xui-card` | Wadah isi biasa. |
| interactive | tambah `xui-card-interactive` pada elemen `<a>` atau `<button>` | Seluruh card bisa diklik. |

#### Ukuran

| Ukuran | Class | Jarak dalam |
| --- | --- | --- |
| sm | `xui-card-sm` | `--xui-space-5` (16px). Untuk daftar card yang rapat. |
| md | tanpa class tambahan | `--xui-space-6` (20px). |
| lg | `xui-card-lg` | `--xui-space-8` (32px). Untuk card utama seperti form login. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis `--xui-border`, bayangan `--xui-shadow-xs`. | Tidak perlu apa pun. |
| hover | Hanya varian interactive: garis `--xui-border-control`, bayangan `--xui-shadow-sm`. | Arahkan kursor. |
| focus | Hanya varian interactive: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian interactive: latar `--xui-bg-subtle`. | Sedang ditekan. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Isi diganti tiga garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Garis `--xui-danger-border` dan pesan di dalam Alert merah. | Class `xui-card-error` atau prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <section class="card xui-card">
    <header class="card-header">
      <div class="min-w-0">
        <h3 class="xui-card-title">Data pribadi</h3>
        <p class="xui-card-subtitle">Nama dan kontak yang tampil di profil.</p>
      </div>
      <div class="hstack gap-2 ms-auto">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Ubah</span></button>
      </div>
    </header>
    <div class="card-body">
      <p class="mb-0">Arbianto Mauday, Super Admin. Bergabung sejak 12 Januari 2026.</p>
    </div>
    <footer class="card-footer">
      <span class="xui-text-muted fs-sm">Terakhir diubah 2 jam lalu</span>
    </footer>
  </section>

  <a href="#cardContohTujuan" class="card xui-card xui-card-interactive xui-card-sm">
    <div class="card-body">
      <h3 class="xui-card-title">Daily Task</h3>
      <p class="xui-card-subtitle">Card yang bisa diklik seluruhnya. 24 tugas aktif.</p>
    </div>
  </a>

  <section class="card xui-card" aria-busy="true">
    <div class="card-body">
      <div class="placeholder-glow" role="status">
        <span class="visually-hidden">Memuat</span>
        <span class="placeholder w-100"></span>
        <span class="placeholder w-75"></span>
        <span class="placeholder w-50"></span>
      </div>
    </div>
  </section>

  <section class="card xui-card xui-card-error">
    <div class="card-body">
      <div class="alert theme-danger mb-0" role="alert">Data gagal dimuat. Periksa koneksi lalu coba lagi.</div>
    </div>
  </section>

  <section class="card xui-card">
    <header class="card-header">
      <div class="xui-card-heading">
        <span class="xui-card-icon" aria-hidden="true"><i class="bi bi-activity"></i></span>
        <div class="min-w-0">
          <h3 class="xui-card-title">Kesehatan operasional</h3>
          <p class="xui-card-subtitle">Ringkasan tiket hari ini.</p>
        </div>
      </div>
      <div class="hstack gap-2 ms-auto">
        <button type="button" class="xui-icon-button" aria-label="Sembunyikan isi Kesehatan operasional" aria-expanded="true" aria-controls="cardContohIsi"><i class="bi bi-chevron-up" aria-hidden="true"></i></button>
      </div>
    </header>
    <div class="card-body" id="cardContohIsi">
      <p class="mb-0">Isi bagian. Tombol di kanan atas menyembunyikan dan menampilkan isi ini.</p>
    </div>
  </section>
</div>
```

#### Kode React

```tsx
import { Button, Card } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Card
      title="Data pribadi"
      subtitle="Nama dan kontak yang tampil di profil."
      actions={<Button variant="secondary" size="sm">Ubah</Button>}
      footer={<span className="xui-text-muted fs-sm">Terakhir diubah 2 jam lalu</span>}
    >
      <p className="mb-0">Arbianto Mauday, Super Admin.</p>
    </Card>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | tidak ada | Judul di kepala card. |
| `subtitle` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `icon` | `string` | tidak ada | Nama ikon tanpa awalan `bi-`. Tampil di kotak kecil sebelum judul. |
| `collapsible` | `boolean` | `false` | Menambah tombol sembunyikan dan tampilkan isi. |
| `defaultCollapsed` | `boolean` | `false` | Isi tersembunyi saat pertama tampil. |
| `actions` | `ReactNode` | tidak ada | Tombol di sisi kanan kepala. |
| `footer` | `ReactNode` | tidak ada | Isi kaki card. |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | Jarak dalam. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti isi. |
| `disabled` | `boolean` | `false` | Meredupkan card. |
| `children` | `ReactNode` | tidak ada | Isi card. |

Atribut HTML lain, misalnya `id` dan `aria-label`, diteruskan ke elemen `<section>`.

#### Aksesibilitas

- Keyboard: kartu biasa tidak menerima fokus. Card interactive menerima fokus dengan Tab dan dibuka dengan Enter. Tombol lipat di kepala kartu dibuka dan ditutup dengan Enter atau Spasi.
- Judul memakai `<h3>`. Sesuaikan tingkat judul dengan urutan judul halaman jika menulis HTML sendiri.
- Card interactive harus berupa satu `<a>` atau `<button>`. Jangan menaruh tombol lain di dalamnya.
- Saat loading, wadah diberi `aria-busy="true"` dan ada teks tersembunyi "Memuat".
- Pesan error memakai `role="alert"` supaya langsung dibacakan.

#### Contoh benar dan salah

Benar: satu card untuk satu topik, dengan judul yang jelas.

```tsx
<Card title="Keamanan">Password terakhir diganti 30 hari lalu.</Card>
```

Salah: card di dalam card dan warna latar ditulis langsung.

<!-- salah:mulai -->
```html
<div class="card" style="background: #ffffff">
  <div class="card"><div class="card-body">Isi</div></div>
</div>
```
<!-- salah:selesai -->

### Modal

Status: stable. Versi: 1.0.0. React: `<Modal>`. Sumber: `components/modal`.

#### Kegunaan

Modal adalah jendela kecil yang muncul di atas halaman. Halaman di belakangnya digelapkan dan tidak bisa diklik sampai Modal ditutup. Di Bootstrap 6 komponen ini bernama Dialog dan memakai elemen HTML `<dialog>`.

#### Kapan dipakai

- Konfirmasi sebelum aksi yang tidak bisa dibatalkan, misalnya menghapus data.
- Form pendek, maksimal lima field, yang tidak perlu halaman sendiri.
- Pilihan yang harus dijawab sebelum melanjutkan.

#### Kapan tidak dipakai

- Form panjang atau detail satu data. Pakai Drawer atau halaman sendiri.
- Pemberitahuan yang tidak butuh jawaban. Pakai Toast atau Alert.
- Modal yang membuka Modal lain. Gabungkan langkahnya dalam satu Modal.

#### Anatomi

1. Wadah: `dialog.dialog.xui-modal`.
2. Kepala: `div.dialog-header` berisi judul `h2.dialog-title`, keterangan `p.xui-modal-description` (opsional), dan tombol tutup `button.btn-close`.
3. Isi: `div.dialog-body`.
4. Kaki (opsional): `div.dialog-footer`. Tombol utama berada paling kanan.
5. Latar gelap: dibuat otomatis oleh browser (`::backdrop`).

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| default | `data-bs-toggle="dialog"` pada tombol pembuka | Bisa ditutup dengan Esc dan klik di luar. |
| static | tambah `data-bs-backdrop="static"` pada tombol pembuka, atau prop `dismissible={false}` | Pengguna wajib memilih salah satu tombol. |

#### Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| sm | `dialog-sm` | Mengikuti Bootstrap 6. Untuk konfirmasi. |
| md | tanpa class tambahan | `--xui-size-dialog` (512px) |
| lg | `dialog-lg` | Mengikuti Bootstrap 6. Untuk form dua kolom. |
| xl | `dialog-xl` | Mengikuti Bootstrap 6. Untuk tabel pilihan. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Tidak terlihat. | Tidak perlu apa pun. |
| hover | Tombol di dalam Modal mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Saat dibuka, fokus pindah ke dalam Modal dan tidak bisa keluar dengan Tab. | Buka Modal. |
| active | Terbuka, latar halaman gelap. | `data-bs-toggle="dialog"` atau prop `open`. |
| disabled | Tombol pembuka memakai atribut `disabled`. Modal tidak bisa dibuka. | Atribut `disabled` pada tombol pembuka. |
| loading | Spinner dan teks "Memproses" di kaki. Tombol tutup terkunci. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah di atas isi. | Prop `error`. |

#### Kode HTML

```html
<div class="hstack gap-3 flex-wrap">
  <button type="button" class="xui-button btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="#modalContohForm"><span>Buka Modal form</span></button>
  <button type="button" class="xui-button btn-outline theme-danger" data-bs-toggle="dialog" data-bs-target="#modalContohHapus" data-bs-backdrop="static"><span>Buka Modal konfirmasi</span></button>
</div>

<dialog class="dialog xui-modal" id="modalContohForm" aria-labelledby="modalContohFormJudul" aria-describedby="modalContohFormKet">
  <div class="dialog-header">
    <div class="min-w-0">
      <h2 class="dialog-title" id="modalContohFormJudul">Board baru</h2>
      <p class="xui-modal-description" id="modalContohFormKet">Board mengelompokkan tugas satu tim.</p>
    </div>
    <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Tutup"></button>
  </div>
  <div class="dialog-body">
    <div class="alert theme-danger" role="alert">Nama board sudah dipakai. Pilih nama lain.</div>
    <div class="form-field xui-field">
      <label for="modalContohNama" class="form-label">Nama board<span class="xui-field-required" aria-hidden="true"> *</span></label>
      <input type="text" class="form-control xui-input is-invalid" id="modalContohNama" value="Daily Task" aria-invalid="true" required>
    </div>
  </div>
  <div class="dialog-footer">
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-dismiss="dialog"><span>Batal</span></button>
    <button type="button" class="xui-button btn-solid theme-primary"><span>Buat board</span></button>
  </div>
</dialog>

<dialog class="dialog dialog-sm xui-modal" id="modalContohHapus" aria-labelledby="modalContohHapusJudul" aria-busy="true">
  <div class="dialog-header">
    <h2 class="dialog-title" id="modalContohHapusJudul">Hapus board ini?</h2>
    <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Tutup"></button>
  </div>
  <div class="dialog-body">
    <p class="mb-0">Semua tugas di dalam board ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
  </div>
  <div class="dialog-footer">
    <span class="xui-modal-busy" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memproses</span></span>
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-dismiss="dialog"><span>Batal</span></button>
    <button type="button" class="xui-button btn-solid theme-danger" disabled aria-busy="true"><span>Hapus</span></button>
  </div>
</dialog>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Button, Input, Modal } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [buka, setBuka] = useState(false);
  const [nama, setNama] = useState('');
  return (
    <>
      <Button onClick={() => setBuka(true)}>Board baru</Button>
      <Modal
        open={buka}
        onClose={() => setBuka(false)}
        title="Board baru"
        description="Board mengelompokkan tugas satu tim."
        footer={
          <>
            <Button variant="secondary" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={() => setBuka(false)}>Buat board</Button>
          </>
        }
      >
        <Input label="Nama board" required value={nama} onChange={(event) => setNama(event.target.value)} />
      </Modal>
    </>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `open` | `boolean` | wajib | Modal terbuka jika `true`. |
| `onClose` | `() => void` | wajib | Dipanggil saat pengguna menutup. |
| `title` | `ReactNode` | wajib | Judul. |
| `description` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Lebar. |
| `footer` | `ReactNode` | tidak ada | Tombol di kaki. |
| `error` | `ReactNode` | tidak ada | Pesan error di atas isi. |
| `loading` | `boolean` | `false` | Tanda proses, mengunci tombol tutup. |
| `dismissible` | `boolean` | `true` | Boleh ditutup dengan Esc dan klik di luar. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | tidak ada | Isi. |

Komponen React memakai fungsi bawaan browser `showModal()` dan `close()` pada elemen `<dialog>`. Tidak perlu JavaScript Bootstrap.

#### Aksesibilitas

- Elemen `<dialog>` yang dibuka sebagai Modal otomatis mengurung fokus dan mengembalikan fokus ke tombol pembuka saat ditutup.
- Judul terhubung lewat `aria-labelledby`. Keterangan terhubung lewat `aria-describedby`.
- Tombol Esc menutup Modal, kecuali varian static atau saat loading.
- Tombol tutup punya `aria-label="Tutup"`.
- Tombol yang paling aman, misalnya "Batal", ditulis lebih dulu sehingga mendapat fokus pertama.

#### Contoh benar dan salah

Benar: judul berupa pertanyaan yang jelas dan tombol menyebut aksinya.

```tsx
<Modal open={buka} onClose={tutup} title="Hapus board ini?" footer={<Button variant="danger">Hapus</Button>}>
  Semua tugas di dalam board ikut terhapus.
</Modal>
```

Salah: struktur Modal Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="modal fade" id="hapus">
  <div class="modal-dialog"><div class="modal-content">Yakin?</div></div>
</div>
```
<!-- salah:selesai -->

### Table

Status: stable. Versi: 1.1.0. React: `<Table>`. Sumber: `components/table`.

#### Kegunaan

Table menampilkan banyak data dalam baris dan kolom supaya mudah dibandingkan. Contohnya daftar pengguna, daftar tiket, dan daftar tugas.

#### Kapan dipakai

- Data punya beberapa kolom yang sama untuk setiap baris.
- Pengguna perlu membandingkan, mengurutkan, atau memilih baris.

#### Kapan tidak dipakai

- Hanya satu atau dua informasi per data. Pakai daftar atau Card.
- Mengatur tata letak halaman. Pakai grid Bootstrap 6.
- Layar sangat sempit dengan banyak kolom. Pertimbangkan daftar Card.

#### Anatomi

1. Pembungkus: `div.xui-table-wrap`. Memberi garis tepi, sudut membulat, dan gulir mendatar di layar sempit.
2. Tabel: `table.table.xui-table`. Tambah `table-hover` jika baris bereaksi terhadap kursor.
3. Judul: `caption`. Wajib ada. Boleh disembunyikan dengan `visually-hidden`.
4. Kepala: `thead > tr > th[scope="col"]`. Huruf besar kecil berwarna abu-abu.
5. Tombol urut (opsional): `button.xui-table-sort` di dalam `th`.
6. Baris: `tbody > tr > td`.
7. Pesan: `td.xui-table-message` selebar tabel untuk keadaan kosong atau error.

Class bantu untuk isi sel:

| Class | Kegunaan |
| --- | --- |
| `xui-table-user` | Avatar di kiri, nama `xui-table-user-name` dan keterangan `xui-table-user-text` di kanan. |
| `xui-table-actions` | Kelompok tombol aksi di ujung kanan baris. |
| `xui-table-code` | Teks huruf mono, misalnya username atau nomor tiket. Tambah `xui-table-code-accent` untuk warna jingga atau `xui-table-code-info` untuk warna biru. |
| `xui-table-check` | Kolom sempit untuk kotak centang. |
| `xui-table-caution` | Dipasang pada `table`. Kepala tabel merah muda, untuk tabel di dalam panel tindak lanjut. |
| `xui-table-wrap-flush` | Dipasang pada pembungkus. Menghapus garis tepi dan sudut, untuk tabel yang menempel di dalam Card. |

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `table xui-table` | Tabel baca saja. |
| hover | tambah `table-hover` | Baris bisa diklik atau perlu mudah diikuti mata. |

#### Ukuran

| Ukuran | Class | Tinggi baris |
| --- | --- | --- |
| md | tanpa class tambahan | Sekitar 52px, sama dengan screenshot. Jarak sel `--xui-space-5`. |
| sm | `table-sm` | Rapat. Jarak sel `--xui-space-3` dan `--xui-space-4`. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris berlatar `--xui-bg-surface` dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Latar baris `--xui-bg-subtle`. | Class `table-hover` lalu arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada baris yang bisa diklik dan pada tombol urut. | Tekan Tab. |
| active | Baris terpilih berlatar `--xui-primary-subtle`. | Atribut `aria-selected="true"` atau prop `selectedKey`. |
| disabled | Teks baris `--xui-text-muted`, tidak bisa diklik. | Class `xui-table-row-disabled` atau prop `isRowDisabled`. |
| loading | Tiga baris kerangka. `aria-busy="true"` pada tabel. | Prop `loading`. |
| error | Satu sel pesan selebar tabel dengan `role="alert"`. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <div class="xui-table-wrap xui-table-wrap-flush">
    <table class="table xui-table">
      <caption class="visually-hidden">Anggota tim</caption>
      <thead>
        <tr>
          <th scope="col">Pengguna</th>
          <th scope="col">Username</th>
          <th scope="col">Role</th>
          <th scope="col">Login</th>
          <th scope="col">Status</th>
          <th scope="col">Masuk terakhir</th>
          <th scope="col"><span class="visually-hidden">Aksi</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><div class="xui-table-user"><span class="avatar xui-avatar" aria-hidden="true">AA</span><span><span class="xui-table-user-name">Abdillah Azmi</span><span class="xui-table-user-text">abdillah.azmi@dps.globalxtreme.net</span></span></div></td>
          <td class="xui-table-code">12410891</td>
          <td><span class="badge xui-badge xui-badge-pill badge-lg badge-outline theme-secondary">Editor</span></td>
          <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span></td>
          <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Aktif</span></td>
          <td class="xui-text-muted">20 Nov 2026, 15.45</td>
          <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Ubah Abdillah Azmi"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Abdillah Azmi"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
        </tr>
        <tr>
          <td><div class="xui-table-user"><span class="avatar xui-avatar" aria-hidden="true">HR</span><span><span class="xui-table-user-name">Hisyam Rahmawan Suharno</span><span class="xui-table-user-text">hisyam@globalxtreme.net</span></span></div></td>
          <td class="xui-table-code">17001285</td>
          <td><span class="badge xui-badge xui-badge-pill badge-lg theme-primary">Super Admin</span></td>
          <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span></td>
          <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Aktif</span></td>
          <td class="xui-text-muted">26 Nov 2026, 12.44</td>
          <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Ubah Hisyam Rahmawan Suharno"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Hisyam Rahmawan Suharno"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="xui-table-wrap">
    <table class="table table-hover xui-table">
      <caption class="visually-hidden">Daftar pengguna</caption>
      <thead>
        <tr>
          <th scope="col" aria-sort="ascending"><button type="button" class="xui-table-sort">Nama<i class="bi bi-arrow-up" aria-hidden="true"></i></button></th>
          <th scope="col">Role</th>
          <th scope="col">Status</th>
          <th scope="col" class="text-end" aria-sort="none"><button type="button" class="xui-table-sort">Tugas<i class="bi bi-arrow-down-up" aria-hidden="true"></i></button></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Arbianto Mauday</td>
          <td>Super Admin</td>
          <td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-success">Aktif</span></td>
          <td class="text-end">24</td>
        </tr>
        <tr aria-selected="true">
          <td>Dewi Lestari</td>
          <td>Project Manager</td>
          <td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-success">Aktif</span></td>
          <td class="text-end">12</td>
        </tr>
        <tr class="xui-table-row-disabled" aria-disabled="true">
          <td>Komang Adi</td>
          <td>Engineer</td>
          <td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-secondary">Nonaktif</span></td>
          <td class="text-end">0</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="xui-table-wrap">
    <table class="table xui-table table-sm" aria-busy="true">
      <caption class="visually-hidden">Daftar pengguna, sedang dimuat</caption>
      <thead>
        <tr><th scope="col">Nama</th><th scope="col">Role</th><th scope="col">Status</th></tr>
      </thead>
      <tbody>
        <tr class="placeholder-glow"><td><span class="placeholder w-75"></span></td><td><span class="placeholder w-75"></span></td><td><span class="placeholder w-75"></span></td></tr>
        <tr class="placeholder-glow"><td><span class="placeholder w-75"></span></td><td><span class="placeholder w-75"></span></td><td><span class="placeholder w-75"></span></td></tr>
      </tbody>
    </table>
  </div>

  <div class="xui-table-wrap">
    <table class="table xui-table">
      <caption class="visually-hidden">Daftar pengguna, gagal dimuat</caption>
      <thead>
        <tr><th scope="col">Nama</th><th scope="col">Role</th><th scope="col">Status</th></tr>
      </thead>
      <tbody>
        <tr><td colspan="3" class="xui-table-message" role="alert">Data gagal dimuat. Coba muat ulang halaman.</td></tr>
      </tbody>
    </table>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Badge, Table } from '@globalxtreme/dot-ui';
import type { TableColumn, TableSort } from '@globalxtreme/dot-ui';

type Pengguna = { id: string; nama: string; role: string; aktif: boolean; tugas: number };

const DATA: Pengguna[] = [
  { id: 'u1', nama: 'Arbianto Mauday', role: 'Super Admin', aktif: true, tugas: 24 },
  { id: 'u2', nama: 'Dewi Lestari', role: 'Project Manager', aktif: true, tugas: 12 },
  { id: 'u3', nama: 'Komang Adi', role: 'Engineer', aktif: false, tugas: 0 },
];

const KOLOM: TableColumn<Pengguna>[] = [
  { key: 'nama', header: 'Nama', sortable: true },
  { key: 'role', header: 'Role' },
  { key: 'aktif', header: 'Status', render: (baris) => <Badge tone={baris.aktif ? 'success' : 'neutral'} pill dot>{baris.aktif ? 'Aktif' : 'Nonaktif'}</Badge> },
  { key: 'tugas', header: 'Tugas', align: 'end', sortable: true },
];

export function Contoh() {
  const [urut, setUrut] = useState<TableSort>({ key: 'nama', direction: 'asc' });
  const arah = urut.direction === 'asc' ? 1 : -1;
  const baris = [...DATA].sort((a, b) => (urut.key === 'tugas' ? (a.tugas - b.tugas) * arah : a.nama.localeCompare(b.nama) * arah));
  return (
    <Table
      caption="Daftar pengguna"
      columns={KOLOM}
      rows={baris}
      rowKey={(pengguna) => pengguna.id}
      sort={urut}
      onSortChange={setUrut}
      isRowDisabled={(pengguna) => !pengguna.aktif}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `caption` | `string` | wajib | Judul tabel untuk pembaca layar. |
| `showCaption` | `boolean` | `false` | Menampilkan judul di atas tabel. |
| `columns` | `TableColumn<T>[]` | wajib | Daftar kolom. |
| `rows` | `T[]` | wajib | Data baris. |
| `rowKey` | `(row: T) => string` | wajib | Kunci unik baris. |
| `size` | `'sm' \| 'md'` | `'md'` | Kerapatan. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada data.'` | Isi saat data kosong. Bisa diisi Empty State. |
| `sort` | `TableSort` | tidak ada | Urutan saat ini. |
| `onSortChange` | `(sort: TableSort) => void` | tidak ada | Dipanggil saat kepala kolom diklik. |
| `onRowClick` | `(row: T) => void` | tidak ada | Membuat baris bisa diklik. |
| `selectedKey` | `string` | tidak ada | Kunci baris terpilih. |
| `isRowDisabled` | `(row: T) => boolean` | tidak ada | Baris redup. |
| `caution` | `boolean` | `false` | Kepala tabel merah muda. |
| `flush` | `boolean` | `false` | Tanpa garis tepi dan sudut. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Isi `TableColumn<T>`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `key` | `string` | wajib | Kunci kolom. |
| `header` | `ReactNode` | wajib | Teks kepala kolom. |
| `render` | `(row: T) => ReactNode` | tidak ada | Isi sel buatan sendiri. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Perataan. Angka memakai `end`. |
| `sortable` | `boolean` | `false` | Kolom bisa diurutkan. |
| `className` | `string` | tidak ada | Class tambahan pada sel kolom ini. |

Komponen ini tidak mengurutkan data sendiri. Urutkan data di kode pemanggil atau di server, lalu kirim hasilnya lewat `rows`.

#### Aksesibilitas

- `caption` wajib supaya pembaca layar menyebut nama tabel.
- Setiap `th` punya `scope="col"`.
- Kolom yang bisa diurutkan memakai `aria-sort` dengan nilai `ascending`, `descending`, atau `none`.
- Baris yang bisa diklik mendapat `tabindex="0"` dan merespons tombol Enter.
- Status di dalam sel tetap ditulis sebagai teks, bukan warna saja.

#### Contoh benar dan salah

Benar: angka rata kanan dan status memakai Badge.

```tsx
<Table caption="Daftar tiket" columns={kolom} rows={tiket} rowKey={(t) => t.id} />
```

Salah: tabel tanpa `caption`, tanpa `scope`, dan memakai class warna Bootstrap 5.

<!-- salah:mulai -->
```html
<table class="table table-striped table-dark">
  <tr><td>Nama</td><td>Role</td></tr>
</table>
```
<!-- salah:selesai -->

### Badge

Status: stable. Versi: 1.1.0. React: `<Badge>`. Sumber: `components/badge`.

#### Kegunaan

Badge adalah label kecil. Badge memberi tahu status sebuah data, misalnya "Selesai" atau "Terlambat", atau menampilkan jumlah, misalnya jumlah notifikasi.

#### Kapan dipakai

- Status di baris tabel atau di kepala card.
- Jumlah kecil di samping menu, misalnya "3" pesan baru.
- Penanda singkat seperti "Baru" atau "Beta".

#### Kapan tidak dipakai

- Pesan yang perlu dibaca lengkap. Pakai Alert.
- Sesuatu yang bisa diklik untuk menyaring data. Pakai Chip Filter.
- Kalimat panjang. Badge maksimal dua atau tiga kata.

#### Anatomi

1. Wadah: `span.badge.xui-badge` ditambah class tampilan dan class `theme-*`.
2. Titik status (opsional): class `xui-badge-dot`.
3. Teks: satu sampai tiga kata.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| subtle | `badge-subtle theme-*` | Pilihan utama. Latar tipis, teks berwarna. |
| solid | `theme-*` saja | Jumlah atau penanda yang harus menonjol. |
| outline | `badge-outline theme-*` | Penanda sekunder di atas latar berwarna. |
| pill | tambah `xui-badge-pill` | Status dengan titik, seperti "Aktif". |

Makna warna: `theme-secondary` netral, `theme-primary` merek, `theme-success` berhasil, `theme-danger` gagal atau terlambat, `theme-warning` perlu perhatian, `theme-info` informasi.

Tambahan dari screenshot:

| Tambahan | Class | Contoh |
| --- | --- | --- |
| pil | `xui-badge-pill` | "Active", "OIDC", "Super Admin". |
| huruf besar | `xui-badge-caps` dengan `badge-subtle` | "IN PROGRESS", "URGENT FOLLOW-UP". |
| kode | `xui-badge-code` | "service_incident". |
| garis tipis | `badge-outline theme-secondary` | Role "Editor". |

#### Ukuran

| Ukuran | Class | Ukuran teks |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-font-size-xs` (12px) |
| lg | `badge-lg` | Mengikuti Bootstrap 6, sedikit lebih besar. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Warna sesuai class `theme-*`. | Tidak perlu apa pun. |
| hover | Tidak berubah. Badge bukan elemen interaktif. | Tidak ada. |
| focus | Tidak menerima fokus. | Tidak ada. |
| active | Tidak berubah. | Tidak ada. |
| disabled | Redup dengan `--xui-opacity-disabled`. Dipakai untuk data yang diarsipkan. | Class `xui-badge-disabled` atau prop `disabled`. |
| loading | Spinner kecil di depan teks. `aria-busy="true"`. | Prop `loading`. |
| error | Pakai warna `theme-danger` dengan teks yang menjelaskan, misalnya "Gagal". | Prop `tone="danger"`. |

#### Kode HTML

```html
<div class="vstack gap-4">
  <div class="hstack gap-2 flex-wrap">
    <span class="badge xui-badge badge-subtle theme-secondary">Draft</span>
    <span class="badge xui-badge badge-subtle theme-primary">Baru</span>
    <span class="badge xui-badge badge-subtle theme-success">Selesai</span>
    <span class="badge xui-badge badge-subtle theme-danger">Terlambat</span>
    <span class="badge xui-badge badge-subtle theme-warning">Berisiko</span>
    <span class="badge xui-badge badge-subtle theme-info">Sedang dikerjakan</span>
  </div>
  <div class="hstack gap-2 flex-wrap">
    <span class="badge xui-badge theme-primary">Solid</span>
    <span class="badge xui-badge theme-danger">3</span>
    <span class="badge xui-badge badge-outline theme-secondary">Outline</span>
    <span class="badge xui-badge badge-outline theme-info">Outline info</span>
  </div>
  <div class="hstack gap-2 flex-wrap">
    <span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-success">Aktif</span>
    <span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-secondary">Nonaktif</span>
    <span class="badge xui-badge xui-badge-pill badge-lg badge-subtle theme-warning">Ukuran lg</span>
    <span class="badge xui-badge badge-subtle theme-info" aria-busy="true"><span class="spinner-border spinner-sm" aria-hidden="true"></span>Menyinkronkan</span>
    <span class="badge xui-badge xui-badge-disabled badge-subtle theme-secondary">Diarsipkan</span>
  </div>
  <div class="hstack gap-2 flex-wrap align-items-center">
    <span class="badge xui-badge xui-badge-pill badge-lg badge-outline theme-secondary">Editor</span>
    <span class="badge xui-badge xui-badge-pill theme-primary">Super Admin</span>
    <span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span>
    <span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Active</span>
    <span class="badge xui-badge theme-danger">Complaint</span>
    <span class="badge xui-badge theme-success">Active</span>
    <span class="badge xui-badge xui-badge-code">service_incident</span>
    <span class="badge xui-badge xui-badge-caps badge-subtle theme-primary">In progress</span>
    <span class="badge xui-badge xui-badge-caps badge-subtle theme-danger">Urgent follow-up</span>
  </div>
</div>
```

#### Kode React

```tsx
import { Badge } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-2">
      <Badge tone="success" pill dot>Aktif</Badge>
      <Badge tone="danger">Terlambat</Badge>
      <Badge tone="primary" appearance="solid">Baru</Badge>
    </div>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'` | `'neutral'` | Makna warna. |
| `appearance` | `'subtle' \| 'solid' \| 'outline'` | `'subtle'` | Gaya tampilan. |
| `size` | `'md' \| 'lg'` | `'md'` | Ukuran. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `dot` | `boolean` | `false` | Titik warna di depan teks. |
| `loading` | `boolean` | `false` | Menampilkan spinner. |
| `disabled` | `boolean` | `false` | Meredupkan badge. |
| `children` | `ReactNode` | wajib | Teks badge. |

#### Aksesibilitas

- Keyboard: Badge hanya teks, jadi tidak menerima fokus. Jika Badge berada di dalam tombol, ikuti aturan keyboard tombol.
- Arti status harus ada di teks, bukan hanya di warna. Tulis "Terlambat", jangan hanya kotak merah.
- Badge berisi angka perlu konteks untuk pembaca layar. Tambahkan teks tersembunyi, misalnya `<span class="visually-hidden">pesan baru</span>`.
- Pasangan warna teks dan latar varian subtle sudah lolos kontras 4,5:1.

#### Contoh benar dan salah

Benar: teks menjelaskan status.

```tsx
<Badge tone="warning">Berisiko</Badge>
```

Salah: class warna Bootstrap 5 dan badge tanpa teks.

<!-- salah:mulai -->
```html
<span class="badge bg-warning"></span>
```
<!-- salah:selesai -->

### Alert

Status: stable. Versi: 1.1.0. React: `<Alert>`. Sumber: `components/alert`.

#### Kegunaan

Alert adalah kotak pesan berwarna di dalam halaman. Alert memberi tahu hal penting yang berhubungan dengan isi di dekatnya, misalnya form gagal disimpan.

#### Kapan dipakai

- Hasil sebuah aksi yang harus tetap terlihat, misalnya daftar kesalahan form.
- Peringatan yang berlaku untuk seluruh halaman atau satu bagian.
- Informasi yang perlu dibaca sebelum melanjutkan.

#### Kapan tidak dipakai

- Konfirmasi singkat yang boleh hilang sendiri, misalnya "Tersimpan". Pakai Toast.
- Kesalahan satu field. Pakai prop `error` pada Input atau Select.
- Meminta keputusan pengguna. Pakai Modal.

#### Anatomi

1. Wadah: `div.alert.xui-alert` ditambah class `theme-*`.
2. Ikon: `i.bi.xui-alert-icon`. Ikon berbeda untuk setiap makna.
3. Isi: `div.xui-alert-content` berisi judul `p.xui-alert-title` (opsional), teks `div.xui-alert-text`, dan tombol `div.xui-alert-actions` (opsional).
4. Tombol tutup (opsional): `button.btn-close`.

Panel tindak lanjut (komponen `AlertPanel`):

1. Wadah: `section.xui-alert-panel`. Tambah `xui-alert-panel-warning` untuk warna peringatan.
2. Kepala: `div.xui-alert-panel-head` berisi judul `h3.xui-alert-panel-title` dan tombol `div.xui-alert-panel-actions`.
3. Isi: `div.xui-alert-panel-body`, biasanya Table dengan class `xui-table-caution`.

Zona bahaya (komponen `DangerZone`):

1. Wadah: `section.xui-danger-zone` dengan judul `h3.xui-danger-zone-title`.
2. Daftar: `div.xui-danger-zone-list`.
3. Aksi: `button.xui-danger-zone-action` berisi ikon `span.xui-danger-zone-icon`, nama `span.xui-danger-zone-name`, dan keterangan `span.xui-danger-zone-desc`. Aksi yang menghapus data memakai `xui-danger-zone-icon-danger` dan `xui-danger-zone-name-danger`.

#### Varian

| Varian | Class | Ikon | Kapan dipakai |
| --- | --- | --- | --- |
| info | `theme-info` | `bi-info-circle-fill` | Informasi netral. |
| success | `theme-success` | `bi-check-circle-fill` | Aksi berhasil. |
| warning | `theme-warning` | `bi-exclamation-triangle-fill` | Perlu perhatian, belum gagal. |
| danger | `theme-danger` | `bi-x-octagon-fill` | Gagal atau berbahaya. |
| note | `xui-alert-note` | `bi-lightbulb` | Tips di dalam panduan. Kotak krem. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran saja. Lebar mengikuti wadah. Jarak dalam `--xui-space-4` dan `--xui-space-5`. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar tipis dan garis tepi sesuai `theme-*`. | Tidak perlu apa pun. |
| hover | Alert tidak berubah. Tombol tutup menjadi lebih jelas. | Arahkan kursor ke tombol tutup. |
| focus | Cincin fokus pada tombol tutup atau tombol aksi. | Tekan Tab. |
| active | Tombol tutup ditekan, alert hilang. | Klik tombol tutup. |
| disabled | Tidak ada. Alert yang tidak relevan dihapus dari halaman. | Jangan render alert. |
| loading | Ikon diganti spinner. `aria-busy="true"`. | Prop `loading`. |
| error | Varian danger dengan `role="alert"`. | Prop `tone="danger"`. |

#### Kode HTML

```html
<div class="vstack gap-4">
  <div class="alert xui-alert theme-info" role="status">
    <i class="bi bi-info-circle-fill xui-alert-icon" aria-hidden="true"></i>
    <div class="xui-alert-content">
      <p class="xui-alert-title">Pemeliharaan terjadwal</p>
      <div class="xui-alert-text">Sistem tidak bisa diakses pada Sabtu pukul 22.00 sampai 23.00 WITA.</div>
    </div>
  </div>
  <div class="alert xui-alert theme-success" role="status">
    <i class="bi bi-check-circle-fill xui-alert-icon" aria-hidden="true"></i>
    <div class="xui-alert-content">
      <div class="xui-alert-text">Perubahan profil sudah disimpan.</div>
    </div>
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup pesan"></button>
  </div>
  <div class="alert xui-alert theme-warning" role="alert">
    <i class="bi bi-exclamation-triangle-fill xui-alert-icon" aria-hidden="true"></i>
    <div class="xui-alert-content">
      <p class="xui-alert-title">3 tugas melewati tenggat</p>
      <div class="xui-alert-text">Periksa tugas yang berisiko sebelum rapat mingguan.</div>
      <div class="xui-alert-actions">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Lihat tugas</span></button>
      </div>
    </div>
  </div>
  <div class="alert xui-alert theme-danger" role="alert">
    <i class="bi bi-x-octagon-fill xui-alert-icon" aria-hidden="true"></i>
    <div class="xui-alert-content">
      <p class="xui-alert-title">Gagal menyimpan</p>
      <div class="xui-alert-text">Koneksi terputus. Data belum tersimpan. Coba lagi.</div>
    </div>
  </div>
  <div class="alert xui-alert theme-info" role="status" aria-busy="true">
    <span class="spinner-border spinner-sm xui-alert-icon" aria-hidden="true"></span>
    <div class="xui-alert-content">
      <div class="xui-alert-text">Sedang mengimpor 120 data pelanggan.</div>
    </div>
  </div>
  <div class="alert xui-alert xui-alert-note" role="note">
    <i class="bi bi-lightbulb xui-alert-icon" aria-hidden="true"></i>
    <div class="xui-alert-content">
      <div class="xui-alert-text"><strong>Tips.</strong> Tekan Ctrl K untuk mencari tugas dari halaman mana pun.</div>
    </div>
  </div>

  <section class="xui-alert-panel" aria-labelledby="alertContohPanelJudul">
    <div class="xui-alert-panel-head">
      <h3 class="xui-alert-panel-title" id="alertContohPanelJudul"><i class="bi bi-bell" aria-hidden="true"></i><span>1 Perlu tindak lanjut</span></h3>
      <div class="xui-alert-panel-actions">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm xui-button-pill"><i class="bi bi-volume-up" aria-hidden="true"></i><span>Suara aktif</span></button>
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm xui-button-pill"><span>Semua tindak lanjut</span></button>
      </div>
    </div>
    <div class="xui-alert-panel-body">
      <table class="table xui-table xui-table-caution mb-0">
        <thead>
          <tr><th scope="col">Tiket</th><th scope="col">Pelanggan</th><th scope="col">Status</th><th scope="col">Terakhir diubah</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="xui-table-code">CS-20261212-0007</code></td>
            <td>Putu Ayu</td>
            <td><span class="badge xui-badge xui-badge-caps badge-subtle theme-danger">Tindak lanjut segera</span></td>
            <td>2 jam lalu</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="xui-danger-zone" aria-labelledby="alertContohZonaJudul">
    <h3 class="xui-danger-zone-title" id="alertContohZonaJudul">Zona bahaya</h3>
    <div class="xui-danger-zone-list">
      <button type="button" class="xui-danger-zone-action">
        <span class="xui-danger-zone-icon" aria-hidden="true"><i class="bi bi-archive"></i></span>
        <span class="xui-danger-zone-text">
          <span class="xui-danger-zone-name">Arsipkan board</span>
          <span class="xui-danger-zone-desc">Sembunyikan dari daftar. Bisa dipulihkan.</span>
        </span>
      </button>
      <button type="button" class="xui-danger-zone-action">
        <span class="xui-danger-zone-icon xui-danger-zone-icon-danger" aria-hidden="true"><i class="bi bi-trash3"></i></span>
        <span class="xui-danger-zone-text">
          <span class="xui-danger-zone-name xui-danger-zone-name-danger">Hapus board</span>
          <span class="xui-danger-zone-desc">Pindahkan ke tempat sampah.</span>
        </span>
      </button>
    </div>
  </section>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Alert, Button } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [tampil, setTampil] = useState(true);
  if (!tampil) return null;
  return (
    <Alert
      tone="warning"
      title="3 tugas melewati tenggat"
      actions={<Button variant="secondary" size="sm">Lihat tugas</Button>}
      onDismiss={() => setTampil(false)}
    >
      Periksa tugas yang berisiko sebelum rapat mingguan.
    </Alert>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'note'` | `'info'` | Makna pesan. |
| `title` | `ReactNode` | tidak ada | Judul tebal. |
| `actions` | `ReactNode` | tidak ada | Tombol di bawah pesan. |
| `onDismiss` | `() => void` | tidak ada | Memunculkan tombol tutup. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `children` | `ReactNode` | tidak ada | Isi pesan. |

Props `AlertPanel`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Judul panel. |
| `icon` | `string` | `'bell'` | Nama ikon tanpa awalan `bi-`. |
| `tone` | `'danger' \| 'warning'` | `'danger'` | Warna garis dan judul. |
| `actions` | `ReactNode` | tidak ada | Tombol di kanan judul. |
| `children` | `ReactNode` | tidak ada | Isi panel. |
| `className` | `string` | tidak ada | Class tambahan. |

Props `DangerZone`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `'Zona bahaya'` | Judul kelompok. |
| `actions` | `DangerZoneAction[]` | wajib | Daftar aksi. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `DangerZoneAction`: `id: string`, `label: string`, `icon: string`, `description?: string`, `destructive?: boolean`, `disabled?: boolean`, `onClick?: () => void`.

Contoh pemakaian keduanya:

```tsx
import { AlertPanel, Button, DangerZone } from '@globalxtreme/dot-ui';

export function ContohPanel() {
  return (
    <>
      <AlertPanel title="1 Perlu tindak lanjut" actions={<Button variant="secondary" size="sm">Semua tindak lanjut</Button>}>
        <p className="p-4 mb-0">Tiket CS-20261212-0007 belum dibalas selama 2 jam.</p>
      </AlertPanel>
      <DangerZone
        actions={[
          { id: 'arsip', label: 'Arsipkan board', description: 'Sembunyikan dari daftar. Bisa dipulihkan.', icon: 'archive' },
          { id: 'hapus', label: 'Hapus board', description: 'Pindahkan ke tempat sampah.', icon: 'trash3', destructive: true },
        ]}
      />
    </>
  );
}
```

#### Aksesibilitas

- Keyboard: Alert tidak menerima fokus. Tombol tutup dan tombol aksi di dalamnya dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian info dan success memakai `role="status"`. Pembaca layar membacakannya saat ada jeda.
- Varian warning dan danger memakai `role="alert"`. Pembaca layar membacakannya segera.
- Ikon diberi `aria-hidden="true"` karena maknanya sudah ada di teks.
- Tombol tutup punya `aria-label="Tutup pesan"`.

#### Contoh benar dan salah

Benar: pesan menjelaskan apa yang terjadi dan apa yang harus dilakukan.

```tsx
<Alert tone="danger" title="Gagal menyimpan">Koneksi terputus. Coba lagi.</Alert>
```

Salah: class warna Bootstrap 5 dan pesan tanpa penjelasan.

<!-- salah:mulai -->
```html
<div class="alert alert-danger alert-dismissible">Error!</div>
```
<!-- salah:selesai -->

### Toast

Status: stable. Versi: 1.0.0. React: `<Toast>`. Sumber: `components/toast`.

#### Kegunaan

Toast adalah pemberitahuan kecil yang muncul di sudut kanan bawah layar lalu hilang sendiri. Toast memberi tahu hasil sebuah aksi tanpa mengganggu pekerjaan pengguna.

#### Kapan dipakai

- Konfirmasi singkat setelah aksi, misalnya "Perubahan disimpan".
- Hasil proses di latar belakang, misalnya ekspor selesai.
- Aksi yang bisa dibatalkan, dengan tombol "Urungkan".

#### Kapan tidak dipakai

- Pesan yang harus tetap terlihat sampai diperbaiki. Pakai Alert.
- Kesalahan pada field form. Pakai prop `error` pada kontrol form.
- Meminta keputusan. Pakai Modal.

#### Anatomi

1. Wadah tumpukan: `div.toast-container.xui-toast-container.position-fixed.bottom-0.end-0.p-3`. Hanya satu per halaman.
2. Kotak: `div.toast.xui-toast`. Class `show` membuatnya terlihat.
3. Isi: `div.toast-body` berisi ikon `xui-toast-icon`, teks `xui-toast-content`, dan tombol tutup `btn-close`.
4. Judul: `p.xui-toast-title`. Keterangan (opsional): `div.xui-toast-text`.
5. Aksi (opsional): `div.xui-toast-action` berisi satu Button kecil.

#### Varian

| Varian | Class | Ikon | Kapan dipakai |
| --- | --- | --- | --- |
| info | tanpa class tambahan | `bi-info-circle-fill` | Informasi netral. |
| success | `xui-toast-success` | `bi-check-circle-fill` | Aksi berhasil. |
| warning | `xui-toast-warning` | `bi-exclamation-triangle-fill` | Perlu perhatian. |
| danger | `xui-toast-danger` | `bi-x-octagon-fill` | Aksi gagal. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar maksimal `--xui-size-form` (416px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tersembunyi. | Tidak perlu apa pun. |
| hover | Tombol tutup dan tombol aksi mengikuti state hover masing-masing. | Arahkan kursor. |
| focus | Cincin fokus pada tombol tutup atau tombol aksi. Toast tidak merebut fokus saat muncul. | Tekan Tab. |
| active | Terlihat dengan class `show`, lalu hilang setelah 5 detik. | `toast.show({ title: 'Tersimpan' })` di React, atau `Toast.getOrCreateInstance(elemen).show()` di HTML. |
| disabled | Tidak ada. Toast yang tidak perlu tidak ditampilkan. | Jangan panggil `show`. |
| loading | Ikon diganti spinner. `aria-busy="true"`. Beri `duration: 0` supaya tidak hilang sebelum proses selesai. | Opsi `loading`. |
| error | Varian danger dengan `role="alert"`. | Opsi `tone: 'danger'`. |

#### Kode HTML

Contoh di bawah menampilkan toast dalam keadaan terlihat supaya mudah dipelajari.

```html
<div class="vstack gap-4">
  <div class="toast show xui-toast xui-toast-success" role="status" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-check-circle-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content">
        <p class="xui-toast-title">Perubahan disimpan</p>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
  <div class="toast show xui-toast" role="status" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-info-circle-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content">
        <p class="xui-toast-title">Tugas dipindahkan ke Selesai</p>
        <div class="xui-toast-text">Daily Task, 1 tugas.</div>
        <div class="xui-toast-action">
          <button type="button" class="xui-button btn-text theme-secondary btn-sm"><span>Urungkan</span></button>
        </div>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
  <div class="toast show xui-toast xui-toast-warning" role="alert" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-exclamation-triangle-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content">
        <p class="xui-toast-title">Sesi berakhir 5 menit lagi</p>
        <div class="xui-toast-text">Simpan pekerjaan Anda.</div>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
  <div class="toast show xui-toast xui-toast-danger" role="alert" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-x-octagon-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content">
        <p class="xui-toast-title">Gagal mengunggah berkas</p>
        <div class="xui-toast-text">Ukuran berkas lebih dari 10 MB.</div>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
  <div class="toast show xui-toast" role="status" aria-atomic="true" aria-busy="true">
    <div class="toast-body">
      <span class="spinner-border spinner-sm xui-toast-icon" aria-hidden="true"></span>
      <div class="xui-toast-content">
        <p class="xui-toast-title">Mengekspor 240 baris</p>
      </div>
    </div>
  </div>
</div>
```

Di halaman sungguhan, taruh toast tanpa class `show` di dalam wadah tumpukan. Lalu tampilkan dengan JavaScript Bootstrap 6:

```html
<div class="toast-container xui-toast-container position-fixed bottom-0 end-0 p-3">
  <div class="toast xui-toast xui-toast-success" id="toastTersimpan" role="status" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-check-circle-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content"><p class="xui-toast-title">Perubahan disimpan</p></div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
</div>
<script type="module">
  import { Toast } from 'https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js';
  Toast.getOrCreateInstance(document.getElementById('toastTersimpan')).show();
</script>
```

#### Kode React

```tsx
import { Button, ToastProvider, useToast } from '@globalxtreme/dot-ui';

function TombolSimpan() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.show({ tone: 'success', title: 'Perubahan disimpan' })}>
      Simpan
    </Button>
  );
}

export function Contoh() {
  return (
    <ToastProvider>
      <TombolSimpan />
    </ToastProvider>
  );
}
```

#### Props

Opsi `toast.show(options)`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Makna pesan. |
| `title` | `ReactNode` | wajib | Kalimat utama. |
| `message` | `ReactNode` | tidak ada | Keterangan tambahan. |
| `action` | `ReactNode` | tidak ada | Satu tombol tindak lanjut. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `duration` | `number` | `5000` | Lama tampil dalam milidetik. `0` berarti tetap tampil. |

`toast.show` mengembalikan `id` bertipe `string`. Tutup lebih awal dengan `toast.dismiss(id)`.

`ToastProvider` menerima `children: ReactNode`. Pasang satu kali di akar aplikasi.

Komponen `Toast` (satu kotak, tanpa pewaktu) menerima `tone`, `title`, `children`, `action`, `onClose: () => void`, `loading`, dan `className`.

#### Aksesibilitas

- Keyboard: Toast tidak merebut fokus. Tombol tutup dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian info dan success memakai `role="status"`. Varian warning dan danger memakai `role="alert"`.
- `aria-atomic="true"` membuat pembaca layar membacakan seluruh isi toast.
- Toast tidak boleh menjadi satu-satunya tempat informasi penting, karena bisa hilang sebelum terbaca.
- Lama tampil minimal 5 detik. Tambah waktunya jika teks panjang atau ada tombol aksi.
- Tombol tutup punya `aria-label="Tutup pemberitahuan"`.

#### Contoh benar dan salah

Benar: kalimat pendek yang menyebut hasilnya.

```tsx
toast.show({ tone: 'success', title: 'Tiket ditutup', action: <Button variant="ghost" size="sm">Urungkan</Button> });
```

Salah: pesan error form yang panjang dimasukkan ke toast, sehingga hilang sebelum sempat diperbaiki.

<!-- salah:mulai -->
```tsx
toast.show({ tone: 'danger', title: 'Email salah, password kurang dari 8 karakter, nomor telepon kosong', duration: 2000 });
```
<!-- salah:selesai -->

### Tabs

Status: stable. Versi: 1.1.0. React: `<Tabs>`. Sumber: `components/tabs`.

#### Kegunaan

Tabs membagi isi satu halaman menjadi beberapa panel. Hanya satu panel yang terlihat. Pengguna berpindah panel dengan mengklik nama tab.

#### Kapan dipakai

- Isi satu halaman punya beberapa bagian setara, misalnya "Umum", "Role", dan "Log aktivitas" di Pengaturan Sistem.
- Mengganti cara melihat data yang sama, misalnya Tabel dan Kanban.

#### Kapan tidak dipakai

- Berpindah ke halaman lain. Pakai Navbar atau Sidebar.
- Langkah berurutan yang harus diselesaikan satu per satu. Pakai form bertahap.
- Lebih dari enam tab. Pakai Sidebar atau Select.

#### Anatomi

1. Daftar tab: `ul.nav.xui-tabs` ditambah `nav-underline` atau `nav-pills`, dengan `role="tablist"`.
2. Butir: `li.nav-item` dengan `role="presentation"`.
3. Tab: `button.nav-link` dengan `role="tab"`. Tab aktif memakai class `active`.
4. Wadah panel: `div.tab-content.xui-tabs-panels`.
5. Panel: `div.tab-pane` dengan `role="tabpanel"`. Panel aktif memakai class `active`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| underline | `nav-underline` | Pilihan utama. Garis bawah `--xui-primary` pada tab aktif. |
| pills | `nav-pills` | Pengganti tampilan yang ringkas, seperti Tabel dan Kanban. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Teks `--xui-font-size-md` (14px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Teks `--xui-text`. Varian underline menampilkan garis bawah `--xui-border-strong`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab, lalu tombol panah. |
| active | Teks `--xui-text` tebal. Garis bawah `--xui-primary` atau latar `--xui-bg-surface`. | Class `active` dan `aria-selected="true"`. |
| disabled | Teks `--xui-text-muted`, tidak bisa diklik. | Atribut `disabled`. |
| loading | Panel aktif berisi garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Panel aktif berisi Alert merah. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-7">
  <div>
    <ul class="nav nav-underline xui-tabs" role="tablist" aria-label="Pengaturan sistem">
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link active" id="tabsContohUmumTab" data-bs-toggle="tab" data-bs-target="#tabsContohUmum" role="tab" aria-controls="tabsContohUmum" aria-selected="true">Umum</button>
      </li>
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link" id="tabsContohRoleTab" data-bs-toggle="tab" data-bs-target="#tabsContohRole" role="tab" aria-controls="tabsContohRole" aria-selected="false">Role <span class="badge xui-badge badge-subtle theme-secondary">4</span></button>
      </li>
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link" id="tabsContohLogTab" data-bs-toggle="tab" data-bs-target="#tabsContohLog" role="tab" aria-controls="tabsContohLog" aria-selected="false">Log aktivitas</button>
      </li>
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link" role="tab" aria-selected="false" disabled>Tagihan</button>
      </li>
    </ul>
    <div class="tab-content xui-tabs-panels">
      <div class="tab-pane active" id="tabsContohUmum" role="tabpanel" aria-labelledby="tabsContohUmumTab" tabindex="0">Nama perusahaan, zona waktu, dan bahasa.</div>
      <div class="tab-pane" id="tabsContohRole" role="tabpanel" aria-labelledby="tabsContohRoleTab" tabindex="0" aria-busy="true">
        <div class="placeholder-glow" role="status">
          <span class="visually-hidden">Memuat</span>
          <span class="placeholder w-100"></span>
          <span class="placeholder w-75"></span>
        </div>
      </div>
      <div class="tab-pane" id="tabsContohLog" role="tabpanel" aria-labelledby="tabsContohLogTab" tabindex="0">
        <div class="alert theme-danger mb-0" role="alert">Log gagal dimuat. Coba lagi.</div>
      </div>
    </div>
  </div>

  <div>
    <ul class="nav nav-pills xui-tabs" role="tablist" aria-label="Tampilan board">
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link active" id="tabsContohTabelTab" data-bs-toggle="tab" data-bs-target="#tabsContohTabel" role="tab" aria-controls="tabsContohTabel" aria-selected="true"><i class="bi bi-table" aria-hidden="true"></i>Tabel</button>
      </li>
      <li class="nav-item" role="presentation">
        <button type="button" class="nav-link" id="tabsContohKanbanTab" data-bs-toggle="tab" data-bs-target="#tabsContohKanban" role="tab" aria-controls="tabsContohKanban" aria-selected="false"><i class="bi bi-kanban" aria-hidden="true"></i>Kanban</button>
      </li>
    </ul>
    <div class="tab-content xui-tabs-panels">
      <div class="tab-pane active" id="tabsContohTabel" role="tabpanel" aria-labelledby="tabsContohTabelTab" tabindex="0">Tugas ditampilkan sebagai tabel.</div>
      <div class="tab-pane" id="tabsContohKanban" role="tabpanel" aria-labelledby="tabsContohKanbanTab" tabindex="0">Tugas ditampilkan sebagai kolom kanban.</div>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Tabs } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [aktif, setAktif] = useState('umum');
  return (
    <Tabs
      label="Pengaturan sistem"
      value={aktif}
      onChange={setAktif}
      items={[
        { id: 'umum', label: 'Umum', content: <p>Nama perusahaan, zona waktu, dan bahasa.</p> },
        { id: 'role', label: 'Role', content: <p>Daftar role dan hak akses.</p> },
        { id: 'tagihan', label: 'Tagihan', content: <p>Belum tersedia.</p>, disabled: true },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok tab untuk pembaca layar. |
| `items` | `TabItem[]` | wajib | Daftar tab. |
| `value` | `string` | tidak ada | Tab aktif, jika dikendalikan dari luar. |
| `defaultValue` | `string` | tab pertama | Tab aktif pertama, jika tidak dikendalikan. |
| `onChange` | `(id: string) => void` | tidak ada | Dipanggil saat tab berganti. |
| `variant` | `'underline' \| 'pills'` | `'underline'` | Gaya. |
| `loading` | `boolean` | `false` | Kerangka di panel aktif. |
| `error` | `ReactNode` | tidak ada | Pesan error di panel aktif. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `TabItem`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `id` | `string` | wajib | Kunci unik. |
| `label` | `ReactNode` | wajib | Teks tab. |
| `content` | `ReactNode` | wajib | Isi panel. |
| `icon` | `ReactNode` | tidak ada | Ikon sebelum teks. |
| `badge` | `ReactNode` | tidak ada | Badge sesudah teks. |
| `disabled` | `boolean` | `false` | Tab tidak bisa dipilih. |

#### Aksesibilitas

- Daftar tab memakai `role="tablist"` dan `aria-label`.
- Setiap tab memakai `role="tab"`, `aria-selected`, dan `aria-controls`. Setiap panel memakai `role="tabpanel"` dan `aria-labelledby`.
- Tombol Tab masuk ke tab aktif. Panah kiri dan kanan berpindah tab. Home ke tab pertama, End ke tab terakhir.
- Panel bisa menerima fokus (`tabindex="0"`) supaya isinya mudah dicapai dengan keyboard.

#### Contoh benar dan salah

Benar: nama tab pendek dan setara.

```tsx
<Tabs label="Profil" items={[{ id: 'data', label: 'Data pribadi', content: <p>Isi</p> }, { id: 'aman', label: 'Keamanan', content: <p>Isi</p> }]} />
```

Salah: tab dipakai sebagai tautan ke halaman lain dan tanpa `role`.

<!-- salah:mulai -->
```html
<ul class="nav nav-tabs">
  <li class="nav-item"><a class="nav-link" href="/laporan">Laporan</a></li>
</ul>
```
<!-- salah:selesai -->

### Navbar

Status: stable. Versi: 1.1.0. React: `<Navbar>`. Sumber: `components/navbar`.

#### Kegunaan

Navbar adalah bilah di bagian paling atas halaman. Navbar menampilkan nama aplikasi, tautan ke bagian utama, dan aksi umum seperti notifikasi dan profil.

#### Kapan dipakai

- Di setiap halaman setelah pengguna masuk.
- Aplikasi punya dua sampai lima bagian utama.

#### Kapan tidak dipakai

- Halaman login dan lupa password. Halaman itu tidak punya navigasi.
- Lebih dari lima tautan atau menu bertingkat. Pakai Sidebar.
- Berpindah panel di dalam satu halaman. Pakai Tabs.

#### Anatomi

1. Wadah: `header.navbar.xui-navbar`. Tinggi `--xui-size-topbar` (56px).
2. Tombol menu (opsional): `button.xui-icon-button.xui-icon-button-ghost`. Membuka Sidebar. Tambahkan `lg:d-none` jika hanya untuk layar kecil.
3. Judul halaman (opsional): `p.xui-navbar-title`, misalnya "Inbox". Dipakai pada susunan bilah atas dari screenshot.
4. Merek (opsional): `a.navbar-brand` berisi Logo bentuk ikon (`span.xui-logo.xui-logo-icon`) dan nama aplikasi. Jika logo tidak dipakai, tanda huruf `span.xui-navbar-mark` bisa menggantikannya.
5. Tautan (opsional): `nav > ul.xui-navbar-links > li.nav-item > a.nav-link`. Tersembunyi di bawah breakpoint `lg` (1024px).
6. Aksi: `div.xui-navbar-actions`. Selalu rata kanan. Urutan dari screenshot: tombol cari `button.xui-navbar-search`, tombol muat ulang, pemilih bahasa (Segmented Control ukuran sm), tombol mode gelap, lonceng, lalu tombol profil `button.xui-navbar-profile`.
7. Garis proses (opsional): `span.xui-navbar-progress`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| bilah atas | `navbar xui-navbar` dengan `xui-navbar-title` | Susunan dari screenshot: judul halaman di kiri, alat di kanan. Menu utama ada di Sidebar. |
| dengan merek | `navbar xui-navbar` dengan `navbar-brand` dan tautan | Aplikasi kecil tanpa Sidebar. |
| sticky | tambah `xui-navbar-sticky` | Tetap terlihat di atas saat halaman digulir. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi `--xui-size-topbar` (56px), jarak samping `--xui-grid-page-padding` (24px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis bawah `--xui-border`, tautan `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Tautan menjadi `--xui-text`. | Arahkan kursor ke tautan. |
| focus | Cincin fokus `--xui-focus-ring` pada tautan dan merek. | Tekan Tab. |
| active | Tautan halaman saat ini `--xui-text` dengan garis bawah `--xui-primary`. | Class `active` dan `aria-current="page"`. |
| disabled | Tautan `--xui-text-muted`, tidak bisa diklik. | Class `disabled` dan `aria-disabled="true"`. |
| loading | Garis gradasi merek berdenyut di tepi bawah. `aria-busy="true"`. | Prop `loading`. |
| error | Navbar tidak punya tampilan error. Tampilkan Alert tepat di bawah Navbar. | Render Alert di bawah Navbar. |

#### Kode HTML

```html
<div class="vstack gap-5">
<header class="navbar xui-navbar">
  <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
  <p class="xui-navbar-title">Inbox</p>
  <div class="xui-navbar-actions">
    <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
    <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
      <label class="xui-segmented-option"><input type="radio" name="navbarContohBahasa" value="en" checked><span>EN</span></label>
      <label class="xui-segmented-option"><input type="radio" name="navbarContohBahasa" value="id"><span>ID</span></label>
    </div>
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
    <button type="button" class="xui-navbar-profile" aria-label="Menu akun Local Admin" aria-expanded="false">
      <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">LA</span>
      <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Local Admin</span><span class="xui-navbar-profile-role">Owner</span></span>
      <i class="bi bi-chevron-down" aria-hidden="true"></i>
    </button>
  </div>
</header>

<header class="navbar xui-navbar" aria-busy="true">
  <button type="button" class="xui-button btn-text theme-secondary btn-icon lg:d-none" aria-label="Buka menu">
    <i class="bi bi-list" aria-hidden="true"></i>
  </button>
  <a class="navbar-brand" href="#navbarContohBeranda">
    <span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
    <span>Project Connect</span>
  </a>
  <nav aria-label="Navigasi utama" class="d-none lg:d-flex align-self-stretch">
    <ul class="xui-navbar-links d-flex">
      <li class="nav-item d-flex"><a class="nav-link active" href="#navbarContohKerja" aria-current="page">My Work</a></li>
      <li class="nav-item d-flex"><a class="nav-link" href="#navbarContohSpaces">Spaces</a></li>
      <li class="nav-item d-flex"><a class="nav-link" href="#navbarContohBantuan">Bantuan</a></li>
      <li class="nav-item d-flex"><a class="nav-link disabled" href="#navbarContohLaporan" aria-disabled="true" tabindex="-1">Laporan</a></li>
    </ul>
  </nav>
  <div class="xui-navbar-actions">
    <button type="button" class="xui-button btn-text theme-secondary btn-icon" aria-label="Notifikasi, 3 belum dibaca">
      <i class="bi bi-bell" aria-hidden="true"></i>
    </button>
    <button type="button" class="xui-button btn-outline theme-secondary btn-sm xui-button-pill"><span>ID</span></button>
  </div>
  <span class="xui-navbar-progress" role="status" aria-label="Memuat halaman"></span>
</header>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { IconButton, Navbar, NavbarSearch, ProfileMenu, SegmentedControl } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [bahasa, setBahasa] = useState('en');
  const [gelap, setGelap] = useState(false);
  return (
    <Navbar
      title="Inbox"
      sticky
      menuButton="always"
      onMenuClick={() => console.log('buka sidebar')}
      actions={
        <>
          <NavbarSearch onClick={() => console.log('buka pencarian')} />
          <IconButton label="Muat ulang" tone="primary" size="md" icon={<i className="bi bi-arrow-clockwise" aria-hidden="true" />} />
          <SegmentedControl
            label="Bahasa"
            size="sm"
            value={bahasa}
            onChange={setBahasa}
            options={[
              { value: 'en', label: 'EN' },
              { value: 'id', label: 'ID' },
            ]}
          />
          <IconButton
            label={gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            ghost
            size="md"
            aria-pressed={gelap}
            icon={<i className={gelap ? 'bi bi-sun' : 'bi bi-moon-stars'} aria-hidden="true" />}
            onClick={() => {
              const berikut = !gelap;
              setGelap(berikut);
              document.documentElement.setAttribute('data-bs-theme', berikut ? 'dark' : 'light');
            }}
          />
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon={<i className="bi bi-bell" aria-hidden="true" />} />
          <ProfileMenu name="Local Admin" role="Owner" email="orin.connect@projectconnect.local" initials="LA" onSignOut={() => console.log('keluar')} />
        </>
      }
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | tidak ada | Nama aplikasi. Boleh kosong jika `title` diisi. |
| `title` | `ReactNode` | tidak ada | Judul halaman di sebelah tombol menu. |
| `menuButton` | `'mobile' \| 'always'` | `'mobile'` | Kapan tombol menu tampil. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama. Jika diisi, `mark` diabaikan. |
| `mark` | `ReactNode` | tidak ada | Tanda huruf di dalam kotak kuning, untuk aplikasi tanpa logo. |
| `brandHref` | `string` | `'/'` | Tujuan klik merek. |
| `items` | `NavbarItem[]` | `[]` | Tautan utama. |
| `actions` | `ReactNode` | tidak ada | Isi sisi kanan. |
| `onMenuClick` | `() => void` | tidak ada | Memunculkan tombol menu di layar kecil. |
| `onNavigate` | `(item: NavbarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. |
| `sticky` | `boolean` | `false` | Menempel di atas. |
| `loading` | `boolean` | `false` | Garis proses. |
| `label` | `string` | `'Navigasi utama'` | Nama navigasi untuk pembaca layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `NavbarItem`: `id: string`, `label: ReactNode`, `href: string`, `active?: boolean`, `disabled?: boolean`.

#### Aksesibilitas

- Wadah memakai elemen `<header>`. Tautan dibungkus `<nav>` dengan `aria-label`.
- Tautan halaman saat ini memakai `aria-current="page"`.
- Tombol yang hanya berisi ikon wajib punya `aria-label`, misalnya "Buka menu".
- Urutan Tab mengikuti urutan tampilan: menu, merek, tautan, lalu aksi.

#### Contoh benar dan salah

Benar: paling banyak lima tautan dan satu yang aktif.

```tsx
<Navbar brand="GX CS Connect" logo={<Logo variant="icon" decorative />} items={[{ id: 'tiket', label: 'Tiket', href: '/tiket', active: true }]} />
```

Salah: class Bootstrap 5 untuk warna dan breakpoint.

<!-- salah:mulai -->
```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <a class="navbar-brand" href="/">App</a>
</nav>
```
<!-- salah:selesai -->

### Sidebar

Status: stable. Versi: 1.1.1. React: `<Sidebar>`. Sumber: `components/sidebar`.

#### Kegunaan

Sidebar adalah daftar menu tegak di sisi kiri halaman. Sidebar dipakai saat menu terlalu banyak untuk Navbar, atau saat menu dikelompokkan.

#### Kapan dipakai

- Aplikasi punya lebih dari lima halaman atau menu yang berkelompok.
- Daftar ruang kerja atau board yang bisa bertambah.

#### Kapan tidak dipakai

- Hanya dua sampai lima tautan utama. Pakai Navbar.
- Berpindah panel di dalam satu halaman. Pakai Tabs.
- Form atau detail data dari sisi kanan. Pakai Drawer.

#### Anatomi

1. Wadah: `aside.xui-sidebar`. Lebar `--xui-size-sidebar` (320px).
2. Kepala (opsional): `div.xui-sidebar-header`.
3. Navigasi: `nav` dengan `aria-label`.
4. Kelompok: `div.xui-sidebar-group` berisi judul `p.xui-sidebar-heading` (opsional) dan daftar `ul.xui-sidebar-list`.
5. Butir: `a.xui-sidebar-link` berisi ikon `i.bi`, teks `span.xui-sidebar-label`, dan Badge (opsional).
6. Submenu (opsional): `details.xui-sidebar-sub`. Kepalanya `summary.xui-sidebar-link` dengan panah `i.xui-sidebar-caret`. Isinya `ul.xui-sidebar-sublist`. Induk yang anaknya aktif diberi `xui-sidebar-link-parent`.
7. Kaki (opsional): `div.xui-sidebar-footer`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-sidebar` | Layar lebar, mulai breakpoint `lg` (1024px). |
| dengan submenu | butir berisi `details.xui-sidebar-sub` | Menu bertingkat, misalnya di Admin Layout. Hanya satu tingkat. |
| rail | tambah `xui-sidebar-rail` | Hanya ikon. Menghemat ruang untuk tabel lebar. |
| di dalam Drawer | taruh `aside.xui-sidebar` di dalam `dialog.drawer.drawer-start` | Layar kecil. Dibuka lewat tombol menu di Navbar. |

#### Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-sidebar` (320px) |
| rail | `xui-sidebar-rail` | `--xui-size-sidebar-rail` (56px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Butir berwarna `--xui-text-secondary` tanpa latar. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary-subtle`, teks tebal, ikon `--xui-primary-text`. | Class `active` dan `aria-current="page"`. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `disabled` dan `aria-disabled="true"`. |
| loading | Tiga garis kerangka menggantikan daftar. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah menggantikan daftar. | Prop `error`. |

#### Kode HTML

```html
<div class="hstack gap-5 align-items-start flex-wrap">
  <aside class="xui-sidebar">
    <div class="xui-sidebar-header">
      <p class="xui-eyebrow mb-0">Workspace</p>
      <strong>GlobalXtreme</strong>
    </div>
    <nav aria-label="Menu Spaces">
      <div class="xui-sidebar-group">
        <ul class="xui-sidebar-list">
          <li><a class="xui-sidebar-link" href="#sidebarContohKerja"><i class="bi bi-house" aria-hidden="true"></i><span class="xui-sidebar-label">My Work</span></a></li>
          <li><a class="xui-sidebar-link" href="#sidebarContohKotak"><i class="bi bi-inbox" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span><span class="badge xui-badge theme-danger">3</span></a></li>
        </ul>
      </div>
      <div class="xui-sidebar-group">
        <p class="xui-sidebar-heading">Spaces</p>
        <ul class="xui-sidebar-list">
          <li><a class="xui-sidebar-link" href="#sidebarContohHarian"><i class="bi bi-kanban" aria-hidden="true"></i><span class="xui-sidebar-label">Daily Task</span></a></li>
          <li><a class="xui-sidebar-link" href="#sidebarContohRilis"><i class="bi bi-rocket-takeoff" aria-hidden="true"></i><span class="xui-sidebar-label">Rilis Desember</span></a></li>
          <li>
            <details class="xui-sidebar-sub" open>
              <summary class="xui-sidebar-link xui-sidebar-link-parent"><i class="bi bi-people" aria-hidden="true"></i><span class="xui-sidebar-label">Manajemen</span><i class="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true"></i></summary>
              <ul class="xui-sidebar-sublist">
                <li><a class="xui-sidebar-link active" href="#sidebarContohPengguna" aria-current="page"><span class="xui-sidebar-label">Pengguna</span></a></li>
                <li><a class="xui-sidebar-link" href="#sidebarContohPeran"><span class="xui-sidebar-label">Role dan akses</span></a></li>
              </ul>
            </details>
          </li>
          <li><a class="xui-sidebar-link disabled" href="#sidebarContohArsip" aria-disabled="true" tabindex="-1"><i class="bi bi-archive" aria-hidden="true"></i><span class="xui-sidebar-label">Arsip</span></a></li>
        </ul>
      </div>
    </nav>
    <div class="xui-sidebar-footer">
      <a class="xui-sidebar-link" href="#sidebarContohAtur"><i class="bi bi-gear" aria-hidden="true"></i><span class="xui-sidebar-label">Pengaturan</span></a>
    </div>
  </aside>

  <aside class="xui-sidebar xui-sidebar-rail">
    <nav aria-label="Menu ringkas">
      <ul class="xui-sidebar-list">
        <li><a class="xui-sidebar-link active" href="#sidebarContohRailKerja" title="My Work" aria-current="page"><i class="bi bi-house" aria-hidden="true"></i><span class="xui-sidebar-label">My Work</span></a></li>
        <li><a class="xui-sidebar-link" href="#sidebarContohRailKotak" title="Notifikasi"><i class="bi bi-inbox" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span></a></li>
        <li><a class="xui-sidebar-link" href="#sidebarContohRailHarian" title="Daily Task"><i class="bi bi-kanban" aria-hidden="true"></i><span class="xui-sidebar-label">Daily Task</span></a></li>
      </ul>
    </nav>
  </aside>

  <aside class="xui-sidebar">
    <nav aria-label="Menu, sedang dimuat" aria-busy="true">
      <div class="placeholder-glow vstack gap-3" role="status">
        <span class="visually-hidden">Memuat menu</span>
        <span class="placeholder placeholder-lg w-100"></span>
        <span class="placeholder placeholder-lg w-100"></span>
        <span class="placeholder placeholder-lg w-75"></span>
      </div>
    </nav>
    <nav aria-label="Menu, gagal dimuat">
      <div class="alert theme-danger mb-0" role="alert">Menu gagal dimuat. Muat ulang halaman.</div>
    </nav>
  </aside>
</div>
```

#### Kode React

```tsx
import { Badge, Sidebar } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Sidebar
      label="Menu Spaces"
      header={<strong>GlobalXtreme</strong>}
      groups={[
        {
          id: 'utama',
          items: [
            { id: 'kerja', label: 'My Work', href: '/my-work', icon: 'house' },
            { id: 'notif', label: 'Notifikasi', href: '/notifikasi', icon: 'inbox', badge: <Badge tone="danger" appearance="solid">3</Badge> },
          ],
        },
        {
          id: 'spaces',
          heading: 'Spaces',
          items: [
            { id: 'harian', label: 'Daily Task', href: '/spaces/daily-task', icon: 'kanban' },
            {
              id: 'manajemen',
              label: 'Manajemen',
              icon: 'people',
              children: [
                { id: 'pengguna', label: 'Pengguna', href: '/pengguna', active: true },
                { id: 'role', label: 'Role dan akses', href: '/role' },
              ],
            },
            { id: 'arsip', label: 'Arsip', href: '/spaces/arsip', icon: 'archive', disabled: true },
          ],
        },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama navigasi untuk pembaca layar. |
| `groups` | `SidebarGroup[]` | wajib | Kelompok menu. |
| `header` | `ReactNode` | tidak ada | Isi di atas daftar. |
| `footer` | `ReactNode` | tidak ada | Isi di bawah daftar. |
| `collapsed` | `boolean` | `false` | Varian rail. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `onNavigate` | `(item: SidebarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat butir diklik. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SidebarGroup`: `id: string`, `heading?: string`, `items: SidebarItem[]`.

Isi `SidebarItem`: `id: string`, `label: string`, `href?: string`, `icon?: string`, `badge?: ReactNode`, `active?: boolean`, `disabled?: boolean`, `children?: SidebarItem[]`, `defaultOpen?: boolean`.

Butir yang punya `children` menjadi submenu. Submenu terbuka sendiri jika salah satu anaknya `active`. Di mode rail, butir induk menjadi tautan ke anak yang aktif atau anak pertama.

#### Aksesibilitas

- Keyboard: Tab berpindah antar tautan dari atas ke bawah. Enter membuka halaman. Enter atau Spasi pada kepala submenu membuka dan menutup submenu. Tautan nonaktif dilewati.
- Submenu memakai `details` dan `summary` bawaan browser, sehingga pembaca layar menyebut keadaan terbuka atau tertutup.
- Wadah memakai `<aside>` dan daftar dibungkus `<nav>` dengan `aria-label` yang berbeda dari Navbar.
- Butir halaman saat ini memakai `aria-current="page"`.
- Pada varian rail, teks tetap ada untuk pembaca layar dan muncul sebagai `title` saat kursor diam di atas ikon.
- Ikon diberi `aria-hidden="true"`.

#### Contoh benar dan salah

Benar: setiap butir punya ikon dan teks pendek.

```tsx
<Sidebar label="Menu" groups={[{ id: 'a', items: [{ id: 'beranda', label: 'Beranda', href: '/', icon: 'house', active: true }] }]} />
```

Salah: warna aktif ditulis langsung dan butir tanpa teks.

<!-- salah:mulai -->
```html
<a class="xui-sidebar-link" style="background: #fff8e7" href="/"><i class="bi bi-house"></i></a>
```
<!-- salah:selesai -->

### Pagination

Status: stable. Versi: 2.0.0. React: `<Pagination>`. Sumber: `components/pagination`.

#### Kegunaan

Pagination membagi daftar panjang menjadi beberapa halaman. Pengguna berpindah halaman dengan tombol nomor atau tombol panah.

#### Kapan dipakai

- Tabel atau daftar dengan data lebih banyak daripada yang nyaman ditampilkan sekaligus, misalnya lebih dari 25 baris.
- Pengguna perlu tahu posisinya, misalnya "halaman 2 dari 24".

#### Kapan tidak dipakai

- Data sedikit dan muat di satu layar.
- Linimasa atau umpan aktivitas. Pakai tombol "Muat lebih banyak".
- Langkah form bertahap. Pakai tombol "Kembali" dan "Lanjut".

#### Anatomi

1. Bilah: `div.xui-pagination-bar`. Ringkasan di kiri, tombol di kanan.
2. Ringkasan: `p.xui-pagination-summary`, misalnya "Menampilkan 11–20 dari 240". Di sebelahnya ada `strong.xui-pagination-page` berisi "Halaman 2 / 24".
3. Navigasi: `nav` dengan `aria-label`.
4. Daftar: `ul.pagination.xui-pagination > li.page-item > button.page-link`.
5. Tombol langkah: `button.page-link.xui-pagination-step` berisi ikon panah dan teks "Sebelumnya" atau "Berikutnya". Bentuknya pil putih.
6. Jeda: `span.xui-pagination-gap` berisi tanda elipsis untuk nomor yang dilewati.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `pagination xui-pagination` | Satu varian. Nomor pertama dan terakhir selalu tampil. |

#### Ukuran

| Ukuran | Class | Tinggi tombol |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px), sama dengan Button ukuran sm. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Nomor tanpa latar dan tanpa garis. Tombol langkah berupa pil putih dengan bayangan tipis. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Halaman saat ini berupa lingkaran `--xui-primary` dengan teks tebal `--xui-primary-contrast`. | Class `active` pada `li` dan `aria-current="page"` pada tombol. |
| disabled | Latar `--xui-bg-subtle`, teks `--xui-text-muted`, tanpa bayangan. Dipakai tombol langkah di halaman pertama atau terakhir. | Class `disabled` pada `li` dan atribut `disabled` pada tombol. |
| loading | Spinner dan teks "Memuat halaman" di ringkasan. Tombol lain terkunci. | Prop `loading`. |
| error | Ringkasan berubah menjadi pesan `--xui-danger-text` dengan `role="alert"`. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <div class="xui-pagination-bar">
    <p class="xui-pagination-summary" role="status"><span>Menampilkan 11–20 dari 240</span><strong class="xui-pagination-page">Halaman 2 / 24</strong></p>
    <nav aria-label="Halaman daftar pengguna">
      <ul class="pagination xui-pagination">
        <li class="page-item"><button type="button" class="page-link xui-pagination-step"><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
        <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 1">1</button></li>
        <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 2" aria-current="page">2</button></li>
        <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 3">3</button></li>
        <li class="page-item" aria-hidden="true"><span class="xui-pagination-gap">…</span></li>
        <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 24">24</button></li>
        <li class="page-item"><button type="button" class="page-link xui-pagination-step"><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
      </ul>
    </nav>
  </div>

  <div class="xui-pagination-bar">
    <p class="xui-pagination-summary" role="status"><span class="xui-pagination-busy"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memuat halaman 1</span></span></p>
    <nav aria-label="Halaman, sedang dimuat" aria-busy="true">
      <ul class="pagination xui-pagination">
        <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
        <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 1" aria-current="page">1</button></li>
        <li class="page-item disabled"><button type="button" class="page-link" aria-label="Halaman 2" disabled>2</button></li>
        <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
      </ul>
    </nav>
  </div>

  <div class="xui-pagination-bar">
    <p class="xui-pagination-summary xui-pagination-error" role="alert">Halaman 3 gagal dimuat. Coba lagi.</p>
    <nav aria-label="Halaman, setelah gagal">
      <ul class="pagination xui-pagination">
        <li class="page-item"><button type="button" class="page-link xui-pagination-step"><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
        <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 1">1</button></li>
        <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 2" aria-current="page">2</button></li>
        <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 3">3</button></li>
        <li class="page-item"><button type="button" class="page-link xui-pagination-step"><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
      </ul>
    </nav>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Pagination } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [halaman, setHalaman] = useState(1);
  const perHalaman = 10;
  const total = 240;
  const awal = (halaman - 1) * perHalaman + 1;
  const akhir = Math.min(halaman * perHalaman, total);
  return (
    <Pagination
      page={halaman}
      pageCount={Math.ceil(total / perHalaman)}
      onChange={setHalaman}
      label="Halaman daftar pengguna"
      summary={`Menampilkan ${awal} sampai ${akhir} dari ${total} pengguna`}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `page` | `number` | wajib | Halaman saat ini, mulai dari 1. |
| `pageCount` | `number` | wajib | Jumlah halaman. |
| `onChange` | `(page: number) => void` | wajib | Dipanggil dengan nomor halaman baru. |
| `siblingCount` | `number` | `1` | Jumlah nomor di kiri dan kanan halaman saat ini. |
| `summary` | `ReactNode` | tidak ada | Teks ringkasan. |
| `showPage` | `boolean` | `true` | Menampilkan teks "Halaman 2 / 24". |
| `previousLabel` | `string` | `'Sebelumnya'` | Teks tombol mundur. |
| `nextLabel` | `string` | `'Berikutnya'` | Teks tombol maju. |
| `label` | `string` | `'Halaman'` | Nama navigasi untuk pembaca layar. |
| `disabled` | `boolean` | `false` | Mengunci semua tombol. |
| `loading` | `boolean` | `false` | Spinner di ringkasan. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti ringkasan. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Tab berpindah antar tombol halaman. Enter atau Spasi membuka halaman. Tombol sebelumnya dan berikutnya dilewati saat nonaktif.
- Tombol dibungkus `<nav>` dengan `aria-label` yang menyebut daftar mana yang dipindahkan.
- Halaman saat ini memakai `aria-current="page"`.
- Tombol langkah punya teks yang terlihat, "Sebelumnya" dan "Berikutnya", jadi tidak perlu `aria-label`.
- Tanda elipsis disembunyikan dari pembaca layar dengan `aria-hidden="true"`.
- Ringkasan memakai `role="status"` supaya perubahan halaman dibacakan.

#### Contoh benar dan salah

Benar: ringkasan menyebut rentang data dan jumlah total.

```tsx
<Pagination page={2} pageCount={24} onChange={pindah} summary="Menampilkan 11 sampai 20 dari 240 pengguna" />
```

Salah: semua nomor ditampilkan dan tombol memakai tautan kosong.

<!-- salah:mulai -->
```html
<ul class="pagination">
  <li class="page-item"><a class="page-link" href="#">1</a></li>
  <li class="page-item"><a class="page-link" href="#">2</a></li>
  <li class="page-item"><a class="page-link" href="#">3</a></li>
  <li class="page-item"><a class="page-link" href="#">4</a></li>
</ul>
```
<!-- salah:selesai -->

### Tooltip

Status: stable. Versi: 1.0.0. React: `<Tooltip>`. Sumber: `components/tooltip`.

#### Kegunaan

Tooltip adalah keterangan kecil berlatar gelap. Tooltip muncul saat kursor diam di atas sebuah elemen atau saat elemen itu mendapat fokus keyboard.

#### Kapan dipakai

- Menjelaskan tombol yang hanya berisi ikon.
- Menjelaskan mengapa sebuah tombol tidak bisa diklik.
- Menampilkan teks lengkap dari teks yang terpotong.

#### Kapan tidak dipakai

- Informasi yang wajib dibaca. Tulis langsung di halaman atau pakai Alert.
- Isi yang punya tombol atau tautan. Pakai Menu atau Modal.
- Pesan error form. Pakai prop `error` pada kontrol form.

#### Anatomi

1. Pemicu: elemen yang bisa menerima fokus, dengan atribut `data-bs-toggle="tooltip"` dan `data-bs-title`.
2. Kotak: `div.tooltip.xui-tooltip`. Dibuat otomatis oleh JavaScript Bootstrap 6 dan ditaruh di akhir `<body>`.
3. Isi: `div.tooltip-inner`. Teks saja.
4. Panah: `div.tooltip-arrow`. Dibuat otomatis.

#### Varian

| Varian | Atribut | Kapan dipakai |
| --- | --- | --- |
| top | tanpa atribut tambahan | Pilihan utama. |
| bottom | `data-bs-placement="bottom"` | Elemen berada di tepi atas layar, misalnya di Navbar. |
| left | `data-bs-placement="left"` | Elemen berada di tepi kanan. |
| right | `data-bs-placement="right"` | Elemen berada di tepi kiri, misalnya Sidebar rail. |

Posisi berpindah otomatis jika tidak muat di layar. Perhitungannya dikerjakan Floating UI.

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Teks `--xui-font-size-xs` (12px), lebar maksimal `--xui-size-sidebar` (320px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tersembunyi. | Tidak perlu apa pun. |
| hover | Muncul di dekat pemicu. | Arahkan kursor ke pemicu. |
| focus | Muncul di dekat pemicu. | Tekan Tab sampai pemicu mendapat fokus. |
| active | Terlihat dengan class `show`. Latar `--xui-bg-inverse`, teks `--xui-text-inverse`. | Selama kursor atau fokus berada di pemicu. |
| disabled | Tidak muncul. | Prop `disabled`, atau hapus atribut `data-bs-toggle`. |
| loading | Tidak ada. Tooltip hanya berisi teks tetap. | Tidak ada. |
| error | Tidak ada. Jangan menaruh pesan error di Tooltip. | Tidak ada. |

#### Kode HTML

Atribut `data-bs-custom-class="xui-tooltip"` wajib ditulis supaya kotak tooltip memakai token DoT UI.

```html
<div class="hstack gap-4 flex-wrap">
  <button type="button" class="xui-button btn-outline theme-secondary btn-icon" aria-label="Salin tautan" data-bs-toggle="tooltip" data-bs-title="Salin tautan" data-bs-custom-class="xui-tooltip">
    <i class="bi bi-link-45deg" aria-hidden="true"></i>
  </button>
  <button type="button" class="xui-button btn-outline theme-secondary btn-icon" aria-label="Arsipkan" data-bs-toggle="tooltip" data-bs-title="Arsipkan board" data-bs-placement="bottom" data-bs-custom-class="xui-tooltip">
    <i class="bi bi-archive" aria-hidden="true"></i>
  </button>
  <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="tooltip" data-bs-title="Tenggat dihitung dalam zona waktu WITA" data-bs-placement="right" data-bs-custom-class="xui-tooltip">
    <span>Tenggat</span><i class="bi bi-info-circle" aria-hidden="true"></i>
  </button>
  <span class="xui-tooltip-anchor" tabindex="0" data-bs-toggle="tooltip" data-bs-title="Anda tidak punya izin menghapus" data-bs-custom-class="xui-tooltip">
    <button type="button" class="xui-button btn-outline theme-danger" disabled><span>Hapus</span></button>
  </span>
</div>

<div class="tooltip show bs-tooltip-top xui-tooltip position-static d-inline-block mt-4" role="tooltip">
  <div class="tooltip-inner">Tampilan tooltip</div>
</div>
```

#### Kode React

```tsx
import { Button, Tooltip } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Tooltip content="Salin tautan">
      <Button variant="secondary" aria-label="Salin tautan">
        <i className="bi bi-link-45deg" aria-hidden="true" />
      </Button>
    </Tooltip>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `content` | `string` | wajib | Teks tooltip. |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Posisi. |
| `disabled` | `boolean` | `false` | Tooltip tidak muncul. |
| `children` | `ReactNode` | wajib | Elemen pemicu. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Komponen React membungkus pemicu dengan `span.xui-tooltip-anchor` lalu memasang class `Tooltip` dari paket `bootstrap`. Karena itu proyek pemakai wajib memasang `bootstrap` dan `@floating-ui/dom`.

#### Aksesibilitas

- Tooltip muncul saat hover dan saat fokus. Jadi pemicu harus bisa menerima fokus.
- Tombol ikon tetap wajib punya `aria-label`. Tooltip adalah tambahan, bukan pengganti label.
- Tombol `disabled` tidak menerima fokus. Bungkus dengan `span.xui-tooltip-anchor` yang diberi `tabindex="0"`, seperti contoh "Hapus".
- Tombol Esc menutup tooltip.
- Layar sentuh tidak punya hover. Jangan menaruh informasi penting hanya di Tooltip.

#### Contoh benar dan salah

Benar: teks pendek yang menjelaskan ikon.

```tsx
<Tooltip content="Arsipkan board"><Button variant="ghost" aria-label="Arsipkan"><i className="bi bi-archive" aria-hidden="true" /></Button></Tooltip>
```

Salah: atribut `title` bawaan browser dan isi berupa paragraf panjang dengan tautan.

<!-- salah:mulai -->
```html
<button title="Klik di sini untuk membaca seluruh kebijakan privasi kami yang terdiri dari dua belas pasal">i</button>
```
<!-- salah:selesai -->

### Empty State

Status: stable. Versi: 1.0.0. React: `<EmptyState>`. Sumber: `components/empty-state`.

#### Kegunaan

Empty State mengisi ruang yang seharusnya berisi data, saat datanya belum ada. Empty State menjelaskan mengapa kosong dan apa yang bisa dilakukan berikutnya.

#### Kapan dipakai

- Daftar atau tabel belum punya data sama sekali.
- Pencarian atau filter tidak menemukan hasil.
- Data gagal dimuat dan pengguna perlu tombol "Coba lagi".

#### Kapan tidak dipakai

- Data sedang dimuat untuk pertama kali. Pakai Skeleton.
- Kesalahan pada satu field. Pakai prop `error` pada kontrol form.
- Halaman tidak ditemukan (404). Pakai halaman khusus.

#### Anatomi

1. Wadah: `div.xui-empty-state`. Isi rata tengah, lebar maksimal `--xui-size-form`.
2. Ikon: `span.xui-empty-state-icon` berisi `i.bi`. Lingkaran abu-abu.
3. Judul: `h3.xui-empty-state-title`.
4. Penjelasan (opsional): `p.xui-empty-state-text`.
5. Aksi (opsional): `div.xui-empty-state-actions` berisi satu atau dua Button.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| neutral | `xui-empty-state` | Belum ada data atau hasil pencarian kosong. |
| error | tambah `xui-empty-state-error` | Data gagal dimuat. Ikon berwarna merah. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Ikon 56px, jarak atas bawah `--xui-space-9` (40px). Untuk satu halaman penuh. |
| sm | `xui-empty-state-sm` | Ikon 36px, jarak atas bawah `--xui-space-7` (24px). Untuk di dalam Card atau Table. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Ikon abu-abu, judul, penjelasan, dan tombol. | Tidak perlu apa pun. |
| hover | Tidak berubah. Tombol di dalamnya mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Cincin fokus pada tombol aksi. | Tekan Tab. |
| active | Tidak berubah. Tombol di dalamnya mengikuti state active Button. | Klik tombol. |
| disabled | Redup dengan `--xui-opacity-disabled`. Dipakai saat fitur tidak tersedia untuk role pengguna. | Class `xui-empty-state-disabled` atau prop `disabled`. |
| loading | Ikon diganti spinner. `aria-busy="true"`. | Prop `loading`. |
| error | Ikon `bi-exclamation-triangle` berlatar `--xui-danger-subtle`, `role="alert"`. | Prop `tone="error"`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <section class="card xui-card">
    <div class="card-body">
      <div class="xui-empty-state" role="status">
        <span class="xui-empty-state-icon" aria-hidden="true"><i class="bi bi-inbox"></i></span>
        <h3 class="xui-empty-state-title">Belum ada tugas</h3>
        <p class="xui-empty-state-text">Tugas yang ditugaskan kepada Anda akan muncul di sini.</p>
        <div class="xui-empty-state-actions">
          <button type="button" class="xui-button btn-solid theme-primary"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Buat tugas</span></button>
        </div>
      </div>
    </div>
  </section>

  <section class="card xui-card">
    <div class="card-body">
      <div class="xui-empty-state xui-empty-state-sm" role="status">
        <span class="xui-empty-state-icon" aria-hidden="true"><i class="bi bi-search"></i></span>
        <h3 class="xui-empty-state-title">Tidak ada hasil untuk "invoice"</h3>
        <p class="xui-empty-state-text">Periksa ejaan atau hapus sebagian filter.</p>
        <div class="xui-empty-state-actions">
          <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Hapus filter</span></button>
        </div>
      </div>
    </div>
  </section>

  <section class="card xui-card">
    <div class="card-body">
      <div class="xui-empty-state xui-empty-state-sm xui-empty-state-error" role="alert">
        <span class="xui-empty-state-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
        <h3 class="xui-empty-state-title">Data gagal dimuat</h3>
        <p class="xui-empty-state-text">Periksa koneksi internet lalu coba lagi.</p>
        <div class="xui-empty-state-actions">
          <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Coba lagi</span></button>
        </div>
      </div>
    </div>
  </section>

  <section class="card xui-card">
    <div class="card-body">
      <div class="xui-empty-state xui-empty-state-sm" role="status" aria-busy="true">
        <span class="xui-empty-state-icon" aria-hidden="true"><span class="spinner-border spinner-sm"></span></span>
        <h3 class="xui-empty-state-title">Menyiapkan laporan</h3>
        <p class="xui-empty-state-text">Biasanya selesai dalam beberapa detik.</p>
      </div>
    </div>
  </section>
</div>
```

#### Kode React

```tsx
import { Button, EmptyState } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <EmptyState
      icon="search"
      title='Tidak ada hasil untuk "invoice"'
      description="Periksa ejaan atau hapus sebagian filter."
      actions={<Button variant="secondary" size="sm">Hapus filter</Button>}
      size="sm"
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Kalimat utama. |
| `description` | `ReactNode` | tidak ada | Penjelasan. |
| `icon` | `string` | `'inbox'` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `actions` | `ReactNode` | tidak ada | Tombol tindak lanjut. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `tone` | `'neutral' \| 'error'` | `'neutral'` | Makna. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Empty state tidak menerima fokus. Tombol aksinya dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian neutral memakai `role="status"`. Varian error memakai `role="alert"`.
- Ikon diberi `aria-hidden="true"` karena maknanya ada di judul.
- Judul memakai `<h3>`. Sesuaikan tingkat judul dengan halaman jika menulis HTML sendiri.
- Selalu sediakan satu langkah berikutnya, berupa tombol atau kalimat petunjuk.

#### Contoh benar dan salah

Benar: menjelaskan keadaan dan memberi jalan keluar.

```tsx
<EmptyState title="Belum ada tugas" description="Buat tugas pertama untuk tim Anda." actions={<Button>Buat tugas</Button>} />
```

Salah: hanya teks abu-abu tanpa penjelasan dan tanpa aksi.

<!-- salah:mulai -->
```html
<p style="color: #999999">No data</p>
```
<!-- salah:selesai -->

### Skeleton

Status: stable. Versi: 1.0.0. React: `<Skeleton>`. Sumber: `components/skeleton`.

#### Kegunaan

Skeleton adalah kerangka abu-abu yang berdenyut. Skeleton menempati ruang isi yang sedang dimuat, supaya tata letak tidak melompat saat data datang. Komponen ini juga disebut Loading.

#### Kapan dipakai

- Halaman atau Card dimuat untuk pertama kali dan bentuk isinya sudah diketahui.
- Daftar, profil, atau grafik yang butuh waktu lebih dari sepertiga detik untuk tampil.

#### Kapan tidak dipakai

- Menunggu hasil klik tombol. Pakai prop `loading` pada Button.
- Proses tanpa bentuk isi yang jelas, misalnya mengunggah berkas. Pakai spinner (`spinner-border`) atau Toast dengan opsi `loading`.
- Data sudah pernah tampil lalu dimuat ulang. Biarkan data lama terlihat dan tambahkan `aria-busy="true"`.

#### Anatomi

1. Kelompok: `div.placeholder-glow.xui-skeleton-group` dengan `role="status"`.
2. Teks tersembunyi: `span.visually-hidden` berisi "Memuat".
3. Bentuk: `span.placeholder.xui-skeleton`. Satu atau beberapa.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| text | `placeholder xui-skeleton` ditambah `w-100`, `w-75`, atau `w-50` | Baris teks. Baris terakhir dibuat lebih pendek. |
| circle | tambah `xui-skeleton-circle` | Avatar atau ikon bulat. |
| rect | tambah `xui-skeleton-rect` | Gambar, grafik, atau kartu. |

#### Ukuran

| Ukuran | Class | circle | rect |
| --- | --- | --- | --- |
| sm | `xui-skeleton-sm` | `--xui-size-avatar-sm` (28px) | tinggi 64px |
| md | tanpa class tambahan | `--xui-size-avatar-md` (36px) | tinggi 128px |
| lg | `xui-skeleton-lg` | `--xui-size-avatar-lg` (56px) | tinggi 256px |

Varian text tidak punya ukuran. Tingginya mengikuti ukuran huruf di sekitarnya.

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Bentuk abu-abu `--xui-border-control` yang berdenyut pelan. | Tidak perlu apa pun. |
| hover | Tidak berubah. Skeleton bukan elemen interaktif. | Tidak ada. |
| focus | Tidak menerima fokus. | Tidak ada. |
| active | Sama dengan default. Animasi berjalan selama komponen tampil. | Tidak ada. |
| disabled | Animasi berhenti dan bentuk meredup. | Class `xui-skeleton-static` atau prop `paused`. |
| loading | Skeleton adalah tampilan loading itu sendiri. `aria-busy="true"`. | Render komponen selama data dimuat. |
| error | Skeleton tidak menampilkan error. Ganti dengan Empty State varian error. | Render Empty State. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <section class="card xui-card" aria-busy="true">
    <div class="card-body">
      <div class="hstack gap-4 align-items-start">
        <div class="placeholder-glow xui-skeleton-group" role="status">
          <span class="visually-hidden">Memuat foto profil</span>
          <span class="placeholder xui-skeleton xui-skeleton-circle xui-skeleton-lg"></span>
        </div>
        <div class="placeholder-glow xui-skeleton-group flex-grow-1" role="status">
          <span class="visually-hidden">Memuat data profil</span>
          <span class="placeholder xui-skeleton w-100"></span>
          <span class="placeholder xui-skeleton w-100"></span>
          <span class="placeholder xui-skeleton w-50"></span>
        </div>
      </div>
    </div>
  </section>

  <div class="placeholder-glow xui-skeleton-group" role="status">
    <span class="visually-hidden">Memuat grafik</span>
    <span class="placeholder xui-skeleton xui-skeleton-rect"></span>
  </div>

  <div class="hstack gap-4">
    <div class="placeholder-glow xui-skeleton-group" role="status">
      <span class="visually-hidden">Memuat avatar</span>
      <span class="placeholder xui-skeleton xui-skeleton-circle xui-skeleton-sm"></span>
    </div>
    <div class="placeholder-glow xui-skeleton-group" role="status">
      <span class="visually-hidden">Memuat avatar</span>
      <span class="placeholder xui-skeleton xui-skeleton-circle"></span>
    </div>
    <div class="placeholder-glow xui-skeleton-group xui-skeleton-static flex-grow-1" role="status" aria-busy="false">
      <span class="visually-hidden">Pemuatan dijeda</span>
      <span class="placeholder xui-skeleton xui-skeleton-rect xui-skeleton-sm"></span>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { Card, Skeleton } from '@globalxtreme/dot-ui';

export function Contoh({ memuat }: { memuat: boolean }) {
  return (
    <Card title="Profil">
      {memuat ? (
        <div className="hstack gap-4 align-items-start">
          <Skeleton variant="circle" size="lg" label="Memuat foto profil" />
          <Skeleton lines={3} label="Memuat data profil" className="flex-grow-1" />
        </div>
      ) : (
        <p className="mb-0">Arbianto Mauday, Super Admin.</p>
      )}
    </Card>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circle' \| 'rect'` | `'text'` | Bentuk. |
| `lines` | `number` | `3` | Jumlah baris varian text. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran varian circle dan rect. |
| `label` | `string` | `'Memuat'` | Teks untuk pembaca layar. |
| `paused` | `boolean` | `false` | Menghentikan animasi. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Skeleton tidak menerima fokus dan dilewati oleh Tab.
- Kelompok memakai `role="status"` dan teks tersembunyi, sehingga pembaca layar mengucapkan "Memuat".
- Wadah isi yang sedang dimuat sebaiknya diberi `aria-busy="true"`.
- Animasi berhenti otomatis jika pengguna mengaktifkan pengaturan "kurangi gerakan" di perangkatnya.
- Jangan menaruh teks sungguhan di dalam bentuk skeleton.

#### Contoh benar dan salah

Benar: bentuk skeleton meniru bentuk isi yang akan datang.

```tsx
<Skeleton lines={2} label="Memuat judul tugas" />
```

Salah: spinner besar di tengah halaman untuk isi yang bentuknya sudah diketahui, dengan ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<div class="spinner-border" style="width: 80px; height: 80px"></div>
```
<!-- salah:selesai -->

### Avatar

Status: stable. Versi: 1.1.0. React: `<Avatar>`. Sumber: `components/avatar`.

#### Kegunaan

Avatar menampilkan foto pengguna di dalam lingkaran. Jika foto tidak ada, Avatar menampilkan inisial nama.

#### Kapan dipakai

- Menunjukkan siapa pemilik tugas, komentar, atau akun.
- Tombol pembuka menu akun di Navbar.

#### Kapan tidak dipakai

- Logo aplikasi atau perusahaan. Pakai tanda merek di Navbar.
- Ikon fitur. Pakai ikon Bootstrap Icons.

#### Anatomi

1. Wadah: `span.avatar.xui-avatar` dengan `role="img"` dan `aria-label` berisi nama.
2. Isi: `img.avatar-img` untuk foto, atau `span` berisi dua huruf inisial.
3. Titik status (opsional): `span.avatar-status` ditambah `status-online`, `status-busy`, `status-away`, atau `status-offline`.

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| inisial | `span` berisi dua huruf | Foto tidak tersedia. |
| foto | `img.avatar-img` | Foto tersedia. |
| tombol | wadah berupa `button.avatar.xui-avatar` | Avatar membuka menu akun. |

#### Ukuran

| Ukuran | Class | Diameter |
| --- | --- | --- |
| sm | `xui-avatar-sm` | `--xui-size-avatar-sm` (28px) |
| md | tanpa class tambahan | `--xui-size-avatar-md` (36px) |
| lg | `xui-avatar-lg` | `--xui-size-avatar-lg` (56px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-primary-subtle`, inisial `--xui-primary-text`. | Tidak perlu apa pun. |
| hover | Hanya varian tombol: cincin `--xui-primary-border`. | Arahkan kursor. |
| focus | Hanya varian tombol: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian tombol: menu akun terbuka. | Klik. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Class `xui-avatar-disabled` atau prop `disabled`. |
| loading | Lingkaran kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Foto gagal dimuat, inisial ditampilkan sebagai gantinya. | Otomatis di React. |

#### Kode HTML

```html
<div class="hstack gap-4 flex-wrap">
  <span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Arbianto Mauday"><span aria-hidden="true">AM</span></span>
  <span class="avatar xui-avatar" role="img" aria-label="Dewi Lestari, daring"><span aria-hidden="true">DL</span><span class="avatar-status status-online"></span></span>
  <span class="avatar xui-avatar" role="img" aria-label="Komang Adi, sibuk"><span aria-hidden="true">KA</span><span class="avatar-status status-busy"></span></span>
  <span class="avatar xui-avatar xui-avatar-lg" role="img" aria-label="Made Wirawan, tidak di tempat"><span aria-hidden="true">MW</span><span class="avatar-status status-away"></span></span>
  <button type="button" class="avatar xui-avatar" aria-label="Buka menu akun Arbianto Mauday"><span aria-hidden="true">AM</span></button>
  <span class="avatar xui-avatar xui-avatar-disabled" role="img" aria-label="Kadek Ayu, luring"><span aria-hidden="true">KA</span><span class="avatar-status status-offline"></span></span>
  <span class="avatar xui-avatar placeholder-glow" role="status" aria-busy="true"><span class="visually-hidden">Memuat foto</span><span class="placeholder avatar-img"></span></span>
</div>
```

#### Kode React

```tsx
import { Avatar } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-3">
      <Avatar name="Dewi Lestari" status="online" />
      <Avatar name="Made Wirawan" src="/foto/made.jpg" size="lg" />
    </div>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama lengkap. |
| `src` | `string` | tidak ada | Alamat foto. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | tidak ada | Titik status. |
| `loading` | `boolean` | `false` | Lingkaran kerangka. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Avatar tidak menerima fokus. Jika Avatar dibungkus tombol atau tautan, fokus ada di pembungkusnya.
- Wadah memakai `role="img"` dan `aria-label` berisi nama. Status ikut disebut, misalnya "Dewi Lestari, daring".
- Gambar di dalamnya memakai `alt=""` supaya nama tidak dibacakan dua kali.
- Status tidak hanya dibedakan dengan warna. Teksnya ada di `aria-label`.

#### Contoh benar dan salah

Benar: nama selalu diisi.

```tsx
<Avatar name="Arbianto Mauday" />
```

Salah: gambar tanpa nama dan ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<img src="foto.jpg" style="width: 36px; border-radius: 50%">
```
<!-- salah:selesai -->

### Menu

Status: stable. Versi: 1.0.0. React: `<Menu>`. Sumber: `components/menu`.

#### Kegunaan

Menu adalah daftar aksi yang muncul saat sebuah tombol diklik. Di Bootstrap 5 komponen ini bernama Dropdown. Di Bootstrap 6 namanya Menu.

#### Kapan dipakai

- Aksi tambahan pada satu baris tabel atau satu Card, misalnya Ubah, Duplikat, Hapus.
- Menu akun di Navbar yang dibuka dari Avatar.
- Tiga sampai delapan aksi yang tidak muat sebagai tombol.

#### Kapan tidak dipakai

- Memilih nilai untuk form. Pakai Select.
- Hanya satu atau dua aksi. Tampilkan sebagai Button.
- Berpindah halaman utama. Pakai Navbar atau Sidebar.

#### Anatomi

1. Pembungkus: `span.xui-menu-wrap`.
2. Tombol pembuka: elemen `<button>` dengan `data-bs-toggle="menu"` dan `aria-expanded`.
3. Daftar: `div.menu.xui-menu`. Harus ditulis tepat sesudah tombol pembuka.
4. Butir: `button.menu-item` atau `a.menu-item`, berisi ikon dan teks.
5. Pemisah (opsional): `hr.menu-divider`.
6. Pesan (opsional): `p.xui-menu-message` untuk keadaan memuat atau gagal.

#### Varian

| Varian | Class atau atribut | Kapan dipakai |
| --- | --- | --- |
| default | `menu-item` | Aksi biasa. |
| danger | tambah `xui-menu-item-danger` | Aksi berbahaya. Ditaruh paling bawah, sesudah pemisah. |
| rata kanan | `data-bs-placement="bottom-end"` pada tombol pembuka | Tombol pembuka berada di tepi kanan layar. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar mengikuti isi. Teks `--xui-font-size-md` (14px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Hanya tombol pembuka yang terlihat. | Tidak perlu apa pun. |
| hover | Butir berlatar `--xui-bg-muted`. | Arahkan kursor ke butir. |
| focus | Cincin fokus `--xui-focus-ring` pada butir. | Tombol panah atas dan bawah. |
| active | Menu terbuka, `aria-expanded="true"` pada tombol pembuka. | Klik tombol pembuka, atau tekan Enter. |
| disabled | Butir `--xui-text-muted`, atau tombol pembuka terkunci. | Atribut `disabled`. |
| loading | Spinner dan teks "Memuat" menggantikan daftar. | Prop `loading`. |
| error | Pesan `--xui-danger-text` menggantikan daftar. | Prop `error`. |

#### Kode HTML

```html
<div class="hstack gap-4 flex-wrap align-items-start">
  <span class="xui-menu-wrap">
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="menu" aria-expanded="false"><span>Aksi</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
    <div class="menu xui-menu">
      <button type="button" class="menu-item"><i class="bi bi-pencil" aria-hidden="true"></i><span>Ubah</span></button>
      <button type="button" class="menu-item"><i class="bi bi-copy" aria-hidden="true"></i><span>Duplikat</span></button>
      <button type="button" class="menu-item disabled" disabled><i class="bi bi-archive" aria-hidden="true"></i><span>Arsipkan</span></button>
      <hr class="menu-divider">
      <button type="button" class="menu-item xui-menu-item-danger"><i class="bi bi-trash" aria-hidden="true"></i><span>Hapus</span></button>
    </div>
  </span>

  <span class="xui-menu-wrap">
    <button type="button" class="avatar xui-avatar" data-bs-toggle="menu" data-bs-placement="bottom-end" aria-expanded="false" aria-label="Buka menu akun Arbianto Mauday"><span aria-hidden="true">AM</span></button>
    <div class="menu xui-menu">
      <a class="menu-item" href="#menuContohProfil"><i class="bi bi-person" aria-hidden="true"></i><span>Profil saya</span></a>
      <a class="menu-item" href="#menuContohLog"><i class="bi bi-clock-history" aria-hidden="true"></i><span>Log aktivitas</span></a>
      <hr class="menu-divider">
      <a class="menu-item" href="#menuContohKeluar"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>Keluar</span></a>
    </div>
  </span>

  <span class="xui-menu-wrap">
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="menu" aria-expanded="false"><span>Pindahkan ke</span></button>
    <div class="menu xui-menu" aria-busy="true">
      <p class="xui-menu-message" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memuat</span></p>
    </div>
  </span>

  <span class="xui-menu-wrap">
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="menu" aria-expanded="false"><span>Tugaskan ke</span></button>
    <div class="menu xui-menu">
      <p class="xui-menu-message xui-menu-message-error" role="alert">Daftar gagal dimuat.</p>
    </div>
  </span>

  <span class="xui-menu-wrap">
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="menu" aria-expanded="false" disabled><span>Tidak tersedia</span></button>
    <div class="menu xui-menu"></div>
  </span>
</div>
```

#### Kode React

```tsx
import { Menu } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Menu
      trigger={<span>Aksi</span>}
      items={[
        { id: 'ubah', label: 'Ubah', icon: 'pencil', onSelect: () => console.log('ubah') },
        { id: 'duplikat', label: 'Duplikat', icon: 'copy', onSelect: () => console.log('duplikat') },
        { id: 'hapus', label: 'Hapus', icon: 'trash', danger: true, dividerBefore: true, onSelect: () => console.log('hapus') },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | wajib | Isi tombol pembuka. |
| `triggerLabel` | `string` | tidak ada | Nama tombol untuk pembaca layar. Wajib jika isinya hanya ikon. |
| `triggerClassName` | `string` | `'xui-button btn-outline theme-secondary'` | Class tombol pembuka. |
| `items` | `MenuItem[]` | wajib | Daftar butir. |
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end' \| 'right-start' \| 'left-start'` | `'bottom-start'` | Posisi menu. |
| `disabled` | `boolean` | `false` | Mengunci tombol pembuka. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `MenuItem`: `id: string`, `label: ReactNode`, `icon?: string`, `onSelect?: () => void`, `href?: string`, `danger?: boolean`, `disabled?: boolean`, `dividerBefore?: boolean`.

Komponen React memasang class `Menu` dari paket `bootstrap`. Posisi dihitung oleh Floating UI.

#### Aksesibilitas

- Tombol pembuka memakai `aria-expanded`. Nilainya diatur otomatis oleh JavaScript Bootstrap 6.
- Tombol panah atas dan bawah berpindah butir. Esc menutup menu dan mengembalikan fokus ke tombol pembuka.
- Tombol pembuka yang hanya berisi ikon wajib punya `aria-label`.
- Aksi berbahaya dibedakan dengan warna dan dengan posisi di bawah pemisah. Tetap minta konfirmasi lewat Modal.

#### Contoh benar dan salah

Benar: aksi berbahaya di bawah pemisah.

```tsx
<Menu trigger={<span>Aksi</span>} items={[{ id: 'ubah', label: 'Ubah' }, { id: 'hapus', label: 'Hapus', danger: true, dividerBefore: true }]} />
```

Salah: struktur Dropdown Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Aksi</button>
  <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Ubah</a></li></ul>
</div>
```
<!-- salah:selesai -->

### Drawer

Status: stable. Versi: 1.0.0. React: `<Drawer>`. Sumber: `components/drawer`.

#### Kegunaan

Drawer adalah panel yang masuk dari sisi layar dan menutupi sebagian halaman. Di Bootstrap 5 komponen ini bernama Offcanvas. Di Bootstrap 6 namanya Drawer dan memakai elemen HTML `<dialog>`.

#### Kapan dipakai

- Mengubah atau melihat detail satu data tanpa meninggalkan daftar, misalnya "Ubah karyawan".
- Form dengan lebih dari lima field yang tidak butuh halaman sendiri.
- Menampilkan Sidebar di layar kecil.

#### Kapan tidak dipakai

- Konfirmasi singkat. Pakai Modal.
- Pemberitahuan. Pakai Toast.
- Isi yang butuh seluruh lebar layar. Pakai halaman sendiri.

#### Anatomi

1. Wadah: `dialog.drawer.xui-drawer` ditambah `drawer-end` (kanan) atau `drawer-start` (kiri).
2. Kepala: `div.drawer-header` berisi judul `h2.drawer-title`, keterangan `p.xui-drawer-description` (opsional), dan tombol tutup `button.btn-close`.
3. Isi: `div.drawer-body`. Bisa digulir.
4. Kaki (opsional): `div.drawer-footer`. Tombol utama paling kanan.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| end | `drawer-end` | Pilihan utama. Detail dan form. |
| start | `drawer-start` | Navigasi di layar kecil. |

#### Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| sm | `xui-drawer-sm` | `--xui-size-sidebar` (320px) |
| md | tanpa class tambahan | `--xui-size-drawer` (576px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Tidak terlihat. | Tidak perlu apa pun. |
| hover | Tombol di dalam Drawer mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Saat dibuka, fokus pindah ke dalam Drawer dan terkurung di sana. | Buka Drawer. |
| active | Terbuka, halaman di belakangnya gelap. | `data-bs-toggle="drawer"` atau prop `open`. |
| disabled | Tombol pembuka memakai atribut `disabled`. | Atribut `disabled` pada tombol pembuka. |
| loading | Spinner dan teks "Menyimpan" di kaki. Tombol tutup terkunci. | Prop `loading`. |
| error | Alert merah di atas isi. | Prop `error`. |

#### Kode HTML

```html
<div class="hstack gap-3 flex-wrap">
  <button type="button" class="xui-button btn-solid theme-primary" data-bs-toggle="drawer" data-bs-target="#drawerContohUbah"><span>Ubah karyawan</span></button>
  <button type="button" class="xui-button btn-outline theme-secondary" data-bs-toggle="drawer" data-bs-target="#drawerContohMenu"><span>Buka dari kiri</span></button>
</div>

<dialog class="drawer drawer-end xui-drawer" id="drawerContohUbah" aria-labelledby="drawerContohUbahJudul" aria-describedby="drawerContohUbahKet">
  <div class="drawer-header">
    <div class="min-w-0">
      <h2 class="drawer-title" id="drawerContohUbahJudul">Ubah karyawan</h2>
      <p class="xui-drawer-description" id="drawerContohUbahKet">Perubahan berlaku setelah disimpan.</p>
    </div>
    <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Tutup"></button>
  </div>
  <div class="drawer-body">
    <div class="alert theme-danger mb-0" role="alert">Email sudah dipakai karyawan lain.</div>
    <div class="form-field xui-field">
      <label for="drawerContohNama" class="form-label">Nama lengkap</label>
      <input type="text" class="form-control xui-input" id="drawerContohNama" value="Dewi Lestari">
    </div>
    <div class="form-field xui-field">
      <label for="drawerContohEmail" class="form-label">Email</label>
      <input type="email" class="form-control xui-input is-invalid" id="drawerContohEmail" value="dewi@globalxtreme.dev" aria-invalid="true">
    </div>
  </div>
  <div class="drawer-footer">
    <span class="xui-drawer-busy" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Menyimpan</span></span>
    <button type="button" class="xui-button btn-outline theme-secondary" data-bs-dismiss="drawer"><span>Batal</span></button>
    <button type="button" class="xui-button btn-solid theme-primary" disabled aria-busy="true"><span>Simpan</span></button>
  </div>
</dialog>

<dialog class="drawer drawer-start xui-drawer xui-drawer-sm" id="drawerContohMenu" aria-labelledby="drawerContohMenuJudul">
  <div class="drawer-header">
    <h2 class="drawer-title" id="drawerContohMenuJudul">Menu</h2>
    <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Tutup"></button>
  </div>
  <div class="drawer-body">
    <p class="mb-0">Di layar kecil, Sidebar ditaruh di sini.</p>
  </div>
</dialog>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Button, Drawer, Input } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [buka, setBuka] = useState(false);
  const [nama, setNama] = useState('Dewi Lestari');
  return (
    <>
      <Button onClick={() => setBuka(true)}>Ubah karyawan</Button>
      <Drawer
        open={buka}
        onClose={() => setBuka(false)}
        title="Ubah karyawan"
        description="Perubahan berlaku setelah disimpan."
        footer={
          <>
            <Button variant="secondary" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={() => setBuka(false)}>Simpan</Button>
          </>
        }
      >
        <Input label="Nama lengkap" value={nama} onChange={(event) => setNama(event.target.value)} />
      </Drawer>
    </>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `open` | `boolean` | wajib | Drawer terbuka jika `true`. |
| `onClose` | `() => void` | wajib | Dipanggil saat pengguna menutup. |
| `title` | `ReactNode` | wajib | Judul. |
| `description` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `placement` | `'start' \| 'end'` | `'end'` | Sisi muncul. |
| `size` | `'sm' \| 'md'` | `'md'` | Lebar. |
| `footer` | `ReactNode` | tidak ada | Tombol di kaki. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `dismissible` | `boolean` | `true` | Boleh ditutup dengan Esc dan klik di luar. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | tidak ada | Isi. |

Komponen React memakai fungsi bawaan browser `showModal()` dan `close()`. Tidak perlu JavaScript Bootstrap.

#### Aksesibilitas

- Keyboard: Tab dan Shift+Tab berputar di dalam Drawer selama terbuka. Escape menutup Drawer dan mengembalikan fokus ke tombol pembuka.
- Elemen `<dialog>` mengurung fokus dan mengembalikannya ke tombol pembuka saat ditutup.
- Judul terhubung lewat `aria-labelledby`.
- Esc menutup Drawer, kecuali saat loading atau `dismissible` bernilai `false`.
- Tombol tutup punya `aria-label="Tutup"`.

#### Contoh benar dan salah

Benar: judul menyebut aksi dan datanya.

```tsx
<Drawer open={buka} onClose={tutup} title="Ubah karyawan">Isi form</Drawer>
```

Salah: struktur Offcanvas Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="offcanvas offcanvas-end" id="ubah">
  <div class="offcanvas-body">Isi form</div>
</div>
```
<!-- salah:selesai -->

### Search Input

Status: stable. Versi: 1.0.0. React: `<SearchInput>`. Sumber: `components/search-input`.

#### Kegunaan

Search Input adalah kotak cari. Ada ikon kaca pembesar di kiri dan tombol hapus di kanan yang muncul setelah pengguna mengetik.

#### Kapan dipakai

- Mencari di dalam daftar, tabel, atau seluruh aplikasi.
- Di Navbar, di atas tabel, atau di kepala Sidebar.

#### Kapan tidak dipakai

- Mengisi data form biasa. Pakai Input.
- Memilih dari daftar tetap yang pendek. Pakai Select.

#### Anatomi

1. Wadah field: `div.form-field.xui-field`.
2. Label: `label.form-label`. Biasanya disembunyikan dengan `visually-hidden`, tetapi wajib ada.
3. Pembungkus: `div.xui-search`.
4. Ikon: `i.bi.bi-search.xui-search-icon`.
5. Kontrol: `input[type="search"].form-control.xui-input.xui-search-input`.
6. Sisi kanan: `span.xui-search-end` berisi tombol hapus `button.xui-search-clear` atau spinner.
7. Pesan error (opsional): `div.invalid-feedback`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-search` | Satu varian. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Sama dengan Input, ditambah ikon `--xui-text-muted`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin fokus. | Klik atau tekan Tab. |
| active | Ada teks. Tombol hapus muncul di kanan. | Mengetik. |
| disabled | Latar `--xui-bg-muted`. | Atribut `disabled`. |
| loading | Spinner di kanan. `aria-busy="true"`. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-4 xui-form-narrow">
  <div class="form-field xui-field">
    <label for="searchContohKosong" class="form-label visually-hidden">Cari tugas</label>
    <div class="xui-search">
      <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
      <input type="search" class="form-control xui-input xui-search-input" id="searchContohKosong" placeholder="Cari tugas, board, atau orang">
      <span class="xui-search-end"></span>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="searchContohIsi" class="form-label visually-hidden">Cari pelanggan</label>
    <div class="xui-search">
      <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
      <input type="search" class="form-control xui-input xui-search-input" id="searchContohIsi" value="Villa Senja">
      <span class="xui-search-end">
        <button type="button" class="xui-search-clear" aria-label="Hapus pencarian"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
      </span>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="searchContohMuat" class="form-label visually-hidden">Cari tiket</label>
    <div class="xui-search">
      <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
      <input type="search" class="form-control xui-input xui-search-input form-control-sm" id="searchContohMuat" value="internet lambat" aria-busy="true">
      <span class="xui-search-end"><span class="spinner-border spinner-sm" role="status" aria-label="Mencari"></span></span>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="searchContohGagal" class="form-label visually-hidden">Cari pengguna</label>
    <div class="xui-search">
      <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
      <input type="search" class="form-control xui-input xui-search-input is-invalid" id="searchContohGagal" value="a" aria-invalid="true" aria-describedby="searchContohGagalError">
      <span class="xui-search-end"></span>
    </div>
    <div class="invalid-feedback d-block" id="searchContohGagalError">Ketik minimal 2 huruf.</div>
  </div>
  <div class="form-field xui-field">
    <label for="searchContohMati" class="form-label visually-hidden">Cari arsip</label>
    <div class="xui-search">
      <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
      <input type="search" class="form-control xui-input xui-search-input" id="searchContohMati" placeholder="Pencarian arsip tidak tersedia" disabled>
      <span class="xui-search-end"></span>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { SearchInput } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [kata, setKata] = useState('');
  return <SearchInput label="Cari tugas" placeholder="Cari tugas, board, atau orang" value={kata} onChange={setKata} />;
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Label untuk pembaca layar. |
| `showLabel` | `boolean` | `false` | Menampilkan label di atas kontrol. |
| `value` | `string` | wajib | Teks saat ini. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan teks baru. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `loading` | `boolean` | `false` | Spinner di kanan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |

Atribut `<input>` lain, misalnya `placeholder` dan `disabled`, diteruskan apa adanya.

#### Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak cari, lalu ketik. Tombol hapus dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Label wajib ada walaupun disembunyikan. Placeholder bukan pengganti label.
- Kontrol memakai `type="search"`. Pembaca layar menyebutnya kotak cari.
- Tombol hapus punya `aria-label="Hapus pencarian"`.
- Jika kotak cari berdiri sendiri di halaman, bungkus dengan `<form role="search">`.

#### Contoh benar dan salah

Benar: label tersembunyi tetapi ada.

```tsx
<SearchInput label="Cari pelanggan" value={kata} onChange={setKata} />
```

Salah: tanpa label dan ikon diberi warna langsung.

<!-- salah:mulai -->
```html
<i class="bi bi-search" style="color: #94a4b8"></i><input type="text" placeholder="Cari">
```
<!-- salah:selesai -->

### Password Input

Status: stable. Versi: 1.1.0. React: `<PasswordInput>`. Sumber: `components/password-input`.

#### Kegunaan

Password Input menerima password. Isinya tersembunyi, dan ada tombol bergambar mata untuk menampilkannya sebentar.

#### Kapan dipakai

- Halaman login, ganti password, dan pembuatan akun.
- Data rahasia lain yang diketik pengguna, misalnya kunci API.

#### Kapan tidak dipakai

- Teks biasa. Pakai Input.
- Kode sekali pakai (OTP). Pakai komponen OTP Bootstrap 6.

#### Anatomi

1. Wadah field: `div.form-field.xui-field`.
2. Label: `label.form-label`.
3. Pembungkus: `div.xui-password`.
4. Kontrol: `input.form-control.xui-input.xui-password-input`. Atribut `type` berganti antara `password` dan `text`.
5. Tombol mata: `button.xui-password-toggle` dengan `aria-pressed`.
6. Teks bantuan (opsional): `div.form-text`. Pesan error (opsional): `div.invalid-feedback`.

#### Varian

| Varian | Atribut | Kapan dipakai |
| --- | --- | --- |
| password saat ini | `autocomplete="current-password"` | Halaman login. |
| password baru | `autocomplete="new-password"` | Ganti password dan pendaftaran. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px). Dipakai di halaman login. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Isi tersembunyi sebagai titik. Ikon `bi-eye`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. Tombol mata berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin fokus. | Klik atau tekan Tab. |
| active | Isi terlihat. Ikon `bi-eye-slash`, `aria-pressed="true"`. | Klik tombol mata. |
| disabled | Latar `--xui-bg-muted`, tombol mata terkunci. | Atribut `disabled`. |
| loading | Spinner dan teks "Memeriksa" di bawah kontrol. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-4 xui-form-narrow">
  <div class="form-field xui-field">
    <label for="passwordContohMasuk" class="form-label">Password<span class="xui-field-required" aria-hidden="true"> *</span></label>
    <div class="xui-password">
      <input type="password" class="form-control xui-input xui-password-input form-control-lg" id="passwordContohMasuk" value="rahasia123" autocomplete="current-password" required>
      <button type="button" class="xui-password-toggle" aria-label="Tampilkan password" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button>
    </div>
  </div>
  <div class="form-field xui-field">
    <label for="passwordContohBaru" class="form-label">Password baru</label>
    <div class="xui-password">
      <input type="text" class="form-control xui-input xui-password-input" id="passwordContohBaru" value="Bali2026!" autocomplete="new-password" aria-describedby="passwordContohBaruHint">
      <button type="button" class="xui-password-toggle" aria-label="Sembunyikan password" aria-pressed="true"><i class="bi bi-eye-slash" aria-hidden="true"></i></button>
    </div>
    <div class="form-text" id="passwordContohBaruHint">Minimal 8 karakter, berisi huruf dan angka.</div>
  </div>
  <div class="form-field xui-field">
    <label for="passwordContohSalah" class="form-label">Ulangi password</label>
    <div class="xui-password">
      <input type="password" class="form-control xui-input xui-password-input is-invalid" id="passwordContohSalah" value="bali" autocomplete="new-password" aria-invalid="true" aria-describedby="passwordContohSalahError">
      <button type="button" class="xui-password-toggle" aria-label="Tampilkan password" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button>
    </div>
    <div class="invalid-feedback d-block" id="passwordContohSalahError">Password tidak sama. Ketik ulang.</div>
  </div>
  <div class="form-field xui-field">
    <label for="passwordContohMati" class="form-label">Password lama</label>
    <div class="xui-password">
      <input type="password" class="form-control xui-input xui-password-input" id="passwordContohMati" value="tersimpan" disabled>
      <button type="button" class="xui-password-toggle" aria-label="Tampilkan password" aria-pressed="false" disabled><i class="bi bi-eye" aria-hidden="true"></i></button>
    </div>
    <div class="xui-field-busy" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memeriksa</span></div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { PasswordInput } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [password, setPassword] = useState('');
  return (
    <PasswordInput
      label="Password"
      size="lg"
      required
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      error={password !== '' && password.length < 8 ? 'Password minimal 8 karakter.' : undefined}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri input, misalnya gembok. |
| `tinted` | `boolean` | `false` | Latar biru muda seperti di halaman login. |
| `labelAction` | `ReactNode` | tidak ada | Tautan di kanan label, misalnya "Lupa password?". |
| `autoComplete` | `string` | `'current-password'` | Isi `new-password` untuk password baru. |

Atribut `<input>` lain, misalnya `value`, `onChange`, `required`, dan `disabled`, diteruskan apa adanya.

#### Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak, lalu Tab sekali lagi ke tombol lihat sandi. Enter atau Spasi menampilkan atau menyembunyikan sandi.
- Tombol mata punya `aria-label` yang berganti: "Tampilkan password" atau "Sembunyikan password".
- `aria-pressed` memberi tahu apakah password sedang terlihat.
- Atribut `autocomplete` membantu pengelola password mengisi otomatis.
- Jangan mematikan fitur tempel (paste) pada kolom password.

#### Contoh benar dan salah

Benar: syarat password ditulis sebagai teks bantuan.

```tsx
<PasswordInput label="Password baru" autoComplete="new-password" hint="Minimal 8 karakter, berisi huruf dan angka." />
```

Salah: tombol mata tanpa nama dan tanpa label.

<!-- salah:mulai -->
```html
<input type="password" placeholder="Password"><button><i class="bi bi-eye"></i></button>
```
<!-- salah:selesai -->

### Chip Filter

Status: stable. Versi: 1.1.0. React: `<ChipFilter>`. Sumber: `components/chip-filter`.

#### Kegunaan

Chip Filter adalah deretan pil kecil yang bisa ditekan. Setiap pil menyalakan atau mematikan satu saringan data, misalnya status tiket.

#### Kapan dipakai

- Menyaring daftar dengan dua sampai tujuh pilihan yang sering dipakai.
- Pilihan perlu terlihat semua tanpa membuka menu.

#### Kapan tidak dipakai

- Lebih dari tujuh pilihan. Pakai Select.
- Menampilkan status data saja, tanpa bisa ditekan. Pakai Badge.
- Berpindah tampilan. Pakai Tabs atau Segmented Control.

#### Anatomi

1. Kelompok: `div.xui-chip-group` dengan `role="group"` dan `aria-label`.
2. Chip: `button.chip.xui-chip` dengan `aria-pressed`. Chip terpilih memakai class `active`.
3. Jumlah (opsional): `span.xui-chip-count`.
4. Pesan error (opsional): `p.xui-chip-message`.

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| pilih banyak | prop `multiple` bernilai `true` | Beberapa saringan boleh aktif bersamaan. |
| pilih satu | prop `multiple={false}` | Hanya satu saringan aktif. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis `--xui-border-strong`, teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary-subtle`, garis `--xui-primary`. | Class `active` dan `aria-pressed="true"`. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled`. |
| loading | Spinner di ujung deretan, semua chip terkunci. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah deretan. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-4">
  <div class="xui-chip-bar">
    <div class="xui-chip-group" role="group" aria-label="Rentang tanggal">
      <button type="button" class="chip xui-chip active" aria-pressed="true">Hari ini</button>
      <button type="button" class="chip xui-chip" aria-pressed="false">Kemarin</button>
      <button type="button" class="chip xui-chip" aria-pressed="false">7 hari</button>
      <button type="button" class="chip xui-chip" aria-pressed="false">Bulan ini</button>
      <button type="button" class="chip xui-chip" aria-pressed="false"><i class="bi bi-calendar3" aria-hidden="true"></i>Atur sendiri</button>
    </div>
    <p class="xui-chip-bar-meta mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i><span>12 Des 2026 – 12 Des 2026</span></p>
  </div>
  <div class="xui-chip-group" role="group" aria-label="Filter status tiket">
    <button type="button" class="chip xui-chip active" aria-pressed="true">Semua<span class="xui-chip-count">128</span></button>
    <button type="button" class="chip xui-chip" aria-pressed="false">Terbuka<span class="xui-chip-count">42</span></button>
    <button type="button" class="chip xui-chip" aria-pressed="false">Menunggu pelanggan<span class="xui-chip-count">17</span></button>
    <button type="button" class="chip xui-chip" aria-pressed="false">Selesai<span class="xui-chip-count">69</span></button>
    <button type="button" class="chip xui-chip" aria-pressed="false" disabled>Arsip</button>
  </div>
  <div>
    <div class="xui-chip-group" role="group" aria-label="Filter prioritas, sedang dimuat" aria-busy="true">
      <button type="button" class="chip xui-chip active" aria-pressed="true" disabled>Tinggi</button>
      <button type="button" class="chip xui-chip" aria-pressed="false" disabled>Sedang</button>
      <span class="spinner-border spinner-sm" role="status" aria-label="Memuat"></span>
    </div>
    <p class="xui-chip-message" role="alert">Filter gagal diterapkan. Coba lagi.</p>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { ChipFilter } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [status, setStatus] = useState<string[]>(['terbuka']);
  return (
    <ChipFilter
      label="Filter status tiket"
      value={status}
      onChange={setStatus}
      options={[
        { value: 'terbuka', label: 'Terbuka', count: 42 },
        { value: 'menunggu', label: 'Menunggu pelanggan', count: 17 },
        { value: 'selesai', label: 'Selesai', count: 69 },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `ChipFilterOption[]` | wajib | Daftar pilihan. |
| `value` | `string[]` | wajib | Nilai terpilih. |
| `onChange` | `(value: string[]) => void` | wajib | Dipanggil saat pilihan berubah. |
| `multiple` | `boolean` | `true` | Boleh memilih lebih dari satu. |
| `disabled` | `boolean` | `false` | Mengunci semua chip. |
| `loading` | `boolean` | `false` | Spinner dan mengunci chip. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChipFilterOption`: `value: string`, `label: ReactNode`, `count?: number`, `disabled?: boolean`.

#### Aksesibilitas

- Keyboard: Tab berpindah antar chip. Enter atau Spasi menyalakan atau mematikan chip.
- Setiap chip adalah `<button>` dengan `aria-pressed`, sehingga pembaca layar menyebut "ditekan" atau "tidak ditekan".
- Kelompok memakai `role="group"` dan `aria-label`.
- Chip terpilih dibedakan dengan garis dan latar, bukan warna teks saja.

#### Contoh benar dan salah

Benar: label pendek dan jumlah data ditampilkan.

```tsx
<ChipFilter label="Filter prioritas" value={nilai} onChange={ubah} options={[{ value: 'tinggi', label: 'Tinggi', count: 5 }]} />
```

Salah: chip dibuat dari `div` sehingga tidak bisa dicapai dengan keyboard.

<!-- salah:mulai -->
```html
<div class="chip" onclick="saring()">Terbuka</div>
```
<!-- salah:selesai -->

### Segmented Control

Status: stable. Versi: 1.1.0. React: `<SegmentedControl>`. Sumber: `components/segmented-control`.

#### Kegunaan

Segmented Control adalah bilah berisi dua sampai lima pilihan. Hanya satu pilihan yang aktif. Contohnya pengganti bahasa ID dan EN, atau rentang waktu 7 hari, 30 hari, dan 90 hari.

#### Kapan dipakai

- Mengganti cara melihat data yang sama, dan hasilnya langsung terlihat.
- Pilihan sedikit, pendek, dan setara.

#### Kapan tidak dipakai

- Setiap pilihan punya panel isi sendiri. Pakai Tabs.
- Lebih dari lima pilihan. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Chip Filter.
- Pilihan di dalam form yang dikirim dengan tombol Simpan. Pakai Radio.

#### Anatomi

1. Bilah: `div.xui-segmented` dengan `role="radiogroup"` dan `aria-label`.
2. Pilihan: `label.xui-segmented-option` berisi `input[type="radio"]` (tersembunyi), ikon (opsional), dan teks.
3. Pembungkus (opsional): `div.xui-segmented-wrap` dan `div.xui-segmented-row` jika butuh spinner atau pesan error.

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| teks | hanya `span` | Pilihan utama. |
| ikon dan teks | tambah `i.bi` sebelum teks | Pengganti tampilan, misalnya Tabel dan Kanban. |

#### Ukuran

| Ukuran | Class | Tinggi pilihan |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |
| sm | `xui-segmented-sm` | `--xui-size-icon-lg` (24px). Untuk pengganti bahasa di halaman login. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Bilah `--xui-bg-muted`, teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada pilihan. | Tekan Tab, lalu tombol panah. |
| active | Pilihan terpilih berlatar `--xui-bg-surface` dengan bayangan `--xui-shadow-xs`. | Atribut `checked` pada radio. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled` pada radio. |
| loading | Spinner di samping bilah, semua pilihan terkunci. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah bilah. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-4 align-items-start">
  <div class="xui-segmented" role="radiogroup" aria-label="Rentang waktu">
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohRentang" value="7"><span>7 hari</span></label>
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohRentang" value="30" checked><span>30 hari</span></label>
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohRentang" value="90"><span>90 hari</span></label>
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohRentang" value="365" disabled><span>1 tahun</span></label>
  </div>

  <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Tampilan board">
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohTampilan" value="tabel" checked><i class="bi bi-table" aria-hidden="true"></i><span>Tabel</span></label>
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohTampilan" value="kanban"><i class="bi bi-kanban" aria-hidden="true"></i><span>Kanban</span></label>
    <label class="xui-segmented-option"><input type="radio" name="segmentedContohTampilan" value="kalender"><i class="bi bi-calendar3" aria-hidden="true"></i><span>Kalender</span></label>
  </div>

  <div class="xui-segmented-wrap">
    <div class="xui-segmented-row">
      <div class="xui-segmented" role="radiogroup" aria-label="Bahasa, sedang dimuat" aria-busy="true">
        <label class="xui-segmented-option"><input type="radio" name="segmentedContohBahasa" value="id" checked disabled><span>ID</span></label>
        <label class="xui-segmented-option"><input type="radio" name="segmentedContohBahasa" value="en" disabled><span>EN</span></label>
      </div>
      <span class="spinner-border spinner-sm" role="status" aria-label="Memuat"></span>
    </div>
    <p class="xui-segmented-message" role="alert">Bahasa gagal diganti. Coba lagi.</p>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { SegmentedControl } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [rentang, setRentang] = useState('30');
  return (
    <SegmentedControl
      label="Rentang waktu"
      value={rentang}
      onChange={setRentang}
      options={[
        { value: '7', label: '7 hari' },
        { value: '30', label: '30 hari' },
        { value: '90', label: '90 hari' },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `SegmentedOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `disabled` | `boolean` | `false` | Mengunci semua pilihan. |
| `loading` | `boolean` | `false` | Spinner dan mengunci pilihan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SegmentedOption`: `value: string`, `label: ReactNode`, `icon?: string`, `disabled?: boolean`.

#### Aksesibilitas

- Di dalamnya adalah radio asli. Tombol panah berpindah pilihan, sama seperti kelompok radio.
- Bilah memakai `role="radiogroup"` dan `aria-label`.
- Pilihan aktif dibedakan dengan latar dan bayangan, bukan warna teks saja.

#### Contoh benar dan salah

Benar: pilihan pendek dan setara.

```tsx
<SegmentedControl label="Bahasa" size="sm" value={bahasa} onChange={setBahasa} options={[{ value: 'id', label: 'ID' }, { value: 'en', label: 'EN' }]} />
```

Salah: deretan tombol Bootstrap 5 tanpa keterangan mana yang aktif untuk pembaca layar.

<!-- salah:mulai -->
```html
<div class="btn-group">
  <button class="btn btn-primary">7 hari</button>
  <button class="btn btn-outline-primary">30 hari</button>
</div>
```
<!-- salah:selesai -->

### Stat Card

Status: stable. Versi: 2.0.0. React: `<StatCard>`. Sumber: `components/stat-card`.

#### Kegunaan

Stat Card menampilkan satu angka penting dengan labelnya, misalnya "Tiket terbuka: 128". Stat Card juga bisa menunjukkan apakah angka itu naik atau turun.

#### Kapan dipakai

- Baris ringkasan di bagian atas dashboard.
- Dua sampai empat angka kunci yang perlu terlihat sekilas.

#### Kapan tidak dipakai

- Banyak angka yang perlu dibandingkan. Pakai Table.
- Isi berupa teks atau form. Pakai Card.
- Lebih dari empat kartu dalam satu baris. Pilih angka yang paling penting.

#### Anatomi

1. Wadah: `section.card.xui-card.xui-card-sm.xui-stat-card`.
2. Isi: `div.card-body` berisi kotak ikon di kiri, lalu `div.xui-stat-card-main`.
3. Label: `p.xui-stat-card-label`. Huruf besar kecil.
4. Nilai: `p.xui-stat-card-value`. Tebal dan berwarna menurut makna.
5. Kaki: `div.xui-stat-card-foot` berisi Badge perubahan dan keterangan.
6. Kotak ikon (opsional): `span.xui-stat-card-icon`. Ukuran 44px, sudut `--xui-radius-lg`.
7. Garis kemajuan (opsional): `div.xui-stat-card-progress` dengan `role="progressbar"`. Lebarnya diisi lewat `style="--_progress: 80%"`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-stat-card` | Angka baca saja. |
| interactive | elemen `<a>` ditambah `xui-card-interactive` | Kartu membuka halaman rincian. |
| danger | tambah `xui-stat-card-danger` | Angka yang buruk, misalnya tiket belum ditangani. |
| warning | tambah `xui-stat-card-warning` | Angka yang perlu perhatian, misalnya antrean baru. |
| success | tambah `xui-stat-card-success` | Angka yang baik, misalnya tiket selesai. |
| info | tambah `xui-stat-card-info` | Angka netral yang perlu dibedakan. |

Warna Badge perubahan mengikuti makna, bukan arah. Tiket terbuka yang naik memakai `theme-danger`. Tugas selesai yang naik memakai `theme-success`.

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Nilai `--xui-font-size-2xl` (24px), seperti kartu Operations snapshot di screenshot. Lebar mengikuti kolom grid. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Sama dengan Card ukuran sm. | Tidak perlu apa pun. |
| hover | Hanya varian interactive: garis dan bayangan lebih tegas. | Arahkan kursor. |
| focus | Hanya varian interactive: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian interactive: latar `--xui-bg-subtle`. | Sedang ditekan. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Nilai diganti garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Nilai diganti tanda pisah, garis `--xui-danger-border`, pesan di kaki. | Prop `error`. |

#### Kode HTML

```html
<div class="row g-4">
  <div class="col-12 md:col-6 xl:col-4">
    <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-danger">
      <div class="card-body">
        <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
        <div class="xui-stat-card-main">
          <p class="xui-stat-card-label">Perlu investigasi</p>
          <p class="xui-stat-card-value">6</p>
          <div class="xui-stat-card-foot"><span>Belum diinvestigasi setelah H+1</span></div>
          <div class="xui-stat-card-progress" role="progressbar" aria-label="Bagian yang perlu investigasi" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" style="--_progress: 80%"><span></span></div>
        </div>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6 xl:col-4">
    <a class="card xui-card xui-card-sm xui-stat-card xui-stat-card-success xui-card-interactive" href="#statContohSelesai">
      <div class="card-body">
        <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-check-lg"></i></span>
        <div class="xui-stat-card-main">
          <p class="xui-stat-card-label">Selesai</p>
          <p class="xui-stat-card-value">1127</p>
          <div class="xui-stat-card-foot">
            <span class="badge xui-badge badge-subtle theme-success"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span class="visually-hidden">naik</span>3%</span>
            <span>1284 dibuat pada 1 Des 2026 – 12 Des 2026</span>
          </div>
        </div>
      </div>
    </a>
  </div>
  <div class="col-12 md:col-6 xl:col-4">
    <section class="card xui-card xui-card-sm xui-stat-card">
      <div class="card-body">
        <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-arrow-clockwise"></i></span>
        <div class="xui-stat-card-main">
          <p class="xui-stat-card-label">Sedang dikerjakan</p>
          <p class="xui-stat-card-value">8</p>
          <div class="xui-stat-card-foot"><span>Sedang dikerjakan dan menunggu pelanggan</span></div>
        </div>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6 xl:col-4">
    <section class="card xui-card xui-card-sm xui-stat-card" aria-busy="true">
      <div class="card-body">
        <div class="xui-stat-card-main">
          <p class="xui-stat-card-label">Waktu respons rata-rata</p>
          <div class="placeholder-glow" role="status"><span class="visually-hidden">Memuat</span><span class="placeholder placeholder-lg w-50"></span></div>
          <div class="xui-stat-card-foot"></div>
        </div>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6 xl:col-4">
    <section class="card xui-card xui-card-sm xui-stat-card xui-card-error xui-stat-card-error">
      <div class="card-body">
        <div class="xui-stat-card-main">
          <p class="xui-stat-card-label">Tugas berisiko</p>
          <p class="xui-stat-card-value">–</p>
          <div class="xui-stat-card-foot"><span role="alert">Gagal dimuat. Muat ulang halaman.</span></div>
        </div>
      </div>
    </section>
  </div>
</div>
```

#### Kode React

```tsx
import { StatCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="row g-4">
      <div className="col-12 md:col-6">
        <StatCard label="Tiket terbuka" value="128" icon="inbox" trend={{ direction: 'up', text: '12%', tone: 'danger' }} helper="dibanding minggu lalu" />
      </div>
      <div className="col-12 md:col-6">
        <StatCard label="Selesai tepat waktu" value="94%" icon="check2-circle" trend={{ direction: 'up', text: '3%', tone: 'success' }} href="/laporan/sla" />
      </div>
    </div>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama angka. |
| `value` | `ReactNode` | wajib | Nilai utama. |
| `trend` | `StatCardTrend` | tidak ada | Perubahan. |
| `helper` | `ReactNode` | tidak ada | Keterangan kecil. |
| `icon` | `string` | tidak ada | Nama ikon tanpa awalan `bi-`. |
| `tone` | `'primary' \| 'danger' \| 'warning' \| 'success' \| 'info'` | `'primary'` | Makna angka. Mewarnai kotak ikon dan angka. |
| `progress` | `number` | tidak ada | Garis kemajuan 0 sampai 100. |
| `progressLabel` | `string` | tidak ada | Nama garis kemajuan untuk pembaca layar. |
| `href` | `string` | tidak ada | Menjadikan kartu sebuah tautan. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `StatCardTrend`: `direction: 'up' | 'down' | 'flat'`, `text: string`, `tone?: 'success' | 'danger' | 'neutral'`.

#### Aksesibilitas

- Keyboard: Stat card biasa tidak menerima fokus. Jika punya tautan, tautan dicapai dengan Tab dan dibuka dengan Enter.
- Arah perubahan punya teks tersembunyi "naik", "turun", atau "tetap". Panah dan warna saja tidak cukup.
- Ikon hiasan diberi `aria-hidden="true"`.
- Label ditulis sebelum nilai, sehingga pembaca layar menyebut "Tiket terbuka, 128".

#### Contoh benar dan salah

Benar: label jelas dan warna perubahan mengikuti makna.

```tsx
<StatCard label="Tugas terlambat" value="7" trend={{ direction: 'down', text: '2', tone: 'success' }} />
```

Salah: angka tanpa label dan warna ditulis langsung.

<!-- salah:mulai -->
```html
<div class="card"><h1 style="color: #16a34a">128</h1></div>
```
<!-- salah:selesai -->

### Page Hero

Status: stable. Versi: 2.0.0. React: `<PageHero>`. Sumber: `components/page-hero`.

#### Kegunaan

Page Hero adalah banner kepala halaman. Isinya label kecil, judul halaman, keterangan singkat, lalu tombol aksi di bawahnya. Bentuknya sama di setiap halaman pada screenshot: latar krem bergradasi, garis tepi tipis, dan ikon samar di pojok kanan bawah.

#### Kapan dipakai

- Di bagian paling atas isi setiap halaman, di bawah Navbar.
- Kepala bagian di dalam halaman, dengan varian plain.

#### Kapan tidak dipakai

- Halaman login. Halaman itu punya tata letak sendiri.
- Lebih dari satu Page Hero dalam satu halaman.

#### Anatomi

1. Wadah: `header.xui-page-hero`. Banner berlatar krem bergradasi dengan garis tepi tipis dan sudut `--xui-radius-lg`.
2. Bagian teks: `div.xui-page-hero-main`.
3. Label kecil (opsional): `p.xui-eyebrow`.
4. Judul: `h1.xui-page-hero-title`. Satu-satunya `h1` di halaman.
5. Keterangan (opsional): `p.xui-page-hero-text`.
6. Aksi (opsional): `div.xui-page-hero-actions`. Letaknya di bawah keterangan. Tombolnya pil ukuran sm. Keterangan kecil memakai `span.xui-page-hero-pill`.
7. Kotak samping (opsional): `div.xui-page-hero-aside` di pojok kanan atas.
8. Ikon hiasan (opsional): `i.xui-page-hero-mark` di pojok kanan bawah. Selalu `aria-hidden="true"`.
9. Pesan error (opsional): `div.alert.xui-page-hero-error`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| banner | `xui-page-hero` | Pilihan utama. Dipakai di puncak setiap halaman, persis seperti screenshot. |
| plain | tambah `xui-page-hero-plain` | Kepala bagian di dalam halaman, misalnya "Anggota tim". Tanpa latar. |

#### Ukuran

| Ukuran | Class | Ukuran judul |
| --- | --- | --- |
| banner | tanpa class tambahan | `--xui-font-size-3xl` (30px). Jarak dalam `--xui-space-7` atas bawah dan `--xui-space-8` kiri kanan. |
| plain | `xui-page-hero-plain` | `--xui-font-size-2xl` (24px) |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Banner krem dengan judul, keterangan, dan aksi. | Tidak perlu apa pun. |
| hover | Tidak berubah. Tombol aksi mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Cincin fokus pada tombol aksi. | Tekan Tab. |
| active | Tidak berubah. Tombol aksi mengikuti state active Button. | Klik tombol. |
| disabled | Tombol aksi memakai atribut `disabled`. Teks tetap terbaca. | Atribut `disabled` pada tombol. |
| loading | Judul dan keterangan diganti kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah selebar wadah di bawah teks. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-6">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Management</p>
      <h1 class="xui-page-hero-title">Pengguna</h1>
      <p class="xui-page-hero-text">Tentukan siapa yang boleh masuk dan apa yang boleh mereka ubah.</p>
      <div class="xui-page-hero-actions">
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
        <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Pengguna baru</span></button>
      </div>
    </div>
    <i class="bi bi-people xui-page-hero-mark" aria-hidden="true"></i>
  </header>

  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Tiket</p>
      <h1 class="xui-page-hero-title">Kotak Masuk Tiket</h1>
      <p class="xui-page-hero-text">Cari, saring, tugaskan, dan tangani tiket.</p>
      <div class="xui-page-hero-actions">
        <span class="xui-page-hero-pill">1 tiket</span>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-archive" aria-hidden="true"></i><span>Arsip</span></button>
        <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tiket baru</span></button>
      </div>
    </div>
    <div class="xui-page-hero-aside">
      <span class="xui-icon-button xui-icon-button-primary" aria-hidden="true"><i class="bi bi-broadcast"></i></span>
      <div>
        <p class="xui-eyebrow mb-0">Muat ulang otomatis</p>
        <p class="fw-bold mb-0">Tiap 2 menit · 20.42</p>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Muat ulang sekarang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
    </div>
    <i class="bi bi-inbox xui-page-hero-mark" aria-hidden="true"></i>
  </header>

  <header class="xui-page-hero xui-page-hero-plain">
    <div class="xui-page-hero-main">
      <h2 class="xui-page-hero-title">Anggota tim</h2>
      <p class="xui-page-hero-text">19 pengguna · Semua role</p>
    </div>
  </header>

  <header class="xui-page-hero" aria-busy="true">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Tiket</p>
      <div class="placeholder-glow vstack gap-2" role="status">
        <span class="visually-hidden">Memuat kepala halaman</span>
        <span class="placeholder placeholder-lg w-50"></span>
        <span class="placeholder w-75"></span>
      </div>
      <div class="xui-page-hero-actions">
        <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm" disabled><span>Balas</span></button>
      </div>
    </div>
    <div class="alert theme-danger mb-0 xui-page-hero-error" role="alert">Tiket gagal dimuat. Muat ulang halaman.</div>
  </header>
</div>
```

#### Kode React

```tsx
import { Button, PageHero } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <PageHero
      eyebrow="Management"
      title="Pengguna"
      description="Tentukan siapa yang boleh masuk dan apa yang boleh mereka ubah."
      icon="people"
      actions={
        <>
          <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-trash3" aria-hidden="true" />}>Sampah</Button>
          <Button size="sm" pill iconStart={<i className="bi bi-plus-circle" aria-hidden="true" />}>Pengguna baru</Button>
        </>
      }
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | tidak ada | Label kecil di atas judul. |
| `title` | `ReactNode` | wajib | Judul halaman. |
| `description` | `ReactNode` | tidak ada | Keterangan. |
| `actions` | `ReactNode` | tidak ada | Tombol aksi di bawah keterangan. |
| `aside` | `ReactNode` | tidak ada | Isi kotak di pojok kanan atas. |
| `icon` | `string` | tidak ada | Nama ikon hiasan di pojok kanan bawah. |
| `headingLevel` | `'h1' \| 'h2' \| 'h3'` | `'h1'` untuk banner, `'h2'` untuk plain | Tingkat judul. |
| `variant` | `'banner' \| 'plain'` | `'banner'` | Gaya. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Page hero tidak menerima fokus. Tombol dan tautan di dalamnya dicapai dengan Tab sesuai urutan tampilan.
- Judul memakai `<h1>`. Satu halaman hanya punya satu `<h1>`.
- Wadah memakai elemen `<header>`.
- Ikon hiasan diberi `aria-hidden="true"` supaya tidak dibaca.
- Paling banyak satu tombol utama (emas). Tombol lain memakai varian sekunder.
- Di layar sempit, kotak samping turun ke bawah teks secara otomatis.

#### Contoh benar dan salah

Benar: satu tombol utama dan judul pendek.

```tsx
<PageHero eyebrow="Boards" title="Spaces" icon="kanban" actions={<Button size="sm" pill>Space baru</Button>} />
```

Salah: dua tombol utama dan ukuran judul ditulis langsung.

<!-- salah:mulai -->
```html
<h1 style="font-size: 30px">Pengguna</h1>
<button class="btn btn-primary">Tambah</button><button class="btn btn-primary">Ekspor</button>
```
<!-- salah:selesai -->

### Choice Card

Status: stable. Versi: 1.1.0. React: `<ChoiceCard>`. Sumber: `components/choice-card`.

#### Kegunaan

Choice Card adalah pilihan tunggal berbentuk kartu. Setiap kartu punya ikon, judul, dan penjelasan. Contohnya memilih jenis board di dialog "Board baru".

#### Kapan dipakai

- Dua sampai enam pilihan yang butuh penjelasan singkat.
- Pilihan penting yang menentukan langkah berikutnya.

#### Kapan tidak dipakai

- Pilihan cukup dijelaskan dengan satu atau dua kata. Pakai Radio.
- Lebih dari enam pilihan. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Checkbox.

#### Anatomi

1. Kelompok: `fieldset.xui-choice-group.xui-field` ditambah `xui-choice-group-2` atau `xui-choice-group-3` untuk jumlah kolom.
2. Pertanyaan: `legend`.
3. Kartu: `label.xui-choice-card` berisi `input[type="radio"]` (tersembunyi).
4. Ikon (opsional): `span.xui-choice-card-icon`.
5. Teks: `span.xui-choice-card-body` berisi `span.xui-choice-card-title` dan `span.xui-choice-card-text`.
7. Pesan error (opsional): `p.xui-choice-message`.

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| dengan ikon | tambah `span.xui-choice-card-icon` | Pilihan punya lambang yang mudah dikenali. |
| tanpa ikon | tanpa elemen ikon | Pilihan berupa konsep, misalnya hak akses. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| 1 kolom | tanpa class tambahan | Kartu selebar wadah. |
| 2 kolom | `xui-choice-group-2` | Dua kartu per baris. Menjadi satu kolom di bawah 576px. |
| 3 kolom | `xui-choice-group-3` | Tiga kartu per baris. Menjadi satu kolom di bawah 576px. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis `--xui-border-strong`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis `--xui-border-control`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab, lalu tombol panah. |
| active | Garis `--xui-primary-border`, latar `--xui-primary-subtle`, ikon berwarna `--xui-primary-text`. Sama dengan pilihan "Space" di screenshot Board settings. | Atribut `checked`. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled` pada radio. |
| loading | Semua kartu terkunci, teks "Menyimpan pilihan" dengan spinner. | Prop `loading`. |
| error | Kartu yang belum dipilih bergaris `--xui-danger`, pesan di bawah. | Class `xui-choice-group-invalid` atau prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-6">
  <fieldset class="xui-choice-group xui-field xui-choice-group-2">
    <legend>Jenis board</legend>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohJenis" value="tabel" checked>
      <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-table"></i></span>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Tabel</span>
        <span class="xui-choice-card-text">Daftar tugas dalam baris dan kolom.</span>
      </span>
    </label>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohJenis" value="kanban">
      <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-kanban"></i></span>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Kanban</span>
        <span class="xui-choice-card-text">Kartu tugas yang digeser antar kolom status.</span>
      </span>
    </label>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohJenis" value="kalender">
      <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-calendar3"></i></span>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Kalender</span>
        <span class="xui-choice-card-text">Tugas ditaruh pada tanggal tenggatnya.</span>
      </span>
    </label>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohJenis" value="timeline" disabled>
      <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-bar-chart-steps"></i></span>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Timeline</span>
        <span class="xui-choice-card-text">Belum tersedia untuk paket ini.</span>
      </span>
    </label>
  </fieldset>

  <fieldset class="xui-choice-group xui-field xui-choice-group-2" aria-busy="true">
    <legend>Tampilan default</legend>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohTampil" value="list" checked disabled>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">List</span>
        <span class="xui-choice-card-text">Baris rapat, cocok untuk banyak tiket.</span>
      </span>
    </label>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohTampil" value="board" disabled>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Board</span>
        <span class="xui-choice-card-text">Kolom per status.</span>
      </span>
    </label>
    <div class="xui-field-busy" role="status">
      <span class="spinner-border spinner-sm" aria-hidden="true"></span>
      <span>Menyimpan pilihan</span>
    </div>
  </fieldset>

  <fieldset class="xui-choice-group xui-field xui-choice-group-2 xui-choice-group-invalid" aria-describedby="choiceContohAksesError">
    <legend>Siapa yang boleh melihat<span class="xui-field-required" aria-hidden="true"> *</span></legend>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohAkses" value="tim" required>
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Hanya tim</span>
        <span class="xui-choice-card-text">Anggota board saja.</span>
      </span>
    </label>
    <label class="xui-choice-card">
      <input type="radio" name="choiceContohAkses" value="semua">
      <span class="xui-choice-card-body">
        <span class="xui-choice-card-title">Semua karyawan</span>
        <span class="xui-choice-card-text">Semua orang di workspace.</span>
      </span>
    </label>
    <p class="xui-choice-message" id="choiceContohAksesError" role="alert">Pilih salah satu.</p>
  </fieldset>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { ChoiceCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [jenis, setJenis] = useState('tabel');
  return (
    <ChoiceCard
      label="Jenis board"
      value={jenis}
      onChange={setJenis}
      options={[
        { value: 'tabel', title: 'Tabel', description: 'Daftar tugas dalam baris dan kolom.', icon: 'table' },
        { value: 'kanban', title: 'Kanban', description: 'Kartu tugas yang digeser antar kolom status.', icon: 'kanban' },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Pertanyaan. Menjadi `legend`. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan `legend` secara visual. |
| `options` | `ChoiceCardOption[]` | wajib | Daftar kartu. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `columns` | `1 \| 2 \| 3` | `2` | Jumlah kolom. |
| `disabled` | `boolean` | `false` | Mengunci semua kartu. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChoiceCardOption`: `value: string`, `title: ReactNode`, `description?: ReactNode`, `icon?: string`, `disabled?: boolean`.

#### Aksesibilitas

- Di dalam setiap kartu ada radio asli. Tombol panah berpindah pilihan.
- Kelompok memakai `fieldset` dan `legend`, sehingga pembaca layar menyebut pertanyaannya.
- Kartu terpilih ditandai garis, latar, dan tanda centang. Tidak hanya warna.
- Pesan error terhubung lewat `aria-describedby`.

#### Contoh benar dan salah

Benar: setiap kartu punya judul dan satu kalimat penjelasan.

```tsx
<ChoiceCard label="Jenis board" value={jenis} onChange={setJenis} options={[{ value: 'tabel', title: 'Tabel', description: 'Daftar tugas.' }]} />
```

Salah: kartu dibuat dari `div` yang bisa diklik, tanpa radio dan tanpa `legend`.

<!-- salah:mulai -->
```html
<div class="card" onclick="pilih('tabel')">Tabel</div>
<div class="card" onclick="pilih('kanban')">Kanban</div>
```
<!-- salah:selesai -->

### Accordion

Status: stable. Versi: 1.1.0. React: `<Accordion>`. Sumber: `components/accordion`.

#### Kegunaan

Accordion adalah daftar bagian yang bisa dibuka dan ditutup. Setiap bagian punya judul. Isi baru terlihat setelah judulnya diklik. Contohnya daftar pengaturan di System Settings.

#### Kapan dipakai

- Banyak kelompok pengaturan yang tidak perlu terlihat sekaligus.
- Daftar pertanyaan dan jawaban.

#### Kapan tidak dipakai

- Isi yang harus selalu terlihat. Pakai Card.
- Dua sampai lima panel setara yang sering dibuka bergantian. Pakai Tabs.
- Hanya satu bagian. Tampilkan isinya langsung.

#### Anatomi

1. Wadah: `div.accordion.xui-accordion`.
2. Bagian: `details.accordion-item`. Atribut `open` membuatnya terbuka.
3. Judul: `summary.accordion-header` berisi teks, keterangan `span.xui-accordion-meta` (opsional), dan ikon panah `i.accordion-icon.xui-accordion-icon`.
4. Isi: `div.accordion-body`. Tambah `xui-accordion-body-flush` jika isinya Table.

Tambahan untuk bentuk kartu (halaman pengaturan):

1. Wadah: `div.accordion.xui-accordion.xui-accordion-cards`.
2. Baris: `div.xui-accordion-row`. Tambah `xui-accordion-row-actions` jika ada tombol aksi.
3. Judul: `span.xui-accordion-title`, lalu `span.xui-accordion-tags` berisi Badge.
4. Aksi: `div.xui-accordion-actions` berisi IconButton. Letaknya sesudah `details`, bukan di dalam `summary`, supaya tombol tidak ikut membuka bagian.
5. Judul kelompok: `div.xui-accordion-group` berisi titik `xui-accordion-group-dot`, nama, Badge jumlah, dan catatan `xui-accordion-group-note`.

#### Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| bebas | tanpa atribut `name` | Beberapa bagian boleh terbuka bersamaan. |
| kartu | class `xui-accordion-cards`, atau prop `variant="cards"` | Daftar pengaturan. Setiap bagian punya kartu, Badge, dan tombol aksi. |
| eksklusif | atribut `name` yang sama pada semua `details`, atau prop `exclusive` | Membuka satu bagian menutup bagian lain. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Jarak dalam `--xui-space-5` dan `--xui-space-6`. Lebar mengikuti wadah. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Judul berlatar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Judul berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada judul. | Tekan Tab. |
| active | Terbuka. Ikon panah berputar dan isi terlihat. | Atribut `open`, klik judul, atau tekan Enter. |
| disabled | Judul `--xui-text-muted`, tidak bisa dibuka. | Class `xui-accordion-item-disabled` dan `aria-disabled="true"`. |
| loading | Isi diganti garis kerangka. | Prop `loading`. |
| error | Isi diganti Alert merah. | Prop `error`. |

#### Kode HTML

```html
<div class="accordion xui-accordion">
  <details class="accordion-item" name="accordionContoh" open>
    <summary class="accordion-header">
      <span>Role dan hak akses</span>
      <span class="xui-accordion-meta">4 role</span>
      <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
    </summary>
    <div class="accordion-body">Atur siapa yang boleh melihat, mengubah, dan menghapus data.</div>
  </details>
  <details class="accordion-item" name="accordionContoh">
    <summary class="accordion-header">
      <span>Zona waktu</span>
      <span class="xui-accordion-meta">WITA</span>
      <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
    </summary>
    <div class="accordion-body" aria-busy="true">
      <div class="placeholder-glow" role="status">
        <span class="visually-hidden">Memuat</span>
        <span class="placeholder w-100"></span>
        <span class="placeholder w-75"></span>
      </div>
    </div>
  </details>
  <details class="accordion-item" name="accordionContoh">
    <summary class="accordion-header">
      <span>Notifikasi email</span>
      <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
    </summary>
    <div class="accordion-body">
      <div class="alert theme-danger mb-0" role="alert">Pengaturan gagal dimuat. Coba lagi.</div>
    </div>
  </details>
  <details class="accordion-item xui-accordion-item-disabled">
    <summary class="accordion-header" aria-disabled="true" tabindex="-1">
      <span>Tagihan</span>
      <span class="xui-accordion-meta">Hanya untuk pemilik</span>
      <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
    </summary>
    <div class="accordion-body">Tidak tersedia.</div>
  </details>
</div>

<div class="xui-accordion-group mt-4">
  <span class="xui-accordion-group-dot" aria-hidden="true"></span>
  <span>Keluhan</span>
  <span class="badge xui-badge xui-badge-pill badge-subtle theme-secondary">2</span>
  <span class="xui-accordion-group-note">Kategori yang dipakai saat jenis tiket adalah Keluhan.</span>
</div>
<div class="accordion xui-accordion xui-accordion-cards">
  <div class="xui-accordion-row xui-accordion-row-actions">
    <details class="accordion-item" open>
      <summary class="accordion-header">
        <span class="xui-accordion-title">Gangguan Layanan</span>
        <span class="xui-accordion-tags">
          <span class="badge xui-badge theme-danger">Keluhan</span>
          <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">service_incident</span>
          <span class="badge xui-badge theme-success">Aktif</span>
          <span class="badge xui-badge badge-subtle theme-secondary">2 jenis masalah</span>
        </span>
        <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
      </summary>
      <div class="accordion-body xui-accordion-body-flush">
        <table class="table xui-table mb-0">
          <thead>
            <tr>
              <th scope="col">Jenis masalah</th>
              <th scope="col">Kode</th>
              <th scope="col" class="text-end"><button type="button" class="xui-button btn-text theme-info btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tambah</span></button></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Offline</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">offline</code></td>
              <td>
                <div class="xui-table-actions">
                  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Offline"><i class="bi bi-pencil" aria-hidden="true"></i></button>
                  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Offline"><i class="bi bi-trash3" aria-hidden="true"></i></button>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Lambat / Putus-putus</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">slow_intermittent</code></td>
              <td>
                <div class="xui-table-actions">
                  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Lambat / Putus-putus"><i class="bi bi-pencil" aria-hidden="true"></i></button>
                  <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Lambat / Putus-putus"><i class="bi bi-trash3" aria-hidden="true"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
    <div class="xui-accordion-actions">
      <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Gangguan Layanan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Gangguan Layanan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
    </div>
  </div>
  <div class="xui-accordion-row xui-accordion-row-actions">
    <details class="accordion-item">
      <summary class="accordion-header">
        <span class="xui-accordion-title">Masalah Tagihan</span>
        <span class="xui-accordion-tags">
          <span class="badge xui-badge theme-danger">Keluhan</span>
          <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">billing_problem</span>
          <span class="badge xui-badge theme-success">Aktif</span>
          <span class="badge xui-badge badge-subtle theme-secondary">13 jenis masalah</span>
        </span>
        <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
      </summary>
      <div class="accordion-body">Belum ada jenis masalah.</div>
    </details>
    <div class="xui-accordion-actions">
      <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Masalah Tagihan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Masalah Tagihan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { Accordion } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Accordion
      exclusive
      items={[
        { id: 'role', title: 'Role dan hak akses', meta: '4 role', content: <p className="mb-0">Atur siapa yang boleh mengubah data.</p>, defaultOpen: true },
        { id: 'zona', title: 'Zona waktu', meta: 'WITA', content: <p className="mb-0">Dipakai untuk tenggat dan laporan.</p> },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | wajib | Daftar bagian. |
| `variant` | `'joined' \| 'cards'` | `'joined'` | Bentuk menyatu atau kartu terpisah. |
| `exclusive` | `boolean` | `false` | Hanya satu bagian terbuka. |
| `loading` | `boolean` | `false` | Kerangka di setiap isi. |
| `error` | `ReactNode` | tidak ada | Pesan error di setiap isi. |
| `onToggle` | `(id: string, open: boolean) => void` | tidak ada | Dipanggil saat bagian dibuka atau ditutup. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `AccordionItem`: `id: string`, `title: ReactNode`, `meta?: ReactNode`, `tags?: ReactNode`, `actions?: ReactNode`, `flush?: boolean`, `content: ReactNode`, `defaultOpen?: boolean`, `disabled?: boolean`. Kunci `tags` dan `actions` hanya tampil pada bentuk kartu.

#### Aksesibilitas

- Elemen `<details>` dan `<summary>` bawaan browser sudah bisa dibuka dengan Enter dan Spasi, dan menyebut keadaan terbuka atau tertutup kepada pembaca layar.
- Tidak butuh JavaScript.
- Ikon panah diberi `aria-hidden="true"`.
- Fitur cari di halaman milik browser bisa membuka bagian yang berisi kata yang dicari.

#### Contoh benar dan salah

Benar: judul pendek yang menyebut isi bagian.

```tsx
<Accordion items={[{ id: 'notif', title: 'Notifikasi email', content: <p className="mb-0">Pilih email yang ingin diterima.</p> }]} />
```

Salah: accordion Bootstrap 5 dengan atribut collapse.

<!-- salah:mulai -->
```html
<div class="accordion-item">
  <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#satu">Role</button>
  <div id="satu" class="accordion-collapse collapse">Isi</div>
</div>
```
<!-- salah:selesai -->

### Activity Feed

Status: stable. Versi: 1.1.0. React: `<ActivityFeed>`. Sumber: `components/activity-feed`.

#### Kegunaan

Activity Feed adalah daftar kejadian yang diurutkan menurut waktu, dari yang terbaru. Dipakai untuk log aktivitas dan daftar notifikasi.

#### Kapan dipakai

- Halaman Log aktivitas dan halaman Notifikasi.
- Popover notifikasi di Navbar.
- Riwayat perubahan satu tiket atau tugas.

#### Kapan tidak dipakai

- Data dengan banyak kolom yang perlu diurutkan. Pakai Table.
- Pemberitahuan sesaat setelah aksi. Pakai Toast.
- Percakapan dua arah. Itu butuh komponen obrolan.

#### Anatomi

Bentuk daftar (untuk notifikasi):

1. Daftar: `ol.xui-activity` dengan `aria-label`.
2. Butir: `li` berisi `a.xui-activity-item` (bisa diklik) atau `div.xui-activity-item`.
3. Lambang: Avatar berisi inisial pelaku, atau `span.xui-activity-icon` berisi ikon. Warna lambang diatur dengan `xui-activity-icon-danger`, `-warning`, `-success`, atau `-info`.
4. Isi: `span.xui-activity-body` berisi judul `span.xui-activity-title`, keterangan `span.xui-activity-text`, dan waktu `time.xui-activity-time`.
5. Pesan: `div.xui-activity-message` untuk keadaan kosong atau gagal.

Bentuk kartu (untuk log aktivitas):

1. Daftar: `ol.xui-activity.xui-activity-cards`.
2. Judul kelompok: `li.xui-activity-group`, misalnya tanggal.
3. Kartu: `li` berisi `article.xui-activity-card`.
4. Lambang kotak: `span.xui-activity-icon.xui-activity-icon-square`.
5. Kepala kartu: `div.xui-activity-card-head` berisi Badge jenis kejadian dan waktu.
6. Pelaku: `div.xui-activity-actor` berisi Avatar, nama `xui-activity-actor-name`, dan keterangan `xui-activity-actor-text`.
7. Rincian: `dl.xui-activity-details` berisi pasangan nama dan nilai.
8. Kode kejadian: `p.xui-activity-code`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| daftar | `xui-activity` | Notifikasi. Butir dipisah garis. |
| kartu | tambah `xui-activity-cards` | Log aktivitas. Setiap kejadian punya kartu sendiri. |
| belum dibaca | tambah `xui-activity-item-unread` pada butir | Notifikasi baru. Latar `--xui-primary-subtle` dan garis emas di kiri. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lambang `--xui-size-avatar-md` (36px). Lebar mengikuti wadah. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Butir dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Butir tautan berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada butir tautan. | Tekan Tab. |
| active | Butir belum dibaca: latar `--xui-primary-subtle`. | Class `xui-activity-item-unread` atau `unread: true`. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `xui-activity-item-disabled` atau `disabled: true`. |
| loading | Tiga butir kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Pesan di tengah dengan `role="alert"`. | Prop `error`. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <section class="card xui-card">
    <div class="card-body">
      <ol class="xui-activity" aria-label="Notifikasi">
        <li>
          <a class="xui-activity-item xui-activity-item-unread" href="#activityContohSatu">
            <span class="xui-activity-icon xui-activity-icon-danger" aria-hidden="true"><i class="bi bi-alarm"></i></span>
            <span class="xui-activity-body">
              <span class="xui-activity-title"><span class="visually-hidden">Belum dibaca. </span>Ada 10 tugas terlambat</span>
              <span class="xui-activity-text">Ambil router cadangan dari gudang, Perbarui daftar kontak pelanggan, Susun ringkasan gangguan mingguan</span>
              <time class="xui-activity-time" datetime="2026-12-12T10:00:00+08:00">10 jam lalu</time>
            </span>
          </a>
        </li>
        <li>
          <a class="xui-activity-item" href="#activityContohDua">
            <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-journal-text"></i></span>
            <span class="xui-activity-body">
              <span class="xui-activity-title">Laporan mingguan: Daily Task</span>
              <span class="xui-activity-text">1 selesai, 2 terlambat, 1 macet</span>
              <time class="xui-activity-time" datetime="2026-12-06T08:00:00+08:00">6 hari lalu</time>
            </span>
          </a>
        </li>
        <li>
          <a class="xui-activity-item" href="#activityContohTiga">
            <span class="xui-activity-icon xui-activity-icon-warning" aria-hidden="true"><i class="bi bi-calendar-event"></i></span>
            <span class="xui-activity-body">
              <span class="xui-activity-title">"Susun ringkasan gangguan mingguan" jatuh tempo besok</span>
              <span class="xui-activity-text">Daily Task</span>
              <time class="xui-activity-time" datetime="2026-12-06T07:00:00+08:00">6 hari lalu</time>
            </span>
          </a>
        </li>
        <li>
          <div class="xui-activity-item xui-activity-item-disabled">
            <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">KA</span>
            <span class="xui-activity-body">
              <span class="xui-activity-text"><strong>Komang Adi</strong> mengarsipkan board "Uji Coba".</span>
              <time class="xui-activity-time" datetime="2026-12-05T16:00:00+08:00">Minggu lalu</time>
            </span>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <ol class="xui-activity xui-activity-cards" aria-label="Log aktivitas">
    <li class="xui-activity-group" role="presentation">Sabtu, 12 Desember 2026</li>
    <li>
      <article class="xui-activity-card">
        <span class="xui-activity-icon xui-activity-icon-square xui-activity-icon-success" aria-hidden="true"><i class="bi bi-box-arrow-in-right"></i></span>
        <div class="xui-activity-body">
          <div class="xui-activity-card-head">
            <span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Masuk</span>
            <time class="xui-activity-time" datetime="2026-12-12T20:38:00+08:00">4 menit lalu</time>
          </div>
          <div class="xui-activity-actor">
            <span class="avatar xui-avatar" aria-hidden="true">LA</span>
            <span><span class="xui-activity-actor-name">Local Admin</span><span class="xui-activity-actor-text">orin.connect@projectconnect.local</span></span>
          </div>
          <dl class="xui-activity-details">
            <div><dt>Metode:</dt><dd>password</dd></div>
            <div><dt>Email:</dt><dd>orin.connect@projectconnect.local</dd></div>
          </dl>
          <p class="xui-activity-code"><code>auth.sign_in</code> · 192.168.65.1</p>
        </div>
      </article>
    </li>
    <li>
      <article class="xui-activity-card">
        <span class="xui-activity-icon xui-activity-icon-square" aria-hidden="true"><i class="bi bi-box-arrow-right"></i></span>
        <div class="xui-activity-body">
          <div class="xui-activity-card-head">
            <span class="badge xui-badge xui-badge-pill badge-subtle theme-secondary">Keluar</span>
            <time class="xui-activity-time" datetime="2026-12-12T20:18:00+08:00">24 menit lalu</time>
          </div>
          <div class="xui-activity-actor">
            <span class="avatar xui-avatar" aria-hidden="true">LA</span>
            <span><span class="xui-activity-actor-name">Local Admin</span><span class="xui-activity-actor-text">orin.connect@projectconnect.local</span></span>
          </div>
          <p class="xui-activity-code"><code>auth.sign_out</code> · 192.168.65.1</p>
        </div>
      </article>
    </li>
  </ol>

  <section class="card xui-card">
    <ol class="xui-activity" aria-label="Log aktivitas, sedang dimuat" aria-busy="true">
      <li>
        <div class="xui-activity-item placeholder-glow">
          <span class="xui-activity-icon placeholder"></span>
          <span class="xui-activity-body"><span class="placeholder w-75"></span><span class="placeholder placeholder-sm w-25"></span></span>
        </div>
      </li>
      <li>
        <div class="xui-activity-item placeholder-glow">
          <span class="xui-activity-icon placeholder"></span>
          <span class="xui-activity-body"><span class="placeholder w-75"></span><span class="placeholder placeholder-sm w-25"></span></span>
        </div>
      </li>
    </ol>
  </section>

  <section class="card xui-card">
    <div class="xui-activity-message" role="alert">Log aktivitas gagal dimuat. Coba lagi.</div>
  </section>
</div>
```

#### Kode React

Bentuk daftar untuk notifikasi:

```tsx
import { ActivityFeed, Card } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Card title="Notifikasi">
      <ActivityFeed
        label="Notifikasi"
        items={[
          { id: 'n1', icon: 'exclamation-triangle', tone: 'danger', title: 'Ada 10 tugas terlambat', content: 'Tugas di board Daily Task sudah lewat tenggat.', time: '10 menit lalu', dateTime: '2026-12-13T09:30:00+08:00', unread: true, href: '/tugas' },
          { id: 'n2', icon: 'clock-history', tone: 'warning', title: 'Rilis Desember jatuh tempo besok', time: '2 jam lalu', href: '/tugas/97' },
        ]}
      />
    </Card>
  );
}
```

Bentuk kartu untuk log aktivitas:

```tsx
import { ActivityFeed } from '@globalxtreme/dot-ui';

export function ContohLog() {
  return (
    <ActivityFeed
      label="Log aktivitas"
      variant="cards"
      items={[
        {
          id: 'a1',
          group: 'Minggu, 13 Desember 2026',
          icon: 'box-arrow-in-right',
          tone: 'success',
          badge: 'Masuk',
          time: '09.30',
          dateTime: '2026-12-13T09:30:00+08:00',
          actor: 'Dewi Lestari',
          actorText: 'dewi@contoh.co.id',
          details: [{ label: 'Metode', value: 'kata sandi' }],
          code: 'auth.sign_in',
          codeText: '192.168.65.1',
        },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama daftar untuk pembaca layar. |
| `items` | `ActivityItem[]` | wajib | Daftar kejadian, terbaru di atas. |
| `variant` | `'list' \| 'cards'` | `'list'` | Bentuk daftar atau kartu. |
| `loading` | `boolean` | `false` | Butir kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada aktivitas.'` | Isi saat kosong. Bisa diisi Empty State. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ActivityItem`:

| Kunci | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `string` | Wajib. Penanda unik. |
| `time` | `string` | Wajib. Waktu yang ditampilkan. |
| `title` | `ReactNode` | Judul satu baris. |
| `content` | `ReactNode` | Kalimat kejadian atau keterangan di bawah judul. |
| `dateTime` | `string` | Waktu format ISO untuk atribut `datetime`. |
| `actor` | `string` | Nama pelaku. Inisialnya tampil di Avatar. |
| `actorText` | `string` | Keterangan pelaku, misalnya email. Bentuk kartu saja. |
| `icon` | `string` | Nama ikon tanpa awalan `bi-`. Default `bell`. |
| `tone` | `'neutral' \| 'danger' \| 'warning' \| 'success' \| 'info'` | Warna lambang dan Badge. |
| `unread` | `boolean` | Belum dibaca. Bentuk daftar saja. |
| `href` | `string` | Butir menjadi tautan. Bentuk daftar saja. |
| `disabled` | `boolean` | Butir redup. |
| `badge` | `string` | Label jenis kejadian. Bentuk kartu saja. |
| `details` | `{ label: string; value: ReactNode }[]` | Rincian. Bentuk kartu saja. |
| `code` | `string` | Kode kejadian. Bentuk kartu saja. |
| `codeText` | `string` | Teks sesudah kode, misalnya alamat IP. |
| `group` | `string` | Judul kelompok. Butir sekelompok harus berurutan. Bentuk kartu saja. |

#### Aksesibilitas

- Keyboard: Butir aktivitas tidak menerima fokus. Tautan di dalam butir dicapai dengan Tab dan dibuka dengan Enter.
- Daftar memakai `<ol>` karena urutan waktunya bermakna.
- Waktu memakai elemen `<time>` dengan atribut `datetime`.
- Butir belum dibaca punya teks tersembunyi "Belum dibaca", bukan hanya warna latar.
- Lambang diberi `aria-hidden="true"` karena nama pelaku sudah ada di kalimat.

#### Contoh benar dan salah

Benar: kalimat menyebut siapa, melakukan apa, dan pada apa.

```tsx
<ActivityFeed label="Log aktivitas" items={[{ id: 'a1', actor: 'Komang Adi', content: 'Komang Adi mengarsipkan board "Uji Coba".', time: 'Kemarin' }]} />
```

Salah: waktu tanpa elemen `time` dan penanda belum dibaca hanya dengan warna yang ditulis langsung.

<!-- salah:mulai -->
```html
<div style="background: #fff8e7">Tugas baru <small>10m</small></div>
```
<!-- salah:selesai -->

### Combobox

Status: stable. Versi: 2.0.0. React: `<Combobox>`. Sumber: `components/combobox`.

#### Kegunaan

Combobox adalah kotak pilih yang bisa diketik. Pengguna mengetik beberapa huruf, lalu daftar pilihan menyempit. Combobox memudahkan memilih satu dari banyak pilihan.

#### Kapan dipakai

- Pilihan lebih dari sekitar 10, misalnya nama karyawan, pelanggan, atau board.
- Pilihan diambil dari server sesuai kata kunci.

#### Kapan tidak dipakai

- Pilihan sedikit. Pakai Select.
- Pilihan 2 sampai 5 dan semuanya perlu terlihat. Pakai Radio atau Segmented Control.
- Mencari isi tabel, bukan memilih satu nilai. Pakai Search Input.
- Memilih lebih dari satu nilai. Pakai Chip Filter atau Checkbox.

#### Anatomi

1. Pembungkus: `div.form-field.xui-field.xui-combobox`.
2. Label: `span.form-label`.
3. Pembungkus kontrol: `div.xui-combobox-control`.
4. Tombol pemicu: `button.xui-select-trigger`. Berisi nilai terpilih (`xui-select-value`), keterangan kanan (`xui-select-meta`), dan panah (`xui-select-caret`). Gayanya milik Select.
5. Panel: `div.xui-combobox-panel`. Muncul di bawah tombol.
6. Kotak cari: `div.xui-combobox-search` berisi ikon kaca pembesar dan `input.xui-combobox-input` dengan `role="combobox"`.
7. Daftar: `ul.xui-combobox-list` dengan `role="listbox"`.
8. Judul kelompok: `li.xui-select-group-label`, misalnya "Disarankan".
9. Pilihan: `li.xui-combobox-option` dengan `role="option"`. Berisi label, keterangan kanan `xui-select-meta`, dan centang `xui-select-check`.
10. Pesan di dalam daftar: `li.xui-combobox-message` untuk "memuat" dan "tidak ada hasil".
11. Teks bantuan `div.form-text` dan pesan error `div.invalid-feedback`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-combobox` | Panel melayang di bawah tombol dan hanya muncul saat tombol ditekan. |
| inline | tambah `xui-combobox-inline` | Panel selalu terlihat, misalnya di panel filter atau di dalam Drawer. |

#### Ukuran

| Ukuran | Class pada tombol | Tinggi |
| --- | --- | --- |
| sm | `xui-select-trigger-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `xui-select-trigger-lg` | `--xui-size-control-lg` (44px) |

Daftar paling tinggi tujuh baris. Sisanya digulir.

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tombol dengan panah. Panel tertutup. | Tidak perlu apa pun. |
| hover | Garis tombol lebih gelap. Pilihan yang ditunjuk berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tombol `--xui-primary` dan cincin emas tipis. | Tekan Tab. |
| active | Panel terbuka. Pilihan terpilih berlatar `--xui-primary-muted` dengan centang. Pilihan yang disorot papan ketik punya garis `--xui-focus-ring`. | Klik tombol, lalu tekan panah bawah atau atas. |
| disabled | Tombol berlatar `--xui-bg-muted` dan tidak bisa ditekan. Satu pilihan bisa dimatikan dengan `aria-disabled="true"`. | Atribut `disabled` atau prop `disabled`. |
| loading | Daftar berisi spinner dan teks "Memuat pilihan". | Prop `loading`. |
| error | Garis tombol `--xui-danger` dan pesan di bawahnya. | Class `is-invalid` atau prop `error`. |

#### Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Perilaku buka, tutup, dan penyaringan dikerjakan oleh komponen React.

```html
<div class="row g-4">
  <div class="col-12 md:col-6">
    <div class="form-field xui-field xui-combobox xui-combobox-inline">
      <span class="form-label" id="comboboxContohZonaLabel">Zona waktu<span class="xui-field-required" aria-hidden="true"> *</span></span>
      <div class="xui-combobox-control">
        <button type="button" class="xui-select-trigger" aria-haspopup="listbox" aria-expanded="true" aria-controls="comboboxContohZonaList" aria-labelledby="comboboxContohZonaLabel comboboxContohZonaNilai" aria-required="true">
          <span class="xui-select-value" id="comboboxContohZonaNilai">Asia/Makassar</span>
          <span class="xui-select-meta">UTC+08:00 · WITA</span>
          <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
        </button>
        <div class="xui-combobox-panel">
          <div class="xui-combobox-search">
            <i class="bi bi-search" aria-hidden="true"></i>
            <input type="text" role="combobox" class="xui-combobox-input" placeholder="Cari kota, wilayah, atau selisih UTC" aria-label="Cari kota, wilayah, atau selisih UTC" autocomplete="off" aria-expanded="true" aria-controls="comboboxContohZonaList" aria-autocomplete="list" aria-activedescendant="comboboxContohZonaJakarta">
          </div>
          <ul class="xui-combobox-list" role="listbox" id="comboboxContohZonaList" aria-labelledby="comboboxContohZonaLabel">
            <li class="xui-select-group-label" role="presentation">Disarankan</li>
            <li class="xui-combobox-option" role="option" aria-selected="true"><span class="xui-combobox-option-body"><span>Asia/Makassar</span></span><span class="xui-select-meta">UTC+08:00 · WITA</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></li>
            <li class="xui-combobox-option active" role="option" id="comboboxContohZonaJakarta" aria-selected="false"><span class="xui-combobox-option-body"><span>Asia/Jakarta</span></span><span class="xui-select-meta">UTC+07:00 · WIB</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></li>
            <li class="xui-combobox-option" role="option" aria-selected="false"><span class="xui-combobox-option-body"><span>Asia/Jayapura</span></span><span class="xui-select-meta">UTC+09:00 · WIT</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></li>
            <li class="xui-select-group-label" role="presentation">Afrika</li>
            <li class="xui-combobox-option" role="option" aria-selected="false"><span class="xui-combobox-option-body"><span>Africa/Abidjan</span></span><span class="xui-select-meta">UTC+00:00</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></li>
            <li class="xui-combobox-option" role="option" aria-selected="false" aria-disabled="true"><span class="xui-combobox-option-body"><span>Africa/Accra</span><span class="xui-combobox-option-text">Tidak tersedia untuk workspace ini</span></span><span class="xui-select-meta">UTC+00:00</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></li>
          </ul>
        </div>
      </div>
      <div class="form-text">Dipakai untuk jam tenggat dan laporan.</div>
    </div>
  </div>
  <div class="col-12 md:col-6">
    <div class="vstack gap-4">
      <div class="form-field xui-field xui-combobox">
        <span class="form-label" id="comboboxContohBoardLabel">Board</span>
        <div class="xui-combobox-control">
          <button type="button" class="xui-select-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="comboboxContohBoardList" aria-labelledby="comboboxContohBoardLabel comboboxContohBoardNilai">
            <span class="xui-select-value xui-select-placeholder" id="comboboxContohBoardNilai">Pilih board</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="xui-combobox-panel" hidden><ul class="xui-combobox-list" role="listbox" id="comboboxContohBoardList" aria-labelledby="comboboxContohBoardLabel"></ul></div>
        </div>
      </div>
      <div class="form-field xui-field xui-combobox">
        <span class="form-label" id="comboboxContohCabangLabel">Kantor cabang<span class="xui-field-required" aria-hidden="true"> *</span></span>
        <div class="xui-combobox-control">
          <button type="button" class="xui-select-trigger is-invalid" aria-haspopup="listbox" aria-expanded="false" aria-controls="comboboxContohCabangList" aria-labelledby="comboboxContohCabangLabel comboboxContohCabangNilai" aria-invalid="true" aria-describedby="comboboxContohCabangError">
            <span class="xui-select-value xui-select-placeholder" id="comboboxContohCabangNilai">Pilih kantor cabang</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="xui-combobox-panel" hidden><ul class="xui-combobox-list" role="listbox" id="comboboxContohCabangList" aria-labelledby="comboboxContohCabangLabel"></ul></div>
        </div>
        <div class="invalid-feedback d-block" id="comboboxContohCabangError">Pilih salah satu kantor cabang.</div>
      </div>
      <div class="form-field xui-field xui-combobox">
        <span class="form-label" id="comboboxContohMatiLabel">Pelanggan</span>
        <div class="xui-combobox-control">
          <button type="button" class="xui-select-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="comboboxContohMatiList" aria-labelledby="comboboxContohMatiLabel comboboxContohMatiNilai" disabled>
            <span class="xui-select-value" id="comboboxContohMatiNilai">Villa Senja Ubud</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="xui-combobox-panel" hidden><ul class="xui-combobox-list" role="listbox" id="comboboxContohMatiList" aria-labelledby="comboboxContohMatiLabel"></ul></div>
        </div>
      </div>
      <div class="form-field xui-field xui-combobox xui-combobox-inline">
        <span class="form-label" id="comboboxContohMuatLabel">Label</span>
        <div class="xui-combobox-control">
          <button type="button" class="xui-select-trigger" aria-haspopup="listbox" aria-expanded="true" aria-controls="comboboxContohMuatList" aria-labelledby="comboboxContohMuatLabel comboboxContohMuatNilai">
            <span class="xui-select-value xui-select-placeholder" id="comboboxContohMuatNilai">Pilih label</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="xui-combobox-panel">
            <div class="xui-combobox-search">
              <i class="bi bi-search" aria-hidden="true"></i>
              <input type="text" role="combobox" class="xui-combobox-input" value="bug" aria-label="Cari label" autocomplete="off" aria-expanded="true" aria-controls="comboboxContohMuatList" aria-autocomplete="list" aria-busy="true">
            </div>
            <ul class="xui-combobox-list" role="listbox" id="comboboxContohMuatList" aria-labelledby="comboboxContohMuatLabel">
              <li class="xui-combobox-message" role="presentation"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span role="status">Memuat pilihan</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Combobox } from '@globalxtreme/dot-ui';

const ZONA = [
  { value: 'Asia/Makassar', label: 'Asia/Makassar', meta: 'UTC+08:00 · WITA', group: 'Disarankan' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta', meta: 'UTC+07:00 · WIB', group: 'Disarankan' },
  { value: 'Asia/Jayapura', label: 'Asia/Jayapura', meta: 'UTC+09:00 · WIT', group: 'Disarankan' },
  { value: 'Africa/Abidjan', label: 'Africa/Abidjan', meta: 'UTC+00:00', group: 'Afrika' },
];

export function Contoh() {
  const [zona, setZona] = useState('Asia/Makassar');
  return (
    <Combobox
      label="Zona waktu"
      required
      placeholder="Pilih zona waktu"
      searchPlaceholder="Cari kota, wilayah, atau selisih UTC"
      options={ZONA}
      value={zona}
      onChange={setZona}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `ComboboxOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `placeholder` | `string` | tidak ada | Teks di tombol saat belum ada pilihan. |
| `searchPlaceholder` | `string` | `'Cari'` | Teks abu-abu di kotak cari. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi tombol. |
| `inline` | `boolean` | `false` | Panel selalu terlihat. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam daftar. |
| `disabled` | `boolean` | `false` | Mematikan tombol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Label hanya untuk pembaca layar. |
| `emptyText` | `string` | `'Tidak ada pilihan yang cocok.'` | Teks saat hasil kosong. |
| `onSearch` | `(query: string) => void` | tidak ada | Dipanggil saat teks berubah. Untuk mengambil pilihan dari server. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ComboboxOption`: `value: string`, `label: string`, `description?: string` (baris kecil di bawah label), `meta?: string` (keterangan di kanan), `group?: string` (judul kelompok), `disabled?: boolean`. Pilihan dengan `group` yang sama harus berurutan.

#### Aksesibilitas

- Tombol pemicu memakai `aria-haspopup="listbox"`, `aria-expanded`, dan `aria-controls`.
- Saat panel terbuka, fokus pindah ke kotak cari. Kotak cari memakai `role="combobox"` dan `aria-autocomplete="list"`.
- Pilihan yang disorot ditunjuk dengan `aria-activedescendant`. Fokus tetap di kotak cari.
- Panah bawah dan atas memindahkan sorotan. Enter memilih. Escape menutup panel dan mengembalikan fokus ke tombol.
- Pilihan terpilih diberi `aria-selected="true"`. Pilihan mati diberi `aria-disabled="true"` dan dilewati papan ketik.
- Pesan "memuat" dan "tidak ada hasil" memakai `role="status"`.

#### Contoh benar dan salah

Benar: label jelas dan pilihan punya keterangan singkat.

```tsx
<Combobox label="Pelanggan" options={[{ value: 'p2', label: 'Villa Senja Ubud', description: 'GX Business 200 Mbps' }]} value="p2" onChange={() => undefined} />
```

Salah: memakai Select untuk ratusan pilihan, tanpa label.

<!-- salah:mulai -->
```html
<select class="form-select"><option>Pelanggan 1</option><option>Pelanggan 2</option></select>
```
<!-- salah:selesai -->

### Date Range

Status: stable. Versi: 2.0.0. React: `<DateRange>`. Sumber: `components/date-range`.

#### Kegunaan

Date Range dipakai untuk memilih rentang tanggal: tanggal awal dan tanggal akhir. Contoh: periode laporan atau filter tanggal tiket. Kalendernya dibuat sendiri, bukan kalender bawaan browser, supaya tampilannya sama di semua browser dan sama dengan screenshot referensi.

File yang sama juga berisi `DatePicker` untuk memilih satu tanggal dengan kalender yang sama.

#### Kapan dipakai

- Menyaring data menurut periode.
- Mengisi masa berlaku, misalnya masa cuti atau masa kontrak.
- Satu tanggal saja, misalnya tenggat. Pakai `DatePicker`.

#### Kapan tidak dipakai

- Periode tetap seperti "7 hari" dan "bulan ini". Pakai Chip Filter.
- Melihat acara per tanggal. Pakai Calendar.
- Tanggal lahir yang jauh di masa lalu. Mengetik lebih cepat daripada menekan panah bulan puluhan kali. Pakai Input biasa dengan petunjuk format.

#### Anatomi

1. Pembungkus: `fieldset.xui-field.xui-date-range`.
2. Nama kelompok: `legend.form-label`.
3. Baris kontrol: `div.xui-date-range-controls`.
4. Dua bagian `div.xui-date-range-part`. Masing-masing berisi nama tersembunyi `span.visually-hidden` dan kotak pemicu.
5. Kotak pemicu: `button.form-control.xui-input.xui-date-trigger` dengan `aria-haspopup="dialog"`. Isinya teks `span.xui-date-value` (ditambah `xui-date-placeholder` jika kosong) dan ikon `i.bi-calendar3.xui-date-icon` di kanan.
6. Pemisah: `span.xui-date-range-separator` berisi tanda "-". Hanya hiasan.
7. Panel kalender: `div.xui-datepicker[role=dialog]`, muncul di bawah kotak yang ditekan.
   - Kepala `div.xui-datepicker-head`: latar gradasi krem, tombol bulan sebelumnya dan berikutnya `button.xui-datepicker-nav`, dan nama bulan `h2.xui-datepicker-title` di tengah.
   - Tabel `table.xui-datepicker-grid`: nama hari Senin sampai Minggu, lalu 6 baris tanggal. Setiap tanggal adalah `button.xui-datepicker-day`.
   - Kaki `div.xui-datepicker-foot`: pita abu-abu muda berisi tombol `button.xui-datepicker-today-button` ("Hari ini").
8. Teks bantuan `div.form-text` dan pesan error `div.invalid-feedback`.

Class tanggal:

| Class | Tampilan |
| --- | --- |
| `xui-datepicker-outside` | Tanggal di luar bulan yang tampil. Abu-abu. |
| `xui-datepicker-today` | Hari ini. Lingkaran krem dengan angka emas tebal. Dipasang bersama `aria-current="date"`. |
| `aria-pressed="true"` | Tanggal awal atau akhir yang terpilih. Lingkaran emas penuh. |
| `td.xui-datepicker-in-range` | Tanggal di antara awal dan akhir. Pita krem. |
| `td.xui-datepicker-range-start`, `td.xui-datepicker-range-end` | Ujung pita krem di tanggal awal dan akhir. |
| `xui-datepicker-static` | Dipasang pada panel. Panel ikut alur halaman, tidak melayang. Dipakai di dokumen ini saja. |

#### Varian

| Varian | Komponen | Kapan dipakai |
| --- | --- | --- |
| rentang | `DateRange` | Dua tanggal: awal dan akhir. |
| satu tanggal | `DatePicker` | Satu tanggal. Susunannya sama, hanya satu kotak. |

#### Ukuran

| Ukuran | Class | Tinggi kotak |
| --- | --- | --- |
| sm | `xui-date-range-sm` pada fieldset dan `form-control-sm` pada kotak pemicu | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |

Panel kalender selalu satu ukuran. Setiap tanggal `--xui-size-control-lg` (44px), jadi lebar panel sekitar 332px.

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Dua kotak bertuliskan "Pilih tanggal" dengan ikon kalender di kanan. | Tidak perlu apa pun. |
| hover | Garis kotak lebih gelap. Tanggal di kalender berlatar abu-abu muda. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada kotak, tombol bulan, dan tanggal. | Tekan Tab. |
| active | Kotak yang membuka kalender bergaris emas dengan cincin emas tipis (`aria-expanded="true"`). Tanggal terpilih berupa lingkaran emas. | Tekan kotak. |
| disabled | Kedua kotak redup dan tidak bisa ditekan. Tanggal di luar `min` dan `max` dicoret dan tidak bisa dipilih. | Prop `disabled`, `min`, atau `max`. |
| loading | Kedua kotak mati dan ada spinner di samping nama kelompok. | Prop `loading`. |
| error | Garis kedua kotak `--xui-danger` dan pesan di bawahnya. Muncul otomatis jika tanggal akhir lebih awal dari tanggal awal. | Prop `error`, atau urutan tanggal salah. |

#### Kode HTML

```html
<div class="vstack gap-6">
  <fieldset class="xui-field xui-date-range" aria-describedby="drKosongHint">
    <legend class="form-label">Periode laporan</legend>
    <div class="xui-date-range-controls">
      <div class="xui-date-range-part">
        <span id="drKosongAwalLabel" class="visually-hidden">Tanggal awal</span>
        <button type="button" id="drKosongAwal" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="true" aria-controls="drKosongPanel" aria-labelledby="drKosongAwalLabel drKosongAwalNilai">
          <span id="drKosongAwalNilai" class="xui-date-value xui-date-placeholder">Pilih tanggal</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
        <div class="xui-datepicker xui-datepicker-static" id="drKosongPanel" role="dialog" aria-labelledby="drKosongPanelJudul">
          <div class="xui-datepicker-head">
            <button type="button" class="xui-datepicker-nav" aria-label="Bulan sebelumnya"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
            <h2 class="xui-datepicker-title" id="drKosongPanelJudul" aria-live="polite">Desember 2026</h2>
            <button type="button" class="xui-datepicker-nav" aria-label="Bulan berikutnya"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
          </div>
          <table class="xui-datepicker-grid" aria-labelledby="drKosongPanelJudul">
            <thead>
              <tr><th scope="col"><abbr title="Senin">Sen</abbr></th><th scope="col"><abbr title="Selasa">Sel</abbr></th><th scope="col"><abbr title="Rabu">Rab</abbr></th><th scope="col"><abbr title="Kamis">Kam</abbr></th><th scope="col"><abbr title="Jumat">Jum</abbr></th><th scope="col"><abbr title="Sabtu">Sab</abbr></th><th scope="col"><abbr title="Minggu">Min</abbr></th></tr>
            </thead>
            <tbody>
            <tr>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Senin, 30 November 2026" aria-pressed="false" tabindex="-1">30</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 1 Desember 2026" aria-pressed="false" tabindex="-1">1</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 2 Desember 2026" aria-pressed="false" tabindex="-1">2</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 3 Desember 2026" aria-pressed="false" tabindex="-1">3</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 4 Desember 2026" aria-pressed="false" tabindex="-1">4</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 5 Desember 2026" aria-pressed="false" tabindex="-1">5</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 6 Desember 2026" aria-pressed="false" tabindex="-1">6</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 7 Desember 2026" aria-pressed="false" tabindex="-1">7</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 8 Desember 2026" aria-pressed="false" tabindex="-1">8</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 9 Desember 2026" aria-pressed="false" tabindex="-1">9</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 10 Desember 2026" aria-pressed="false" tabindex="-1">10</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 11 Desember 2026" aria-pressed="false" tabindex="-1">11</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 12 Desember 2026" aria-pressed="false" tabindex="-1">12</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-today" aria-label="Minggu, 13 Desember 2026" aria-pressed="false" aria-current="date" tabindex="0">13</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 14 Desember 2026" aria-pressed="false" tabindex="-1">14</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 15 Desember 2026" aria-pressed="false" tabindex="-1">15</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 16 Desember 2026" aria-pressed="false" tabindex="-1">16</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 17 Desember 2026" aria-pressed="false" tabindex="-1">17</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 18 Desember 2026" aria-pressed="false" tabindex="-1">18</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 19 Desember 2026" aria-pressed="false" tabindex="-1">19</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 20 Desember 2026" aria-pressed="false" tabindex="-1">20</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 21 Desember 2026" aria-pressed="false" tabindex="-1">21</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 22 Desember 2026" aria-pressed="false" tabindex="-1">22</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 23 Desember 2026" aria-pressed="false" tabindex="-1">23</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 24 Desember 2026" aria-pressed="false" tabindex="-1">24</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 25 Desember 2026" aria-pressed="false" tabindex="-1">25</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 26 Desember 2026" aria-pressed="false" tabindex="-1">26</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 27 Desember 2026" aria-pressed="false" tabindex="-1">27</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 28 Desember 2026" aria-pressed="false" tabindex="-1">28</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 29 Desember 2026" aria-pressed="false" tabindex="-1">29</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 30 Desember 2026" aria-pressed="false" tabindex="-1">30</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 31 Desember 2026" aria-pressed="false" tabindex="-1">31</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Jumat, 1 Januari 2027" aria-pressed="false" tabindex="-1">1</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Sabtu, 2 Januari 2027" aria-pressed="false" tabindex="-1">2</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Minggu, 3 Januari 2027" aria-pressed="false" tabindex="-1">3</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Senin, 4 Januari 2027" aria-pressed="false" tabindex="-1">4</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Selasa, 5 Januari 2027" aria-pressed="false" tabindex="-1">5</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Rabu, 6 Januari 2027" aria-pressed="false" tabindex="-1">6</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Kamis, 7 Januari 2027" aria-pressed="false" tabindex="-1">7</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Jumat, 8 Januari 2027" aria-pressed="false" tabindex="-1">8</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Sabtu, 9 Januari 2027" aria-pressed="false" tabindex="-1">9</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Minggu, 10 Januari 2027" aria-pressed="false" tabindex="-1">10</button></td>
            </tr>
            </tbody>
          </table>
          <div class="xui-datepicker-foot">
            <button type="button" class="xui-datepicker-today-button">Hari ini</button>
          </div>
        </div>
      </div>
      <span class="xui-date-range-separator" aria-hidden="true">-</span>
      <div class="xui-date-range-part">
        <span id="drKosongAkhirLabel" class="visually-hidden">Tanggal akhir</span>
        <button type="button" id="drKosongAkhir" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drKosongAkhirLabel drKosongAkhirNilai">
          <span id="drKosongAkhirNilai" class="xui-date-value xui-date-placeholder">Pilih tanggal</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <div class="form-text" id="drKosongHint">Paling lama 31 hari.</div>
  </fieldset>
  <fieldset class="xui-field xui-date-range">
    <legend class="form-label">Masa cuti (rentang terpilih)</legend>
    <div class="xui-date-range-controls">
      <div class="xui-date-range-part">
        <span id="drRentangAwalLabel" class="visually-hidden">Tanggal awal</span>
        <button type="button" id="drRentangAwal" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drRentangAwalLabel drRentangAwalNilai">
          <span id="drRentangAwalNilai" class="xui-date-value">8 Des 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
      <span class="xui-date-range-separator" aria-hidden="true">-</span>
      <div class="xui-date-range-part">
        <span id="drRentangAkhirLabel" class="visually-hidden">Tanggal akhir</span>
        <button type="button" id="drRentangAkhir" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="true" aria-controls="drRentangPanel" aria-labelledby="drRentangAkhirLabel drRentangAkhirNilai">
          <span id="drRentangAkhirNilai" class="xui-date-value">18 Des 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
        <div class="xui-datepicker xui-datepicker-static" id="drRentangPanel" role="dialog" aria-labelledby="drRentangPanelJudul">
          <div class="xui-datepicker-head">
            <button type="button" class="xui-datepicker-nav" aria-label="Bulan sebelumnya"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
            <h2 class="xui-datepicker-title" id="drRentangPanelJudul" aria-live="polite">Desember 2026</h2>
            <button type="button" class="xui-datepicker-nav" aria-label="Bulan berikutnya"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
          </div>
          <table class="xui-datepicker-grid" aria-labelledby="drRentangPanelJudul">
            <thead>
              <tr><th scope="col"><abbr title="Senin">Sen</abbr></th><th scope="col"><abbr title="Selasa">Sel</abbr></th><th scope="col"><abbr title="Rabu">Rab</abbr></th><th scope="col"><abbr title="Kamis">Kam</abbr></th><th scope="col"><abbr title="Jumat">Jum</abbr></th><th scope="col"><abbr title="Sabtu">Sab</abbr></th><th scope="col"><abbr title="Minggu">Min</abbr></th></tr>
            </thead>
            <tbody>
            <tr>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Senin, 30 November 2026" aria-pressed="false" tabindex="-1">30</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 1 Desember 2026" aria-pressed="false" tabindex="-1">1</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 2 Desember 2026" aria-pressed="false" tabindex="-1">2</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 3 Desember 2026" aria-pressed="false" tabindex="-1">3</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 4 Desember 2026" aria-pressed="false" tabindex="-1">4</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 5 Desember 2026" aria-pressed="false" tabindex="-1">5</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 6 Desember 2026" aria-pressed="false" tabindex="-1">6</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 7 Desember 2026" aria-pressed="false" tabindex="-1">7</button></td>
              <td class="xui-datepicker-range-start"><button type="button" class="xui-datepicker-day" aria-label="Selasa, 8 Desember 2026" aria-pressed="true" tabindex="-1">8</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Rabu, 9 Desember 2026" aria-pressed="false" tabindex="-1">9</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Kamis, 10 Desember 2026" aria-pressed="false" tabindex="-1">10</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Jumat, 11 Desember 2026" aria-pressed="false" tabindex="-1">11</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 12 Desember 2026" aria-pressed="false" tabindex="-1">12</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day xui-datepicker-today" aria-label="Minggu, 13 Desember 2026" aria-pressed="false" aria-current="date" tabindex="-1">13</button></td>
            </tr>
            <tr>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Senin, 14 Desember 2026" aria-pressed="false" tabindex="-1">14</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Selasa, 15 Desember 2026" aria-pressed="false" tabindex="-1">15</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Rabu, 16 Desember 2026" aria-pressed="false" tabindex="-1">16</button></td>
              <td class="xui-datepicker-in-range"><button type="button" class="xui-datepicker-day" aria-label="Kamis, 17 Desember 2026" aria-pressed="false" tabindex="-1">17</button></td>
              <td class="xui-datepicker-range-end"><button type="button" class="xui-datepicker-day" aria-label="Jumat, 18 Desember 2026" aria-pressed="true" tabindex="0">18</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 19 Desember 2026" aria-pressed="false" tabindex="-1">19</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 20 Desember 2026" aria-pressed="false" tabindex="-1">20</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 21 Desember 2026" aria-pressed="false" tabindex="-1">21</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 22 Desember 2026" aria-pressed="false" tabindex="-1">22</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 23 Desember 2026" aria-pressed="false" tabindex="-1">23</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 24 Desember 2026" aria-pressed="false" tabindex="-1">24</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Jumat, 25 Desember 2026" aria-pressed="false" tabindex="-1">25</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Sabtu, 26 Desember 2026" aria-pressed="false" tabindex="-1">26</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Minggu, 27 Desember 2026" aria-pressed="false" tabindex="-1">27</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day" aria-label="Senin, 28 Desember 2026" aria-pressed="false" tabindex="-1">28</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Selasa, 29 Desember 2026" aria-pressed="false" tabindex="-1">29</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Rabu, 30 Desember 2026" aria-pressed="false" tabindex="-1">30</button></td>
              <td><button type="button" class="xui-datepicker-day" aria-label="Kamis, 31 Desember 2026" aria-pressed="false" tabindex="-1">31</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Jumat, 1 Januari 2027" aria-pressed="false" tabindex="-1">1</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Sabtu, 2 Januari 2027" aria-pressed="false" tabindex="-1">2</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Minggu, 3 Januari 2027" aria-pressed="false" tabindex="-1">3</button></td>
            </tr>
            <tr>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Senin, 4 Januari 2027" aria-pressed="false" tabindex="-1">4</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Selasa, 5 Januari 2027" aria-pressed="false" tabindex="-1">5</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Rabu, 6 Januari 2027" aria-pressed="false" tabindex="-1">6</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Kamis, 7 Januari 2027" aria-pressed="false" tabindex="-1">7</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Jumat, 8 Januari 2027" aria-pressed="false" tabindex="-1">8</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Sabtu, 9 Januari 2027" aria-pressed="false" tabindex="-1">9</button></td>
              <td><button type="button" class="xui-datepicker-day xui-datepicker-outside" aria-label="Minggu, 10 Januari 2027" aria-pressed="false" tabindex="-1">10</button></td>
            </tr>
            </tbody>
          </table>
          <div class="xui-datepicker-foot">
            <button type="button" class="xui-datepicker-today-button">Hari ini</button>
          </div>
        </div>
      </div>
    </div>
  </fieldset>
  <fieldset class="xui-field xui-date-range" aria-describedby="drSalahError">
    <legend class="form-label">Masa kontrak</legend>
    <div class="xui-date-range-controls">
      <div class="xui-date-range-part">
        <span id="drSalahAwalLabel" class="visually-hidden">Tanggal awal</span>
        <button type="button" id="drSalahAwal" class="form-control xui-input xui-date-trigger is-invalid" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drSalahAwalLabel drSalahAwalNilai" aria-invalid="true">
          <span id="drSalahAwalNilai" class="xui-date-value">20 Des 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
      <span class="xui-date-range-separator" aria-hidden="true">-</span>
      <div class="xui-date-range-part">
        <span id="drSalahAkhirLabel" class="visually-hidden">Tanggal akhir</span>
        <button type="button" id="drSalahAkhir" class="form-control xui-input xui-date-trigger is-invalid" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drSalahAkhirLabel drSalahAkhirNilai" aria-invalid="true">
          <span id="drSalahAkhirNilai" class="xui-date-value">18 Des 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <div class="invalid-feedback d-block" id="drSalahError">Tanggal akhir tidak boleh sebelum tanggal awal.</div>
  </fieldset>
  <fieldset class="xui-field xui-date-range xui-date-range-sm">
    <legend class="form-label">Filter tenggat (ukuran sm)</legend>
    <div class="xui-date-range-controls">
      <div class="xui-date-range-part">
        <span id="drKecilAwalLabel" class="visually-hidden">Tanggal awal</span>
        <button type="button" id="drKecilAwal" class="form-control xui-input xui-date-trigger form-control-sm" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drKecilAwalLabel drKecilAwalNilai">
          <span id="drKecilAwalNilai" class="xui-date-value xui-date-placeholder">Pilih tanggal</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
      <span class="xui-date-range-separator" aria-hidden="true">-</span>
      <div class="xui-date-range-part">
        <span id="drKecilAkhirLabel" class="visually-hidden">Tanggal akhir</span>
        <button type="button" id="drKecilAkhir" class="form-control xui-input xui-date-trigger form-control-sm" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drKecilAkhirLabel drKecilAkhirNilai">
          <span id="drKecilAkhirNilai" class="xui-date-value xui-date-placeholder">Pilih tanggal</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </fieldset>
  <fieldset class="xui-field xui-date-range" aria-busy="true">
    <legend class="form-label">Periode arsip<span class="spinner-border spinner-sm ms-2" role="status" aria-label="Memuat"></span></legend>
    <div class="xui-date-range-controls">
      <div class="xui-date-range-part">
        <span id="drMatiAwalLabel" class="visually-hidden">Tanggal awal</span>
        <button type="button" id="drMatiAwal" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drMatiAwalLabel drMatiAwalNilai" disabled>
          <span id="drMatiAwalNilai" class="xui-date-value">1 Jan 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
      <span class="xui-date-range-separator" aria-hidden="true">-</span>
      <div class="xui-date-range-part">
        <span id="drMatiAkhirLabel" class="visually-hidden">Tanggal akhir</span>
        <button type="button" id="drMatiAkhir" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="drMatiAkhirLabel drMatiAkhirNilai" disabled>
          <span id="drMatiAkhirNilai" class="xui-date-value">31 Jan 2026</span>
          <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </fieldset>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { DatePicker, DateRange } from '@globalxtreme/dot-ui';
import type { DateRangeValue } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [periode, setPeriode] = useState<DateRangeValue>({ start: '', end: '' });
  const [tenggat, setTenggat] = useState('');
  return (
    <div className="vstack gap-5">
      <DateRange label="Periode laporan" value={periode} onChange={setPeriode} max="2026-12-31" hint="Paling lama 31 hari." />
      <DatePicker label="Tenggat" value={tenggat} onChange={setTenggat} min="2026-12-13" />
    </div>
  );
}
```

Cara kerja `DateRange`: tekan kotak awal, pilih tanggal, lalu kalender pindah sendiri ke kotak akhir. Setelah tanggal akhir dipilih, kalender tertutup. Tanggal sebelum tanggal awal tidak bisa dipilih untuk kotak akhir.

#### Props

Props `DateRange`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Nama kelompok. |
| `value` | `DateRangeValue` | wajib | `{ start: string; end: string }`. Format `YYYY-MM-DD`. String kosong berarti belum dipilih. |
| `onChange` | `(value: DateRangeValue) => void` | wajib | Dipanggil setiap kali tanggal dipilih. |
| `min` | `string` | tidak ada | Tanggal paling awal yang boleh dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang boleh dipilih. |
| `startLabel` | `string` | `'Tanggal awal'` | Nama kotak awal untuk pembaca layar. |
| `endLabel` | `string` | `'Tanggal akhir'` | Nama kotak akhir untuk pembaca layar. |
| `placeholder` | `string` | `'Pilih tanggal'` | Teks kotak kosong. |
| `todayLabel` | `string` | `'Hari ini'` | Teks tombol di kaki kalender. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md'` | `'md'` | Tinggi kotak. |
| `disabled` | `boolean` | `false` | Kedua kotak mati. |
| `loading` | `boolean` | `false` | Kedua kotak mati dan spinner tampil. |
| `required` | `boolean` | `false` | Tanda bintang di nama kelompok. |
| `hideLabel` | `boolean` | `false` | Nama kelompok disembunyikan dari layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Props `DatePicker` sama dengan `DateRange`, kecuali:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `value` | `string` | wajib | Satu tanggal, format `YYYY-MM-DD`. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat tanggal dipilih. Kalender lalu tertutup. |

`DatePicker` tidak punya `startLabel` dan `endLabel`. Jika `label` bukan teks biasa, nama untuk pembaca layar menjadi "Tanggal".

Ekspor tambahan: `formatDateShort(iso: string): string` mengubah `2026-12-13` menjadi `13 Des 2026`.

#### Aksesibilitas

- Kotak pemicu adalah `button` dengan `aria-haspopup="dialog"` dan `aria-expanded`. Namanya dibaca dari label tersembunyi ditambah nilainya, misalnya "Tanggal awal, 8 Des 2026".
- Panel memakai `role="dialog"` dengan nama dari judul bulan. Judul bulan memakai `aria-live="polite"`, jadi perubahan bulan diumumkan.
- Setiap tanggal adalah tombol dengan `aria-label` lengkap, misalnya "Minggu, 13 Desember 2026". Hari ini memakai `aria-current="date"`. Tanggal terpilih memakai `aria-pressed="true"`.
- Keyboard di dalam kalender: panah kiri dan kanan pindah satu hari, panah atas dan bawah pindah satu minggu, Home dan End ke awal dan akhir minggu, Page Up dan Page Down pindah bulan, Enter atau Spasi memilih, Escape menutup dan mengembalikan fokus ke kotak.
- Hanya satu tanggal yang bisa difokuskan dengan Tab. Tanggal lain dicapai dengan panah.
- Klik di luar kalender menutupnya.
- Pesan error dihubungkan lewat `aria-describedby` pada `fieldset`.

#### Contoh benar dan salah

Benar: satu komponen untuk dua tanggal yang saling terkait.

```tsx
<DateRange label="Masa cuti" value={{ start: '2026-12-20', end: '2026-12-24' }} onChange={() => undefined} />
```

Salah: dua input lepas tanpa label dan tanpa pemeriksaan urutan.

<!-- salah:mulai -->
```html
<input type="date"><input type="date">
```
<!-- salah:selesai -->

### Chart Card

Status: stable. Versi: 1.0.0. React: `<ChartCard>`. Sumber: `components/chart-card`.

#### Kegunaan

Chart Card menampilkan grafik batang sederhana di dalam Card. Grafik dibuat dengan CSS, tanpa pustaka grafik. Setiap batang punya label dan angka yang bisa dibaca.

#### Kapan dipakai

- Membandingkan 2 sampai 8 nilai, misalnya jumlah tugas per status.
- Menunjukkan naik turun selama beberapa hari atau bulan (varian `columns`).

#### Kapan tidak dipakai

- Satu angka saja. Pakai Stat Card.
- Lebih dari 8 nilai, atau angka yang perlu dibaca teliti. Pakai Table.
- Grafik garis, pai, atau grafik dengan sumbu dan tooltip. Pakai pustaka grafik pilihan tim di dalam Card, dengan warna dari token.

#### Anatomi

1. Wadah: `section.card.xui-card.xui-chart-card`.
2. Kepala: `header.card-header` berisi judul `h3.xui-card-title`, subjudul, dan aksi.
3. Isi: `div.card-body.vstack.gap-4`.
4. Grafik: `ul.xui-chart`.
5. Satu batang: `li.xui-chart-item`. Panjang batang diatur lewat `style="--_bar: 50%"`.
6. Di dalam batang: `span.xui-chart-label`, `span.xui-chart-value`, dan `span.xui-chart-track` berisi `span.xui-chart-bar`.
7. Ringkasan (opsional): `p.xui-chart-summary`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| bars | `xui-chart` | Batang mendatar. Untuk membandingkan kategori. |
| columns | tambah `xui-chart-columns` | Batang berdiri. Untuk urutan waktu, paling banyak 12 batang. |

Warna batang:

| Warna | Class pada `li` | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Netral, warna merek. |
| success | `theme-success` | Baik atau selesai. |
| danger | `theme-danger` | Buruk atau terlambat. |
| warning | `theme-warning` | Perlu perhatian. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Tidak aktif atau pembanding. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tebal batang `--xui-space-3` (8px). Tinggi varian `columns` lima kali `--xui-size-control-md` (200px). Lebar mengikuti kolom grid. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Batang, label, dan angka. | Tidak perlu apa pun. |
| hover | Tidak ada perubahan pada batang. Tombol di kepala Card mengikuti state Button. | Arahkan kursor ke tombol. |
| focus | Batang tidak bisa difokus. Tombol di kepala Card menampilkan cincin fokus. | Tekan Tab. |
| active | Tidak ada. Batang bukan tombol. | Tidak berlaku. |
| disabled | Seluruh Card redup dengan `--xui-opacity-disabled`. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Grafik diganti tiga garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Garis Card `--xui-danger-border` dan Alert berisi pesan. | Class `xui-card-error` atau prop `error`. |

Jika `items` kosong, grafik diganti teks dari prop `empty`.

#### Kode HTML

```html
<div class="row g-4">
  <div class="col-12 md:col-6">
    <section class="card xui-card xui-chart-card">
      <header class="card-header">
        <div class="min-w-0">
          <h3 class="xui-card-title">Tugas per status</h3>
          <p class="xui-card-subtitle">Board Daily Task, minggu ini.</p>
        </div>
        <div class="hstack gap-2 ms-auto"><a class="xui-button btn-outline theme-secondary btn-sm" href="#chartContohRincian"><span>Rincian</span></a></div>
      </header>
      <div class="card-body vstack gap-4">
        <ul class="xui-chart">
          <li class="xui-chart-item theme-success" style="--_bar: 100%"><span class="xui-chart-label">Selesai</span><span class="xui-chart-value">24</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item" style="--_bar: 50%"><span class="xui-chart-label">Dikerjakan</span><span class="xui-chart-value">12</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item theme-secondary" style="--_bar: 25%"><span class="xui-chart-label">Belum mulai</span><span class="xui-chart-value">6</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item theme-danger" style="--_bar: 12.5%"><span class="xui-chart-label">Terlambat</span><span class="xui-chart-value">3</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
        </ul>
        <p class="xui-chart-summary">Total 45 tugas. 53% sudah selesai.</p>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6">
    <section class="card xui-card xui-chart-card">
      <header class="card-header">
        <div class="min-w-0">
          <h3 class="xui-card-title">Tiket masuk per hari</h3>
          <p class="xui-card-subtitle">7 hari terakhir.</p>
        </div>
      </header>
      <div class="card-body vstack gap-4">
        <ul class="xui-chart xui-chart-columns">
          <li class="xui-chart-item" style="--_bar: 45%"><span class="xui-chart-label">Sen</span><span class="xui-chart-value">18</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item" style="--_bar: 60%"><span class="xui-chart-label">Sel</span><span class="xui-chart-value">24</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item" style="--_bar: 80%"><span class="xui-chart-label">Rab</span><span class="xui-chart-value">32</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item theme-danger" style="--_bar: 100%"><span class="xui-chart-label">Kam</span><span class="xui-chart-value">40</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item" style="--_bar: 55%"><span class="xui-chart-label">Jum</span><span class="xui-chart-value">22</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item theme-secondary" style="--_bar: 20%"><span class="xui-chart-label">Sab</span><span class="xui-chart-value">8</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
          <li class="xui-chart-item theme-secondary" style="--_bar: 10%"><span class="xui-chart-label">Min</span><span class="xui-chart-value">4</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
        </ul>
        <p class="xui-chart-summary">Paling ramai hari Kamis, 40 tiket.</p>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6">
    <section class="card xui-card xui-chart-card" aria-busy="true">
      <header class="card-header"><div class="min-w-0"><h3 class="xui-card-title">Beban kerja per orang</h3></div></header>
      <div class="card-body vstack gap-4">
        <div class="placeholder-glow vstack gap-3" role="status">
          <span class="visually-hidden">Memuat grafik</span>
          <span class="placeholder w-100"></span>
          <span class="placeholder w-75"></span>
          <span class="placeholder w-50"></span>
        </div>
      </div>
    </section>
  </div>
  <div class="col-12 md:col-6">
    <section class="card xui-card xui-chart-card xui-card-error">
      <header class="card-header"><div class="min-w-0"><h3 class="xui-card-title">Waktu respons</h3></div></header>
      <div class="card-body vstack gap-4">
        <div class="alert theme-danger mb-0" role="alert">Grafik gagal dimuat. Muat ulang halaman.</div>
      </div>
    </section>
  </div>
</div>
```

#### Kode React

```tsx
import { ChartCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <ChartCard
      title="Tugas per status"
      subtitle="Board Daily Task, minggu ini."
      items={[
        { id: 'selesai', label: 'Selesai', value: 24, tone: 'success' },
        { id: 'dikerjakan', label: 'Dikerjakan', value: 12 },
        { id: 'belum', label: 'Belum mulai', value: 6, tone: 'neutral' },
        { id: 'terlambat', label: 'Terlambat', value: 3, tone: 'danger' },
      ]}
      summary="Total 45 tugas. 53% sudah selesai."
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Judul Card. |
| `subtitle` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `actions` | `ReactNode` | tidak ada | Kontrol di kanan judul. |
| `items` | `ChartItem[]` | wajib | Data batang. |
| `variant` | `'bars' \| 'columns'` | `'bars'` | Arah batang. |
| `max` | `number` | nilai terbesar | Nilai yang dianggap 100%. |
| `summary` | `ReactNode` | tidak ada | Kalimat ringkasan di bawah grafik. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada data.'` | Teks saat data kosong. |
| `disabled` | `boolean` | `false` | Meredupkan Card. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChartItem`: `id: string`, `label: string`, `value: number`, `valueText?: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`.

#### Aksesibilitas

- Keyboard: Grafik tidak menerima fokus. Angka penting juga ditulis sebagai teks supaya terbaca tanpa melihat grafik. Kontrol di kepala kartu dicapai dengan Tab.
- Grafik adalah daftar (`ul`). Pembaca layar menyebut label lalu angkanya, misalnya "Selesai, 24".
- Batang diberi `aria-hidden="true"` karena angkanya sudah tertulis.
- Warna bukan satu-satunya pembeda. Setiap batang punya label teks.
- Tulis ringkasan satu kalimat di `summary` supaya inti grafik cepat ditangkap.
- Animasi batang dimatikan jika pengguna memilih "kurangi gerakan" di perangkatnya.

#### Contoh benar dan salah

Benar: sedikit batang, label pendek, ada ringkasan.

```tsx
<ChartCard title="Tiket per kanal" items={[{ id: 'wa', label: 'WhatsApp', value: 64 }, { id: 'email', label: 'Email', value: 21 }]} summary="WhatsApp tiga kali lebih ramai dari email." />
```

Salah: batang tanpa label dan angka, warna ditulis langsung.

<!-- salah:mulai -->
```html
<div style="width: 120px; height: 8px; background: #16a34a"></div>
```
<!-- salah:selesai -->

### Kanban

Status: stable. Versi: 1.0.0. React: `<Kanban>`. Sumber: `components/kanban`.

#### Kegunaan

Kanban adalah papan berisi beberapa kolom status, misalnya "Belum mulai", "Dikerjakan", dan "Selesai". Setiap tugas tampil sebagai kartu. Kartu dipindah ke kolom lain saat statusnya berubah.

#### Kapan dipakai

- Memantau tugas yang bergerak lewat beberapa tahap.
- Tim perlu melihat sekilas tugas mana yang menumpuk di satu tahap.

#### Kapan tidak dipakai

- Data perlu diurutkan, disaring, atau dibandingkan per kolom. Pakai Table.
- Tugas dilihat menurut tanggal. Pakai Calendar atau Timeline.
- Lebih dari sekitar 6 kolom. Gabungkan tahap yang mirip.

#### Anatomi

1. Papan: `div.xui-kanban` dengan `role="group"` dan `aria-label`.
2. Kolom: `section.xui-kanban-column` dengan `aria-labelledby`.
3. Kepala kolom: `header.xui-kanban-column-header` berisi `h3.xui-kanban-column-title` dan Badge jumlah kartu.
4. Daftar kartu: `ul.xui-kanban-list`.
5. Kartu: `article.xui-kanban-card`.
6. Judul kartu: `button.xui-kanban-card-title` jika bisa diklik, atau `h4.xui-kanban-card-title`.
7. Keterangan (opsional): `p.xui-kanban-card-text`.
8. Kaki kartu: `div.xui-kanban-card-foot` berisi Badge, Avatar, tenggat, dan tombol "Pindahkan" (Menu).
9. Kolom kosong: `p.xui-kanban-empty`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-kanban` | Kartu bisa diseret dan punya tombol "Pindahkan". |
| baca saja | tanpa `draggable` dan tanpa tombol "Pindahkan" | Pengguna tidak punya hak mengubah status. Di React: jangan isi `onMove`. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar kolom antara 256px dan `--xui-size-sidebar` (320px). Jika kolom tidak muat, papan digulir ke samping. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Kolom berlatar `--xui-bg-subtle`, kartu berlatar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis kartu `--xui-border-strong` dan bayangan `--xui-shadow-sm`. | Arahkan kursor ke kartu. |
| focus | Cincin fokus `--xui-focus-ring` pada judul kartu atau tombol "Pindahkan". | Tekan Tab. |
| active | Kartu yang diseret redup (`xui-kanban-card-dragging`). Kolom tujuan bergaris `--xui-primary` (`xui-kanban-column-over`). | Seret kartu ke kolom lain. |
| disabled | Kartu redup, tidak bisa diseret, tidak punya tombol. | Class `xui-kanban-card-disabled` atau `disabled: true` pada data kartu. |
| loading | Setiap kolom berisi kartu kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Papan diganti Alert berisi pesan. | Prop `error`. |

#### Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Seret-lepas dikerjakan oleh komponen React.

```html
<div class="vstack gap-5">
  <div class="xui-kanban" role="group" aria-label="Board Daily Task">
    <section class="xui-kanban-column" aria-labelledby="kanbanContohBelum">
      <header class="xui-kanban-column-header">
        <h3 class="xui-kanban-column-title" id="kanbanContohBelum">Belum mulai</h3>
        <span class="badge xui-badge badge-subtle theme-secondary" aria-label="2 kartu">2</span>
      </header>
      <ul class="xui-kanban-list">
        <li>
          <article class="xui-kanban-card" draggable="true">
            <button type="button" class="xui-kanban-card-title">Uji beban API tiket</button>
            <p class="xui-kanban-card-text">Target 500 permintaan per detik.</p>
            <div class="xui-kanban-card-foot">
              <span class="badge xui-badge badge-subtle theme-danger">Tinggi</span>
              <span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Made Wirawan"><span aria-hidden="true">MW</span></span>
              <span><i class="bi bi-calendar-event" aria-hidden="true"></i> 15 Des</span>
              <span class="xui-menu-wrap">
                <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" data-bs-toggle="menu" data-bs-placement="bottom-end" aria-expanded="false" aria-label="Pindahkan &quot;Uji beban API tiket&quot;"><i class="bi bi-arrows-move" aria-hidden="true"></i></button>
                <div class="menu xui-menu">
                  <button type="button" class="menu-item"><span>Pindahkan ke Dikerjakan</span></button>
                  <button type="button" class="menu-item"><span>Pindahkan ke Selesai</span></button>
                </div>
              </span>
            </div>
          </article>
        </li>
        <li>
          <article class="xui-kanban-card xui-kanban-card-disabled" aria-disabled="true">
            <h4 class="xui-kanban-card-title">Migrasi arsip 2024</h4>
            <div class="xui-kanban-card-foot">
              <span class="badge xui-badge badge-subtle theme-secondary">Terkunci</span>
            </div>
          </article>
        </li>
      </ul>
    </section>
    <section class="xui-kanban-column xui-kanban-column-over" aria-labelledby="kanbanContohKerja">
      <header class="xui-kanban-column-header">
        <h3 class="xui-kanban-column-title" id="kanbanContohKerja">Dikerjakan</h3>
        <span class="badge xui-badge badge-subtle theme-secondary" aria-label="1 kartu">1</span>
      </header>
      <ul class="xui-kanban-list">
        <li>
          <article class="xui-kanban-card xui-kanban-card-dragging" draggable="true">
            <button type="button" class="xui-kanban-card-title">Perbaiki halaman login</button>
            <div class="xui-kanban-card-foot">
              <span class="badge xui-badge badge-subtle theme-warning">Sedang</span>
              <span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Dewi Lestari"><span aria-hidden="true">DL</span></span>
              <span><i class="bi bi-calendar-event" aria-hidden="true"></i> 13 Des</span>
            </div>
          </article>
        </li>
      </ul>
    </section>
    <section class="xui-kanban-column" aria-labelledby="kanbanContohSelesai">
      <header class="xui-kanban-column-header">
        <h3 class="xui-kanban-column-title" id="kanbanContohSelesai">Selesai</h3>
        <span class="badge xui-badge badge-subtle theme-secondary" aria-label="0 kartu">0</span>
      </header>
      <p class="xui-kanban-empty">Seret kartu ke sini jika sudah selesai.</p>
    </section>
  </div>

  <div class="xui-kanban" role="group" aria-label="Board Rilis Desember, sedang dimuat" aria-busy="true">
    <section class="xui-kanban-column" aria-labelledby="kanbanContohMuatSatu">
      <header class="xui-kanban-column-header"><h3 class="xui-kanban-column-title" id="kanbanContohMuatSatu">Belum mulai</h3></header>
      <ul class="xui-kanban-list">
        <li class="xui-kanban-card placeholder-glow"><span class="placeholder w-75"></span><span class="placeholder placeholder-sm w-50"></span></li>
        <li class="xui-kanban-card placeholder-glow"><span class="placeholder w-75"></span><span class="placeholder placeholder-sm w-50"></span></li>
      </ul>
    </section>
    <section class="xui-kanban-column" aria-labelledby="kanbanContohMuatDua">
      <header class="xui-kanban-column-header"><h3 class="xui-kanban-column-title" id="kanbanContohMuatDua">Dikerjakan</h3></header>
      <ul class="xui-kanban-list">
        <li class="xui-kanban-card placeholder-glow"><span class="placeholder w-75"></span><span class="placeholder placeholder-sm w-50"></span></li>
      </ul>
    </section>
  </div>

  <div class="alert theme-danger mb-0" role="alert">Board gagal dimuat. Muat ulang halaman.</div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Kanban } from '@globalxtreme/dot-ui';
import type { KanbanCard, KanbanColumn } from '@globalxtreme/dot-ui';

const KOLOM: KanbanColumn[] = [
  { id: 'belum', title: 'Belum mulai' },
  { id: 'kerja', title: 'Dikerjakan' },
  { id: 'selesai', title: 'Selesai', empty: 'Seret kartu ke sini jika sudah selesai.' },
];

const AWAL: KanbanCard[] = [
  { id: 't1', columnId: 'belum', title: 'Uji beban API tiket', badge: { text: 'Tinggi', tone: 'danger' }, assignee: 'Made Wirawan', due: '15 Des' },
  { id: 't2', columnId: 'kerja', title: 'Perbaiki halaman login', badge: { text: 'Sedang', tone: 'warning' }, assignee: 'Dewi Lestari', due: '13 Des' },
];

export function Contoh() {
  const [kartu, setKartu] = useState(AWAL);
  const pindah = (id: string, kolom: string) => setKartu((lama) => lama.map((item) => (item.id === id ? { ...item, columnId: kolom } : item)));
  return <Kanban label="Board Daily Task" columns={KOLOM} cards={kartu} onMove={pindah} onCardClick={(item) => console.log('buka', item.id)} />;
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama papan untuk pembaca layar. |
| `columns` | `KanbanColumn[]` | wajib | Daftar kolom, dari kiri ke kanan. |
| `cards` | `KanbanCard[]` | wajib | Semua kartu. Kolomnya ditentukan `columnId`. |
| `onMove` | `(cardId: string, toColumnId: string) => void` | tidak ada | Dipanggil saat kartu dipindah. Jika kosong, papan baca saja. |
| `onCardClick` | `(card: KanbanCard) => void` | tidak ada | Dipanggil saat judul kartu diklik. |
| `loading` | `boolean` | `false` | Kartu kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `KanbanColumn`: `id: string`, `title: string`, `empty?: string`.

Isi `KanbanCard`: `id: string`, `columnId: string`, `title: string`, `description?: string`, `badge?: { text: string; tone?: BadgeTone }`, `assignee?: string`, `due?: string`, `disabled?: boolean`.

Urutan kartu di dalam kolom mengikuti urutan di `cards`. Komponen ini tidak menyimpan data. Simpan hasil pindah di `onMove`.

#### Aksesibilitas

- Seret-lepas tidak bisa dipakai dengan papan ketik dan sulit di layar sentuh. Karena itu setiap kartu punya tombol "Pindahkan" yang membuka Menu berisi kolom tujuan.
- Tombol "Pindahkan" punya `aria-label` yang menyebut judul kartu.
- Setiap kolom adalah `section` dengan judul, sehingga pembaca layar bisa melompat antar kolom.
- Jumlah kartu di kepala kolom punya `aria-label`, misalnya "2 kartu".
- Prioritas ditulis sebagai teks di Badge, bukan hanya warna.

#### Contoh benar dan salah

Benar: kolom sedikit, judul kartu singkat, ada tombol "Pindahkan".

```tsx
<Kanban label="Board Rilis" columns={[{ id: 'a', title: 'Antre' }, { id: 'b', title: 'Rilis' }]} cards={[{ id: 'k1', columnId: 'a', title: 'Perbarui logo' }]} onMove={() => undefined} />
```

Salah: kartu hanya bisa diseret, tanpa cara lain untuk memindahkannya, dan warnanya ditulis langsung.

<!-- salah:mulai -->
```html
<div draggable="true" style="background: #fff8e1; padding: 12px">Perbarui logo</div>
```
<!-- salah:selesai -->

### Calendar

Status: stable. Versi: 1.0.0. React: `<Calendar>`. Sumber: `components/calendar`.

#### Kegunaan

Calendar menampilkan satu bulan dalam bentuk kotak-kotak tanggal. Acara atau tugas ditaruh di tanggalnya. Pengguna bisa pindah bulan, memilih tanggal, dan membuka acara.

#### Kapan dipakai

- Melihat tugas atau acara menurut tanggal tenggat.
- Memilih satu tanggal sambil melihat kesibukan di sekitarnya.

#### Kapan tidak dipakai

- Hanya mengisi tanggal di form. Pakai DatePicker atau Date Range.
- Melihat lama pengerjaan dari tanggal mulai sampai selesai. Pakai Timeline.
- Melihat tugas per status. Pakai Kanban.

#### Anatomi

1. Pembungkus: `div.xui-calendar` dengan `role="group"` dan `aria-label`.
2. Kepala: `div.xui-calendar-header` berisi judul bulan `h3.xui-calendar-title` dan navigasi `div.xui-calendar-nav`.
3. Navigasi: tombol "Hari ini", tombol bulan sebelumnya, tombol bulan berikutnya.
4. Wadah gulir: `div.xui-calendar-scroll`.
5. Tabel: `table.xui-calendar-grid` dengan `caption` tersembunyi dan kepala nama hari.
6. Sel tanggal: `td.xui-calendar-cell`. Tanggal bulan lain diberi `xui-calendar-outside`.
7. Angka tanggal: `button.xui-calendar-day`, atau `span.xui-calendar-day` jika tidak bisa dipilih.
8. Daftar acara: `ul.xui-calendar-events` berisi `button.xui-calendar-event` atau `span.xui-calendar-event`.
9. Ringkasan sisa acara: `li.xui-calendar-more`, misalnya "+2 lainnya".

#### Varian

| Varian | Ciri | Kapan dipakai |
| --- | --- | --- |
| interaktif | Angka tanggal dan acara berupa `button`. | Tanggal bisa dipilih dan acara bisa dibuka. |
| baca saja | Angka tanggal dan acara berupa `span`. | Hanya untuk dilihat. Di React: jangan isi `onSelectDate` dan `onEventClick`. |

Warna acara:

| Warna | Class pada acara | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Acara biasa. |
| success | `theme-success` | Selesai atau rilis. |
| danger | `theme-danger` | Terlambat atau genting. |
| warning | `theme-warning` | Perlu perhatian. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Libur atau tidak aktif. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi sel paling sedikit 100px. Lebar tabel paling sedikit 616px. Di layar sempit, tabel digulir ke samping. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Angka tanggal polos. Hari ini berlatar `--xui-primary`. | Tidak perlu apa pun. Hari ini ditandai `aria-current="date"`. |
| hover | Angka tanggal berlatar `--xui-bg-muted`. Judul acara bergaris bawah. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada angka tanggal atau acara. | Tekan Tab. |
| active | Tanggal terpilih berlatar `--xui-primary-subtle` dengan garis `--xui-primary`. | `aria-pressed="true"` atau prop `selectedDate`. |
| disabled | Angka tanggal redup dan tidak bisa diklik. | Atribut `disabled`, atau tanggal di luar `min` dan `max`. |
| loading | Spinner dan teks "Memuat acara" di kepala. Kotak tanggal tetap tampil. | Prop `loading`. |
| error | Alert di atas tabel. Kotak tanggal tetap tampil. | Prop `error`. |

#### Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Pindah bulan dikerjakan oleh komponen React.

```html
<div class="vstack gap-6">
  <div class="xui-calendar" role="group" aria-label="Kalender tugas">
    <div class="xui-calendar-header">
      <h3 class="xui-calendar-title" aria-live="polite">Desember 2026</h3>
      <div class="xui-calendar-nav">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Hari ini</span></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan sebelumnya"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan berikutnya"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
      </div>
    </div>
    <div class="xui-calendar-scroll">
      <table class="xui-calendar-grid">
        <caption class="visually-hidden">Kalender tugas, Desember 2026</caption>
        <thead><tr><th scope="col"><abbr title="Senin">Sen</abbr></th><th scope="col"><abbr title="Selasa">Sel</abbr></th><th scope="col"><abbr title="Rabu">Rab</abbr></th><th scope="col"><abbr title="Kamis">Kam</abbr></th><th scope="col"><abbr title="Jumat">Jum</abbr></th><th scope="col"><abbr title="Sabtu">Sab</abbr></th><th scope="col"><abbr title="Minggu">Min</abbr></th></tr></thead>
        <tbody>
          <tr>
            <td class="xui-calendar-cell xui-calendar-outside"><button type="button" class="xui-calendar-day" aria-label="30 November 2026" aria-pressed="false" disabled>30</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="1 Desember 2026" aria-pressed="false">1</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="2 Desember 2026" aria-pressed="false">2</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="3 Desember 2026, 1 acara" aria-pressed="false">3</button><ul class="xui-calendar-events"><li><button type="button" class="xui-calendar-event">Rapat mingguan</button></li></ul></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="4 Desember 2026" aria-pressed="false">4</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="5 Desember 2026" aria-pressed="false">5</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="6 Desember 2026" aria-pressed="false">6</button></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="7 Desember 2026" aria-pressed="false">7</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="8 Desember 2026" aria-pressed="false">8</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="9 Desember 2026" aria-pressed="false">9</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="10 Desember 2026" aria-pressed="false">10</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="11 Desember 2026" aria-pressed="false">11</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="12 Desember 2026" aria-pressed="false">12</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="13 Desember 2026, 4 acara" aria-pressed="false" aria-current="date">13</button><ul class="xui-calendar-events"><li><button type="button" class="xui-calendar-event theme-warning">Perbaiki halaman login</button></li><li><button type="button" class="xui-calendar-event theme-danger">Migrasi data pelanggan</button></li><li class="xui-calendar-more">+2 lainnya</li></ul></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="14 Desember 2026" aria-pressed="false">14</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="15 Desember 2026, 1 acara" aria-pressed="false">15</button><ul class="xui-calendar-events"><li><button type="button" class="xui-calendar-event theme-info">Uji beban API tiket</button></li></ul></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="16 Desember 2026" aria-pressed="false">16</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="17 Desember 2026" aria-pressed="false">17</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="18 Desember 2026, 1 acara" aria-pressed="true">18</button><ul class="xui-calendar-events"><li><button type="button" class="xui-calendar-event theme-success">Rilis Desember</button></li></ul></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="19 Desember 2026" aria-pressed="false">19</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="20 Desember 2026" aria-pressed="false">20</button></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="21 Desember 2026" aria-pressed="false">21</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="22 Desember 2026" aria-pressed="false">22</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="23 Desember 2026" aria-pressed="false">23</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="24 Desember 2026" aria-pressed="false">24</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="25 Desember 2026, 1 acara" aria-pressed="false">25</button><ul class="xui-calendar-events"><li><button type="button" class="xui-calendar-event theme-secondary">Libur Natal</button></li></ul></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="26 Desember 2026" aria-pressed="false">26</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="27 Desember 2026" aria-pressed="false">27</button></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="28 Desember 2026" aria-pressed="false">28</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="29 Desember 2026" aria-pressed="false">29</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="30 Desember 2026" aria-pressed="false">30</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="31 Desember 2026" aria-pressed="false">31</button></td>
            <td class="xui-calendar-cell xui-calendar-outside"><button type="button" class="xui-calendar-day" aria-label="1 Januari 2027" aria-pressed="false">1</button></td>
            <td class="xui-calendar-cell xui-calendar-outside"><button type="button" class="xui-calendar-day" aria-label="2 Januari 2027" aria-pressed="false">2</button></td>
            <td class="xui-calendar-cell xui-calendar-outside"><button type="button" class="xui-calendar-day" aria-label="3 Januari 2027" aria-pressed="false">3</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="xui-calendar" role="group" aria-label="Kalender tugas" aria-busy="true">
    <div class="xui-calendar-header">
      <h3 class="xui-calendar-title" aria-live="polite">Desember 2026</h3>
      <span class="xui-calendar-busy" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memuat acara</span></span>
      <div class="xui-calendar-nav">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Hari ini</span></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan sebelumnya"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan berikutnya"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
      </div>
    </div>
    <div class="xui-calendar-scroll">
      <table class="xui-calendar-grid">
        <caption class="visually-hidden">Kalender tugas, Desember 2026</caption>
        <thead><tr><th scope="col"><abbr title="Senin">Sen</abbr></th><th scope="col"><abbr title="Selasa">Sel</abbr></th><th scope="col"><abbr title="Rabu">Rab</abbr></th><th scope="col"><abbr title="Kamis">Kam</abbr></th><th scope="col"><abbr title="Jumat">Jum</abbr></th><th scope="col"><abbr title="Sabtu">Sab</abbr></th><th scope="col"><abbr title="Minggu">Min</abbr></th></tr></thead>
        <tbody>
          <tr>
            <td class="xui-calendar-cell xui-calendar-outside"><button type="button" class="xui-calendar-day" aria-label="30 November 2026" aria-pressed="false" disabled>30</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="1 Desember 2026" aria-pressed="false">1</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="2 Desember 2026" aria-pressed="false">2</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="3 Desember 2026" aria-pressed="false">3</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="4 Desember 2026" aria-pressed="false">4</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="5 Desember 2026" aria-pressed="false">5</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="6 Desember 2026" aria-pressed="false">6</button></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="7 Desember 2026" aria-pressed="false">7</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="8 Desember 2026" aria-pressed="false">8</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="9 Desember 2026" aria-pressed="false">9</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="10 Desember 2026" aria-pressed="false">10</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="11 Desember 2026" aria-pressed="false">11</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="12 Desember 2026" aria-pressed="false">12</button></td>
            <td class="xui-calendar-cell"><button type="button" class="xui-calendar-day" aria-label="13 Desember 2026" aria-pressed="false" aria-current="date">13</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="xui-calendar" role="group" aria-label="Kalender tugas">
    <div class="xui-calendar-header">
      <h3 class="xui-calendar-title" aria-live="polite">Desember 2026</h3>
      <div class="xui-calendar-nav">
        <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><span>Hari ini</span></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan sebelumnya"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan berikutnya"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
      </div>
    </div>
    <div class="alert theme-danger mb-0" role="alert">Acara gagal dimuat. Tanggal tetap bisa dilihat.</div>
    <div class="xui-calendar-scroll">
      <table class="xui-calendar-grid">
        <caption class="visually-hidden">Kalender tugas, Desember 2026</caption>
        <thead><tr><th scope="col"><abbr title="Senin">Sen</abbr></th><th scope="col"><abbr title="Selasa">Sel</abbr></th><th scope="col"><abbr title="Rabu">Rab</abbr></th><th scope="col"><abbr title="Kamis">Kam</abbr></th><th scope="col"><abbr title="Jumat">Jum</abbr></th><th scope="col"><abbr title="Sabtu">Sab</abbr></th><th scope="col"><abbr title="Minggu">Min</abbr></th></tr></thead>
        <tbody>
          <tr>
            <td class="xui-calendar-cell xui-calendar-outside"><span class="xui-calendar-day" aria-label="30 November 2026">30</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="1 Desember 2026">1</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="2 Desember 2026">2</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="3 Desember 2026">3</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="4 Desember 2026">4</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="5 Desember 2026">5</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="6 Desember 2026">6</span></td>
          </tr>
          <tr>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="7 Desember 2026">7</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="8 Desember 2026">8</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="9 Desember 2026">9</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="10 Desember 2026">10</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="11 Desember 2026">11</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="12 Desember 2026">12</span></td>
            <td class="xui-calendar-cell"><span class="xui-calendar-day" aria-label="13 Desember 2026" aria-current="date">13</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { Calendar } from '@globalxtreme/dot-ui';
import type { CalendarEvent } from '@globalxtreme/dot-ui';

const ACARA: CalendarEvent[] = [
  { id: 'a1', date: '2026-12-13', title: 'Perbaiki halaman login', tone: 'warning' },
  { id: 'a2', date: '2026-12-15', title: 'Uji beban API tiket', tone: 'info' },
  { id: 'a3', date: '2026-12-18', title: 'Rilis Desember', tone: 'success' },
];

export function Contoh() {
  const [bulan, setBulan] = useState('2026-12');
  const [tanggal, setTanggal] = useState('2026-12-18');
  return (
    <Calendar
      label="Kalender tugas"
      month={bulan}
      onMonthChange={setBulan}
      events={ACARA}
      selectedDate={tanggal}
      onSelectDate={setTanggal}
      onEventClick={(acara) => console.log('buka', acara.id)}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kalender untuk pembaca layar. |
| `month` | `string` | wajib | Bulan yang ditampilkan, format `YYYY-MM`. |
| `onMonthChange` | `(month: string) => void` | wajib | Dipanggil saat pindah bulan. |
| `events` | `CalendarEvent[]` | `[]` | Daftar acara. |
| `selectedDate` | `string` | tidak ada | Tanggal terpilih, format `YYYY-MM-DD`. |
| `onSelectDate` | `(date: string) => void` | tidak ada | Dipanggil saat tanggal diklik. |
| `onEventClick` | `(event: CalendarEvent) => void` | tidak ada | Dipanggil saat acara diklik. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `min` | `string` | tidak ada | Tanggal paling awal yang bisa dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang bisa dipilih. |
| `maxEvents` | `number` | `2` | Jumlah acara yang tampil per tanggal. |
| `weekStartsOn` | `0 \| 1` | `1` | Hari pertama: 1 Senin, 0 Minggu. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `CalendarEvent`: `id: string`, `date: string`, `title: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`.

#### Aksesibilitas

- Keyboard: Tab masuk ke tombol bulan sebelumnya, bulan berikutnya, lalu tanggal. Enter atau Spasi memilih tanggal.
- Kalender adalah tabel sungguhan. Pembaca layar menyebut nama hari untuk setiap sel.
- Nama hari disingkat dengan `abbr`, dan nama lengkapnya ada di atribut `title`.
- Setiap angka tanggal punya `aria-label` lengkap, misalnya "13 Desember 2026, 4 acara".
- Hari ini ditandai `aria-current="date"`. Tanggal terpilih ditandai `aria-pressed="true"`.
- Judul bulan memakai `aria-live="polite"`, sehingga bulan baru disebut saat pengguna pindah bulan.
- Tombol panah punya `aria-label` "Bulan sebelumnya" dan "Bulan berikutnya".
- Warna acara bukan satu-satunya pembeda. Setiap acara punya judul teks.

#### Contoh benar dan salah

Benar: judul acara singkat dan warna mengikuti arti.

```tsx
<Calendar label="Kalender rilis" month="2026-12" onMonthChange={() => undefined} events={[{ id: 'r1', date: '2026-12-18', title: 'Rilis Desember', tone: 'success' }]} />
```

Salah: kalender dari `div` tanpa nama hari, dan acara hanya berupa titik warna.

<!-- salah:mulai -->
```html
<div class="grid"><div>13 <span style="background: #dc2626; width: 6px; height: 6px"></span></div></div>
```
<!-- salah:selesai -->

### Timeline

Status: stable. Versi: 1.0.0. React: `<Timeline>`. Sumber: `components/timeline`.

#### Kegunaan

Timeline menampilkan setiap tugas sebagai batang mendatar di atas garis waktu. Ujung kiri batang adalah tanggal mulai. Ujung kanan adalah tanggal selesai. Tampilan ini juga dikenal sebagai diagram Gantt.

#### Kapan dipakai

- Melihat tugas mana yang berjalan bersamaan dan mana yang berurutan.
- Merencanakan rilis yang terdiri dari beberapa tahap.

#### Kapan tidak dipakai

- Tugas hanya punya satu tanggal tenggat. Pakai Calendar.
- Riwayat kejadian yang sudah lewat. Pakai Activity Feed.
- Lebih dari sekitar 20 baris. Saring dulu, atau pakai Table.

#### Anatomi

1. Pembungkus: `div.xui-timeline` dengan `role="group"` dan `aria-label`.
2. Baris kepala: `div.xui-timeline-row.xui-timeline-head` berisi judul kolom dan garis tanggal `span.xui-timeline-tick`.
3. Daftar: `ul.xui-timeline-list`.
4. Baris tugas: `li.xui-timeline-row`.
5. Kolom nama: `span.xui-timeline-label` berisi nama `xui-timeline-name` dan rentang tanggal `span.xui-timeline-meta`.
6. Lintasan: `div.xui-timeline-track`.
7. Batang: `span.xui-timeline-bar`. Posisi dan panjang diatur lewat `style="--_start: 20%; --_span: 30%"`.
8. Garis hari ini: `span.xui-timeline-today`.
9. Keterangan garis hari ini: `p.xui-timeline-legend`.

Cara menghitung: `--_start` adalah jarak tanggal mulai dari tanggal paling kiri, dibagi jumlah hari dalam rentang, dikali 100. `--_span` adalah jumlah hari tugas, dibagi jumlah hari dalam rentang, dikali 100. Komponen React menghitungnya otomatis.

#### Varian

| Varian | Ciri | Kapan dipakai |
| --- | --- | --- |
| mingguan | Garis tanggal setiap 7 hari. | Rentang sampai sekitar 3 bulan. Di React: `scale="week"`. |
| bulanan | Garis tanggal setiap awal bulan. | Rentang lebih dari 3 bulan. Di React: `scale="month"`. |

Warna batang:

| Warna | Class pada batang | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Tugas biasa. |
| success | `theme-success` | Selesai. |
| danger | `theme-danger` | Terlambat. |
| warning | `theme-warning` | Berisiko. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Belum mulai atau ditunda. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Kolom nama 192px. Tinggi baris `--xui-size-control-lg` (44px). Tebal batang `--xui-space-5` (16px). Di layar sempit, timeline digulir ke samping. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris dengan nama, rentang tanggal, dan batang. | Tidak perlu apa pun. |
| hover | Baris berlatar `--xui-bg-subtle`. | Arahkan kursor ke baris. |
| focus | Cincin fokus `--xui-focus-ring` pada nama tugas yang berupa tautan. | Tekan Tab. |
| active | Garis merah menandai hari ini di semua baris. | Otomatis jika hari ini ada di dalam rentang. |
| disabled | Nama dan batang redup. Nama tidak menjadi tautan. | Class `xui-timeline-row-disabled` atau `disabled: true` pada data. |
| loading | Baris kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Daftar diganti pesan dengan `role="alert"`. | Prop `error`. |

Jika `items` kosong, daftar diganti teks dari prop `empty`.

#### Kode HTML

```html
<div class="vstack gap-5">
  <div class="xui-timeline" role="group" aria-label="Timeline Rilis Desember">
    <div class="xui-timeline-row xui-timeline-head" aria-hidden="true">
      <span class="xui-timeline-label">Tugas</span>
      <div class="xui-timeline-track"><span class="xui-timeline-tick" style="--_start: 0%">1 Des</span><span class="xui-timeline-tick" style="--_start: 22.58%">8 Des</span><span class="xui-timeline-tick" style="--_start: 45.16%">15 Des</span><span class="xui-timeline-tick" style="--_start: 67.74%">22 Des</span><span class="xui-timeline-tick" style="--_start: 90.32%">29 Des</span></div>
    </div>
    <ul class="xui-timeline-list">
      <li class="xui-timeline-row">
        <span class="xui-timeline-label"><a class="xui-timeline-name" href="#timelineContohSatu">Desain halaman login</a><span class="xui-timeline-meta">1 Des sampai 8 Des</span></span>
        <div class="xui-timeline-track" aria-hidden="true"><span class="xui-timeline-bar theme-success" style="--_start: 0%; --_span: 25.81%"></span><span class="xui-timeline-today" style="--_start: 40.32%"></span></div>
      </li>
      <li class="xui-timeline-row">
        <span class="xui-timeline-label"><a class="xui-timeline-name" href="#timelineContohDua">Perbaiki halaman login</a><span class="xui-timeline-meta">7 Des sampai 13 Des</span></span>
        <div class="xui-timeline-track" aria-hidden="true"><span class="xui-timeline-bar theme-warning" style="--_start: 19.35%; --_span: 22.59%"></span><span class="xui-timeline-today" style="--_start: 40.32%"></span></div>
      </li>
      <li class="xui-timeline-row">
        <span class="xui-timeline-label"><span class="xui-timeline-name">Uji beban API tiket</span><span class="xui-timeline-meta">14 Des sampai 18 Des</span></span>
        <div class="xui-timeline-track" aria-hidden="true"><span class="xui-timeline-bar theme-info" style="--_start: 41.94%; --_span: 16.12%"></span><span class="xui-timeline-today" style="--_start: 40.32%"></span></div>
      </li>
      <li class="xui-timeline-row">
        <span class="xui-timeline-label"><span class="xui-timeline-name">Rilis Desember</span><span class="xui-timeline-meta">18 Des sampai 18 Des</span></span>
        <div class="xui-timeline-track" aria-hidden="true"><span class="xui-timeline-bar" style="--_start: 54.84%; --_span: 3.22%"></span><span class="xui-timeline-today" style="--_start: 40.32%"></span></div>
      </li>
      <li class="xui-timeline-row xui-timeline-row-disabled" aria-disabled="true">
        <span class="xui-timeline-label"><span class="xui-timeline-name">Migrasi arsip 2024</span><span class="xui-timeline-meta">21 Des sampai 31 Des</span></span>
        <div class="xui-timeline-track" aria-hidden="true"><span class="xui-timeline-bar theme-secondary" style="--_start: 64.52%; --_span: 35.48%"></span><span class="xui-timeline-today" style="--_start: 40.32%"></span></div>
      </li>
    </ul>
    <p class="xui-timeline-legend"><span class="xui-timeline-legend-mark" aria-hidden="true"></span>Garis merah: hari ini, 13 Des.</p>
  </div>

  <div class="xui-timeline" role="group" aria-label="Timeline, sedang dimuat" aria-busy="true">
    <div class="xui-timeline-row xui-timeline-head" aria-hidden="true">
      <span class="xui-timeline-label">Tugas</span>
      <div class="xui-timeline-track"><span class="xui-timeline-tick" style="--_start: 0%">1 Des</span><span class="xui-timeline-tick" style="--_start: 22.58%">8 Des</span><span class="xui-timeline-tick" style="--_start: 45.16%">15 Des</span><span class="xui-timeline-tick" style="--_start: 67.74%">22 Des</span><span class="xui-timeline-tick" style="--_start: 90.32%">29 Des</span></div>
    </div>
    <ul class="xui-timeline-list">
      <li class="xui-timeline-row placeholder-glow"><span class="xui-timeline-label"><span class="placeholder w-75"></span></span><div class="xui-timeline-track"></div></li>
      <li class="xui-timeline-row placeholder-glow"><span class="xui-timeline-label"><span class="placeholder w-75"></span></span><div class="xui-timeline-track"></div></li>
    </ul>
  </div>

  <div class="xui-timeline" role="group" aria-label="Timeline, gagal dimuat">
    <div class="xui-timeline-row xui-timeline-head" aria-hidden="true">
      <span class="xui-timeline-label">Tugas</span>
      <div class="xui-timeline-track"><span class="xui-timeline-tick" style="--_start: 0%">1 Des</span><span class="xui-timeline-tick" style="--_start: 22.58%">8 Des</span><span class="xui-timeline-tick" style="--_start: 45.16%">15 Des</span><span class="xui-timeline-tick" style="--_start: 67.74%">22 Des</span><span class="xui-timeline-tick" style="--_start: 90.32%">29 Des</span></div>
    </div>
    <div class="xui-timeline-message" role="alert">Timeline gagal dimuat. Muat ulang halaman.</div>
  </div>
</div>
```

#### Kode React

```tsx
import { Timeline } from '@globalxtreme/dot-ui';
import type { TimelineItem } from '@globalxtreme/dot-ui';

const TUGAS: TimelineItem[] = [
  { id: 't1', label: 'Desain halaman login', start: '2026-12-01', end: '2026-12-08', tone: 'success', href: '/tugas/t1' },
  { id: 't2', label: 'Perbaiki halaman login', start: '2026-12-07', end: '2026-12-13', tone: 'warning', href: '/tugas/t2' },
  { id: 't3', label: 'Uji beban API tiket', start: '2026-12-14', end: '2026-12-18', tone: 'info' },
  { id: 't4', label: 'Migrasi arsip 2024', start: '2026-12-21', end: '2026-12-31', tone: 'neutral', disabled: true },
];

export function Contoh() {
  return <Timeline label="Timeline Rilis Desember" start="2026-12-01" end="2026-12-31" items={TUGAS} today="2026-12-13" />;
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama timeline untuk pembaca layar. |
| `start` | `string` | wajib | Tanggal paling kiri, format `YYYY-MM-DD`. |
| `end` | `string` | wajib | Tanggal paling kanan, format `YYYY-MM-DD`. |
| `items` | `TimelineItem[]` | wajib | Daftar tugas. |
| `scale` | `'week' \| 'month'` | `'week'` | Jarak garis tanggal. |
| `itemHeading` | `string` | `'Tugas'` | Judul kolom nama. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada tugas pada rentang ini.'` | Teks saat data kosong. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `TimelineItem`: `id: string`, `label: string`, `start: string`, `end: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`, `href?: string`, `disabled?: boolean`.

Batang yang melewati batas rentang dipotong di tepi.

#### Aksesibilitas

- Keyboard: Butir timeline tidak menerima fokus. Tautan di dalam butir dicapai dengan Tab dan dibuka dengan Enter.
- Setiap baris menulis rentang tanggal sebagai teks, misalnya "7 Des sampai 13 Des". Batang hanya gambar dan diberi `aria-hidden="true"`.
- Baris kepala juga diberi `aria-hidden="true"`, karena tanggal sudah disebut di setiap baris.
- Arti garis merah ditulis di bawah timeline.
- Warna batang bukan satu-satunya pembeda. Status sebaiknya juga ditulis di nama atau di halaman rincian.

#### Contoh benar dan salah

Benar: rentang jelas dan setiap tugas punya tanggal mulai dan selesai.

```tsx
<Timeline label="Timeline rilis" start="2026-12-01" end="2026-12-31" items={[{ id: 'r1', label: 'Uji coba', start: '2026-12-10', end: '2026-12-17' }]} />
```

Salah: batang tanpa nama dan tanpa tanggal, ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<div style="margin-left: 120px; width: 200px; height: 16px; background: #f9c900"></div>
```
<!-- salah:selesai -->

### Logo

Status: stable. Versi: 1.0.0. React: `<Logo>`. Sumber: `components/logo`.

#### Kegunaan

Logo menampilkan logo resmi GlobalXtreme. Ada dua bentuk: wordmark (tulisan "globalxtreme" lengkap dengan slogan) dan ikon (bulatan saja). Logo otomatis memakai versi gelap di mode terang dan versi terang di mode gelap.

#### Kapan dipakai

- Halaman login dan halaman pembuka: pakai wordmark.
- Navbar, di depan nama aplikasi: pakai ikon.
- Kaki halaman atau kepala laporan.

#### Kapan tidak dipakai

- Sebagai hiasan berulang di dalam halaman. Satu logo per layar sudah cukup.
- Sebagai ikon tombol. Pakai Bootstrap Icons.
- Sebagai foto profil pengguna. Pakai Avatar.

#### Anatomi

1. Elemen: `span.xui-logo`, atau `a.xui-logo` jika logo berupa tautan.
2. Bentuk wordmark: tambah `xui-logo-wordmark`. Gambarnya dipasang lewat CSS dari file PNG resmi di `assets/logo/`. Elemen ini kosong.
3. Bentuk ikon: tambah `xui-logo-icon`. Isinya `svg` dengan tiga `path`. Dua bagian gelap mengikuti warna teks. Bagian kuning memakai class `xui-logo-accent`.
4. Nama untuk pembaca layar: `role="img"` dan `aria-label="GlobalXtreme"`.

File logo asli:

| File di `assets/logo/` | Isi | Ukuran asli |
| --- | --- | --- |
| `globalxtreme-wordmark-black.png` | Wordmark untuk latar terang | 597 x 103 piksel |
| `globalxtreme-wordmark-white.png` | Wordmark untuk latar gelap | 597 x 103 piksel |
| `globalxtreme-icon-black.svg` | Ikon untuk latar terang | vektor |
| `globalxtreme-icon-white.png` | Ikon untuk latar gelap | 200 x 200 piksel |
| `globalxtreme-icon-app.png` | Ikon di dalam kotak hitam, untuk ikon aplikasi | 512 x 512 piksel |

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| wordmark | `xui-logo-wordmark` | Ada ruang lebar, misalnya halaman login. |
| icon | `xui-logo-icon` | Ruang sempit, misalnya Navbar. |

Warna:

| Warna | Class | Kapan dipakai |
| --- | --- | --- |
| auto | tanpa class tambahan | Mengikuti mode terang atau gelap. Pakai ini hampir selalu. |
| on-light | tambah `xui-logo-on-light` | Memaksa versi gelap, misalnya di atas bidang kuning. |
| on-dark | tambah `xui-logo-on-dark` | Memaksa versi terang, misalnya di atas foto gelap. |

#### Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `xui-logo-sm` | `--xui-size-icon-lg` (24px) |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |
| lg | `xui-logo-lg` | `--xui-size-control-lg` (44px) |

Lebar wordmark mengikuti tingginya dengan perbandingan 597 banding 103. Jangan memakai wordmark lebih tinggi dari 51px, karena file PNG-nya hanya setinggi 103 piksel dan akan buram di layar tajam. Ikon berupa vektor dan tetap tajam di ukuran berapa pun.

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Logo versi gelap di mode terang, versi terang di mode gelap. | Tidak perlu apa pun. |
| hover | Logo tidak berubah. Jika berupa tautan, kursor menjadi tangan. | Arahkan kursor. |
| focus | Hanya jika berupa tautan: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Logo tidak berubah. Warna logo tidak boleh diubah. | Tidak berlaku. |
| disabled | Redup dengan `--xui-opacity-disabled` dan tidak bisa diklik. | Class `xui-logo-disabled` atau prop `disabled`. |
| loading | Kotak kerangka seukuran logo. | Prop `loading`. |
| error | Tidak ada tampilan khusus. Jika gambar wordmark gagal dimuat, nama merek tetap dibaca lewat `aria-label`. | Tidak berlaku. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <div class="hstack gap-6 flex-wrap align-items-center">
    <span class="xui-logo xui-logo-wordmark xui-logo-sm" role="img" aria-label="GlobalXtreme"></span>
    <span class="xui-logo xui-logo-wordmark" role="img" aria-label="GlobalXtreme"></span>
    <span class="xui-logo xui-logo-wordmark xui-logo-lg" role="img" aria-label="GlobalXtreme"></span>
  </div>
  <div class="hstack gap-6 flex-wrap align-items-center">
    <span class="xui-logo xui-logo-icon xui-logo-sm" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
    <span class="xui-logo xui-logo-icon" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
    <span class="xui-logo xui-logo-icon xui-logo-lg" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
    <a class="xui-logo xui-logo-icon xui-logo-lg" href="#logoContohBeranda" aria-label="GlobalXtreme, ke halaman utama"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></a>
    <span class="xui-logo xui-logo-icon xui-logo-lg xui-logo-disabled" role="img" aria-label="GlobalXtreme" aria-disabled="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
    <span class="xui-logo xui-logo-icon xui-logo-lg placeholder-glow" role="status" aria-busy="true" aria-label="Memuat logo GlobalXtreme"><span class="placeholder"></span></span>
  </div>
  <div class="row g-4">
    <div class="col-12 md:col-6">
      <div class="card xui-card" data-bs-theme="light">
        <div class="card-body hstack gap-5 flex-wrap align-items-center">
          <span class="xui-logo xui-logo-wordmark xui-logo-on-light" role="img" aria-label="GlobalXtreme"></span>
          <span class="xui-logo xui-logo-icon xui-logo-on-light" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
          <span class="xui-text-muted fs-sm">Di atas latar terang</span>
        </div>
      </div>
    </div>
    <div class="col-12 md:col-6">
      <div class="card xui-card" data-bs-theme="dark">
        <div class="card-body hstack gap-5 flex-wrap align-items-center">
          <span class="xui-logo xui-logo-wordmark xui-logo-on-dark" role="img" aria-label="GlobalXtreme"></span>
          <span class="xui-logo xui-logo-icon xui-logo-on-dark" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
          <span class="xui-text-muted fs-sm">Di atas latar gelap</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { Logo } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-5 align-items-center">
      <Logo href="/" />
      <Logo variant="icon" size="lg" />
    </div>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'wordmark' \| 'icon'` | `'wordmark'` | Bentuk logo. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi logo. |
| `tone` | `'auto' \| 'on-light' \| 'on-dark'` | `'auto'` | Versi warna. |
| `label` | `string` | `'GlobalXtreme'` | Nama untuk pembaca layar. |
| `decorative` | `boolean` | `false` | Menyembunyikan logo dari pembaca layar. |
| `href` | `string` | tidak ada | Menjadikan logo sebuah tautan. |
| `disabled` | `boolean` | `false` | Meredupkan logo. |
| `loading` | `boolean` | `false` | Kotak kerangka. |
| `className` | `string` | tidak ada | Class tambahan. |

#### Aksesibilitas

- Keyboard: Logo biasa tidak menerima fokus. Logo yang menjadi tautan ke beranda dicapai dengan Tab dan dibuka dengan Enter.
- Logo punya `role="img"` dan `aria-label`, sehingga pembaca layar menyebut "GlobalXtreme".
- Jika nama aplikasi sudah tertulis di sebelah logo, pakai `decorative` supaya nama tidak disebut dua kali.
- Logo yang berupa tautan punya cincin fokus.
- Kontras logo terjaga karena versi gelap dan terang berganti otomatis mengikuti mode.

#### Contoh benar dan salah

Benar: ikon di Navbar sebagai hiasan di samping nama aplikasi.

```tsx
<Logo variant="icon" decorative />
```

Salah: logo dimiringkan, diganti warnanya, dan tanpa nama untuk pembaca layar.

<!-- salah:mulai -->
```html
<img src="logo.png" style="transform: rotate(10deg); filter: hue-rotate(90deg)">
```
<!-- salah:selesai -->

### Profile Menu

Status: stable. Versi: 1.0.0. React: `<ProfileMenu>`. Sumber: `components/profile-menu`.

#### Kegunaan

Profile Menu adalah tombol profil di ujung kanan Navbar beserta panel akun yang muncul saat tombol itu ditekan. Panelnya berisi identitas pengguna, dua ubin pintasan, daftar aksi akun, dan tombol keluar. Susunannya mengikuti screenshot menu profil.

#### Kapan dipakai

- Di sisi kanan Navbar, satu kali per halaman.
- Aplikasi punya aksi akun seperti profil, pindah workspace, dan keluar.

#### Kapan tidak dipakai

- Daftar aksi biasa untuk satu baris data. Pakai Menu.
- Menampilkan foto pengguna saja. Pakai Avatar.
- Navigasi utama aplikasi. Pakai Sidebar.

#### Anatomi

1. Pembungkus: `span.xui-menu-wrap`.
2. Tombol profil: `button.xui-navbar-profile` dengan `data-bs-toggle="menu"`. Berisi Avatar kecil, nama, peran, dan panah.
3. Panel: `div.menu.xui-menu.xui-profile-menu`. Lebar `--xui-size-menu` (288px).
4. Kepala: `div.xui-profile-menu-head` berisi Avatar besar dengan titik status, nama, email, dan pil `span.xui-profile-menu-tag`.
5. Ubin (opsional): `div.xui-profile-menu-tiles` berisi paling banyak dua `a.xui-profile-menu-tile`.
6. Daftar (opsional): `div.xui-profile-menu-list` berisi `button.xui-profile-menu-item`.
7. Kotak ikon: `span.xui-profile-menu-icon` dengan class warna, misalnya `xui-profile-menu-icon-info`.
8. Kaki: `div.xui-profile-menu-foot` berisi tombol `button.xui-profile-menu-signout` dan teks versi.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `menu xui-menu xui-profile-menu` | Panel melayang di bawah tombol profil. |
| statis | tambah `xui-profile-menu-static` | Panel selalu terlihat. Hanya untuk dokumentasi. |

Warna kotak ikon: `xui-profile-menu-icon-info` (biru), `-accent` (biru keunguan), `-success` (hijau), `-danger` (merah), `-warning` (jingga). Tanpa class warna berarti abu-abu.

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar panel `--xui-size-menu` (288px). Tombol profil setinggi `--xui-size-control-md` (38px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tombol profil berbentuk pil dengan garis tepi tipis. Panel tertutup. | Tidak perlu apa pun. |
| hover | Tombol profil bergaris emas dengan cincin emas tipis. Ubin dan butir berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada tombol, ubin, butir, dan tombol keluar. | Tekan Tab. |
| active | Panel terbuka, panah berputar, tombol profil bergaris emas. | Klik tombol, atau tekan Enter atau Spasi. |
| disabled | Tombol profil redup dan tidak bisa ditekan. Satu butir bisa dimatikan sendiri. | Atribut `disabled`. |
| loading | Isi panel diganti spinner dan teks "Memuat akun". | Prop `loading`. |
| error | Isi panel diganti pesan merah. Tombol keluar tetap ada supaya pengguna tidak terkunci. | Prop `error`. |

#### Kode HTML

```html
<div class="hstack gap-6 flex-wrap align-items-start">
  <span class="xui-menu-wrap">
    <button type="button" class="xui-navbar-profile" data-bs-toggle="menu" data-bs-placement="bottom-start" aria-expanded="false" aria-label="Menu akun Local Admin">
      <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">LA</span>
      <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Local Admin</span><span class="xui-navbar-profile-role">Owner</span></span>
      <i class="bi bi-chevron-down" aria-hidden="true"></i>
    </button>
    <div class="menu xui-menu xui-profile-menu" aria-label="Menu akun">
      <div class="xui-profile-menu-head">
        <span class="avatar xui-avatar xui-avatar-lg xui-profile-menu-avatar" aria-hidden="true">LA<span class="avatar-status status-online"></span></span>
        <div class="xui-profile-menu-who">
          <p class="xui-profile-menu-name">Local Admin</p>
          <p class="xui-profile-menu-email">orin.connect@projectconnect.local</p>
        </div>
      </div>
      <div class="xui-profile-menu-foot">
        <button type="button" class="xui-profile-menu-signout"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>Keluar</span></button>
        <span>Versi 2026.12.12.6</span>
      </div>
    </div>
  </span>

  <div class="menu xui-menu xui-profile-menu xui-profile-menu-static" aria-label="Menu akun, contoh terbuka">
    <div class="xui-profile-menu-head">
      <span class="avatar xui-avatar xui-avatar-lg xui-profile-menu-avatar" aria-hidden="true">LA<span class="avatar-status status-online"></span></span>
      <div class="xui-profile-menu-who">
        <p class="xui-profile-menu-name">Local Admin</p>
        <p class="xui-profile-menu-email">orin.connect@projectconnect.local</p>
        <div class="xui-profile-menu-tags">
          <span class="xui-profile-menu-tag xui-profile-menu-tag-primary"><i class="bi bi-patch-check-fill" aria-hidden="true"></i>Owner</span>
          <span class="xui-profile-menu-tag">GlobalXtreme</span>
        </div>
      </div>
    </div>
    <div class="xui-profile-menu-tiles">
      <a class="xui-profile-menu-tile" href="#profileContohProfil">
        <span class="xui-profile-menu-icon xui-profile-menu-icon-info" aria-hidden="true"><i class="bi bi-person-circle"></i></span>
        <span class="xui-profile-menu-title">Profil</span>
        <span class="xui-profile-menu-text">Data diri dan preferensi</span>
      </a>
      <a class="xui-profile-menu-tile" href="#profileContohWorkspace">
        <span class="xui-profile-menu-icon xui-profile-menu-icon-accent" aria-hidden="true"><i class="bi bi-columns-gap"></i></span>
        <span class="xui-profile-menu-title">Semua workspace</span>
        <span class="xui-profile-menu-text">Pindah atau buat baru</span>
      </a>
    </div>
    <div class="xui-profile-menu-list">
      <button type="button" class="xui-profile-menu-item">
        <span class="xui-profile-menu-icon xui-profile-menu-icon-success" aria-hidden="true"><i class="bi bi-download"></i></span>
        <span class="xui-profile-menu-item-body"><span class="xui-profile-menu-title">Pasang aplikasi</span><span class="xui-profile-menu-text">Buka seperti aplikasi desktop</span></span>
      </button>
      <button type="button" class="xui-profile-menu-item">
        <span class="xui-profile-menu-icon xui-profile-menu-icon-danger" aria-hidden="true"><i class="bi bi-chat-heart"></i></span>
        <span class="xui-profile-menu-item-body"><span class="xui-profile-menu-title">Kirim masukan</span><span class="xui-profile-menu-text">Beri tahu tim apa yang perlu diperbaiki</span></span>
      </button>
      <button type="button" class="xui-profile-menu-item" disabled>
        <span class="xui-profile-menu-icon xui-profile-menu-icon-warning" aria-hidden="true"><i class="bi bi-shield-lock"></i></span>
        <span class="xui-profile-menu-item-body"><span class="xui-profile-menu-title">Platform Admin</span><span class="xui-profile-menu-text">Hanya untuk pemilik platform</span></span>
      </button>
    </div>
    <div class="xui-profile-menu-foot">
      <button type="button" class="xui-profile-menu-signout"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>Keluar</span></button>
      <span>Versi 2026.12.12.6</span>
    </div>
  </div>

  <div class="vstack gap-4">
    <div class="menu xui-menu xui-profile-menu xui-profile-menu-static" aria-label="Menu akun, sedang dimuat" aria-busy="true">
      <p class="xui-profile-menu-message" role="status"><span class="spinner-border spinner-sm" aria-hidden="true"></span><span>Memuat akun</span></p>
    </div>
    <div class="menu xui-menu xui-profile-menu xui-profile-menu-static" aria-label="Menu akun, gagal dimuat">
      <p class="xui-profile-menu-message xui-profile-menu-message-error" role="alert">Akun gagal dimuat. Coba lagi.</p>
      <div class="xui-profile-menu-foot">
        <button type="button" class="xui-profile-menu-signout"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>Keluar</span></button>
      </div>
    </div>
  </div>
</div>
```

#### Kode React

```tsx
import { ProfileMenu } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <ProfileMenu
      name="Local Admin"
      role="Owner"
      email="orin.connect@projectconnect.local"
      initials="LA"
      online
      tags={[
        { id: 'peran', label: 'Owner', icon: 'patch-check-fill', primary: true },
        { id: 'workspace', label: 'GlobalXtreme' },
      ]}
      tiles={[
        { id: 'profil', title: 'Profil', description: 'Data diri dan preferensi', icon: 'person-circle', tone: 'info', href: '/profile' },
        { id: 'workspace', title: 'Semua workspace', description: 'Pindah atau buat baru', icon: 'columns-gap', tone: 'accent', href: '/workspaces' },
      ]}
      items={[
        { id: 'pasang', title: 'Pasang aplikasi', description: 'Buka seperti aplikasi desktop', icon: 'download', tone: 'success', onSelect: () => console.log('pasang') },
        { id: 'masukan', title: 'Kirim masukan', description: 'Beri tahu tim apa yang perlu diperbaiki', icon: 'chat-heart', tone: 'danger', onSelect: () => console.log('masukan') },
        { id: 'admin', title: 'Platform Admin', description: 'Kelola seluruh platform', icon: 'shield-lock', tone: 'warning', href: '/admin' },
      ]}
      onSignOut={() => console.log('keluar')}
      footerText="Versi 2026.12.12.6"
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama pengguna. |
| `role` | `string` | tidak ada | Peran di tombol profil. |
| `email` | `string` | tidak ada | Email di kepala panel. |
| `initials` | `string` | wajib | Inisial untuk avatar. |
| `avatarSrc` | `string` | tidak ada | Alamat foto. |
| `online` | `boolean` | `false` | Titik hijau di avatar kepala panel. |
| `tags` | `ProfileMenuTag[]` | `[]` | Pil kecil di bawah email. |
| `tiles` | `ProfileMenuEntry[]` | `[]` | Ubin besar. Paling banyak dua. |
| `items` | `ProfileMenuEntry[]` | `[]` | Butir daftar. |
| `onSignOut` | `() => void` | wajib | Dipanggil saat "Keluar" ditekan. |
| `signOutLabel` | `string` | `'Keluar'` | Teks tombol keluar. |
| `footerText` | `ReactNode` | tidak ada | Teks kecil di kanan bawah. |
| `disabled` | `boolean` | `false` | Mematikan tombol profil. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam panel. |
| `error` | `ReactNode` | tidak ada | Pesan error di dalam panel. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ProfileMenuEntry`: `id: string`, `title: string`, `description?: string`, `icon: string`, `tone?: 'neutral' | 'info' | 'accent' | 'success' | 'danger' | 'warning'`, `href?: string`, `onSelect?: () => void`, `disabled?: boolean`.

Isi `ProfileMenuTag`: `id: string`, `label: string`, `icon?: string`, `primary?: boolean`.

#### Aksesibilitas

- Keyboard: Tab untuk fokus ke tombol profil, Enter atau Spasi untuk membuka, Tab untuk berpindah antar ubin dan butir, Escape untuk menutup.
- Tombol profil punya `aria-label` "Menu akun" diikuti nama pengguna, dan `aria-expanded` yang diatur Bootstrap 6.
- Avatar dan ikon diberi `aria-hidden="true"` karena nama dan judul butir sudah terbaca.
- Pesan memuat memakai `role="status"`. Pesan error memakai `role="alert"`.
- Tombol keluar selalu tersedia, juga saat panel gagal dimuat.

#### Contoh benar dan salah

Benar: satu Profile Menu di ujung kanan Navbar, dengan tombol keluar.

```tsx
<ProfileMenu name="Local Admin" role="Owner" initials="LA" onSignOut={() => console.log('keluar')} />
```

Salah: class Bootstrap 5 dan tombol keluar disembunyikan di dalam menu lain.

<!-- salah:mulai -->
```html
<div class="dropdown"><button class="btn dropdown-toggle" data-bs-toggle="dropdown">Local Admin</button></div>
```
<!-- salah:selesai -->

### Board Table

Status: stable. Versi: 1.0.0. React: `<BoardTable>`. Sumber: `components/board-table`.

#### Kegunaan

Board Table adalah tabel tugas yang dibagi per grup, misalnya "Hari ini" dan "Minggu ini". Setiap baris bisa digeser (drag and drop, artinya tekan, tahan, lalu pindahkan) ke urutan lain atau ke grup lain. Susunannya mengikuti screenshot board "Daily Task".

#### Kapan dipakai

- Halaman board yang menampilkan tugas dalam bentuk tabel per grup.
- Daftar kerja yang urutannya diatur sendiri oleh pengguna.
- Daftar yang butuh ringkasan per grup, misalnya berapa tugas yang macet.

#### Kapan tidak dipakai

- Daftar data biasa tanpa grup dan tanpa geser. Pakai Table.
- Tugas dalam bentuk kartu per kolom status. Pakai Kanban.
- Data yang perlu diurutkan lewat judul kolom. Pakai Table.

#### Anatomi

1. Wadah: `div.xui-board-table` dengan `aria-label`.
2. Grup: `section.xui-board-group`. Warna diatur dengan `xui-board-group-success`, `-primary`, `-info`, `-warning`, atau `-danger`.
3. Kepala grup: `header.xui-board-group-head` berisi tombol buka tutup `button.xui-board-group-toggle`, judul `h3.xui-board-group-title`, jumlah `span.xui-board-group-count`, dan tombol menu (IconButton).
4. Badan grup: `div.xui-board-group-body` berisi `table.xui-board-grid`. Garis kiri mengikuti warna grup.
5. Kolom centang: `th.xui-board-check` dan `td.xui-board-check` berisi `input.check`.
6. Kolom tugas: `th.xui-board-item` berisi `span.xui-board-item-inner`. Di dalamnya ada pegangan `button.xui-board-handle`, nama `span.xui-board-item-name`, dan jumlah komentar `span.xui-board-comments`.
7. Baris: `tr.xui-board-row` dengan `draggable="true"`.
8. Sel berwarna: `span.xui-board-cell` ditambah `xui-board-cell-primary`, `-success`, `-warning`, `-danger`, atau `-info`.
9. Tenggat: `span.xui-board-due`. Tambah `xui-board-due-late` jika terlambat.
10. Baris kosong: `tr.xui-board-empty`.
11. Baris tambah: `tr.xui-board-add` berisi `button.xui-board-add-button`.
12. Baris ringkasan: `tr.xui-board-summary` berisi batang `span.xui-board-bar`. Setiap bagian `span.xui-board-bar-part` diberi lebar lewat `style="--_share: 50%"`.
13. Pesan: `div.xui-board-message` untuk keadaan memuat atau gagal.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| grup netral | `xui-board-group` | Grup tanpa makna khusus. |
| grup berwarna | tambah `xui-board-group-success`, `-primary`, `-info`, `-warning`, atau `-danger` | Membedakan grup, misalnya "Selesai" hijau. |
| sel netral | `xui-board-cell` | Status "Belum mulai" atau prioritas "Rendah". |
| sel berwarna | tambah `xui-board-cell-primary`, `-success`, `-warning`, `-danger`, atau `-info` | Status dan prioritas lain. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi baris `--xui-size-control-lg`. Lebar mengikuti wadah. Jika kolom tidak muat, badan grup bisa digulir ke samping. |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris putih dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Baris berlatar `--xui-bg-subtle`. Pegangan berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada pegangan, kotak centang, dan tombol. | Tekan Tab. |
| active | Baris terpilih berlatar `--xui-primary-subtle`. Baris yang sedang digeser redup (`xui-board-row-dragging`). Tempat jatuh diberi garis emas di atasnya (`xui-board-row-over`). | Centang baris, atau geser baris. |
| disabled | Baris `xui-board-row-disabled` berwarna `--xui-text-muted`, pegangan dan kotak centang mati. Seluruh board redup dengan `xui-board-table-disabled`. | `disabled: true` pada baris, atau prop `disabled`. |
| loading | Kerangka di dalam `div.xui-board-message` dengan `aria-busy="true"`. | Prop `loading`. |
| error | Pesan di tengah dengan `role="alert"`. | Prop `error`. |

#### Kode HTML

Contoh HTML hanya menampilkan tampilan. Supaya baris benar-benar bisa digeser, pakai komponen React di bawah.

```html
<div class="xui-board-table" aria-label="Board Daily Task">
  <section class="xui-board-group xui-board-group-success" aria-labelledby="boardContohBaruJudul">
    <header class="xui-board-group-head">
      <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="boardContohBaruIsi" aria-label="Buka atau tutup grup Grup Baru"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
      <h3 class="xui-board-group-title" id="boardContohBaruJudul">Grup Baru</h3>
      <span class="xui-board-group-count">0 tugas</span>
      <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Grup Baru"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
    </header>
    <div class="xui-board-group-body" id="boardContohBaruIsi">
      <table class="xui-board-grid">
        <thead>
          <tr>
            <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Grup Baru"></th>
            <th scope="col" class="xui-board-item">Tugas</th>
            <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
            <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
            <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
            <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
          </tr>
        </thead>
        <tbody>
            <tr class="xui-board-empty"><td colspan="6">Belum ada tugas di grup ini. Geser baris ke sini.</td></tr>
        </tbody>
        <tfoot>
          <tr class="xui-board-add">
            <td></td>
            <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
          </tr>
          <tr class="xui-board-summary">
            <td></td><td></td><td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  </section>
  <section class="xui-board-group xui-board-group-primary" aria-labelledby="boardContohHariJudul">
    <header class="xui-board-group-head">
      <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="boardContohHariIsi" aria-label="Buka atau tutup grup Hari ini"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
      <h3 class="xui-board-group-title" id="boardContohHariJudul">Hari ini</h3>
      <span class="xui-board-group-count">2 tugas</span>
      <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Hari ini"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
    </header>
    <div class="xui-board-group-body" id="boardContohHariIsi">
      <table class="xui-board-grid">
        <thead>
          <tr>
            <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Hari ini"></th>
            <th scope="col" class="xui-board-item">Tugas</th>
            <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
            <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
            <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
            <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
          </tr>
        </thead>
        <tbody>
            <tr class="xui-board-row" draggable="true">
              <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Konfirmasi survei lokasi Denpasar"></td>
              <th scope="row" class="xui-board-item">
                <span class="xui-board-item-inner">
                  <button type="button" class="xui-board-handle" aria-label="Pindahkan Konfirmasi survei lokasi Denpasar. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                  <span class="xui-board-item-name">Konfirmasi survei lokasi Denpasar</span>
                  <span class="xui-board-comments"><i class="bi bi-chat-left-text-fill" aria-hidden="true"></i><span>5</span><span class="visually-hidden"> komentar</span></span>
                </span>
              </th>
              <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
              <td><span class="xui-board-cell xui-board-cell-danger">Macet</span></td>
              <td class="xui-board-center"><span class="xui-board-due xui-board-due-late"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><span class="visually-hidden">Terlambat. </span>5 Des</span></td>
              <td><span class="xui-board-cell xui-board-cell-warning"><i class="bi bi-flag-fill" aria-hidden="true"></i>Tinggi</span></td>
            </tr>
            <tr class="xui-board-row" draggable="true" aria-selected="true">
              <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Ambil router cadangan dari gudang" checked></td>
              <th scope="row" class="xui-board-item">
                <span class="xui-board-item-inner">
                  <button type="button" class="xui-board-handle" aria-label="Pindahkan Ambil router cadangan dari gudang. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                  <span class="xui-board-item-name">Ambil router cadangan dari gudang</span>
                </span>
              </th>
              <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
              <td><span class="xui-board-cell xui-board-cell-primary">Sedang dikerjakan</span></td>
              <td class="xui-board-center"><span class="xui-board-due xui-board-due-late"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><span class="visually-hidden">Terlambat. </span>5 Des</span></td>
              <td><span class="xui-board-cell xui-board-cell-info"><i class="bi bi-flag-fill" aria-hidden="true"></i>Sedang</span></td>
            </tr>
        </tbody>
        <tfoot>
          <tr class="xui-board-add">
            <td></td>
            <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
          </tr>
          <tr class="xui-board-summary">
            <td></td><td></td><td></td>
            <td><span class="xui-board-bar" role="img" aria-label="Sedang dikerjakan 50%, Macet 50%"><span class="xui-board-bar-part xui-board-bar-primary" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-danger" style="--_share: 50%"></span></span></td>
            <td>5 Des</td>
            <td><span class="xui-board-bar" role="img" aria-label="Sedang 50%, Tinggi 50%"><span class="xui-board-bar-part xui-board-bar-info" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-warning" style="--_share: 50%"></span></span></td>
          </tr>
        </tfoot>
      </table>
    </div>
  </section>
  <section class="xui-board-group xui-board-group-info" aria-labelledby="boardContohMingguJudul">
    <header class="xui-board-group-head">
      <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="boardContohMingguIsi" aria-label="Buka atau tutup grup Minggu ini"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
      <h3 class="xui-board-group-title" id="boardContohMingguJudul">Minggu ini</h3>
      <span class="xui-board-group-count">2 tugas</span>
      <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Minggu ini"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
    </header>
    <div class="xui-board-group-body" id="boardContohMingguIsi">
      <table class="xui-board-grid">
        <thead>
          <tr>
            <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Minggu ini"></th>
            <th scope="col" class="xui-board-item">Tugas</th>
            <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
            <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
            <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
            <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
          </tr>
        </thead>
        <tbody>
            <tr class="xui-board-row" draggable="true">
              <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Susun ringkasan gangguan mingguan"></td>
              <th scope="row" class="xui-board-item">
                <span class="xui-board-item-inner">
                  <button type="button" class="xui-board-handle" aria-label="Pindahkan Susun ringkasan gangguan mingguan. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                  <span class="xui-board-item-name">Susun ringkasan gangguan mingguan</span>
                </span>
              </th>
              <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
              <td><span class="xui-board-cell xui-board-cell-neutral">Belum mulai</span></td>
              <td class="xui-board-center"><span class="xui-board-due">18 Des</span></td>
              <td><span class="xui-board-cell xui-board-cell-neutral"><i class="bi bi-flag-fill" aria-hidden="true"></i>Rendah</span></td>
            </tr>
            <tr class="xui-board-row xui-board-row-disabled" draggable="false">
              <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Perbarui daftar kontak pelanggan" disabled></td>
              <th scope="row" class="xui-board-item">
                <span class="xui-board-item-inner">
                  <button type="button" class="xui-board-handle" aria-label="Pindahkan Perbarui daftar kontak pelanggan. Tekan panah atas atau bawah." disabled><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                  <span class="xui-board-item-name">Perbarui daftar kontak pelanggan</span>
                </span>
              </th>
              <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
              <td><span class="xui-board-cell xui-board-cell-success">Selesai</span></td>
              <td class="xui-board-center"><span class="xui-board-due">17 Des</span></td>
              <td><span class="xui-board-cell xui-board-cell-info"><i class="bi bi-flag-fill" aria-hidden="true"></i>Sedang</span></td>
            </tr>
        </tbody>
        <tfoot>
          <tr class="xui-board-add">
            <td></td>
            <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
          </tr>
          <tr class="xui-board-summary">
            <td></td><td></td><td></td>
            <td><span class="xui-board-bar" role="img" aria-label="Belum mulai 50%, Selesai 50%"><span class="xui-board-bar-part xui-board-bar-neutral" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-success" style="--_share: 50%"></span></span></td>
            <td>17 sampai 18 Des</td>
            <td><span class="xui-board-bar" role="img" aria-label="Rendah 50%, Sedang 50%"><span class="xui-board-bar-part xui-board-bar-neutral" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-info" style="--_share: 50%"></span></span></td>
          </tr>
        </tfoot>
      </table>
    </div>
  </section>
  <div class="xui-board-message placeholder-glow" role="status" aria-busy="true">
    <span class="visually-hidden">Memuat board</span>
    <span class="placeholder w-100"></span>
    <span class="placeholder w-75"></span>
  </div>
  <div class="xui-board-message" role="alert">Board gagal dimuat. Coba lagi.</div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { BoardDue, BoardPerson, BoardTable, IconButton, moveBoardRow } from '@globalxtreme/dot-ui';
import type { BoardColumn, BoardGroup } from '@globalxtreme/dot-ui';

const KOLOM: BoardColumn[] = [
  { id: 'orang', label: 'Penanggung jawab', icon: 'person' },
  { id: 'status', label: 'Status', icon: 'circle-half' },
  { id: 'tenggat', label: 'Tenggat', icon: 'calendar3' },
  { id: 'prioritas', label: 'Prioritas', icon: 'flag' },
];

const GRUP_AWAL: BoardGroup[] = [
  { id: 'baru', title: 'Grup Baru', tone: 'success', rows: [] },
  {
    id: 'hari-ini',
    title: 'Hari ini',
    tone: 'primary',
    summary: { tenggat: '5 Des' },
    rows: [
      {
        id: 't1',
        name: 'Konfirmasi survei lokasi Denpasar',
        comments: 5,
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Macet', tone: 'danger' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Tinggi', tone: 'warning', icon: 'flag-fill' },
        },
      },
      {
        id: 't2',
        name: 'Ambil router cadangan dari gudang',
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Sedang dikerjakan', tone: 'primary' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Sedang', tone: 'info', icon: 'flag-fill' },
        },
      },
    ],
  },
];

export function Contoh() {
  const [grup, setGrup] = useState(GRUP_AWAL);
  const [terpilih, setTerpilih] = useState<string[]>([]);
  return (
    <BoardTable
      label="Board Daily Task"
      columns={KOLOM}
      groups={grup}
      onMove={(rowId, toGroupId, toIndex) => setGrup((lama) => moveBoardRow(lama, rowId, toGroupId, toIndex))}
      onAddItem={(groupId) => console.log('tambah tugas di', groupId)}
      selectedIds={terpilih}
      onSelectedChange={setTerpilih}
      renderGroupActions={(group) => <IconButton label={`Menu grup ${group.title}`} icon="three-dots" ghost />}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama board untuk pembaca layar. |
| `columns` | `BoardColumn[]` | wajib | Kolom sesudah kolom tugas. |
| `groups` | `BoardGroup[]` | wajib | Daftar grup beserta barisnya. |
| `itemLabel` | `string` | `'Tugas'` | Judul kolom pertama. |
| `onMove` | `(rowId: string, toGroupId: string, toIndex: number) => void` | tidak ada | Dipanggil saat baris digeser. Tanpa prop ini baris tidak bisa digeser. |
| `onAddItem` | `(groupId: string) => void` | tidak ada | Memunculkan tombol tambah di setiap grup. |
| `addLabel` | `string` | `'Tambah tugas'` | Teks tombol tambah. |
| `renderGroupActions` | `(group: BoardGroup) => ReactNode` | tidak ada | Isi di kanan judul grup. |
| `selectedIds` | `string[]` | tidak ada | Id baris yang dipilih. |
| `onSelectedChange` | `(ids: string[]) => void` | tidak ada | Dipanggil saat pilihan berubah. Kolom centang tampil jika prop ini dan `selectedIds` diisi. |
| `emptyText` | `string` | `'Belum ada tugas di grup ini. Geser baris ke sini.'` | Teks grup kosong. |
| `loading` | `boolean` | `false` | Kerangka pengganti board. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti board. |
| `disabled` | `boolean` | `false` | Seluruh board mati. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `BoardColumn`: `id: string`, `label: string`, `icon?: string`.

Isi `BoardGroup`: `id: string`, `title: string`, `tone?: BoardTone`, `rows: BoardRow[]`, `summary?: Record<string, ReactNode>`, `defaultCollapsed?: boolean`.

Isi `BoardRow`: `id: string`, `name: string`, `comments?: number`, `cells: Record<string, BoardCellValue>`, `disabled?: boolean`.

Isi sel (`BoardCellValue`) boleh berupa `ReactNode` biasa, atau objek `BoardTag` berisi `label: string`, `tone: BoardTone`, `icon?: string` untuk sel berwarna. `BoardTone` adalah `'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`.

Batang ringkasan dihitung sendiri dari sel berwarna di setiap kolom. Untuk kolom lain, isi `summary` pada grup.

Ekspor tambahan dari file yang sama:

| Nama | Kegunaan |
| --- | --- |
| `moveBoardRow(groups, rowId, toGroupId, toIndex)` | Fungsi yang mengembalikan daftar grup baru sesudah satu baris dipindah. Pakai di dalam `onMove`. |
| `BoardPerson` | Lingkaran inisial. Prop: `name: string`. |
| `BoardDue` | Tanggal tenggat. Prop: `late?: boolean`, `children: ReactNode`. |

#### Aksesibilitas

- Geser dengan mouse tidak bisa dipakai semua orang. Karena itu setiap baris punya pegangan berupa `button`. Fokuskan pegangan dengan Tab, lalu tekan panah atas atau panah bawah untuk memindahkan baris. Di ujung grup, baris pindah ke grup sebelum atau sesudahnya.
- Setiap perpindahan diumumkan lewat area `aria-live="polite"`, misalnya "Ambil router dipindah ke grup Minggu ini, urutan 1".
- Tombol buka tutup grup memakai `aria-expanded` dan `aria-controls`.
- Nama tugas memakai `th scope="row"` supaya pembaca layar menyebut nama tugas di setiap sel.
- Warna sel selalu disertai teks. Tenggat yang terlambat punya teks tersembunyi "Terlambat".
- Batang ringkasan memakai `role="img"` dan `aria-label` berisi rinciannya.

#### Contoh benar dan salah

Benar: `onMove` menyimpan susunan baru memakai `moveBoardRow`.

```tsx
<BoardTable label="Board" columns={KOLOM} groups={grup} onMove={(rowId, toGroupId, toIndex) => setGrup((lama) => moveBoardRow(lama, rowId, toGroupId, toIndex))} />
```

Salah: status hanya dibedakan dengan warna yang ditulis langsung, tanpa teks.

<!-- salah:mulai -->
```html
<td style="background: #ffe5e5"></td>
```
<!-- salah:selesai -->

### Breadcrumb

Status: stable. Versi: 1.0.0. React: `<Breadcrumb>`. Sumber: `components/breadcrumb`.

#### Kegunaan

Breadcrumb adalah jejak lokasi halaman. Isinya urutan halaman dari yang paling atas sampai halaman yang sedang dibuka, misalnya "Beranda > Manajemen > Pengguna". Pengguna bisa kembali ke halaman di atasnya dengan satu klik.

#### Kapan dipakai

- Di atas isi halaman pada aplikasi yang menunya bertingkat, misalnya di Admin Layout.
- Di halaman rincian, misalnya rincian satu tiket di bawah daftar tiket.

#### Kapan tidak dipakai

- Di aplikasi yang hanya punya satu tingkat menu. Judul di Navbar sudah cukup.
- Untuk langkah-langkah form. Pakai Tabs atau penomoran langkah.
- Untuk navigasi utama. Pakai Sidebar atau Navbar.

#### Anatomi

1. Wadah: `nav.xui-breadcrumb` dengan `aria-label`.
2. Daftar: `ol.breadcrumb` dari Bootstrap 6.
3. Butir: `li.breadcrumb-item` berisi `a.breadcrumb-link`. Ikon boleh ditaruh di depan teks.
4. Pemisah: `li.breadcrumb-divider` yang kosong. Bootstrap 6 menggambar tanda panah kecil di dalamnya.
5. Halaman sekarang: butir terakhir. Isinya `span.breadcrumb-link.active`, bukan tautan, dan `li`-nya diberi `aria-current="page"`.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-breadcrumb` | Teks saja. |
| dengan ikon | `i.bi` di dalam `breadcrumb-link` | Butir pertama, biasanya ikon rumah untuk beranda. |

#### Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Teks `--xui-font-size-sm`, tinggi butir `--xui-size-control-sm` (32px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Teks `--xui-text-secondary`. Halaman sekarang tebal dengan warna `--xui-text`. | Tidak perlu apa pun. |
| hover | Latar pil `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor ke tautan. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Butir halaman sekarang ditebalkan dan tidak bisa diklik. | Butir terakhir di `items`. |
| disabled | Opacity `--xui-opacity-disabled`, tidak bisa diklik. | Class `disabled` pada `breadcrumb-link`, atau `disabled: true` pada butir. |
| loading | Satu pil kerangka berkedip. | Prop `loading`. |
| error | Tidak berlaku. Jika lokasi gagal dimuat, tampilkan butir pertama saja dan tulis pesan di isi halaman. | Tidak ada. |

#### Kode HTML

```html
<div class="vstack gap-5">
  <nav aria-label="Lokasi halaman" class="xui-breadcrumb">
    <ol class="breadcrumb">
      <li class="breadcrumb-item"><a class="breadcrumb-link" href="#breadcrumbContohBeranda"><i class="bi bi-house" aria-hidden="true"></i><span>Beranda</span></a></li>
      <li class="breadcrumb-divider" aria-hidden="true"></li>
      <li class="breadcrumb-item"><a class="breadcrumb-link" href="#breadcrumbContohManajemen"><span>Manajemen</span></a></li>
      <li class="breadcrumb-divider" aria-hidden="true"></li>
      <li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-link active"><span>Pengguna</span></span></li>
    </ol>
  </nav>
  <nav aria-label="Lokasi halaman dengan butir nonaktif" class="xui-breadcrumb">
    <ol class="breadcrumb">
      <li class="breadcrumb-item"><a class="breadcrumb-link" href="#breadcrumbContohBeranda2"><i class="bi bi-house" aria-hidden="true"></i><span>Beranda</span></a></li>
      <li class="breadcrumb-divider" aria-hidden="true"></li>
      <li class="breadcrumb-item"><span class="breadcrumb-link disabled" aria-disabled="true"><span>Arsip</span></span></li>
      <li class="breadcrumb-divider" aria-hidden="true"></li>
      <li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-link active"><span>Tiket 2025</span></span></li>
    </ol>
  </nav>
  <nav aria-label="Lokasi halaman" aria-busy="true" class="xui-breadcrumb placeholder-glow">
    <span class="visually-hidden">Memuat lokasi halaman</span>
    <span class="placeholder xui-breadcrumb-placeholder" aria-hidden="true"></span>
  </nav>
</div>
```

#### Kode React

```tsx
import { Breadcrumb } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Breadcrumb
      items={[
        { label: 'Beranda', href: '#/', icon: 'house' },
        { label: 'Manajemen', href: '#/pengguna' },
        { label: 'Pengguna' },
      ]}
    />
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | wajib | Urutan halaman. Butir terakhir adalah halaman sekarang. |
| `label` | `string` | `'Lokasi halaman'` | Nama navigasi untuk pembaca layar. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `onNavigate` | `(item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. Pakai untuk router sisi klien. |
| `className` | `string` | tidak ada | Class tambahan. |

Tipe `BreadcrumbItem`:

| Kunci | Tipe | Keterangan |
| --- | --- | --- |
| `label` | `string` | Teks butir. Wajib. |
| `href` | `string` | Tujuan tautan. Tidak perlu untuk butir terakhir. |
| `icon` | `string` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `disabled` | `boolean` | Butir tidak bisa diklik. |

#### Aksesibilitas

- Keyboard: Tab berpindah antar tautan. Enter membuka halaman. Halaman sekarang dan butir nonaktif dilewati karena bukan tautan.
- Wadah memakai `nav` dengan `aria-label`, sehingga pembaca layar menyebutnya sebagai navigasi "Lokasi halaman".
- Butir terakhir diberi `aria-current="page"`.
- Pemisah dan ikon diberi `aria-hidden="true"` supaya tidak dibacakan.

#### Contoh benar dan salah

Benar: butir terakhir tanpa `href`, pemisah dari Bootstrap 6.

```tsx
<Breadcrumb items={[{ label: 'Beranda', href: '#/' }, { label: 'Tiket' }]} />
```

Salah: menulis pemisah sebagai teks dan membuat halaman sekarang tetap berupa tautan.

<!-- salah:mulai -->
```html
<p><a href="/">Beranda</a> / <a href="/tiket">Tiket</a></p>
```
<!-- salah:selesai -->

### Admin Layout

Status: stable. Versi: 1.0.1. React: `<AdminLayout>`. Sumber: `components/admin-layout`.

#### Kegunaan

Admin Layout adalah kerangka siap pakai untuk aplikasi admin. Isinya menu samping setinggi layar dengan nama aplikasi di atasnya, bilah atas berisi judul halaman, jejak lokasi (Breadcrumb), isi halaman, dan kaki halaman. Pola ini mirip template admin populer seperti AdminLTE, tetapi seluruh tampilannya memakai komponen dan token DoT UI.

Template aplikasi lengkap yang memakai komponen ini ada di folder `templates/admin`. Cara memakainya, lengkap dengan pratinjau hidup, ada di bagian "Template Admin".

#### Kapan dipakai

- Aplikasi internal dengan banyak menu, misalnya panel admin, helpdesk, atau back office.
- Menu yang bertingkat satu level, misalnya "Tiket" berisi "Kotak masuk" dan "Analitik".

#### Kapan tidak dipakai

- Halaman login atau halaman publik. Pakai susunan `xui-auth` di Pola Layout.
- Aplikasi kecil dengan dua atau tiga halaman. Pakai kerangka `xui-shell` dengan Navbar saja.

#### Anatomi

1. Wadah: `div.xui-admin`. Tambah `xui-admin-collapsed` saat menu diringkas.
2. Sisi kiri: `div.xui-admin-aside`, setinggi layar dan ikut menempel saat halaman digulir. Tersembunyi di bawah 1024px.
3. Nama aplikasi: `a.xui-admin-brand` berisi Logo dan `span.xui-admin-brand-name`.
4. Menu: komponen Sidebar. Butir boleh punya submenu.
5. Sisi kanan: `div.xui-admin-main`.
6. Bilah atas: `header.navbar.xui-navbar.xui-admin-topbar`. Isinya tombol menu, judul `p.xui-navbar-title`, dan `div.xui-navbar-actions`.
7. Isi: `div.xui-admin-content` berisi `div.xui-admin-crumbs` (Breadcrumb) lalu `main.xui-page`.
8. Kaki: `footer.xui-admin-footer` dengan isi kiri dan `div.xui-admin-footer-end` di kanan.
9. Menu layar kecil: Drawer dari sisi kiri berisi Sidebar yang sama. Hanya ada di React.

#### Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-admin` | Menu samping lebar 320px dengan teks. |
| ringkas | tambah `xui-admin-collapsed`, dan `xui-sidebar-rail` pada Sidebar | Hanya ikon. Memberi ruang lebih untuk tabel lebar. |
| layar kecil | otomatis di bawah 1024px | Menu samping disembunyikan. Tombol menu membuka Drawer. |

#### Ukuran

| Bagian | Ukuran |
| --- | --- |
| Menu samping | `--xui-size-sidebar` (320px), ringkas `--xui-size-sidebar-rail` (56px). |
| Nama aplikasi dan bilah atas | Tinggi `--xui-size-topbar` (56px). |
| Jarak tepi isi | `--xui-grid-page-padding` (24px). |

#### State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Menu lebar, butir halaman sekarang berlatar `--xui-primary-subtle`. | Tidak perlu apa pun. |
| hover | Butir menu berlatar `--xui-bg-muted`. Tautan jejak lokasi berlatar pil `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada nama aplikasi, tombol, dan tautan. | Tekan Tab. |
| active | Menu ringkas. Tombol menu memakai `aria-expanded="false"`. | Klik tombol menu di layar lebar, atau prop `defaultCollapsed`. |
| disabled | Butir menu nonaktif redup dan dilewati Tab. | `disabled: true` pada butir menu. |
| loading | Menu dan jejak lokasi menampilkan kerangka. | Prop `loading`. |
| error | Menu diganti pesan merah. Isi halaman tetap tampil. | Prop `menuError`. |

#### Kode HTML

Buka dan tutup submenu jalan tanpa JavaScript karena memakai `details`. Tombol ringkas di versi HTML butuh skrip pendek yang ada di bagian "Template Admin", tab HTML. Skrip itu bekerja untuk semua tombol yang punya atribut `data-xui-admin-toggle`. Drawer untuk layar kecil hanya ada di versi React.

```html
<div class="vstack gap-6">
<div class="xui-admin xui-preview-short">
  <div class="xui-admin-aside">
    <a class="xui-admin-brand" href="#adminContohBeranda"><span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span><span class="xui-admin-brand-name">Project Connect</span></a>
    <aside class="xui-sidebar">
      <nav aria-label="Menu utama">
        <div class="xui-sidebar-group">
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link" href="#adminContohDasbor"><i class="bi bi-speedometer2" aria-hidden="true"></i><span class="xui-sidebar-label">Dasbor</span></a></li>
            <li><a class="xui-sidebar-link" href="#adminContohNotif"><i class="bi bi-bell" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span><span class="badge xui-badge theme-danger">3</span></a></li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Manajemen</p>
          <ul class="xui-sidebar-list">
            <li>
              <details class="xui-sidebar-sub" open>
                <summary class="xui-sidebar-link xui-sidebar-link-parent"><i class="bi bi-people" aria-hidden="true"></i><span class="xui-sidebar-label">Pengguna</span><i class="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true"></i></summary>
                <ul class="xui-sidebar-sublist">
                  <li><a class="xui-sidebar-link active" href="#adminContohDaftar" aria-current="page"><span class="xui-sidebar-label">Daftar pengguna</span></a></li>
                  <li><a class="xui-sidebar-link" href="#adminContohBaru"><span class="xui-sidebar-label">Tambah pengguna</span></a></li>
                </ul>
              </details>
            </li>
            <li>
              <details class="xui-sidebar-sub">
                <summary class="xui-sidebar-link"><i class="bi bi-ticket-perforated" aria-hidden="true"></i><span class="xui-sidebar-label">Tiket</span><i class="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true"></i></summary>
                <ul class="xui-sidebar-sublist">
                  <li><a class="xui-sidebar-link" href="#adminContohKotak"><span class="xui-sidebar-label">Kotak masuk</span></a></li>
                  <li><a class="xui-sidebar-link" href="#adminContohAnalitik"><span class="xui-sidebar-label">Analitik</span></a></li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  </div>
  <div class="xui-admin-main">
    <header class="navbar xui-navbar xui-admin-topbar">
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ringkas menu" aria-expanded="true" data-xui-admin-toggle><i class="bi bi-list" aria-hidden="true"></i></button>
      <p class="xui-navbar-title">Pengguna</p>
      <div class="xui-navbar-actions">
        <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
        <span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Dewi Lestari">DL</span>
      </div>
    </header>
    <div class="xui-admin-content">
      <div class="xui-admin-crumbs">
        <nav aria-label="Lokasi halaman" class="xui-breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="#adminContohBeranda2"><i class="bi bi-house" aria-hidden="true"></i><span>Beranda</span></a></li>
            <li class="breadcrumb-divider" aria-hidden="true"></li>
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="#adminContohManajemen"><span>Manajemen</span></a></li>
            <li class="breadcrumb-divider" aria-hidden="true"></li>
            <li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-link active"><span>Pengguna</span></span></li>
          </ol>
        </nav>
      </div>
      <main class="xui-page">
        <header class="xui-page-hero">
          <div class="xui-page-hero-main">
            <p class="xui-eyebrow mb-0">Manajemen</p>
            <h1 class="xui-page-hero-title">Pengguna</h1>
            <p class="xui-page-hero-text">Isi halaman ditaruh di sini.</p>
          </div>
        </header>
      </main>
    </div>
    <footer class="xui-admin-footer">
      <div>© 2026 GlobalXtreme</div>
      <div class="xui-admin-footer-end">Versi 2026.12.12.6</div>
    </footer>
  </div>
</div>
<div class="xui-admin xui-preview-short xui-admin-collapsed">
  <div class="xui-admin-aside">
    <a class="xui-admin-brand" href="#adminRingkasBeranda" title="Project Connect"><span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span><span class="xui-admin-brand-name">Project Connect</span></a>
    <aside class="xui-sidebar xui-sidebar-rail">
      <nav aria-label="Menu utama">
        <div class="xui-sidebar-group">
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link" href="#adminRingkasDasbor" title="Dasbor"><i class="bi bi-speedometer2" aria-hidden="true"></i><span class="xui-sidebar-label">Dasbor</span></a></li>
            <li><a class="xui-sidebar-link" href="#adminRingkasNotif" title="Notifikasi"><i class="bi bi-bell" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span><span class="badge xui-badge theme-danger">3</span></a></li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Manajemen</p>
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link active" href="#adminRingkasPengguna" title="Pengguna" aria-current="page"><i class="bi bi-people" aria-hidden="true"></i><span class="xui-sidebar-label">Pengguna</span></a></li>
            <li><a class="xui-sidebar-link" href="#adminRingkasTiket" title="Tiket"><i class="bi bi-ticket-perforated" aria-hidden="true"></i><span class="xui-sidebar-label">Tiket</span></a></li>
          </ul>
        </div>
      </nav>
    </aside>
  </div>
  <div class="xui-admin-main">
    <header class="navbar xui-navbar xui-admin-topbar">
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Lebarkan menu" aria-expanded="false" data-xui-admin-toggle><i class="bi bi-list" aria-hidden="true"></i></button>
      <p class="xui-navbar-title">Pengguna</p>
      <div class="xui-navbar-actions">
        <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
        <span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Dewi Lestari">DL</span>
      </div>
    </header>
    <div class="xui-admin-content">
      <div class="xui-admin-crumbs">
        <nav aria-label="Lokasi halaman" class="xui-breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="#adminRingkasBeranda2"><i class="bi bi-house" aria-hidden="true"></i><span>Beranda</span></a></li>
            <li class="breadcrumb-divider" aria-hidden="true"></li>
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="#adminRingkasManajemen"><span>Manajemen</span></a></li>
            <li class="breadcrumb-divider" aria-hidden="true"></li>
            <li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-link active"><span>Pengguna</span></span></li>
          </ol>
        </nav>
      </div>
      <main class="xui-page">
        <header class="xui-page-hero">
          <div class="xui-page-hero-main">
            <p class="xui-eyebrow mb-0">Manajemen</p>
            <h1 class="xui-page-hero-title">Pengguna</h1>
            <p class="xui-page-hero-text">Isi halaman ditaruh di sini.</p>
          </div>
        </header>
      </main>
    </div>
    <footer class="xui-admin-footer">
      <div>© 2026 GlobalXtreme</div>
      <div class="xui-admin-footer-end">Versi 2026.12.12.6</div>
    </footer>
  </div>
</div>
</div>
```

#### Kode React

```tsx
import { useState } from 'react';
import { AdminLayout, Avatar, Badge, IconButton, Logo, PageHero } from '@globalxtreme/dot-ui';
import type { SidebarGroup } from '@globalxtreme/dot-ui';

const MENU: SidebarGroup[] = [
  {
    id: 'utama',
    items: [
      { id: 'dasbor', label: 'Dasbor', href: '#/', icon: 'speedometer2' },
      { id: 'notif', label: 'Notifikasi', href: '#/notifikasi', icon: 'bell', badge: <Badge tone="danger" appearance="solid">3</Badge> },
    ],
  },
  {
    id: 'manajemen',
    heading: 'Manajemen',
    items: [
      {
        id: 'pengguna',
        label: 'Pengguna',
        icon: 'people',
        children: [
          { id: 'pengguna-daftar', label: 'Daftar pengguna', href: '#/pengguna', active: true },
          { id: 'pengguna-baru', label: 'Tambah pengguna', href: '#/pengguna/baru' },
        ],
      },
    ],
  },
];

export function Contoh() {
  const [ringkas] = useState(() => localStorage.getItem('menu-ringkas') === '1');
  return (
    <AdminLayout
      brand="Project Connect"
      logo={<Logo variant="icon" decorative />}
      title="Pengguna"
      breadcrumb={[{ label: 'Beranda', href: '#/', icon: 'house' }, { label: 'Manajemen', href: '#/pengguna' }, { label: 'Pengguna' }]}
      menu={MENU}
      defaultCollapsed={ringkas}
      onCollapsedChange={(nilai) => localStorage.setItem('menu-ringkas', nilai ? '1' : '0')}
      actions={
        <>
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon={<i className="bi bi-bell" aria-hidden="true" />} />
          <Avatar name="Dewi Lestari" size="sm" />
        </>
      }
      footer="© 2026 GlobalXtreme"
      footerEnd="Versi 2026.12.12.6"
    >
      <main className="xui-page">
        <PageHero eyebrow="Manajemen" title="Pengguna" description="Isi halaman ditaruh di sini." />
      </main>
    </AdminLayout>
  );
}
```

#### Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | wajib | Nama aplikasi di atas menu. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama aplikasi. |
| `brandHref` | `string` | `'#/'` | Tujuan saat nama aplikasi diklik. |
| `title` | `ReactNode` | wajib | Judul halaman di bilah atas. |
| `breadcrumb` | `BreadcrumbItem[]` | tidak ada | Jejak lokasi. Kosongkan untuk menyembunyikan. |
| `menu` | `SidebarGroup[]` | wajib | Kelompok menu. Butir boleh punya `children`. |
| `menuLabel` | `string` | `'Menu utama'` | Nama menu untuk pembaca layar. |
| `actions` | `ReactNode` | tidak ada | Isi kanan bilah atas. |
| `footer` | `ReactNode` | tidak ada | Isi kiri kaki halaman. |
| `footerEnd` | `ReactNode` | tidak ada | Isi kanan kaki halaman. |
| `defaultCollapsed` | `boolean` | `false` | Menu ringkas saat pertama tampil. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | tidak ada | Dipanggil saat menu diringkas atau dilebarkan. |
| `loading` | `boolean` | `false` | Menu dan jejak lokasi menampilkan kerangka. |
| `menuError` | `ReactNode` | tidak ada | Pesan kesalahan menu. |
| `onNavigate` | `(href: string, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan menu atau jejak lokasi diklik. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | wajib | Isi halaman, biasanya `main.xui-page`. |

#### Aksesibilitas

- Keyboard: Tab berurutan dari nama aplikasi, menu, tombol menu, aksi bilah atas, jejak lokasi, lalu isi halaman. Enter atau Spasi pada tombol menu meringkas menu di layar lebar, atau membuka Drawer di layar kecil. Escape menutup Drawer dan mengembalikan fokus ke tombol menu.
- Tombol menu punya `aria-label` yang berubah ("Ringkas menu" atau "Lebarkan menu") dan `aria-expanded`.
- Menu memakai `nav` dengan `aria-label` "Menu utama". Jejak lokasi memakai `nav` dengan `aria-label` "Lokasi halaman".
- Saat menu ringkas, nama aplikasi dan teks menu tetap terbaca pembaca layar.
- Isi halaman tetap di dalam satu `main`.

#### Contoh benar dan salah

Benar: memakai AdminLayout dan mengirim menu sebagai data.

```tsx
<AdminLayout brand="Project Connect" title="Tiket" menu={MENU}>
  <main className="xui-page">Isi</main>
</AdminLayout>
```

Salah: menyusun kerangka sendiri dengan ukuran dan warna hardcode.

<!-- salah:mulai -->
```tsx
<div style={{ display: 'flex' }}>
  <aside style={{ width: 250, background: '#343a40' }}>Menu</aside>
  <main>Isi</main>
</div>
```
<!-- salah:selesai -->

## 6. Pola Layout dan Contoh Halaman

### Kerangka aplikasi

Semua halaman setelah login memakai kerangka yang sama. Kerangka ini disusun dari class tata letak di `src/base.css` dan komponen DoT UI.

| Bagian | Class atau komponen | Ukuran |
| --- | --- | --- |
| Pembungkus | `div.xui-shell` | Setinggi layar. |
| Bilah atas | Navbar | Tinggi `--xui-size-topbar` (56px). |
| Baris isi | `div.xui-shell-body` | Sisa tinggi layar. |
| Menu samping | Sidebar | Lebar `--xui-size-sidebar` (320px). Tersembunyi di bawah 1024px. |
| Isi halaman | `main.xui-page` | Jarak tepi `--xui-grid-page-padding` (24px), jarak antar bagian `--xui-space-7` (24px). |

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <a class="navbar-brand" href="#kerangkaBeranda"><span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span><span>Project Connect</span></a>
  </header>
  <div class="xui-shell-body">
    <aside class="xui-sidebar">
      <nav aria-label="Menu contoh kerangka">
        <ul class="xui-sidebar-list">
          <li><a class="xui-sidebar-link active" href="#kerangkaKerja" aria-current="page"><i class="bi bi-house" aria-hidden="true"></i><span class="xui-sidebar-label">My Work</span></a></li>
          <li><a class="xui-sidebar-link" href="#kerangkaSpaces"><i class="bi bi-kanban" aria-hidden="true"></i><span class="xui-sidebar-label">Spaces</span></a></li>
        </ul>
      </nav>
    </aside>
    <main class="xui-page">
      <header class="xui-page-hero">
        <div class="xui-page-hero-main">
          <h1 class="xui-page-hero-title">Judul halaman</h1>
          <p class="xui-page-hero-text">Isi halaman ditaruh di sini.</p>
        </div>
      </header>
    </main>
  </div>
</div>
```
PREVIEW

Class `xui-preview-short` hanya dipakai di dokumen ini supaya contoh tidak setinggi layar. Jangan dipakai di aplikasi.

### Kerangka setiap halaman

Screenshot "header setiap page" menunjukkan bilah atas yang sama di semua halaman. Bilah ini adalah Navbar bentuk judul: tombol menu, judul halaman, lalu di kanan kotak cari, tombol muat ulang, pilihan bahasa, tombol mode gelap, notifikasi, dan tombol profil. Susunan lengkapnya ada di spec Navbar.

Aturan:

1. Pasang Navbar satu kali di kerangka aplikasi, bukan di setiap halaman. Halaman cukup mengirim judulnya ke Navbar.
2. Judul di Navbar sama dengan nama menu yang sedang dibuka, misalnya "Kotak masuk" atau "Log aktivitas".
3. Contoh halaman di bagian ini menampilkan Navbar di kode HTML supaya terlihat utuh. Kode React-nya hanya berisi `main`, karena Navbar sudah dipasang di kerangka.

### Aplikasi admin siap pakai

Untuk memulai aplikasi admin baru, pakai Template Admin. Penjelasan lengkap, pratinjau hidup, dan langkah pemasangannya ada di bagian "Template Admin".

### Class tata letak tambahan

Class berikut ada di `src/base.css`. Semuanya dipakai di contoh halaman.

| Class | Kegunaan | Dipakai di |
| --- | --- | --- |
| `xui-toolbar` | Bilah alat di atas tabel. Anak dengan `xui-toolbar-grow` melebar. Anak dengan `xui-toolbar-search` selebar 416px. Anak dengan `xui-toolbar-end` menempel di kanan. | Daftar pengguna, tiket, log aktivitas, board. |
| `xui-split` | Judul dan keterangan di kiri, isi di kanan. Menumpuk di bawah 1024px. | Profil (bagian "Sesi browser"). |
| `xui-definition` | Daftar pasangan nama dan nilai memakai `dl`, `dt`, `dd`. | Profil (rincian akun). |
| `xui-doc` | Daftar isi di kiri, isi dokumen di kanan. Pakai bersama `xui-doc-nav`, `xui-doc-nav-label`, `xui-doc-link`, dan `xui-doc-content`. | Panduan pengguna. |
| `xui-release-head`, `xui-release-meta`, `xui-release-label`, `xui-release-list` | Susunan kartu catatan rilis. | Yang baru. |
| `xui-auth`, `xui-auth-main`, `xui-auth-form`, `xui-auth-top`, `xui-auth-title`, `xui-auth-foot`, `xui-auth-panel`, `xui-auth-art`, `xui-auth-tagline` | Susunan halaman login. | Login. |

### Daftar contoh halaman

Setiap contoh di bawah bagian ini punya kode HTML, pratinjau, dan kode React. Susunannya mengikuti screenshot referensi.

| Halaman | Screenshot acuan | Komponen utama |
| --- | --- | --- |
| Login | login page | Input, Password Input, Button, Segmented Control, Logo |
| Daftar pengguna | user page | Page Hero, Card, Search Input, Select, Table, Pagination |
| Kotak masuk tiket | table page filter date advan | Page Hero, AlertPanel, Chip Filter, Select, Date Range, Table, Pagination |
| Analitik | analytics page | Page Hero, Tabs, Chip Filter, Card, Stat Card, Table |
| Board | dragable item | Page Hero, Tabs, Search Input, Board Table |
| Pengaturan | setting page | Page Hero, Chip Filter, Accordion, Badge, Table |
| Profil | my profile page | Page Hero, Card, Input, Avatar, Activity Feed |
| Notifikasi | notif page | Page Hero, Segmented Control, Activity Feed |
| Log aktivitas | log activity | Page Hero, Chip Filter, Search Input, Activity Feed, Pagination |
| Yang baru | whats new page | Page Hero, Card |
| Panduan pengguna | user guideline page | Page Hero, Search Input, Alert, Table |
| Dashboard | tidak ada, disusun dari komponen yang sama | Navbar, Sidebar, Page Hero, Stat Card, Table, Activity Feed |
| Form | tidak ada, disusun dari komponen yang sama | Card, Input, Select, Radio, Switch, Choice Card, Modal |

### Grid dan breakpoint

Grid adalah sistem kolom untuk membagi lebar halaman. DoT UI memakai grid 12 kolom milik Bootstrap 6.

| Breakpoint | Lebar minimal | Awalan class | Perilaku umum |
| --- | --- | --- | --- |
| dasar | 0 | tanpa awalan | Satu kolom. Sidebar tersembunyi. |
| `sm` | 576px | `sm:` | Choice Card menjadi dua atau tiga kolom. |
| `md` | 768px | `md:` | Stat Card dua per baris. Form dua kolom. |
| `lg` | 1024px | `lg:` | Sidebar dan tautan Navbar tampil. |
| `xl` | 1280px | `xl:` | Stat Card empat per baris. |
| `2xl` | 1536px | `2xl:` | Isi tidak melebar lagi jika memakai `xui-page-narrow`. |

Contoh empat kartu yang menyesuaikan lebar layar:

```html
<div class="row g-4">
  <div class="col-12 md:col-6 xl:col-3"><section class="card xui-card xui-card-sm"><div class="card-body">Kolom 1</div></section></div>
  <div class="col-12 md:col-6 xl:col-3"><section class="card xui-card xui-card-sm"><div class="card-body">Kolom 2</div></section></div>
  <div class="col-12 md:col-6 xl:col-3"><section class="card xui-card xui-card-sm"><div class="card-body">Kolom 3</div></section></div>
  <div class="col-12 md:col-6 xl:col-3"><section class="card xui-card xui-card-sm"><div class="card-body">Kolom 4</div></section></div>
</div>
```
PREVIEW

### Aturan jarak

| Antara | Token | Class utilitas |
| --- | --- | --- |
| Bagian besar halaman | `--xui-space-7` (24px) | sudah diatur `xui-page` |
| Card yang berdampingan | `--xui-grid-gutter` (24px) | `g-4` pada `row` |
| Field di dalam form | `--xui-space-5` (16px) | `vstack gap-4` |
| Tombol yang bersebelahan | `--xui-space-3` (8px) | `hstack gap-2` |
| Ikon dan teksnya | `--xui-space-3` (8px) | sudah diatur komponen |

Pakai `vstack` untuk menumpuk ke bawah dan `hstack` untuk menjajarkan ke samping. Jangan memberi `margin` satu per satu pada setiap elemen.

### Pola form

1. Satu kolom untuk form pendek. Dua kolom (`row g-4` dengan `md:col-6`) hanya untuk field yang berpasangan, misalnya nama depan dan nama belakang.
2. Field dikelompokkan dalam Card. Setiap Card punya judul.
3. Label di atas kontrol. Field wajib diberi bintang merah.
4. Tombol berada di `div.xui-form-actions`, rata kanan. Urutannya: tombol sekunder, lalu tombol utama.
5. Kesalahan satu field tampil di bawah field itu. Kesalahan seluruh form tampil sebagai Alert di atas form.
6. Aksi berbahaya, misalnya menghapus akun, ditaruh paling bawah di dalam `DangerZone` (lihat komponen Alert), dan meminta konfirmasi lewat Modal.

### Pola keadaan halaman

Setiap halaman yang memuat data harus menangani empat keadaan:

| Keadaan | Yang ditampilkan |
| --- | --- |
| Memuat pertama kali | Skeleton atau prop `loading` pada komponen. |
| Ada data | Isi sebenarnya. |
| Kosong | Empty State dengan tombol aksi. |
| Gagal | Empty State varian error atau Alert dengan tombol "Coba lagi". |


### Halaman login

Halaman login punya dua bagian. Di kiri ada form di atas latar halaman yang terang. Di kanan ada panel gelap bersudut bulat berisi hiasan dan kalimat ajakan. Di layar di bawah 1024px, panel disembunyikan dan form tampil sendiri.

Ukuran yang diukur dari screenshot: lebar form 410px (dibulatkan menjadi `--xui-size-form`, 416px), tinggi input dan tombol 44px (ukuran `lg`), sudut input 8px (`--xui-radius-md`).

Susunan:

1. `div.xui-auth` sebagai pembungkus.
2. `main.xui-auth-main` berisi `form.xui-auth-form`.
3. Di dalam form, dari atas: baris `div.xui-auth-top` (pilihan bahasa dan tombol mode gelap), logo, judul `h1.xui-auth-title`, Input email dengan latar biru muda, Password Input dengan tautan "Lupa password?" di kanan label, tombol utama selebar form, tombol masuk lewat GX Heart, tautan ke aplikasi lain, dan kaki `p.xui-auth-foot`.
4. `aside.xui-auth-panel` dengan `data-bs-theme="dark"`. Atribut ini membuat token di dalamnya memakai nilai mode gelap.

Kode HTML:

```html
<div class="xui-auth xui-preview-short">
  <main class="xui-auth-main">
    <form class="xui-auth-form" novalidate>
      <div class="xui-auth-top">
        <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
          <label class="xui-segmented-option"><input type="radio" name="loginBahasa" value="en"><span>EN</span></label>
          <label class="xui-segmented-option"><input type="radio" name="loginBahasa" value="id" checked><span>ID</span></label>
        </div>
        <button type="button" class="xui-icon-button" aria-label="Ganti ke mode gelap"><i class="bi bi-moon" aria-hidden="true"></i></button>
      </div>
      <a class="xui-logo xui-logo-wordmark" href="#loginBeranda" aria-label="GlobalXtreme, ke halaman utama"></a>
      <div class="vstack gap-1">
        <h1 class="xui-auth-title">Selamat datang di GlobalXtreme</h1>
        <p class="xui-text-muted mb-0">Masuk untuk mengelola tiket dan pekerjaan tim.</p>
      </div>
      <div class="form-field xui-field">
        <label for="loginEmail" class="form-label">Email atau username</label>
        <div class="xui-input-group">
          <span class="xui-input-icon xui-input-icon-start" aria-hidden="true"><i class="bi bi-person"></i></span>
          <input type="text" class="form-control xui-input form-control-lg xui-input-tinted" id="loginEmail" autocomplete="username" value="dewi.lestari" required>
          <span class="xui-input-icon xui-input-icon-end xui-input-icon-success" aria-hidden="true"><i class="bi bi-check-circle-fill"></i></span>
        </div>
      </div>
      <div class="form-field xui-field">
        <div class="xui-field-label-row">
          <label for="loginPassword" class="form-label">Password</label>
          <a href="#loginLupa">Lupa password?</a>
        </div>
        <div class="xui-password">
          <span class="xui-input-icon xui-input-icon-start" aria-hidden="true"><i class="bi bi-lock"></i></span>
          <input type="password" class="form-control xui-input xui-password-input form-control-lg xui-input-tinted" id="loginPassword" autocomplete="current-password" required>
          <button type="button" class="xui-password-toggle" aria-label="Tampilkan password" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button>
        </div>
      </div>
      <button type="submit" class="xui-button btn-solid theme-primary btn-lg w-100"><span>Masuk</span><i class="bi bi-arrow-right" aria-hidden="true"></i></button>
      <button type="button" class="xui-button btn-outline theme-secondary btn-lg w-100"><i class="bi bi-heart" aria-hidden="true"></i><span>Masuk dengan GX Heart</span></button>
      <p class="text-center mb-0">Bukan ruang kerja Anda? <a href="#loginLain">Masuk ke Project Connect</a></p>
      <p class="xui-auth-foot">© 2026 GlobalXtreme · Versi 2026.12.12.6</p>
    </form>
  </main>
  <aside class="xui-auth-panel" data-bs-theme="dark">
    <p class="xui-eyebrow mb-0">CS Connect</p>
    <div class="xui-auth-art" aria-hidden="true">
      <span class="xui-auth-art-card"><i class="bi bi-calendar-week"></i>Minggu ini</span>
      <span class="xui-auth-art-card"><i class="bi bi-megaphone"></i>Kabar terbaru</span>
      <span class="xui-auth-art-card"><i class="bi bi-kanban"></i>Board</span>
      <span class="xui-auth-art-card"><i class="bi bi-person-check"></i>Tugas saya</span>
    </div>
    <div class="vstack gap-3">
      <p class="xui-auth-tagline">Rencanakan pekerjaan. Pantau setiap tugas. <span class="xui-auth-accent">Selesaikan bersama.</span></p>
      <p class="xui-text-secondary mb-0">Satu tempat untuk tiket, board, dan laporan tim.</p>
    </div>
  </aside>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, IconButton, Input, Logo, PasswordInput, SegmentedControl } from '@globalxtreme/dot-ui';

export function HalamanLogin({ onMasuk }: { onMasuk: (username: string, password: string) => Promise<boolean> }) {
  const [bahasa, setBahasa] = useState('id');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProses(true);
    setGagal(false);
    const berhasil = await onMasuk(username, password);
    setProses(false);
    if (!berhasil) setGagal(true);
  };

  return (
    <div className="xui-auth">
      <main className="xui-auth-main">
        <form className="xui-auth-form" noValidate onSubmit={kirim}>
          <div className="xui-auth-top">
            <SegmentedControl label="Bahasa" size="sm" value={bahasa} onChange={setBahasa} options={[{ value: 'en', label: 'EN' }, { value: 'id', label: 'ID' }]} />
            <IconButton label="Ganti ke mode gelap" icon="moon" />
          </div>
          <Logo href="/" label="GlobalXtreme, ke halaman utama" />
          <div className="vstack gap-1">
            <h1 className="xui-auth-title">Selamat datang di GlobalXtreme</h1>
            <p className="xui-text-muted mb-0">Masuk untuk mengelola tiket dan pekerjaan tim.</p>
          </div>
          {gagal ? <Alert tone="danger">Email, username, atau password salah.</Alert> : null}
          <Input
            label="Email atau username"
            size="lg"
            tinted
            required
            autoComplete="username"
            iconStart={<i className="bi bi-person" />}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <PasswordInput
            label="Password"
            size="lg"
            tinted
            required
            iconStart={<i className="bi bi-lock" />}
            labelAction={<a href="/lupa-password">Lupa password?</a>}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" size="lg" block loading={proses} iconEnd={<i className="bi bi-arrow-right" aria-hidden="true" />}>Masuk</Button>
          <Button type="button" variant="secondary" size="lg" block iconStart={<i className="bi bi-heart" aria-hidden="true" />}>Masuk dengan GX Heart</Button>
          <p className="text-center mb-0">Bukan ruang kerja Anda? <a href="/project-connect">Masuk ke Project Connect</a></p>
          <p className="xui-auth-foot">© 2026 GlobalXtreme · Versi 2026.12.12.6</p>
        </form>
      </main>
      <aside className="xui-auth-panel" data-bs-theme="dark">
        <p className="xui-eyebrow mb-0">CS Connect</p>
        <div className="xui-auth-art" aria-hidden="true">
          <span className="xui-auth-art-card"><i className="bi bi-calendar-week" />Minggu ini</span>
          <span className="xui-auth-art-card"><i className="bi bi-megaphone" />Kabar terbaru</span>
          <span className="xui-auth-art-card"><i className="bi bi-kanban" />Board</span>
          <span className="xui-auth-art-card"><i className="bi bi-person-check" />Tugas saya</span>
        </div>
        <div className="vstack gap-3">
          <p className="xui-auth-tagline">Rencanakan pekerjaan. Pantau setiap tugas. <span className="xui-auth-accent">Selesaikan bersama.</span></p>
          <p className="xui-text-secondary mb-0">Satu tempat untuk tiket, board, dan laporan tim.</p>
        </div>
      </aside>
    </div>
  );
}
```


### Halaman daftar pengguna

Halaman daftar menampilkan banyak data dalam tabel, dengan pencarian, filter, dan pagination (pembagian data menjadi beberapa halaman). Contoh ini mengikuti screenshot halaman "Users".

Susunan dari atas ke bawah:

1. Page Hero berisi label kecil, judul, keterangan, dan tombol pil. Tombol utama hanya satu, yaitu "Pengguna baru".
2. Card dengan judul "Anggota tim" dan jumlah data.
3. Bilah alat `div.xui-toolbar`: kotak cari di kiri selebar 416px (`xui-toolbar-search`), Select di kanan (`xui-toolbar-end`).
4. Table. Kolom pertama memakai `div.xui-table-user` (Avatar, nama, email). Kolom terakhir memakai `div.xui-table-actions` berisi IconButton.
5. Pagination.

Aturan:

- Filter berada tepat di atas tabel dan berlaku langsung.
- Saat hasil kosong, isi tabel diganti teks atau Empty State.
- Saat memuat, pakai prop `loading` pada Table. Jangan mengosongkan halaman.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Manajemen</p>
      <h1 class="xui-page-hero-title">Pengguna</h1>
      <p class="xui-page-hero-text">Tentukan siapa yang boleh masuk dan apa yang boleh mereka ubah.</p>
      <div class="xui-page-hero-actions">
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
        <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Pengguna baru</span></button>
      </div>
    </div>
    <i class="bi bi-people xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <section class="card xui-card">
    <header class="card-header">
      <div class="min-w-0">
        <h2 class="xui-card-title">Anggota tim</h2>
        <p class="xui-card-subtitle">19 pengguna · Semua role</p>
      </div>
    </header>
    <div class="card-body vstack gap-4">
      <div class="xui-toolbar">
        <div class="form-field xui-field xui-toolbar-search">
          <label for="penggunaCari" class="form-label visually-hidden">Cari pengguna</label>
          <div class="xui-search">
            <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
            <input type="search" class="form-control xui-input xui-search-input" id="penggunaCari" placeholder="Cari nama, email, atau username">
            <span class="xui-search-end"></span>
          </div>
        </div>
        <div class="xui-toolbar-end">
          <span class="xui-menu-wrap">
            <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Role: Semua role">
              <span class="xui-select-value">Semua role</span>
              <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
            </button>
            <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Role">
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Semua role</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Super Admin</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Editor</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            </div>
          </span>
          <span class="xui-menu-wrap">
            <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Baris per halaman: 25 baris">
              <span class="xui-select-value">25 baris</span>
              <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
            </button>
            <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Baris per halaman">
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>25 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>100 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            </div>
          </span>
        </div>
      </div>
      <div class="xui-table-wrap">
        <table class="table table-hover xui-table">
          <caption class="visually-hidden">Daftar pengguna</caption>
          <thead>
            <tr><th scope="col">Pengguna</th><th scope="col">Username</th><th scope="col">Role</th><th scope="col">Login</th><th scope="col">Status</th><th scope="col">Terakhir masuk</th><th scope="col"><span class="visually-hidden">Aksi</span></th></tr>
          </thead>
          <tbody>
            <tr>
              <td><div class="xui-table-user"><span class="avatar xui-avatar" aria-hidden="true">AA</span><span><span class="xui-table-user-name">Abdillah Azmi</span><span class="xui-table-user-text">abdillah.azmi@contoh.co.id</span></span></div></td>
              <td class="xui-table-code">12410891</td>
              <td><span class="badge xui-badge xui-badge-pill badge-lg badge-outline theme-secondary">Editor</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Aktif</span></td>
              <td class="xui-text-muted">20 Nov 2026, 15.45</td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Ubah Abdillah Azmi"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Abdillah Azmi"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
            <tr>
              <td><div class="xui-table-user"><span class="avatar xui-avatar" aria-hidden="true">HR</span><span><span class="xui-table-user-name">Hisyam Rahmawan</span><span class="xui-table-user-text">hisyam@contoh.co.id</span></span></div></td>
              <td class="xui-table-code">17001285</td>
              <td><span class="badge xui-badge xui-badge-pill badge-lg theme-primary">Super Admin</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Aktif</span></td>
              <td class="xui-text-muted">26 Nov 2026, 12.44</td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Ubah Hisyam Rahmawan"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Hisyam Rahmawan"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
            <tr>
              <td><div class="xui-table-user"><span class="avatar xui-avatar" aria-hidden="true">DL</span><span><span class="xui-table-user-name">Dewi Lestari</span><span class="xui-table-user-text">dewi.lestari@contoh.co.id</span></span></div></td>
              <td class="xui-table-code">18002211</td>
              <td><span class="badge xui-badge xui-badge-pill badge-lg badge-outline theme-secondary">Editor</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-info">OIDC</span></td>
              <td><span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Aktif</span></td>
              <td class="xui-text-muted">12 Des 2026, 09.10</td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Ubah Dewi Lestari"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-danger" aria-label="Hapus Dewi Lestari"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="xui-pagination-bar">
        <p class="xui-pagination-summary" role="status"><span>Menampilkan 1–3 dari 19</span><strong class="xui-pagination-page">Halaman 1 / 2</strong></p>
        <nav aria-label="Halaman daftar pengguna">
          <ul class="pagination xui-pagination">
            <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
            <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 1" aria-current="page">1</button></li>
            <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 2">2</button></li>
            <li class="page-item"><button type="button" class="page-link xui-pagination-step"><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
          </ul>
        </nav>
      </div>
    </div>
  </section>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { Avatar, Badge, Button, Card, IconButton, PageHero, Pagination, SearchInput, Select, Table } from '@globalxtreme/dot-ui';
import type { TableColumn } from '@globalxtreme/dot-ui';

type Pengguna = { id: string; nama: string; email: string; username: string; role: 'Super Admin' | 'Editor'; login: string; aktif: boolean; terakhirMasuk: string };

const DATA: Pengguna[] = [
  { id: 'u1', nama: 'Abdillah Azmi', email: 'abdillah.azmi@contoh.co.id', username: '12410891', role: 'Editor', login: 'OIDC', aktif: true, terakhirMasuk: '20 Nov 2026, 15.45' },
  { id: 'u2', nama: 'Hisyam Rahmawan', email: 'hisyam@contoh.co.id', username: '17001285', role: 'Super Admin', login: 'OIDC', aktif: true, terakhirMasuk: '26 Nov 2026, 12.44' },
  { id: 'u3', nama: 'Dewi Lestari', email: 'dewi.lestari@contoh.co.id', username: '18002211', role: 'Editor', login: 'OIDC', aktif: true, terakhirMasuk: '12 Des 2026, 09.10' },
];

const PILIHAN_ROLE = [
  { value: 'semua', label: 'Semua role' },
  { value: 'Super Admin', label: 'Super Admin' },
  { value: 'Editor', label: 'Editor' },
];

const PILIHAN_BARIS = [
  { value: '25', label: '25 baris' },
  { value: '50', label: '50 baris' },
  { value: '100', label: '100 baris' },
];

export function HalamanPengguna({ onUbah, onHapus, onBaru }: { onUbah: (id: string) => void; onHapus: (id: string) => void; onBaru: () => void }) {
  const [cari, setCari] = useState('');
  const [role, setRole] = useState('semua');
  const [baris, setBaris] = useState('25');
  const [halaman, setHalaman] = useState(1);

  const kata = cari.trim().toLowerCase();
  const hasil = DATA.filter((item) => (role === 'semua' || item.role === role) && (kata === '' || `${item.nama} ${item.email} ${item.username}`.toLowerCase().includes(kata)));
  const perHalaman = Number(baris);
  const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / perHalaman));
  const awal = (halaman - 1) * perHalaman;
  const tampil = hasil.slice(awal, awal + perHalaman);

  const kolom: TableColumn<Pengguna>[] = [
    {
      key: 'nama',
      header: 'Pengguna',
      render: (item) => (
        <div className="xui-table-user">
          <Avatar name={item.nama} />
          <span>
            <span className="xui-table-user-name">{item.nama}</span>
            <span className="xui-table-user-text">{item.email}</span>
          </span>
        </div>
      ),
    },
    { key: 'username', header: 'Username', render: (item) => <span className="xui-table-code">{item.username}</span> },
    { key: 'role', header: 'Role', render: (item) => <Badge pill size="lg" tone={item.role === 'Super Admin' ? 'primary' : 'neutral'} appearance={item.role === 'Super Admin' ? 'solid' : 'outline'}>{item.role}</Badge> },
    { key: 'login', header: 'Login', render: (item) => <Badge pill tone="info">{item.login}</Badge> },
    { key: 'aktif', header: 'Status', render: (item) => <Badge pill tone={item.aktif ? 'success' : 'neutral'}>{item.aktif ? 'Aktif' : 'Nonaktif'}</Badge> },
    { key: 'terakhirMasuk', header: 'Terakhir masuk', render: (item) => <span className="xui-text-muted">{item.terakhirMasuk}</span> },
    {
      key: 'aksi',
      header: <span className="visually-hidden">Aksi</span>,
      render: (item) => (
        <div className="xui-table-actions">
          <IconButton label={`Ubah ${item.nama}`} icon="pencil" onClick={() => onUbah(item.id)} />
          <IconButton label={`Hapus ${item.nama}`} icon="trash3" tone="danger" onClick={() => onHapus(item.id)} />
        </div>
      ),
    },
  ];

  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Manajemen"
        title="Pengguna"
        description="Tentukan siapa yang boleh masuk dan apa yang boleh mereka ubah."
        icon="people"
        actions={
          <>
            <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-trash3" aria-hidden="true" />}>Sampah</Button>
            <Button size="sm" pill iconStart={<i className="bi bi-plus-circle" aria-hidden="true" />} onClick={onBaru}>Pengguna baru</Button>
          </>
        }
      />
      <Card title="Anggota tim" subtitle={`${hasil.length} pengguna · ${role === 'semua' ? 'Semua role' : role}`}>
        <div className="vstack gap-4">
          <div className="xui-toolbar">
            <SearchInput className="xui-toolbar-search" label="Cari pengguna" placeholder="Cari nama, email, atau username" value={cari} onChange={(nilai) => { setCari(nilai); setHalaman(1); }} />
            <div className="xui-toolbar-end">
              <Select label="Role" hideLabel options={PILIHAN_ROLE} value={role} onChange={(nilai) => { setRole(nilai); setHalaman(1); }} />
              <Select label="Baris per halaman" hideLabel options={PILIHAN_BARIS} value={baris} onChange={(nilai) => { setBaris(nilai); setHalaman(1); }} />
            </div>
          </div>
          <Table caption="Daftar pengguna" columns={kolom} rows={tampil} rowKey={(item) => item.id} empty="Tidak ada pengguna yang cocok." />
          <Pagination
            label="Halaman daftar pengguna"
            page={halaman}
            pageCount={jumlahHalaman}
            onChange={setHalaman}
            summary={hasil.length === 0 ? 'Tidak ada data' : `Menampilkan ${awal + 1}–${Math.min(awal + perHalaman, hasil.length)} dari ${hasil.length}`}
          />
        </div>
      </Card>
    </main>
  );
}
```


### Halaman kotak masuk tiket

Halaman ini adalah daftar dengan filter paling lengkap: filter tanggal, pencarian, kelompok, filter pil, dan filter lanjutan. Contoh ini mengikuti screenshot "Ticket Inbox".

Susunan dari atas ke bawah:

1. Page Hero dengan tombol pil dan kotak "Muat ulang otomatis" di kanan (`div.xui-page-hero-aside`).
2. Panel tindak lanjut (`AlertPanel`) berisi tabel berkepala merah muda (`xui-table-caution`).
3. Card berisi semua filter dan tabel:
   - Bilah tanggal `div.xui-chip-bar`: Chip Filter rentang tanggal di kiri, teks rentang di kanan.
   - Form cari dengan tombol "Cari". Pencarian baru berjalan saat tombol ditekan.
   - Chip Filter kelompok dengan angka jumlah.
   - Select bentuk pil dengan ikon, tombol "Filter lanjutan", dan Select jumlah baris.
   - Isi filter lanjutan: Date Range dan Input. Tampil hanya saat tombolnya ditekan.
   - Table dengan kotak centang, nomor tiket biru (`xui-table-code-accent`), Badge huruf besar (`xui-badge-caps`), dan tombol "Ambil".
   - Pagination.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Tiket</p>
      <h1 class="xui-page-hero-title">Kotak Masuk Tiket</h1>
      <p class="xui-page-hero-text">Cari, saring, tugaskan, dan tangani tiket.</p>
      <div class="xui-page-hero-actions">
        <span class="xui-page-hero-pill">1 tiket</span>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-archive" aria-hidden="true"></i><span>Arsip</span></button>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-file-earmark-spreadsheet" aria-hidden="true"></i><span>Ekspor Excel</span></button>
        <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tiket baru</span></button>
      </div>
    </div>
    <div class="xui-page-hero-aside">
      <span class="xui-icon-button xui-icon-button-primary" aria-hidden="true"><i class="bi bi-broadcast"></i></span>
      <div>
        <p class="xui-eyebrow mb-0">Muat ulang otomatis</p>
        <p class="fw-bold mb-0">Tiap 2 menit · 20.42</p>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Muat ulang sekarang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
    </div>
    <i class="bi bi-inbox xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <section class="xui-alert-panel" aria-labelledby="tiketTindakJudul">
    <div class="xui-alert-panel-head">
      <h2 class="xui-alert-panel-title" id="tiketTindakJudul"><i class="bi bi-bell" aria-hidden="true"></i><span>1 Perlu tindak lanjut</span></h2>
      <div class="xui-alert-panel-actions">
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-volume-up" aria-hidden="true"></i><span>Suara aktif</span></button>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><span>Semua tindak lanjut</span></button>
      </div>
    </div>
    <div class="xui-alert-panel-body">
      <table class="table xui-table xui-table-caution mb-0">
        <caption class="visually-hidden">Tiket yang perlu tindak lanjut</caption>
        <thead>
          <tr><th scope="col">Tiket</th><th scope="col">Pelanggan</th><th scope="col">Status</th><th scope="col">Terakhir diubah</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="xui-table-code">CS-20261212-0007</code></td>
            <td>Putu Ayu</td>
            <td><span class="badge xui-badge xui-badge-caps badge-subtle theme-danger">Tindak lanjut segera</span></td>
            <td>2 jam lalu</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  <section class="card xui-card">
    <div class="card-body vstack gap-4">
      <div class="xui-chip-bar">
        <div class="xui-chip-group" role="group" aria-label="Rentang tanggal">
          <button type="button" class="chip xui-chip active" aria-pressed="true">Hari ini</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Kemarin</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">7 hari</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Bulan ini</button>
          <button type="button" class="chip xui-chip" aria-pressed="false"><i class="bi bi-calendar3" aria-hidden="true"></i>Atur sendiri</button>
        </div>
        <p class="xui-chip-bar-meta mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i><span>12 Des 2026 – 12 Des 2026</span></p>
      </div>
      <form class="xui-toolbar" role="search">
        <div class="form-field xui-field xui-toolbar-grow">
          <label for="tiketCari" class="form-label visually-hidden">Cari tiket</label>
          <div class="xui-search">
            <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
            <input type="search" class="form-control xui-input xui-search-input" id="tiketCari" placeholder="Cari nomor tiket, pelanggan, atau judul">
            <span class="xui-search-end"></span>
          </div>
        </div>
        <button type="submit" class="xui-button btn-solid theme-primary"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span></button>
      </form>
      <div class="xui-chip-group" role="group" aria-label="Kelompok tiket">
        <button type="button" class="chip xui-chip active" aria-pressed="true">Semua</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Baru<span class="xui-chip-count">0</span></button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Saya tangani<span class="xui-chip-count">1</span></button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Saya pantau<span class="xui-chip-count">0</span></button>
      </div>
      <div class="xui-toolbar">
        <span class="xui-menu-wrap">
          <button type="button" class="xui-select-trigger xui-select-trigger-pill" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Status: Semua status">
            <i class="bi bi-circle-half" aria-hidden="true"></i>
            <span class="xui-select-value">Semua status</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Status">
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Semua status</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Baru</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Sedang dikerjakan</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Selesai</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
          </div>
        </span>
        <span class="xui-menu-wrap">
          <button type="button" class="xui-select-trigger xui-select-trigger-pill" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Prioritas: Semua prioritas">
            <i class="bi bi-flag" aria-hidden="true"></i>
            <span class="xui-select-value">Semua prioritas</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Prioritas">
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Semua prioritas</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Tinggi</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Sedang</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Rendah</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
          </div>
        </span>
        <span class="xui-menu-wrap">
          <button type="button" class="xui-select-trigger xui-select-trigger-pill" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Kategori: Semua kategori">
            <i class="bi bi-tag" aria-hidden="true"></i>
            <span class="xui-select-value">Semua kategori</span>
            <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
          </button>
          <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Kategori">
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Semua kategori</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Keluhan</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Informasi</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
          </div>
        </span>
        <div class="xui-toolbar-end">
          <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary" aria-expanded="true" aria-controls="tiketFilterLanjutan"><i class="bi bi-sliders" aria-hidden="true"></i><span>Filter lanjutan</span></button>
          <span class="xui-menu-wrap">
            <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Baris per halaman: 50 baris">
              <span class="xui-select-value">50 baris</span>
              <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
            </button>
            <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Baris per halaman">
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>25 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>100 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
            </div>
          </span>
        </div>
      </div>
      <div class="row g-4" id="tiketFilterLanjutan">
        <div class="col-12 md:col-6">
          <fieldset class="xui-field xui-date-range">
            <legend class="form-label">Tanggal dibuat</legend>
            <div class="xui-date-range-controls">
              <div class="xui-date-range-part">
                <span id="tiketTanggalAwalLabel" class="visually-hidden">Tanggal awal</span>
                <button type="button" id="tiketTanggalAwal" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="tiketTanggalAwalLabel tiketTanggalAwalNilai">
                  <span id="tiketTanggalAwalNilai" class="xui-date-value">1 Des 2026</span>
                  <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
                </button>
              </div>
              <span class="xui-date-range-separator" aria-hidden="true">-</span>
              <div class="xui-date-range-part">
                <span id="tiketTanggalAkhirLabel" class="visually-hidden">Tanggal akhir</span>
                <button type="button" id="tiketTanggalAkhir" class="form-control xui-input xui-date-trigger" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="tiketTanggalAkhirLabel tiketTanggalAkhirNilai">
                  <span id="tiketTanggalAkhirNilai" class="xui-date-value">12 Des 2026</span>
                  <i class="bi bi-calendar3 xui-date-icon" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </fieldset>
        </div>
        <div class="col-12 md:col-6">
          <div class="form-field xui-field">
            <label for="tiketPetugas" class="form-label">Nama petugas</label>
            <input type="text" class="form-control xui-input" id="tiketPetugas" placeholder="Misalnya Dewi">
          </div>
        </div>
      </div>
      <div class="xui-table-wrap">
        <table class="table table-hover xui-table">
          <caption class="visually-hidden">Daftar tiket</caption>
          <thead>
            <tr><th scope="col" class="xui-table-check"><input type="checkbox" class="check" aria-label="Pilih semua tiket"></th><th scope="col">Tiket</th><th scope="col">Pelanggan</th><th scope="col">Kategori</th><th scope="col">Status</th><th scope="col">Petugas</th><th scope="col"><span class="visually-hidden">Aksi</span></th></tr>
          </thead>
          <tbody>
            <tr>
              <td class="xui-table-check"><input type="checkbox" class="check" aria-label="Pilih tiket CS-20261212-0007"></td>
              <td><code class="xui-table-code xui-table-code-info">CS-20261212-0007</code></td>
              <td><div class="xui-table-user"><span><span class="xui-table-user-name">Putu Ayu</span><span class="xui-table-user-text">Internet mati sejak pagi</span></span></div></td>
              <td><span class="xui-eyebrow">Keluhan</span></td>
              <td><span class="badge xui-badge xui-badge-caps badge-subtle theme-warning">Sedang dikerjakan</span></td>
              <td><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Dewi Lestari">DL</span></td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button" aria-label="Lihat tiket CS-20261212-0007"><i class="bi bi-eye" aria-hidden="true"></i></button><button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><span>Ambil</span></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="xui-pagination-bar">
        <p class="xui-pagination-summary" role="status"><span>Menampilkan 1–1 dari 1 tiket</span><strong class="xui-pagination-page">Halaman 1 / 1</strong></p>
        <nav aria-label="Halaman daftar tiket">
          <ul class="pagination xui-pagination">
            <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
            <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 1" aria-current="page">1</button></li>
            <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
          </ul>
        </nav>
      </div>
    </div>
  </section>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertPanel, Avatar, Badge, Button, Card, Checkbox, ChipFilter, DateRange, IconButton, Input, PageHero, Pagination, SearchInput, Select, Table } from '@globalxtreme/dot-ui';
import type { DateRangeValue, TableColumn } from '@globalxtreme/dot-ui';

type Tiket = { id: string; pelanggan: string; judul: string; kategori: string; status: 'Baru' | 'Sedang dikerjakan' | 'Selesai'; petugas: string };

const TIKET: Tiket[] = [
  { id: 'CS-20261212-0007', pelanggan: 'Putu Ayu', judul: 'Internet mati sejak pagi', kategori: 'Keluhan', status: 'Sedang dikerjakan', petugas: 'Dewi Lestari' },
];

const WARNA_STATUS = { Baru: 'info', 'Sedang dikerjakan': 'warning', Selesai: 'success' } as const;

const RENTANG = [
  { value: 'hari-ini', label: 'Hari ini' },
  { value: 'kemarin', label: 'Kemarin' },
  { value: '7-hari', label: '7 hari' },
  { value: 'bulan-ini', label: 'Bulan ini' },
  { value: 'atur', label: 'Atur sendiri' },
];

const KELOMPOK = [
  { value: 'semua', label: 'Semua' },
  { value: 'baru', label: 'Baru', count: 0 },
  { value: 'saya-tangani', label: 'Saya tangani', count: 1 },
  { value: 'saya-pantau', label: 'Saya pantau', count: 0 },
];

const STATUS = ['Semua status', 'Baru', 'Sedang dikerjakan', 'Selesai'].map((label) => ({ value: label, label }));
const BARIS = ['25', '50', '100'].map((value) => ({ value, label: `${value} baris` }));

export function HalamanTiket({ onAmbil, onLihat }: { onAmbil: (id: string) => void; onLihat: (id: string) => void }) {
  const [rentang, setRentang] = useState(['hari-ini']);
  const [kelompok, setKelompok] = useState(['semua']);
  const [ketik, setKetik] = useState('');
  const [cari, setCari] = useState('');
  const [status, setStatus] = useState('Semua status');
  const [baris, setBaris] = useState('50');
  const [lanjutan, setLanjutan] = useState(false);
  const [tanggal, setTanggal] = useState<DateRangeValue>({ start: '', end: '' });
  const [petugas, setPetugas] = useState('');
  const [terpilih, setTerpilih] = useState<string[]>([]);
  const [halaman, setHalaman] = useState(1);

  const kirimCari = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCari(ketik.trim().toLowerCase());
    setHalaman(1);
  };

  const hasil = TIKET.filter(
    (tiket) =>
      (status === 'Semua status' || tiket.status === status) &&
      (cari === '' || `${tiket.id} ${tiket.pelanggan} ${tiket.judul}`.toLowerCase().includes(cari)) &&
      (petugas === '' || tiket.petugas.toLowerCase().includes(petugas.toLowerCase())),
  );
  const semuaTerpilih = hasil.length > 0 && hasil.every((tiket) => terpilih.includes(tiket.id));

  const kolom: TableColumn<Tiket>[] = [
    {
      key: 'pilih',
      className: 'xui-table-check',
      header: <Checkbox label="Pilih semua tiket" hideLabel checked={semuaTerpilih} onChange={(event) => setTerpilih(event.target.checked ? hasil.map((tiket) => tiket.id) : [])} />,
      render: (tiket) => (
        <Checkbox
          label={`Pilih tiket ${tiket.id}`}
          hideLabel
          checked={terpilih.includes(tiket.id)}
          onChange={(event) => setTerpilih((lama) => (event.target.checked ? [...lama, tiket.id] : lama.filter((id) => id !== tiket.id)))}
        />
      ),
    },
    { key: 'id', header: 'Tiket', render: (tiket) => <code className="xui-table-code xui-table-code-info">{tiket.id}</code> },
    {
      key: 'pelanggan',
      header: 'Pelanggan',
      render: (tiket) => (
        <div className="xui-table-user">
          <span>
            <span className="xui-table-user-name">{tiket.pelanggan}</span>
            <span className="xui-table-user-text">{tiket.judul}</span>
          </span>
        </div>
      ),
    },
    { key: 'kategori', header: 'Kategori', render: (tiket) => <span className="xui-eyebrow">{tiket.kategori}</span> },
    { key: 'status', header: 'Status', render: (tiket) => <Badge className="xui-badge-caps" tone={WARNA_STATUS[tiket.status]}>{tiket.status}</Badge> },
    { key: 'petugas', header: 'Petugas', render: (tiket) => <Avatar name={tiket.petugas} size="sm" /> },
    {
      key: 'aksi',
      header: <span className="visually-hidden">Aksi</span>,
      render: (tiket) => (
        <div className="xui-table-actions">
          <IconButton label={`Lihat tiket ${tiket.id}`} icon="eye" onClick={() => onLihat(tiket.id)} />
          <Button variant="secondary" size="sm" pill onClick={() => onAmbil(tiket.id)}>Ambil</Button>
        </div>
      ),
    },
  ];

  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Tiket"
        title="Kotak Masuk Tiket"
        description="Cari, saring, tugaskan, dan tangani tiket."
        icon="inbox"
        actions={
          <>
            <span className="xui-page-hero-pill">{hasil.length} tiket</span>
            <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-archive" aria-hidden="true" />}>Arsip</Button>
            <Button size="sm" pill iconStart={<i className="bi bi-plus-circle" aria-hidden="true" />}>Tiket baru</Button>
          </>
        }
      />
      <AlertPanel title="1 Perlu tindak lanjut" actions={<Button variant="secondary" size="sm" pill>Semua tindak lanjut</Button>}>
        <Table
          flush
          caution
          caption="Tiket yang perlu tindak lanjut"
          columns={[
            { key: 'id', header: 'Tiket', render: (tiket: Tiket) => <code className="xui-table-code">{tiket.id}</code> },
            { key: 'pelanggan', header: 'Pelanggan' },
            { key: 'status', header: 'Status', render: () => <Badge className="xui-badge-caps" tone="danger">Tindak lanjut segera</Badge> },
          ]}
          rows={TIKET}
          rowKey={(tiket) => tiket.id}
        />
      </AlertPanel>
      <Card>
        <div className="vstack gap-4">
          <div className="xui-chip-bar">
            <ChipFilter label="Rentang tanggal" multiple={false} options={RENTANG} value={rentang} onChange={(nilai) => setRentang(nilai.length > 0 ? nilai : ['hari-ini'])} />
            <p className="xui-chip-bar-meta mb-0"><i className="bi bi-calendar3" aria-hidden="true" /><span>12 Des 2026 – 12 Des 2026</span></p>
          </div>
          <form className="xui-toolbar" role="search" onSubmit={kirimCari}>
            <SearchInput className="xui-toolbar-grow" label="Cari tiket" placeholder="Cari nomor tiket, pelanggan, atau judul" value={ketik} onChange={setKetik} />
            <Button type="submit" iconStart={<i className="bi bi-search" aria-hidden="true" />}>Cari</Button>
          </form>
          <ChipFilter label="Kelompok tiket" multiple={false} options={KELOMPOK} value={kelompok} onChange={(nilai) => setKelompok(nilai.length > 0 ? nilai : ['semua'])} />
          <div className="xui-toolbar">
            <Select label="Status" hideLabel pill iconStart={<i className="bi bi-circle-half" aria-hidden="true" />} options={STATUS} value={status} onChange={setStatus} />
            <div className="xui-toolbar-end">
              <Button variant="secondary" pill aria-expanded={lanjutan} iconStart={<i className="bi bi-sliders" aria-hidden="true" />} onClick={() => setLanjutan((nilai) => !nilai)}>Filter lanjutan</Button>
              <Select label="Baris per halaman" hideLabel options={BARIS} value={baris} onChange={setBaris} />
            </div>
          </div>
          {lanjutan ? (
            <div className="row g-4">
              <div className="col-12 md:col-6">
                <DateRange label="Tanggal dibuat" value={tanggal} onChange={setTanggal} />
              </div>
              <div className="col-12 md:col-6">
                <Input label="Nama petugas" placeholder="Misalnya Dewi" value={petugas} onChange={(event) => setPetugas(event.target.value)} />
              </div>
            </div>
          ) : null}
          <Table caption="Daftar tiket" columns={kolom} rows={hasil} rowKey={(tiket) => tiket.id} empty="Tidak ada tiket yang cocok." />
          <Pagination label="Halaman daftar tiket" page={halaman} pageCount={1} onChange={setHalaman} summary={`Menampilkan ${hasil.length} dari ${hasil.length} tiket`} />
        </div>
      </Card>
    </main>
  );
}
```


### Halaman analitik

Halaman analitik merangkum angka penting dan daftar yang butuh perhatian. Contoh ini mengikuti screenshot "Operations overview".

Susunan dari atas ke bawah:

1. Page Hero.
2. Tabs bentuk pil (`nav-pills`) untuk berpindah jenis laporan. Tab aktif berlatar putih dengan garis biru.
3. Bilah tanggal `div.xui-chip-bar`.
4. Card bagian dengan ikon di kiri judul (`div.xui-card-heading` dan `span.xui-card-icon`) dan tombol sembunyikan isi.
5. Stat Card tiga per baris di layar lebar. Setiap kartu punya ikon, label huruf besar, angka berwarna, keterangan, dan batang kemajuan.
6. Card berisi Table tanpa garis tepi (`xui-table-wrap-flush`).

Aturan:

- Warna angka punya makna: merah untuk masalah, jingga untuk peringatan, hijau untuk hasil baik.
- Setiap angka punya keterangan satu baris supaya jelas apa yang dihitung.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Analitik</p>
      <h1 class="xui-page-hero-title">Ringkasan Operasional</h1>
      <p class="xui-page-hero-text">Pantau kesehatan tiket dan beban kerja tim.</p>
      <div class="xui-page-hero-actions">
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-download" aria-hidden="true"></i><span>Ekspor</span></button>
        <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i><span>Muat ulang</span></button>
      </div>
    </div>
    <i class="bi bi-graph-up xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <ul class="nav nav-pills xui-tabs" role="tablist" aria-label="Jenis laporan">
    <li class="nav-item" role="presentation"><button type="button" class="nav-link active" id="analitikOperasiTab" role="tab" aria-selected="true" aria-controls="analitikOperasi"><i class="bi bi-activity" aria-hidden="true"></i>Operasional</button></li>
    <li class="nav-item" role="presentation"><button type="button" class="nav-link" id="analitikHelpdeskTab" role="tab" aria-selected="false" aria-controls="analitikHelpdesk" tabindex="-1"><i class="bi bi-headset" aria-hidden="true"></i>Laporan Helpdesk</button></li>
  </ul>
  <div class="vstack gap-5" id="analitikOperasi" role="tabpanel" aria-labelledby="analitikOperasiTab">
    <div class="xui-chip-bar">
      <div class="xui-chip-group" role="group" aria-label="Rentang tanggal">
        <button type="button" class="chip xui-chip" aria-pressed="false">Hari ini</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">7 hari</button>
        <button type="button" class="chip xui-chip active" aria-pressed="true">Bulan ini</button>
        <button type="button" class="chip xui-chip" aria-pressed="false"><i class="bi bi-calendar3" aria-hidden="true"></i>Atur sendiri</button>
      </div>
      <p class="xui-chip-bar-meta mb-0"><i class="bi bi-calendar3" aria-hidden="true"></i><span>1 Des 2026 – 12 Des 2026</span></p>
    </div>
    <section class="card xui-card">
      <header class="card-header">
        <div class="xui-card-heading">
          <span class="xui-card-icon" aria-hidden="true"><i class="bi bi-heart-pulse"></i></span>
          <div class="min-w-0">
            <h2 class="xui-card-title">Kesehatan operasional</h2>
            <p class="xui-card-subtitle">Tiket yang butuh perhatian pada rentang ini.</p>
          </div>
        </div>
        <div class="hstack gap-2 ms-auto">
          <button type="button" class="xui-icon-button" aria-label="Sembunyikan isi Kesehatan operasional" aria-expanded="true" aria-controls="analitikKesehatan"><i class="bi bi-chevron-up" aria-hidden="true"></i></button>
        </div>
      </header>
      <div class="card-body" id="analitikKesehatan">
        <div class="row g-4">
          <div class="col-12 md:col-6 xl:col-4">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-danger">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Perlu investigasi</p>
                  <p class="xui-stat-card-value">6</p>
                  <div class="xui-stat-card-foot"><span>Belum diinvestigasi setelah H+1</span></div>
                  <div class="xui-stat-card-progress" role="progressbar" aria-label="Bagian Perlu investigasi" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" style="--_progress: 80%"><span></span></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 md:col-6 xl:col-4">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-warning">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-hourglass-split"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Menunggu pelanggan</p>
                  <p class="xui-stat-card-value">17</p>
                  <div class="xui-stat-card-foot"><span>Belum dibalas lebih dari 24 jam</span></div>
                  <div class="xui-stat-card-progress" role="progressbar" aria-label="Bagian Menunggu pelanggan" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100" style="--_progress: 45%"><span></span></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 md:col-6 xl:col-4">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-success">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-check-lg"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Selesai</p>
                  <p class="xui-stat-card-value">1127</p>
                  <div class="xui-stat-card-foot"><span>Dari 1284 tiket dibuat</span></div>
                  <div class="xui-stat-card-progress" role="progressbar" aria-label="Bagian Selesai" aria-valuenow="88" aria-valuemin="0" aria-valuemax="100" style="--_progress: 88%"><span></span></div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
    <section class="card xui-card">
      <header class="card-header">
        <div class="xui-card-heading">
          <span class="xui-card-icon" aria-hidden="true"><i class="bi bi-shield-exclamation"></i></span>
          <div class="min-w-0">
            <h2 class="xui-card-title">Tiket berisiko</h2>
            <p class="xui-card-subtitle">Diurutkan dari yang paling lama terbuka.</p>
          </div>
        </div>
      </header>
      <div class="xui-table-wrap xui-table-wrap-flush">
        <table class="table table-hover xui-table">
          <caption class="visually-hidden">Tiket berisiko</caption>
          <thead>
            <tr><th scope="col">Tiket</th><th scope="col">Status</th><th scope="col">Prioritas</th><th scope="col" class="text-end">Jam terbuka</th><th scope="col">Petugas</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code class="xui-table-code xui-table-code-info">CS-20261203-0031</code></td>
              <td><span class="badge xui-badge xui-badge-caps badge-subtle theme-danger">Tindak lanjut segera</span></td>
              <td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-danger">Tinggi</span></td>
              <td class="text-end"><strong class="xui-board-due-late">212</strong></td>
              <td><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Dewi Lestari">DL</span></td>
            </tr>
            <tr>
              <td><code class="xui-table-code xui-table-code-info">CS-20261208-0012</code></td>
              <td><span class="badge xui-badge xui-badge-caps badge-subtle theme-warning">Sedang dikerjakan</span></td>
              <td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-warning">Sedang</span></td>
              <td class="text-end"><strong class="xui-board-due-late">96</strong></td>
              <td><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Komang Adi">KA</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { Avatar, Badge, Button, Card, ChipFilter, PageHero, StatCard, Table, Tabs } from '@globalxtreme/dot-ui';
import type { TableColumn } from '@globalxtreme/dot-ui';

type TiketRisiko = { id: string; status: string; warnaStatus: 'danger' | 'warning'; prioritas: string; jam: number; petugas: string };

const RISIKO: TiketRisiko[] = [
  { id: 'CS-20261203-0031', status: 'Tindak lanjut segera', warnaStatus: 'danger', prioritas: 'Tinggi', jam: 212, petugas: 'Dewi Lestari' },
  { id: 'CS-20261208-0012', status: 'Sedang dikerjakan', warnaStatus: 'warning', prioritas: 'Sedang', jam: 96, petugas: 'Komang Adi' },
];

const RENTANG = [
  { value: 'hari-ini', label: 'Hari ini' },
  { value: '7-hari', label: '7 hari' },
  { value: 'bulan-ini', label: 'Bulan ini' },
];

const KOLOM: TableColumn<TiketRisiko>[] = [
  { key: 'id', header: 'Tiket', render: (tiket) => <code className="xui-table-code xui-table-code-info">{tiket.id}</code> },
  { key: 'status', header: 'Status', render: (tiket) => <Badge className="xui-badge-caps" tone={tiket.warnaStatus}>{tiket.status}</Badge> },
  { key: 'prioritas', header: 'Prioritas', render: (tiket) => <Badge pill dot tone={tiket.warnaStatus}>{tiket.prioritas}</Badge> },
  { key: 'jam', header: 'Jam terbuka', align: 'end', render: (tiket) => <strong className="xui-board-due-late">{tiket.jam}</strong> },
  { key: 'petugas', header: 'Petugas', render: (tiket) => <Avatar name={tiket.petugas} size="sm" /> },
];

function Operasional() {
  const [rentang, setRentang] = useState(['bulan-ini']);
  return (
    <div className="vstack gap-5 mt-4">
      <div className="xui-chip-bar">
        <ChipFilter label="Rentang tanggal" multiple={false} options={RENTANG} value={rentang} onChange={(nilai) => setRentang(nilai.length > 0 ? nilai : ['bulan-ini'])} />
        <p className="xui-chip-bar-meta mb-0"><i className="bi bi-calendar3" aria-hidden="true" /><span>1 Des 2026 – 12 Des 2026</span></p>
      </div>
      <Card title="Kesehatan operasional" subtitle="Tiket yang butuh perhatian pada rentang ini." icon="heart-pulse" collapsible>
        <div className="row g-4">
          <div className="col-12 md:col-6 xl:col-4">
            <StatCard tone="danger" icon="exclamation-triangle" label="Perlu investigasi" value="6" helper="Belum diinvestigasi setelah H+1" progress={80} progressLabel="Bagian yang perlu investigasi" />
          </div>
          <div className="col-12 md:col-6 xl:col-4">
            <StatCard tone="warning" icon="hourglass-split" label="Menunggu pelanggan" value="17" helper="Belum dibalas lebih dari 24 jam" progress={45} progressLabel="Bagian yang menunggu pelanggan" />
          </div>
          <div className="col-12 md:col-6 xl:col-4">
            <StatCard tone="success" icon="check-lg" label="Selesai" value="1127" helper="Dari 1284 tiket dibuat" progress={88} progressLabel="Bagian yang selesai" />
          </div>
        </div>
      </Card>
      <Card title="Tiket berisiko" subtitle="Diurutkan dari yang paling lama terbuka." icon="shield-exclamation">
        <Table caption="Tiket berisiko" columns={KOLOM} rows={RISIKO} rowKey={(tiket) => tiket.id} />
      </Card>
    </div>
  );
}

export function HalamanAnalitik() {
  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Analitik"
        title="Ringkasan Operasional"
        description="Pantau kesehatan tiket dan beban kerja tim."
        icon="graph-up"
        actions={<Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-download" aria-hidden="true" />}>Ekspor</Button>}
      />
      <Tabs
        label="Jenis laporan"
        variant="pills"
        items={[
          { id: 'operasional', label: 'Operasional', icon: <i className="bi bi-activity" aria-hidden="true" />, content: <Operasional /> },
          { id: 'helpdesk', label: 'Laporan Helpdesk', icon: <i className="bi bi-headset" aria-hidden="true" />, content: <p className="mt-4 mb-0">Laporan Helpdesk tampil di sini.</p> },
        ]}
      />
    </main>
  );
}
```


### Halaman board

Halaman board menampilkan tugas per grup dalam bentuk tabel. Baris bisa digeser ke urutan lain atau ke grup lain. Contoh ini mengikuti screenshot board "Daily Task".

Susunan dari atas ke bawah:

1. Kepala halaman varian `plain`: nama ruang kerja, judul board, lalu tombol dan IconButton di kanan.
2. Tabs bentuk pil untuk berpindah tampilan (Tabel utama, Tugas saya, Kalender, Kanban).
3. Bilah aksi `div.xui-toolbar`: tombol utama "Tugas baru", Search Input, Chip filter dengan angka, dan tombol pil.
4. Board Table. Setiap grup punya judul berwarna, garis kiri berwarna, baris tugas, tombol "Tambah tugas", dan baris ringkasan.

Aturan:

- Contoh HTML hanya menampilkan tampilan. Supaya baris bisa digeser, pakai komponen React `BoardTable` dengan prop `onMove`.
- Saat daftar sedang disaring lewat pencarian, geser dimatikan. Urutan pada daftar yang tersaring tidak sama dengan urutan aslinya.
- Setiap baris punya pegangan yang bisa dipakai dengan keyboard: fokuskan, lalu tekan panah atas atau bawah.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero xui-page-hero-plain">
    <div class="xui-page-hero-main">
      <p class="xui-text-secondary mb-0"><span class="xui-accordion-group-dot d-inline-block" aria-hidden="true"></span> GXOne Customer</p>
      <h1 class="xui-page-hero-title">Daily Task</h1>
    </div>
    <div class="xui-page-hero-actions">
      <button type="button" class="xui-button btn-outline theme-secondary"><i class="bi bi-stars" aria-hidden="true"></i><span>Tugas dari teks</span></button>
      <button type="button" class="xui-icon-button xui-icon-button-md" aria-label="Tandai favorit"><i class="bi bi-star" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md" aria-label="Otomasi"><i class="bi bi-lightning-charge" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md" aria-label="Riwayat"><i class="bi bi-clock-history" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md" aria-label="Pengaturan board"><i class="bi bi-gear" aria-hidden="true"></i></button>
    </div>
  </header>
  <div class="xui-toolbar">
    <ul class="nav nav-pills xui-tabs" role="tablist" aria-label="Tampilan board">
      <li class="nav-item" role="presentation"><button type="button" class="nav-link active" role="tab" aria-selected="true"><i class="bi bi-table" aria-hidden="true"></i>Tabel utama</button></li>
      <li class="nav-item" role="presentation"><button type="button" class="nav-link" role="tab" aria-selected="false" tabindex="-1"><i class="bi bi-person-check" aria-hidden="true"></i>Tugas saya</button></li>
      <li class="nav-item" role="presentation"><button type="button" class="nav-link" role="tab" aria-selected="false" tabindex="-1"><i class="bi bi-calendar3" aria-hidden="true"></i>Kalender</button></li>
      <li class="nav-item" role="presentation"><button type="button" class="nav-link" role="tab" aria-selected="false" tabindex="-1"><i class="bi bi-kanban" aria-hidden="true"></i>Kanban</button></li>
    </ul>
    <div class="xui-toolbar-end">
      <button type="button" class="xui-button btn-text theme-secondary"><i class="bi bi-speedometer2" aria-hidden="true"></i><span>Dasbor</span></button>
    </div>
  </div>
  <div class="xui-toolbar">
    <button type="button" class="xui-button btn-solid theme-primary"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tugas baru</span></button>
    <div class="form-field xui-field">
      <label for="boardCari" class="form-label visually-hidden">Cari tugas</label>
      <div class="xui-search">
        <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
        <input type="search" class="form-control xui-input xui-search-input" id="boardCari" placeholder="Cari tugas">
        <span class="xui-search-end"></span>
      </div>
    </div>
    <button type="button" class="chip xui-chip active" aria-pressed="true"><i class="bi bi-funnel" aria-hidden="true"></i>Filter<span class="xui-chip-count">1</span></button>
    <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary"><i class="bi bi-sort-down" aria-hidden="true"></i><span>Urutkan</span></button>
    <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary"><i class="bi bi-layout-three-columns" aria-hidden="true"></i><span>Kolom</span></button>
    <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary"><i class="bi bi-folder-plus" aria-hidden="true"></i><span>Grup baru</span></button>
  </div>
  <div class="xui-board-table" aria-label="Board Daily Task" role="group">
    <section class="xui-board-group xui-board-group-success" aria-labelledby="halamanBoardBaruJudul">
      <header class="xui-board-group-head">
        <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="halamanBoardBaruIsi" aria-label="Buka atau tutup grup Grup Baru"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
        <h3 class="xui-board-group-title" id="halamanBoardBaruJudul">Grup Baru</h3>
        <span class="xui-board-group-count">0 tugas</span>
        <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Grup Baru"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
      </header>
      <div class="xui-board-group-body" id="halamanBoardBaruIsi">
        <table class="xui-board-grid">
          <thead>
            <tr>
              <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Grup Baru"></th>
              <th scope="col" class="xui-board-item">Tugas</th>
              <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
              <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
              <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
              <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
            </tr>
          </thead>
          <tbody>
              <tr class="xui-board-empty"><td colspan="6">Belum ada tugas di grup ini. Geser baris ke sini.</td></tr>
          </tbody>
          <tfoot>
            <tr class="xui-board-add">
              <td></td>
              <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
            </tr>
            <tr class="xui-board-summary">
              <td></td><td></td><td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
    <section class="xui-board-group xui-board-group-primary" aria-labelledby="halamanBoardHariJudul">
      <header class="xui-board-group-head">
        <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="halamanBoardHariIsi" aria-label="Buka atau tutup grup Hari ini"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
        <h3 class="xui-board-group-title" id="halamanBoardHariJudul">Hari ini</h3>
        <span class="xui-board-group-count">2 tugas</span>
        <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Hari ini"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
      </header>
      <div class="xui-board-group-body" id="halamanBoardHariIsi">
        <table class="xui-board-grid">
          <thead>
            <tr>
              <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Hari ini"></th>
              <th scope="col" class="xui-board-item">Tugas</th>
              <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
              <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
              <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
              <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
            </tr>
          </thead>
          <tbody>
              <tr class="xui-board-row" draggable="true">
                <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Konfirmasi survei lokasi Denpasar"></td>
                <th scope="row" class="xui-board-item">
                  <span class="xui-board-item-inner">
                    <button type="button" class="xui-board-handle" aria-label="Pindahkan Konfirmasi survei lokasi Denpasar. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                    <span class="xui-board-item-name">Konfirmasi survei lokasi Denpasar</span>
                    <span class="xui-board-comments"><i class="bi bi-chat-left-text-fill" aria-hidden="true"></i><span>5</span><span class="visually-hidden"> komentar</span></span>
                  </span>
                </th>
                <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
                <td><span class="xui-board-cell xui-board-cell-danger">Macet</span></td>
                <td class="xui-board-center"><span class="xui-board-due xui-board-due-late"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><span class="visually-hidden">Terlambat. </span>5 Des</span></td>
                <td><span class="xui-board-cell xui-board-cell-warning"><i class="bi bi-flag-fill" aria-hidden="true"></i>Tinggi</span></td>
              </tr>
              <tr class="xui-board-row" draggable="true" aria-selected="true">
                <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Ambil router cadangan dari gudang" checked></td>
                <th scope="row" class="xui-board-item">
                  <span class="xui-board-item-inner">
                    <button type="button" class="xui-board-handle" aria-label="Pindahkan Ambil router cadangan dari gudang. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                    <span class="xui-board-item-name">Ambil router cadangan dari gudang</span>
                  </span>
                </th>
                <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
                <td><span class="xui-board-cell xui-board-cell-primary">Sedang dikerjakan</span></td>
                <td class="xui-board-center"><span class="xui-board-due xui-board-due-late"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><span class="visually-hidden">Terlambat. </span>5 Des</span></td>
                <td><span class="xui-board-cell xui-board-cell-info"><i class="bi bi-flag-fill" aria-hidden="true"></i>Sedang</span></td>
              </tr>
          </tbody>
          <tfoot>
            <tr class="xui-board-add">
              <td></td>
              <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
            </tr>
            <tr class="xui-board-summary">
              <td></td><td></td><td></td>
              <td><span class="xui-board-bar" role="img" aria-label="Sedang dikerjakan 50%, Macet 50%"><span class="xui-board-bar-part xui-board-bar-primary" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-danger" style="--_share: 50%"></span></span></td>
              <td>5 Des</td>
              <td><span class="xui-board-bar" role="img" aria-label="Sedang 50%, Tinggi 50%"><span class="xui-board-bar-part xui-board-bar-info" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-warning" style="--_share: 50%"></span></span></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
    <section class="xui-board-group xui-board-group-info" aria-labelledby="halamanBoardMingguJudul">
      <header class="xui-board-group-head">
        <button type="button" class="xui-board-group-toggle" aria-expanded="true" aria-controls="halamanBoardMingguIsi" aria-label="Buka atau tutup grup Minggu ini"><i class="bi bi-chevron-down" aria-hidden="true"></i></button>
        <h3 class="xui-board-group-title" id="halamanBoardMingguJudul">Minggu ini</h3>
        <span class="xui-board-group-count">2 tugas</span>
        <button type="button" class="xui-icon-button xui-icon-button-ghost" aria-label="Menu grup Minggu ini"><i class="bi bi-three-dots" aria-hidden="true"></i></button>
      </header>
      <div class="xui-board-group-body" id="halamanBoardMingguIsi">
        <table class="xui-board-grid">
          <thead>
            <tr>
              <th scope="col" class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih semua tugas di grup Minggu ini"></th>
              <th scope="col" class="xui-board-item">Tugas</th>
              <th scope="col"><i class="bi bi-person" aria-hidden="true"></i>Penanggung jawab</th>
              <th scope="col"><i class="bi bi-circle-half" aria-hidden="true"></i>Status</th>
              <th scope="col"><i class="bi bi-calendar3" aria-hidden="true"></i>Tenggat</th>
              <th scope="col"><i class="bi bi-flag" aria-hidden="true"></i>Prioritas</th>
            </tr>
          </thead>
          <tbody>
              <tr class="xui-board-row" draggable="true">
                <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Susun ringkasan gangguan mingguan"></td>
                <th scope="row" class="xui-board-item">
                  <span class="xui-board-item-inner">
                    <button type="button" class="xui-board-handle" aria-label="Pindahkan Susun ringkasan gangguan mingguan. Tekan panah atas atau bawah."><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                    <span class="xui-board-item-name">Susun ringkasan gangguan mingguan</span>
                  </span>
                </th>
                <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
                <td><span class="xui-board-cell xui-board-cell-neutral">Belum mulai</span></td>
                <td class="xui-board-center"><span class="xui-board-due">18 Des</span></td>
                <td><span class="xui-board-cell xui-board-cell-neutral"><i class="bi bi-flag-fill" aria-hidden="true"></i>Rendah</span></td>
              </tr>
              <tr class="xui-board-row xui-board-row-disabled" draggable="false">
                <td class="xui-board-check"><input type="checkbox" class="check" aria-label="Pilih Perbarui daftar kontak pelanggan" disabled></td>
                <th scope="row" class="xui-board-item">
                  <span class="xui-board-item-inner">
                    <button type="button" class="xui-board-handle" aria-label="Pindahkan Perbarui daftar kontak pelanggan. Tekan panah atas atau bawah." disabled><i class="bi bi-grip-vertical" aria-hidden="true"></i></button>
                    <span class="xui-board-item-name">Perbarui daftar kontak pelanggan</span>
                  </span>
                </th>
                <td class="xui-board-center"><span class="avatar xui-avatar xui-avatar-sm" role="img" aria-label="Local Admin">LA</span></td>
                <td><span class="xui-board-cell xui-board-cell-success">Selesai</span></td>
                <td class="xui-board-center"><span class="xui-board-due">17 Des</span></td>
                <td><span class="xui-board-cell xui-board-cell-info"><i class="bi bi-flag-fill" aria-hidden="true"></i>Sedang</span></td>
              </tr>
          </tbody>
          <tfoot>
            <tr class="xui-board-add">
              <td></td>
              <td colspan="5"><button type="button" class="xui-board-add-button"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah tugas</span></button></td>
            </tr>
            <tr class="xui-board-summary">
              <td></td><td></td><td></td>
              <td><span class="xui-board-bar" role="img" aria-label="Belum mulai 50%, Selesai 50%"><span class="xui-board-bar-part xui-board-bar-neutral" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-success" style="--_share: 50%"></span></span></td>
              <td>17 sampai 18 Des</td>
              <td><span class="xui-board-bar" role="img" aria-label="Rendah 50%, Sedang 50%"><span class="xui-board-bar-part xui-board-bar-neutral" style="--_share: 50%"></span><span class="xui-board-bar-part xui-board-bar-info" style="--_share: 50%"></span></span></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  </div>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { BoardDue, BoardPerson, BoardTable, Button, IconButton, PageHero, SearchInput, Tabs, moveBoardRow } from '@globalxtreme/dot-ui';
import type { BoardColumn, BoardGroup } from '@globalxtreme/dot-ui';

const KOLOM: BoardColumn[] = [
  { id: 'orang', label: 'Penanggung jawab', icon: 'person' },
  { id: 'status', label: 'Status', icon: 'circle-half' },
  { id: 'tenggat', label: 'Tenggat', icon: 'calendar3' },
  { id: 'prioritas', label: 'Prioritas', icon: 'flag' },
];

const GRUP_AWAL: BoardGroup[] = [
  { id: 'baru', title: 'Grup Baru', tone: 'success', rows: [] },
  {
    id: 'hari-ini',
    title: 'Hari ini',
    tone: 'primary',
    summary: { tenggat: '5 Des' },
    rows: [
      {
        id: 't1',
        name: 'Konfirmasi survei lokasi Denpasar',
        comments: 5,
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Macet', tone: 'danger' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Tinggi', tone: 'warning', icon: 'flag-fill' },
        },
      },
      {
        id: 't2',
        name: 'Ambil router cadangan dari gudang',
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Sedang dikerjakan', tone: 'primary' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Sedang', tone: 'info', icon: 'flag-fill' },
        },
      },
    ],
  },
  {
    id: 'minggu-ini',
    title: 'Minggu ini',
    tone: 'info',
    summary: { tenggat: '18 Des' },
    rows: [
      {
        id: 't3',
        name: 'Susun ringkasan gangguan mingguan',
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Belum mulai', tone: 'neutral' },
          tenggat: <BoardDue>18 Des</BoardDue>,
          prioritas: { label: 'Rendah', tone: 'neutral', icon: 'flag-fill' },
        },
      },
    ],
  },
];

function TabelUtama() {
  const [grup, setGrup] = useState(GRUP_AWAL);
  const [terpilih, setTerpilih] = useState<string[]>([]);
  const [cari, setCari] = useState('');

  const kata = cari.trim().toLowerCase();
  const tampil = kata === '' ? grup : grup.map((item) => ({ ...item, rows: item.rows.filter((baris) => baris.name.toLowerCase().includes(kata)) }));

  const tambah = (groupId: string) => {
    const id = `t${Date.now()}`;
    setGrup((lama) => lama.map((item) => (item.id === groupId ? { ...item, rows: [...item.rows, { id, name: 'Tugas baru', cells: { status: { label: 'Belum mulai', tone: 'neutral' } } }] } : item)));
  };

  return (
    <div className="vstack gap-5 mt-4">
      <div className="xui-toolbar">
        <Button iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />} onClick={() => tambah('baru')}>Tugas baru</Button>
        <SearchInput label="Cari tugas" placeholder="Cari tugas" value={cari} onChange={setCari} />
        <Button variant="secondary" pill iconStart={<i className="bi bi-sort-down" aria-hidden="true" />}>Urutkan</Button>
      </div>
      <BoardTable
        label="Board Daily Task"
        columns={KOLOM}
        groups={tampil}
        onMove={kata === '' ? (rowId, toGroupId, toIndex) => setGrup((lama) => moveBoardRow(lama, rowId, toGroupId, toIndex)) : undefined}
        onAddItem={tambah}
        selectedIds={terpilih}
        onSelectedChange={setTerpilih}
        renderGroupActions={(item) => <IconButton label={`Menu grup ${item.title}`} icon="three-dots" ghost />}
      />
    </div>
  );
}

export function HalamanBoard() {
  return (
    <main className="xui-page">
      <PageHero
        variant="plain"
        headingLevel="h1"
        eyebrow="GXOne Customer"
        title="Daily Task"
        actions={
          <>
            <Button variant="secondary" iconStart={<i className="bi bi-stars" aria-hidden="true" />}>Tugas dari teks</Button>
            <IconButton label="Tandai favorit" icon="star" size="md" />
            <IconButton label="Pengaturan board" icon="gear" size="md" />
          </>
        }
      />
      <Tabs
        label="Tampilan board"
        variant="pills"
        items={[
          { id: 'tabel', label: 'Tabel utama', icon: <i className="bi bi-table" aria-hidden="true" />, content: <TabelUtama /> },
          { id: 'kanban', label: 'Kanban', icon: <i className="bi bi-kanban" aria-hidden="true" />, content: <p className="mt-4 mb-0">Tampilan Kanban memakai komponen Kanban.</p> },
        ]}
      />
    </main>
  );
}
```


### Halaman pengaturan

Halaman pengaturan menampilkan daftar yang bisa dibuka untuk melihat isinya. Contoh ini mengikuti screenshot "System Settings".

Susunan dari atas ke bawah:

1. Page Hero.
2. Card kecil berisi Chip Filter untuk berpindah bagian pengaturan. Chip aktif berlatar ungu muda.
3. Card berisi kepala bagian (Page Hero varian `plain`) dengan tombol "Sampah" dan "Tambah kategori".
4. Judul kelompok `div.xui-accordion-group`: titik warna, nama, Badge jumlah, dan catatan di kanan.
5. Accordion bentuk kartu (`xui-accordion-cards`). Setiap bagian punya Badge, tombol ubah, tombol hapus, dan tabel di dalamnya.

Aturan:

- Tombol ubah dan hapus memakai IconButton bentuk kotak dengan `aria-label` yang menyebut nama barisnya.
- Kode sistem ditulis dengan huruf mono, bukan teks biasa.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Manajemen</p>
      <h1 class="xui-page-hero-title">Pengaturan Sistem</h1>
      <p class="xui-page-hero-text">Kelola kategori, jenis masalah, kantor cabang, dan prioritas tiket.</p>
    </div>
    <i class="bi bi-gear xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <section class="card xui-card xui-card-sm">
    <div class="card-body">
      <div class="xui-chip-group" role="group" aria-label="Bagian pengaturan">
        <button type="button" class="chip xui-chip active" aria-pressed="true">Kategori</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Pengetahuan</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Kantor cabang</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Sub area</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Prioritas tiket</button>
      </div>
    </div>
  </section>
  <section class="card xui-card">
    <div class="card-body vstack gap-4">
      <header class="xui-page-hero xui-page-hero-plain">
        <div class="xui-page-hero-main">
          <h2 class="xui-page-hero-title">Kategori</h2>
          <p class="xui-page-hero-text">Keluhan dan Informasi punya daftar terpisah.</p>
        </div>
        <div class="xui-page-hero-actions">
          <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
          <button type="button" class="xui-button btn-solid theme-primary btn-sm"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah kategori</span></button>
        </div>
      </header>
      <div class="xui-accordion-group mb-0">
        <span class="xui-accordion-group-dot" aria-hidden="true"></span>
        <span>Keluhan</span>
        <span class="badge xui-badge xui-badge-pill badge-subtle theme-secondary">2</span>
        <span class="xui-accordion-group-note">Kategori yang dipakai saat jenis tiket adalah Keluhan.</span>
      </div>
      <div class="accordion xui-accordion xui-accordion-cards">
        <div class="xui-accordion-row xui-accordion-row-actions">
          <details class="accordion-item" open>
            <summary class="accordion-header">
              <span class="xui-accordion-title">Gangguan Layanan</span>
              <span class="xui-accordion-tags">
                <span class="badge xui-badge theme-danger">Keluhan</span>
                <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">service_incident</span>
                <span class="badge xui-badge theme-success">Aktif</span>
                <span class="badge xui-badge badge-subtle theme-secondary">2 jenis masalah</span>
              </span>
              <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
            </summary>
      <div class="accordion-body xui-accordion-body-flush">
        <table class="table xui-table mb-0">
          <caption class="visually-hidden">Jenis masalah untuk Gangguan Layanan</caption>
          <thead>
            <tr><th scope="col">Jenis masalah</th><th scope="col">Kode</th><th scope="col" class="text-end"><button type="button" class="xui-button btn-text theme-info btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tambah</span></button></th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Offline</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">offline</code></td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Offline"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Offline"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
            <tr>
              <td><strong>Lambat / Putus-putus</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">slow_intermittent</code></td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Lambat / Putus-putus"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Lambat / Putus-putus"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
          </details>
          <div class="xui-accordion-actions">
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Gangguan Layanan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Gangguan Layanan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
          </div>
        </div>
        <div class="xui-accordion-row xui-accordion-row-actions">
          <details class="accordion-item">
            <summary class="accordion-header">
              <span class="xui-accordion-title">Masalah Tagihan</span>
              <span class="xui-accordion-tags">
                <span class="badge xui-badge theme-danger">Keluhan</span>
                <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">billing_problem</span>
                <span class="badge xui-badge theme-success">Aktif</span>
                <span class="badge xui-badge badge-subtle theme-secondary">13 jenis masalah</span>
              </span>
              <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
            </summary>
      <div class="accordion-body">Buka untuk melihat jenis masalah.</div>
          </details>
          <div class="xui-accordion-actions">
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Masalah Tagihan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Masalah Tagihan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { Accordion, Badge, Button, Card, ChipFilter, IconButton, PageHero, Table } from '@globalxtreme/dot-ui';
import type { AccordionItem } from '@globalxtreme/dot-ui';

type JenisMasalah = { nama: string; kode: string };
type Kategori = { id: string; nama: string; kode: string; aktif: boolean; jenis: JenisMasalah[] };

const KATEGORI: Kategori[] = [
  { id: 'k1', nama: 'Gangguan Layanan', kode: 'service_incident', aktif: true, jenis: [{ nama: 'Offline', kode: 'offline' }, { nama: 'Lambat / Putus-putus', kode: 'slow_intermittent' }] },
  { id: 'k2', nama: 'Masalah Tagihan', kode: 'billing_problem', aktif: true, jenis: [{ nama: 'Tagihan ganda', kode: 'double_billing' }] },
];

const BAGIAN = [
  { value: 'kategori', label: 'Kategori' },
  { value: 'pengetahuan', label: 'Pengetahuan' },
  { value: 'cabang', label: 'Kantor cabang' },
  { value: 'sub-area', label: 'Sub area' },
  { value: 'prioritas', label: 'Prioritas tiket' },
];

export function HalamanPengaturan({ onUbah, onHapus, onTambah }: { onUbah: (id: string) => void; onHapus: (id: string) => void; onTambah: () => void }) {
  const [bagian, setBagian] = useState(['kategori']);

  const butir: AccordionItem[] = KATEGORI.map((kategori, urutan) => ({
    id: kategori.id,
    title: kategori.nama,
    defaultOpen: urutan === 0,
    flush: true,
    tags: (
      <>
        <Badge tone="danger" appearance="solid">Keluhan</Badge>
        <Badge className="xui-badge-code">{kategori.kode}</Badge>
        <Badge tone={kategori.aktif ? 'success' : 'neutral'} appearance="solid">{kategori.aktif ? 'Aktif' : 'Nonaktif'}</Badge>
        <Badge>{kategori.jenis.length} jenis masalah</Badge>
      </>
    ),
    actions: (
      <>
        <IconButton label={`Ubah ${kategori.nama}`} icon="pencil" shape="square" size="md" onClick={() => onUbah(kategori.id)} />
        <IconButton label={`Hapus ${kategori.nama}`} icon="trash3" shape="square" size="md" onClick={() => onHapus(kategori.id)} />
      </>
    ),
    content: (
      <Table
        flush
        caption={`Jenis masalah untuk ${kategori.nama}`}
        columns={[
          { key: 'nama', header: 'Jenis masalah', render: (jenis: JenisMasalah) => <strong>{jenis.nama}</strong> },
          { key: 'kode', header: 'Kode', render: (jenis: JenisMasalah) => <code className="xui-table-code xui-table-code-accent">{jenis.kode}</code> },
        ]}
        rows={kategori.jenis}
        rowKey={(jenis) => jenis.kode}
      />
    ),
  }));

  return (
    <main className="xui-page">
      <PageHero eyebrow="Manajemen" title="Pengaturan Sistem" description="Kelola kategori, jenis masalah, kantor cabang, dan prioritas tiket." icon="gear" />
      <Card padding="sm">
        <ChipFilter label="Bagian pengaturan" multiple={false} options={BAGIAN} value={bagian} onChange={(nilai) => setBagian(nilai.length > 0 ? nilai : ['kategori'])} />
      </Card>
      <Card>
        <div className="vstack gap-4">
          <PageHero
            variant="plain"
            title="Kategori"
            description="Keluhan dan Informasi punya daftar terpisah."
            actions={
              <>
                <Button variant="secondary" size="sm" iconStart={<i className="bi bi-trash3" aria-hidden="true" />}>Sampah</Button>
                <Button size="sm" iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />} onClick={onTambah}>Tambah kategori</Button>
              </>
            }
          />
          <div className="xui-accordion-group mb-0">
            <span className="xui-accordion-group-dot" aria-hidden="true" />
            <span>Keluhan</span>
            <Badge pill>{KATEGORI.length}</Badge>
            <span className="xui-accordion-group-note">Kategori yang dipakai saat jenis tiket adalah Keluhan.</span>
          </div>
          <Accordion variant="cards" items={butir} />
        </div>
      </Card>
    </main>
  );
}
```


### Halaman profil

Halaman profil berisi form pendek dan data yang hanya bisa dibaca. Contoh ini mengikuti screenshot "My profile".

Susunan dari atas ke bawah:

1. Page Hero.
2. Dua Card berdampingan (`row g-4` dengan `lg:col-6`):
   - Kiri: Avatar, nama, role, satu Input yang bisa diubah, tiga Input mati, dan tombol pil selebar Card.
   - Kanan: daftar pasangan nama dan nilai memakai `dl.xui-definition`.
3. Bagian "Sesi browser" memakai `div.xui-split`: judul dan keterangan di kiri, Card berisi daftar di kanan.

Aturan:

- Data yang tidak boleh diubah tetap ditampilkan sebagai Input dengan atribut `disabled`, supaya pengguna tahu datanya ada.
- Aksi merah "Cabut" punya teks tersembunyi yang menyebut nama sesinya.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Profil</p>
      <h1 class="xui-page-hero-title">Profil saya</h1>
      <p class="xui-page-hero-text">Ubah nama tampilan dan lihat rincian akun Anda.</p>
    </div>
    <i class="bi bi-person-circle xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <div class="row g-4">
    <div class="col-12 lg:col-6">
      <section class="card xui-card">
        <form class="card-body vstack gap-4" novalidate>
          <div class="xui-table-user">
            <span class="avatar xui-avatar xui-avatar-lg" aria-hidden="true">DL</span>
            <span><span class="xui-table-user-name">Dewi Lestari</span><span class="xui-table-user-text">Editor</span></span>
          </div>
          <div class="form-field xui-field">
            <label for="profilNama" class="form-label">Nama tampilan</label>
            <input type="text" class="form-control xui-input" id="profilNama" value="Dewi Lestari">
          </div>
          <div class="form-field xui-field">
            <label for="profilEmail" class="form-label">Email</label>
            <input type="text" class="form-control xui-input" id="profilEmail" value="dewi.lestari@contoh.co.id" disabled>
            </div>
          <div class="form-field xui-field">
            <label for="profilUsername" class="form-label">Username</label>
            <input type="text" class="form-control xui-input" id="profilUsername" value="18002211" disabled>
            </div>
          <div class="form-field xui-field">
            <label for="profilRole" class="form-label">Role</label>
            <input type="text" class="form-control xui-input" id="profilRole" value="Editor" disabled>
            </div>
          <button type="submit" class="xui-button xui-button-pill btn-solid theme-primary w-100"><span>Simpan profil</span></button>
        </form>
      </section>
    </div>
    <div class="col-12 lg:col-6">
      <section class="card xui-card">
        <header class="card-header">
          <div class="min-w-0">
            <h2 class="xui-card-title">Rincian akun GX</h2>
            <p class="xui-card-subtitle">Data ini dikelola oleh GX Heart dan tidak bisa diubah di sini.</p>
          </div>
        </header>
        <div class="card-body">
          <dl class="xui-definition">
            <dt>Nomor karyawan</dt><dd>18002211</dd>
            <dt>Divisi</dt><dd>Customer Service</dd>
            <dt>Kantor</dt><dd>Denpasar</dd>
            <dt>Zona waktu</dt><dd>Asia/Makassar (WITA)</dd>
          </dl>
        </div>
      </section>
    </div>
  </div>
  <div class="xui-split">
    <div>
      <h2 class="xui-split-title">Sesi browser</h2>
      <p class="xui-text-muted mb-0">Perangkat yang sedang masuk dengan akun Anda. Cabut sesi yang tidak Anda kenal.</p>
    </div>
    <section class="card xui-card">
      <div class="card-body">
        <ol class="xui-activity" aria-label="Sesi browser">
          <li>
            <div class="xui-activity-item">
              <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-display"></i></span>
              <span class="xui-activity-body">
                <span class="xui-activity-title">Chrome di macOS <span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Perangkat ini</span></span>
                <span class="xui-activity-text">192.168.65.1</span>
                <span class="xui-activity-time">Berakhir 19 Des 2026, 09.10</span>
              </span>
              <button type="button" class="xui-button btn-text theme-danger btn-sm"><span>Cabut</span><span class="visually-hidden"> sesi Chrome di macOS</span></button>
            </div>
          </li>
          <li>
            <div class="xui-activity-item">
              <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-display"></i></span>
              <span class="xui-activity-body">
                <span class="xui-activity-title">Safari di iPhone </span>
                <span class="xui-activity-text">10.20.4.18</span>
                <span class="xui-activity-time">Berakhir 15 Des 2026, 21.02</span>
              </span>
              <button type="button" class="xui-button btn-text theme-danger btn-sm"><span>Cabut</span><span class="visually-hidden"> sesi Safari di iPhone</span></button>
            </div>
          </li>
        </ol>
      </div>
    </section>
  </div>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Avatar, Badge, Button, Card, Input, PageHero } from '@globalxtreme/dot-ui';

type Sesi = { id: string; nama: string; ip: string; berakhir: string; perangkatIni: boolean };
type Profil = { nama: string; email: string; username: string; role: string };

const RINCIAN = [
  { label: 'Nomor karyawan', nilai: '18002211' },
  { label: 'Divisi', nilai: 'Customer Service' },
  { label: 'Kantor', nilai: 'Denpasar' },
  { label: 'Zona waktu', nilai: 'Asia/Makassar (WITA)' },
];

export function HalamanProfil({ profil, sesi, onSimpan, onCabut }: { profil: Profil; sesi: Sesi[]; onSimpan: (nama: string) => Promise<void>; onCabut: (id: string) => void }) {
  const [nama, setNama] = useState(profil.nama);
  const [proses, setProses] = useState(false);

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProses(true);
    await onSimpan(nama);
    setProses(false);
  };

  return (
    <main className="xui-page">
      <PageHero eyebrow="Profil" title="Profil saya" description="Ubah nama tampilan dan lihat rincian akun Anda." icon="person-circle" />
      <div className="row g-4">
        <div className="col-12 lg:col-6">
          <Card>
            <form className="vstack gap-4" noValidate onSubmit={kirim}>
              <div className="xui-table-user">
                <Avatar name={profil.nama} size="lg" />
                <span>
                  <span className="xui-table-user-name">{profil.nama}</span>
                  <span className="xui-table-user-text">{profil.role}</span>
                </span>
              </div>
              <Input label="Nama tampilan" value={nama} onChange={(event) => setNama(event.target.value)} error={nama.trim() === '' ? 'Nama tampilan wajib diisi.' : undefined} />
              <Input label="Email" value={profil.email} disabled readOnly />
              <Input label="Username" value={profil.username} disabled readOnly />
              <Input label="Role" value={profil.role} disabled readOnly />
              <Button type="submit" pill block loading={proses} disabled={nama.trim() === ''}>Simpan profil</Button>
            </form>
          </Card>
        </div>
        <div className="col-12 lg:col-6">
          <Card title="Rincian akun GX" subtitle="Data ini dikelola oleh GX Heart dan tidak bisa diubah di sini.">
            <dl className="xui-definition">
              {RINCIAN.map((baris) => (
                <div key={baris.label} className="d-contents">
                  <dt>{baris.label}</dt>
                  <dd>{baris.nilai}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
      <div className="xui-split">
        <div>
          <h2 className="xui-split-title">Sesi browser</h2>
          <p className="xui-text-muted mb-0">Perangkat yang sedang masuk dengan akun Anda. Cabut sesi yang tidak Anda kenal.</p>
        </div>
        <Card>
          <ol className="xui-activity" aria-label="Sesi browser">
            {sesi.map((item) => (
              <li key={item.id}>
                <div className="xui-activity-item">
                  <span className="xui-activity-icon" aria-hidden="true"><i className="bi bi-display" /></span>
                  <span className="xui-activity-body">
                    <span className="xui-activity-title">{item.nama} {item.perangkatIni ? <Badge pill tone="success">Perangkat ini</Badge> : null}</span>
                    <span className="xui-activity-text">{item.ip}</span>
                    <span className="xui-activity-time">Berakhir {item.berakhir}</span>
                  </span>
                  <Button variant="danger-ghost" size="sm" onClick={() => onCabut(item.id)}>
                    Cabut<span className="visually-hidden"> sesi {item.nama}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </main>
  );
}
```


### Halaman notifikasi

Halaman notifikasi menampilkan pemberitahuan dari yang terbaru. Contoh ini mengikuti screenshot "Notifications".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero.
3. Card berisi bilah alat: Segmented Control (Semua, Belum dibaca, Sebutan) di kiri, tombol "Tandai semua sudah dibaca" di kanan.
4. Activity Feed bentuk daftar. Setiap butir punya lambang bulat berwarna, judul, keterangan, dan waktu.

Aturan:

- Butir yang belum dibaca berlatar emas muda dan punya teks tersembunyi "Belum dibaca".
- Warna lambang mengikuti makna: merah untuk terlambat, jingga untuk tenggat dekat, abu-abu untuk laporan.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Kotak masuk</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="notifNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="notifNavBahasa" value="id" checked><span>ID</span></label>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <button type="button" class="xui-navbar-profile" aria-label="Menu akun Dewi Lestari" aria-expanded="false">
        <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span>
        <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </header>
  <main class="xui-page">
    <header class="xui-page-hero">
      <div class="xui-page-hero-main">
        <p class="xui-eyebrow mb-0">Kotak masuk</p>
        <h1 class="xui-page-hero-title">Notifikasi</h1>
        <p class="xui-page-hero-text">Semua pemberitahuan tentang tugas dan board Anda.</p>
      </div>
      <i class="bi bi-bell xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <section class="card xui-card">
      <div class="card-body vstack gap-4">
        <div class="xui-toolbar">
          <div class="xui-segmented" role="radiogroup" aria-label="Jenis notifikasi">
            <label class="xui-segmented-option"><input type="radio" name="notifJenis" value="semua" checked><span>Semua</span></label>
            <label class="xui-segmented-option"><input type="radio" name="notifJenis" value="belum"><span>Belum dibaca</span></label>
            <label class="xui-segmented-option"><input type="radio" name="notifJenis" value="sebutan"><span>Sebutan</span></label>
          </div>
          <div class="xui-toolbar-end">
            <button type="button" class="xui-button btn-text theme-secondary btn-sm"><i class="bi bi-check2-all" aria-hidden="true"></i><span>Tandai semua sudah dibaca</span></button>
          </div>
        </div>
        <ol class="xui-activity" aria-label="Notifikasi">
            <li>
              <a class="xui-activity-item xui-activity-item-unread" href="#notifTujuan">
                <span class="xui-activity-icon xui-activity-icon-danger" aria-hidden="true"><i class="bi bi-alarm"></i></span>
                <span class="xui-activity-body">
                  <span class="xui-activity-title"><span class="visually-hidden">Belum dibaca. </span>Ada 10 tugas terlambat</span>
                  <span class="xui-activity-text">Ambil router cadangan dari gudang, Perbarui daftar kontak pelanggan</span>
                  <time class="xui-activity-time">10 jam lalu</time>
                </span>
              </a>
            </li>
            <li>
              <a class="xui-activity-item" href="#notifTujuan">
                <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-journal-text"></i></span>
                <span class="xui-activity-body">
                  <span class="xui-activity-title">Laporan mingguan: Daily Task</span>
                  <span class="xui-activity-text">1 selesai, 2 terlambat, 1 macet</span>
                  <time class="xui-activity-time">6 hari lalu</time>
                </span>
              </a>
            </li>
            <li>
              <a class="xui-activity-item" href="#notifTujuan">
                <span class="xui-activity-icon xui-activity-icon-warning" aria-hidden="true"><i class="bi bi-calendar-event"></i></span>
                <span class="xui-activity-body">
                  <span class="xui-activity-title">"Susun ringkasan gangguan mingguan" jatuh tempo besok</span>
                  <span class="xui-activity-text">Daily Task</span>
                  <time class="xui-activity-time">6 hari lalu</time>
                </span>
              </a>
            </li>
        </ol>
      </div>
    </section>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { ActivityFeed, Button, Card, PageHero, SegmentedControl } from '@globalxtreme/dot-ui';
import type { ActivityItem } from '@globalxtreme/dot-ui';

type Notifikasi = ActivityItem & { sebutan: boolean };

const JENIS = [
  { value: 'semua', label: 'Semua' },
  { value: 'belum', label: 'Belum dibaca' },
  { value: 'sebutan', label: 'Sebutan' },
];

export function HalamanNotifikasi({ data, onTandaiSemua }: { data: Notifikasi[]; onTandaiSemua: () => void }) {
  const [jenis, setJenis] = useState('semua');
  const tampil = data.filter((item) => jenis === 'semua' || (jenis === 'belum' && item.unread) || (jenis === 'sebutan' && item.sebutan));

  return (
    <main className="xui-page">
      <PageHero eyebrow="Kotak masuk" title="Notifikasi" description="Semua pemberitahuan tentang tugas dan board Anda." icon="bell" />
      <Card>
        <div className="vstack gap-4">
          <div className="xui-toolbar">
            <SegmentedControl label="Jenis notifikasi" options={JENIS} value={jenis} onChange={setJenis} />
            <div className="xui-toolbar-end">
              <Button variant="ghost" size="sm" iconStart={<i className="bi bi-check2-all" aria-hidden="true" />} onClick={onTandaiSemua}>Tandai semua sudah dibaca</Button>
            </div>
          </div>
          <ActivityFeed label="Notifikasi" items={tampil} empty="Tidak ada notifikasi." />
        </div>
      </Card>
    </main>
  );
}
```


### Halaman log aktivitas

Halaman log aktivitas mencatat siapa melakukan apa dan kapan. Contoh ini mengikuti screenshot "System timeline".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero dengan pil keterangan (`span.xui-page-hero-pill`).
3. Card "Umpan kejadian" berisi Chip Filter jenis kejadian, kotak cari, dan Select jumlah baris.
4. Activity Feed bentuk kartu (`xui-activity-cards`). Kejadian dikelompokkan per tanggal dengan `li.xui-activity-group`.
5. Setiap kartu berisi lambang kotak, Badge jenis kejadian, waktu, pelaku, rincian di kotak abu-abu, dan kode kejadian huruf mono.
6. Pagination.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Log aktivitas</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="logNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="logNavBahasa" value="id" checked><span>ID</span></label>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <button type="button" class="xui-navbar-profile" aria-label="Menu akun Dewi Lestari" aria-expanded="false">
        <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span>
        <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </header>
  <main class="xui-page">
    <header class="xui-page-hero">
      <div class="xui-page-hero-main">
        <p class="xui-eyebrow mb-0">Log aktivitas</p>
        <h1 class="xui-page-hero-title">Linimasa sistem</h1>
        <p class="xui-page-hero-text">Semua kejadian penting di ruang kerja ini.</p>
        <div class="xui-page-hero-actions">
          <span class="xui-page-hero-pill">Pemilik · 917 entri</span>
        </div>
      </div>
      <i class="bi bi-clock-history xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <section class="card xui-card">
      <header class="card-header">
        <div class="min-w-0">
          <h2 class="xui-card-title">Umpan kejadian</h2>
          <p class="xui-card-subtitle">Kejadian terbaru ada di atas.</p>
        </div>
      </header>
      <div class="card-body vstack gap-4">
        <div class="xui-chip-group" role="group" aria-label="Jenis kejadian">
          <button type="button" class="chip xui-chip active" aria-pressed="true">Semua aktivitas</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Masuk / keluar</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Tugas</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Board</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Anggota</button>
          <button type="button" class="chip xui-chip" aria-pressed="false">Pengaturan</button>
        </div>
        <div class="xui-toolbar">
          <div class="form-field xui-field xui-toolbar-grow">
            <label for="logCari" class="form-label visually-hidden">Cari kejadian</label>
            <div class="xui-search">
              <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
              <input type="search" class="form-control xui-input xui-search-input" id="logCari" placeholder="Cari nama, email, atau kode kejadian">
              <span class="xui-search-end"></span>
            </div>
          </div>
          <div class="xui-toolbar-end">
            <span class="xui-menu-wrap">
              <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Baris per halaman: 50 baris">
                <span class="xui-select-value">50 baris</span>
                <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
              </button>
              <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Baris per halaman">
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>25 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>100 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              </div>
            </span>
          </div>
        </div>
        <ol class="xui-activity xui-activity-cards" aria-label="Log aktivitas">
          <li class="xui-activity-group" role="presentation">Sabtu, 12 Desember 2026</li>
          <li>
            <article class="xui-activity-card">
              <span class="xui-activity-icon xui-activity-icon-square xui-activity-icon-success" aria-hidden="true"><i class="bi bi-box-arrow-in-right"></i></span>
              <div class="xui-activity-body">
                <div class="xui-activity-card-head">
                  <span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Masuk</span>
                  <time class="xui-activity-time">4 menit lalu</time>
                </div>
                <div class="xui-activity-actor">
                  <span class="avatar xui-avatar" aria-hidden="true">DL</span>
                  <span><span class="xui-activity-actor-name">Dewi Lestari</span><span class="xui-activity-actor-text">dewi.lestari@contoh.co.id</span></span>
                </div>
                  <dl class="xui-activity-details">
                    <div><dt>Metode:</dt><dd>password</dd></div>
                    <div><dt>Email:</dt><dd>dewi.lestari@contoh.co.id</dd></div>
                  </dl>
                <p class="xui-activity-code"><code>auth.sign_in</code> · 192.168.65.1</p>
              </div>
            </article>
          </li>
          <li>
            <article class="xui-activity-card">
              <span class="xui-activity-icon xui-activity-icon-square" aria-hidden="true"><i class="bi bi-box-arrow-right"></i></span>
              <div class="xui-activity-body">
                <div class="xui-activity-card-head">
                  <span class="badge xui-badge xui-badge-pill badge-subtle theme-secondary">Keluar</span>
                  <time class="xui-activity-time">24 menit lalu</time>
                </div>
                <div class="xui-activity-actor">
                  <span class="avatar xui-avatar" aria-hidden="true">DL</span>
                  <span><span class="xui-activity-actor-name">Dewi Lestari</span><span class="xui-activity-actor-text">dewi.lestari@contoh.co.id</span></span>
                </div>
                <p class="xui-activity-code"><code>auth.sign_out</code> · 192.168.65.1</p>
              </div>
            </article>
          </li>
        </ol>
        <div class="xui-pagination-bar">
          <p class="xui-pagination-summary" role="status"><span>Menampilkan 1–2 dari 917</span><strong class="xui-pagination-page">Halaman 1 / 3</strong></p>
          <nav aria-label="Halaman log aktivitas">
            <ul class="pagination xui-pagination">
              <li class="page-item disabled"><button type="button" class="page-link xui-pagination-step" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i><span>Sebelumnya</span></button></li>
              <li class="page-item active"><button type="button" class="page-link" aria-label="Halaman 1" aria-current="page">1</button></li>
              <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 2">2</button></li>
              <li class="page-item"><button type="button" class="page-link" aria-label="Halaman 3">3</button></li>
              <li class="page-item"><button type="button" class="page-link xui-pagination-step"><span>Berikutnya</span><i class="bi bi-chevron-right" aria-hidden="true"></i></button></li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { ActivityFeed, Card, ChipFilter, PageHero, Pagination, SearchInput, Select } from '@globalxtreme/dot-ui';
import type { ActivityItem } from '@globalxtreme/dot-ui';

type Kejadian = ActivityItem & { jenis: string };

const JENIS = [
  { value: 'semua', label: 'Semua aktivitas' },
  { value: 'masuk', label: 'Masuk / keluar' },
  { value: 'tugas', label: 'Tugas' },
  { value: 'board', label: 'Board' },
  { value: 'anggota', label: 'Anggota' },
  { value: 'pengaturan', label: 'Pengaturan' },
];

const BARIS = ['25', '50', '100'].map((value) => ({ value, label: `${value} baris` }));

const CONTOH: Kejadian[] = [
  {
    id: 'e1',
    jenis: 'masuk',
    group: 'Sabtu, 12 Desember 2026',
    icon: 'box-arrow-in-right',
    tone: 'success',
    badge: 'Masuk',
    time: '4 menit lalu',
    dateTime: '2026-12-12T20:38:00+08:00',
    actor: 'Dewi Lestari',
    actorText: 'dewi.lestari@contoh.co.id',
    details: [{ label: 'Metode', value: 'password' }, { label: 'Email', value: 'dewi.lestari@contoh.co.id' }],
    code: 'auth.sign_in',
    codeText: '192.168.65.1',
  },
  {
    id: 'e2',
    jenis: 'masuk',
    group: 'Sabtu, 12 Desember 2026',
    icon: 'box-arrow-right',
    badge: 'Keluar',
    time: '24 menit lalu',
    dateTime: '2026-12-12T20:18:00+08:00',
    actor: 'Dewi Lestari',
    actorText: 'dewi.lestari@contoh.co.id',
    code: 'auth.sign_out',
    codeText: '192.168.65.1',
  },
];

export function HalamanLogAktivitas({ data = CONTOH, total = 917 }: { data?: Kejadian[]; total?: number }) {
  const [jenis, setJenis] = useState(['semua']);
  const [cari, setCari] = useState('');
  const [baris, setBaris] = useState('50');
  const [halaman, setHalaman] = useState(1);

  const kata = cari.trim().toLowerCase();
  const tampil = data.filter((item) => (jenis[0] === 'semua' || item.jenis === jenis[0]) && (kata === '' || `${item.actor ?? ''} ${item.actorText ?? ''} ${item.code ?? ''}`.toLowerCase().includes(kata)));

  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Log aktivitas"
        title="Linimasa sistem"
        description="Semua kejadian penting di ruang kerja ini."
        icon="clock-history"
        actions={<span className="xui-page-hero-pill">Pemilik · {total} entri</span>}
      />
      <Card title="Umpan kejadian" subtitle="Kejadian terbaru ada di atas.">
        <div className="vstack gap-4">
          <ChipFilter label="Jenis kejadian" multiple={false} options={JENIS} value={jenis} onChange={(nilai) => { setJenis(nilai.length > 0 ? nilai : ['semua']); setHalaman(1); }} />
          <div className="xui-toolbar">
            <SearchInput className="xui-toolbar-grow" label="Cari kejadian" placeholder="Cari nama, email, atau kode kejadian" value={cari} onChange={setCari} />
            <div className="xui-toolbar-end">
              <Select label="Baris per halaman" hideLabel options={BARIS} value={baris} onChange={setBaris} />
            </div>
          </div>
          <ActivityFeed label="Log aktivitas" variant="cards" items={tampil} empty="Tidak ada kejadian yang cocok." />
          <Pagination label="Halaman log aktivitas" page={halaman} pageCount={Math.max(1, Math.ceil(total / Number(baris)))} onChange={setHalaman} summary={`Menampilkan ${tampil.length} dari ${total}`} />
        </div>
      </Card>
    </main>
  );
}
```


### Halaman yang baru

Halaman ini menampilkan catatan rilis, yaitu daftar perubahan di setiap versi. Contoh ini mengikuti screenshot "What's new".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero dengan tombol "Bantuan dan panduan".
3. Satu Card untuk setiap versi. Versi terbaru di atas.
4. Kepala kartu `div.xui-release-head`: nomor versi, tanggal, dan jumlah perubahan di kanan (`span.xui-release-meta`).
5. Ringkasan satu kalimat.
6. Label bagian `p.xui-release-label` (Ditingkatkan, Diperbaiki, Baru) dengan ikon, lalu daftar `ul.xui-release-list`. Setiap butir diawali kalimat tebal.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Yang baru</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="baruNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="baruNavBahasa" value="id" checked><span>ID</span></label>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <button type="button" class="xui-navbar-profile" aria-label="Menu akun Dewi Lestari" aria-expanded="false">
        <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span>
        <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </header>
  <main class="xui-page">
    <header class="xui-page-hero">
      <div class="xui-page-hero-main">
        <p class="xui-eyebrow mb-0">Kabar terbaru</p>
        <h1 class="xui-page-hero-title">Yang baru</h1>
        <p class="xui-page-hero-text">Catatan perubahan di setiap versi aplikasi.</p>
        <div class="xui-page-hero-actions">
          <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-book" aria-hidden="true"></i><span>Bantuan dan panduan</span></button>
        </div>
      </div>
      <i class="bi bi-stars xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <section class="card xui-card">
      <div class="card-body vstack gap-4">
        <div class="xui-release-head">
          <h2 class="xui-card-title">Versi 2026.12.12.6</h2>
          <span class="xui-text-muted">12 Desember 2026</span>
          <span class="xui-release-meta">2 diperbaiki · 1 baru</span>
        </div>
        <p class="mb-0">Rilis ini merapikan board dan menambah ringkasan mingguan.</p>
        <p class="xui-release-label"><i class="bi bi-arrow-up-circle" aria-hidden="true"></i>Ditingkatkan</p>
        <ul class="xui-release-list">
          <li><strong>Board lebih cepat.</strong> Daftar tugas panjang kini dimuat bertahap. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
        <p class="xui-release-label"><i class="bi bi-wrench" aria-hidden="true"></i>Diperbaiki</p>
        <ul class="xui-release-list">
          <li><strong>Tenggat salah zona waktu.</strong> Tanggal kini mengikuti zona waktu profil. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
        <p class="xui-release-label"><i class="bi bi-plus-circle" aria-hidden="true"></i>Baru</p>
        <ul class="xui-release-list">
          <li><strong>Laporan mingguan.</strong> Ringkasan tugas dikirim setiap Senin pagi. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
      </div>
    </section>
    <section class="card xui-card">
      <div class="card-body vstack gap-4">
        <div class="xui-release-head">
          <h2 class="xui-card-title">Versi 2026.12.05.2</h2>
          <span class="xui-text-muted">5 Desember 2026</span>
          <span class="xui-release-meta">1 diperbaiki</span>
        </div>
        <p class="mb-0">Perbaikan kecil pada notifikasi.</p>
        <p class="xui-release-label"><i class="bi bi-wrench" aria-hidden="true"></i>Diperbaiki</p>
        <ul class="xui-release-list">
          <li><strong>Notifikasi ganda.</strong> Satu kejadian kini hanya mengirim satu notifikasi. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
      </div>
    </section>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { Button, Card, PageHero } from '@globalxtreme/dot-ui';

type Butir = { judul: string; isi: string; tautan?: string };
type Bagian = { jenis: 'ditingkatkan' | 'diperbaiki' | 'baru'; butir: Butir[] };
type Rilis = { versi: string; tanggal: string; ringkasan: string; bagian: Bagian[] };

const JENIS = {
  ditingkatkan: { label: 'Ditingkatkan', icon: 'arrow-up-circle' },
  diperbaiki: { label: 'Diperbaiki', icon: 'wrench' },
  baru: { label: 'Baru', icon: 'plus-circle' },
} as const;

export function HalamanYangBaru({ rilis }: { rilis: Rilis[] }) {
  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Kabar terbaru"
        title="Yang baru"
        description="Catatan perubahan di setiap versi aplikasi."
        icon="stars"
        actions={<Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-book" aria-hidden="true" />}>Bantuan dan panduan</Button>}
      />
      {rilis.map((item) => (
        <Card key={item.versi}>
          <div className="vstack gap-4">
            <div className="xui-release-head">
              <h2 className="xui-card-title">Versi {item.versi}</h2>
              <span className="xui-text-muted">{item.tanggal}</span>
              <span className="xui-release-meta">{item.bagian.map((bagian) => `${bagian.butir.length} ${JENIS[bagian.jenis].label.toLowerCase()}`).join(' · ')}</span>
            </div>
            <p className="mb-0">{item.ringkasan}</p>
            {item.bagian.map((bagian) => (
              <div key={bagian.jenis} className="vstack gap-2">
                <p className="xui-release-label"><i className={`bi bi-${JENIS[bagian.jenis].icon}`} aria-hidden="true" />{JENIS[bagian.jenis].label}</p>
                <ul className="xui-release-list">
                  {bagian.butir.map((butir) => (
                    <li key={butir.judul}>
                      <strong>{butir.judul}</strong> {butir.isi} {butir.tautan ? <a href={butir.tautan}>Baca di panduan</a> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </main>
  );
}
```


### Halaman panduan pengguna

Halaman panduan menampilkan dokumen panjang dengan daftar isi. Contoh ini mengikuti screenshot "User guideline".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero dengan pil keterangan versi dan tombol "Cetak / PDF".
3. Tata letak `div.xui-doc`: daftar isi di kiri, isi di kanan. Di layar di bawah 1024px keduanya menumpuk.
4. Daftar isi: Search Input, jumlah bagian, label kelompok `p.xui-doc-nav-label`, dan tautan `a.xui-doc-link`. Tautan aktif berlatar krem.
5. Isi: `div.xui-doc-content` berisi judul, paragraf, daftar, catatan krem (Alert varian `note`), dan Table.

Aturan:

- Tanda centang di tabel punya `aria-label`, supaya pembaca layar menyebut "Boleh".
- Satu catatan krem cukup untuk satu bagian. Terlalu banyak catatan membuat semuanya diabaikan.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Bantuan dan panduan</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="panduanNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="panduanNavBahasa" value="id" checked><span>ID</span></label>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <button type="button" class="xui-navbar-profile" aria-label="Menu akun Dewi Lestari" aria-expanded="false">
        <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span>
        <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </header>
  <main class="xui-page">
    <header class="xui-page-hero">
      <div class="xui-page-hero-main">
        <p class="xui-eyebrow mb-0">Dokumen</p>
        <h1 class="xui-page-hero-title">Panduan pengguna</h1>
        <p class="xui-page-hero-text">Cara memakai setiap bagian aplikasi, langkah demi langkah.</p>
        <div class="xui-page-hero-actions">
          <span class="xui-page-hero-pill">Versi 2026.12.12.6</span>
          <span class="xui-page-hero-pill">Diperbarui 12 Des 2026</span>
          <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-printer" aria-hidden="true"></i><span>Cetak / PDF</span></button>
        </div>
      </div>
      <i class="bi bi-journal-text xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <div class="xui-doc">
      <aside class="card xui-card xui-card-sm">
        <div class="card-body vstack gap-3">
          <div class="form-field xui-field">
            <label for="panduanCari" class="form-label visually-hidden">Cari di panduan</label>
            <div class="xui-search">
              <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
              <input type="search" class="form-control xui-input xui-search-input" id="panduanCari" placeholder="Cari di panduan">
              <span class="xui-search-end"></span>
            </div>
          </div>
          <p class="xui-text-muted fs-sm mb-0">38 bagian</p>
          <nav aria-label="Daftar isi panduan">
            <p class="xui-doc-nav-label">Mulai</p>
            <ul class="xui-doc-nav">
              <li><a class="xui-doc-link active" href="#panduanMasuk" aria-current="true">Masuk ke aplikasi</a></li>
              <li><a class="xui-doc-link" href="#panduanProfil">Mengatur profil</a></li>
            </ul>
            <p class="xui-doc-nav-label">Board</p>
            <ul class="xui-doc-nav">
              <li><a class="xui-doc-link" href="#panduanBoard">Membuat board</a></li>
              <li><a class="xui-doc-link" href="#panduanGeser">Menggeser tugas</a></li>
            </ul>
          </nav>
        </div>
      </aside>
      <article class="card xui-card">
        <div class="card-body xui-doc-content">
          <h2 id="panduanMasuk">Masuk ke aplikasi</h2>
          <p>Buka alamat aplikasi, lalu isi email atau username dan password Anda.</p>
          <ul>
            <li>Pakai akun kantor, bukan akun pribadi.</li>
            <li>Jika lupa password, tekan "Lupa password?" di atas kotak password.</li>
          </ul>
          <div class="alert xui-alert xui-alert-note" role="note">
            <i class="bi bi-lightbulb xui-alert-icon" aria-hidden="true"></i>
            <div class="xui-alert-content"><div class="xui-alert-text"><strong>Tips.</strong> Tombol "Masuk dengan GX Heart" memakai akun GX Anda tanpa mengetik password.</div></div>
          </div>
          <h3>Hak akses setiap role</h3>
          <div class="xui-table-wrap">
            <table class="table xui-table">
              <caption class="visually-hidden">Hak akses setiap role</caption>
              <thead>
                <tr><th scope="col">Aksi</th><th scope="col" class="text-center">Super Admin</th><th scope="col" class="text-center">Editor</th></tr>
              </thead>
              <tbody>
                <tr><td>Melihat board</td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td></tr>
                <tr><td>Menghapus board</td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td><td class="text-center"><span class="xui-text-muted">Tidak</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </article>
    </div>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Alert, Button, Card, PageHero, SearchInput } from '@globalxtreme/dot-ui';

type Bagian = { id: string; judul: string; kelompok: string; isi: ReactNode };

export function HalamanPanduan({ bagian, versi }: { bagian: Bagian[]; versi: string }) {
  const [cari, setCari] = useState('');
  const [aktif, setAktif] = useState(bagian[0]?.id ?? '');

  const kata = cari.trim().toLowerCase();
  const cocok = bagian.filter((item) => kata === '' || item.judul.toLowerCase().includes(kata));
  const kelompok = [...new Set(cocok.map((item) => item.kelompok))];
  const terbuka = bagian.find((item) => item.id === aktif);

  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Dokumen"
        title="Panduan pengguna"
        description="Cara memakai setiap bagian aplikasi, langkah demi langkah."
        icon="journal-text"
        actions={
          <>
            <span className="xui-page-hero-pill">Versi {versi}</span>
            <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-printer" aria-hidden="true" />} onClick={() => window.print()}>Cetak / PDF</Button>
          </>
        }
      />
      <div className="xui-doc">
        <Card padding="sm">
          <div className="vstack gap-3">
            <SearchInput label="Cari di panduan" placeholder="Cari di panduan" value={cari} onChange={setCari} />
            <p className="xui-text-muted fs-sm mb-0">{cocok.length} bagian</p>
            <nav aria-label="Daftar isi panduan">
              {kelompok.map((nama) => (
                <div key={nama}>
                  <p className="xui-doc-nav-label">{nama}</p>
                  <ul className="xui-doc-nav">
                    {cocok.filter((item) => item.kelompok === nama).map((item) => (
                      <li key={item.id}>
                        <a className={item.id === aktif ? 'xui-doc-link active' : 'xui-doc-link'} href={`#${item.id}`} aria-current={item.id === aktif ? 'true' : undefined} onClick={() => setAktif(item.id)}>{item.judul}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </Card>
        <Card>
          <div className="xui-doc-content">
            {terbuka ? (
              <>
                <h2 id={terbuka.id}>{terbuka.judul}</h2>
                {terbuka.isi}
              </>
            ) : (
              <Alert tone="note">Pilih satu bagian dari daftar isi.</Alert>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
```


### Halaman dashboard

Dashboard adalah halaman pertama setelah login. Isinya ringkasan angka, daftar yang butuh perhatian, dan aktivitas terbaru. Contoh di screenshot: halaman "My Work" dan "Reports".

Susunan dari atas ke bawah:

1. Kerangka aplikasi: Navbar di atas, Sidebar di kiri.
2. Page Hero berisi sapaan dan satu tombol utama.
3. Empat Stat Card dalam satu baris (`row g-4`). Di layar sedang menjadi dua per baris. Di layar kecil menjadi satu per baris.
4. Dua kolom: Card berisi Table di kiri (lebih lebar), Card berisi Activity Feed di kanan.

Aturan:

- Paling banyak empat Stat Card dalam satu baris. Angka lain masuk ke halaman laporan.
- Warna tren mengikuti arti, bukan arah. Tiket terbuka yang naik itu buruk, jadi warnanya merah.
- Setiap Card memuat datanya sendiri. Jika satu Card gagal, Card lain tetap tampil.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-button btn-text theme-secondary btn-icon lg:d-none" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <a class="navbar-brand" href="#dasborBeranda"><span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span><span>Project Connect</span></a>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-button btn-text theme-secondary btn-icon" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <span class="avatar xui-avatar" role="img" aria-label="Arbianto Mauday">AM</span>
    </div>
  </header>
  <div class="xui-shell-body">
    <aside class="xui-sidebar">
      <nav aria-label="Menu dashboard">
        <div class="xui-sidebar-group">
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link active" href="#dasborKerja" aria-current="page"><i class="bi bi-house" aria-hidden="true"></i><span class="xui-sidebar-label">My Work</span></a></li>
            <li><a class="xui-sidebar-link" href="#dasborNotif"><i class="bi bi-inbox" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span><span class="badge xui-badge theme-danger">3</span></a></li>
            <li><a class="xui-sidebar-link" href="#dasborLaporan"><i class="bi bi-bar-chart" aria-hidden="true"></i><span class="xui-sidebar-label">Laporan</span></a></li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Spaces</p>
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link" href="#dasborHarian"><i class="bi bi-kanban" aria-hidden="true"></i><span class="xui-sidebar-label">Daily Task</span></a></li>
            <li><a class="xui-sidebar-link" href="#dasborRilis"><i class="bi bi-rocket-takeoff" aria-hidden="true"></i><span class="xui-sidebar-label">Rilis Desember</span></a></li>
          </ul>
        </div>
      </nav>
    </aside>
    <main class="xui-page">
      <header class="xui-page-hero">
        <div class="xui-page-hero-main">
          <p class="xui-eyebrow mb-0">My Work</p>
          <h1 class="xui-page-hero-title">Selamat pagi, Arbianto</h1>
          <p class="xui-page-hero-text">Ada 5 tugas yang jatuh tempo hari ini di 2 board.</p>
          <div class="xui-page-hero-actions">
            <button type="button" class="xui-button xui-button-pill btn-solid theme-primary btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tugas baru</span></button>
          </div>
        </div>
        <i class="bi bi-house xui-page-hero-mark" aria-hidden="true"></i>
      </header>

      <div class="row g-4">
        <div class="col-12 md:col-6 xl:col-3">
          <section class="card xui-card xui-card-sm xui-stat-card">
            <div class="card-body">
              <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-list-task"></i></span>
              <div class="xui-stat-card-main">
                <p class="xui-stat-card-label">Tugas aktif</p>
                <p class="xui-stat-card-value">42</p>
                <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-secondary"><i class="bi bi-dash" aria-hidden="true"></i><span class="visually-hidden">tetap</span>0%</span><span>dibanding minggu lalu</span></div>
              </div>
            </div>
          </section>
        </div>
        <div class="col-12 md:col-6 xl:col-3">
          <section class="card xui-card xui-card-sm xui-stat-card">
            <div class="card-body">
              <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-calendar-event"></i></span>
              <div class="xui-stat-card-main">
                <p class="xui-stat-card-label">Jatuh tempo hari ini</p>
                <p class="xui-stat-card-value">5</p>
                <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-danger"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span class="visually-hidden">naik</span>2</span><span>dibanding kemarin</span></div>
              </div>
            </div>
          </section>
        </div>
        <div class="col-12 md:col-6 xl:col-3">
          <section class="card xui-card xui-card-sm xui-stat-card">
            <div class="card-body">
              <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-check2-circle"></i></span>
              <div class="xui-stat-card-main">
                <p class="xui-stat-card-label">Selesai tepat waktu</p>
                <p class="xui-stat-card-value">94%</p>
                <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-success"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span class="visually-hidden">naik</span>3%</span><span>dibanding minggu lalu</span></div>
              </div>
            </div>
          </section>
        </div>
        <div class="col-12 md:col-6 xl:col-3">
          <section class="card xui-card xui-card-sm xui-stat-card">
            <div class="card-body">
              <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
              <div class="xui-stat-card-main">
                <p class="xui-stat-card-label">Tugas berisiko</p>
                <p class="xui-stat-card-value">3</p>
                <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-success"><i class="bi bi-arrow-down-right" aria-hidden="true"></i><span class="visually-hidden">turun</span>1</span><span>dibanding minggu lalu</span></div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-12 xl:col-8">
          <section class="card xui-card">
            <header class="card-header">
              <div class="min-w-0">
                <h3 class="xui-card-title">Tugas berisiko</h3>
                <p class="xui-card-subtitle">Tugas yang lewat tenggat atau belum ada penanggung jawab.</p>
              </div>
              <div class="hstack gap-2 ms-auto"><a class="xui-button btn-outline theme-secondary btn-sm" href="#dasborSemuaTugas"><span>Lihat semua</span></a></div>
            </header>
            <div class="card-body">
              <div class="xui-table-wrap">
                <table class="table table-hover xui-table table-sm">
                  <caption class="visually-hidden">Tugas berisiko</caption>
                  <thead>
                    <tr><th scope="col">Tugas</th><th scope="col">Board</th><th scope="col">Tenggat</th><th scope="col">Status</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Perbaiki halaman login</td><td>Daily Task</td><td>12 Des 2026</td><td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-danger">Terlambat</span></td></tr>
                    <tr><td>Migrasi data pelanggan</td><td>Rilis Desember</td><td>13 Des 2026</td><td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-warning">Hari ini</span></td></tr>
                    <tr><td>Uji beban API tiket</td><td>Rilis Desember</td><td>15 Des 2026</td><td><span class="badge xui-badge xui-badge-pill xui-badge-dot badge-subtle theme-secondary">Belum ditugaskan</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
        <div class="col-12 xl:col-4">
          <section class="card xui-card">
            <header class="card-header"><h3 class="xui-card-title">Aktivitas terbaru</h3></header>
            <ol class="xui-activity" aria-label="Aktivitas terbaru">
              <li>
                <a class="xui-activity-item xui-activity-item-unread" href="#dasborAktivitasSatu">
                  <span class="avatar xui-avatar" aria-hidden="true">DL</span>
                  <span class="xui-activity-body">
                    <span class="xui-activity-text"><span class="visually-hidden">Belum dibaca. </span><strong>Dewi Lestari</strong> menugaskan "Perbaiki halaman login" kepada Anda.</span>
                    <time class="xui-activity-time" datetime="2026-12-13T09:30:00+08:00">10 menit lalu</time>
                  </span>
                </a>
              </li>
              <li>
                <a class="xui-activity-item" href="#dasborAktivitasDua">
                  <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-clock-history"></i></span>
                  <span class="xui-activity-body">
                    <span class="xui-activity-text">Tugas "Migrasi data pelanggan" jatuh tempo hari ini.</span>
                    <time class="xui-activity-time" datetime="2026-12-13T07:00:00+08:00">2 jam lalu</time>
                  </span>
                </a>
              </li>
              <li>
                <a class="xui-activity-item" href="#dasborAktivitasTiga">
                  <span class="avatar xui-avatar" aria-hidden="true">KA</span>
                  <span class="xui-activity-body">
                    <span class="xui-activity-text"><strong>Komang Adi</strong> menyelesaikan "Perbarui logo di footer".</span>
                    <time class="xui-activity-time" datetime="2026-12-12T16:00:00+08:00">Kemarin</time>
                  </span>
                </a>
              </li>
            </ol>
          </section>
        </div>
      </div>
    </main>
  </div>
</div>
```
PREVIEW

Kode React:

```tsx
import { ActivityFeed, Avatar, Badge, Button, Card, Logo, Navbar, PageHero, Sidebar, StatCard, Table } from '@globalxtreme/dot-ui';
import type { ActivityItem, BadgeTone, SidebarGroup, StatCardProps, TableColumn } from '@globalxtreme/dot-ui';

type TugasBerisiko = { id: string; judul: string; board: string; tenggat: string; status: string; tone: BadgeTone };

const MENU: SidebarGroup[] = [
  {
    id: 'utama',
    items: [
      { id: 'kerja', label: 'My Work', href: '/', icon: 'house', active: true },
      { id: 'notif', label: 'Notifikasi', href: '/notifikasi', icon: 'inbox', badge: <Badge tone="danger" appearance="solid">3</Badge> },
      { id: 'laporan', label: 'Laporan', href: '/laporan', icon: 'bar-chart' },
    ],
  },
  {
    id: 'spaces',
    heading: 'Spaces',
    items: [
      { id: 'harian', label: 'Daily Task', href: '/spaces/daily-task', icon: 'kanban' },
      { id: 'rilis', label: 'Rilis Desember', href: '/spaces/rilis-desember', icon: 'rocket-takeoff' },
    ],
  },
];

const KOLOM: TableColumn<TugasBerisiko>[] = [
  { key: 'judul', header: 'Tugas' },
  { key: 'board', header: 'Board' },
  { key: 'tenggat', header: 'Tenggat' },
  { key: 'status', header: 'Status', render: (tugas) => <Badge tone={tugas.tone} pill dot>{tugas.status}</Badge> },
];

export type HalamanDashboardProps = {
  nama: string;
  ringkasan: StatCardProps[];
  tugasBerisiko: TugasBerisiko[];
  aktivitas: ActivityItem[];
  memuat: boolean;
  galatTugas?: string;
  onTugasBaru: () => void;
  onBukaMenu: () => void;
};

export function HalamanDashboard({ nama, ringkasan, tugasBerisiko, aktivitas, memuat, galatTugas, onTugasBaru, onBukaMenu }: HalamanDashboardProps) {
  return (
    <div className="xui-shell">
      <Navbar
        brand="Project Connect"
        logo={<Logo variant="icon" decorative />}
        onMenuClick={onBukaMenu}
        actions={
          <>
            <button type="button" className="xui-button btn-text theme-secondary btn-icon" aria-label="Notifikasi, 3 belum dibaca">
              <i className="bi bi-bell" aria-hidden="true" />
            </button>
            <Avatar name={nama} />
          </>
        }
      />
      <div className="xui-shell-body">
        <Sidebar label="Menu dashboard" groups={MENU} loading={memuat} />
        <main className="xui-page">
          <PageHero
            eyebrow="My Work"
            title={`Selamat pagi, ${nama}`}
            description="Ada 5 tugas yang jatuh tempo hari ini di 2 board."
            actions={<Button iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />} onClick={onTugasBaru}>Tugas baru</Button>}
            loading={memuat}
          />
          <div className="row g-4">
            {ringkasan.map((kartu) => (
              <div key={kartu.label} className="col-12 md:col-6 xl:col-3">
                <StatCard {...kartu} loading={memuat} />
              </div>
            ))}
          </div>
          <div className="row g-4">
            <div className="col-12 xl:col-8">
              <Card title="Tugas berisiko" subtitle="Tugas yang lewat tenggat atau belum ada penanggung jawab.">
                <Table
                  caption="Tugas berisiko"
                  size="sm"
                  columns={KOLOM}
                  rows={tugasBerisiko}
                  rowKey={(tugas) => tugas.id}
                  loading={memuat}
                  error={galatTugas}
                  empty="Tidak ada tugas berisiko. Kerja bagus."
                />
              </Card>
            </div>
            <div className="col-12 xl:col-4">
              <Card title="Aktivitas terbaru">
                <ActivityFeed label="Aktivitas terbaru" items={aktivitas} loading={memuat} />
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
```

Contoh data untuk prop `ringkasan`:

```tsx
import type { StatCardProps } from '@globalxtreme/dot-ui';

export const RINGKASAN: StatCardProps[] = [
  { label: 'Tugas aktif', value: '42', icon: 'list-task', trend: { direction: 'flat', text: '0%' }, helper: 'dibanding minggu lalu' },
  { label: 'Jatuh tempo hari ini', value: '5', icon: 'calendar-event', trend: { direction: 'up', text: '2', tone: 'danger' }, helper: 'dibanding kemarin' },
  { label: 'Selesai tepat waktu', value: '94%', icon: 'check2-circle', trend: { direction: 'up', text: '3%', tone: 'success' }, helper: 'dibanding minggu lalu' },
  { label: 'Tugas berisiko', value: '3', icon: 'exclamation-triangle', trend: { direction: 'down', text: '1', tone: 'success' }, helper: 'dibanding minggu lalu' },
];
```


### Halaman form

Halaman form dipakai untuk membuat atau mengubah satu data. Contoh di screenshot: form profil pengguna dan form pengaturan board.

Susunan dari atas ke bawah:

1. Page Hero berisi judul dan keterangan singkat.
2. Alert jika seluruh form gagal disimpan.
3. Beberapa Card. Setiap Card berisi satu kelompok field dan punya judul.
4. Baris tombol `xui-form-actions`: tombol sekunder dulu, lalu tombol utama.
5. Card "zona berbahaya" paling bawah untuk aksi yang tidak bisa dibatalkan. Aksi ini selalu meminta konfirmasi lewat Modal.

Aturan:

- Lebar isi dibatasi dengan `xui-page-narrow` supaya baris tidak terlalu panjang.
- Field yang berpasangan boleh dua kolom (`row g-4` dan `md:col-6`). Field lain satu kolom.
- Tombol utama memakai kata kerja yang jelas, misalnya "Simpan perubahan". Jangan memakai "OK".
- Saat menyimpan, tombol utama memakai keadaan `loading`. Field tidak dikosongkan.

Kode HTML:

```html
<main class="xui-page xui-page-narrow">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Manajemen</p>
      <h1 class="xui-page-hero-title">Ubah pengguna</h1>
      <p class="xui-page-hero-text">Perubahan berlaku setelah Anda menekan "Simpan perubahan".</p>
    </div>
  </header>

  <form class="vstack gap-5" novalidate>
    <section class="card xui-card">
      <header class="card-header">
        <div class="min-w-0">
          <h3 class="xui-card-title">Data pribadi</h3>
          <p class="xui-card-subtitle">Nama dan kontak yang tampil di profil.</p>
        </div>
      </header>
      <div class="card-body">
        <div class="row g-4">
          <div class="col-12 md:col-6">
            <div class="form-field xui-field">
              <label for="formNamaDepan" class="form-label">Nama depan<span class="xui-field-required" aria-hidden="true"> *</span></label>
              <input type="text" class="form-control xui-input" id="formNamaDepan" value="Arbianto" autocomplete="given-name" required>
            </div>
          </div>
          <div class="col-12 md:col-6">
            <div class="form-field xui-field">
              <label for="formNamaBelakang" class="form-label">Nama belakang</label>
              <input type="text" class="form-control xui-input" id="formNamaBelakang" value="Mauday" autocomplete="family-name">
            </div>
          </div>
          <div class="col-12">
            <div class="form-field xui-field">
              <label for="formEmail" class="form-label">Email<span class="xui-field-required" aria-hidden="true"> *</span></label>
              <input type="email" class="form-control xui-input is-invalid" id="formEmail" value="arbianto@" autocomplete="email" required aria-invalid="true" aria-describedby="formEmailError">
              <div class="invalid-feedback d-block" id="formEmailError">Tulis email lengkap, misalnya nama@globalxtreme.net.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="card xui-card">
      <header class="card-header"><h3 class="xui-card-title">Akses</h3></header>
      <div class="card-body">
        <div class="vstack gap-4">
          <div class="form-field xui-field xui-select">
            <span class="form-label" id="formRoleLabel">Role<span class="xui-field-required" aria-hidden="true"> *</span></span>
            <span class="xui-menu-wrap xui-select-wrap">
              <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="formRoleLabel formRoleNilai">
                <span class="xui-select-value" id="formRoleNilai">Editor</span>
                <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
              </button>
              <div class="menu xui-menu xui-select-menu" role="listbox" aria-labelledby="formRoleLabel">
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Super Admin</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Editor</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Viewer</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              </div>
            </span>
            <div class="form-text">Role menentukan menu yang bisa dibuka.</div>
          </div>
          <fieldset class="form-group xui-field xui-radio">
            <legend class="form-label">Status akun</legend>
            <div class="vstack gap-3">
              <div class="form-field">
                <input type="radio" class="radio" id="formStatusAktif" name="formStatus" value="aktif" checked>
                <div class="form-field-content">
                  <label for="formStatusAktif">Aktif</label>
                  <small class="form-text">Bisa masuk ke aplikasi.</small>
                </div>
              </div>
              <div class="form-field">
                <input type="radio" class="radio" id="formStatusNonaktif" name="formStatus" value="nonaktif">
                <div class="form-field-content">
                  <label for="formStatusNonaktif">Nonaktif</label>
                  <small class="form-text">Diblokir sampai diaktifkan lagi.</small>
                </div>
              </div>
            </div>
          </fieldset>
          <div class="form-field xui-field xui-switch">
            <div class="switch"><input type="checkbox" role="switch" id="formNotif" checked></div>
            <div class="form-field-content">
              <label for="formNotif">Kirim ringkasan mingguan</label>
              <small class="form-text">Dikirim setiap Senin pagi ke email pengguna.</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="card xui-card">
      <header class="card-header"><h3 class="xui-card-title">Tampilan awal</h3></header>
      <div class="card-body">
        <fieldset class="xui-choice-group xui-field xui-choice-group-2">
          <legend>Tampilan board saat pertama dibuka</legend>
          <label class="xui-choice-card">
            <input type="radio" name="formTampilan" value="tabel" checked>
            <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-table"></i></span>
            <span class="xui-choice-card-body">
              <span class="xui-choice-card-title">Tabel</span>
              <span class="xui-choice-card-text">Daftar tugas dalam baris dan kolom.</span>
            </span>
            <i class="bi bi-check-circle-fill xui-choice-card-check" aria-hidden="true"></i>
          </label>
          <label class="xui-choice-card">
            <input type="radio" name="formTampilan" value="kanban">
            <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-kanban"></i></span>
            <span class="xui-choice-card-body">
              <span class="xui-choice-card-title">Kanban</span>
              <span class="xui-choice-card-text">Kartu tugas yang digeser antar kolom status.</span>
            </span>
            <i class="bi bi-check-circle-fill xui-choice-card-check" aria-hidden="true"></i>
          </label>
        </fieldset>
      </div>
    </section>

    <div class="xui-form-actions">
      <button type="button" class="xui-button btn-outline theme-secondary"><span>Batal</span></button>
      <button type="submit" class="xui-button btn-solid theme-primary"><span>Simpan perubahan</span></button>
    </div>
  </form>

  <section class="card xui-card xui-card-error">
    <header class="card-header">
      <div class="min-w-0">
        <h3 class="xui-card-title">Zona berbahaya</h3>
      </div>
      <div class="hstack gap-2 ms-auto">
        <button type="button" class="xui-button btn-outline theme-danger" data-bs-toggle="dialog" data-bs-target="#formModalHapus"><span>Hapus pengguna</span></button>
      </div>
    </header>
    <div class="card-body">
      <p class="mb-0">Menghapus pengguna juga menghapus semua tugas miliknya. Tindakan ini tidak bisa dibatalkan.</p>
    </div>
  </section>

  <dialog class="dialog dialog-sm xui-modal" id="formModalHapus" aria-labelledby="formModalHapusJudul">
    <div class="dialog-header">
      <h2 class="dialog-title" id="formModalHapusJudul">Hapus Arbianto Mauday?</h2>
      <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Tutup"></button>
    </div>
    <div class="dialog-body">
      <p class="mb-0">Akun dan 24 tugas miliknya ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
    </div>
    <div class="dialog-footer">
      <button type="button" class="xui-button btn-outline theme-secondary" data-bs-dismiss="dialog"><span>Batal</span></button>
      <button type="button" class="xui-button btn-solid theme-danger"><span>Hapus pengguna</span></button>
    </div>
  </dialog>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Card, ChoiceCard, Input, Modal, PageHero, Radio, Select, Switch } from '@globalxtreme/dot-ui';

export type DataPengguna = {
  namaDepan: string;
  namaBelakang: string;
  email: string;
  role: string;
  status: string;
  ringkasanMingguan: boolean;
  tampilan: string;
};

export type HalamanFormProps = {
  awal: DataPengguna;
  onSimpan: (data: DataPengguna) => Promise<void>;
  onHapus: () => Promise<void>;
  onBatal: () => void;
};

export function HalamanForm({ awal, onSimpan, onHapus, onBatal }: HalamanFormProps) {
  const [data, setData] = useState<DataPengguna>(awal);
  const [galatEmail, setGalatEmail] = useState('');
  const [galatForm, setGalatForm] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);
  const [modalHapus, setModalHapus] = useState(false);
  const [menghapus, setMenghapus] = useState(false);

  const ubah = <K extends keyof DataPengguna>(kunci: K, nilai: DataPengguna[K]) => setData((lama) => ({ ...lama, [kunci]: nilai }));

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      setGalatEmail('Tulis email lengkap, misalnya nama@globalxtreme.net.');
      return;
    }
    setGalatEmail('');
    setGalatForm('');
    setMenyimpan(true);
    try {
      await onSimpan(data);
    } catch {
      setGalatForm('Perubahan gagal disimpan. Periksa koneksi, lalu coba lagi.');
    } finally {
      setMenyimpan(false);
    }
  };

  const hapus = async () => {
    setMenghapus(true);
    try {
      await onHapus();
      setModalHapus(false);
    } finally {
      setMenghapus(false);
    }
  };

  return (
    <main className="xui-page xui-page-narrow">
      <PageHero eyebrow="Manajemen" title="Ubah pengguna" description={'Perubahan berlaku setelah Anda menekan "Simpan perubahan".'} />
      {galatForm ? <Alert tone="danger">{galatForm}</Alert> : null}

      <form className="vstack gap-5" noValidate onSubmit={kirim}>
        <Card title="Data pribadi" subtitle="Nama dan kontak yang tampil di profil.">
          <div className="row g-4">
            <div className="col-12 md:col-6">
              <Input label="Nama depan" required autoComplete="given-name" value={data.namaDepan} onChange={(event) => ubah('namaDepan', event.target.value)} />
            </div>
            <div className="col-12 md:col-6">
              <Input label="Nama belakang" autoComplete="family-name" value={data.namaBelakang} onChange={(event) => ubah('namaBelakang', event.target.value)} />
            </div>
            <div className="col-12">
              <Input label="Email" type="email" required autoComplete="email" value={data.email} error={galatEmail || undefined} onChange={(event) => ubah('email', event.target.value)} />
            </div>
          </div>
        </Card>

        <Card title="Akses">
          <div className="vstack gap-4">
            <Select
              label="Role"
              required
              placeholder="Pilih role"
              hint="Role menentukan menu yang bisa dibuka."
              options={[
                { value: 'super-admin', label: 'Super Admin' },
                { value: 'editor', label: 'Editor' },
                { value: 'viewer', label: 'Viewer' },
              ]}
              value={data.role}
              onChange={(nilai) => ubah('role', nilai)}
            />
            <Radio
              label="Status akun"
              name="status"
              value={data.status}
              onChange={(nilai) => ubah('status', nilai)}
              options={[
                { value: 'aktif', label: 'Aktif', description: 'Bisa masuk ke aplikasi.' },
                { value: 'nonaktif', label: 'Nonaktif', description: 'Diblokir sampai diaktifkan lagi.' },
              ]}
            />
            <Switch
              label="Kirim ringkasan mingguan"
              description="Dikirim setiap Senin pagi ke email pengguna."
              checked={data.ringkasanMingguan}
              onChange={(event) => ubah('ringkasanMingguan', event.target.checked)}
            />
          </div>
        </Card>

        <Card title="Tampilan awal">
          <ChoiceCard
            label="Tampilan board saat pertama dibuka"
            value={data.tampilan}
            onChange={(nilai) => ubah('tampilan', nilai)}
            options={[
              { value: 'tabel', title: 'Tabel', description: 'Daftar tugas dalam baris dan kolom.', icon: 'table' },
              { value: 'kanban', title: 'Kanban', description: 'Kartu tugas yang digeser antar kolom status.', icon: 'kanban' },
            ]}
          />
        </Card>

        <div className="xui-form-actions">
          <Button variant="secondary" onClick={onBatal}>Batal</Button>
          <Button type="submit" loading={menyimpan}>Simpan perubahan</Button>
        </div>
      </form>

      <Card
        className="xui-card-error"
        title="Zona berbahaya"
        actions={<Button variant="danger-outline" onClick={() => setModalHapus(true)}>Hapus pengguna</Button>}
      >
        <p className="mb-0">Menghapus pengguna juga menghapus semua tugas miliknya. Tindakan ini tidak bisa dibatalkan.</p>
      </Card>

      <Modal
        open={modalHapus}
        onClose={() => setModalHapus(false)}
        size="sm"
        title={`Hapus ${data.namaDepan} ${data.namaBelakang}?`}
        loading={menghapus}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalHapus(false)} disabled={menghapus}>Batal</Button>
            <Button variant="danger" onClick={hapus} loading={menghapus}>Hapus pengguna</Button>
          </>
        }
      >
        <p className="mb-0">Akun dan tugas miliknya ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
      </Modal>
    </main>
  );
}
```

## 7. Template Admin

### Apa itu Template Admin

Template Admin adalah aplikasi admin utuh yang siap dijalankan, mirip template admin populer seperti AdminLTE. Bedanya, semua tampilannya memakai komponen dan token DoT UI. Template ini cocok untuk memulai panel admin, helpdesk, atau back office baru.

Isi template:

| Bagian | Isi |
| --- | --- |
| Kerangka | Komponen Admin Layout: menu samping setinggi layar, bilah atas, jejak lokasi (Breadcrumb), isi, dan kaki halaman. |
| Menu | Menu bertingkat satu level. Tombol menu meringkas menu menjadi ikon saja di layar lebar, dan membuka Drawer di layar kecil. Pilihan ringkas disimpan di browser. |
| Bilah atas | Kotak cari, muat ulang, pilihan bahasa, mode gelap, notifikasi, dan menu profil dengan tombol keluar. |
| Halaman | Login, dasbor, notifikasi, kotak masuk tiket, analitik, board, log aktivitas, daftar pengguna, ubah pengguna, pengaturan, profil, yang baru, panduan, dan halaman "tidak ditemukan". |
| Router | Router hash sederhana di `src/router.ts`. Alamat halaman ditulis setelah `#`, misalnya `#/pengguna`. Tidak butuh pengaturan server. |

Template ini memakai dua komponen yang dibuat khusus untuknya: Admin Layout dan Breadcrumb. Keduanya juga bisa dipakai sendiri. Spec lengkapnya ada di bagian Komponen.

### Coba langsung

Pratinjau di bawah adalah halaman dasbor dari template, lengkap dengan kerangkanya. Coba hal berikut:

1. Tekan tombol menu (ikon tiga garis) di kiri bilah atas. Menu samping menjadi ikon saja. Tekan sekali lagi untuk melebarkannya.
2. Tekan "Tiket" atau "Akun dan sistem" di menu untuk membuka dan menutup submenu.
3. Tekan tombol "Mode gelap" di kanan atas dokumen ini untuk melihat versi gelapnya.

Tab HTML berisi susunan yang sama persis dengan pratinjau, ditambah sedikit JavaScript untuk tombol ringkas. Tab React berisi kode yang menghasilkan tampilan ini dengan komponen Admin Layout. Di versi React, tombol menu di layar kecil juga membuka menu dari samping (Drawer).

<!-- tabs:mulai -->
```html
<div class="xui-admin xui-preview-short">
  <div class="xui-admin-aside">
    <a class="xui-admin-brand" href="#templateAdmin-beranda"><span class="xui-logo xui-logo-icon" aria-hidden="true"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span><span class="xui-admin-brand-name">Project Connect</span></a>
    <aside class="xui-sidebar">
      <nav aria-label="Menu utama">
        <div class="xui-sidebar-group">
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link active" href="#templateAdmin-beranda" aria-current="page"><i class="bi bi-speedometer2" aria-hidden="true"></i><span class="xui-sidebar-label">Dasbor</span></a></li>
            <li><a class="xui-sidebar-link" href="#templateAdmin-notifikasi"><i class="bi bi-bell" aria-hidden="true"></i><span class="xui-sidebar-label">Notifikasi</span><span class="badge xui-badge theme-danger">3</span></a></li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Kerja</p>
          <ul class="xui-sidebar-list">
            <li>
              <details class="xui-sidebar-sub" open>
                <summary class="xui-sidebar-link"><i class="bi bi-ticket-perforated" aria-hidden="true"></i><span class="xui-sidebar-label">Tiket</span><i class="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true"></i></summary>
                <ul class="xui-sidebar-sublist">
                  <li><a class="xui-sidebar-link" href="#templateAdmin-tiket"><span class="xui-sidebar-label">Kotak masuk</span></a></li>
                  <li><a class="xui-sidebar-link" href="#templateAdmin-analitik"><span class="xui-sidebar-label">Analitik</span></a></li>
                </ul>
              </details>
            </li>
            <li><a class="xui-sidebar-link" href="#templateAdmin-board"><i class="bi bi-kanban" aria-hidden="true"></i><span class="xui-sidebar-label">Daily Task</span></a></li>
            <li><a class="xui-sidebar-link" href="#templateAdmin-log-aktivitas"><i class="bi bi-clock-history" aria-hidden="true"></i><span class="xui-sidebar-label">Log aktivitas</span></a></li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Manajemen</p>
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link" href="#templateAdmin-pengguna"><i class="bi bi-people" aria-hidden="true"></i><span class="xui-sidebar-label">Pengguna</span></a></li>
            <li>
              <details class="xui-sidebar-sub">
                <summary class="xui-sidebar-link"><i class="bi bi-gear" aria-hidden="true"></i><span class="xui-sidebar-label">Akun dan sistem</span><i class="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true"></i></summary>
                <ul class="xui-sidebar-sublist">
                  <li><a class="xui-sidebar-link" href="#templateAdmin-profil"><span class="xui-sidebar-label">Profil saya</span></a></li>
                  <li><a class="xui-sidebar-link" href="#templateAdmin-pengaturan"><span class="xui-sidebar-label">Pengaturan sistem</span></a></li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
        <div class="xui-sidebar-group">
          <p class="xui-sidebar-heading">Bantuan</p>
          <ul class="xui-sidebar-list">
            <li><a class="xui-sidebar-link" href="#templateAdmin-yang-baru"><i class="bi bi-stars" aria-hidden="true"></i><span class="xui-sidebar-label">Yang baru</span></a></li>
            <li><a class="xui-sidebar-link" href="#templateAdmin-panduan"><i class="bi bi-journal-text" aria-hidden="true"></i><span class="xui-sidebar-label">Panduan pengguna</span></a></li>
          </ul>
        </div>
      </nav>
    </aside>
  </div>
  <div class="xui-admin-main">
    <header class="navbar xui-navbar xui-admin-topbar">
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ringkas menu" aria-expanded="true" data-xui-admin-toggle><i class="bi bi-list" aria-hidden="true"></i></button>
      <p class="xui-navbar-title">Dasbor</p>
      <div class="xui-navbar-actions">
        <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas ⌘K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
        <button type="button" class="xui-icon-button xui-icon-button-primary xui-icon-button-md" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
        <div class="xui-segmented-wrap">
          <div class="xui-segmented-row">
            <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa"><label class="xui-segmented-option"><input type="radio" value="en" name="templateBahasa"><span>EN</span></label><label class="xui-segmented-option"><input type="radio" value="id" checked name="templateBahasa"><span>ID</span></label></div>
          </div>
        </div>
        <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
        <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <span class="xui-menu-wrap"><button type="button" class="xui-navbar-profile" data-bs-toggle="menu" aria-expanded="false" aria-label="Menu akun Dewi Lestari"><span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span><span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span><i class="bi bi-chevron-down" aria-hidden="true"></i></button><div class="menu xui-menu xui-profile-menu" aria-label="Menu akun"><div class="xui-profile-menu-head"><span class="avatar xui-avatar xui-avatar-lg xui-profile-menu-avatar" aria-hidden="true">DL</span><div class="xui-profile-menu-who"><p class="xui-profile-menu-name">Dewi Lestari</p><p class="xui-profile-menu-email">dewi.lestari@contoh.co.id</p></div></div><div class="xui-profile-menu-list"><a class="xui-profile-menu-item" href="#templateAdmin-profil"><span class="xui-profile-menu-icon" aria-hidden="true"><i class="bi bi-person"></i></span><span class="xui-profile-menu-item-body"><span class="xui-profile-menu-title">Profil saya</span></span></a><a class="xui-profile-menu-item" href="#templateAdmin-pengaturan"><span class="xui-profile-menu-icon" aria-hidden="true"><i class="bi bi-gear"></i></span><span class="xui-profile-menu-item-body"><span class="xui-profile-menu-title">Pengaturan</span></span></a></div><div class="xui-profile-menu-foot"><button type="button" class="xui-profile-menu-signout"><i class="bi bi-box-arrow-right" aria-hidden="true"></i><span>Keluar</span></button><span>Versi 2026.12.12.6</span></div></div></span>
      </div>
    </header>
    <div class="xui-admin-content">
      <div class="xui-admin-crumbs">
        <nav aria-label="Lokasi halaman" class="xui-breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a class="breadcrumb-link" href="#templateAdmin-beranda"><i class="bi bi-house" aria-hidden="true"></i><span>Beranda</span></a></li>
            <li class="breadcrumb-divider" aria-hidden="true">
            </li>
            <li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-link active"><span>Dasbor</span></span></li>
          </ol>
        </nav>
      </div>
      <main class="xui-page">
        <header class="xui-page-hero">
          <div class="xui-page-hero-main">
            <p class="xui-eyebrow mb-0">Dasbor</p>
            <h1 class="xui-page-hero-title">Selamat pagi, Dewi Lestari</h1>
            <p class="xui-page-hero-text">Ringkasan tiket dan tugas tim hari ini.</p>
            <div class="xui-page-hero-actions">
              <button type="button" class="xui-button btn-solid theme-primary"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Buka kotak masuk</span></button>
            </div>
          </div>
        <i class="bi bi-speedometer2 xui-page-hero-mark" aria-hidden="true"></i>
        </header>
        <div class="row g-4">
          <div class="col-12 md:col-6 xl:col-3">
            <section class="card xui-card xui-card-sm xui-stat-card">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-ticket-perforated"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Tiket terbuka</p>
                  <p class="xui-stat-card-value">128</p>
                  <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-danger"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span class="visually-hidden">naik</span>12</span><span>dibanding kemarin</span></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 md:col-6 xl:col-3">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-success">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-check2-circle"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Selesai hari ini</p>
                  <p class="xui-stat-card-value">46</p>
                  <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-success"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span class="visually-hidden">naik</span>8%</span><span>dibanding kemarin</span></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 md:col-6 xl:col-3">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-info">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-stopwatch"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Respons pertama</p>
                  <p class="xui-stat-card-value">3m</p>
                  <div class="xui-stat-card-foot"><span class="badge xui-badge badge-subtle theme-success"><i class="bi bi-arrow-down-right" aria-hidden="true"></i><span class="visually-hidden">turun</span>30d</span><span>rata-rata hari ini</span></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 md:col-6 xl:col-3">
            <section class="card xui-card xui-card-sm xui-stat-card xui-stat-card-danger">
              <div class="card-body">
                <span class="xui-stat-card-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
                <div class="xui-stat-card-main">
                  <p class="xui-stat-card-label">Perlu tindak lanjut</p>
                  <p class="xui-stat-card-value">6</p>
                  <div class="xui-stat-card-foot"><span>belum diperiksa setelah H+1</span></div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-12 xl:col-8">
            <section class="card xui-card xui-chart-card">
              <header class="card-header">
                <div class="min-w-0">
                  <h3 class="xui-card-title">Tiket masuk per hari</h3>
                  <p class="xui-card-subtitle">7 hari terakhir</p>
                </div>
              </header>
              <div class="card-body vstack gap-4">
                <ul class="xui-chart xui-chart-columns">
                  <li class="xui-chart-item" style="--_bar: 65.625%;"><span class="xui-chart-label">Sen</span><span class="xui-chart-value">42</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 90.625%;"><span class="xui-chart-label">Sel</span><span class="xui-chart-value">58</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 57.8125%;"><span class="xui-chart-label">Rab</span><span class="xui-chart-value">37</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 100%;"><span class="xui-chart-label">Kam</span><span class="xui-chart-value">64</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 79.6875%;"><span class="xui-chart-label">Jum</span><span class="xui-chart-value">51</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 34.375%;"><span class="xui-chart-label">Sab</span><span class="xui-chart-value">22</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                  <li class="xui-chart-item" style="--_bar: 28.125%;"><span class="xui-chart-label">Min</span><span class="xui-chart-value">18</span><span class="xui-chart-track" aria-hidden="true"><span class="xui-chart-bar"></span></span></li>
                </ul>
                <p class="xui-chart-summary">Total 292 tiket, naik 9% dari minggu lalu.</p>
              </div>
            </section>
          </div>
          <div class="col-12 xl:col-4">
            <section class="card xui-card">
              <header class="card-header">
                <div class="min-w-0">
                  <h3 class="xui-card-title">Aktivitas terbaru</h3>
                </div>
              </header>
              <div class="card-body" id="templateBahasaEn">
                <ol class="xui-activity" aria-label="Aktivitas terbaru">
                  <li>
                    <div class="xui-activity-item"><span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">HR</span><span class="xui-activity-body"><span class="xui-activity-text">Hisyam memindahkan "Ambil router cadangan" ke Dikerjakan.</span><time class="xui-activity-time">5 menit lalu</time></span></div>
                  </li>
                  <li>
                    <div class="xui-activity-item"><span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span><span class="xui-activity-body"><span class="xui-activity-text">Dewi menutup tiket CS-20261212-0007.</span><time class="xui-activity-time">24 menit lalu</time></span></div>
                  </li>
                  <li>
                    <div class="xui-activity-item"><span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">AA</span><span class="xui-activity-body"><span class="xui-activity-text">Abdillah menambah pengguna baru.</span><time class="xui-activity-time">1 jam lalu</time></span></div>
                  </li>
                </ol>
              </div>
            </section>
          </div>
        </div>
        <section class="card xui-card">
          <header class="card-header">
            <div class="min-w-0">
              <h3 class="xui-card-title">Tugas berisiko</h3>
              <p class="xui-card-subtitle">Tugas yang lewat tenggat atau macet.</p>
            </div>
          </header>
          <div class="card-body" id="templateBahasaId">
            <div class="xui-table-wrap">
              <table class="table table-hover xui-table table-sm">
                <caption class="visually-hidden">Tugas berisiko</caption>
                <thead>
                  <tr>
                    <th scope="col" class="">Tugas</th>
                    <th scope="col" class="">Board</th>
                    <th scope="col" class="">Tenggat</th>
                    <th scope="col" class="">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td class="">Konfirmasi survei lokasi Denpasar</td>
                    <td class="">Daily Task</td>
                    <td class="">5 Des</td>
                    <td class=""><span class="badge xui-badge badge-subtle theme-danger xui-badge-pill xui-badge-dot">Macet</span></td>
                  </tr>
                  <tr class="">
                    <td class="">Ambil router cadangan dari gudang</td>
                    <td class="">Daily Task</td>
                    <td class="">5 Des</td>
                    <td class=""><span class="badge xui-badge badge-subtle theme-warning xui-badge-pill xui-badge-dot">Dikerjakan</span></td>
                  </tr>
                  <tr class="">
                    <td class="">Perbarui daftar kontak pelanggan</td>
                    <td class="">Rilis Desember</td>
                    <td class="">7 Des</td>
                    <td class=""><span class="badge xui-badge badge-subtle theme-secondary xui-badge-pill xui-badge-dot">Belum mulai</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
    <footer class="xui-admin-footer">
      <div>© 2026 GlobalXtreme</div>
      <div class="xui-admin-footer-end">Versi 2026.12.12.6</div>
    </footer>
  </div>
</div>
<script>
  // Tombol menu: meringkas menu samping menjadi ikon saja, lalu melebarkannya lagi.
  document.addEventListener('click', function (event) {
    var tombol = event.target.closest('[data-xui-admin-toggle]');
    if (!tombol) return;
    var admin = tombol.closest('.xui-admin');
    var ringkas = admin.classList.toggle('xui-admin-collapsed');
    admin.querySelector('.xui-admin-aside .xui-sidebar').classList.toggle('xui-sidebar-rail', ringkas);
    tombol.setAttribute('aria-expanded', String(!ringkas));
    tombol.setAttribute('aria-label', ringkas ? 'Lebarkan menu' : 'Ringkas menu');
  });
</script>
```

```tsx
import { AdminLayout, Badge, IconButton, Logo, Avatar } from '@globalxtreme/dot-ui';
import type { SidebarGroup } from '@globalxtreme/dot-ui';
import { HalamanDasbor } from './views/Dasbor';

const MENU: SidebarGroup[] = [
  {
    id: 'utama',
    items: [
      { id: 'dasbor', label: 'Dasbor', href: '#/', icon: 'speedometer2', active: true },
      { id: 'notifikasi', label: 'Notifikasi', href: '#/notifikasi', icon: 'bell', badge: <Badge tone="danger" appearance="solid">3</Badge> },
    ],
  },
  {
    id: 'kerja',
    heading: 'Kerja',
    items: [
      {
        id: 'tiket',
        label: 'Tiket',
        icon: 'ticket-perforated',
        defaultOpen: true,
        children: [
          { id: 'tiket-kotak', label: 'Kotak masuk', href: '#/tiket' },
          { id: 'tiket-analitik', label: 'Analitik', href: '#/analitik' },
        ],
      },
      { id: 'board', label: 'Daily Task', href: '#/board', icon: 'kanban' },
      { id: 'log', label: 'Log aktivitas', href: '#/log-aktivitas', icon: 'clock-history' },
    ],
  },
  {
    id: 'manajemen',
    heading: 'Manajemen',
    items: [
      { id: 'pengguna', label: 'Pengguna', href: '#/pengguna', icon: 'people' },
      {
        id: 'akun',
        label: 'Akun dan sistem',
        icon: 'gear',
        children: [
          { id: 'profil', label: 'Profil saya', href: '#/profil' },
          { id: 'pengaturan', label: 'Pengaturan sistem', href: '#/pengaturan' },
        ],
      },
    ],
  },
];

export function AplikasiAdmin() {
  return (
    <AdminLayout
      brand="Project Connect"
      logo={<Logo variant="icon" decorative />}
      title="Dasbor"
      breadcrumb={[{ label: 'Beranda', href: '#/', icon: 'house' }, { label: 'Dasbor' }]}
      menu={MENU}
      actions={
        <>
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon="bell" />
          <Avatar name="Dewi Lestari" size="sm" />
        </>
      }
      footer="© 2026 GlobalXtreme"
      footerEnd="Versi 2026.12.12.6"
    >
      <HalamanDasbor />
    </AdminLayout>
  );
}
```
<!-- tabs:selesai -->

### Susunan folder

Template ada di folder `templates/admin` di repo DoT UI. Susunannya:

```text
templates/admin/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/favicon.svg
└── src/
    ├── main.tsx        # memuat CSS Bootstrap, ikon, DoT UI, lalu App
    ├── App.tsx         # login, Admin Layout, dan isi bilah atas
    ├── router.ts       # router hash
    ├── routes.tsx      # daftar halaman: alamat, judul, jejak lokasi
    ├── menu.tsx        # isi menu samping
    ├── data.tsx        # data contoh, ganti dengan data dari API
    ├── pages/          # halaman contoh, dibangkitkan dari content/pages
    └── views/          # dasbor dan halaman "tidak ditemukan"
```

### Membuat proyek baru

Dari repo DoT UI:

1. Bangun paket dan dokumen supaya halaman template terbaru:

```bash
npm run docs:build
```

2. Buat proyek baru. Ganti `../helpdesk-admin` dengan folder tujuan:

```bash
npm run admin:new ../helpdesk-admin
```

3. Masuk ke folder itu, pasang paket, pasang skill, lalu jalankan:

```bash
cd ../helpdesk-admin
npm install
node node_modules/@globalxtreme/dot-ui/scripts/install-skill.mjs
npm run dev
```

4. Buka alamat yang tampil di terminal, biasanya http://localhost:5173. Isi username dan password apa saja untuk masuk.

Dari luar repo DoT UI, setelah paket bisa diunduh dari registry npm tim, langkah 2 diganti dengan:

```bash
npm exec --package=@globalxtreme/dot-ui -- dot-ui-admin helpdesk-admin
```

Untuk mencoba template tanpa membuat proyek, jalankan `npm run admin:dev` di repo DoT UI. Perintah ini memakai kode sumber DoT UI langsung.

### Menambah halaman

1. Buat file baru di `src/views/`, misalnya `src/views/Laporan.tsx`. Isinya satu komponen yang mengembalikan `main.xui-page`:

```tsx
import { Card, PageHero } from '@globalxtreme/dot-ui';

export function HalamanLaporan() {
  return (
    <main className="xui-page">
      <PageHero eyebrow="Kerja" title="Laporan" description="Rekap tiket per bulan." icon="bar-chart" />
      <Card title="Ringkasan">Isi laporan.</Card>
    </main>
  );
}
```

2. Daftarkan di `src/routes.tsx`, di dalam `ROUTES`:

```tsx
{ path: '/laporan', title: 'Laporan', parents: [{ label: 'Kerja' }], render: () => <HalamanLaporan /> },
```

3. Tambahkan ke menu di `src/menu.tsx`, di kelompok yang cocok:

```tsx
{ id: 'laporan', label: 'Laporan', href: '#/laporan', icon: 'bar-chart' },
```

4. Simpan. Halaman langsung muncul di menu, judul bilah atas, dan jejak lokasi.

Untuk submenu, tulis butir dengan `children` dan tanpa `href`, seperti butir "Tiket" di `src/menu.tsx`.

### Aturan template

1. Halaman di `templates/admin/src/pages/` dibangkitkan oleh `npm run docs:build` dari blok kode React di `content/pages/`. Di repo DoT UI, ubah file di `content/pages/`, bukan di `src/pages/`. Di proyek hasil `admin:new`, file itu sudah menjadi milik proyek dan boleh diubah.
2. Login di template menerima username dan password apa pun. Ganti isi `onMasuk` di `src/App.tsx` dengan panggilan API login sebelum dipakai sungguhan.
3. Data di `src/data.tsx` hanya contoh. Ganti dengan data dari API.

## 8. Ikon dan Ilustrasi

### Ikon

DoT UI memakai Bootstrap Icons versi 1.13.2. Ikon dimuat sebagai font. Setiap ikon ditulis sebagai elemen `<i>` dengan dua class: `bi` dan `bi-<nama>`.

> Ketetapan: screenshot menunjukkan ikon bergaya garis tipis, tetapi nama set ikonnya tidak bisa dipastikan. Bootstrap Icons dipilih karena gayanya mirip, resmi dari tim Bootstrap, dan berlisensi MIT.

```html
<div class="hstack gap-4 fs-xl">
  <i class="bi bi-house" aria-hidden="true"></i>
  <i class="bi bi-inbox" aria-hidden="true"></i>
  <i class="bi bi-kanban" aria-hidden="true"></i>
  <i class="bi bi-bell" aria-hidden="true"></i>
  <i class="bi bi-gear" aria-hidden="true"></i>
  <i class="bi bi-search" aria-hidden="true"></i>
</div>
```
PREVIEW

Cara memuat ikon:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css">
```

Di proyek dengan Vite, pasang paketnya lalu impor satu kali di file masuk aplikasi:

```bash
npm install --save-exact bootstrap-icons@1.13.2
```

```tsx
import 'bootstrap-icons/font/bootstrap-icons.min.css';
```

Aturan ikon:

1. Ikon hiasan diberi `aria-hidden="true"`. Ikon hiasan adalah ikon yang maknanya sudah ada di teks sebelahnya.
2. Tombol yang hanya berisi ikon wajib punya `aria-label`.
3. Ukuran ikon mengikuti token: `--xui-size-icon-sm` (16px), `--xui-size-icon-md` (20px), `--xui-size-icon-lg` (24px).
4. Warna ikon mengikuti warna teks. Jangan memberi warna sendiri.
5. Pakai gaya garis untuk navigasi dan aksi. Pakai gaya isi (nama berakhiran `-fill`) hanya untuk ikon status di Alert dan Toast.

Ikon yang dipakai komponen DoT UI:

| Makna | Nama ikon |
| --- | --- |
| Informasi | `bi-info-circle-fill` |
| Berhasil | `bi-check-circle-fill` |
| Peringatan | `bi-exclamation-triangle-fill` |
| Gagal | `bi-x-octagon-fill` |
| Urutan naik, turun, belum diurutkan | `bi-arrow-up`, `bi-arrow-down`, `bi-arrow-down-up` |
| Halaman sebelumnya, berikutnya | `bi-chevron-left`, `bi-chevron-right` |
| Buka menu | `bi-list` |
| Data kosong | `bi-inbox` |

### Ilustrasi

Screenshot referensi tidak memuat ilustrasi. Empty State memakai ikon di dalam lingkaran sebagai pengganti ilustrasi.

Jika nanti ilustrasi ditambahkan, ikuti aturan ini:

1. Simpan sebagai SVG di folder komponen yang memakainya.
2. Warna di dalam SVG memakai `currentColor` atau variabel `--xui-`, supaya ikut berubah di mode gelap.
3. Ilustrasi hiasan diberi `aria-hidden="true"`.
4. Foto mengikuti gaya gambar di bagian Brand: komposisi rule of thirds, nuansa terang dan hangat.

## 9. Temuan Inkonsistensi dan Daftar Ketetapan

### Temuan Inkonsistensi

Inkonsistensi berarti dua sumber menyebut nilai yang berbeda untuk hal yang sama. Aturan awalnya: jika dokumen merek (PPT) dan screenshot berbeda, PPT yang diikuti.

Sejak versi 0.6.0 ada satu pengecualian atas permintaan pemilik proyek: tampilan komponen dan halaman harus sama dengan screenshot referensi. Karena itu warna tombol, garis tepi, sudut, dan tinggi kontrol sekarang mengikuti screenshot. PPT tetap menjadi sumber untuk logo, warna merek di gradasi, huruf, dan nada bahasa.

| No | Temuan | Menurut PPT | Menurut screenshot | Keputusan |
| --- | --- | --- | --- | --- |
| 1 | Warna kuning utama | `#F9C900` | Tombol utama emas `#EDC75B` | Ikut screenshot untuk tombol dan elemen aktif: `--xui-primary` bernilai `#EDC75B`. Kuning PPT `#F9C900` tetap ada sebagai `--xui-color-yellow-500` dan dipakai di logo. Perlu dikonfirmasi ke tim merek. |
| 2 | Kode warna kuning di dalam PPT sendiri | Ditulis `#F9C900`, tetapi nilai RGB di sebelahnya (248, 204, 19) sama dengan `#F8CC13` | Tidak ada | Ikut kode hex `#F9C900`, karena itu yang ditulis sebagai kode warna. Perlu dikonfirmasi ke tim merek. |
| 3 | Huruf | Neue Haas Grotesk Display dan Nimbus Sans | Project Connect memakai huruf mirip Manrope. GX CS Connect memakai huruf mirip Inter. | Ikut PPT. Manrope dan Inter menjadi cadangan di dalam token huruf. |
| 4 | Dua aplikasi memakai huruf berbeda | Satu pasang huruf | Dua huruf berbeda | Disatukan. Semua aplikasi memakai token huruf yang sama. |
| 5 | Warna teks di atas emas | Putih dan hitam sama-sama warna merek | Tombol emas dengan teks gelap | Teks gelap. Putih di atas emas gagal WCAG AA. |
| 6 | Radius sudut input dan tombol | Tidak disebut | 8px | Ikut screenshot. `--xui-radius-md` bernilai 8px. |
| 7 | Tinggi tombol dan input | Tidak disebut | 44px di halaman login, 36 sampai 38px di halaman lain | Dua ukuran resmi: `md` 38px dan `lg` 44px. Login memakai `lg`. |
| 8 | Lebar sidebar | Tidak disebut | Sekitar 325px | Dibulatkan menjadi `--xui-size-sidebar` (320px) supaya masuk kelipatan 8. |
| 9 | Warna teks abu-abu | Tidak disebut | `#64758B` di atas latar `#F6F8FC` | Digelapkan menjadi `#5A6B82` (`--xui-text-muted`). Nilai asli hanya 4,43 banding 1, sedikit di bawah batas 4,5. |
| 10 | Garis tepi input | Tidak disebut | Abu-abu muda, sama terangnya dengan garis kartu | Ikut screenshot. `--xui-border-control` memakai abu-abu muda. Kontrasnya di bawah 3 banding 1 yang diminta WCAG 1.4.11 untuk batas kontrol. Sebagai gantinya, setiap kontrol punya latar putih di atas latar halaman abu-abu, dan cincin fokus emas yang jelas. Tim perlu memutuskan apakah ini cukup. |
| 11 | Latar halaman dua aplikasi | Tidak disebut | Project Connect `#F6F8FC`, CS Connect `#F1F3F7` | Disatukan memakai nilai Project Connect. |
| 12 | Warna label kecil (eyebrow) dua aplikasi | Tidak disebut | Project Connect `#835C1C`, CS Connect `#A9632B` | Disatukan memakai `#835C1C` (`--xui-primary-text`). |
| 13 | Susunan halaman login | Tidak disebut | Form di kiri, panel gelap bersudut bulat di kanan | Ikut screenshot. Versi sebelumnya menaruh panel di kiri. |

Nilai yang diukur ulang dari screenshot pada versi 0.6.0:

| Bagian | Nilai terukur | Token |
| --- | --- | --- |
| Tombol utama | `#EDC75B` | `--xui-primary` |
| Garis kartu dan tabel | `#E8EAF0` | `--xui-border` |
| Kepala halaman (hero) | Gradasi `#FFFCF6` ke `#FDF3DA`, garis `#F5ECD3`, tinggi sekitar 180px | `--xui-gradient-hero`, `--xui-primary-border-subtle`, `--xui-size-hero` |
| Baris tabel | Tinggi 57px | `--xui-size-row` |
| Avatar | 36px, latar `#F2E6AD` | `--xui-size-avatar-md`, `--xui-primary-soft` |
| Pilihan terpilih di Select | Latar `#FAEDC0`, teks `#835C1C` | `--xui-primary-muted`, `--xui-primary-text` |
| Choice Card terpilih | Latar `#FDF6DC`, garis `#D0AC46` | `--xui-primary-subtle`, `--xui-primary-border` |
| Chip aktif | Latar `#EFF2FE`, teks `#4138C2` | `--xui-accent-subtle`, `--xui-accent-text` |
| Lebar menu profil | 287px, dibulatkan ke 288px | `--xui-size-menu` |
| Kalender Date Range | Kepala gradasi krem `#FFF6DC` ke putih, hari ini lingkaran `#FFFAE9` dengan angka emas tebal, tanggal luar bulan abu-abu, kaki `#F7F9FB`, minggu mulai Senin | `--xui-primary-subtle`, `--xui-primary-text`, `--xui-text-muted`, `--xui-bg-subtle` |

### Bagian screenshot yang belum menjadi komponen

Semua bagian di 18 screenshot referensi sekarang punya komponen atau pola. Tabel ini mencatat bagian yang sengaja tidak dijadikan komponen tersendiri, dan satu perilaku yang belum dibuat.

| Bagian di screenshot | Status | Yang dipakai |
| --- | --- | --- |
| Sel board yang bisa diedit langsung | Belum dibuat. Butuh keputusan tim soal cara simpan dan validasi per sel. | Board Table untuk tampilan dan geser baris. Edit lewat Modal atau Drawer. |
| Kolom board "Waktu" (tombol putar), "Referensi", dan "Teks" | Tidak punya tampilan khusus. | Isi sel Board Table boleh berupa elemen apa pun, misalnya IconButton atau tautan. |
| Hiasan orbit di panel login | Disederhanakan. | Kartu kecil `xui-auth-art-card`. Gambar aslinya butuh file ilustrasi dari tim desain. |
| Zona berbahaya | Bagian dari komponen Alert. | `DangerZone`. |
| Panel tindak lanjut | Bagian dari komponen Alert. | `AlertPanel`. |
| Kotak catatan krem | Bagian dari komponen Alert. | Alert dengan `tone="note"`. |
| Tombol ikon | Bagian dari komponen Button. | `IconButton`. |
| Pil status | Bagian dari komponen Badge. | Badge dengan `pill`, `dot`, atau class `xui-badge-caps`. |
| Daftar notifikasi dan log aktivitas | Satu komponen dengan dua bentuk. | Activity Feed `variant="list"` dan `variant="cards"`. |

Batas komponen yang sudah dibuat:

| Komponen | Batas | Jika butuh lebih |
| --- | --- | --- |
| Board Table | Baris bisa digeser antar grup dan antar urutan. Kolom tidak bisa digeser, dilebarkan, atau ditambah dari tampilan. Sel tidak bisa diedit langsung. | Atur kolom lewat prop `columns`. |
| Select | Daftar pilihan dibuat sendiri, bukan elemen `select` bawaan browser. Di ponsel tidak memunculkan pemilih bawaan. | Tidak ada. |
| Kanban | Kartu pindah antar kolom. Urutan kartu di dalam satu kolom tidak bisa diubah dengan seret. | Atur urutan lewat data `cards`. |
| Chart Card | Hanya grafik batang. Tidak ada grafik garis, pai, sumbu, atau tooltip. | Pakai pustaka grafik pilihan tim di dalam Card, dengan warna dari token. |
| Calendar | Hanya tampilan bulan. Tidak ada tampilan minggu atau hari. | Usulkan lewat alur "Menambah komponen baru". |
| Timeline | Batang tidak bisa digeser atau ditarik untuk mengubah tanggal. | Ubah tanggal lewat form. |
| Date Range | Satu panel kalender berisi satu bulan. Tidak ada tampilan dua bulan berdampingan. | Tekan panah bulan, atau Page Up dan Page Down. |

Untuk menambah komponen, ikuti alur "Menambah komponen baru" di `CONTRIBUTING.md`.

### Selisih contoh halaman dengan screenshot

Hasil audit 0.7.1. Contoh halaman sengaja lebih pendek dari screenshot supaya mudah dibaca. Susunan, warna, dan ukurannya sama. Selisih yang masih ada:

| Halaman | Selisih | Alasan |
| --- | --- | --- |
| Semua halaman | Jumlah baris, kartu, dan butir lebih sedikit. | Contoh cukup menunjukkan pola. Data asli datang dari API. |
| Semua halaman | Teks Bahasa Indonesia. | Ketetapan 20. |
| Analitik | Screenshot punya 6 kartu angka dan tombol mata serta perbesar di kepala kartu. Contoh punya 3 kartu dan tombol lipat. | Pola kartunya sama. Tambah kartu dan tombol lewat prop `actions` di Card. |
| Analitik | Spanduk di screenshot punya cahaya emas bulat di kanan atas. Contoh memakai gradasi lurus. | Cahaya bulat butuh nilai posisi dan ukuran yang tidak bisa diukur pasti dari screenshot. |
| Kotak masuk tiket | Di screenshot, pilihan rentang tanggal dan kotak cari ada di dua kartu terpisah. Contoh menggabungkannya di satu kartu. | Satu kartu lebih ringkas. Pisahkan jika halaman butuh. |
| Kotak masuk tiket | Kolom tiket di screenshot berisi banyak label (wilayah, bahasa, VIP). Contoh hanya berisi kode tiket dan pelanggan. | Label tambahan memakai Badge, polanya sama. |
| Notifikasi | Contoh memberi latar krem pada butir yang belum dibaca. Screenshot tidak menunjukkan butir belum dibaca. | Ketetapan DoT UI. Latar mengikuti warna `--xui-primary-subtle`. |
| Profil | Rincian akun di screenshot ditulis bertumpuk (label di atas nilai). Contoh memakai dua kolom (`xui-definition`). | Dua kolom lebih mudah dipindai. Bisa diganti dengan susunan bertumpuk. |
| Login | Hiasan orbit di panel kanan disederhanakan. | Butuh file ilustrasi asli dari tim desain. |

### Daftar Ketetapan

Ketetapan adalah nilai yang tidak terlihat di PPT maupun screenshot, lalu ditetapkan sebagai standar DoT UI. Alasan setiap ketetapan ditulis di tabel. Untuk mengubahnya, ikuti alur di `CONTRIBUTING.md`.

Ketetapan umum:

| No | Ketetapan | Alasan |
| --- | --- | --- |
| 1 | Seluruh mode gelap | Referensi hanya menunjukkan mode terang, kecuali panel gelap di halaman login. Warna gelap diturunkan dari warna panel login (`#0B1020` sampai `#13192C`). |
| 2 | Set ikon Bootstrap Icons | Nama set ikon di screenshot tidak bisa dipastikan. |
| 3 | Komponen Toast | Tidak ada di screenshot. Tampilannya mengikuti kartu notifikasi yang ada. |
| 4 | Komponen Skeleton | Tidak ada di screenshot. Memakai placeholder Bootstrap 6 dengan warna token. |
| 5 | Komponen Tooltip | Tidak ada di screenshot. Latar gelap mengikuti `--xui-bg-inverse`. |
| 6 | State hover, focus, dan active | Screenshot adalah gambar diam. Hanya state default yang terlihat pasti. State lain diturunkan satu tingkat lebih gelap atau lebih terang. |
| 7 | Durasi dan kurva animasi | Tidak bisa diukur dari gambar. Memakai 100 sampai 250 milidetik, nilai umum untuk antarmuka. |
| 8 | Aturan pemakaian logo | PPT hanya menunjukkan variasi logo, tanpa aturan jarak dan ukuran. File logo sudah ada di `assets/logo/`. Wordmark hanya tersedia sebagai PNG 597 x 103 piksel. Ikon versi terang di komponen Logo diturunkan dari SVG ikon gelap dengan mengganti warna hitam menjadi warna teks. |
| 9 | Skala jarak | Screenshot menunjukkan jarak 4, 8, 12, 16, 22, dan 24 piksel. Disusun menjadi skala `--xui-space-0` sampai `--xui-space-11`. Nilai 22px dibulatkan ke 24px. |
| 10 | Titik henti layar (breakpoint) | Screenshot hanya ukuran desktop. Memakai breakpoint bawaan Bootstrap 6. |
| 11 | Alamat repo Git dan alamat registry npm | Belum diberikan. Panduan implementasi memakai tulisan `GANTI_URL_REPO_DOT_UI` dan `GANTI_ALAMAT_REGISTRY` yang harus diganti. |
| 12 | Cara menggabungkan micro-frontend saat berjalan | Tim belum memilih (misalnya Module Federation atau import map). Panduan B hanya memberi aturan supaya React dan CSS tidak ganda. |
| 13 | Isi halaman contoh | Nama orang, angka, dan teks di halaman contoh adalah data karangan. Susunan halamannya mengikuti screenshot. |
| 14 | Ukuran rinci Kanban, Calendar, Timeline, dan Chart Card | Screenshot menunjukkan bagian ini ada, tetapi jarak dan ukurannya tidak diukur ulang. Semuanya disusun dari token yang sudah ada, tanpa token baru. |
| 15 | Seret-lepas Kanban memakai fitur bawaan browser | Tim belum memilih pustaka seret-lepas. Fitur bawaan tidak nyaman di layar sentuh, jadi setiap kartu juga punya tombol "Pindahkan". |
| 16 | Chart Card dibuat dengan CSS | Tim belum memilih pustaka grafik. Batang CSS cukup untuk ringkasan sederhana. |
| 17 | Warna emas saat hover dan saat ditekan | Screenshot adalah gambar diam. Nilai hover `#E3B947` dan tekan `#D4A937` diturunkan dari `#EDC75B` dengan menggelapkannya bertahap. |
| 18 | Geser baris Board Table memakai fitur bawaan browser | Screenshot hanya menunjukkan teks "drop rows here". Cara gesernya tidak terlihat. Fitur bawaan tidak nyaman di layar sentuh, jadi setiap baris punya pegangan yang bisa dipakai dengan keyboard. |
| 19 | Pegangan geser di kiri nama tugas | Screenshot menunjukkan panah kecil di posisi itu, bukan pegangan. Pegangan dipilih supaya geser bisa dilakukan tanpa mouse. |
| 20 | Teks halaman contoh memakai Bahasa Indonesia | Screenshot memakai Bahasa Inggris. Susunan dan gayanya sama, teksnya diterjemahkan supaya sejalan dengan dokumen ini. |
| 21 | Tampilan tanggal terpilih dan pita rentang di kalender Date Range | Screenshot kalender hanya menunjukkan kalender kosong dengan hari ini. Tanggal terpilih dibuat lingkaran emas penuh dan tanggal di antaranya diberi pita krem, mengikuti warna tombol utama dan latar hari ini. |
| 22 | Kalender dibuka untuk kotak awal dulu, lalu pindah sendiri ke kotak akhir | Screenshot tidak menunjukkan urutan. Pola ini mengurangi satu klik. |

Ketetapan per token, dibangkitkan otomatis dari `tokens/tokens.json`:

| Token | Nilai | Alasan |
| --- | --- | --- |
| `--xui-color-yellow-600` | `#E0B500` | Hover tombol utama. PPT tidak memberi shade gelap, jadi dibuat 10% lebih gelap dari yellow-500. |
| `--xui-color-yellow-700` | `#C7A100` | Active tombol utama. 20% lebih gelap dari yellow-500. |
| `--xui-color-slate-450` | `#7E8EA2` | Garis tepi kontrol form. Garis input di screenshot (slate-300) hanya 1.3:1, di bawah syarat 3:1 WCAG 1.4.11. |
| `--xui-color-slate-550` | `#5A6B82` | Teks keterangan. slate-500 dari screenshot hanya 4.43:1 di atas latar halaman, jadi digelapkan sedikit agar lolos AA. |
| `--xui-color-navy-750` | `#1B2238` | Latar lembut mode gelap. Satu tingkat lebih terang dari navy-700. |
| `--xui-color-navy-600` | `#2A3350` | Garis tepi mode gelap. Tidak ada screenshot mode gelap penuh. |
| `--xui-color-blue-300` | `#93B4F5` | Teks info di mode gelap. Diturunkan dari blue-600. |
| `--xui-color-blue-950` | `#14213F` | Tint info mode gelap. |
| `--xui-color-red-300` | `#F5A3A3` | Teks bahaya di mode gelap. |
| `--xui-color-red-950` | `#3A1618` | Tint bahaya mode gelap. |
| `--xui-color-green-300` | `#86E0A6` | Teks sukses di mode gelap. |
| `--xui-color-green-700` | `#15803D` | Teks sukses. green-600 di atas tint hijau hanya 3:1, jadi dibuat lebih gelap agar lolos AA. |
| `--xui-color-green-950` | `#11301F` | Tint sukses mode gelap. |
| `--xui-color-yellow-950` | `#352B05` | Tint kuning mode gelap. |
| `--xui-color-gold-600` | `#E3B947` | Hover tombol utama. Tidak ada screenshot state hover, jadi dibuat sedikit lebih gelap dari gold-500. |
| `--xui-color-gold-700` | `#D4A937` | Active tombol utama. Tidak ada screenshot state ditekan. |
| `--xui-color-navy-650` | `#3A3418` | Garis tepi banner di mode gelap. Tidak ada screenshot mode gelap. |
| `--xui-text-muted` | `var(--xui-color-slate-550)` | Teks keterangan dan placeholder. Lihat catatan slate-550. |
| `--xui-primary-hover` | `var(--xui-color-gold-600)` | PPT tidak mendefinisikan state hover. |
| `--xui-primary-active` | `var(--xui-color-gold-700)` | PPT tidak mendefinisikan state active. |
| `--xui-success-text` | `var(--xui-color-green-700)` | Lihat catatan green-700. |
| `--xui-focus-ring` | `var(--xui-color-amber-700)` | Cincin fokus harus kontras 3:1 dengan latar. Kuning brand di atas putih tidak cukup, jadi dipakai amber gelap. |
| `--xui-font-mono` | `ui-monospace, 'SF Mono', Menlo, Consolas, monospace` | Kode tiket di screenshot memakai font monospace. Namanya tidak terbaca. |
| `--xui-line-height-tight` | `1.2` | Untuk judul. Tidak bisa diukur pasti dari screenshot. |
| `--xui-line-height-snug` | `1.4` | Untuk teks kecil. |
| `--xui-line-height-normal` | `1.5` | Untuk teks isi. Sama dengan bawaan Bootstrap 6. |
| `--xui-letter-spacing-wide` | `0.08em` | Label kecil huruf besar di screenshot tampak renggang. Nilai persisnya tidak terukur. |
| `--xui-space-9` | `2.5rem` | 40px. Melengkapi skala. |
| `--xui-space-10` | `3rem` | 48px. Melengkapi skala. |
| `--xui-space-11` | `4rem` | 64px. Melengkapi skala. |
| `--xui-border-width-focus` | `3px` | Tebal cincin fokus. Sama dengan bawaan Bootstrap 6. |
| `--xui-z-base` | `0` | Mengikuti Bootstrap 6. |
| `--xui-z-menu` | `1000` | Mengikuti Bootstrap 6. |
| `--xui-z-sticky` | `1010` | Mengikuti Bootstrap 6. |
| `--xui-z-fixed` | `1020` | Mengikuti Bootstrap 6. |
| `--xui-z-drawer` | `1030` | Mengikuti Bootstrap 6. |
| `--xui-z-dialog` | `1040` | Mengikuti Bootstrap 6. |
| `--xui-z-popover` | `1050` | Mengikuti Bootstrap 6. |
| `--xui-z-tooltip` | `1060` | Mengikuti Bootstrap 6. |
| `--xui-z-toast` | `1070` | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-sm` | `576px` | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-md` | `768px` | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-lg` | `1024px` | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-xl` | `1280px` | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-2xl` | `1536px` | Mengikuti Bootstrap 6. |
| `--xui-grid-columns` | `12` | Mengikuti Bootstrap 6. |
| `--xui-motion-duration-none` | `1ms` | Dipakai saat pengguna meminta gerak dikurangi (prefers-reduced-motion). |
| `--xui-motion-duration-fast` | `100ms` | Hover dan focus. |
| `--xui-motion-duration-base` | `150ms` | Sama dengan transisi kontrol Bootstrap 6. |
| `--xui-motion-duration-slow` | `250ms` | Dialog, drawer, toast. |
| `--xui-motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Gerak umum. |
| `--xui-motion-ease-overlay` | `cubic-bezier(0.22, 1, 0.36, 1)` | Sama dengan overlay Bootstrap 6. |

## 10. Risiko Alpha dan Cara Upgrade

### Versi yang dipakai

DoT UI memakai Bootstrap 6.0.0-alpha.2. Versi ini ditulis persis di `package.json`, tanpa tanda `^` atau `~`. Tanda itu membolehkan npm memasang versi lebih baru secara otomatis. Untuk versi alpha, hal itu berbahaya.

Yang perlu diketahui tentang Bootstrap 6:

- Statusnya alpha. Nama class, variabel, dan API JavaScript masih bisa berubah di rilis berikutnya.
- Dipasang dari npm dengan tag `next`, bukan `latest`.
- Butuh browser baru: Chrome dan Edge 138, Firefox 147, Safari 26, atau yang lebih baru. Sebabnya, Bootstrap 6 memakai fitur CSS baru seperti `light-dark()` dan `@layer`.
- Popper diganti Floating UI. Paket `@floating-ui/dom` versi 1.8.0 wajib dipasang.
- `react-bootstrap` belum mendukung Bootstrap 6. Versi stabilnya (2.x) dibuat untuk Bootstrap 5, dan versi 3 beta tidak menyatakan dukungan untuk Bootstrap 6. Karena itu DoT UI menulis komponen React sendiri di atas class dan JavaScript Bootstrap 6.

### Perbedaan Bootstrap 5 dan Bootstrap 6

Hanya sintaks Bootstrap 6 yang boleh dipakai. Sintaks berarti cara menulis. Perintah `npm run ds:check` menolak sintaks Bootstrap 5.

| Bootstrap 5 (dilarang) | Bootstrap 6 (pakai ini) | Catatan |
| --- | --- | --- |
| `btn btn-primary` | `btn-solid theme-primary` | Tombol memakai varian (btn-solid, btn-outline, btn-subtle, btn-text) ditambah class theme-*. |
| `btn btn-outline-primary` | `btn-outline theme-primary` |  |
| `alert alert-danger` | `alert theme-danger` | Warna komponen diatur dengan class theme-*. |
| `badge bg-primary` | `badge theme-primary` | Tambah badge-subtle atau badge-outline untuk varian lain. |
| `text-bg-primary` | `bg-primary fg-contrast-primary` | Helper text-bg-* dihapus. |
| `data-bs-toggle="modal"` | `data-bs-toggle="dialog"` | Modal menjadi Dialog. |
| `div.modal > .modal-dialog > .modal-content` | `dialog.dialog` | Satu elemen <dialog class="dialog"> berisi dialog-header, dialog-body, dialog-footer. |
| `data-bs-toggle="offcanvas"` | `data-bs-toggle="drawer"` | Offcanvas menjadi Drawer. |
| `div.offcanvas.offcanvas-end` | `dialog.drawer.drawer-end` |  |
| `data-bs-toggle="dropdown"` | `data-bs-toggle="menu"` | Dropdown menjadi Menu. |
| `dropdown-menu, dropdown-item` | `menu, menu-item` | Arah diatur dengan data-bs-placement. |
| `d-md-none, col-lg-6` | `md:d-none, lg:col-6` | Breakpoint ditulis sebagai prefix dengan titik dua. |
| `navbar-expand-lg` | `lg:navbar-expand` |  |
| `xxl` | `2xl` | Breakpoint xxl berganti nama menjadi 2xl. |
| `div.form-check > input.form-check-input` | `input.check atau input.radio di dalam div.form-field` | Class langsung di elemen input. |
| `div.form-check.form-switch` | `div.switch > input[type=checkbox][role=switch]` |  |
| `select.form-select` | `select.form-control` | form-select digabung ke form-control. |
| `form.was-validated` | `form[data-bs-validate]` |  |
| `navbar-dark, navbar-collapse` | `data-bs-theme="dark", dialog.drawer` | Navbar kecil memakai Drawer, bukan Collapse. |
| `btn-close-white, alert-dismissible` | `data-bs-theme="dark", cukup btn-close di dalam alert` |  |
| `data-bs-ride="carousel"` | `data-bs-autoplay="true"` |  |
| `@popperjs/core, popperConfig` | `@floating-ui/dom, floatingConfig` | Popper diganti Floating UI. |
| `display-4, lead` | `fs-5xl fw-light, fs-lg fw-light` |  |
| `shown.bs.modal` | `shown.bs.dialog` | Nama event ikut berganti. |
| `import { Modal } from 'bootstrap'` | `import { Dialog } from 'bootstrap'` | Nama class JavaScript: Dialog, Drawer, Menu. |

Hal lain yang berubah:

| Topik | Bootstrap 6 |
| --- | --- |
| Warna komponen | Satu class varian ditambah satu class tema. Contoh: `btn-solid theme-primary`, `badge badge-subtle theme-success`, `alert theme-danger`. |
| Varian tombol | `btn-solid`, `btn-outline`, `btn-subtle`, `btn-text`. Ukuran: `btn-xs`, `btn-sm`, `btn-lg`. Tombol ikon: `btn-icon`. |
| Form | Pembungkus `form-field`. Kontrol `form-control`, juga untuk `<select>`. Centang `input.check`, radio `input.radio`, saklar `div.switch > input[role="switch"]`. |
| Dialog | Elemen HTML `<dialog class="dialog">` dengan `dialog-header`, `dialog-body`, `dialog-footer`. |
| Drawer | Elemen HTML `<dialog class="drawer drawer-end">`. |
| Menu | `menu`, `menu-item`, `menu-divider`. Arah diatur `data-bs-placement`. |
| Responsif | Awalan breakpoint dengan titik dua: `md:d-none`, `lg:col-6`. |
| Breakpoint | `sm` 576px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. |
| Mode gelap | Atribut `data-bs-theme="dark"`. Warna ditulis dengan `light-dark()`. |
| Lapisan CSS | Semua gaya Bootstrap berada di dalam `@layer`. Gaya tanpa layer, seperti milik DoT UI, selalu menang. |
| JavaScript | Modul ES. Class: `Dialog`, `Drawer`, `Menu`, `Tab`, `Toast`, `Tooltip`, dan lainnya. Metode `show()` dan `hide()` pada Dialog bersifat async. |

### Cara token DoT UI terhubung ke Bootstrap 6

Bootstrap 6 menyediakan dua jalur kustomisasi resmi: variabel Sass saat build, dan variabel CSS saat halaman berjalan. DoT UI memakai jalur variabel CSS.

Cara kerjanya:

1. `npm run docs:build` membaca `tokens/tokens.json` dan menulis `dist/css/dot-ui.css`.
2. File itu mendefinisikan semua token `--xui-` pada `:root`.
3. File itu juga berisi blok jembatan. Blok jembatan mengisi variabel `--bs-` milik Bootstrap dengan token `--xui-`. Contoh: `--bs-primary-base: var(--xui-primary)`.
4. Setiap komponen mengisi variabel komponen Bootstrap di class `xui-` miliknya. Contoh: `.xui-card { --bs-card-border-radius: var(--xui-radius-lg); }`.

Tidak ada class Bootstrap yang ditimpa satu per satu. Daftar lengkap jembatan ada di tabel "Pemetaan token DoT UI ke variabel Bootstrap 6" pada bagian Token.

Alasan memilih variabel CSS, bukan Sass:

- Proyek pemakai tidak perlu memasang Sass.
- Bootstrap bisa dimuat dari CDN apa adanya.
- Mode gelap dan penggantian tema bekerja tanpa build ulang.

Urutan memuat CSS wajib seperti ini:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="dist/css/dot-ui.css">
```

### Risiko Alpha

| Risiko | Dampak | Cara mengurangi |
| --- | --- | --- |
| Nama class berubah di rilis berikutnya | Tampilan komponen rusak | Class Bootstrap hanya ditulis di dalam folder `components/`. Aplikasi memakai komponen DoT UI, jadi perbaikan cukup di satu tempat. |
| Nama variabel `--bs-` berubah | Token tidak lagi sampai ke Bootstrap | Semua jembatan ada di satu daftar: kunci `bootstrap` di `tokens/tokens.json`. |
| API JavaScript berubah | Tooltip atau komponen lain berhenti bekerja | Hanya Tooltip React yang mengimpor JavaScript Bootstrap. Modal, Toast, dan Tabs React memakai fitur bawaan browser dan React. |
| Bug yang belum diperbaiki | Perilaku aneh di browser tertentu | Uji di semua browser yang didukung sebelum rilis. |
| Browser lama tidak didukung | Halaman tampil tanpa warna yang benar | Periksa versi browser pengguna. Tampilkan pesan jika browser terlalu lama. |
| Dokumentasi resmi belum lengkap | Sulit mencari jawaban | Kode sumber di `node_modules/bootstrap/scss` adalah acuan terakhir. |
| Versi naik tanpa sengaja | Perubahan masuk tanpa diuji | Versi dipin. `npm run ds:check` gagal jika versi di `package.json` berbeda dari `components/registry.json`. |

### Cara Upgrade

Ikuti langkah ini setiap kali Bootstrap merilis versi alpha, beta, atau stabil berikutnya.

1. Baca catatan rilis dan panduan migrasi resmi Bootstrap untuk versi baru itu.
2. Buat cabang Git baru:

```bash
git checkout -b upgrade-bootstrap
```

3. Pasang versi baru dengan nomor persis. Ganti `VERSI_BARU` dengan nomornya, misalnya `6.0.0-alpha.3`:

```bash
npm install --save-dev --save-exact bootstrap@VERSI_BARU
```

4. Periksa versi `@floating-ui/dom` yang diminta Bootstrap versi baru. Pasang versi yang sama dengan `--save-exact`.
5. Ubah nilai `bootstrap` di `components/registry.json` menjadi versi baru.
6. Jika ada class yang berganti nama, tambahkan polanya ke `content/bootstrap5-terlarang.json`. Dengan begitu `ds:check` ikut menolak nama lama.
7. Jika ada variabel `--bs-` yang berganti nama, perbaiki di kunci `bootstrap` pada `tokens/tokens.json` dan di file CSS komponen.
8. Jalankan pemeriksaan:

```bash
npm run ds:check
npm run typecheck
npm run docs:build
```

9. Buka `docs/design-system.html`. Periksa setiap komponen di mode terang dan mode gelap.
10. Catat perubahan di `CHANGELOG.md`. Jika pemakai DoT UI harus mengubah kodenya, naikkan versi MAJOR dan tulis catatan migrasi.
11. Rilis mengikuti alur di `CONTRIBUTING.md`.

Saat Bootstrap 6 stabil dirilis, ulangi langkah yang sama, lalu hapus peringatan alpha dari `content/01-pendahuluan.md`.

## 11. Panduan Implementasi

### Tiga cara memasang DoT UI

Ada tiga cara memasang DoT UI. Pilih satu sesuai bentuk proyek Anda.

| Panduan | Bentuk proyek | Letak DoT UI |
| --- | --- | --- |
| A. Monolith | Satu aplikasi dalam satu repo. | Disalin ke folder `src/design-system/` di aplikasi itu. |
| B. Microservice atau micro-frontend | Banyak aplikasi, masing-masing punya repo sendiri. | Dipasang sebagai paket npm berversi dari registry privat. |
| C. Monorepo | Banyak aplikasi dalam satu repo. | Tinggal di `packages/tokens` dan `packages/ui` di repo yang sama. |

Arti istilah:

- Monolith: satu aplikasi yang semua kodenya berada dalam satu proyek.
- Microservice: aplikasi besar yang dipecah menjadi layanan kecil. Micro-frontend adalah versi antarmukanya: tiap layanan punya antarmuka sendiri.
- Monorepo: satu repo yang berisi banyak proyek.
- Paket npm: kumpulan kode yang dipasang dengan perintah `npm install`.
- Registry: server tempat paket npm disimpan. Registry privat hanya bisa diakses orang dalam perusahaan.

Hal yang sama di ketiga panduan:

1. Yang dibutuhkan: Node.js versi 20.19 ke atas atau 22.12 ke atas, dan Git. Periksa dengan `node --version` dan `git --version`.
2. Perintah ditulis untuk terminal macOS dan Linux. Di Windows, pakai Git Bash.
3. Semua versi paket ditulis persis, tanpa `^` atau `~`. Bootstrap yang dipakai adalah 6.0.0-alpha.2.
4. Urutan CSS selalu sama: Bootstrap dulu, lalu Bootstrap Icons, lalu DoT UI, lalu CSS aplikasi.
5. Skill dan `AGENTS.md` dipasang dengan satu perintah. Perintah itu menyalin folder `skills/dot-ui/` dan menulis bagian "DoT UI" di `AGENTS.md` proyek Anda. Isi `AGENTS.md` yang lain tidak diubah.

Dua nilai di panduan ini belum diketahui dan harus Anda ganti sendiri:

| Tulisan di panduan | Ganti dengan |
| --- | --- |
| `GANTI_URL_REPO_DOT_UI` | Alamat Git repo DoT UI milik GlobalXtreme. |
| `GANTI_ALAMAT_REGISTRY` | Alamat registry npm privat milik GlobalXtreme, tanpa `https://`. |


### Panduan A: Monolith

#### A. Kapan cocok

- Anda hanya punya satu aplikasi frontend.
- Tim kecil, dan semua orang bekerja di repo yang sama.
- Anda belum punya registry npm privat.

Tidak cocok jika ada dua aplikasi atau lebih yang memakai DoT UI. Untuk itu pakai Panduan B atau C, supaya DoT UI tidak disalin ke banyak tempat.

#### A. Diagram folder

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

#### A. Langkah pemasangan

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
    "@floating-ui/dom": "1.8.0",
    "bootstrap": "6.0.0-alpha.2",
    "bootstrap-icons": "1.13.2",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.3.1",
    "typescript": "7.0.2",
    "vite": "8.4.2"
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

#### A. Memasang skill dan AGENTS.md

Sudah dikerjakan oleh `npm run ds:sync` di langkah 11. Perintah itu membuat:

- `skills/dot-ui/`: skill DoT UI.
- `AGENTS.md`: berisi bagian "DoT UI" yang menunjuk ke skill dan ke `src/design-system/`.

Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu dengan satu baris: `Baca AGENTS.md.`

#### A. Menerima update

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

#### A. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Mengedit file di `src/design-system/`. | Perubahan hilang saat `npm run ds:sync` berikutnya. | Ubah di repo DoT UI, lalu sync. |
| Menulis import CSS DoT UI sebelum Bootstrap. | Warna dan ukuran kembali ke bawaan Bootstrap. | Ikuti urutan di `src/main.tsx` langkah 8. |
| Lupa `npm run docs:build` di repo DoT UI. | Script sync berhenti karena `dist/css/dot-ui.css` tidak ada. | Jalankan `npm run docs:build` dulu. |
| Memasang versi Bootstrap yang berbeda dari DoT UI. | Tampilan komponen rusak. | Samakan dengan versi di `package.json` repo DoT UI. |
| Menulis `import { Button } from './design-system/components/button/Button'`. | Path import tidak seragam dan sulit dipindah ke Panduan B nanti. | Selalu import dari `@globalxtreme/dot-ui`. |


### Panduan B: Microservice atau micro-frontend

#### B. Kapan cocok

- Ada beberapa aplikasi frontend, masing-masing punya repo sendiri.
- Setiap tim merilis aplikasinya sendiri, dengan jadwal sendiri.
- Perusahaan punya registry npm privat.

Tidak cocok jika hanya ada satu aplikasi (pakai Panduan A), atau jika semua aplikasi berada dalam satu repo (pakai Panduan C).

Di cara ini DoT UI dibangun dengan Vite "library mode". Library mode adalah mode Vite untuk membangun pustaka, bukan aplikasi. Hasilnya satu file `dist/dot-ui.js` yang dipasang oleh setiap layanan sebagai paket `@globalxtreme/dot-ui` dengan nomor versi.

#### B. Diagram folder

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

#### B. Bagian 1: merilis DoT UI ke registry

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
  "version": "0.9.0",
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
    "@floating-ui/dom": "1.8.0",
    "bootstrap": "6.0.0-alpha.2",
    "react": ">=19.0.0",
    "react-dom": ">=19.0.0"
  }
}
```

Arti `peerDependencies`: paket ini butuh React dan Bootstrap, tetapi tidak membawanya sendiri. Layanan pemakai yang memasangnya. Dengan begitu hanya ada satu salinan React dan satu salinan Bootstrap.

#### B. Bagian 2: memasang di satu layanan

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
    "@floating-ui/dom": "1.8.0",
    "bootstrap": "6.0.0-alpha.2",
    "bootstrap-icons": "1.13.2",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.3.1",
    "typescript": "7.0.2",
    "vite": "8.4.2"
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
npm install --save-exact @globalxtreme/dot-ui@0.9.0
```

Belum punya registry? Anda tetap bisa mencoba. Di repo DoT UI jalankan `npm run build`, lalu `npm pack`. Perintah `npm pack` membuat file `globalxtreme-dot-ui-0.9.0.tgz`. Lalu di folder layanan, ganti perintah kedua di atas dengan perintah ini (sesuaikan lokasi filenya):

```bash
npm install --save-exact ../dot-ui/globalxtreme-dot-ui-0.9.0.tgz
```

11. Jalankan layanan:

```bash
npm run dev
```

12. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`. Anda akan melihat judul "Halo DoT UI", kotak berlatar kuning muda, dan tombol kuning. Klik tombolnya. Angkanya bertambah. Selesai.

#### B. Menghindari React dan Bootstrap ganda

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

#### B. Memasang skill dan AGENTS.md

Jalankan di folder layanan, setelah langkah 10:

```bash
npx dot-ui-install-skill
```

Perintah ini membuat:

- `skills/dot-ui/`: skill DoT UI, disalin dari paket.
- `AGENTS.md`: berisi bagian "DoT UI" yang menunjuk ke skill dan ke `node_modules/@globalxtreme/dot-ui/`.

Simpan keduanya ke Git. Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu dengan satu baris: `Baca AGENTS.md.`

#### B. Menerima update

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

#### B. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Menulis `"@globalxtreme/dot-ui": "^0.9.0"`. | Layanan bisa mendapat versi berbeda tanpa disadari. | Pakai `--save-exact`. |
| Tidak membuat `.npmrc`. | `npm install` mencari paket di registry publik dan gagal. | Buat `.npmrc` seperti langkah 2. |
| Menulis `import '@globalxtreme/dot-ui/dist/css/dot-ui.css'`. | Error, karena path itu tidak dibuka oleh paket. | Tulis `import '@globalxtreme/dot-ui/dot-ui.css'`. |
| Setiap micro-frontend memuat CSS Bootstrap sendiri. | CSS termuat berkali-kali. | Hanya aplikasi induk yang memuat CSS. |
| Versi React berbeda antar layanan di satu halaman. | Error "Invalid hook call". | Samakan versi, lalu periksa dengan `npm ls react`. |
| Lupa `npx dot-ui-install-skill` setelah update. | AI agent memakai aturan versi lama. | Jalankan setiap kali versi DoT UI naik. |


### Panduan C: Monorepo

#### C. Kapan cocok

- Ada beberapa aplikasi frontend dan semuanya berada dalam satu repo.
- Anda ingin perubahan token atau komponen langsung terasa di semua aplikasi, tanpa merilis paket dulu.
- Satu tim, atau beberapa tim yang merilis bersama.

Tidak cocok jika tiap aplikasi punya repo dan jadwal rilis sendiri. Untuk itu pakai Panduan B.

Panduan ini memakai npm workspaces. Workspaces adalah fitur npm untuk mengelola banyak paket dalam satu repo dengan satu kali `npm install`.

#### C. Diagram folder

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

#### C. Langkah pemasangan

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
  "version": "0.9.0",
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
    "@floating-ui/dom": "1.8.0",
    "@globalxtreme/dot-ui": "0.9.0",
    "@globalxtreme/dot-ui-tokens": "0.9.0",
    "bootstrap": "6.0.0-alpha.2",
    "bootstrap-icons": "1.13.2",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.3.1",
    "typescript": "7.0.2",
    "vite": "8.4.2"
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

#### C. Memasang skill dan AGENTS.md

Skill tidak perlu disalin. Skill sudah ada di `packages/ui/skills/dot-ui/` dan selalu sama dengan versi DoT UI di monorepo. File `AGENTS.md` di akar monorepo (langkah 15) menunjuk ke sana.

Jika AI agent Anda membaca file lain, misalnya `CLAUDE.md` atau `GEMINI.md`, buat file itu di akar monorepo dengan satu baris: `Baca AGENTS.md.`

#### C. Menerima update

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

#### C. Kesalahan umum

| Kesalahan | Akibat | Cara benar |
| --- | --- | --- |
| Lupa `npm run ui:build` setelah mengubah komponen. | Aplikasi masih memakai `dist/dot-ui.js` yang lama. | Jalankan `npm run ui:build`, lalu muat ulang browser. |
| Menjalankan `npm install` di dalam `apps/web`. | Muncul `node_modules` kedua dan paket bisa ganda. | Selalu jalankan `npm install` dari akar monorepo. |
| Versi `@globalxtreme/dot-ui` di aplikasi berbeda dari `packages/ui/package.json`. | npm mencari paket di registry dan gagal. | Samakan kedua nomor versi. |
| Mengedit `packages/ui/tokens/tokens.json`. | File itu sudah tidak ada. Token dibaca dari `packages/tokens`. | Ubah `packages/tokens/tokens.json`. |
| Aplikasi mengimpor file dari `packages/ui/components/` secara langsung. | Aplikasi bergantung pada susunan folder DoT UI. | Import hanya dari `@globalxtreme/dot-ui`. |
| Versi React berbeda antar aplikasi. | npm memasang dua salinan React. | Samakan versi di semua `package.json`. |


### Tabel perbandingan

| Hal | A. Monolith | B. Microservice | C. Monorepo |
| --- | --- | --- | --- |
| Jumlah aplikasi | Satu | Banyak, repo terpisah | Banyak, satu repo |
| Letak DoT UI | `src/design-system/` (salinan) | `node_modules/@globalxtreme/dot-ui` (paket) | `packages/tokens` dan `packages/ui` (sumber) |
| Butuh registry privat | Tidak | Ya | Tidak |
| Cara menerima update | `git pull` di repo DoT UI, lalu `npm run ds:sync` | `npm install --save-exact` versi baru | Langsung, lalu `npm run ui:build` |
| Kecepatan update sampai ke aplikasi | Sedang | Paling lambat, tetapi paling terkendali | Paling cepat |
| Versi antar aplikasi bisa berbeda | Tidak berlaku | Ya | Tidak, semua ikut versi di repo |
| Risiko React atau Bootstrap ganda | Rendah | Sedang, dijaga `peerDependencies` dan `dedupe` | Rendah, satu `node_modules` |
| Cara memasang skill | Otomatis oleh `npm run ds:sync` | `npx dot-ui-install-skill` | Tidak disalin, `AGENTS.md` menunjuk ke `packages/ui` |
| Tingkat kesulitan awal | Paling mudah | Sedang | Sedang |
| Cocok untuk | Tim kecil, satu produk | Banyak tim, rilis sendiri-sendiri | Banyak aplikasi, rilis bersama |

Cara memilih dengan cepat:

1. Hanya satu aplikasi? Pakai A.
2. Banyak aplikasi di repo terpisah? Pakai B.
3. Banyak aplikasi di satu repo? Pakai C.

Pindah dari A ke B atau C tidak mengubah kode halaman, karena semua panduan mengimpor dari `@globalxtreme/dot-ui`. Yang berubah hanya cara pasang dan satu baris import CSS.

## 12. Glosarium

Daftar istilah yang dipakai di dokumen ini, urut abjad.

| Istilah | Arti |
| --- | --- |
| AI agent | Asisten kode berbasis AI yang bisa membaca file dan menjalankan perintah. |
| Aksesibilitas | Sifat antarmuka yang bisa dipakai semua orang, termasuk pengguna keyboard dan pembaca layar. |
| Alpha | Tahap awal sebuah rilis. Belum final dan masih bisa berubah. |
| ARIA | Kumpulan atribut HTML untuk memberi keterangan kepada pembaca layar. Contoh: `aria-label`. |
| Breaking change | Perubahan yang membuat kode lama tidak berjalan tanpa diubah. |
| Breakpoint | Lebar layar tempat tata letak berganti. Contoh: `md` adalah 768px. |
| Build | Proses otomatis yang mengubah file sumber menjadi file siap pakai. |
| CDN | Layanan yang menyajikan file dari internet, sehingga file tidak perlu dipasang di proyek. |
| Changelog | Catatan perubahan setiap versi. |
| Class | Nama yang ditulis di atribut `class` elemen HTML untuk memberinya gaya. |
| Deprecated | Masih ada, tetapi akan dihapus. Jangan dipakai di kode baru. |
| Design system | Paket aturan tampilan, token, dan komponen yang dipakai bersama. |
| Fokus | Keadaan saat sebuah elemen dipilih dengan keyboard dan siap menerima input. |
| Hardcode | Menulis nilai langsung di kode, misalnya `#F9C900`, alih-alih memakai token. |
| Hooks | Fungsi React yang namanya diawali `use`, misalnya `useState`. |
| Komponen | Potongan antarmuka yang bisa dipakai ulang, misalnya Button. |
| Kontras | Perbandingan terang dan gelap antara teks dan latarnya. |
| Layer CSS | Fitur CSS (`@layer`) untuk mengatur gaya mana yang menang. Bootstrap 6 memakainya. |
| Micro-frontend | Beberapa aplikasi frontend kecil yang digabung menjadi satu tampilan. |
| Monolith | Satu aplikasi dalam satu proyek. |
| Monorepo | Satu repo yang berisi beberapa paket dan aplikasi. |
| npm | Alat untuk memasang paket JavaScript. |
| Paket | Kumpulan kode yang bisa dipasang ke proyek lain. |
| Pembaca layar | Program yang membacakan isi layar untuk pengguna tunanetra. |
| Pin versi | Menulis versi paket secara persis, tanpa tanda `^` atau `~`, supaya tidak naik sendiri. |
| Props | Pengaturan yang dikirim ke komponen React. |
| Registry | Daftar resmi. Di DoT UI: `components/registry.json`. Bisa juga berarti server tempat paket npm disimpan. |
| Repo | Singkatan dari repositori. Folder proyek yang riwayat perubahannya dicatat oleh Git. |
| Semver | Aturan penomoran versi MAJOR.MINOR.PATCH. |
| Skill | Folder berisi petunjuk kerja untuk AI agent. |
| Spec | Singkatan dari spesifikasi. Dokumen yang menjelaskan satu komponen. |
| State | Keadaan komponen pada satu waktu, misalnya hover atau disabled. |
| Sumber kebenaran | Tempat asli sebuah informasi. Tempat lain hanya salinan. |
| Token | Nama untuk nilai desain, misalnya `--xui-primary`. |
| TypeScript | JavaScript dengan tipe data. |
| Utilitas | Class kecil dengan satu tugas, misalnya `mb-3` untuk jarak bawah. |
| Variabel CSS | Nilai bernama di CSS, ditulis `--nama` dan dipakai dengan `var(--nama)`. |
| Varian | Pilihan gaya dari komponen yang sama. |
| WCAG | Standar internasional aksesibilitas web. DoT UI menargetkan tingkat AA. |

## 13. Yang Baru

### Cara membaca bagian ini

Bagian ini merangkum perubahan setiap versi DoT UI, dari yang terbaru ke yang terlama. Isinya dibuat otomatis oleh `npm run docs:build` dari file `CHANGELOG.md`. Changelog adalah catatan resmi perubahan setiap versi.

Setiap versi berisi kelompok berikut:

- **Ditambah**: token, komponen, atau fitur baru.
- **Diubah**: perubahan yang tidak merusak kode pemakai.
- **Diperbaiki**: perbaikan bug.
- **Deprecated**: hal yang akan dihapus, beserta penggantinya.
- **Dihapus**: hal yang sudah dihapus.
- **Catatan migrasi**: langkah mengubah kode pemakai saat naik ke versi itu. Versi dengan label "Perlu migrasi" punya bagian ini.

> Jangan mengubah bagian ini di file dokumen. Tulis perubahan di `CHANGELOG.md`, lalu jalankan `npm run docs:build`.


### Versi 0.9.0 (terbaru)

Dirilis 13 Desember 2026. Isi: 3 ditambah · 1 diubah.

#### Ditambah

- Bagian "Yang Baru" di design-system.html dan DESIGN_SYSTEM.md (bagian 13). Isinya semua versi dari 0.1.0 sampai sekarang, yang terbaru di atas. Setiap versi tampil sebagai kartu dengan tanggal, ringkasan jumlah perubahan, daftar Ditambah, Diubah, Diperbaiki, dan Catatan migrasi. Versi terbaru diberi badge "Terbaru". Versi yang punya catatan migrasi diberi badge "Perlu migrasi".
- Tautan "Yang baru" di bilah atas design-system.html. Badge versi di sebelah nama DoT UI juga membuka bagian ini.
- `npm run docs:build` membaca `CHANGELOG.md` dan membangkitkan bagian Yang Baru. Build berhenti dengan pesan jelas jika judul versi tidak berbentuk `## X.Y.Z - YYYY-MM-DD`, atau jika versi teratas berbeda dengan `package.json`.

#### Diubah

- Template Admin memakai `@globalxtreme/dot-ui` versi 0.9.0.

### Versi 0.8.1

Dirilis 13 Desember 2026. Isi: 2 diubah · 1 diperbaiki.

#### Diubah

- Template Admin sekarang punya bagian sendiri di dokumentasi (bagian 7), bukan lagi subbagian Pola Layout. Isinya pratinjau hidup kerangka admin dengan dasbor, tab kode HTML dan React, susunan folder, langkah membuat proyek, cara menambah halaman, dan aturan template. Nomor bagian sesudahnya bergeser satu.
- File content bisa memakai blok `<!-- tabs:mulai -->` dan `<!-- tabs:selesai -->` berisi satu kode html dan satu kode tsx. Di design-system.html, blok ini menjadi pratinjau hidup dengan tab HTML dan React.

#### Diperbaiki

- Admin Layout versi HTML: tombol menu dengan atribut `data-xui-admin-toggle` meringkas dan melebarkan menu. Di mode ringkas, submenu Sidebar disembunyikan.

### Versi 0.8.0

Dirilis 13 Desember 2026. Isi: 6 ditambah · 2 diperbaiki.

#### Ditambah

- Template Admin di `templates/admin/`: aplikasi admin siap jalan mirip AdminLTE, dibangun dari komponen DoT UI. Isinya login, dasbor, 11 halaman contoh, halaman "tidak ditemukan", menu bertingkat yang bisa diringkas, Drawer di layar kecil, mode gelap, dan router hash.
- Perintah `npm run admin:dev`, `npm run admin:build`, dan `npm run admin:new <folder>`. Perintah `dot-ui-admin` untuk membuat proyek admin dari paket yang sudah terpasang.
- Komponen Admin Layout: kerangka aplikasi admin dengan menu samping setinggi layar, bilah atas, Breadcrumb, dan kaki halaman.
- Komponen Breadcrumb: jejak lokasi halaman memakai class `breadcrumb` Bootstrap 6.
- Sidebar: submenu satu tingkat lewat `children` pada butir menu, dan `defaultOpen`. Prop `href` sekarang boleh kosong untuk butir induk.
- Bagian "Template Admin" di Pola Layout.

#### Diperbaiki

- `IconButton` sekarang menerima nama ikon berupa teks, misalnya `icon="pencil"`. Sebelumnya teks itu tampil apa adanya, bukan sebagai ikon. Contoh halaman tiket, pengguna, pengaturan, board, dan login memakai bentuk ini.
- Contoh halaman form memakai label "Manajemen", bukan "Management".

### Versi 0.7.1

Dirilis 13 Desember 2026. Isi: 4 ditambah · 1 diubah · 3 diperbaiki.

Hasil audit menyeluruh terhadap brief dan screenshot.

#### Ditambah

- Class `xui-toolbar-search`: kotak cari selebar 416px di bilah alat, seperti di halaman pengguna.
- Bagian "Kerangka setiap halaman" di Pola Layout. Contoh halaman notifikasi, log aktivitas, panduan, dan yang baru sekarang menampilkan Navbar judul di atasnya.
- Contoh HTML untuk state loading dan error yang belum ada: Input (loading), Checkbox (loading), Radio (loading dan error), Switch (loading dan error), dan Choice Card (loading).
- Tabel "Selisih contoh halaman dengan screenshot" di Temuan Inkonsistensi.

#### Diubah

- Nilai yang tidak terlihat di referensi sekarang berlabel `KETETAPAN` dan berlaku sebagai standar DoT UI. Bagian daftarnya di Temuan Inkonsistensi bernama "Daftar Ketetapan". Di `tokens.json`, token seperti ini memakai `"source": "KETETAPAN"`.

#### Diperbaiki

- Radio dan Switch memberi `aria-invalid="true"` saat ada error.
- 21 spec komponen sekarang punya poin "Keyboard" di bagian Aksesibilitas.
- Versi komponen di `registry.json` dinaikkan sesuai perubahan 0.6.0 dan 0.7.0: Accordion, Activity Feed, Alert, Card, Checkbox, dan Password Input ke 1.1.0. Date Range ke 2.0.0. Radio ke 1.0.1. Switch ke 1.1.1.

### Versi 0.7.0

Dirilis 13 Desember 2026. Isi: 3 ditambah · 2 diubah.

#### Ditambah

- `DatePicker` (di file Date Range): satu kotak tanggal dengan kalender yang sama.
- `formatDateShort`: mengubah `2026-12-13` menjadi `13 Des 2026`.
- Date Range: prop `placeholder`, `todayLabel`, dan `hideLabel`.

#### Diubah

- Date Range tidak lagi memakai kalender bawaan browser. Kalendernya dibuat sendiri mengikuti screenshot: kepala gradasi krem, nama bulan di tengah, minggu mulai Senin, hari ini berupa lingkaran krem, dan tombol "Hari ini" di kaki.
- Nilai bawaan `startLabel` dan `endLabel` menjadi "Tanggal awal" dan "Tanggal akhir". Keduanya sekarang hanya dibaca pembaca layar.

#### Catatan migrasi

1. Props React lama tetap berlaku. Format nilainya tetap `YYYY-MM-DD`.
2. Di HTML, ganti `input[type=date]` di dalam `div.xui-date-range-part` dengan kotak pemicu dan panel baru. Salin susunannya dari spec Date Range.
3. Hapus label kecil "Dari" dan "Sampai" yang tampil di atas kotak. Ganti dengan `span.visually-hidden`.

### Versi 0.6.0

Dirilis 13 Desember 2026. Isi: 14 ditambah · 7 diubah.

Versi ini menyamakan komponen dan contoh halaman dengan 18 screenshot referensi.

#### Ditambah

- Komponen Board Table: tabel tugas per grup dengan baris yang bisa digeser, lewat mouse atau keyboard.
- Komponen Profile Menu: tombol profil dan panel akun di Navbar.
- `IconButton` (di Button), `NavbarSearch` (di Navbar), `AlertPanel` dan `DangerZone` (di Alert).
- Activity Feed bentuk kartu (`variant="cards"`) untuk log aktivitas.
- Accordion bentuk kartu (`variant="cards"`) dengan Badge dan tombol aksi, untuk halaman pengaturan.
- Alert `tone="note"`: kotak krem untuk tips.
- Card: prop `icon`, `collapsible`, dan `defaultCollapsed`.
- Input: prop `iconStart`, `iconEnd`, `tinted`, dan `labelAction`. Password Input: prop `iconStart`, `tinted`, dan `labelAction`.
- Table: prop `caution` dan `flush`, kolom `className`, serta class bantu `xui-table-user`, `xui-table-actions`, `xui-table-code`, dan `xui-table-check`.
- Checkbox: prop `hideLabel`. Button: varian `danger-ghost`.
- Badge: class `xui-badge-caps` dan `xui-badge-code`.
- Token warna emas (`gold-050` sampai `gold-700`), `accent-subtle`, `accent-text`, `primary-muted`, `primary-soft`, `primary-border-subtle`, serta ukuran `control-xs`, `hero`, `row`, dan `menu`.
- Sembilan contoh halaman baru: kotak masuk tiket, analitik, board, pengaturan, profil, notifikasi, log aktivitas, yang baru, dan panduan pengguna.
- Class tata letak `xui-toolbar`, `xui-split`, `xui-definition`, `xui-doc`, dan `xui-release-*`.

#### Diubah

- Warna utama (`--xui-primary`) dari kuning `#F9C900` menjadi emas `#EDC75B`, mengikuti screenshot. Kuning PPT tetap ada sebagai `--xui-color-yellow-500` dan dipakai di logo.
- Garis tepi kartu dan kontrol lebih terang. Sudut `md` menjadi 8px. Tinggi kontrol `md` menjadi 38px.
- Page Hero: tampilan spanduk krem sekarang bawaan. Tombol aksi berada di bawah keterangan.
- Pagination: tombol "Sebelumnya" dan "Berikutnya" berbentuk pil, halaman aktif berbentuk lingkaran emas.
- Stat Card: ikon di kiri, label huruf besar, angka berwarna, dan batang kemajuan.
- Chip Filter aktif berwarna ungu muda. Segmented Control aktif berwarna emas. Choice Card terpilih berlatar krem.
- Halaman login: form di kiri, panel gelap di kanan. Contoh daftar ditulis ulang menjadi halaman daftar pengguna.

#### Catatan migrasi

Versi ini masih 0.x, jadi perubahan yang merusak boleh terjadi di versi MINOR. Ikuti langkah berikut saat naik dari 0.5.0.

1. Select bukan lagi elemen `select` bawaan. Ganti `onChange={(event) => setNilai(event.target.value)}` menjadi `onChange={setNilai}`. Di HTML, ganti `<select class="form-control xui-select">` dengan susunan baru di spec Select.
2. Combobox: susunan HTML berubah. Salin ulang dari spec Combobox. Props lama tetap berlaku.
3. Page Hero: hapus `variant="highlight"` dan class `xui-page-hero-highlight`. Untuk kepala tanpa latar, pakai `variant="plain"` atau class `xui-page-hero-plain`. Di HTML, pindahkan `div.xui-page-hero-actions` ke dalam `div.xui-page-hero-main`.
4. Stat Card: di HTML, pindahkan `span.xui-stat-card-icon` ke sebelum `div.xui-stat-card-main`.
5. Pagination: di HTML, tombol sebelumnya dan berikutnya memakai class `xui-pagination-step` dan berisi teks.
6. Choice Card: ikon centang dihapus. Hapus elemen ikon centang dari HTML Choice Card.
7. Jika ada kode yang bergantung pada warna `#F9C900` lewat `--xui-primary`, ganti ke `--xui-color-yellow-500`.

### Versi 0.5.0

Dirilis 13 Desember 2026. Isi: 3 ditambah · 2 diubah.

#### Ditambah

- File logo resmi GlobalXtreme di `assets/logo/`.
- Komponen Logo (wordmark dan ikon) yang berganti versi otomatis di mode terang dan gelap.
- Prop `logo` pada Navbar.

#### Diubah

- Contoh Navbar, halaman login, dashboard, dan daftar sekarang memakai logo resmi, bukan huruf "GX".
- Bagian Brand menampilkan logo dan aturan pemakaiannya.

### Versi 0.4.0

Dirilis 13 Desember 2026. Isi: 1 ditambah.

#### Ditambah

- Komponen baru, berstatus stable: Combobox, Date Range, Chart Card, Kanban, Calendar, dan Timeline. Tidak ada token baru.

### Versi 0.3.0

Dirilis 13 Desember 2026. Isi: 5 ditambah · 1 diubah · 2 diperbaiki.

#### Ditambah

- Pola layout dan empat halaman contoh: login, dashboard, form, dan daftar. Class tata letak baru di `src/base.css`: `xui-shell`, `xui-shell-body`, `xui-page`, `xui-page-narrow`, `xui-form-actions`, dan keluarga `xui-auth`.
- Panduan implementasi untuk monolith, microservice atau micro-frontend, dan monorepo, beserta tabel perbandingan.
- Script `scripts/install-skill.mjs` (perintah `npx dot-ui-install-skill`) untuk memasang skill dan `AGENTS.md` di proyek pemakai.
- File opsional `dot-ui.config.json` untuk memindahkan lokasi `tokens.json`. Dipakai di monorepo.
- File tipe TypeScript di `dist/types/`, dibuat oleh `npm run build`.

#### Diubah

- Breaking change: pintu impor CSS berganti dari `@globalxtreme/dot-ui/css` menjadi `@globalxtreme/dot-ui/dot-ui.css`. Nama lama ditolak TypeScript karena tidak berakhiran `.css`.

#### Diperbaiki

- Kelompok aksi di kepala Card sekarang rata kanan.
- Contoh `Select` di dokumen memakai prop `options`, sesuai komponennya.

#### Catatan migrasi

Ganti baris `import '@globalxtreme/dot-ui/css';` menjadi `import '@globalxtreme/dot-ui/dot-ui.css';`.

### Versi 0.2.0

Dirilis 13 Desember 2026. Isi: 1 ditambah.

#### Ditambah

- Komponen tambahan dari screenshot, berstatus stable: Avatar, Menu, Drawer, Search Input, Password Input, Chip Filter, Segmented Control, Stat Card, Page Hero, Choice Card, Accordion, dan Activity Feed.

### Versi 0.1.0

Dirilis 13 Desember 2026. Isi: 6 ditambah.

Rilis pertama.

#### Ditambah

- Token desain di `tokens/tokens.json`: warna primitif dan semantik untuk mode terang dan gelap, gradien, tipografi, jarak, ukuran, radius, bayangan, garis tepi, z-index, breakpoint, grid, gerak, dan opasitas.
- Jembatan token ke variabel Bootstrap 6.0.0-alpha.2.
- Komponen berstatus stable: Button, Input, Select, Checkbox, Radio, Switch, Card, Modal, Table, Badge, Alert, Toast, Tabs, Navbar, Sidebar, Pagination, Tooltip, Empty State, dan Skeleton.
- Script `docs:build`, `ds:check`, dan `ds:new`.
- Skill untuk AI agent di `skills/dot-ui/`.
- Dokumen `docs/DESIGN_SYSTEM.md` dan `docs/design-system.html`.
