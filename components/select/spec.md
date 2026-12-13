# Select

## Kegunaan

Select membiarkan pengguna memilih satu nilai dari daftar. Tampilannya mengikuti screenshot "50 rows": tombol pemicu dengan panah, lalu daftar pilihan dengan centang pada pilihan aktif. Daftarnya dibuka oleh Menu Bootstrap 6.

## Kapan dipakai

- Daftar berisi 3 sampai 15 pilihan dan hanya satu yang boleh dipilih.
- Filter tabel, misalnya "Semua role" atau "50 baris".

## Kapan tidak dipakai

- Pilihan 2 sampai 4 yang perlu selalu terlihat. Pakai Radio atau Choice Card.
- Daftar panjang yang perlu dicari, misalnya zona waktu. Pakai Combobox.
- Memilih lebih dari satu nilai. Pakai Checkbox.

## Anatomi

1. Wadah: `div.form-field.xui-field.xui-select`.
2. Label: `span.form-label` dengan `id`. Tombol pemicu menunjuknya lewat `aria-labelledby`.
3. Pembungkus: `span.xui-menu-wrap.xui-select-wrap`.
4. Tombol pemicu: `button.xui-select-trigger` dengan `data-bs-toggle="menu"`. Berisi nilai (`xui-select-value`) dan panah (`xui-select-caret`).
5. Daftar: `div.menu.xui-menu.xui-select-menu` dengan `role="listbox"`.
6. Pilihan: `button.menu-item.xui-select-option` dengan `role="option"`. Pilihan aktif diberi `aria-selected="true"` dan centangnya (`xui-select-check`) terlihat.
7. Teks bantuan dan pesan error (opsional).

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-select-trigger` | Semua kebutuhan pilih satu. |
| pil | tambahkan `xui-select-trigger-pill` | Bilah filter, misalnya "All statuses". Boleh diberi ikon di kiri. |
| daftar statis | tambahkan `xui-select-menu-static` pada daftar | Daftar yang selalu terlihat, misalnya di dokumentasi. |
| dengan placeholder | tambahkan `xui-select-placeholder` pada nilai | Belum ada nilai awal. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `xui-select-trigger-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `xui-select-trigger-lg` | `--xui-size-control-lg` (44px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis tepi `--xui-border-control`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-border-strong`. Pilihan yang ditunjuk berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin emas tipis. | Tekan Tab. |
| active | Daftar terbuka, panah berputar. Pilihan aktif berlatar `--xui-primary-muted`, teks `--xui-primary-text`, dan bercentang. | Klik, Enter, atau Spasi. |
| disabled | Latar `--xui-bg-muted`. Kursor dilarang. | Atribut `disabled`. |
| loading | Tombol nonaktif berisi spinner dan teks "Memuat pilihan". | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah kontrol. | Class `is-invalid` atau prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Select } from '@globalxtreme/dot-ui';

const ROLE = [
  { value: 'super-admin', label: 'Super Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

export function Contoh() {
  const [role, setRole] = useState('');
  return (
    <Select
      label="Role"
      placeholder="Semua role"
      options={ROLE}
      value={role}
      onChange={setRole}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `SelectOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan nilai pilihan baru. |
| `placeholder` | `string` | tidak ada | Teks saat belum ada pilihan. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran kontrol. |
| `pill` | `boolean` | `false` | Bentuk pil untuk bilah filter. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri nilai. |
| `loading` | `boolean` | `false` | Menonaktifkan kontrol dan menampilkan spinner. |
| `disabled` | `boolean` | `false` | Menonaktifkan kontrol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan label secara visual saja. |
| `name` | `string` | tidak ada | Jika diisi, nilai ikut terkirim saat form dikirim. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SelectOption`: `value: string`, `label: string`, `meta?: string` (keterangan kecil di kanan), `disabled?: boolean`.

## Aksesibilitas

- Keyboard: Tab untuk fokus, Enter atau Spasi untuk membuka, panah atas dan bawah untuk berpindah pilihan, Enter untuk memilih, Escape untuk menutup.
- Tombol pemicu memakai `aria-haspopup="listbox"` dan `aria-expanded`. Namanya dibaca dari label dan nilai lewat `aria-labelledby`.
- Daftar memakai `role="listbox"`. Setiap pilihan memakai `role="option"` dan `aria-selected`.
- Label wajib ada. Untuk filter di toolbar, pakai `hideLabel` supaya label tetap dibaca pembaca layar.
- Pesan error terhubung lewat `aria-describedby`.

## Contoh benar dan salah

Benar: tombol pemicu dan daftar memakai class DoT UI dan Menu Bootstrap 6.

```html
<span class="xui-menu-wrap xui-select-wrap">
  <button type="button" class="xui-select-trigger" data-bs-toggle="menu" aria-haspopup="listbox" aria-expanded="false" aria-label="Baris per halaman: 50 baris">
    <span class="xui-select-value">50 baris</span>
    <i class="bi bi-chevron-down xui-select-caret" aria-hidden="true"></i>
  </button>
  <div class="menu xui-menu xui-select-menu" role="listbox" aria-label="Baris per halaman">
    <button type="button" class="menu-item xui-select-option" role="option" aria-selected="true"><span>50 baris</span><i class="bi bi-check-lg xui-select-check" aria-hidden="true"></i></button>
  </div>
</span>
```

Salah: class Bootstrap 5.

<!-- salah:mulai -->
```html
<select class="form-select"></select>
```
<!-- salah:selesai -->
