# Halaman form

Halaman form dipakai untuk membuat atau mengubah satu data. Contoh di screenshot: form profil pengguna dan form pengaturan board.

Susunan dari atas ke bawah:

1. Page Hero berisi judul dan keterangan singkat.
2. Alert jika seluruh form gagal disimpan.
3. Beberapa Card. Setiap Card berisi satu kelompok field dan punya judul.
4. Baris tombol `xui-form-actions`: tombol sekunder dulu, lalu tombol utama.
5. Card "zona berbahaya" paling bawah untuk aksi yang tidak bisa dibatalkan. Aksi ini selalu meminta konfirmasi lewat Modal.

Aturan:

- Lebar isi dibatasi dengan `xui-page-narrow` supaya baris tidak terlalu panjang.
- Field yang berpasangan boleh dua kolom (`row g-4` dan `md:col-6`). Field lain satu kolom.
- Tombol utama memakai kata kerja yang jelas, misalnya "Simpan perubahan". Jangan memakai "OK".
- Saat menyimpan, tombol utama memakai keadaan `loading`. Field tidak dikosongkan.

Kode HTML:

```html
<main class="xui-page xui-page-narrow">
  <header class="xui-page-hero">
    <div class="xui-page-hero-main">
      <p class="xui-eyebrow mb-0">Management</p>
      <h1 class="xui-page-hero-title">Ubah pengguna</h1>
      <p class="xui-page-hero-text">Perubahan berlaku setelah Anda menekan "Simpan perubahan".</p>
    </div>
  </header>

  <form class="vstack gap-5" novalidate>
    <section class="card xui-card">
      <header class="card-header">
        <div class="min-w-0">
          <h3 class="xui-card-title">Data pribadi</h3>
          <p class="xui-card-subtitle">Nama dan kontak yang tampil di profil.</p>
        </div>
      </header>
      <div class="card-body">
        <div class="row g-4">
          <div class="col-12 md:col-6">
            <div class="form-field xui-field">
              <label for="formNamaDepan" class="form-label">Nama depan<span class="xui-field-required" aria-hidden="true"> *</span></label>
              <input type="text" class="form-control xui-input" id="formNamaDepan" value="Arbianto" autocomplete="given-name" required>
            </div>
          </div>
          <div class="col-12 md:col-6">
            <div class="form-field xui-field">
              <label for="formNamaBelakang" class="form-label">Nama belakang</label>
              <input type="text" class="form-control xui-input" id="formNamaBelakang" value="Mauday" autocomplete="family-name">
            </div>
          </div>
          <div class="col-12">
            <div class="form-field xui-field">
              <label for="formEmail" class="form-label">Email<span class="xui-field-required" aria-hidden="true"> *</span></label>
              <input type="email" class="form-control xui-input is-invalid" id="formEmail" value="arbianto@" autocomplete="email" required aria-invalid="true" aria-describedby="formEmailError">
              <div class="invalid-feedback d-block" id="formEmailError">Tulis email lengkap, misalnya nama@globalxtreme.net.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="card xui-card">
      <header class="card-header"><h3 class="xui-card-title">Akses</h3></header>
      <div class="card-body">
        <div class="vstack gap-4">
          <div class="form-field xui-field xui-select">
            <span class="form-label" id="formRoleLabel">Role<span class="xui-field-required" aria-hidden="true"> *</span></span>
            <span class="xui-menu-wrap xui-select-wrap">
              <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="formRoleLabel formRoleNilai">
                <span class="xui-select-value" id="formRoleNilai">Editor</span>
                <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
              </button>
              <div class="menu xui-menu xui-select-menu" role="listbox" aria-labelledby="formRoleLabel">
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Super Admin</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>Editor</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
                <button type="button" class="menu-item xui-select-option" role="option" aria-selected="false"><span>Viewer</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
              </div>
            </span>
            <div class="form-text">Role menentukan menu yang bisa dibuka.</div>
          </div>
          <fieldset class="form-group xui-field xui-radio">
            <legend class="form-label">Status akun</legend>
            <div class="vstack gap-3">
              <div class="form-field">
                <input type="radio" class="radio" id="formStatusAktif" name="formStatus" value="aktif" checked>
                <div class="form-field-content">
                  <label for="formStatusAktif">Aktif</label>
                  <small class="form-text">Bisa masuk ke aplikasi.</small>
                </div>
              </div>
              <div class="form-field">
                <input type="radio" class="radio" id="formStatusNonaktif" name="formStatus" value="nonaktif">
                <div class="form-field-content">
                  <label for="formStatusNonaktif">Nonaktif</label>
                  <small class="form-text">Diblokir sampai diaktifkan lagi.</small>
                </div>
              </div>
            </div>
          </fieldset>
          <div class="form-field xui-field xui-switch">
            <div class="switch"><input type="checkbox" role="switch" id="formNotif" checked></div>
            <div class="form-field-content">
              <label for="formNotif">Kirim ringkasan mingguan</label>
              <small class="form-text">Dikirim setiap Senin pagi ke email pengguna.</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="card xui-card">
      <header class="card-header"><h3 class="xui-card-title">Tampilan awal</h3></header>
      <div class="card-body">
        <fieldset class="xui-choice-group xui-field xui-choice-group-2">
          <legend>Tampilan board saat pertama dibuka</legend>
          <label class="xui-choice-card">
            <input type="radio" name="formTampilan" value="tabel" checked>
            <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-table"></i></span>
            <span class="xui-choice-card-body">
              <span class="xui-choice-card-title">Tabel</span>
              <span class="xui-choice-card-text">Daftar tugas dalam baris dan kolom.</span>
            </span>
            <i class="bi bi-check-circle-fill xui-choice-card-check" aria-hidden="true"></i>
          </label>
          <label class="xui-choice-card">
            <input type="radio" name="formTampilan" value="kanban">
            <span class="xui-choice-card-icon" aria-hidden="true"><i class="bi bi-kanban"></i></span>
            <span class="xui-choice-card-body">
              <span class="xui-choice-card-title">Kanban</span>
              <span class="xui-choice-card-text">Kartu tugas yang digeser antar kolom status.</span>
            </span>
            <i class="bi bi-check-circle-fill xui-choice-card-check" aria-hidden="true"></i>
          </label>
        </fieldset>
      </div>
    </section>

    <div class="xui-form-actions">
      <button type="button" class="xui-button btn-outline theme-secondary"><span>Batal</span></button>
      <button type="submit" class="xui-button btn-solid theme-primary"><span>Simpan perubahan</span></button>
    </div>
  </form>

  <section class="card xui-card xui-card-error">
    <header class="card-header">
      <div class="min-w-0">
        <h3 class="xui-card-title">Zona berbahaya</h3>
      </div>
      <div class="hstack gap-2 ms-auto">
        <button type="button" class="xui-button btn-outline theme-danger" data-bs-toggle="dialog" data-bs-target="#formModalHapus"><span>Hapus pengguna</span></button>
      </div>
    </header>
    <div class="card-body">
      <p class="mb-0">Menghapus pengguna juga menghapus semua tugas miliknya. Tindakan ini tidak bisa dibatalkan.</p>
    </div>
  </section>

  <dialog class="dialog dialog-sm xui-modal" id="formModalHapus" aria-labelledby="formModalHapusJudul">
    <div class="dialog-header">
      <h2 class="dialog-title" id="formModalHapusJudul">Hapus Arbianto Mauday?</h2>
      <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Tutup"></button>
    </div>
    <div class="dialog-body">
      <p class="mb-0">Akun dan 24 tugas miliknya ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
    </div>
    <div class="dialog-footer">
      <button type="button" class="xui-button btn-outline theme-secondary" data-bs-dismiss="dialog"><span>Batal</span></button>
      <button type="button" class="xui-button btn-solid theme-danger"><span>Hapus pengguna</span></button>
    </div>
  </dialog>
</main>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Card, ChoiceCard, Input, Modal, PageHero, Radio, Select, Switch } from '@globalxtreme/dot-ui';

export type DataPengguna = {
  namaDepan: string;
  namaBelakang: string;
  email: string;
  role: string;
  status: string;
  ringkasanMingguan: boolean;
  tampilan: string;
};

export type HalamanFormProps = {
  awal: DataPengguna;
  onSimpan: (data: DataPengguna) => Promise<void>;
  onHapus: () => Promise<void>;
  onBatal: () => void;
};

export function HalamanForm({ awal, onSimpan, onHapus, onBatal }: HalamanFormProps) {
  const [data, setData] = useState<DataPengguna>(awal);
  const [galatEmail, setGalatEmail] = useState('');
  const [galatForm, setGalatForm] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);
  const [modalHapus, setModalHapus] = useState(false);
  const [menghapus, setMenghapus] = useState(false);

  const ubah = <K extends keyof DataPengguna>(kunci: K, nilai: DataPengguna[K]) => setData((lama) => ({ ...lama, [kunci]: nilai }));

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      setGalatEmail('Tulis email lengkap, misalnya nama@globalxtreme.net.');
      return;
    }
    setGalatEmail('');
    setGalatForm('');
    setMenyimpan(true);
    try {
      await onSimpan(data);
    } catch {
      setGalatForm('Perubahan gagal disimpan. Periksa koneksi, lalu coba lagi.');
    } finally {
      setMenyimpan(false);
    }
  };

  const hapus = async () => {
    setMenghapus(true);
    try {
      await onHapus();
      setModalHapus(false);
    } finally {
      setMenghapus(false);
    }
  };

  return (
    <main className="xui-page xui-page-narrow">
      <PageHero eyebrow="Management" title="Ubah pengguna" description={'Perubahan berlaku setelah Anda menekan "Simpan perubahan".'} />
      {galatForm ? <Alert tone="danger">{galatForm}</Alert> : null}

      <form className="vstack gap-5" noValidate onSubmit={kirim}>
        <Card title="Data pribadi" subtitle="Nama dan kontak yang tampil di profil.">
          <div className="row g-4">
            <div className="col-12 md:col-6">
              <Input label="Nama depan" required autoComplete="given-name" value={data.namaDepan} onChange={(event) => ubah('namaDepan', event.target.value)} />
            </div>
            <div className="col-12 md:col-6">
              <Input label="Nama belakang" autoComplete="family-name" value={data.namaBelakang} onChange={(event) => ubah('namaBelakang', event.target.value)} />
            </div>
            <div className="col-12">
              <Input label="Email" type="email" required autoComplete="email" value={data.email} error={galatEmail || undefined} onChange={(event) => ubah('email', event.target.value)} />
            </div>
          </div>
        </Card>

        <Card title="Akses">
          <div className="vstack gap-4">
            <Select
              label="Role"
              required
              placeholder="Pilih role"
              hint="Role menentukan menu yang bisa dibuka."
              options={[
                { value: 'super-admin', label: 'Super Admin' },
                { value: 'editor', label: 'Editor' },
                { value: 'viewer', label: 'Viewer' },
              ]}
              value={data.role}
              onChange={(nilai) => ubah('role', nilai)}
            />
            <Radio
              label="Status akun"
              name="status"
              value={data.status}
              onChange={(nilai) => ubah('status', nilai)}
              options={[
                { value: 'aktif', label: 'Aktif', description: 'Bisa masuk ke aplikasi.' },
                { value: 'nonaktif', label: 'Nonaktif', description: 'Diblokir sampai diaktifkan lagi.' },
              ]}
            />
            <Switch
              label="Kirim ringkasan mingguan"
              description="Dikirim setiap Senin pagi ke email pengguna."
              checked={data.ringkasanMingguan}
              onChange={(event) => ubah('ringkasanMingguan', event.target.checked)}
            />
          </div>
        </Card>

        <Card title="Tampilan awal">
          <ChoiceCard
            label="Tampilan board saat pertama dibuka"
            value={data.tampilan}
            onChange={(nilai) => ubah('tampilan', nilai)}
            options={[
              { value: 'tabel', title: 'Tabel', description: 'Daftar tugas dalam baris dan kolom.', icon: 'table' },
              { value: 'kanban', title: 'Kanban', description: 'Kartu tugas yang digeser antar kolom status.', icon: 'kanban' },
            ]}
          />
        </Card>

        <div className="xui-form-actions">
          <Button variant="secondary" onClick={onBatal}>Batal</Button>
          <Button type="submit" loading={menyimpan}>Simpan perubahan</Button>
        </div>
      </form>

      <Card
        className="xui-card-error"
        title="Zona berbahaya"
        actions={<Button variant="danger-outline" onClick={() => setModalHapus(true)}>Hapus pengguna</Button>}
      >
        <p className="mb-0">Menghapus pengguna juga menghapus semua tugas miliknya. Tindakan ini tidak bisa dibatalkan.</p>
      </Card>

      <Modal
        open={modalHapus}
        onClose={() => setModalHapus(false)}
        size="sm"
        title={`Hapus ${data.namaDepan} ${data.namaBelakang}?`}
        loading={menghapus}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalHapus(false)} disabled={menghapus}>Batal</Button>
            <Button variant="danger" onClick={hapus} loading={menghapus}>Hapus pengguna</Button>
          </>
        }
      >
        <p className="mb-0">Akun dan tugas miliknya ikut terhapus. Tindakan ini tidak bisa dibatalkan.</p>
      </Modal>
    </main>
  );
}
```
