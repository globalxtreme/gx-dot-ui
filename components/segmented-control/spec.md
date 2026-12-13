# Segmented Control

## Kegunaan

Segmented Control adalah bilah berisi dua sampai lima pilihan. Hanya satu pilihan yang aktif. Contohnya pengganti bahasa ID dan EN, atau rentang waktu 7 hari, 30 hari, dan 90 hari.

## Kapan dipakai

- Mengganti cara melihat data yang sama, dan hasilnya langsung terlihat.
- Pilihan sedikit, pendek, dan setara.

## Kapan tidak dipakai

- Setiap pilihan punya panel isi sendiri. Pakai Tabs.
- Lebih dari lima pilihan. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Chip Filter.
- Pilihan di dalam form yang dikirim dengan tombol Simpan. Pakai Radio.

## Anatomi

1. Bilah: `div.xui-segmented` dengan `role="radiogroup"` dan `aria-label`.
2. Pilihan: `label.xui-segmented-option` berisi `input[type="radio"]` (tersembunyi), ikon (opsional), dan teks.
3. Pembungkus (opsional): `div.xui-segmented-wrap` dan `div.xui-segmented-row` jika butuh spinner atau pesan error.

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| teks | hanya `span` | Pilihan utama. |
| ikon dan teks | tambah `i.bi` sebelum teks | Pengganti tampilan, misalnya Tabel dan Kanban. |

## Ukuran

| Ukuran | Class | Tinggi pilihan |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |
| sm | `xui-segmented-sm` | `--xui-size-icon-lg` (24px). Untuk pengganti bahasa di halaman login. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Bilah `--xui-bg-muted`, teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada pilihan. | Tekan Tab, lalu tombol panah. |
| active | Pilihan terpilih berlatar `--xui-bg-surface` dengan bayangan `--xui-shadow-xs`. | Atribut `checked` pada radio. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled` pada radio. |
| loading | Spinner di samping bilah, semua pilihan terkunci. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah bilah. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { SegmentedControl } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [rentang, setRentang] = useState('30');
  return (
    <SegmentedControl
      label="Rentang waktu"
      value={rentang}
      onChange={setRentang}
      options={[
        { value: '7', label: '7 hari' },
        { value: '30', label: '30 hari' },
        { value: '90', label: '90 hari' },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `SegmentedOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `disabled` | `boolean` | `false` | Mengunci semua pilihan. |
| `loading` | `boolean` | `false` | Spinner dan mengunci pilihan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SegmentedOption`: `value: string`, `label: ReactNode`, `icon?: string`, `disabled?: boolean`.

## Aksesibilitas

- Di dalamnya adalah radio asli. Tombol panah berpindah pilihan, sama seperti kelompok radio.
- Bilah memakai `role="radiogroup"` dan `aria-label`.
- Pilihan aktif dibedakan dengan latar dan bayangan, bukan warna teks saja.

## Contoh benar dan salah

Benar: pilihan pendek dan setara.

```tsx
<SegmentedControl label="Bahasa" size="sm" value={bahasa} onChange={setBahasa} options={[{ value: 'id', label: 'ID' }, { value: 'en', label: 'EN' }]} />
```

Salah: deretan tombol Bootstrap 5 tanpa keterangan mana yang aktif untuk pembaca layar.

<!-- salah:mulai -->
```html
<div class="btn-group">
  <button class="btn btn-primary">7 hari</button>
  <button class="btn btn-outline-primary">30 hari</button>
</div>
```
<!-- salah:selesai -->
