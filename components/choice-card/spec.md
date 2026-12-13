# Choice Card

## Kegunaan

Choice Card adalah pilihan tunggal berbentuk kartu. Setiap kartu punya ikon, judul, dan penjelasan. Contohnya memilih jenis board di dialog "Board baru".

## Kapan dipakai

- Dua sampai enam pilihan yang butuh penjelasan singkat.
- Pilihan penting yang menentukan langkah berikutnya.

## Kapan tidak dipakai

- Pilihan cukup dijelaskan dengan satu atau dua kata. Pakai Radio.
- Lebih dari enam pilihan. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Checkbox.

## Anatomi

1. Kelompok: `fieldset.xui-choice-group.xui-field` ditambah `xui-choice-group-2` atau `xui-choice-group-3` untuk jumlah kolom.
2. Pertanyaan: `legend`.
3. Kartu: `label.xui-choice-card` berisi `input[type="radio"]` (tersembunyi).
4. Ikon (opsional): `span.xui-choice-card-icon`.
5. Teks: `span.xui-choice-card-body` berisi `span.xui-choice-card-title` dan `span.xui-choice-card-text`.
7. Pesan error (opsional): `p.xui-choice-message`.

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| dengan ikon | tambah `span.xui-choice-card-icon` | Pilihan punya lambang yang mudah dikenali. |
| tanpa ikon | tanpa elemen ikon | Pilihan berupa konsep, misalnya hak akses. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| 1 kolom | tanpa class tambahan | Kartu selebar wadah. |
| 2 kolom | `xui-choice-group-2` | Dua kartu per baris. Menjadi satu kolom di bawah 576px. |
| 3 kolom | `xui-choice-group-3` | Tiga kartu per baris. Menjadi satu kolom di bawah 576px. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis `--xui-border-strong`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis `--xui-border-control`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab, lalu tombol panah. |
| active | Garis `--xui-primary-border`, latar `--xui-primary-subtle`, ikon berwarna `--xui-primary-text`. Sama dengan pilihan "Space" di screenshot Board settings. | Atribut `checked`. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled` pada radio. |
| loading | Semua kartu terkunci, teks "Menyimpan pilihan" dengan spinner. | Prop `loading`. |
| error | Kartu yang belum dipilih bergaris `--xui-danger`, pesan di bawah. | Class `xui-choice-group-invalid` atau prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { ChoiceCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [jenis, setJenis] = useState('tabel');
  return (
    <ChoiceCard
      label="Jenis board"
      value={jenis}
      onChange={setJenis}
      options={[
        { value: 'tabel', title: 'Tabel', description: 'Daftar tugas dalam baris dan kolom.', icon: 'table' },
        { value: 'kanban', title: 'Kanban', description: 'Kartu tugas yang digeser antar kolom status.', icon: 'kanban' },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Pertanyaan. Menjadi `legend`. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan `legend` secara visual. |
| `options` | `ChoiceCardOption[]` | wajib | Daftar kartu. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `columns` | `1 \| 2 \| 3` | `2` | Jumlah kolom. |
| `disabled` | `boolean` | `false` | Mengunci semua kartu. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChoiceCardOption`: `value: string`, `title: ReactNode`, `description?: ReactNode`, `icon?: string`, `disabled?: boolean`.

## Aksesibilitas

- Di dalam setiap kartu ada radio asli. Tombol panah berpindah pilihan.
- Kelompok memakai `fieldset` dan `legend`, sehingga pembaca layar menyebut pertanyaannya.
- Kartu terpilih ditandai garis, latar, dan tanda centang. Tidak hanya warna.
- Pesan error terhubung lewat `aria-describedby`.

## Contoh benar dan salah

Benar: setiap kartu punya judul dan satu kalimat penjelasan.

```tsx
<ChoiceCard label="Jenis board" value={jenis} onChange={setJenis} options={[{ value: 'tabel', title: 'Tabel', description: 'Daftar tugas.' }]} />
```

Salah: kartu dibuat dari `div` yang bisa diklik, tanpa radio dan tanpa `legend`.

<!-- salah:mulai -->
```html
<div class="card" onclick="pilih('tabel')">Tabel</div>
<div class="card" onclick="pilih('kanban')">Kanban</div>
```
<!-- salah:selesai -->
