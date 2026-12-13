# Changelog

Semua perubahan DoT UI dicatat di sini. Versi mengikuti semver (MAJOR.MINOR.PATCH). Aturan lengkapnya ada di `CONTRIBUTING.md`.

Format setiap versi:

- **Ditambah**: token atau komponen baru.
- **Diubah**: perubahan yang tidak merusak kode pemakai.
- **Deprecated**: hal yang akan dihapus, beserta penggantinya.
- **Dihapus**: hal yang sudah dihapus.
- **Diperbaiki**: perbaikan bug.
- **Catatan migrasi**: wajib ada jika versi MAJOR naik. Berisi langkah mengubah kode pemakai.

## 0.7.0 - 2026-12-13

### Ditambah

- `DatePicker` (di file Date Range): satu kotak tanggal dengan kalender yang sama.
- `formatDateShort`: mengubah `2026-12-13` menjadi `13 Des 2026`.
- Date Range: prop `placeholder`, `todayLabel`, dan `hideLabel`.

### Diubah

- Date Range tidak lagi memakai kalender bawaan browser. Kalendernya dibuat sendiri mengikuti screenshot: kepala gradasi krem, nama bulan di tengah, minggu mulai Senin, hari ini berupa lingkaran krem, dan tombol "Hari ini" di kaki.
- Nilai bawaan `startLabel` dan `endLabel` menjadi "Tanggal awal" dan "Tanggal akhir". Keduanya sekarang hanya dibaca pembaca layar.

### Catatan migrasi

1. Props React lama tetap berlaku. Format nilainya tetap `YYYY-MM-DD`.
2. Di HTML, ganti `input[type=date]` di dalam `div.xui-date-range-part` dengan kotak pemicu dan panel baru. Salin susunannya dari spec Date Range.
3. Hapus label kecil "Dari" dan "Sampai" yang tampil di atas kotak. Ganti dengan `span.visually-hidden`.

## 0.6.0 - 2026-12-13

Versi ini menyamakan komponen dan contoh halaman dengan 18 screenshot referensi.

### Ditambah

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

### Diubah

- Warna utama (`--xui-primary`) dari kuning `#F9C900` menjadi emas `#EDC75B`, mengikuti screenshot. Kuning PPT tetap ada sebagai `--xui-color-yellow-500` dan dipakai di logo.
- Garis tepi kartu dan kontrol lebih terang. Sudut `md` menjadi 8px. Tinggi kontrol `md` menjadi 38px.
- Page Hero: tampilan spanduk krem sekarang bawaan. Tombol aksi berada di bawah keterangan.
- Pagination: tombol "Sebelumnya" dan "Berikutnya" berbentuk pil, halaman aktif berbentuk lingkaran emas.
- Stat Card: ikon di kiri, label huruf besar, angka berwarna, dan batang kemajuan.
- Chip Filter aktif berwarna ungu muda. Segmented Control aktif berwarna emas. Choice Card terpilih berlatar krem.
- Halaman login: form di kiri, panel gelap di kanan. Contoh daftar ditulis ulang menjadi halaman daftar pengguna.

### Catatan migrasi

Versi ini masih 0.x, jadi perubahan yang merusak boleh terjadi di versi MINOR. Ikuti langkah berikut saat naik dari 0.5.0.

1. Select bukan lagi elemen `select` bawaan. Ganti `onChange={(event) => setNilai(event.target.value)}` menjadi `onChange={setNilai}`. Di HTML, ganti `<select class="form-control xui-select">` dengan susunan baru di spec Select.
2. Combobox: susunan HTML berubah. Salin ulang dari spec Combobox. Props lama tetap berlaku.
3. Page Hero: hapus `variant="highlight"` dan class `xui-page-hero-highlight`. Untuk kepala tanpa latar, pakai `variant="plain"` atau class `xui-page-hero-plain`. Di HTML, pindahkan `div.xui-page-hero-actions` ke dalam `div.xui-page-hero-main`.
4. Stat Card: di HTML, pindahkan `span.xui-stat-card-icon` ke sebelum `div.xui-stat-card-main`.
5. Pagination: di HTML, tombol sebelumnya dan berikutnya memakai class `xui-pagination-step` dan berisi teks.
6. Choice Card: ikon centang dihapus. Hapus elemen ikon centang dari HTML Choice Card.
7. Jika ada kode yang bergantung pada warna `#F9C900` lewat `--xui-primary`, ganti ke `--xui-color-yellow-500`.

