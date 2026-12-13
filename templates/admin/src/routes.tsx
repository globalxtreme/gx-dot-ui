// Daftar halaman. Satu baris untuk satu halaman.
// Menu samping, judul bilah atas, dan jejak lokasi dibuat dari daftar ini, jadi cukup ubah di sini.
import type { ReactNode } from 'react';
import { HalamanAnalitik } from './pages/Analitik';
import { HalamanBoard } from './pages/Board';
import { HalamanForm } from './pages/FormPengguna';
import { HalamanLogAktivitas } from './pages/LogAktivitas';
import { HalamanNotifikasi } from './pages/Notifikasi';
import { HalamanPanduan } from './pages/Panduan';
import { HalamanPengaturan } from './pages/Pengaturan';
import { HalamanPengguna } from './pages/Pengguna';
import { HalamanProfil } from './pages/Profil';
import { HalamanTiket } from './pages/Tiket';
import { HalamanYangBaru } from './pages/YangBaru';
import { HalamanDasbor } from './views/Dasbor';
import { BAGIAN_PANDUAN, NOTIFIKASI, PENGGUNA_CONTOH, PROFIL, RILIS, SESI } from './data';
import { navigate } from './router';

export type Route = {
  path: string;
  /** Judul di bilah atas dan di tab browser. */
  title: string;
  /** Jejak lokasi di atas isi, tanpa butir "Beranda" dan tanpa halaman ini. */
  parents?: { label: string; href?: string }[];
  render: () => ReactNode;
};

const tunggu = (ms: number) => new Promise<void>((selesai) => setTimeout(selesai, ms));

export const ROUTES: Route[] = [
  { path: '/', title: 'Dasbor', render: () => <HalamanDasbor /> },
  { path: '/notifikasi', title: 'Notifikasi', parents: [{ label: 'Kotak masuk' }], render: () => <HalamanNotifikasi data={NOTIFIKASI} onTandaiSemua={() => undefined} /> },
  { path: '/tiket', title: 'Kotak masuk tiket', parents: [{ label: 'Tiket' }], render: () => <HalamanTiket onAmbil={() => undefined} onLihat={() => undefined} /> },
  { path: '/analitik', title: 'Analitik', parents: [{ label: 'Tiket' }], render: () => <HalamanAnalitik /> },
  { path: '/board', title: 'Daily Task', parents: [{ label: 'Kerja' }], render: () => <HalamanBoard /> },
  { path: '/log-aktivitas', title: 'Log aktivitas', parents: [{ label: 'Kerja' }], render: () => <HalamanLogAktivitas /> },
  { path: '/pengguna', title: 'Pengguna', parents: [{ label: 'Manajemen' }], render: () => <HalamanPengguna onUbah={() => navigate('/pengguna/ubah')} onHapus={() => undefined} onBaru={() => navigate('/pengguna/ubah')} /> },
  {
    path: '/pengguna/ubah',
    title: 'Ubah pengguna',
    parents: [{ label: 'Manajemen' }, { label: 'Pengguna', href: '#/pengguna' }],
    render: () => (
      <HalamanForm
        awal={PENGGUNA_CONTOH}
        onSimpan={async () => { await tunggu(600); navigate('/pengguna'); }}
        onHapus={async () => { await tunggu(600); navigate('/pengguna'); }}
        onBatal={() => navigate('/pengguna')}
      />
    ),
  },
  { path: '/pengaturan', title: 'Pengaturan sistem', parents: [{ label: 'Akun dan sistem' }], render: () => <HalamanPengaturan onUbah={() => undefined} onHapus={() => undefined} onTambah={() => undefined} /> },
  { path: '/profil', title: 'Profil saya', parents: [{ label: 'Akun dan sistem' }], render: () => <HalamanProfil profil={PROFIL} sesi={SESI} onSimpan={() => tunggu(600)} onCabut={() => undefined} /> },
  { path: '/yang-baru', title: 'Yang baru', parents: [{ label: 'Bantuan' }], render: () => <HalamanYangBaru rilis={RILIS} /> },
  { path: '/panduan', title: 'Panduan pengguna', parents: [{ label: 'Bantuan' }], render: () => <HalamanPanduan bagian={BAGIAN_PANDUAN} versi="2026.12.12.6" /> },
];
