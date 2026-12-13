# Date Range

## Kegunaan

Date Range dipakai untuk memilih rentang tanggal: tanggal awal dan tanggal akhir. Contoh: periode laporan atau filter tanggal tiket. Kalendernya dibuat sendiri, bukan kalender bawaan browser, supaya tampilannya sama di semua browser dan sama dengan screenshot referensi.

File yang sama juga berisi `DatePicker` untuk memilih satu tanggal dengan kalender yang sama.

## Kapan dipakai

- Menyaring data menurut periode.
- Mengisi masa berlaku, misalnya masa cuti atau masa kontrak.
- Satu tanggal saja, misalnya tenggat. Pakai `DatePicker`.

## Kapan tidak dipakai

- Periode tetap seperti "7 hari" dan "bulan ini". Pakai Chip Filter.
- Melihat acara per tanggal. Pakai Calendar.
- Tanggal lahir yang jauh di masa lalu. Mengetik lebih cepat daripada menekan panah bulan puluhan kali. Pakai Input biasa dengan petunjuk format.

## Anatomi

1. Pembungkus: `fieldset.xui-field.xui-date-range`.
2. Nama kelompok: `legend.form-label`.
3. Baris kontrol: `div.xui-date-range-controls`.
4. Dua bagian `div.xui-date-range-part`. Masing-masing berisi nama tersembunyi `span.visually-hidden` dan kotak pemicu.
5. Kotak pemicu: `button.form-control.xui-input.xui-date-trigger` dengan `aria-haspopup="dialog"`. Isinya teks `span.xui-date-value` (ditambah `xui-date-placeholder` jika kosong) dan ikon `i.bi-calendar3.xui-date-icon` di kanan.
6. Pemisah: `span.xui-date-range-separator` berisi tanda "-". Hanya hiasan.
7. Panel kalender: `div.xui-datepicker[role=dialog]`, muncul di bawah kotak yang ditekan.
   - Kepala `div.xui-datepicker-head`: latar gradasi krem, tombol bulan sebelumnya dan berikutnya `button.xui-datepicker-nav`, dan nama bulan `h2.xui-datepicker-title` di tengah.
   - Tabel `table.xui-datepicker-grid`: nama hari Senin sampai Minggu, lalu 6 baris tanggal. Setiap tanggal adalah `button.xui-datepicker-day`.
   - Kaki `div.xui-datepicker-foot`: pita abu-abu muda berisi tombol `button.xui-datepicker-today-button` ("Hari ini").
8. Teks bantuan `div.form-text` dan pesan error `div.invalid-feedback`.

Class tanggal:

| Class | Tampilan |
| --- | --- |
| `xui-datepicker-outside` | Tanggal di luar bulan yang tampil. Abu-abu. |
| `xui-datepicker-today` | Hari ini. Lingkaran krem dengan angka emas tebal. Dipasang bersama `aria-current="date"`. |
| `aria-pressed="true"` | Tanggal awal atau akhir yang terpilih. Lingkaran emas penuh. |
| `td.xui-datepicker-in-range` | Tanggal di antara awal dan akhir. Pita krem. |
| `td.xui-datepicker-range-start`, `td.xui-datepicker-range-end` | Ujung pita krem di tanggal awal dan akhir. |
| `xui-datepicker-static` | Dipasang pada panel. Panel ikut alur halaman, tidak melayang. Dipakai di dokumen ini saja. |

## Varian

| Varian | Komponen | Kapan dipakai |
| --- | --- | --- |
| rentang | `DateRange` | Dua tanggal: awal dan akhir. |
| satu tanggal | `DatePicker` | Satu tanggal. Susunannya sama, hanya satu kotak. |

## Ukuran

| Ukuran | Class | Tinggi kotak |
| --- | --- | --- |
| sm | `xui-date-range-sm` pada fieldset dan `form-control-sm` pada kotak pemicu | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |

