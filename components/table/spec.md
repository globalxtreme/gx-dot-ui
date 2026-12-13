# Table

## Kegunaan

Table menampilkan banyak data dalam baris dan kolom supaya mudah dibandingkan. Contohnya daftar pengguna, daftar tiket, dan daftar tugas.

## Kapan dipakai

- Data punya beberapa kolom yang sama untuk setiap baris.
- Pengguna perlu membandingkan, mengurutkan, atau memilih baris.

## Kapan tidak dipakai

- Hanya satu atau dua informasi per data. Pakai daftar atau Card.
- Mengatur tata letak halaman. Pakai grid Bootstrap 6.
- Layar sangat sempit dengan banyak kolom. Pertimbangkan daftar Card.

## Anatomi

1. Pembungkus: `div.xui-table-wrap`. Memberi garis tepi, sudut membulat, dan gulir mendatar di layar sempit.
2. Tabel: `table.table.xui-table`. Tambah `table-hover` jika baris bereaksi terhadap kursor.
3. Judul: `caption`. Wajib ada. Boleh disembunyikan dengan `visually-hidden`.
4. Kepala: `thead > tr > th[scope="col"]`. Huruf besar kecil berwarna abu-abu.
5. Tombol urut (opsional): `button.xui-table-sort` di dalam `th`.
6. Baris: `tbody > tr > td`.
7. Pesan: `td.xui-table-message` selebar tabel untuk keadaan kosong atau error.

Class bantu untuk isi sel:

| Class | Kegunaan |
| --- | --- |
| `xui-table-user` | Avatar di kiri, nama `xui-table-user-name` dan keterangan `xui-table-user-text` di kanan. |
| `xui-table-actions` | Kelompok tombol aksi di ujung kanan baris. |
| `xui-table-code` | Teks huruf mono, misalnya username atau nomor tiket. Tambah `xui-table-code-accent` untuk warna jingga atau `xui-table-code-info` untuk warna biru. |
| `xui-table-check` | Kolom sempit untuk kotak centang. |
| `xui-table-caution` | Dipasang pada `table`. Kepala tabel merah muda, untuk tabel di dalam panel tindak lanjut. |
| `xui-table-wrap-flush` | Dipasang pada pembungkus. Menghapus garis tepi dan sudut, untuk tabel yang menempel di dalam Card. |

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `table xui-table` | Tabel baca saja. |
| hover | tambah `table-hover` | Baris bisa diklik atau perlu mudah diikuti mata. |

## Ukuran

| Ukuran | Class | Tinggi baris |
| --- | --- | --- |
| md | tanpa class tambahan | Sekitar 52px, sama dengan screenshot. Jarak sel `--xui-space-5`. |
| sm | `table-sm` | Rapat. Jarak sel `--xui-space-3` dan `--xui-space-4`. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris berlatar `--xui-bg-surface` dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Latar baris `--xui-bg-subtle`. | Class `table-hover` lalu arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada baris yang bisa diklik dan pada tombol urut. | Tekan Tab. |
| active | Baris terpilih berlatar `--xui-primary-subtle`. | Atribut `aria-selected="true"` atau prop `selectedKey`. |
| disabled | Teks baris `--xui-text-muted`, tidak bisa diklik. | Class `xui-table-row-disabled` atau prop `isRowDisabled`. |
| loading | Tiga baris kerangka. `aria-busy="true"` pada tabel. | Prop `loading`. |
| error | Satu sel pesan selebar tabel dengan `role="alert"`. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Badge, Table } from '@globalxtreme/dot-ui';
import type { TableColumn, TableSort } from '@globalxtreme/dot-ui';

type Pengguna = { id: string; nama: string; role: string; aktif: boolean; tugas: number };

const DATA: Pengguna[] = [
  { id: 'u1', nama: 'Arbianto Mauday', role: 'Super Admin', aktif: true, tugas: 24 },
  { id: 'u2', nama: 'Dewi Lestari', role: 'Project Manager', aktif: true, tugas: 12 },
  { id: 'u3', nama: 'Komang Adi', role: 'Engineer', aktif: false, tugas: 0 },
];

