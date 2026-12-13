// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/notifications.md
import { useState } from 'react';
import { ActivityFeed, Button, Card, PageHero, SegmentedControl } from '@globalxtreme/dot-ui';
import type { ActivityItem } from '@globalxtreme/dot-ui';

export type Notifikasi = ActivityItem & { sebutan: boolean };

const JENIS = [
  { value: 'semua', label: 'Semua' },
  { value: 'belum', label: 'Belum dibaca' },
  { value: 'sebutan', label: 'Sebutan' },
];

export function HalamanNotifikasi({ data, onTandaiSemua }: { data: Notifikasi[]; onTandaiSemua: () => void }) {
  const [jenis, setJenis] = useState('semua');
  const tampil = data.filter((item) => jenis === 'semua' || (jenis === 'belum' && item.unread) || (jenis === 'sebutan' && item.sebutan));

  return (
    <main className="xui-page">
      <PageHero eyebrow="Kotak masuk" title="Notifikasi" description="Semua pemberitahuan tentang tugas dan board Anda." icon="bell" />
      <Card>
        <div className="vstack gap-4">
          <div className="xui-toolbar">
            <SegmentedControl label="Jenis notifikasi" options={JENIS} value={jenis} onChange={setJenis} />
            <div className="xui-toolbar-end">
              <Button variant="ghost" size="sm" iconStart={<i className="bi bi-check2-all" aria-hidden="true" />} onClick={onTandaiSemua}>Tandai semua sudah dibaca</Button>
            </div>
          </div>
          <ActivityFeed label="Notifikasi" items={tampil} empty="Tidak ada notifikasi." />
        </div>
      </Card>
    </main>
  );
}
