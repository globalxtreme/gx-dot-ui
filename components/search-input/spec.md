# Search Input

## Kegunaan

Search Input adalah kotak cari. Ada ikon kaca pembesar di kiri dan tombol hapus di kanan yang muncul setelah pengguna mengetik.

## Kapan dipakai

- Mencari di dalam daftar, tabel, atau seluruh aplikasi.
- Di Navbar, di atas tabel, atau di kepala Sidebar.

## Kapan tidak dipakai

- Mengisi data form biasa. Pakai Input.
- Memilih dari daftar tetap yang pendek. Pakai Select.

## Anatomi

1. Wadah field: `div.form-field.xui-field`.
2. Label: `label.form-label`. Biasanya disembunyikan dengan `visually-hidden`, tetapi wajib ada.
3. Pembungkus: `div.xui-search`.
4. Ikon: `i.bi.bi-search.xui-search-icon`.
5. Kontrol: `input[type="search"].form-control.xui-input.xui-search-input`.
6. Sisi kanan: `span.xui-search-end` berisi tombol hapus `button.xui-search-clear` atau spinner.
7. Pesan error (opsional): `div.invalid-feedback`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-search` | Satu varian. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Sama dengan Input, ditambah ikon `--xui-text-muted`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin fokus. | Klik atau tekan Tab. |
| active | Ada teks. Tombol hapus muncul di kanan. | Mengetik. |
| disabled | Latar `--xui-bg-muted`. | Atribut `disabled`. |
| loading | Spinner di kanan. `aria-busy="true"`. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { SearchInput } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [kata, setKata] = useState('');
  return <SearchInput label="Cari tugas" placeholder="Cari tugas, board, atau orang" value={kata} onChange={setKata} />;
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Label untuk pembaca layar. |
| `showLabel` | `boolean` | `false` | Menampilkan label di atas kontrol. |
| `value` | `string` | wajib | Teks saat ini. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan teks baru. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `loading` | `boolean` | `false` | Spinner di kanan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |

Atribut `<input>` lain, misalnya `placeholder` dan `disabled`, diteruskan apa adanya.

## Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak cari, lalu ketik. Tombol hapus dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Label wajib ada walaupun disembunyikan. Placeholder bukan pengganti label.
- Kontrol memakai `type="search"`. Pembaca layar menyebutnya kotak cari.
- Tombol hapus punya `aria-label="Hapus pencarian"`.
- Jika kotak cari berdiri sendiri di halaman, bungkus dengan `<form role="search">`.

## Contoh benar dan salah

Benar: label tersembunyi tetapi ada.

```tsx
<SearchInput label="Cari pelanggan" value={kata} onChange={setKata} />
```

Salah: tanpa label dan ikon diberi warna langsung.

<!-- salah:mulai -->
```html
<i class="bi bi-search" style="color: #94a4b8"></i><input type="text" placeholder="Cari">
```
<!-- salah:selesai -->
