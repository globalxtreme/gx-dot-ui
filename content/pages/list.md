# Halaman daftar pengguna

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
