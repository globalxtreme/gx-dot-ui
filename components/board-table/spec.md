# Board Table

## Kegunaan

Board Table adalah tabel tugas yang dibagi per grup, misalnya "Hari ini" dan "Minggu ini". Setiap baris bisa digeser (drag and drop, artinya tekan, tahan, lalu pindahkan) ke urutan lain atau ke grup lain. Susunannya mengikuti screenshot board "Daily Task".

## Kapan dipakai

- Halaman board yang menampilkan tugas dalam bentuk tabel per grup.
- Daftar kerja yang urutannya diatur sendiri oleh pengguna.
- Daftar yang butuh ringkasan per grup, misalnya berapa tugas yang macet.

## Kapan tidak dipakai

- Daftar data biasa tanpa grup dan tanpa geser. Pakai Table.
- Tugas dalam bentuk kartu per kolom status. Pakai Kanban.
- Data yang perlu diurutkan lewat judul kolom. Pakai Table.

## Anatomi

1. Wadah: `div.xui-board-table` dengan `aria-label`.
2. Grup: `section.xui-board-group`. Warna diatur dengan `xui-board-group-success`, `-primary`, `-info`, `-warning`, atau `-danger`.
3. Kepala grup: `header.xui-board-group-head` berisi tombol buka tutup `button.xui-board-group-toggle`, judul `h3.xui-board-group-title`, jumlah `span.xui-board-group-count`, dan tombol menu (IconButton).
4. Badan grup: `div.xui-board-group-body` berisi `table.xui-board-grid`. Garis kiri mengikuti warna grup.
5. Kolom centang: `th.xui-board-check` dan `td.xui-board-check` berisi `input.check`.
6. Kolom tugas: `th.xui-board-item` berisi `span.xui-board-item-inner`. Di dalamnya ada pegangan `button.xui-board-handle`, nama `span.xui-board-item-name`, dan jumlah komentar `span.xui-board-comments`.
7. Baris: `tr.xui-board-row` dengan `draggable="true"`.
8. Sel berwarna: `span.xui-board-cell` ditambah `xui-board-cell-primary`, `-success`, `-warning`, `-danger`, atau `-info`.
9. Tenggat: `span.xui-board-due`. Tambah `xui-board-due-late` jika terlambat.
10. Baris kosong: `tr.xui-board-empty`.
11. Baris tambah: `tr.xui-board-add` berisi `button.xui-board-add-button`.
12. Baris ringkasan: `tr.xui-board-summary` berisi batang `span.xui-board-bar`. Setiap bagian `span.xui-board-bar-part` diberi lebar lewat `style="--_share: 50%"`.
13. Pesan: `div.xui-board-message` untuk keadaan memuat atau gagal.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| grup netral | `xui-board-group` | Grup tanpa makna khusus. |
| grup berwarna | tambah `xui-board-group-success`, `-primary`, `-info`, `-warning`, atau `-danger` | Membedakan grup, misalnya "Selesai" hijau. |
| sel netral | `xui-board-cell` | Status "Belum mulai" atau prioritas "Rendah". |
| sel berwarna | tambah `xui-board-cell-primary`, `-success`, `-warning`, `-danger`, atau `-info` | Status dan prioritas lain. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi baris `--xui-size-control-lg`. Lebar mengikuti wadah. Jika kolom tidak muat, badan grup bisa digulir ke samping. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Baris putih dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Baris berlatar `--xui-bg-subtle`. Pegangan berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada pegangan, kotak centang, dan tombol. | Tekan Tab. |
| active | Baris terpilih berlatar `--xui-primary-subtle`. Baris yang sedang digeser redup (`xui-board-row-dragging`). Tempat jatuh diberi garis emas di atasnya (`xui-board-row-over`). | Centang baris, atau geser baris. |
| disabled | Baris `xui-board-row-disabled` berwarna `--xui-text-muted`, pegangan dan kotak centang mati. Seluruh board redup dengan `xui-board-table-disabled`. | `disabled: true` pada baris, atau prop `disabled`. |
| loading | Kerangka di dalam `div.xui-board-message` dengan `aria-busy="true"`. | Prop `loading`. |
| error | Pesan di tengah dengan `role="alert"`. | Prop `error`. |

## Kode HTML

Contoh HTML hanya menampilkan tampilan. Supaya baris benar-benar bisa digeser, pakai komponen React di bawah.

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { BoardDue, BoardPerson, BoardTable, IconButton, moveBoardRow } from '@globalxtreme/dot-ui';
import type { BoardColumn, BoardGroup } from '@globalxtreme/dot-ui';

const KOLOM: BoardColumn[] = [
  { id: 'orang', label: 'Penanggung jawab', icon: 'person' },
  { id: 'status', label: 'Status', icon: 'circle-half' },
  { id: 'tenggat', label: 'Tenggat', icon: 'calendar3' },
  { id: 'prioritas', label: 'Prioritas', icon: 'flag' },
];

