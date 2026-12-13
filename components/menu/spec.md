# Menu

## Kegunaan

Menu adalah daftar aksi yang muncul saat sebuah tombol diklik. Di Bootstrap 5 komponen ini bernama Dropdown. Di Bootstrap 6 namanya Menu.

## Kapan dipakai

- Aksi tambahan pada satu baris tabel atau satu Card, misalnya Ubah, Duplikat, Hapus.
- Menu akun di Navbar yang dibuka dari Avatar.
- Tiga sampai delapan aksi yang tidak muat sebagai tombol.

## Kapan tidak dipakai

- Memilih nilai untuk form. Pakai Select.
- Hanya satu atau dua aksi. Tampilkan sebagai Button.
- Berpindah halaman utama. Pakai Navbar atau Sidebar.

## Anatomi

1. Pembungkus: `span.xui-menu-wrap`.
2. Tombol pembuka: elemen `<button>` dengan `data-bs-toggle="menu"` dan `aria-expanded`.
3. Daftar: `div.menu.xui-menu`. Harus ditulis tepat sesudah tombol pembuka.
4. Butir: `button.menu-item` atau `a.menu-item`, berisi ikon dan teks.
5. Pemisah (opsional): `hr.menu-divider`.
6. Pesan (opsional): `p.xui-menu-message` untuk keadaan memuat atau gagal.

## Varian

| Varian | Class atau atribut | Kapan dipakai |
| --- | --- | --- |
| default | `menu-item` | Aksi biasa. |
| danger | tambah `xui-menu-item-danger` | Aksi berbahaya. Ditaruh paling bawah, sesudah pemisah. |
| rata kanan | `data-bs-placement="bottom-end"` pada tombol pembuka | Tombol pembuka berada di tepi kanan layar. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar mengikuti isi. Teks `--xui-font-size-md` (14px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Hanya tombol pembuka yang terlihat. | Tidak perlu apa pun. |
| hover | Butir berlatar `--xui-bg-muted`. | Arahkan kursor ke butir. |
| focus | Cincin fokus `--xui-focus-ring` pada butir. | Tombol panah atas dan bawah. |
| active | Menu terbuka, `aria-expanded="true"` pada tombol pembuka. | Klik tombol pembuka, atau tekan Enter. |
| disabled | Butir `--xui-text-muted`, atau tombol pembuka terkunci. | Atribut `disabled`. |
| loading | Spinner dan teks "Memuat" menggantikan daftar. | Prop `loading`. |
| error | Pesan `--xui-danger-text` menggantikan daftar. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Menu } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Menu
      trigger={<span>Aksi</span>}
      items={[
        { id: 'ubah', label: 'Ubah', icon: 'pencil', onSelect: () => console.log('ubah') },
        { id: 'duplikat', label: 'Duplikat', icon: 'copy', onSelect: () => console.log('duplikat') },
        { id: 'hapus', label: 'Hapus', icon: 'trash', danger: true, dividerBefore: true, onSelect: () => console.log('hapus') },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | wajib | Isi tombol pembuka. |
| `triggerLabel` | `string` | tidak ada | Nama tombol untuk pembaca layar. Wajib jika isinya hanya ikon. |
| `triggerClassName` | `string` | `'xui-button btn-outline theme-secondary'` | Class tombol pembuka. |
| `items` | `MenuItem[]` | wajib | Daftar butir. |
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end' \| 'right-start' \| 'left-start'` | `'bottom-start'` | Posisi menu. |
| `disabled` | `boolean` | `false` | Mengunci tombol pembuka. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `MenuItem`: `id: string`, `label: ReactNode`, `icon?: string`, `onSelect?: () => void`, `href?: string`, `danger?: boolean`, `disabled?: boolean`, `dividerBefore?: boolean`.

Komponen React memasang class `Menu` dari paket `bootstrap`. Posisi dihitung oleh Floating UI.

## Aksesibilitas

- Tombol pembuka memakai `aria-expanded`. Nilainya diatur otomatis oleh JavaScript Bootstrap 6.
- Tombol panah atas dan bawah berpindah butir. Esc menutup menu dan mengembalikan fokus ke tombol pembuka.
- Tombol pembuka yang hanya berisi ikon wajib punya `aria-label`.
- Aksi berbahaya dibedakan dengan warna dan dengan posisi di bawah pemisah. Tetap minta konfirmasi lewat Modal.

## Contoh benar dan salah

Benar: aksi berbahaya di bawah pemisah.

```tsx
<Menu trigger={<span>Aksi</span>} items={[{ id: 'ubah', label: 'Ubah' }, { id: 'hapus', label: 'Hapus', danger: true, dividerBefore: true }]} />
```

Salah: struktur Dropdown Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Aksi</button>
  <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Ubah</a></li></ul>
</div>
```
<!-- salah:selesai -->
