# Halaman yang baru

Halaman ini menampilkan catatan rilis, yaitu daftar perubahan di setiap versi. Contoh ini mengikuti screenshot "What's new".

Susunan dari atas ke bawah:

1. Navbar judul halaman (lihat bagian "Kerangka setiap halaman" di Pola Layout). Kode React di bawah hanya berisi `main`. Navbar-nya dipasang sekali di kerangka aplikasi.
2. Page Hero dengan tombol "Bantuan dan panduan".
3. Satu Card untuk setiap versi. Versi terbaru di atas.
4. Kepala kartu `div.xui-release-head`: nomor versi, tanggal, dan jumlah perubahan di kanan (`span.xui-release-meta`).
5. Ringkasan satu kalimat.
6. Label bagian `p.xui-release-label` (Ditingkatkan, Diperbaiki, Baru) dengan ikon, lalu daftar `ul.xui-release-list`. Setiap butir diawali kalimat tebal.

Kode HTML:

```html
<div class="xui-shell xui-preview-short">
  <header class="navbar xui-navbar">
    <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-ghost" aria-label="Buka menu"><i class="bi bi-list" aria-hidden="true"></i></button>
    <p class="xui-navbar-title">Yang baru</p>
    <div class="xui-navbar-actions">
      <button type="button" class="xui-navbar-search" aria-label="Cari, tombol pintas Command K"><i class="bi bi-search" aria-hidden="true"></i><span>Cari</span><kbd>⌘K</kbd></button>
      <button type="button" class="xui-icon-button xui-icon-button-md xui-icon-button-primary" aria-label="Muat ulang"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i></button>
      <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
        <label class="xui-segmented-option"><input type="radio" name="baruNavBahasa" value="en"><span>EN</span></label>
        <label class="xui-segmented-option"><input type="radio" name="baruNavBahasa" value="id" checked><span>ID</span></label>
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
        <p class="xui-eyebrow mb-0">Kabar terbaru</p>
        <h1 class="xui-page-hero-title">Yang baru</h1>
        <p class="xui-page-hero-text">Catatan perubahan di setiap versi aplikasi.</p>
        <div class="xui-page-hero-actions">
          <button type="button" class="xui-button xui-button-pill btn-outline theme-secondary btn-sm"><i class="bi bi-book" aria-hidden="true"></i><span>Bantuan dan panduan</span></button>
        </div>
      </div>
      <i class="bi bi-stars xui-page-hero-mark" aria-hidden="true"></i>
    </header>
    <section class="card xui-card">
      <div class="card-body vstack gap-4">
        <div class="xui-release-head">
          <h2 class="xui-card-title">Versi 2026.12.12.6</h2>
          <span class="xui-text-muted">12 Desember 2026</span>
          <span class="xui-release-meta">2 diperbaiki · 1 baru</span>
        </div>
        <p class="mb-0">Rilis ini merapikan board dan menambah ringkasan mingguan.</p>
        <p class="xui-release-label"><i class="bi bi-arrow-up-circle" aria-hidden="true"></i>Ditingkatkan</p>
        <ul class="xui-release-list">
          <li><strong>Board lebih cepat.</strong> Daftar tugas panjang kini dimuat bertahap. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
        <p class="xui-release-label"><i class="bi bi-wrench" aria-hidden="true"></i>Diperbaiki</p>
        <ul class="xui-release-list">
          <li><strong>Tenggat salah zona waktu.</strong> Tanggal kini mengikuti zona waktu profil. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
        <p class="xui-release-label"><i class="bi bi-plus-circle" aria-hidden="true"></i>Baru</p>
        <ul class="xui-release-list">
          <li><strong>Laporan mingguan.</strong> Ringkasan tugas dikirim setiap Senin pagi. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
      </div>
    </section>
    <section class="card xui-card">
      <div class="card-body vstack gap-4">
        <div class="xui-release-head">
          <h2 class="xui-card-title">Versi 2026.12.05.2</h2>
          <span class="xui-text-muted">5 Desember 2026</span>
          <span class="xui-release-meta">1 diperbaiki</span>
        </div>
        <p class="mb-0">Perbaikan kecil pada notifikasi.</p>
        <p class="xui-release-label"><i class="bi bi-wrench" aria-hidden="true"></i>Diperbaiki</p>
        <ul class="xui-release-list">
          <li><strong>Notifikasi ganda.</strong> Satu kejadian kini hanya mengirim satu notifikasi. <a href="#baruPanduan">Baca di panduan</a></li>
        </ul>
      </div>
    </section>
  </main>
</div>
```
PREVIEW

Kode React:

```tsx
import { Button, Card, PageHero } from '@globalxtreme/dot-ui';

type Butir = { judul: string; isi: string; tautan?: string };
type Bagian = { jenis: 'ditingkatkan' | 'diperbaiki' | 'baru'; butir: Butir[] };
type Rilis = { versi: string; tanggal: string; ringkasan: string; bagian: Bagian[] };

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
```