const GRUP_AWAL: BoardGroup[] = [
  { id: 'baru', title: 'Grup Baru', tone: 'success', rows: [] },
  {
    id: 'hari-ini',
    title: 'Hari ini',
    tone: 'primary',
    summary: { tenggat: '5 Des' },
    rows: [
      {
        id: 't1',
        name: 'Konfirmasi survei lokasi Denpasar',
        comments: 5,
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Macet', tone: 'danger' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Tinggi', tone: 'warning', icon: 'flag-fill' },
        },
      },
      {
        id: 't2',
        name: 'Ambil router cadangan dari gudang',
        cells: {
          orang: <BoardPerson name="Local Admin" />,
          status: { label: 'Sedang dikerjakan', tone: 'primary' },
          tenggat: <BoardDue late>5 Des</BoardDue>,
          prioritas: { label: 'Sedang', tone: 'info', icon: 'flag-fill' },
        },
      },
    ],
  },
];

export function Contoh() {
  const [grup, setGrup] = useState(GRUP_AWAL);
  const [terpilih, setTerpilih] = useState<string[]>([]);
  return (
    <BoardTable
      label="Board Daily Task"
      columns={KOLOM}
      groups={grup}
      onMove={(rowId, toGroupId, toIndex) => setGrup((lama) => moveBoardRow(lama, rowId, toGroupId, toIndex))}
      onAddItem={(groupId) => console.log('tambah tugas di', groupId)}
      selectedIds={terpilih}
      onSelectedChange={setTerpilih}
      renderGroupActions={(group) => <IconButton label={`Menu grup ${group.title}`} icon="three-dots" ghost />}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama board untuk pembaca layar. |
| `columns` | `BoardColumn[]` | wajib | Kolom sesudah kolom tugas. |
| `groups` | `BoardGroup[]` | wajib | Daftar grup beserta barisnya. |
| `itemLabel` | `string` | `'Tugas'` | Judul kolom pertama. |
| `onMove` | `(rowId: string, toGroupId: string, toIndex: number) => void` | tidak ada | Dipanggil saat baris digeser. Tanpa prop ini baris tidak bisa digeser. |
| `onAddItem` | `(groupId: string) => void` | tidak ada | Memunculkan tombol tambah di setiap grup. |
| `addLabel` | `string` | `'Tambah tugas'` | Teks tombol tambah. |
| `renderGroupActions` | `(group: BoardGroup) => ReactNode` | tidak ada | Isi di kanan judul grup. |
| `selectedIds` | `string[]` | tidak ada | Id baris yang dipilih. |
| `onSelectedChange` | `(ids: string[]) => void` | tidak ada | Dipanggil saat pilihan berubah. Kolom centang tampil jika prop ini dan `selectedIds` diisi. |
| `emptyText` | `string` | `'Belum ada tugas di grup ini. Geser baris ke sini.'` | Teks grup kosong. |
| `loading` | `boolean` | `false` | Kerangka pengganti board. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti board. |
| `disabled` | `boolean` | `false` | Seluruh board mati. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `BoardColumn`: `id: string`, `label: string`, `icon?: string`.

Isi `BoardGroup`: `id: string`, `title: string`, `tone?: BoardTone`, `rows: BoardRow[]`, `summary?: Record<string, ReactNode>`, `defaultCollapsed?: boolean`.

Isi `BoardRow`: `id: string`, `name: string`, `comments?: number`, `cells: Record<string, BoardCellValue>`, `disabled?: boolean`.

Isi sel (`BoardCellValue`) boleh berupa `ReactNode` biasa, atau objek `BoardTag` berisi `label: string`, `tone: BoardTone`, `icon?: string` untuk sel berwarna. `BoardTone` adalah `'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`.

Batang ringkasan dihitung sendiri dari sel berwarna di setiap kolom. Untuk kolom lain, isi `summary` pada grup.

Ekspor tambahan dari file yang sama:

| Nama | Kegunaan |
| --- | --- |
| `moveBoardRow(groups, rowId, toGroupId, toIndex)` | Fungsi yang mengembalikan daftar grup baru sesudah satu baris dipindah. Pakai di dalam `onMove`. |
| `BoardPerson` | Lingkaran inisial. Prop: `name: string`. |
| `BoardDue` | Tanggal tenggat. Prop: `late?: boolean`, `children: ReactNode`. |

## Aksesibilitas

- Geser dengan mouse tidak bisa dipakai semua orang. Karena itu setiap baris punya pegangan berupa `button`. Fokuskan pegangan dengan Tab, lalu tekan panah atas atau panah bawah untuk memindahkan baris. Di ujung grup, baris pindah ke grup sebelum atau sesudahnya.
- Setiap perpindahan diumumkan lewat area `aria-live="polite"`, misalnya "Ambil router dipindah ke grup Minggu ini, urutan 1".
- Tombol buka tutup grup memakai `aria-expanded` dan `aria-controls`.
- Nama tugas memakai `th scope="row"` supaya pembaca layar menyebut nama tugas di setiap sel.
- Warna sel selalu disertai teks. Tenggat yang terlambat punya teks tersembunyi "Terlambat".
- Batang ringkasan memakai `role="img"` dan `aria-label` berisi rinciannya.

## Contoh benar dan salah

Benar: `onMove` menyimpan susunan baru memakai `moveBoardRow`.

```tsx
<BoardTable label="Board" columns={KOLOM} groups={grup} onMove={(rowId, toGroupId, toIndex) => setGrup((lama) => moveBoardRow(lama, rowId, toGroupId, toIndex))} />
```

Salah: status hanya dibedakan dengan warna yang ditulis langsung, tanpa teks.

<!-- salah:mulai -->
```html
<td style="background: #ffe5e5"></td>
```
<!-- salah:selesai -->
