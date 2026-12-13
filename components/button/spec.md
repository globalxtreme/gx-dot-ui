# Button

## Kegunaan

Button memicu satu aksi, misalnya menyimpan form atau membuka dialog. Satu layar sebaiknya hanya punya satu tombol primary.

## Kapan dipakai

- Menjalankan aksi: simpan, kirim, hapus, tambah data.
- Membuka dialog, drawer, atau menu.

## Kapan tidak dipakai

- Pindah halaman. Pakai tautan `<a>`.
- Tombol yang hanya berisi ikon. Pakai Icon Button.
- Memilih satu dari beberapa tampilan. Pakai Tabs atau Segmented Control.

## Anatomi

1. Wadah: elemen `<button>` dengan class `xui-button`.
2. Ikon awal (opsional): ikon di kiri teks.
3. Label: teks aksi. Pakai kata kerja, misalnya "Simpan".
4. Ikon akhir (opsional): ikon di kanan teks.
5. Spinner: menggantikan ikon awal saat loading.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| primary | `btn-solid theme-primary` | Aksi utama di layar. Emas `--xui-primary` dengan teks gelap, seperti tombol "Sign in" dan "Save" di screenshot. |
| secondary | `btn-outline theme-secondary` | Aksi pendamping, misalnya "Batal". Latar putih, garis tepi tipis, teks gelap. |
| subtle | `btn-subtle theme-secondary` | Aksi di toolbar, misalnya "Filter". |
| ghost | `btn-text theme-secondary` | Aksi paling ringan, misalnya "Lewati". |
| danger | `btn-solid theme-danger` | Aksi yang merusak dan sudah dikonfirmasi. |
| danger-outline | `btn-outline theme-danger` | Aksi merusak yang belum dikonfirmasi. |
| danger-ghost | `btn-text theme-danger` | Aksi merusak berbentuk teks di dalam daftar, misalnya "Cabut". |

Tambahkan `xui-button-pill` untuk sudut membulat penuh. Tombol di dalam banner Page Hero selalu pil dan berukuran sm, seperti "Trash" dan "New user" di screenshot.

### Tombol ikon

Tombol ikon hanya berisi ikon. Pakai class `xui-icon-button`, bukan `xui-button`.

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| lingkaran netral | `xui-icon-button` | Aksi "ubah" di baris tabel. |
| lingkaran bahaya | `xui-icon-button xui-icon-button-danger` | Aksi "hapus" di baris tabel. |
| kotak | tambahkan `xui-icon-button-square` | Aksi di baris daftar pengaturan. |
| emas muda | `xui-icon-button xui-icon-button-primary` | Tombol muat ulang di bilah atas. |
| garis tipis | tambahkan `xui-icon-button-soft` | Lonceng notifikasi di bilah atas. |
| polos | tambahkan `xui-icon-button-ghost` | Tombol menu dan tombol mode gelap di bilah atas. |

Ukuran tombol ikon: 32px (default) dan 38px (`xui-icon-button-md`).

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `btn-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `btn-lg` | `--xui-size-control-lg` (44px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Warna sesuai varian. | Tidak perlu apa pun. |
| hover | Primary memakai `--xui-primary-hover`. Varian lain sedikit lebih gelap. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` setebal `--xui-border-width-focus`. | Tekan Tab. |
| active | Primary memakai `--xui-primary-active`. | Klik atau tekan Enter atau Spasi. |
| disabled | Opacity `--xui-opacity-disabled`. Tidak bisa diklik. | Atribut `disabled`. |
| loading | Spinner di kiri teks. Tidak bisa diklik. `aria-busy="true"`. | Prop `loading`. |
| error | Tidak berlaku. Tombol tidak punya state error. Tampilkan pesan lewat Alert atau Toast. | Tidak ada. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Button, IconButton } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-3">
      <Button onClick={() => console.log('disimpan')}>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button variant="danger" loading>
        Menghapus
      </Button>
      <Button pill iconStart={<i className="bi bi-plus-lg" aria-hidden="true" />}>
        Tiket baru
      </Button>
      <IconButton label="Ubah Abdillah Azmi" icon={<i className="bi bi-pencil" aria-hidden="true" />} />
      <IconButton label="Hapus Abdillah Azmi" tone="danger" icon={<i className="bi bi-trash3" aria-hidden="true" />} />
    </div>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'subtle' \| 'ghost' \| 'danger' \| 'danger-outline' \| 'danger-ghost'` | `'primary'` | Gaya tombol. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran tombol. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `block` | `boolean` | `false` | Selebar wadahnya. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |
| `iconStart` | `ReactNode` | tidak ada | Ikon sebelum teks. |
| `iconEnd` | `ReactNode` | tidak ada | Ikon sesudah teks. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipe tombol HTML. |
| `children` | `ReactNode` | wajib | Label tombol. |

Semua atribut `<button>` lain, misalnya `onClick` dan `disabled`, diteruskan apa adanya.

Props `IconButton`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama tombol untuk pembaca layar. |
| `icon` | `ReactNode` | wajib | Nama ikon Bootstrap Icons tanpa awalan `bi-`, misalnya `"pencil"`. Boleh juga elemen ikon sendiri. |
| `tone` | `'neutral' \| 'danger' \| 'primary'` | `'neutral'` | Warna. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Bentuk. |
| `size` | `'sm' \| 'md'` | `'sm'` | 32px atau 38px. |
| `soft` | `boolean` | `false` | Garis tepi abu-abu tipis. |
| `ghost` | `boolean` | `false` | Tanpa garis tepi dan tanpa latar. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |

## Aksesibilitas

- Keyboard: Tab untuk fokus, Enter atau Spasi untuk menekan.
- Selalu pakai elemen `<button>`, bukan `<div>`.
- Ikon di dalam tombol diberi `aria-hidden="true"` karena label sudah menjelaskan aksinya.
- Tombol ikon wajib punya `aria-label` yang menyebut aksinya dan sasarannya, misalnya "Hapus Abdillah Azmi".
- Saat loading, tombol diberi `aria-busy="true"` dan `disabled`.

## Contoh benar dan salah

Benar: satu tombol primary, sisanya secondary.

```tsx
<Button type="submit">Simpan</Button>
<Button variant="secondary">Batal</Button>
```

Salah: class Bootstrap 5 dan warna hardcode.

<!-- salah:mulai -->
```html
<button class="btn btn-primary" style="background: #f9c900">Simpan</button>
```
<!-- salah:selesai -->
