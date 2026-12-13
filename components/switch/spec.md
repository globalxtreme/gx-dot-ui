# Switch

## Kegunaan

Switch menyalakan atau mematikan satu pengaturan. Perubahannya langsung berlaku, tanpa tombol simpan.

## Kapan dipakai

- Pengaturan hidup atau mati yang langsung berlaku, misalnya notifikasi.
- Menampilkan atau menyembunyikan sesuatu, misalnya "Tampilkan yang selesai".

## Kapan tidak dipakai

- Pilihan yang baru berlaku setelah form dikirim. Pakai Checkbox.
- Memilih satu dari beberapa nilai. Pakai Radio atau Segmented Control.

## Anatomi

1. Wadah: `div.form-field.xui-field.xui-switch`.
2. Saklar: `div.switch` yang membungkus `input[type=checkbox][role=switch]`.
3. Label: `<label>` yang terhubung lewat `for`.
4. Keterangan dan pesan error (opsional): di dalam `div.form-field-content`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `switch` | Semua pengaturan hidup atau mati. |
| dengan keterangan | bungkus label dengan `form-field-content` | Pengaturan perlu penjelasan. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| sm | `switch-sm` pada `div.switch` | Baris daftar yang rapat. |
| md | tanpa class tambahan | Ukuran bawaan. |
| lg | `switch-lg` pada `div.switch` | Layar sentuh. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Mati: latar `--xui-border-control`, tombol bulat di kiri. | Tidak perlu apa pun. |
| hover | Kursor tangan. Warna tidak berubah. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hidup: latar `--xui-primary`, tombol bulat di kanan. | Klik atau tekan Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Kursor dilarang. | Atribut `disabled`. |
| loading | Saklar nonaktif dan spinner kecil setelah label. | Prop `loading`. |
| error | Pesan `--xui-danger-text` di bawah label. Kembalikan saklar ke posisi semula. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Switch } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [aktif, setAktif] = useState(true);
  return (
    <Switch
      label="Notifikasi Telegram untuk board ini"
      checked={aktif}
      onChange={(event) => setAktif(event.target.checked)}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping saklar. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Menonaktifkan saklar dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, dan `disabled`, diteruskan apa adanya.

## Aksesibilitas

- Keyboard: Tab untuk fokus, Spasi untuk mengubah.
- `role="switch"` membuat pembaca layar menyebut "hidup" atau "mati".
- Label menjelaskan pengaturannya, bukan keadaannya. Tulis "Notifikasi Telegram", bukan "Nyalakan".

## Contoh benar dan salah

Benar: `div.switch` membungkus input dengan `role="switch"`.

```html
<div class="form-field xui-field xui-switch">
  <div class="switch"><input type="checkbox" role="switch" id="notif"></div>
  <label for="notif">Notifikasi</label>
</div>
```

Salah: struktur Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="notif">
</div>
```
<!-- salah:selesai -->
