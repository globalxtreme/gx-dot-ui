# Radio

## Kegunaan

Radio dipakai untuk memilih tepat satu dari beberapa pilihan. Semua pilihan terlihat sekaligus, jadi pengguna mudah membandingkan.

## Kapan dipakai

- Pilihan berjumlah 2 sampai 5 dan hanya satu yang boleh dipilih.
- Pengguna perlu melihat semua pilihan tanpa membuka daftar.

## Kapan tidak dipakai

- Pilihan lebih dari 5. Pakai Select.
- Boleh memilih lebih dari satu. Pakai Checkbox.
- Pilihan berupa kartu besar dengan ikon. Pakai Choice Card.

## Anatomi

1. Kelompok: `fieldset.form-group.xui-field.xui-radio`.
2. Judul kelompok: `legend.form-label`.
3. Baris pilihan: `div.form-field` untuk setiap pilihan.
4. Titik: `input[type=radio].radio`.
5. Label dan keterangan: di dalam `div.form-field-content`.
6. Teks bantuan dan pesan error kelompok (opsional).

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| vertikal | `vstack gap-3` pada pembungkus pilihan | Bawaan. Paling mudah dibaca. |
| inline | `hstack gap-5 flex-wrap` pada pembungkus pilihan | Label pendek, misalnya "Ya" dan "Tidak". |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `radio-sm` | Area yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `radio-lg` | Layar sentuh. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Lingkaran kosong dengan garis `--xui-border-control`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Lingkaran `--xui-primary` dengan titik hitam. | Klik, atau panah saat fokus di kelompok. |
| disabled | Opacity `--xui-opacity-disabled`. | Prop `disabled`, atau `disabled` pada satu pilihan. |
| loading | Semua pilihan nonaktif dan spinner di samping judul kelompok. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah kelompok. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Radio } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [status, setStatus] = useState('aktif');
  return (
    <Radio
      label="Status akun"
      name="status"
      value={status}
      onChange={setStatus}
      options={[
        { value: 'aktif', label: 'Aktif', description: 'Bisa masuk ke aplikasi.' },
        { value: 'nonaktif', label: 'Nonaktif', description: 'Diblokir sampai diaktifkan lagi.' },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Judul kelompok. |
| `name` | `string` | wajib | Nama field yang sama untuk semua pilihan. |
| `options` | `{ value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan kelompok. |
| `error` | `ReactNode` | tidak ada | Pesan error kelompok. |
| `disabled` | `boolean` | `false` | Menonaktifkan semua pilihan. |
| `loading` | `boolean` | `false` | Menonaktifkan semua pilihan dan menampilkan spinner. |
| `inline` | `boolean` | `false` | Menyusun pilihan ke samping. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Tab masuk ke kelompok, panah atas, bawah, kiri, kanan untuk berpindah pilihan.
- Kelompok memakai `<fieldset>` dan `<legend>` supaya pembaca layar menyebut judul kelompok.
- Semua radio dalam satu kelompok wajib punya `name` yang sama.
- Radio yang salah diberi `aria-invalid="true"`. Pesan error dihubungkan ke `fieldset` lewat `aria-describedby`.

## Contoh benar dan salah

Benar: `fieldset` dengan `legend`, class `radio` langsung di input.

```tsx
<Radio label="Status" name="status" value={status} onChange={setStatus} options={pilihan} />
```

Salah: radio tanpa judul kelompok dan dengan `name` berbeda.

<!-- salah:mulai -->
```html
<input type="radio" name="a"> Aktif
<input type="radio" name="b"> Nonaktif
```
<!-- salah:selesai -->