## 0.5.0 - 2026-12-13

### Ditambah

- File logo resmi GlobalXtreme di `assets/logo/`.
- Komponen Logo (wordmark dan ikon) yang berganti versi otomatis di mode terang dan gelap.
- Prop `logo` pada Navbar.

### Diubah

- Contoh Navbar, halaman login, dashboard, dan daftar sekarang memakai logo resmi, bukan huruf "GX".
- Bagian Brand menampilkan logo dan aturan pemakaiannya.

## 0.4.0 - 2026-12-13

### Ditambah

- Komponen baru, berstatus stable: Combobox, Date Range, Chart Card, Kanban, Calendar, dan Timeline. Tidak ada token baru.

## 0.3.0 - 2026-12-13

### Ditambah

- Pola layout dan empat halaman contoh: login, dashboard, form, dan daftar. Class tata letak baru di `src/base.css`: `xui-shell`, `xui-shell-body`, `xui-page`, `xui-page-narrow`, `xui-form-actions`, dan keluarga `xui-auth`.
- Panduan implementasi untuk monolith, microservice atau micro-frontend, dan monorepo, beserta tabel perbandingan.
- Script `scripts/install-skill.mjs` (perintah `npx dot-ui-install-skill`) untuk memasang skill dan `AGENTS.md` di proyek pemakai.
- File opsional `dot-ui.config.json` untuk memindahkan lokasi `tokens.json`. Dipakai di monorepo.
- File tipe TypeScript di `dist/types/`, dibuat oleh `npm run build`.

### Diubah

- Breaking change: pintu impor CSS berganti dari `@globalxtreme/dot-ui/css` menjadi `@globalxtreme/dot-ui/dot-ui.css`. Nama lama ditolak TypeScript karena tidak berakhiran `.css`.

### Diperbaiki

- Kelompok aksi di kepala Card sekarang rata kanan.
- Contoh `Select` di dokumen memakai prop `options`, sesuai komponennya.

### Catatan migrasi

Ganti baris `import '@globalxtreme/dot-ui/css';` menjadi `import '@globalxtreme/dot-ui/dot-ui.css';`.

## 0.2.0 - 2026-12-13

### Ditambah

- Komponen tambahan dari screenshot, berstatus stable: Avatar, Menu, Drawer, Search Input, Password Input, Chip Filter, Segmented Control, Stat Card, Page Hero, Choice Card, Accordion, dan Activity Feed.

## 0.1.0 - 2026-12-13

Rilis pertama.

### Ditambah

- Token desain di `tokens/tokens.json`: warna primitif dan semantik untuk mode terang dan gelap, gradien, tipografi, jarak, ukuran, radius, bayangan, garis tepi, z-index, breakpoint, grid, gerak, dan opasitas.
- Jembatan token ke variabel Bootstrap 6.0.0-alpha.2.
- Komponen berstatus stable: Button, Input, Select, Checkbox, Radio, Switch, Card, Modal, Table, Badge, Alert, Toast, Tabs, Navbar, Sidebar, Pagination, Tooltip, Empty State, dan Skeleton.
- Script `docs:build`, `ds:check`, dan `ds:new`.
- Skill untuk AI agent di `skills/dot-ui/`.
- Dokumen `docs/DESIGN_SYSTEM.md` dan `docs/design-system.html`.
