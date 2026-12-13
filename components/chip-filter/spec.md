# Chip Filter

## Kegunaan

Chip Filter adalah deretan pil kecil yang bisa ditekan. Setiap pil menyalakan atau mematikan satu saringan data, misalnya status tiket.

## Kapan dipakai

- Menyaring daftar dengan dua sampai tujuh pilihan yang sering dipakai.
- Pilihan perlu terlihat semua tanpa membuka menu.

## Kapan tidak dipakai

- Lebih dari tujuh pilihan. Pakai Select.
- Menampilkan status data saja, tanpa bisa ditekan. Pakai Badge.
- Berpindah tampilan. Pakai Tabs atau Segmented Control.

## Anatomi

1. Kelompok: `div.xui-chip-group` dengan `role="group"` dan `aria-label`.
2. Chip: `button.chip.xui-chip` dengan `aria-pressed`. Chip terpilih memakai class `active`.
3. Jumlah (opsional): `span.xui-chip-count`.
4. Pesan error (opsional): `p.xui-chip-message`.

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| pilih banyak | prop `multiple` bernilai `true` | Beberapa saringan boleh aktif bersamaan. |
| pilih satu | prop `multiple={false}` | Hanya satu saringan aktif. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis `--xui-border-strong`, teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary-subtle`, garis `--xui-primary`. | Class `active` dan `aria-pressed="true"`. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Atribut `disabled`. |
| loading | Spinner di ujung deretan, semua chip terkunci. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah deretan. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { ChipFilter } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [status, setStatus] = useState<string[]>(['terbuka']);
  return (
    <ChipFilter
      label="Filter status tiket"
      value={status}
      onChange={setStatus}
      options={[
        { value: 'terbuka', label: 'Terbuka', count: 42 },
        { value: 'menunggu', label: 'Menunggu pelanggan', count: 17 },
        { value: 'selesai', label: 'Selesai', count: 69 },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `ChipFilterOption[]` | wajib | Daftar pilihan. |
| `value` | `string[]` | wajib | Nilai terpilih. |
| `onChange` | `(value: string[]) => void` | wajib | Dipanggil saat pilihan berubah. |
| `multiple` | `boolean` | `true` | Boleh memilih lebih dari satu. |
| `disabled` | `boolean` | `false` | Mengunci semua chip. |
| `loading` | `boolean` | `false` | Spinner dan mengunci chip. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChipFilterOption`: `value: string`, `label: ReactNode`, `count?: number`, `disabled?: boolean`.

## Aksesibilitas

- Keyboard: Tab berpindah antar chip. Enter atau Spasi menyalakan atau mematikan chip.
- Setiap chip adalah `<button>` dengan `aria-pressed`, sehingga pembaca layar menyebut "ditekan" atau "tidak ditekan".
- Kelompok memakai `role="group"` dan `aria-label`.
- Chip terpilih dibedakan dengan garis dan latar, bukan warna teks saja.

## Contoh benar dan salah

Benar: label pendek dan jumlah data ditampilkan.

```tsx
<ChipFilter label="Filter prioritas" value={nilai} onChange={ubah} options={[{ value: 'tinggi', label: 'Tinggi', count: 5 }]} />
```

Salah: chip dibuat dari `div` sehingga tidak bisa dicapai dengan keyboard.

<!-- salah:mulai -->
```html
<div class="chip" onclick="saring()">Terbuka</div>
```
<!-- salah:selesai -->
