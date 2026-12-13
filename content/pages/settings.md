# Halaman pengaturan

Halaman pengaturan menampilkan daftar yang bisa dibuka untuk melihat isinya. Contoh ini mengikuti screenshot "System Settings".

Susunan dari atas ke bawah:

1. Page Hero.
2. Card kecil berisi Chip Filter untuk berpindah bagian pengaturan. Chip aktif berlatar ungu muda.
3. Card berisi kepala bagian (Page Hero varian `plain`) dengan tombol "Sampah" dan "Tambah kategori".
4. Judul kelompok `div.xui-accordion-group`: titik warna, nama, Badge jumlah, dan catatan di kanan.
5. Accordion bentuk kartu (`xui-accordion-cards`). Setiap bagian punya Badge, tombol ubah, tombol hapus, dan tabel di dalamnya.

Aturan:

- Tombol ubah dan hapus memakai IconButton bentuk kotak dengan `aria-label` yang menyebut nama barisnya.
- Kode sistem ditulis dengan huruf mono, bukan teks biasa.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Manajemen</p>
      <h1 class="xui-page-hero-title">Pengaturan Sistem</h1>
      <p class="xui-page-hero-text">Kelola kategori, jenis masalah, kantor cabang, dan prioritas tiket.</p>
    </div>
    <i class="bi bi-gear xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <section class="card xui-card xui-card-sm">
    <div class="card-body">
      <div class="xui-chip-group" role="group" aria-label="Bagian pengaturan">
        <button type="button" class="chip xui-chip active" aria-pressed="true">Kategori</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Pengetahuan</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Kantor cabang</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Sub area</button>
        <button type="button" class="chip xui-chip" aria-pressed="false">Prioritas tiket</button>
      </div>
    </div>
  </section>
  <section class="card xui-card">
    <div class="card-body vstack gap-4">
      <header class="xui-page-hero xui-page-hero-plain">
        <div class="xui-page-hero-main">
          <h2 class="xui-page-hero-title">Kategori</h2>
          <p class="xui-page-hero-text">Keluhan dan Informasi punya daftar terpisah.</p>
        </div>
        <div class="xui-page-hero-actions">
          <button type="button" class="xui-button btn-outline theme-secondary btn-sm"><i class="bi bi-trash3" aria-hidden="true"></i><span>Sampah</span></button>
          <button type="button" class="xui-button btn-solid theme-primary btn-sm"><i class="bi bi-plus-lg" aria-hidden="true"></i><span>Tambah kategori</span></button>
        </div>
      </header>
      <div class="xui-accordion-group mb-0">
        <span class="xui-accordion-group-dot" aria-hidden="true"></span>
        <span>Keluhan</span>
        <span class="badge xui-badge xui-badge-pill badge-subtle theme-secondary">2</span>
        <span class="xui-accordion-group-note">Kategori yang dipakai saat jenis tiket adalah Keluhan.</span>
      </div>
      <div class="accordion xui-accordion xui-accordion-cards">
        <div class="xui-accordion-row xui-accordion-row-actions">
          <details class="accordion-item" open>
            <summary class="accordion-header">
              <span class="xui-accordion-title">Gangguan Layanan</span>
              <span class="xui-accordion-tags">
                <span class="badge xui-badge theme-danger">Keluhan</span>
                <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">service_incident</span>
                <span class="badge xui-badge theme-success">Aktif</span>
                <span class="badge xui-badge badge-subtle theme-secondary">2 jenis masalah</span>
              </span>
              <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
            </summary>
      <div class="accordion-body xui-accordion-body-flush">
        <table class="table xui-table mb-0">
          <caption class="visually-hidden">Jenis masalah untuk Gangguan Layanan</caption>
          <thead>
            <tr><th scope="col">Jenis masalah</th><th scope="col">Kode</th><th scope="col" class="text-end"><button type="button" class="xui-button btn-text theme-info btn-sm"><i class="bi bi-plus-circle" aria-hidden="true"></i><span>Tambah</span></button></th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Offline</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">offline</code></td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Offline"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Offline"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
            <tr>
              <td><strong>Lambat / Putus-putus</strong></td>
              <td><code class="xui-table-code xui-table-code-accent">slow_intermittent</code></td>
              <td><div class="xui-table-actions"><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Ubah Lambat / Putus-putus"><i class="bi bi-pencil" aria-hidden="true"></i></button><button type="button" class="xui-icon-button xui-icon-button-square" aria-label="Hapus Lambat / Putus-putus"><i class="bi bi-trash3" aria-hidden="true"></i></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
          </details>
          <div class="xui-accordion-actions">
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Gangguan Layanan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Gangguan Layanan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
          </div>
        </div>
        <div class="xui-accordion-row xui-accordion-row-actions">
          <details class="accordion-item">
            <summary class="accordion-header">
              <span class="xui-accordion-title">Masalah Tagihan</span>
              <span class="xui-accordion-tags">
                <span class="badge xui-badge theme-danger">Keluhan</span>
                <span class="badge xui-badge xui-badge-code badge-subtle theme-secondary">billing_problem</span>
                <span class="badge xui-badge theme-success">Aktif</span>
                <span class="badge xui-badge badge-subtle theme-secondary">13 jenis masalah</span>
              </span>
              <i class="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true"></i>
            </summary>
      <div class="accordion-body">Buka untuk melihat jenis masalah.</div>
          </details>
          <div class="xui-accordion-actions">
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Ubah Masalah Tagihan"><i class="bi bi-pencil" aria-hidden="true"></i></button>
            <button type="button" class="xui-icon-button xui-icon-button-square xui-icon-button-md" aria-label="Hapus Masalah Tagihan"><i class="bi bi-trash3" aria-hidden="true"></i></button>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import { Accordion, Badge, Button, Card, ChipFilter, IconButton, PageHero, Table } from '@globalxtreme/dot-ui';
import type { AccordionItem } from '@globalxtreme/dot-ui';

type JenisMasalah = { nama: string; kode: string };
type Kategori = { id: string; nama: string; kode: string; aktif: boolean; jenis: JenisMasalah[] };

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
```
