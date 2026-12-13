// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/list.md
import { useState } from 'react';
import { Avatar, Badge, Button, Card, IconButton, PageHero, Pagination, SearchInput, Select, Table } from '@globalxtreme/dot-ui';
import type { TableColumn } from '@globalxtreme/dot-ui';

export type Pengguna = { id: string; nama: string; email: string; username: string; role: 'Super Admin' | 'Editor'; login: string; aktif: boolean; terakhirMasuk: string };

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
