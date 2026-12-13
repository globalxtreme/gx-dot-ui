// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/settings.md
import { useState } from 'react';
import { Accordion, Badge, Button, Card, ChipFilter, IconButton, PageHero, Table } from '@globalxtreme/dot-ui';
import type { AccordionItem } from '@globalxtreme/dot-ui';

export type JenisMasalah = { nama: string; kode: string };
export type Kategori = { id: string; nama: string; kode: string; aktif: boolean; jenis: JenisMasalah[] };

const KATEGORI: Kategori[] = [
  { id: 'k1', nama: 'Gangguan Layanan', kode: 'service_incident', aktif: true, jenis: [{ nama: 'Offline', kode: 'offline' }, { nama: 'Lambat / Putus-putus', kode: 'slow_intermittent' }] },
  { id: 'k2', nama: 'Masalah Tagihan', kode: 'billing_problem', aktif: true, jenis: [{ nama: 'Tagihan ganda', kode: 'double_billing' }] },
];

const BAGIAN = [
  { value: 'kategori', label: 'Kategori' },
  { value: 'pengetahuan', label: 'Pengetahuan' },
  { value: 'cabang', label: 'Kantor cabang' },
  { value: 'sub-area', label: 'Sub area' },
  { value: 'prioritas', label: 'Prioritas tiket' },
];

export function HalamanPengaturan({ onUbah, onHapus, onTambah }: { onUbah: (id: string) => void; onHapus: (id: string) => void; onTambah: () => void }) {
  const [bagian, setBagian] = useState(['kategori']);

  const butir: AccordionItem[] = KATEGORI.map((kategori, urutan) => ({
    id: kategori.id,
    title: kategori.nama,
    defaultOpen: urutan === 0,
    flush: true,
    tags: (
      <>
        <Badge tone="danger" appearance="solid">Keluhan</Badge>
        <Badge className="xui-badge-code">{kategori.kode}</Badge>
        <Badge tone={kategori.aktif ? 'success' : 'neutral'} appearance="solid">{kategori.aktif ? 'Aktif' : 'Nonaktif'}</Badge>
        <Badge>{kategori.jenis.length} jenis masalah</Badge>
      </>
    ),
    actions: (
      <>
        <IconButton label={`Ubah ${kategori.nama}`} icon="pencil" shape="square" size="md" onClick={() => onUbah(kategori.id)} />
        <IconButton label={`Hapus ${kategori.nama}`} icon="trash3" shape="square" size="md" onClick={() => onHapus(kategori.id)} />
      </>
    ),
    content: (
      <Table
        flush
        caption={`Jenis masalah untuk ${kategori.nama}`}
        columns={[
          { key: 'nama', header: 'Jenis masalah', render: (jenis: JenisMasalah) => <strong>{jenis.nama}</strong> },
          { key: 'kode', header: 'Kode', render: (jenis: JenisMasalah) => <code className="xui-table-code xui-table-code-accent">{jenis.kode}</code> },
        ]}
        rows={kategori.jenis}
        rowKey={(jenis) => jenis.kode}
      />
    ),
  }));

  return (
    <main className="xui-page">
      <PageHero eyebrow="Manajemen" title="Pengaturan Sistem" description="Kelola kategori, jenis masalah, kantor cabang, dan prioritas tiket." icon="gear" />
      <Card padding="sm">
        <ChipFilter label="Bagian pengaturan" multiple={false} options={BAGIAN} value={bagian} onChange={(nilai) => setBagian(nilai.length > 0 ? nilai : ['kategori'])} />
      </Card>
      <Card>
        <div className="vstack gap-4">
          <PageHero
            variant="plain"
            title="Kategori"
            description="Keluhan dan Informasi punya daftar terpisah."
            actions={
              <>
                <Button variant="secondary" size="sm" iconStart={<i className="bi bi-trash3" aria-hidden="true" />}>Sampah</Button>
                <Button size="sm" iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />} onClick={onTambah}>Tambah kategori</Button>
              </>
            }
          />
          <div className="xui-accordion-group mb-0">
            <span className="xui-accordion-group-dot" aria-hidden="true" />
            <span>Keluhan</span>
            <Badge pill>{KATEGORI.length}</Badge>
            <span className="xui-accordion-group-note">Kategori yang dipakai saat jenis tiket adalah Keluhan.</span>
          </div>
          <Accordion variant="cards" items={butir} />
        </div>
      </Card>
    </main>
  );
}
