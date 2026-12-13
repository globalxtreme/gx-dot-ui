# Halaman notifikasi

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
