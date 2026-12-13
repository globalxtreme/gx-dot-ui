# Halaman log aktivitas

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
