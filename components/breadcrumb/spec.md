# Breadcrumb

## Kegunaan

Breadcrumb adalah jejak lokasi halaman. Isinya urutan halaman dari yang paling atas sampai halaman yang sedang dibuka, misalnya "Beranda > Manajemen > Pengguna". Pengguna bisa kembali ke halaman di atasnya dengan satu klik.

## Kapan dipakai

- Di atas isi halaman pada aplikasi yang menunya bertingkat, misalnya di Admin Layout.
- Di halaman rincian, misalnya rincian satu tiket di bawah daftar tiket.

## Kapan tidak dipakai

- Di aplikasi yang hanya punya satu tingkat menu. Judul di Navbar sudah cukup.
- Untuk langkah-langkah form. Pakai Tabs atau penomoran langkah.
- Untuk navigasi utama. Pakai Sidebar atau Navbar.

## Anatomi

1. Wadah: `nav.xui-breadcrumb` dengan `aria-label`.
2. Daftar: `ol.breadcrumb` dari Bootstrap 6.
3. Butir: `li.breadcrumb-item` berisi `a.breadcrumb-link`. Ikon boleh ditaruh di depan teks.
4. Pemisah: `li.breadcrumb-divider` yang kosong. Bootstrap 6 menggambar tanda panah kecil di dalamnya.
5. Halaman sekarang: butir terakhir. Isinya `span.breadcrumb-link.active`, bukan tautan, dan `li`-nya diberi `aria-current="page"`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-breadcrumb` | Teks saja. |
| dengan ikon | `i.bi` di dalam `breadcrumb-link` | Butir pertama, biasanya ikon rumah untuk beranda. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Teks `--xui-font-size-sm`, tinggi butir `--xui-size-control-sm` (32px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Teks `--xui-text-secondary`. Halaman sekarang tebal dengan warna `--xui-text`. | Tidak perlu apa pun. |
| hover | Latar pil `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor ke tautan. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Butir halaman sekarang ditebalkan dan tidak bisa diklik. | Butir terakhir di `items`. |
| disabled | Opacity `--xui-opacity-disabled`, tidak bisa diklik. | Class `disabled` pada `breadcrumb-link`, atau `disabled: true` pada butir. |
| loading | Satu pil kerangka berkedip. | Prop `loading`. |
| error | Tidak berlaku. Jika lokasi gagal dimuat, tampilkan butir pertama saja dan tulis pesan di isi halaman. | Tidak ada. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Breadcrumb } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Breadcrumb
      items={[
        { label: 'Beranda', href: '#/', icon: 'house' },
        { label: 'Manajemen', href: '#/pengguna' },
        { label: 'Pengguna' },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | wajib | Urutan halaman. Butir terakhir adalah halaman sekarang. |
| `label` | `string` | `'Lokasi halaman'` | Nama navigasi untuk pembaca layar. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `onNavigate` | `(item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. Pakai untuk router sisi klien. |
| `className` | `string` | tidak ada | Class tambahan. |

Tipe `BreadcrumbItem`:

| Kunci | Tipe | Keterangan |
| --- | --- | --- |
| `label` | `string` | Teks butir. Wajib. |
| `href` | `string` | Tujuan tautan. Tidak perlu untuk butir terakhir. |
| `icon` | `string` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `disabled` | `boolean` | Butir tidak bisa diklik. |

## Aksesibilitas

- Keyboard: Tab berpindah antar tautan. Enter membuka halaman. Halaman sekarang dan butir nonaktif dilewati karena bukan tautan.
- Wadah memakai `nav` dengan `aria-label`, sehingga pembaca layar menyebutnya sebagai navigasi "Lokasi halaman".
- Butir terakhir diberi `aria-current="page"`.
- Pemisah dan ikon diberi `aria-hidden="true"` supaya tidak dibacakan.

## Contoh benar dan salah

Benar: butir terakhir tanpa `href`, pemisah dari Bootstrap 6.

```tsx
<Breadcrumb items={[{ label: 'Beranda', href: '#/' }, { label: 'Tiket' }]} />
```

Salah: menulis pemisah sebagai teks dan membuat halaman sekarang tetap berupa tautan.

<!-- salah:mulai -->
```html
<p><a href="/">Beranda</a> / <a href="/tiket">Tiket</a></p>
```
<!-- salah:selesai -->
