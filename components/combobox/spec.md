# Combobox

## Kegunaan

Combobox adalah kotak pilih yang bisa diketik. Pengguna mengetik beberapa huruf, lalu daftar pilihan menyempit. Combobox memudahkan memilih satu dari banyak pilihan.

## Kapan dipakai

- Pilihan lebih dari sekitar 10, misalnya nama karyawan, pelanggan, atau board.
- Pilihan diambil dari server sesuai kata kunci.

## Kapan tidak dipakai

- Pilihan sedikit. Pakai Select.
- Pilihan 2 sampai 5 dan semuanya perlu terlihat. Pakai Radio atau Segmented Control.
- Mencari isi tabel, bukan memilih satu nilai. Pakai Search Input.
- Memilih lebih dari satu nilai. Pakai Chip Filter atau Checkbox.

## Anatomi

1. Pembungkus: `div.form-field.xui-field.xui-combobox`.
2. Label: `span.form-label`.
3. Pembungkus kontrol: `div.xui-combobox-control`.
4. Tombol pemicu: `button.xui-select-trigger`. Berisi nilai terpilih (`xui-select-value`), keterangan kanan (`xui-select-meta`), dan panah (`xui-select-caret`). Gayanya milik Select.
5. Panel: `div.xui-combobox-panel`. Muncul di bawah tombol.
6. Kotak cari: `div.xui-combobox-search` berisi ikon kaca pembesar dan `input.xui-combobox-input` dengan `role="combobox"`.
7. Daftar: `ul.xui-combobox-list` dengan `role="listbox"`.
8. Judul kelompok: `li.xui-select-group-label`, misalnya "Disarankan".
9. Pilihan: `li.xui-combobox-option` dengan `role="option"`. Berisi label, keterangan kanan `xui-select-meta`, dan centang `xui-select-check`.
10. Pesan di dalam daftar: `li.xui-combobox-message` untuk "memuat" dan "tidak ada hasil".
11. Teks bantuan `div.form-text` dan pesan error `div.invalid-feedback`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-combobox` | Panel melayang di bawah tombol dan hanya muncul saat tombol ditekan. |
| inline | tambah `xui-combobox-inline` | Panel selalu terlihat, misalnya di panel filter atau di dalam Drawer. |

## Ukuran

| Ukuran | Class pada tombol | Tinggi |
| --- | --- | --- |
| sm | `xui-select-trigger-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `xui-select-trigger-lg` | `--xui-size-control-lg` (44px) |

Daftar paling tinggi tujuh baris. Sisanya digulir.

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tombol dengan panah. Panel tertutup. | Tidak perlu apa pun. |
| hover | Garis tombol lebih gelap. Pilihan yang ditunjuk berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tombol `--xui-primary` dan cincin emas tipis. | Tekan Tab. |
| active | Panel terbuka. Pilihan terpilih berlatar `--xui-primary-muted` dengan centang. Pilihan yang disorot papan ketik punya garis `--xui-focus-ring`. | Klik tombol, lalu tekan panah bawah atau atas. |
| disabled | Tombol berlatar `--xui-bg-muted` dan tidak bisa ditekan. Satu pilihan bisa dimatikan dengan `aria-disabled="true"`. | Atribut `disabled` atau prop `disabled`. |
| loading | Daftar berisi spinner dan teks "Memuat pilihan". | Prop `loading`. |
| error | Garis tombol `--xui-danger` dan pesan di bawahnya. | Class `is-invalid` atau prop `error`. |

## Kode HTML

Contoh HTML menunjukkan tampilan setiap state. Perilaku buka, tutup, dan penyaringan dikerjakan oleh komponen React.

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Combobox } from '@globalxtreme/dot-ui';

const ZONA = [
  { value: 'Asia/Makassar', label: 'Asia/Makassar', meta: 'UTC+08:00 · WITA', group: 'Disarankan' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta', meta: 'UTC+07:00 · WIB', group: 'Disarankan' },
  { value: 'Asia/Jayapura', label: 'Asia/Jayapura', meta: 'UTC+09:00 · WIT', group: 'Disarankan' },
  { value: 'Africa/Abidjan', label: 'Africa/Abidjan', meta: 'UTC+00:00', group: 'Afrika' },
];

export function Contoh() {
  const [zona, setZona] = useState('Asia/Makassar');
  return (
    <Combobox
      label="Zona waktu"
      required
      placeholder="Pilih zona waktu"
      searchPlaceholder="Cari kota, wilayah, atau selisih UTC"
      options={ZONA}
      value={zona}
      onChange={setZona}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `ComboboxOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `placeholder` | `string` | tidak ada | Teks di tombol saat belum ada pilihan. |
| `searchPlaceholder` | `string` | `'Cari'` | Teks abu-abu di kotak cari. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi tombol. |
| `inline` | `boolean` | `false` | Panel selalu terlihat. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam daftar. |
| `disabled` | `boolean` | `false` | Mematikan tombol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Label hanya untuk pembaca layar. |
| `emptyText` | `string` | `'Tidak ada pilihan yang cocok.'` | Teks saat hasil kosong. |
| `onSearch` | `(query: string) => void` | tidak ada | Dipanggil saat teks berubah. Untuk mengambil pilihan dari server. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ComboboxOption`: `value: string`, `label: string`, `description?: string` (baris kecil di bawah label), `meta?: string` (keterangan di kanan), `group?: string` (judul kelompok), `disabled?: boolean`. Pilihan dengan `group` yang sama harus berurutan.

## Aksesibilitas

- Tombol pemicu memakai `aria-haspopup="listbox"`, `aria-expanded`, dan `aria-controls`.
- Saat panel terbuka, fokus pindah ke kotak cari. Kotak cari memakai `role="combobox"` dan `aria-autocomplete="list"`.
- Pilihan yang disorot ditunjuk dengan `aria-activedescendant`. Fokus tetap di kotak cari.
- Panah bawah dan atas memindahkan sorotan. Enter memilih. Escape menutup panel dan mengembalikan fokus ke tombol.
- Pilihan terpilih diberi `aria-selected="true"`. Pilihan mati diberi `aria-disabled="true"` dan dilewati papan ketik.
- Pesan "memuat" dan "tidak ada hasil" memakai `role="status"`.

## Contoh benar dan salah

Benar: label jelas dan pilihan punya keterangan singkat.

```tsx
<Combobox label="Pelanggan" options={[{ value: 'p2', label: 'Villa Senja Ubud', description: 'GX Business 200 Mbps' }]} value="p2" onChange={() => undefined} />
```

Salah: memakai Select untuk ratusan pilihan, tanpa label.

<!-- salah:mulai -->
```html
<select class="form-select"><option>Pelanggan 1</option><option>Pelanggan 2</option></select>
```
<!-- salah:selesai -->
