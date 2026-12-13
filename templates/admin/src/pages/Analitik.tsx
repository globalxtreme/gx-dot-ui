// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/analytics.md
import { useState } from 'react';
import { Avatar, Badge, Button, Card, ChipFilter, PageHero, StatCard, Table, Tabs } from '@globalxtreme/dot-ui';
import type { TableColumn } from '@globalxtreme/dot-ui';

export type TiketRisiko = { id: string; status: string; warnaStatus: 'danger' | 'warning'; prioritas: string; jam: number; petugas: string };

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
