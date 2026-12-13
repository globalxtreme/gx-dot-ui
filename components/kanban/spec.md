# Kanban

## Kegunaan

Kanban adalah papan berisi beberapa kolom status, misalnya "Belum mulai", "Dikerjakan", dan "Selesai". Setiap tugas tampil sebagai kartu. Kartu dipindah ke kolom lain saat statusnya berubah.

## Kapan dipakai

- Memantau tugas yang bergerak lewat beberapa tahap.
- Tim perlu melihat sekilas tugas mana yang menumpuk di satu tahap.

## Kapan tidak dipakai

- Data perlu diurutkan, disaring, atau dibandingkan per kolom. Pakai Table.
- Tugas dilihat menurut tanggal. Pakai Calendar atau Timeline.
- Lebih dari sekitar 6 kolom. Gabungkan tahap yang mirip.

## Anatomi

1. Papan: `div.xui-kanban` dengan `role="group"` dan `aria-label`.
2. Kolom: `section.xui-kanban-column` dengan `aria-labelledby`.
3. Kepala kolom: `header.xui-kanban-column-header` berisi `h3.xui-kanban-column-title` dan Badge jumlah kartu.
4. Daftar kartu: `ul.xui-kanban-list`.
5. Kartu: `article.xui-kanban-card`.
6. Judul kartu: `button.xui-kanban-card-title` jika bisa diklik, atau `h4.xui-kanban-card-title`.
7. Keterangan (opsional): `p.xui-kanban-card-text`.
8. Kaki kartu: `div.xui-kanban-card-foot` berisi Badge, Avatar, tenggat, dan tombol "Pindahkan" (Menu).
9. Kolom kosong: `p.xui-kanban-empty`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-kanban` | Kartu bisa diseret dan punya tombol "Pindahkan". |
| baca saja | tanpa `draggable` dan tanpa tombol "Pindahkan" | Pengguna tidak punya hak mengubah status. Di React: jangan isi `onMove`. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar kolom antara 256px dan `--xui-size-sidebar` (320px). Jika kolom tidak muat, papan digulir ke samping. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Kolom berlatar `--xui-bg-subtle`, kartu berlatar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis kartu `--xui-border-strong` dan bayangan `--xui-shadow-sm`. | Arahkan kursor ke kartu. |
| focus | Cincin fokus `--xui-focus-ring` pada judul kartu atau tombol "Pindahkan". | Tekan Tab. |
| active | Kartu yang diseret redup (`xui-kanban-card-dragging`). Kolom tujuan bergaris `--xui-primary` (`xui-kanban-column-over`). | Seret kartu ke kolom lain. |
| disabled | Kartu redup, tidak bisa diseret, tidak punya tombol. | Class `xui-kanban-card-disabled` atau `disabled: true` pada data kartu. |
| loading | Setiap kolom berisi kartu kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Papan diganti Alert berisi pesan. | Prop `error`. |

## Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Seret-lepas dikerjakan oleh komponen React.

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Kanban } from '@globalxtreme/dot-ui';
import type { KanbanCard, KanbanColumn } from '@globalxtreme/dot-ui';

const KOLOM: KanbanColumn[] = [
  { id: 'belum', title: 'Belum mulai' },
  { id: 'kerja', title: 'Dikerjakan' },
  { id: 'selesai', title: 'Selesai', empty: 'Seret kartu ke sini jika sudah selesai.' },
];

const AWAL: KanbanCard[] = [
  { id: 't1', columnId: 'belum', title: 'Uji beban API tiket', badge: { text: 'Tinggi', tone: 'danger' }, assignee: 'Made Wirawan', due: '15 Des' },
  { id: 't2', columnId: 'kerja', title: 'Perbaiki halaman login', badge: { text: 'Sedang', tone: 'warning' }, assignee: 'Dewi Lestari', due: '13 Des' },
];

export function Contoh() {
  const [kartu, setKartu] = useState(AWAL);
  const pindah = (id: string, kolom: string) => setKartu((lama) => lama.map((item) => (item.id === id ? { ...item, columnId: kolom } : item)));
  return <Kanban label="Board Daily Task" columns={KOLOM} cards={kartu} onMove={pindah} onCardClick={(item) => console.log('buka', item.id)} />;
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama papan untuk pembaca layar. |
| `columns` | `KanbanColumn[]` | wajib | Daftar kolom, dari kiri ke kanan. |
| `cards` | `KanbanCard[]` | wajib | Semua kartu. Kolomnya ditentukan `columnId`. |
| `onMove` | `(cardId: string, toColumnId: string) => void` | tidak ada | Dipanggil saat kartu dipindah. Jika kosong, papan baca saja. |
| `onCardClick` | `(card: KanbanCard) => void` | tidak ada | Dipanggil saat judul kartu diklik. |
| `loading` | `boolean` | `false` | Kartu kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `KanbanColumn`: `id: string`, `title: string`, `empty?: string`.

Isi `KanbanCard`: `id: string`, `columnId: string`, `title: string`, `description?: string`, `badge?: { text: string; tone?: BadgeTone }`, `assignee?: string`, `due?: string`, `disabled?: boolean`.

Urutan kartu di dalam kolom mengikuti urutan di `cards`. Komponen ini tidak menyimpan data. Simpan hasil pindah di `onMove`.

## Aksesibilitas

- Seret-lepas tidak bisa dipakai dengan papan ketik dan sulit di layar sentuh. Karena itu setiap kartu punya tombol "Pindahkan" yang membuka Menu berisi kolom tujuan.
- Tombol "Pindahkan" punya `aria-label` yang menyebut judul kartu.
- Setiap kolom adalah `section` dengan judul, sehingga pembaca layar bisa melompat antar kolom.
- Jumlah kartu di kepala kolom punya `aria-label`, misalnya "2 kartu".
- Prioritas ditulis sebagai teks di Badge, bukan hanya warna.

## Contoh benar dan salah

Benar: kolom sedikit, judul kartu singkat, ada tombol "Pindahkan".

```tsx
<Kanban label="Board Rilis" columns={[{ id: 'a', title: 'Antre' }, { id: 'b', title: 'Rilis' }]} cards={[{ id: 'k1', columnId: 'a', title: 'Perbarui logo' }]} onMove={() => undefined} />
```

Salah: kartu hanya bisa diseret, tanpa cara lain untuk memindahkannya, dan warnanya ditulis langsung.

<!-- salah:mulai -->
```html
<div draggable="true" style="background: #fff8e1; padding: 12px">Perbarui logo</div>
```
<!-- salah:selesai -->
