# Halaman analitik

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
