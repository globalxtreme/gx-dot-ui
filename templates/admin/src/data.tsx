// Data contoh. Ganti dengan data dari API saat aplikasi sudah tersambung ke backend.
import { Alert } from '@globalxtreme/dot-ui';
import type { DataPengguna } from './pages/FormPengguna';
import type { Notifikasi } from './pages/Notifikasi';
import type { Bagian } from './pages/Panduan';
import type { Profil, Sesi } from './pages/Profil';
import type { Rilis } from './pages/YangBaru';

export const PENGGUNA_AKTIF = { nama: 'Dewi Lestari', role: 'Editor', email: 'dewi.lestari@contoh.co.id', inisial: 'DL' };

export const NOTIFIKASI: Notifikasi[] = [
  { id: 'n1', title: 'Ada 10 tugas terlambat', content: 'Ambil router cadangan dari gudang, Perbarui daftar kontak pelanggan', time: '10 jam lalu', icon: 'alarm', tone: 'danger', unread: true, sebutan: false },
  { id: 'n2', title: 'Laporan mingguan: Daily Task', content: '1 selesai, 2 terlambat, 1 macet', time: '6 hari lalu', icon: 'file-text', sebutan: false },
  { id: 'n3', title: 'Anda disebut di "Konfirmasi survei lokasi Denpasar"', content: 'Hisyam: tolong cek jadwal teknisi', time: '6 hari lalu', icon: 'at', tone: 'info', unread: true, sebutan: true },
];

export const PENGGUNA_CONTOH: DataPengguna = {
  namaDepan: 'Abdillah',
  namaBelakang: 'Azmi',
  email: 'abdillah.azmi@contoh.co.id',
  role: 'editor',
  status: 'aktif',
  ringkasanMingguan: true,
  tampilan: 'tabel',
};

export const PROFIL: Profil = { nama: PENGGUNA_AKTIF.nama, email: PENGGUNA_AKTIF.email, username: '18002211', role: PENGGUNA_AKTIF.role };

export const SESI: Sesi[] = [
  { id: 's1', nama: 'Chrome di macOS', ip: '192.168.65.1', berakhir: '19 Des 2026, 09.10', perangkatIni: true },
  { id: 's2', nama: 'Safari di iPhone', ip: '10.20.4.18', berakhir: '15 Des 2026, 21.02', perangkatIni: false },
];

export const RILIS: Rilis[] = [
  {
    versi: '2026.12.12.6',
    tanggal: '12 Desember 2026',
    ringkasan: 'Rilis ini merapikan board dan menambah ringkasan mingguan.',
    bagian: [
      { jenis: 'ditingkatkan', butir: [{ judul: 'Board lebih cepat.', isi: 'Daftar tugas panjang kini dimuat bertahap.', tautan: '#/panduan' }] },
      { jenis: 'diperbaiki', butir: [{ judul: 'Tenggat salah zona waktu.', isi: 'Tanggal kini mengikuti zona waktu profil.' }] },
      { jenis: 'baru', butir: [{ judul: 'Laporan mingguan.', isi: 'Ringkasan tugas dikirim setiap Senin pagi.' }] },
    ],
  },
  {
    versi: '2026.12.05.2',
    tanggal: '5 Desember 2026',
    ringkasan: 'Perbaikan kecil pada notifikasi.',
    bagian: [{ jenis: 'diperbaiki', butir: [{ judul: 'Notifikasi ganda.', isi: 'Satu kejadian kini hanya mengirim satu notifikasi.' }] }],
  },
];

export const BAGIAN_PANDUAN: Bagian[] = [
  {
    id: 'masuk',
    judul: 'Masuk ke aplikasi',
    kelompok: 'Mulai',
    isi: (
      <>
        <p>Buka alamat aplikasi, lalu isi email atau username dan password Anda.</p>
        <Alert tone="note">Tombol "Masuk dengan GX Heart" memakai akun GX Anda tanpa mengetik password.</Alert>
      </>
    ),
  },
  { id: 'profil', judul: 'Mengatur profil', kelompok: 'Mulai', isi: <p>Buka menu profil di kanan atas, lalu pilih "Profil saya".</p> },
  { id: 'board', judul: 'Membuat board', kelompok: 'Board', isi: <p>Buka Daily Task, lalu tekan "Grup baru" untuk menambah kelompok tugas.</p> },
];