const KOLOM: TableColumn<Pengguna>[] = [
  { key: 'nama', header: 'Nama', sortable: true },
  { key: 'role', header: 'Role' },
  { key: 'aktif', header: 'Status', render: (baris) => <Badge tone={baris.aktif ? 'success' : 'neutral'} pill dot>{baris.aktif ? 'Aktif' : 'Nonaktif'}</Badge> },
  { key: 'tugas', header: 'Tugas', align: 'end', sortable: true },
];

export function Contoh() {
  const [urut, setUrut] = useState<TableSort>({ key: 'nama', direction: 'asc' });
  const arah = urut.direction === 'asc' ? 1 : -1;
  const baris = [...DATA].sort((a, b) => (urut.key === 'tugas' ? (a.tugas - b.tugas) * arah : a.nama.localeCompare(b.nama) * arah));
  return (
    <Table
      caption="Daftar pengguna"
      columns={KOLOM}
      rows={baris}
      rowKey={(pengguna) => pengguna.id}
      sort={urut}
      onSortChange={setUrut}
      isRowDisabled={(pengguna) => !pengguna.aktif}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `caption` | `string` | wajib | Judul tabel untuk pembaca layar. |
| `showCaption` | `boolean` | `false` | Menampilkan judul di atas tabel. |
| `columns` | `TableColumn<T>[]` | wajib | Daftar kolom. |
| `rows` | `T[]` | wajib | Data baris. |
| `rowKey` | `(row: T) => string` | wajib | Kunci unik baris. |
| `size` | `'sm' \| 'md'` | `'md'` | Kerapatan. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada data.'` | Isi saat data kosong. Bisa diisi Empty State. |
| `sort` | `TableSort` | tidak ada | Urutan saat ini. |
| `onSortChange` | `(sort: TableSort) => void` | tidak ada | Dipanggil saat kepala kolom diklik. |
| `onRowClick` | `(row: T) => void` | tidak ada | Membuat baris bisa diklik. |
| `selectedKey` | `string` | tidak ada | Kunci baris terpilih. |
| `isRowDisabled` | `(row: T) => boolean` | tidak ada | Baris redup. |
| `caution` | `boolean` | `false` | Kepala tabel merah muda. |
| `flush` | `boolean` | `false` | Tanpa garis tepi dan sudut. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Isi `TableColumn<T>`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `key` | `string` | wajib | Kunci kolom. |
| `header` | `ReactNode` | wajib | Teks kepala kolom. |
| `render` | `(row: T) => ReactNode` | tidak ada | Isi sel buatan sendiri. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Perataan. Angka memakai `end`. |
| `sortable` | `boolean` | `false` | Kolom bisa diurutkan. |
| `className` | `string` | tidak ada | Class tambahan pada sel kolom ini. |

Komponen ini tidak mengurutkan data sendiri. Urutkan data di kode pemanggil atau di server, lalu kirim hasilnya lewat `rows`.

## Aksesibilitas

- `caption` wajib supaya pembaca layar menyebut nama tabel.
- Setiap `th` punya `scope="col"`.
- Kolom yang bisa diurutkan memakai `aria-sort` dengan nilai `ascending`, `descending`, atau `none`.
- Baris yang bisa diklik mendapat `tabindex="0"` dan merespons tombol Enter.
- Status di dalam sel tetap ditulis sebagai teks, bukan warna saja.

## Contoh benar dan salah

Benar: angka rata kanan dan status memakai Badge.

```tsx
<Table caption="Daftar tiket" columns={kolom} rows={tiket} rowKey={(t) => t.id} />
```

Salah: tabel tanpa `caption`, tanpa `scope`, dan memakai class warna Bootstrap 5.

<!-- salah:mulai -->
```html
<table class="table table-striped table-dark">
  <tr><td>Nama</td><td>Role</td></tr>
</table>
```
<!-- salah:selesai -->
