# Timeline

## Kegunaan

Timeline menampilkan setiap tugas sebagai batang mendatar di atas garis waktu. Ujung kiri batang adalah tanggal mulai. Ujung kanan adalah tanggal selesai. Tampilan ini juga dikenal sebagai diagram Gantt.

## Kapan dipakai

- Melihat tugas mana yang berjalan bersamaan dan mana yang berurutan.
- Merencanakan rilis yang terdiri dari beberapa tahap.

## Kapan tidak dipakai

- Tugas hanya punya satu tanggal tenggat. Pakai Calendar.
- Riwayat kejadian yang sudah lewat. Pakai Activity Feed.
- Lebih dari sekitar 20 baris. Saring dulu, atau pakai Table.

## Anatomi

1. Pembungkus: `div.xui-timeline` dengan `role="group"` dan `aria-label`.
2. Baris kepala: `div.xui-timeline-row.xui-timeline-head` berisi judul kolom dan garis tanggal `span.xui-timeline-tick`.
3. Daftar: `ul.xui-timeline-list`.
4. Baris tugas: `li.xui-timeline-row`.
5. Kolom nama: `span.xui-timeline-label` berisi nama `xui-timeline-name` dan rentang tanggal `span.xui-timeline-meta`.
6. Lintasan: `div.xui-timeline-track`.
7. Batang: `span.xui-timeline-bar`. Posisi dan panjang diatur lewat `style="--_start: 20%; --_span: 30%"`.
8. Garis hari ini: `span.xui-timeline-today`.
9. Keterangan garis hari ini: `p.xui-timeline-legend`.

Cara menghitung: `--_start` adalah jarak tanggal mulai dari tanggal paling kiri, dibagi jumlah hari dalam rentang, dikali 100. `--_span` adalah jumlah hari tugas, dibagi jumlah hari dalam rentang, dikali 100. Komponen React menghitungnya otomatis.

## Varian

| Varian | Ciri | Kapan dipakai |
| --- | --- | --- |
| mingguan | Garis tanggal setiap 7 hari. | Rentang sampai sekitar 3 bulan. Di React: `scale="week"`. |
| bulanan | Garis tanggal setiap awal bulan. | Rentang lebih dari 3 bulan. Di React: `scale="month"`. |

Warna batang:

| Warna | Class pada batang | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Tugas biasa. |
| success | `theme-success` | Selesai. |
| danger | `theme-danger` | Terlambat. |
| warning | `theme-warning` | Berisiko. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Belum mulai atau ditunda. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Kolom nama 192px. Tinggi baris `--xui-size-control-lg` (44px). Tebal batang `--xui-space-5` (16px). Di layar sempit, timeline digulir ke samping. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris dengan nama, rentang tanggal, dan batang. | Tidak perlu apa pun. |
| hover | Baris berlatar `--xui-bg-subtle`. | Arahkan kursor ke baris. |
| focus | Cincin fokus `--xui-focus-ring` pada nama tugas yang berupa tautan. | Tekan Tab. |
| active | Garis merah menandai hari ini di semua baris. | Otomatis jika hari ini ada di dalam rentang. |
| disabled | Nama dan batang redup. Nama tidak menjadi tautan. | Class `xui-timeline-row-disabled` atau `disabled: true` pada data. |
| loading | Baris kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Daftar diganti pesan dengan `role="alert"`. | Prop `error`. |

Jika `items` kosong, daftar diganti teks dari prop `empty`.

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Timeline } from '@globalxtreme/dot-ui';
import type { TimelineItem } from '@globalxtreme/dot-ui';

const TUGAS: TimelineItem[] = [
  { id: 't1', label: 'Desain halaman login', start: '2026-12-01', end: '2026-12-08', tone: 'success', href: '/tugas/t1' },
  { id: 't2', label: 'Perbaiki halaman login', start: '2026-12-07', end: '2026-12-13', tone: 'warning', href: '/tugas/t2' },
  { id: 't3', label: 'Uji beban API tiket', start: '2026-12-14', end: '2026-12-18', tone: 'info' },
  { id: 't4', label: 'Migrasi arsip 2024', start: '2026-12-21', end: '2026-12-31', tone: 'neutral', disabled: true },
];

export function Contoh() {
  return <Timeline label="Timeline Rilis Desember" start="2026-12-01" end="2026-12-31" items={TUGAS} today="2026-12-13" />;
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama timeline untuk pembaca layar. |
| `start` | `string` | wajib | Tanggal paling kiri, format `YYYY-MM-DD`. |
| `end` | `string` | wajib | Tanggal paling kanan, format `YYYY-MM-DD`. |
| `items` | `TimelineItem[]` | wajib | Daftar tugas. |
| `scale` | `'week' \| 'month'` | `'week'` | Jarak garis tanggal. |
| `itemHeading` | `string` | `'Tugas'` | Judul kolom nama. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada tugas pada rentang ini.'` | Teks saat data kosong. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `TimelineItem`: `id: string`, `label: string`, `start: string`, `end: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`, `href?: string`, `disabled?: boolean`.

Batang yang melewati batas rentang dipotong di tepi.

## Aksesibilitas

- Keyboard: Butir timeline tidak menerima fokus. Tautan di dalam butir dicapai dengan Tab dan dibuka dengan Enter.
- Setiap baris menulis rentang tanggal sebagai teks, misalnya "7 Des sampai 13 Des". Batang hanya gambar dan diberi `aria-hidden="true"`.
- Baris kepala juga diberi `aria-hidden="true"`, karena tanggal sudah disebut di setiap baris.
- Arti garis merah ditulis di bawah timeline.
- Warna batang bukan satu-satunya pembeda. Status sebaiknya juga ditulis di nama atau di halaman rincian.

## Contoh benar dan salah

Benar: rentang jelas dan setiap tugas punya tanggal mulai dan selesai.

```tsx
<Timeline label="Timeline rilis" start="2026-12-01" end="2026-12-31" items={[{ id: 'r1', label: 'Uji coba', start: '2026-12-10', end: '2026-12-17' }]} />
```

Salah: batang tanpa nama dan tanpa tanggal, ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<div style="margin-left: 120px; width: 200px; height: 16px; background: #f9c900"></div>
```
<!-- salah:selesai -->
