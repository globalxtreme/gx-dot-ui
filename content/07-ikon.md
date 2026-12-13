# Ikon

DoT UI memakai Bootstrap Icons versi {{icons}}. Ikon dimuat sebagai font. Setiap ikon ditulis sebagai elemen `<i>` dengan dua class: `bi` dan `bi-<nama>`.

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@{{icons}}/font/bootstrap-icons.min.css">
```

Di proyek dengan Vite, pasang paketnya lalu impor satu kali di file masuk aplikasi:

```bash
npm install --save-exact bootstrap-icons@{{icons}}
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

# Ilustrasi

Screenshot referensi tidak memuat ilustrasi. Empty State memakai ikon di dalam lingkaran sebagai pengganti ilustrasi.

Jika nanti ilustrasi ditambahkan, ikuti aturan ini:

1. Simpan sebagai SVG di folder komponen yang memakainya.
2. Warna di dalam SVG memakai `currentColor` atau variabel `--xui-`, supaya ikut berubah di mode gelap.
3. Ilustrasi hiasan diberi `aria-hidden="true"`.
4. Foto mengikuti gaya gambar di bagian Brand: komposisi rule of thirds, nuansa terang dan hangat.
