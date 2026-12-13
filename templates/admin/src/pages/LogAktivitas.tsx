// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/activity-log.md
import { useState } from 'react';
import { ActivityFeed, Card, ChipFilter, PageHero, Pagination, SearchInput, Select } from '@globalxtreme/dot-ui';
import type { ActivityItem } from '@globalxtreme/dot-ui';

export type Kejadian = ActivityItem & { jenis: string };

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
