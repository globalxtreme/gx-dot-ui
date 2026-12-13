# Tooltip

## Kegunaan

Tooltip adalah keterangan kecil berlatar gelap. Tooltip muncul saat kursor diam di atas sebuah elemen atau saat elemen itu mendapat fokus keyboard.

## Kapan dipakai

- Menjelaskan tombol yang hanya berisi ikon.
- Menjelaskan mengapa sebuah tombol tidak bisa diklik.
- Menampilkan teks lengkap dari teks yang terpotong.

## Kapan tidak dipakai

- Informasi yang wajib dibaca. Tulis langsung di halaman atau pakai Alert.
- Isi yang punya tombol atau tautan. Pakai Menu atau Modal.
- Pesan error form. Pakai prop `error` pada kontrol form.

## Anatomi

1. Pemicu: elemen yang bisa menerima fokus, dengan atribut `data-bs-toggle="tooltip"` dan `data-bs-title`.
2. Kotak: `div.tooltip.xui-tooltip`. Dibuat otomatis oleh JavaScript Bootstrap 6 dan ditaruh di akhir `<body>`.
3. Isi: `div.tooltip-inner`. Teks saja.
4. Panah: `div.tooltip-arrow`. Dibuat otomatis.

## Varian

| Varian | Atribut | Kapan dipakai |
| --- | --- | --- |
| top | tanpa atribut tambahan | Pilihan utama. |
| bottom | `data-bs-placement="bottom"` | Elemen berada di tepi atas layar, misalnya di Navbar. |
| left | `data-bs-placement="left"` | Elemen berada di tepi kanan. |
| right | `data-bs-placement="right"` | Elemen berada di tepi kiri, misalnya Sidebar rail. |

Posisi berpindah otomatis jika tidak muat di layar. Perhitungannya dikerjakan Floating UI.

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Teks `--xui-font-size-xs` (12px), lebar maksimal `--xui-size-sidebar` (320px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tersembunyi. | Tidak perlu apa pun. |
| hover | Muncul di dekat pemicu. | Arahkan kursor ke pemicu. |
| focus | Muncul di dekat pemicu. | Tekan Tab sampai pemicu mendapat fokus. |
| active | Terlihat dengan class `show`. Latar `--xui-bg-inverse`, teks `--xui-text-inverse`. | Selama kursor atau fokus berada di pemicu. |
| disabled | Tidak muncul. | Prop `disabled`, atau hapus atribut `data-bs-toggle`. |
| loading | Tidak ada. Tooltip hanya berisi teks tetap. | Tidak ada. |
| error | Tidak ada. Jangan menaruh pesan error di Tooltip. | Tidak ada. |

## Kode HTML

Atribut `data-bs-custom-class="xui-tooltip"` wajib ditulis supaya kotak tooltip memakai token DoT UI.

<!-- example:html -->

## Kode React

```tsx
import { Button, Tooltip } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Tooltip content="Salin tautan">
      <Button variant="secondary" aria-label="Salin tautan">
        <i className="bi bi-link-45deg" aria-hidden="true" />
      </Button>
    </Tooltip>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `content` | `string` | wajib | Teks tooltip. |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Posisi. |
| `disabled` | `boolean` | `false` | Tooltip tidak muncul. |
| `children` | `ReactNode` | wajib | Elemen pemicu. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Komponen React membungkus pemicu dengan `span.xui-tooltip-anchor` lalu memasang class `Tooltip` dari paket `bootstrap`. Karena itu proyek pemakai wajib memasang `bootstrap` dan `@floating-ui/dom`.

## Aksesibilitas

- Tooltip muncul saat hover dan saat fokus. Jadi pemicu harus bisa menerima fokus.
- Tombol ikon tetap wajib punya `aria-label`. Tooltip adalah tambahan, bukan pengganti label.
- Tombol `disabled` tidak menerima fokus. Bungkus dengan `span.xui-tooltip-anchor` yang diberi `tabindex="0"`, seperti contoh "Hapus".
- Tombol Esc menutup tooltip.
- Layar sentuh tidak punya hover. Jangan menaruh informasi penting hanya di Tooltip.

## Contoh benar dan salah

Benar: teks pendek yang menjelaskan ikon.

```tsx
<Tooltip content="Arsipkan board"><Button variant="ghost" aria-label="Arsipkan"><i className="bi bi-archive" aria-hidden="true" /></Button></Tooltip>
```

Salah: atribut `title` bawaan browser dan isi berupa paragraf panjang dengan tautan.

<!-- salah:mulai -->
```html
<button title="Klik di sini untuk membaca seluruh kebijakan privasi kami yang terdiri dari dua belas pasal">i</button>
```
<!-- salah:selesai -->
