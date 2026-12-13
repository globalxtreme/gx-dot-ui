# Pagination

## Kegunaan

Pagination membagi daftar panjang menjadi beberapa halaman. Pengguna berpindah halaman dengan tombol nomor atau tombol panah.

## Kapan dipakai

- Tabel atau daftar dengan data lebih banyak daripada yang nyaman ditampilkan sekaligus, misalnya lebih dari 25 baris.
- Pengguna perlu tahu posisinya, misalnya "halaman 2 dari 24".

## Kapan tidak dipakai

- Data sedikit dan muat di satu layar.
- Linimasa atau umpan aktivitas. Pakai tombol "Muat lebih banyak".
- Langkah form bertahap. Pakai tombol "Kembali" dan "Lanjut".

## Anatomi

1. Bilah: `div.xui-pagination-bar`. Ringkasan di kiri, tombol di kanan.
2. Ringkasan: `p.xui-pagination-summary`, misalnya "Menampilkan 11–20 dari 240". Di sebelahnya ada `strong.xui-pagination-page` berisi "Halaman 2 / 24".
3. Navigasi: `nav` dengan `aria-label`.
4. Daftar: `ul.pagination.xui-pagination > li.page-item > button.page-link`.
5. Tombol langkah: `button.page-link.xui-pagination-step` berisi ikon panah dan teks "Sebelumnya" atau "Berikutnya". Bentuknya pil putih.
6. Jeda: `span.xui-pagination-gap` berisi tanda elipsis untuk nomor yang dilewati.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `pagination xui-pagination` | Satu varian. Nomor pertama dan terakhir selalu tampil. |

## Ukuran

| Ukuran | Class | Tinggi tombol |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px), sama dengan Button ukuran sm. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Nomor tanpa latar dan tanpa garis. Tombol langkah berupa pil putih dengan bayangan tipis. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Halaman saat ini berupa lingkaran `--xui-primary` dengan teks tebal `--xui-primary-contrast`. | Class `active` pada `li` dan `aria-current="page"` pada tombol. |
| disabled | Latar `--xui-bg-subtle`, teks `--xui-text-muted`, tanpa bayangan. Dipakai tombol langkah di halaman pertama atau terakhir. | Class `disabled` pada `li` dan atribut `disabled` pada tombol. |
| loading | Spinner dan teks "Memuat halaman" di ringkasan. Tombol lain terkunci. | Prop `loading`. |
| error | Ringkasan berubah menjadi pesan `--xui-danger-text` dengan `role="alert"`. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Pagination } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [halaman, setHalaman] = useState(1);
  const perHalaman = 10;
  const total = 240;
  const awal = (halaman - 1) * perHalaman + 1;
  const akhir = Math.min(halaman * perHalaman, total);
  return (
    <Pagination
      page={halaman}
      pageCount={Math.ceil(total / perHalaman)}
      onChange={setHalaman}
      label="Halaman daftar pengguna"
      summary={`Menampilkan ${awal} sampai ${akhir} dari ${total} pengguna`}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `page` | `number` | wajib | Halaman saat ini, mulai dari 1. |
| `pageCount` | `number` | wajib | Jumlah halaman. |
| `onChange` | `(page: number) => void` | wajib | Dipanggil dengan nomor halaman baru. |
| `siblingCount` | `number` | `1` | Jumlah nomor di kiri dan kanan halaman saat ini. |
| `summary` | `ReactNode` | tidak ada | Teks ringkasan. |
| `showPage` | `boolean` | `true` | Menampilkan teks "Halaman 2 / 24". |
| `previousLabel` | `string` | `'Sebelumnya'` | Teks tombol mundur. |
| `nextLabel` | `string` | `'Berikutnya'` | Teks tombol maju. |
| `label` | `string` | `'Halaman'` | Nama navigasi untuk pembaca layar. |
| `disabled` | `boolean` | `false` | Mengunci semua tombol. |
| `loading` | `boolean` | `false` | Spinner di ringkasan. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti ringkasan. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Tab berpindah antar tombol halaman. Enter atau Spasi membuka halaman. Tombol sebelumnya dan berikutnya dilewati saat nonaktif.
- Tombol dibungkus `<nav>` dengan `aria-label` yang menyebut daftar mana yang dipindahkan.
- Halaman saat ini memakai `aria-current="page"`.
- Tombol langkah punya teks yang terlihat, "Sebelumnya" dan "Berikutnya", jadi tidak perlu `aria-label`.
- Tanda elipsis disembunyikan dari pembaca layar dengan `aria-hidden="true"`.
- Ringkasan memakai `role="status"` supaya perubahan halaman dibacakan.

## Contoh benar dan salah

Benar: ringkasan menyebut rentang data dan jumlah total.

```tsx
<Pagination page={2} pageCount={24} onChange={pindah} summary="Menampilkan 11 sampai 20 dari 240 pengguna" />
```

Salah: semua nomor ditampilkan dan tombol memakai tautan kosong.

<!-- salah:mulai -->
```html
<ul class="pagination">
  <li class="page-item"><a class="page-link" href="#">1</a></li>
  <li class="page-item"><a class="page-link" href="#">2</a></li>
  <li class="page-item"><a class="page-link" href="#">3</a></li>
  <li class="page-item"><a class="page-link" href="#">4</a></li>
</ul>
```
<!-- salah:selesai -->
