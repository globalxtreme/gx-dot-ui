// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/profile.md
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Avatar, Badge, Button, Card, Input, PageHero } from '@globalxtreme/dot-ui';

export type Sesi = { id: string; nama: string; ip: string; berakhir: string; perangkatIni: boolean };
export type Profil = { nama: string; email: string; username: string; role: string };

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
