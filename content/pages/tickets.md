# Halaman kotak masuk tiket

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
