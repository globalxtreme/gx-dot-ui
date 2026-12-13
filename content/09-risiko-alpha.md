# Versi yang dipakai

DoT UI memakai Bootstrap {{bootstrap}}. Versi ini ditulis persis di `package.json`, tanpa tanda `^` atau `~`. Tanda itu membolehkan npm memasang versi lebih baru secara otomatis. Untuk versi alpha, hal itu berbahaya.

Yang perlu diketahui tentang Bootstrap 6:

- Statusnya alpha. Nama class, variabel, dan API JavaScript masih bisa berubah di rilis berikutnya.
- Dipasang dari npm dengan tag `next`, bukan `latest`.
- Butuh browser baru: Chrome dan Edge 138, Firefox 147, Safari 26, atau yang lebih baru. Sebabnya, Bootstrap 6 memakai fitur CSS baru seperti `light-dark()` dan `@layer`.
- Popper diganti Floating UI. Paket `@floating-ui/dom` versi {{floating}} wajib dipasang.
- `react-bootstrap` belum mendukung Bootstrap 6. Versi stabilnya (2.x) dibuat untuk Bootstrap 5, dan versi 3 beta tidak menyatakan dukungan untuk Bootstrap 6. Karena itu DoT UI menulis komponen React sendiri di atas class dan JavaScript Bootstrap 6.

# Perbedaan Bootstrap 5 dan Bootstrap 6

Hanya sintaks Bootstrap 6 yang boleh dipakai. Sintaks berarti cara menulis. Perintah `npm run ds:check` menolak sintaks Bootstrap 5.

<!-- build:bootstrap5 -->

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

# Cara token DoT UI terhubung ke Bootstrap 6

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@{{bootstrap}}/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@{{icons}}/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="dist/css/dot-ui.css">
```

# Risiko Alpha

| Risiko | Dampak | Cara mengurangi |
| --- | --- | --- |
| Nama class berubah di rilis berikutnya | Tampilan komponen rusak | Class Bootstrap hanya ditulis di dalam folder `components/`. Aplikasi memakai komponen DoT UI, jadi perbaikan cukup di satu tempat. |
| Nama variabel `--bs-` berubah | Token tidak lagi sampai ke Bootstrap | Semua jembatan ada di satu daftar: kunci `bootstrap` di `tokens/tokens.json`. |
| API JavaScript berubah | Tooltip atau komponen lain berhenti bekerja | Hanya Tooltip React yang mengimpor JavaScript Bootstrap. Modal, Toast, dan Tabs React memakai fitur bawaan browser dan React. |
| Bug yang belum diperbaiki | Perilaku aneh di browser tertentu | Uji di semua browser yang didukung sebelum rilis. |
| Browser lama tidak didukung | Halaman tampil tanpa warna yang benar | Periksa versi browser pengguna. Tampilkan pesan jika browser terlalu lama. |
| Dokumentasi resmi belum lengkap | Sulit mencari jawaban | Kode sumber di `node_modules/bootstrap/scss` adalah acuan terakhir. |
| Versi naik tanpa sengaja | Perubahan masuk tanpa diuji | Versi dipin. `npm run ds:check` gagal jika versi di `package.json` berbeda dari `components/registry.json`. |

# Cara Upgrade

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
