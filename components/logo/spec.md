# Logo

## Kegunaan

Logo menampilkan logo resmi GlobalXtreme. Ada dua bentuk: wordmark (tulisan "globalxtreme" lengkap dengan slogan) dan ikon (bulatan saja). Logo otomatis memakai versi gelap di mode terang dan versi terang di mode gelap.

## Kapan dipakai

- Halaman login dan halaman pembuka: pakai wordmark.
- Navbar, di depan nama aplikasi: pakai ikon.
- Kaki halaman atau kepala laporan.

## Kapan tidak dipakai

- Sebagai hiasan berulang di dalam halaman. Satu logo per layar sudah cukup.
- Sebagai ikon tombol. Pakai Bootstrap Icons.
- Sebagai foto profil pengguna. Pakai Avatar.

## Anatomi

1. Elemen: `span.xui-logo`, atau `a.xui-logo` jika logo berupa tautan.
2. Bentuk wordmark: tambah `xui-logo-wordmark`. Gambarnya dipasang lewat CSS dari file PNG resmi di `assets/logo/`. Elemen ini kosong.
3. Bentuk ikon: tambah `xui-logo-icon`. Isinya `svg` dengan tiga `path`. Dua bagian gelap mengikuti warna teks. Bagian kuning memakai class `xui-logo-accent`.
4. Nama untuk pembaca layar: `role="img"` dan `aria-label="GlobalXtreme"`.

File logo asli:

| File di `assets/logo/` | Isi | Ukuran asli |
| --- | --- | --- |
| `globalxtreme-wordmark-black.png` | Wordmark untuk latar terang | 597 x 103 piksel |
| `globalxtreme-wordmark-white.png` | Wordmark untuk latar gelap | 597 x 103 piksel |
| `globalxtreme-icon-black.svg` | Ikon untuk latar terang | vektor |
| `globalxtreme-icon-white.png` | Ikon untuk latar gelap | 200 x 200 piksel |
| `globalxtreme-icon-app.png` | Ikon di dalam kotak hitam, untuk ikon aplikasi | 512 x 512 piksel |

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| wordmark | `xui-logo-wordmark` | Ada ruang lebar, misalnya halaman login. |
| icon | `xui-logo-icon` | Ruang sempit, misalnya Navbar. |

Warna:

| Warna | Class | Kapan dipakai |
| --- | --- | --- |
| auto | tanpa class tambahan | Mengikuti mode terang atau gelap. Pakai ini hampir selalu. |
| on-light | tambah `xui-logo-on-light` | Memaksa versi gelap, misalnya di atas bidang kuning. |
| on-dark | tambah `xui-logo-on-dark` | Memaksa versi terang, misalnya di atas foto gelap. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `xui-logo-sm` | `--xui-size-icon-lg` (24px) |
| md | tanpa class tambahan | `--xui-size-control-sm` (32px) |
| lg | `xui-logo-lg` | `--xui-size-control-lg` (44px) |

Lebar wordmark mengikuti tingginya dengan perbandingan 597 banding 103. Jangan memakai wordmark lebih tinggi dari 51px, karena file PNG-nya hanya setinggi 103 piksel dan akan buram di layar tajam. Ikon berupa vektor dan tetap tajam di ukuran berapa pun.

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Logo versi gelap di mode terang, versi terang di mode gelap. | Tidak perlu apa pun. |
| hover | Logo tidak berubah. Jika berupa tautan, kursor menjadi tangan. | Arahkan kursor. |
| focus | Hanya jika berupa tautan: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Logo tidak berubah. Warna logo tidak boleh diubah. | Tidak berlaku. |
| disabled | Redup dengan `--xui-opacity-disabled` dan tidak bisa diklik. | Class `xui-logo-disabled` atau prop `disabled`. |
| loading | Kotak kerangka seukuran logo. | Prop `loading`. |
| error | Tidak ada tampilan khusus. Jika gambar wordmark gagal dimuat, nama merek tetap dibaca lewat `aria-label`. | Tidak berlaku. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Logo } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-5 align-items-center">
      <Logo href="/" />
      <Logo variant="icon" size="lg" />
    </div>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'wordmark' \| 'icon'` | `'wordmark'` | Bentuk logo. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi logo. |
| `tone` | `'auto' \| 'on-light' \| 'on-dark'` | `'auto'` | Versi warna. |
| `label` | `string` | `'GlobalXtreme'` | Nama untuk pembaca layar. |
| `decorative` | `boolean` | `false` | Menyembunyikan logo dari pembaca layar. |
| `href` | `string` | tidak ada | Menjadikan logo sebuah tautan. |
| `disabled` | `boolean` | `false` | Meredupkan logo. |
| `loading` | `boolean` | `false` | Kotak kerangka. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Logo biasa tidak menerima fokus. Logo yang menjadi tautan ke beranda dicapai dengan Tab dan dibuka dengan Enter.
- Logo punya `role="img"` dan `aria-label`, sehingga pembaca layar menyebut "GlobalXtreme".
- Jika nama aplikasi sudah tertulis di sebelah logo, pakai `decorative` supaya nama tidak disebut dua kali.
- Logo yang berupa tautan punya cincin fokus.
- Kontras logo terjaga karena versi gelap dan terang berganti otomatis mengikuti mode.

## Contoh benar dan salah

Benar: ikon di Navbar sebagai hiasan di samping nama aplikasi.

```tsx
<Logo variant="icon" decorative />
```

Salah: logo dimiringkan, diganti warnanya, dan tanpa nama untuk pembaca layar.

<!-- salah:mulai -->
```html
<img src="logo.png" style="transform: rotate(10deg); filter: hue-rotate(90deg)">
```
<!-- salah:selesai -->
