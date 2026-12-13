// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/board.md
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
