# Admin Layout

## Kegunaan

Admin Layout adalah kerangka siap pakai untuk aplikasi admin. Isinya menu samping setinggi layar dengan nama aplikasi di atasnya, bilah atas berisi judul halaman, jejak lokasi (Breadcrumb), isi halaman, dan kaki halaman. Pola ini mirip template admin populer seperti AdminLTE, tetapi seluruh tampilannya memakai komponen dan token DoT UI.

Template aplikasi lengkap yang memakai komponen ini ada di folder `templates/admin`. Cara memakainya, lengkap dengan pratinjau hidup, ada di bagian "Template Admin".

## Kapan dipakai

- Aplikasi internal dengan banyak menu, misalnya panel admin, helpdesk, atau back office.
- Menu yang bertingkat satu level, misalnya "Tiket" berisi "Kotak masuk" dan "Analitik".

## Kapan tidak dipakai

- Halaman login atau halaman publik. Pakai susunan `xui-auth` di Pola Layout.
- Aplikasi kecil dengan dua atau tiga halaman. Pakai kerangka `xui-shell` dengan Navbar saja.

## Anatomi

1. Wadah: `div.xui-admin`. Tambah `xui-admin-collapsed` saat menu diringkas.
2. Sisi kiri: `div.xui-admin-aside`, setinggi layar dan ikut menempel saat halaman digulir. Tersembunyi di bawah 1024px.
3. Nama aplikasi: `a.xui-admin-brand` berisi Logo dan `span.xui-admin-brand-name`.
4. Menu: komponen Sidebar. Butir boleh punya submenu.
5. Sisi kanan: `div.xui-admin-main`.
6. Bilah atas: `header.navbar.xui-navbar.xui-admin-topbar`. Isinya tombol menu, judul `p.xui-navbar-title`, dan `div.xui-navbar-actions`.
7. Isi: `div.xui-admin-content` berisi `div.xui-admin-crumbs` (Breadcrumb) lalu `main.xui-page`.
8. Kaki: `footer.xui-admin-footer` dengan isi kiri dan `div.xui-admin-footer-end` di kanan.
9. Menu layar kecil: Drawer dari sisi kiri berisi Sidebar yang sama. Hanya ada di React.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-admin` | Menu samping lebar 320px dengan teks. |
| ringkas | tambah `xui-admin-collapsed`, dan `xui-sidebar-rail` pada Sidebar | Hanya ikon. Memberi ruang lebih untuk tabel lebar. |
| layar kecil | otomatis di bawah 1024px | Menu samping disembunyikan. Tombol menu membuka Drawer. |

## Ukuran

| Bagian | Ukuran |
| --- | --- |
| Menu samping | `--xui-size-sidebar` (320px), ringkas `--xui-size-sidebar-rail` (56px). |
| Nama aplikasi dan bilah atas | Tinggi `--xui-size-topbar` (56px). |
| Jarak tepi isi | `--xui-grid-page-padding` (24px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Menu lebar, butir halaman sekarang berlatar `--xui-primary-subtle`. | Tidak perlu apa pun. |
| hover | Butir menu berlatar `--xui-bg-muted`. Tautan jejak lokasi berlatar pil `--xui-bg-muted`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada nama aplikasi, tombol, dan tautan. | Tekan Tab. |
| active | Menu ringkas. Tombol menu memakai `aria-expanded="false"`. | Klik tombol menu di layar lebar, atau prop `defaultCollapsed`. |
| disabled | Butir menu nonaktif redup dan dilewati Tab. | `disabled: true` pada butir menu. |
| loading | Menu dan jejak lokasi menampilkan kerangka. | Prop `loading`. |
| error | Menu diganti pesan merah. Isi halaman tetap tampil. | Prop `menuError`. |

## Kode HTML

Buka dan tutup submenu jalan tanpa JavaScript karena memakai `details`. Tombol ringkas di versi HTML butuh skrip pendek yang ada di bagian "Template Admin", tab HTML. Skrip itu bekerja untuk semua tombol yang punya atribut `data-xui-admin-toggle`. Drawer untuk layar kecil hanya ada di versi React.

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { AdminLayout, Avatar, Badge, IconButton, Logo, PageHero } from '@globalxtreme/dot-ui';
import type { SidebarGroup } from '@globalxtreme/dot-ui';

const MENU: SidebarGroup[] = [
  {
    id: 'utama',
    items: [
      { id: 'dasbor', label: 'Dasbor', href: '#/', icon: 'speedometer2' },
      { id: 'notif', label: 'Notifikasi', href: '#/notifikasi', icon: 'bell', badge: <Badge tone="danger" appearance="solid">3</Badge> },
    ],
  },
  {
    id: 'manajemen',
    heading: 'Manajemen',
    items: [
      {
        id: 'pengguna',
        label: 'Pengguna',
        icon: 'people',
        children: [
          { id: 'pengguna-daftar', label: 'Daftar pengguna', href: '#/pengguna', active: true },
          { id: 'pengguna-baru', label: 'Tambah pengguna', href: '#/pengguna/baru' },
        ],
      },
    ],
  },
];

export function Contoh() {
  const [ringkas] = useState(() => localStorage.getItem('menu-ringkas') === '1');
  return (
    <AdminLayout
      brand="Project Connect"
      logo={<Logo variant="icon" decorative />}
      title="Pengguna"
      breadcrumb={[{ label: 'Beranda', href: '#/', icon: 'house' }, { label: 'Manajemen', href: '#/pengguna' }, { label: 'Pengguna' }]}
      menu={MENU}
      defaultCollapsed={ringkas}
      onCollapsedChange={(nilai) => localStorage.setItem('menu-ringkas', nilai ? '1' : '0')}
      actions={
        <>
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon={<i className="bi bi-bell" aria-hidden="true" />} />
          <Avatar name="Dewi Lestari" size="sm" />
        </>
      }
      footer="© 2026 GlobalXtreme"
      footerEnd="Versi 2026.12.12.6"
    >
      <main className="xui-page">
        <PageHero eyebrow="Manajemen" title="Pengguna" description="Isi halaman ditaruh di sini." />
      </main>
    </AdminLayout>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | wajib | Nama aplikasi di atas menu. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama aplikasi. |
| `brandHref` | `string` | `'#/'` | Tujuan saat nama aplikasi diklik. |
| `title` | `ReactNode` | wajib | Judul halaman di bilah atas. |
| `breadcrumb` | `BreadcrumbItem[]` | tidak ada | Jejak lokasi. Kosongkan untuk menyembunyikan. |
| `menu` | `SidebarGroup[]` | wajib | Kelompok menu. Butir boleh punya `children`. |
| `menuLabel` | `string` | `'Menu utama'` | Nama menu untuk pembaca layar. |
| `actions` | `ReactNode` | tidak ada | Isi kanan bilah atas. |
| `footer` | `ReactNode` | tidak ada | Isi kiri kaki halaman. |
| `footerEnd` | `ReactNode` | tidak ada | Isi kanan kaki halaman. |
| `defaultCollapsed` | `boolean` | `false` | Menu ringkas saat pertama tampil. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | tidak ada | Dipanggil saat menu diringkas atau dilebarkan. |
| `loading` | `boolean` | `false` | Menu dan jejak lokasi menampilkan kerangka. |
| `menuError` | `ReactNode` | tidak ada | Pesan kesalahan menu. |
| `onNavigate` | `(href: string, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan menu atau jejak lokasi diklik. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | wajib | Isi halaman, biasanya `main.xui-page`. |

## Aksesibilitas

- Keyboard: Tab berurutan dari nama aplikasi, menu, tombol menu, aksi bilah atas, jejak lokasi, lalu isi halaman. Enter atau Spasi pada tombol menu meringkas menu di layar lebar, atau membuka Drawer di layar kecil. Escape menutup Drawer dan mengembalikan fokus ke tombol menu.
- Tombol menu punya `aria-label` yang berubah ("Ringkas menu" atau "Lebarkan menu") dan `aria-expanded`.
- Menu memakai `nav` dengan `aria-label` "Menu utama". Jejak lokasi memakai `nav` dengan `aria-label` "Lokasi halaman".
- Saat menu ringkas, nama aplikasi dan teks menu tetap terbaca pembaca layar.
- Isi halaman tetap di dalam satu `main`.

## Contoh benar dan salah

Benar: memakai AdminLayout dan mengirim menu sebagai data.

```tsx
<AdminLayout brand="Project Connect" title="Tiket" menu={MENU}>
  <main className="xui-page">Isi</main>
</AdminLayout>
```

Salah: menyusun kerangka sendiri dengan ukuran dan warna hardcode.

<!-- salah:mulai -->
```tsx
<div style={{ display: 'flex' }}>
  <aside style={{ width: 250, background: '#343a40' }}>Menu</aside>
  <main>Isi</main>
</div>
```
<!-- salah:selesai -->
