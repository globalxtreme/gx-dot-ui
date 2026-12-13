# Apa itu Template Admin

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

# Coba langsung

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

# Susunan folder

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

# Membuat proyek baru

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

# Menambah halaman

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

# Aturan template

1. Halaman di `templates/admin/src/pages/` dibangkitkan oleh `npm run docs:build` dari blok kode React di `content/pages/`. Di repo DoT UI, ubah file di `content/pages/`, bukan di `src/pages/`. Di proyek hasil `admin:new`, file itu sudah menjadi milik proyek dan boleh diubah.
2. Login di template menerima username dan password apa pun. Ganti isi `onMasuk` di `src/App.tsx` dengan panggilan API login sebelum dipakai sungguhan.
3. Data di `src/data.tsx` hanya contoh. Ganti dengan data dari API.

