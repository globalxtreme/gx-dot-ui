<!-- HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build -->
# Resep halaman DoT UI

DoT UI 0.9.0. Bootstrap 6.0.0-alpha.2.

## Kerangka aplikasi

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

## Kerangka setiap halaman

Screenshot "header setiap page" menunjukkan bilah atas yang sama di semua halaman. Bilah ini adalah Navbar bentuk judul: tombol menu, judul halaman, lalu di kanan kotak cari, tombol muat ulang, pilihan bahasa, tombol mode gelap, notifikasi, dan tombol profil. Susunan lengkapnya ada di spec Navbar.

Aturan:

1. Pasang Navbar satu kali di kerangka aplikasi, bukan di setiap halaman. Halaman cukup mengirim judulnya ke Navbar.
2. Judul di Navbar sama dengan nama menu yang sedang dibuka, misalnya "Kotak masuk" atau "Log aktivitas".
3. Contoh halaman di bagian ini menampilkan Navbar di kode HTML supaya terlihat utuh. Kode React-nya hanya berisi `main`, karena Navbar sudah dipasang di kerangka.

## Aplikasi admin siap pakai

Untuk memulai aplikasi admin baru, pakai Template Admin. Penjelasan lengkap, pratinjau hidup, dan langkah pemasangannya ada di bagian "Template Admin".

## Class tata letak tambahan

Class berikut ada di `src/base.css`. Semuanya dipakai di contoh halaman.

| Class | Kegunaan | Dipakai di |
| --- | --- | --- |
| `xui-toolbar` | Bilah alat di atas tabel. Anak dengan `xui-toolbar-grow` melebar. Anak dengan `xui-toolbar-search` selebar 416px. Anak dengan `xui-toolbar-end` menempel di kanan. | Daftar pengguna, tiket, log aktivitas, board. |
| `xui-split` | Judul dan keterangan di kiri, isi di kanan. Menumpuk di bawah 1024px. | Profil (bagian "Sesi browser"). |
| `xui-definition` | Daftar pasangan nama dan nilai memakai `dl`, `dt`, `dd`. | Profil (rincian akun). |
| `xui-doc` | Daftar isi di kiri, isi dokumen di kanan. Pakai bersama `xui-doc-nav`, `xui-doc-nav-label`, `xui-doc-link`, dan `xui-doc-content`. | Panduan pengguna. |
| `xui-release-head`, `xui-release-meta`, `xui-release-label`, `xui-release-list` | Susunan kartu catatan rilis. | Yang baru. |
| `xui-auth`, `xui-auth-main`, `xui-auth-form`, `xui-auth-top`, `xui-auth-title`, `xui-auth-foot`, `xui-auth-panel`, `xui-auth-art`, `xui-auth-tagline` | Susunan halaman login. | Login. |

## Daftar contoh halaman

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

## Grid dan breakpoint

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

## Aturan jarak

| Antara | Token | Class utilitas |
| --- | --- | --- |
| Bagian besar halaman | `--xui-space-7` (24px) | sudah diatur `xui-page` |
| Card yang berdampingan | `--xui-grid-gutter` (24px) | `g-4` pada `row` |
| Field di dalam form | `--xui-space-5` (16px) | `vstack gap-4` |
| Tombol yang bersebelahan | `--xui-space-3` (8px) | `hstack gap-2` |
| Ikon dan teksnya | `--xui-space-3` (8px) | sudah diatur komponen |

Pakai `vstack` untuk menumpuk ke bawah dan `hstack` untuk menjajarkan ke samping. Jangan memberi `margin` satu per satu pada setiap elemen.

## Pola form

1. Satu kolom untuk form pendek. Dua kolom (`row g-4` dengan `md:col-6`) hanya untuk field yang berpasangan, misalnya nama depan dan nama belakang.
2. Field dikelompokkan dalam Card. Setiap Card punya judul.
3. Label di atas kontrol. Field wajib diberi bintang merah.
4. Tombol berada di `div.xui-form-actions`, rata kanan. Urutannya: tombol sekunder, lalu tombol utama.
5. Kesalahan satu field tampil di bawah field itu. Kesalahan seluruh form tampil sebagai Alert di atas form.
6. Aksi berbahaya, misalnya menghapus akun, ditaruh paling bawah di dalam `DangerZone` (lihat komponen Alert), dan meminta konfirmasi lewat Modal.

## Pola keadaan halaman

Setiap halaman yang memuat data harus menangani empat keadaan:

| Keadaan | Yang ditampilkan |
| --- | --- |
| Memuat pertama kali | Skeleton atau prop `loading` pada komponen. |
| Ada data | Isi sebenarnya. |
| Kosong | Empty State dengan tombol aksi. |
| Gagal | Empty State varian error atau Alert dengan tombol "Coba lagi". |

## Apa itu Template Admin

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

## Coba langsung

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

## Susunan folder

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

## Membuat proyek baru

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

## Menambah halaman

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

## Aturan template

1. Halaman di `templates/admin/src/pages/` dibangkitkan oleh `npm run docs:build` dari blok kode React di `content/pages/`. Di repo DoT UI, ubah file di `content/pages/`, bukan di `src/pages/`. Di proyek hasil `admin:new`, file itu sudah menjadi milik proyek dan boleh diubah.
2. Login di template menerima username dan password apa pun. Ganti isi `onMasuk` di `src/App.tsx` dengan panggilan API login sebelum dipakai sungguhan.
3. Data di `src/data.tsx` hanya contoh. Ganti dengan data dari API.

## Halaman login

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

## Halaman daftar pengguna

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

## Halaman kotak masuk tiket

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

## Halaman analitik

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

## Halaman board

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

## Halaman pengaturan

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

## Halaman profil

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

## Halaman notifikasi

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

## Halaman log aktivitas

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

## Halaman yang baru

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

## Halaman panduan pengguna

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

## Halaman dashboard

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

## Halaman form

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
