# Halaman dashboard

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