Panel kalender selalu satu ukuran. Setiap tanggal `--xui-size-control-lg` (44px), jadi lebar panel sekitar 332px.

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Dua kotak bertuliskan "Pilih tanggal" dengan ikon kalender di kanan. | Tidak perlu apa pun. |
| hover | Garis kotak lebih gelap. Tanggal di kalender berlatar abu-abu muda. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada kotak, tombol bulan, dan tanggal. | Tekan Tab. |
| active | Kotak yang membuka kalender bergaris emas dengan cincin emas tipis (`aria-expanded="true"`). Tanggal terpilih berupa lingkaran emas. | Tekan kotak. |
| disabled | Kedua kotak redup dan tidak bisa ditekan. Tanggal di luar `min` dan `max` dicoret dan tidak bisa dipilih. | Prop `disabled`, `min`, atau `max`. |
| loading | Kedua kotak mati dan ada spinner di samping nama kelompok. | Prop `loading`. |
| error | Garis kedua kotak `--xui-danger` dan pesan di bawahnya. Muncul otomatis jika tanggal akhir lebih awal dari tanggal awal. | Prop `error`, atau urutan tanggal salah. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { DatePicker, DateRange } from '@globalxtreme/dot-ui';
import type { DateRangeValue } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [periode, setPeriode] = useState<DateRangeValue>({ start: '', end: '' });
  const [tenggat, setTenggat] = useState('');
  return (
    <div className="vstack gap-5">
      <DateRange label="Periode laporan" value={periode} onChange={setPeriode} max="2026-12-31" hint="Paling lama 31 hari." />
      <DatePicker label="Tenggat" value={tenggat} onChange={setTenggat} min="2026-12-13" />
    </div>
  );
}
```

Cara kerja `DateRange`: tekan kotak awal, pilih tanggal, lalu kalender pindah sendiri ke kotak akhir. Setelah tanggal akhir dipilih, kalender tertutup. Tanggal sebelum tanggal awal tidak bisa dipilih untuk kotak akhir.

## Props

Props `DateRange`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Nama kelompok. |
| `value` | `DateRangeValue` | wajib | `{ start: string; end: string }`. Format `YYYY-MM-DD`. String kosong berarti belum dipilih. |
| `onChange` | `(value: DateRangeValue) => void` | wajib | Dipanggil setiap kali tanggal dipilih. |
| `min` | `string` | tidak ada | Tanggal paling awal yang boleh dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang boleh dipilih. |
| `startLabel` | `string` | `'Tanggal awal'` | Nama kotak awal untuk pembaca layar. |
| `endLabel` | `string` | `'Tanggal akhir'` | Nama kotak akhir untuk pembaca layar. |
| `placeholder` | `string` | `'Pilih tanggal'` | Teks kotak kosong. |
| `todayLabel` | `string` | `'Hari ini'` | Teks tombol di kaki kalender. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md'` | `'md'` | Tinggi kotak. |
| `disabled` | `boolean` | `false` | Kedua kotak mati. |
| `loading` | `boolean` | `false` | Kedua kotak mati dan spinner tampil. |
| `required` | `boolean` | `false` | Tanda bintang di nama kelompok. |
| `hideLabel` | `boolean` | `false` | Nama kelompok disembunyikan dari layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Props `DatePicker` sama dengan `DateRange`, kecuali:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `value` | `string` | wajib | Satu tanggal, format `YYYY-MM-DD`. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat tanggal dipilih. Kalender lalu tertutup. |

`DatePicker` tidak punya `startLabel` dan `endLabel`. Jika `label` bukan teks biasa, nama untuk pembaca layar menjadi "Tanggal".

Ekspor tambahan: `formatDateShort(iso: string): string` mengubah `2026-12-13` menjadi `13 Des 2026`.

## Aksesibilitas

- Kotak pemicu adalah `button` dengan `aria-haspopup="dialog"` dan `aria-expanded`. Namanya dibaca dari label tersembunyi ditambah nilainya, misalnya "Tanggal awal, 8 Des 2026".
- Panel memakai `role="dialog"` dengan nama dari judul bulan. Judul bulan memakai `aria-live="polite"`, jadi perubahan bulan diumumkan.
- Setiap tanggal adalah tombol dengan `aria-label` lengkap, misalnya "Minggu, 13 Desember 2026". Hari ini memakai `aria-current="date"`. Tanggal terpilih memakai `aria-pressed="true"`.
- Keyboard di dalam kalender: panah kiri dan kanan pindah satu hari, panah atas dan bawah pindah satu minggu, Home dan End ke awal dan akhir minggu, Page Up dan Page Down pindah bulan, Enter atau Spasi memilih, Escape menutup dan mengembalikan fokus ke kotak.
- Hanya satu tanggal yang bisa difokuskan dengan Tab. Tanggal lain dicapai dengan panah.
- Klik di luar kalender menutupnya.
- Pesan error dihubungkan lewat `aria-describedby` pada `fieldset`.

## Contoh benar dan salah

Benar: satu komponen untuk dua tanggal yang saling terkait.

```tsx
<DateRange label="Masa cuti" value={{ start: '2026-12-20', end: '2026-12-24' }} onChange={() => undefined} />
```

Salah: dua input lepas tanpa label dan tanpa pemeriksaan urutan.

<!-- salah:mulai -->
```html
<input type="date"><input type="date">
```
<!-- salah:selesai -->
