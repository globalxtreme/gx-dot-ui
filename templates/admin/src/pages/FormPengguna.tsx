// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/form.md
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
      <PageHero eyebrow="Manajemen" title="Ubah pengguna" description={'Perubahan berlaku setelah Anda menekan "Simpan perubahan".'} />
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
