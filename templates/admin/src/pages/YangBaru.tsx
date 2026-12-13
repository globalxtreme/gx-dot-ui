// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/whats-new.md
import { Button, Card, PageHero } from '@globalxtreme/dot-ui';

export type Butir = { judul: string; isi: string; tautan?: string };
export type Bagian = { jenis: 'ditingkatkan' | 'diperbaiki' | 'baru'; butir: Butir[] };
export type Rilis = { versi: string; tanggal: string; ringkasan: string; bagian: Bagian[] };

const JENIS = {
  ditingkatkan: { label: 'Ditingkatkan', icon: 'arrow-up-circle' },
  diperbaiki: { label: 'Diperbaiki', icon: 'wrench' },
  baru: { label: 'Baru', icon: 'plus-circle' },
} as const;

export function HalamanYangBaru({ rilis }: { rilis: Rilis[] }) {
  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Kabar terbaru"
        title="Yang baru"
        description="Catatan perubahan di setiap versi aplikasi."
        icon="stars"
        actions={<Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-book" aria-hidden="true" />}>Bantuan dan panduan</Button>}
      />
      {rilis.map((item) => (
        <Card key={item.versi}>
          <div className="vstack gap-4">
            <div className="xui-release-head">
              <h2 className="xui-card-title">Versi {item.versi}</h2>
              <span className="xui-text-muted">{item.tanggal}</span>
              <span className="xui-release-meta">{item.bagian.map((bagian) => `${bagian.butir.length} ${JENIS[bagian.jenis].label.toLowerCase()}`).join(' · ')}</span>
            </div>
            <p className="mb-0">{item.ringkasan}</p>
            {item.bagian.map((bagian) => (
              <div key={bagian.jenis} className="vstack gap-2">
                <p className="xui-release-label"><i className={`bi bi-${JENIS[bagian.jenis].icon}`} aria-hidden="true" />{JENIS[bagian.jenis].label}</p>
                <ul className="xui-release-list">
                  {bagian.butir.map((butir) => (
                    <li key={butir.judul}>
                      <strong>{butir.judul}</strong> {butir.isi} {butir.tautan ? <a href={butir.tautan}>Baca di panduan</a> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </main>
  );
}
