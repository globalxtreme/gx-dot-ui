// Dasbor: halaman pertama setelah masuk. Berisi kartu angka, grafik, tabel, dan aktivitas terbaru.
import { ActivityFeed, Badge, Button, Card, ChartCard, PageHero, StatCard, Table } from '@globalxtreme/dot-ui';
import type { ActivityItem, BadgeTone, ChartItem, StatCardProps, TableColumn } from '@globalxtreme/dot-ui';
import { PENGGUNA_AKTIF } from '../data';
import { navigate } from '../router';

type TugasBerisiko = { id: string; judul: string; board: string; tenggat: string; status: string; tone: BadgeTone };

const RINGKASAN: StatCardProps[] = [
  { label: 'Tiket terbuka', value: '128', icon: 'ticket-perforated', trend: { direction: 'up', text: '12', tone: 'danger' }, helper: 'dibanding kemarin' },
  { label: 'Selesai hari ini', value: '46', icon: 'check2-circle', tone: 'success', trend: { direction: 'up', text: '8%', tone: 'success' }, helper: 'dibanding kemarin' },
  { label: 'Respons pertama', value: '3m', icon: 'stopwatch', tone: 'info', trend: { direction: 'down', text: '30d', tone: 'success' }, helper: 'rata-rata hari ini' },
  { label: 'Perlu tindak lanjut', value: '6', icon: 'exclamation-triangle', tone: 'danger', helper: 'belum diperiksa setelah H+1' },
];

const TIKET_HARIAN: ChartItem[] = [
  { id: 'sen', label: 'Sen', value: 42 },
  { id: 'sel', label: 'Sel', value: 58 },
  { id: 'rab', label: 'Rab', value: 37 },
  { id: 'kam', label: 'Kam', value: 64 },
  { id: 'jum', label: 'Jum', value: 51 },
  { id: 'sab', label: 'Sab', value: 22 },
  { id: 'min', label: 'Min', value: 18 },
];

const TUGAS: TugasBerisiko[] = [
  { id: 't1', judul: 'Konfirmasi survei lokasi Denpasar', board: 'Daily Task', tenggat: '5 Des', status: 'Macet', tone: 'danger' },
  { id: 't2', judul: 'Ambil router cadangan dari gudang', board: 'Daily Task', tenggat: '5 Des', status: 'Dikerjakan', tone: 'warning' },
  { id: 't3', judul: 'Perbarui daftar kontak pelanggan', board: 'Rilis Desember', tenggat: '7 Des', status: 'Belum mulai', tone: 'neutral' },
];

const KOLOM: TableColumn<TugasBerisiko>[] = [
  { key: 'judul', header: 'Tugas' },
  { key: 'board', header: 'Board' },
  { key: 'tenggat', header: 'Tenggat' },
  { key: 'status', header: 'Status', render: (tugas) => <Badge tone={tugas.tone} pill dot>{tugas.status}</Badge> },
];

const AKTIVITAS: ActivityItem[] = [
  { id: 'a1', actor: 'Hisyam Rahmawan', content: 'Hisyam memindahkan "Ambil router cadangan" ke Dikerjakan.', time: '5 menit lalu', icon: 'arrow-right-circle', tone: 'info' },
  { id: 'a2', actor: 'Dewi Lestari', content: 'Dewi menutup tiket CS-20261212-0007.', time: '24 menit lalu', icon: 'check2-circle', tone: 'success' },
  { id: 'a3', actor: 'Abdillah Azmi', content: 'Abdillah menambah pengguna baru.', time: '1 jam lalu', icon: 'person-plus' },
];

export function HalamanDasbor() {
  return (
    <main className="xui-page">
      <PageHero
        eyebrow="Dasbor"
        title={`Selamat pagi, ${PENGGUNA_AKTIF.nama}`}
        description="Ringkasan tiket dan tugas tim hari ini."
        icon="speedometer2"
        actions={<Button iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />} onClick={() => navigate('/tiket')}>Buka kotak masuk</Button>}
      />
      <div className="row g-4">
        {RINGKASAN.map((kartu) => (
          <div key={kartu.label} className="col-12 md:col-6 xl:col-3">
            <StatCard {...kartu} />
          </div>
        ))}
      </div>
      <div className="row g-4">
        <div className="col-12 xl:col-8">
          <ChartCard title="Tiket masuk per hari" subtitle="7 hari terakhir" variant="columns" items={TIKET_HARIAN} summary="Total 292 tiket, naik 9% dari minggu lalu." />
        </div>
        <div className="col-12 xl:col-4">
          <Card title="Aktivitas terbaru">
            <ActivityFeed label="Aktivitas terbaru" items={AKTIVITAS} />
          </Card>
        </div>
      </div>
      <Card title="Tugas berisiko" subtitle="Tugas yang lewat tenggat atau macet.">
        <Table caption="Tugas berisiko" size="sm" columns={KOLOM} rows={TUGAS} rowKey={(tugas) => tugas.id} empty="Tidak ada tugas berisiko." />
      </Card>
    </main>
  );
}
