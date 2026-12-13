# Sidebar

## Kegunaan

Sidebar adalah daftar menu tegak di sisi kiri halaman. Sidebar dipakai saat menu terlalu banyak untuk Navbar, atau saat menu dikelompokkan.

## Kapan dipakai

- Aplikasi punya lebih dari lima halaman atau menu yang berkelompok.
- Daftar ruang kerja atau board yang bisa bertambah.

## Kapan tidak dipakai

- Hanya dua sampai lima tautan utama. Pakai Navbar.
- Berpindah panel di dalam satu halaman. Pakai Tabs.
- Form atau detail data dari sisi kanan. Pakai Drawer.

## Anatomi

1. Wadah: `aside.xui-sidebar`. Lebar `--xui-size-sidebar` (320px).
2. Kepala (opsional): `div.xui-sidebar-header`.
3. Navigasi: `nav` dengan `aria-label`.
4. Kelompok: `div.xui-sidebar-group` berisi judul `p.xui-sidebar-heading` (opsional) dan daftar `ul.xui-sidebar-list`.
5. Butir: `a.xui-sidebar-link` berisi ikon `i.bi`, teks `span.xui-sidebar-label`, dan Badge (opsional).
6. Submenu (opsional): `details.xui-sidebar-sub`. Kepalanya `summary.xui-sidebar-link` dengan panah `i.xui-sidebar-caret`. Isinya `ul.xui-sidebar-sublist`. Induk yang anaknya aktif diberi `xui-sidebar-link-parent`.
7. Kaki (opsional): `div.xui-sidebar-footer`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-sidebar` | Layar lebar, mulai breakpoint `lg` (1024px). |
| dengan submenu | butir berisi `details.xui-sidebar-sub` | Menu bertingkat, misalnya di Admin Layout. Hanya satu tingkat. |
| rail | tambah `xui-sidebar-rail` | Hanya ikon. Menghemat ruang untuk tabel lebar. |
| di dalam Drawer | taruh `aside.xui-sidebar` di dalam `dialog.drawer.drawer-start` | Layar kecil. Dibuka lewat tombol menu di Navbar. |

## Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-size-sidebar` (320px) |
| rail | `xui-sidebar-rail` | `--xui-size-sidebar-rail` (56px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Butir berwarna `--xui-text-secondary` tanpa latar. | Tidak perlu apa pun. |
| hover | Latar `--xui-bg-muted`, teks `--xui-text`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Latar `--xui-primary-subtle`, teks tebal, ikon `--xui-primary-text`. | Class `active` dan `aria-current="page"`. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `disabled` dan `aria-disabled="true"`. |
| loading | Tiga garis kerangka menggantikan daftar. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah menggantikan daftar. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Badge, Sidebar } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Sidebar
      label="Menu Spaces"
      header={<strong>GlobalXtreme</strong>}
      groups={[
        {
          id: 'utama',
          items: [
            { id: 'kerja', label: 'My Work', href: '/my-work', icon: 'house' },
            { id: 'notif', label: 'Notifikasi', href: '/notifikasi', icon: 'inbox', badge: <Badge tone="danger" appearance="solid">3</Badge> },
          ],
        },
        {
          id: 'spaces',
          heading: 'Spaces',
          items: [
            { id: 'harian', label: 'Daily Task', href: '/spaces/daily-task', icon: 'kanban' },
            {
              id: 'manajemen',
              label: 'Manajemen',
              icon: 'people',
              children: [
                { id: 'pengguna', label: 'Pengguna', href: '/pengguna', active: true },
                { id: 'role', label: 'Role dan akses', href: '/role' },
              ],
            },
            { id: 'arsip', label: 'Arsip', href: '/spaces/arsip', icon: 'archive', disabled: true },
          ],
        },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama navigasi untuk pembaca layar. |
| `groups` | `SidebarGroup[]` | wajib | Kelompok menu. |
| `header` | `ReactNode` | tidak ada | Isi di atas daftar. |
| `footer` | `ReactNode` | tidak ada | Isi di bawah daftar. |
| `collapsed` | `boolean` | `false` | Varian rail. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `onNavigate` | `(item: SidebarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat butir diklik. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SidebarGroup`: `id: string`, `heading?: string`, `items: SidebarItem[]`.

Isi `SidebarItem`: `id: string`, `label: string`, `href?: string`, `icon?: string`, `badge?: ReactNode`, `active?: boolean`, `disabled?: boolean`, `children?: SidebarItem[]`, `defaultOpen?: boolean`.

Butir yang punya `children` menjadi submenu. Submenu terbuka sendiri jika salah satu anaknya `active`. Di mode rail, butir induk menjadi tautan ke anak yang aktif atau anak pertama.

## Aksesibilitas

- Keyboard: Tab berpindah antar tautan dari atas ke bawah. Enter membuka halaman. Enter atau Spasi pada kepala submenu membuka dan menutup submenu. Tautan nonaktif dilewati.
- Submenu memakai `details` dan `summary` bawaan browser, sehingga pembaca layar menyebut keadaan terbuka atau tertutup.
- Wadah memakai `<aside>` dan daftar dibungkus `<nav>` dengan `aria-label` yang berbeda dari Navbar.
- Butir halaman saat ini memakai `aria-current="page"`.
- Pada varian rail, teks tetap ada untuk pembaca layar dan muncul sebagai `title` saat kursor diam di atas ikon.
- Ikon diberi `aria-hidden="true"`.

## Contoh benar dan salah

Benar: setiap butir punya ikon dan teks pendek.

```tsx
<Sidebar label="Menu" groups={[{ id: 'a', items: [{ id: 'beranda', label: 'Beranda', href: '/', icon: 'house', active: true }] }]} />
```

Salah: warna aktif ditulis langsung dan butir tanpa teks.

<!-- salah:mulai -->
```html
<a class="xui-sidebar-link" style="background: #fff8e7" href="/"><i class="bi bi-house"></i></a>
```
<!-- salah:selesai -->
