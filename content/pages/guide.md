# Halaman panduan pengguna

Halaman panduan menampilkan dokumen panjang dengan daftar isi. Contoh ini mengikuti screenshot "User guideline".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero dengan pil keterangan versi dan tombol "Cetak / PDF".
3. Tata letak `div.xui-doc`: daftar isi di kiri, isi di kanan. Di layar di bawah 1024px keduanya menumpuk.
4. Daftar isi: Search Input, jumlah bagian, label kelompok `p.xui-doc-nav-label`, dan tautan `a.xui-doc-link`. Tautan aktif berlatar krem.
5. Isi: `div.xui-doc-content` berisi judul, paragraf, daftar, catatan krem (Alert varian `note`), dan Table.

Aturan:

- Tanda centang di tabel punya `aria-label`, supaya pembaca layar menyebut "Boleh".
- Satu catatan krem cukup untuk satu bagian. Terlalu banyak catatan membuat semuanya diabaikan.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Bantuan dan panduan</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="panduanNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="panduanNavBahasa" value="id" checked><span>ID</span></label>
      </div>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Ganti ke mode gelap" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-soft" aria-label="Notifikasi, 3 belum dibaca"><i class="bi bi-bell" aria-hidden="true"></i></button>
      <button type="button" class="xui-navbar-profile" aria-label="Menu akun Dewi Lestari" aria-expanded="false">
        <span class="avatar xui-avatar xui-avatar-sm" aria-hidden="true">DL</span>
        <span class="xui-navbar-profile-text"><span class="xui-navbar-profile-name">Dewi Lestari</span><span class="xui-navbar-profile-role">Editor</span></span>
        <i class="bi bi-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
  </header>
  <main class="xui-page">
    <header class="xui-page-hero">
      <div class="xui-page-hero-main">
        <p class="xui-eyebrow mb-0">Dokumen</p>
        <h1 class="xui-page-hero-title">Panduan pengguna</h1>
        <p class="xui-page-hero-text">Cara memakai setiap bagian aplikasi, langkah demi langkah.</p>
        <div class="xui-page-hero-actions">
          <span class="xui-page-hero-pill">Versi 2026.12.12.6</span>
          <span class="xui-page-hero-pill">Diperbarui 12 Des 2026</span>
          <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-printer" aria-hidden="true"></i><span>Cetak / PDF</span></button>
        </div>
      </div>
      <i class="bi bi-journal-text xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <div class="xui-doc">
      <aside class="card xui-card xui-card-sm">
        <div class="card-body vstack gap-3">
          <div class="form-field xui-field">
            <label for="panduanCari" class="form-label visually-hidden">Cari di panduan</label>
            <div class="xui-search">
              <i class="bi bi-search xui-search-icon" aria-hidden="true"></i>
              <input type="search" class="form-control xui-input xui-search-input" id="panduanCari" placeholder="Cari di panduan">
              <span class="xui-search-end"></span>
            </div>
          </div>
          <p class="xui-text-muted fs-sm mb-0">38 bagian</p>
          <nav aria-label="Daftar isi panduan">
            <p class="xui-doc-nav-label">Mulai</p>
            <ul class="xui-doc-nav">
              <li><a class="xui-doc-link active" href="#panduanMasuk" aria-current="true">Masuk ke aplikasi</a></li>
              <li><a class="xui-doc-link" href="#panduanProfil">Mengatur profil</a></li>
            </ul>
            <p class="xui-doc-nav-label">Board</p>
            <ul class="xui-doc-nav">
              <li><a class="xui-doc-link" href="#panduanBoard">Membuat board</a></li>
              <li><a class="xui-doc-link" href="#panduanGeser">Menggeser tugas</a></li>
            </ul>
          </nav>
        </div>
      </aside>
      <article class="card xui-card">
        <div class="card-body xui-doc-content">
          <h2 id="panduanMasuk">Masuk ke aplikasi</h2>
          <p>Buka alamat aplikasi, lalu isi email atau username dan password Anda.</p>
          <ul>
            <li>Pakai akun kantor, bukan akun pribadi.</li>
            <li>Jika lupa password, tekan "Lupa password?" di atas kotak password.</li>
          </ul>
          <div class="alert xui-alert xui-alert-note" role="note">
            <i class="bi bi-lightbulb xui-alert-icon" aria-hidden="true"></i>
            <div class="xui-alert-content"><div class="xui-alert-text"><strong>Tips.</strong> Tombol "Masuk dengan GX Heart" memakai akun GX Anda tanpa mengetik password.</div></div>
          </div>
          <h3>Hak akses setiap role</h3>
          <div class="xui-table-wrap">
            <table class="table xui-table">
              <caption class="visually-hidden">Hak akses setiap role</caption>
              <thead>
                <tr><th scope="col">Aksi</th><th scope="col" class="text-center">Super Admin</th><th scope="col" class="text-center">Editor</th></tr>
              </thead>
              <tbody>
                <tr><td>Melihat board</td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td></tr>
                <tr><td>Menghapus board</td><td class="text-center"><i class="bi bi-check-lg" role="img" aria-label="Boleh"></i></td><td class="text-center"><span class="xui-text-muted">Tidak</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </article>
    </div>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Alert, Button, Card, PageHero, SearchInput } from '@globalxtreme/dot-ui';

type Bagian = { id: string; judul: string; kelompok: string; isi: ReactNode };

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
```
