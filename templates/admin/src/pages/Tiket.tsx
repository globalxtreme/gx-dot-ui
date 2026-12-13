// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/tickets.md
import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertPanel, Avatar, Badge, Button, Card, Checkbox, ChipFilter, DateRange, IconButton, Input, PageHero, Pagination, SearchInput, Select, Table } from '@globalxtreme/dot-ui';
import type { DateRangeValue, TableColumn } from '@globalxtreme/dot-ui';

export type Tiket = { id: string; pelanggan: string; judul: string; kategori: string; status: 'Baru' | 'Sedang dikerjakan' | 'Selesai'; petugas: string };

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
