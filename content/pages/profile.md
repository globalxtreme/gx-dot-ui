# Halaman profil

Halaman profil berisi form pendek dan data yang hanya bisa dibaca. Contoh ini mengikuti screenshot "My profile".

Susunan dari atas ke bawah:

1. Page Hero.
2. Dua Card berdampingan (`row g-4` dengan `lg:col-6`):
   - Kiri: Avatar, nama, role, satu Input yang bisa diubah, tiga Input mati, dan tombol pil selebar Card.
   - Kanan: daftar pasangan nama dan nilai memakai `dl.xui-definition`.
3. Bagian "Sesi browser" memakai `div.xui-split`: judul dan keterangan di kiri, Card berisi daftar di kanan.

Aturan:

- Data yang tidak boleh diubah tetap ditampilkan sebagai Input dengan atribut `disabled`, supaya pengguna tahu datanya ada.
- Aksi merah "Cabut" punya teks tersembunyi yang menyebut nama sesinya.

Kode HTML:

```html
<main class="xui-page">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Profil</p>
      <h1 class="xui-page-hero-title">Profil saya</h1>
      <p class="xui-page-hero-text">Ubah nama tampilan dan lihat rincian akun Anda.</p>
    </div>
    <i class="bi bi-person-circle xui-page-hero-mark" aria-hidden="true"></i>
  </header>
  <div class="row g-4">
    <div class="col-12 lg:col-6">
      <section class="card xui-card">
        <form class="card-body vstack gap-4" novalidate>
          <div class="xui-table-user">
            <span class="avatar xui-avatar xui-avatar-lg" aria-hidden="true">DL</span>
            <span><span class="xui-table-user-name">Dewi Lestari</span><span class="xui-table-user-text">Editor</span></span>
          </div>
          <div class="form-field xui-field">
            <label for="profilNama" class="form-label">Nama tampilan</label>
            <input type="text" class="form-control xui-input" id="profilNama" value="Dewi Lestari">
          </div>
          <div class="form-field xui-field">
            <label for="profilEmail" class="form-label">Email</label>
            <input type="text" class="form-control xui-input" id="profilEmail" value="dewi.lestari@contoh.co.id" disabled>
            </div>
          <div class="form-field xui-field">
            <label for="profilUsername" class="form-label">Username</label>
            <input type="text" class="form-control xui-input" id="profilUsername" value="18002211" disabled>
            </div>
          <div class="form-field xui-field">
            <label for="profilRole" class="form-label">Role</label>
            <input type="text" class="form-control xui-input" id="profilRole" value="Editor" disabled>
            </div>
          <button type="submit" class="xui-button xui-button-pill btn-solid theme-primary w-100"><span>Simpan profil</span></button>
        </form>
      </section>
    </div>
    <div class="col-12 lg:col-6">
      <section class="card xui-card">
        <header class="card-header">
          <div class="min-w-0">
            <h2 class="xui-card-title">Rincian akun GX</h2>
            <p class="xui-card-subtitle">Data ini dikelola oleh GX Heart dan tidak bisa diubah di sini.</p>
          </div>
        </header>
        <div class="card-body">
          <dl class="xui-definition">
            <dt>Nomor karyawan</dt><dd>18002211</dd>
            <dt>Divisi</dt><dd>Customer Service</dd>
            <dt>Kantor</dt><dd>Denpasar</dd>
            <dt>Zona waktu</dt><dd>Asia/Makassar (WITA)</dd>
          </dl>
        </div>
      </section>
    </div>
  </div>
  <div class="xui-split">
    <div>
      <h2 class="xui-split-title">Sesi browser</h2>
      <p class="xui-text-muted mb-0">Perangkat yang sedang masuk dengan akun Anda. Cabut sesi yang tidak Anda kenal.</p>
    </div>
    <section class="card xui-card">
      <div class="card-body">
        <ol class="xui-activity" aria-label="Sesi browser">
          <li>
            <div class="xui-activity-item">
              <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-display"></i></span>
              <span class="xui-activity-body">
                <span class="xui-activity-title">Chrome di macOS <span class="badge xui-badge xui-badge-pill badge-subtle theme-success">Perangkat ini</span></span>
                <span class="xui-activity-text">192.168.65.1</span>
                <span class="xui-activity-time">Berakhir 19 Des 2026, 09.10</span>
              </span>
              <button type="button" class="xui-button btn-text theme-danger btn-sm"><span>Cabut</span><span class="visually-hidden"> sesi Chrome di macOS</span></button>
            </div>
          </li>
          <li>
            <div class="xui-activity-item">
              <span class="xui-activity-icon" aria-hidden="true"><i class="bi bi-display"></i></span>
              <span class="xui-activity-body">
                <span class="xui-activity-title">Safari di iPhone </span>
                <span class="xui-activity-text">10.20.4.18</span>
                <span class="xui-activity-time">Berakhir 15 Des 2026, 21.02</span>
              </span>
              <button type="button" class="xui-button btn-text theme-danger btn-sm"><span>Cabut</span><span class="visually-hidden"> sesi Safari di iPhone</span></button>
            </div>
          </li>
        </ol>
      </div>
    </section>
  </div>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Avatar, Badge, Button, Card, Input, PageHero } from '@globalxtreme/dot-ui';

type Sesi = { id: string; nama: string; ip: string; berakhir: string; perangkatIni: boolean };
type Profil = { nama: string; email: string; username: string; role: string };

const RINCIAN = [
  { label: 'Nomor karyawan', nilai: '18002211' },
  { label: 'Divisi', nilai: 'Customer Service' },
  { label: 'Kantor', nilai: 'Denpasar' },
  { label: 'Zona waktu', nilai: 'Asia/Makassar (WITA)' },
];

export function HalamanProfil({ profil, sesi, onSimpan, onCabut }: { profil: Profil; sesi: Sesi[]; onSimpan: (nama: string) => Promise<void>; onCabut: (id: string) => void }) {
  const [nama, setNama] = useState(profil.nama);
  const [proses, setProses] = useState(false);

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProses(true);
    await onSimpan(nama);
    setProses(false);
  };

  return (
    <main className="xui-page">
      <PageHero eyebrow="Profil" title="Profil saya" description="Ubah nama tampilan dan lihat rincian akun Anda." icon="person-circle" />
      <div className="row g-4">
        <div className="col-12 lg:col-6">
          <Card>
            <form className="vstack gap-4" noValidate onSubmit={kirim}>
              <div className="xui-table-user">
                <Avatar name={profil.nama} size="lg" />
                <span>
                  <span className="xui-table-user-name">{profil.nama}</span>
                  <span className="xui-table-user-text">{profil.role}</span>
                </span>
              </div>
              <Input label="Nama tampilan" value={nama} onChange={(event) => setNama(event.target.value)} error={nama.trim() === '' ? 'Nama tampilan wajib diisi.' : undefined} />
              <Input label="Email" value={profil.email} disabled readOnly />
              <Input label="Username" value={profil.username} disabled readOnly />
              <Input label="Role" value={profil.role} disabled readOnly />
              <Button type="submit" pill block loading={proses} disabled={nama.trim() === ''}>Simpan profil</Button>
            </form>
          </Card>
        </div>
        <div className="col-12 lg:col-6">
          <Card title="Rincian akun GX" subtitle="Data ini dikelola oleh GX Heart dan tidak bisa diubah di sini.">
            <dl className="xui-definition">
              {RINCIAN.map((baris) => (
                <div key={baris.label} className="d-contents">
                  <dt>{baris.label}</dt>
                  <dd>{baris.nilai}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
      <div className="xui-split">
        <div>
          <h2 className="xui-split-title">Sesi browser</h2>
          <p className="xui-text-muted mb-0">Perangkat yang sedang masuk dengan akun Anda. Cabut sesi yang tidak Anda kenal.</p>
        </div>
        <Card>
          <ol className="xui-activity" aria-label="Sesi browser">
            {sesi.map((item) => (
              <li key={item.id}>
                <div className="xui-activity-item">
                  <span className="xui-activity-icon" aria-hidden="true"><i className="bi bi-display" /></span>
                  <span className="xui-activity-body">
                    <span className="xui-activity-title">{item.nama} {item.perangkatIni ? <Badge pill tone="success">Perangkat ini</Badge> : null}</span>
                    <span className="xui-activity-text">{item.ip}</span>
                    <span className="xui-activity-time">Berakhir {item.berakhir}</span>
                  </span>
                  <Button variant="danger-ghost" size="sm" onClick={() => onCabut(item.id)}>
                    Cabut<span className="visually-hidden"> sesi {item.nama}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </main>
  );
}
```
