// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/guide.md
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Alert, Button, Card, PageHero, SearchInput } from '@globalxtreme/dot-ui';

export type Bagian = { id: string; judul: string; kelompok: string; isi: ReactNode };

export function HalamanPanduan({ bagian, versi }: { bagian: Bagian[]; versi: string }) {
  const [cari, setCari] = useState('');
  const [aktif, setAktif] = useState(bagian[0]?.id ?? '');

  const kata = cari.trim().toLowerCase();
  const cocok = bagian.filter((item) => kata === '' || item.judul.toLowerCase().includes(kata));
  const kelompok = [...new Set(cocok.map((item) => item.kelompok))];
  const terbuka = bagian.find((item) => item.id === aktif);

  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Dokumen"
        title="Panduan pengguna"
        description="Cara memakai setiap bagian aplikasi, langkah demi langkah."
        icon="journal-text"
        actions={
          <>
            <span className="xui-page-hero-pill">Versi {versi}</span>
            <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-printer" aria-hidden="true" />} onClick={() => window.print()}>Cetak / PDF</Button>
          </>
        }
      />
      <div className="xui-doc">
        <Card padding="sm">
          <div className="vstack gap-3">
            <SearchInput label="Cari di panduan" placeholder="Cari di panduan" value={cari} onChange={setCari} />
            <p className="xui-text-muted fs-sm mb-0">{cocok.length} bagian</p>
            <nav aria-label="Daftar isi panduan">
              {kelompok.map((nama) => (
                <div key={nama}>
                  <p className="xui-doc-nav-label">{nama}</p>
                  <ul className="xui-doc-nav">
                    {cocok.filter((item) => item.kelompok === nama).map((item) => (
                      <li key={item.id}>
                        <a className={item.id === aktif ? 'xui-doc-link active' : 'xui-doc-link'} href={`#${item.id}`} aria-current={item.id === aktif ? 'true' : undefined} onClick={() => setAktif(item.id)}>{item.judul}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </Card>
        <Card>
          <div className="xui-doc-content">
            {terbuka ? (
              <>
                <h2 id={terbuka.id}>{terbuka.judul}</h2>
                {terbuka.isi}
              </>
            ) : (
              <Alert tone="note">Pilih satu bagian dari daftar isi.</Alert>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
