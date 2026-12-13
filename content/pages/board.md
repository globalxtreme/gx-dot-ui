# Halaman board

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
