# Checkbox

## Kegunaan

Checkbox dipakai untuk memilih nol, satu, atau beberapa pilihan sekaligus. Ia juga dipakai untuk satu persetujuan, misalnya "Saya setuju".

## Kapan dipakai

- Memilih beberapa item dari daftar.
- Memilih baris tabel.
- Satu pernyataan yang perlu disetujui sebelum mengirim form.

## Kapan tidak dipakai

- Hanya satu pilihan yang boleh aktif. Pakai Radio.
- Pengaturan yang langsung berlaku tanpa tombol simpan. Pakai Switch.

## Anatomi

1. Wadah: `div.form-field.xui-field.xui-checkbox`. Menyusun kotak dan label dalam dua kolom.
2. Kotak: `input[type=checkbox].check`. Class langsung di elemen input.
3. Label: `<label>` yang terhubung lewat `for`.
4. Keterangan (opsional): `small.form-text` di dalam `div.form-field-content`.
5. Pesan error (opsional): `div.invalid-feedback`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `check` | Pilihan biasa. |
| dengan keterangan | bungkus label dengan `form-field-content` | Pilihan perlu penjelasan. |
| indeterminate | properti `indeterminate` lewat JavaScript | Sebagian anak terpilih. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `check-sm` | Baris tabel yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `check-lg` | Layar sentuh. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Kotak kosong dengan garis `--xui-border-control`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary` dengan centang hitam. | Klik atau tekan Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Kursor dilarang. | Atribut `disabled`. |
| loading | Kotak nonaktif dan spinner kecil setelah label. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah label. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Checkbox } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [setuju, setSetuju] = useState(false);
  return (
    <Checkbox
      label="Saya setuju dengan syarat layanan"
      checked={setuju}
      onChange={(event) => setSetuju(event.target.checked)}
      error={setuju ? undefined : 'Centang kotak ini untuk melanjutkan.'}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping kotak. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil di bawah label. |
| `hideLabel` | `boolean` | `false` | Label disembunyikan dari layar, tetap dibaca pembaca layar. Pakai di dalam tabel. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `indeterminate` | `boolean` | `false` | Tampilan setengah terpilih. |
| `loading` | `boolean` | `false` | Menonaktifkan kotak dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, `name`, dan `disabled`, diteruskan apa adanya.

## Aksesibilitas

- Keyboard: Tab untuk fokus, Spasi untuk mencentang.
- Label bisa diklik karena terhubung lewat `for` dan `id`.
- Kelompok checkbox dibungkus `<fieldset>` dengan `<legend>` sebagai judul kelompok.
- State error memakai `aria-invalid` dan `aria-describedby`.

## Contoh benar dan salah

Benar: class `check` langsung di input, di dalam `form-field`.

```html
<div class="form-field xui-field xui-checkbox">
  <input type="checkbox" id="ingat" class="check">
  <label for="ingat">Ingat saya</label>
</div>
```

Salah: struktur Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="ingat">
  <label class="form-check-label" for="ingat">Ingat saya</label>
</div>
```
<!-- salah:selesai -->
