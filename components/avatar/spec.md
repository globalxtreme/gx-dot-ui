# Avatar

## Kegunaan

Avatar menampilkan foto pengguna di dalam lingkaran. Jika foto tidak ada, Avatar menampilkan inisial nama.

## Kapan dipakai

- Menunjukkan siapa pemilik tugas, komentar, atau akun.
- Tombol pembuka menu akun di Navbar.

## Kapan tidak dipakai

- Logo aplikasi atau perusahaan. Pakai tanda merek di Navbar.
- Ikon fitur. Pakai ikon Bootstrap Icons.

## Anatomi

1. Wadah: `span.avatar.xui-avatar` dengan `role="img"` dan `aria-label` berisi nama.
2. Isi: `img.avatar-img` untuk foto, atau `span` berisi dua huruf inisial.
3. Titik status (opsional): `span.avatar-status` ditambah `status-online`, `status-busy`, `status-away`, atau `status-offline`.

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| inisial | `span` berisi dua huruf | Foto tidak tersedia. |
| foto | `img.avatar-img` | Foto tersedia. |
| tombol | wadah berupa `button.avatar.xui-avatar` | Avatar membuka menu akun. |

## Ukuran

| Ukuran | Class | Diameter |
| --- | --- | --- |
| sm | `xui-avatar-sm` | `--xui-size-avatar-sm` (28px) |
| md | tanpa class tambahan | `--xui-size-avatar-md` (36px) |
| lg | `xui-avatar-lg` | `--xui-size-avatar-lg` (56px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-primary-subtle`, inisial `--xui-primary-text`. | Tidak perlu apa pun. |
| hover | Hanya varian tombol: cincin `--xui-primary-border`. | Arahkan kursor. |
| focus | Hanya varian tombol: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian tombol: menu akun terbuka. | Klik. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Class `xui-avatar-disabled` atau prop `disabled`. |
| loading | Lingkaran kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Foto gagal dimuat, inisial ditampilkan sebagai gantinya. | Otomatis di React. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Avatar } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-3">
      <Avatar name="Dewi Lestari" status="online" />
      <Avatar name="Made Wirawan" src="/foto/made.jpg" size="lg" />
    </div>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama lengkap. |
| `src` | `string` | tidak ada | Alamat foto. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | tidak ada | Titik status. |
| `loading` | `boolean` | `false` | Lingkaran kerangka. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Avatar tidak menerima fokus. Jika Avatar dibungkus tombol atau tautan, fokus ada di pembungkusnya.
- Wadah memakai `role="img"` dan `aria-label` berisi nama. Status ikut disebut, misalnya "Dewi Lestari, daring".
- Gambar di dalamnya memakai `alt=""` supaya nama tidak dibacakan dua kali.
- Status tidak hanya dibedakan dengan warna. Teksnya ada di `aria-label`.

## Contoh benar dan salah

Benar: nama selalu diisi.

```tsx
<Avatar name="Arbianto Mauday" />
```

Salah: gambar tanpa nama dan ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<img src="foto.jpg" style="width: 36px; border-radius: 50%">
```
<!-- salah:selesai -->
