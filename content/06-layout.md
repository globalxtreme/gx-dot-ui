# Kerangka aplikasi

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

# Kerangka setiap halaman

Screenshot "header setiap page" menunjukkan bilah atas yang sama di semua halaman. Bilah ini adalah Navbar bentuk judul: tombol menu, judul halaman, lalu di kanan kotak cari, tombol muat ulang, pilihan bahasa, tombol mode gelap, notifikasi, dan tombol profil. Susunan lengkapnya ada di spec Navbar.

Aturan:

1. Pasang Navbar satu kali di kerangka aplikasi, bukan di setiap halaman. Halaman cukup mengirim judulnya ke Navbar.
2. Judul di Navbar sama dengan nama menu yang sedang dibuka, misalnya "Kotak masuk" atau "Log aktivitas".
3. Contoh halaman di bagian ini menampilkan Navbar di kode HTML supaya terlihat utuh. Kode React-nya hanya berisi `main`, karena Navbar sudah dipasang di kerangka.

# Aplikasi admin siap pakai

Untuk memulai aplikasi admin baru, pakai Template Admin. Penjelasan lengkap, pratinjau hidup, dan langkah pemasangannya ada di bagian "Template Admin".

# Class tata letak tambahan

Class berikut ada di `src/base.css`. Semuanya dipakai di contoh halaman.

| Class | Kegunaan | Dipakai di |
| --- | --- | --- |
| `xui-toolbar` | Bilah alat di atas tabel. Anak dengan `xui-toolbar-grow` melebar. Anak dengan `xui-toolbar-search` selebar 416px. Anak dengan `xui-toolbar-end` menempel di kanan. | Daftar pengguna, tiket, log aktivitas, board. |
| `xui-split` | Judul dan keterangan di kiri, isi di kanan. Menumpuk di bawah 1024px. | Profil (bagian "Sesi browser"). |
| `xui-definition` | Daftar pasangan nama dan nilai memakai `dl`, `dt`, `dd`. | Profil (rincian akun). |
| `xui-doc` | Daftar isi di kiri, isi dokumen di kanan. Pakai bersama `xui-doc-nav`, `xui-doc-nav-label`, `xui-doc-link`, dan `xui-doc-content`. | Panduan pengguna. |
| `xui-release-head`, `xui-release-meta`, `xui-release-label`, `xui-release-list` | Susunan kartu catatan rilis. | Yang baru. |
| `xui-auth`, `xui-auth-main`, `xui-auth-form`, `xui-auth-top`, `xui-auth-title`, `xui-auth-foot`, `xui-auth-panel`, `xui-auth-art`, `xui-auth-tagline` | Susunan halaman login. | Login. |

# Daftar contoh halaman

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

# Grid dan breakpoint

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

# Aturan jarak

| Antara | Token | Class utilitas |
| --- | --- | --- |
| Bagian besar halaman | `--xui-space-7` (24px) | sudah diatur `xui-page` |
| Card yang berdampingan | `--xui-grid-gutter` (24px) | `g-4` pada `row` |
| Field di dalam form | `--xui-space-5` (16px) | `vstack gap-4` |
| Tombol yang bersebelahan | `--xui-space-3` (8px) | `hstack gap-2` |
| Ikon dan teksnya | `--xui-space-3` (8px) | sudah diatur komponen |

Pakai `vstack` untuk menumpuk ke bawah dan `hstack` untuk menjajarkan ke samping. Jangan memberi `margin` satu per satu pada setiap elemen.

# Pola form

1. Satu kolom untuk form pendek. Dua kolom (`row g-4` dengan `md:col-6`) hanya untuk field yang berpasangan, misalnya nama depan dan nama belakang.
2. Field dikelompokkan dalam Card. Setiap Card punya judul.
3. Label di atas kontrol. Field wajib diberi bintang merah.
4. Tombol berada di `div.xui-form-actions`, rata kanan. Urutannya: tombol sekunder, lalu tombol utama.
5. Kesalahan satu field tampil di bawah field itu. Kesalahan seluruh form tampil sebagai Alert di atas form.
6. Aksi berbahaya, misalnya menghapus akun, ditaruh paling bawah di dalam `DangerZone` (lihat komponen Alert), dan meminta konfirmasi lewat Modal.

# Pola keadaan halaman

Setiap halaman yang memuat data harus menangani empat keadaan:

| Keadaan | Yang ditampilkan |
| --- | --- |
| Memuat pertama kali | Skeleton atau prop `loading` pada komponen. |
| Ada data | Isi sebenarnya. |
| Kosong | Empty State dengan tombol aksi. |
| Gagal | Empty State varian error atau Alert dengan tombol "Coba lagi". |
