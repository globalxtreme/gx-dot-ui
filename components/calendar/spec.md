# Calendar

## Kegunaan

Calendar menampilkan satu bulan dalam bentuk kotak-kotak tanggal. Acara atau tugas ditaruh di tanggalnya. Pengguna bisa pindah bulan, memilih tanggal, dan membuka acara.

## Kapan dipakai

- Melihat tugas atau acara menurut tanggal tenggat.
- Memilih satu tanggal sambil melihat kesibukan di sekitarnya.

## Kapan tidak dipakai

- Hanya mengisi tanggal di form. Pakai DatePicker atau Date Range.
- Melihat lama pengerjaan dari tanggal mulai sampai selesai. Pakai Timeline.
- Melihat tugas per status. Pakai Kanban.

## Anatomi

1. Pembungkus: `div.xui-calendar` dengan `role="group"` dan `aria-label`.
2. Kepala: `div.xui-calendar-header` berisi judul bulan `h3.xui-calendar-title` dan navigasi `div.xui-calendar-nav`.
3. Navigasi: tombol "Hari ini", tombol bulan sebelumnya, tombol bulan berikutnya.
4. Wadah gulir: `div.xui-calendar-scroll`.
5. Tabel: `table.xui-calendar-grid` dengan `caption` tersembunyi dan kepala nama hari.
6. Sel tanggal: `td.xui-calendar-cell`. Tanggal bulan lain diberi `xui-calendar-outside`.
7. Angka tanggal: `button.xui-calendar-day`, atau `span.xui-calendar-day` jika tidak bisa dipilih.
8. Daftar acara: `ul.xui-calendar-events` berisi `button.xui-calendar-event` atau `span.xui-calendar-event`.
9. Ringkasan sisa acara: `li.xui-calendar-more`, misalnya "+2 lainnya".

## Varian

| Varian | Ciri | Kapan dipakai |
| --- | --- | --- |
| interaktif | Angka tanggal dan acara berupa `button`. | Tanggal bisa dipilih dan acara bisa dibuka. |
| baca saja | Angka tanggal dan acara berupa `span`. | Hanya untuk dilihat. Di React: jangan isi `onSelectDate` dan `onEventClick`. |

Warna acara:

| Warna | Class pada acara | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Acara biasa. |
| success | `theme-success` | Selesai atau rilis. |
| danger | `theme-danger` | Terlambat atau genting. |
| warning | `theme-warning` | Perlu perhatian. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Libur atau tidak aktif. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi sel paling sedikit 100px. Lebar tabel paling sedikit 616px. Di layar sempit, tabel digulir ke samping. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Angka tanggal polos. Hari ini berlatar `--xui-primary`. | Tidak perlu apa pun. Hari ini ditandai `aria-current="date"`. |
| hover | Angka tanggal berlatar `--xui-bg-muted`. Judul acara bergaris bawah. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada angka tanggal atau acara. | Tekan Tab. |
| active | Tanggal terpilih berlatar `--xui-primary-subtle` dengan garis `--xui-primary`. | `aria-pressed="true"` atau prop `selectedDate`. |
| disabled | Angka tanggal redup dan tidak bisa diklik. | Atribut `disabled`, atau tanggal di luar `min` dan `max`. |
| loading | Spinner dan teks "Memuat acara" di kepala. Kotak tanggal tetap tampil. | Prop `loading`. |
| error | Alert di atas tabel. Kotak tanggal tetap tampil. | Prop `error`. |

## Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Pindah bulan dikerjakan oleh komponen React.

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Calendar } from '@globalxtreme/dot-ui';
import type { CalendarEvent } from '@globalxtreme/dot-ui';

const ACARA: CalendarEvent[] = [
  { id: 'a1', date: '2026-12-13', title: 'Perbaiki halaman login', tone: 'warning' },
  { id: 'a2', date: '2026-12-15', title: 'Uji beban API tiket', tone: 'info' },
  { id: 'a3', date: '2026-12-18', title: 'Rilis Desember', tone: 'success' },
];

export function Contoh() {
  const [bulan, setBulan] = useState('2026-12');
  const [tanggal, setTanggal] = useState('2026-12-18');
  return (
    <Calendar
      label="Kalender tugas"
      month={bulan}
      onMonthChange={setBulan}
      events={ACARA}
      selectedDate={tanggal}
      onSelectDate={setTanggal}
      onEventClick={(acara) => console.log('buka', acara.id)}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kalender untuk pembaca layar. |
| `month` | `string` | wajib | Bulan yang ditampilkan, format `YYYY-MM`. |
| `onMonthChange` | `(month: string) => void` | wajib | Dipanggil saat pindah bulan. |
| `events` | `CalendarEvent[]` | `[]` | Daftar acara. |
| `selectedDate` | `string` | tidak ada | Tanggal terpilih, format `YYYY-MM-DD`. |
| `onSelectDate` | `(date: string) => void` | tidak ada | Dipanggil saat tanggal diklik. |
| `onEventClick` | `(event: CalendarEvent) => void` | tidak ada | Dipanggil saat acara diklik. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `min` | `string` | tidak ada | Tanggal paling awal yang bisa dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang bisa dipilih. |
| `maxEvents` | `number` | `2` | Jumlah acara yang tampil per tanggal. |
| `weekStartsOn` | `0 \| 1` | `1` | Hari pertama: 1 Senin, 0 Minggu. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `CalendarEvent`: `id: string`, `date: string`, `title: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`.

## Aksesibilitas

- Keyboard: Tab masuk ke tombol bulan sebelumnya, bulan berikutnya, lalu tanggal. Enter atau Spasi memilih tanggal.
- Kalender adalah tabel sungguhan. Pembaca layar menyebut nama hari untuk setiap sel.
- Nama hari disingkat dengan `abbr`, dan nama lengkapnya ada di atribut `title`.
- Setiap angka tanggal punya `aria-label` lengkap, misalnya "13 Desember 2026, 4 acara".
- Hari ini ditandai `aria-current="date"`. Tanggal terpilih ditandai `aria-pressed="true"`.
- Judul bulan memakai `aria-live="polite"`, sehingga bulan baru disebut saat pengguna pindah bulan.
- Tombol panah punya `aria-label` "Bulan sebelumnya" dan "Bulan berikutnya".
- Warna acara bukan satu-satunya pembeda. Setiap acara punya judul teks.

## Contoh benar dan salah

Benar: judul acara singkat dan warna mengikuti arti.

```tsx
<Calendar label="Kalender rilis" month="2026-12" onMonthChange={() => undefined} events={[{ id: 'r1', date: '2026-12-18', title: 'Rilis Desember', tone: 'success' }]} />
```

Salah: kalender dari `div` tanpa nama hari, dan acara hanya berupa titik warna.

<!-- salah:mulai -->
```html
<div class="grid"><div>13 <span style="background: #dc2626; width: 6px; height: 6px"></span></div></div>
```
<!-- salah:selesai -->
