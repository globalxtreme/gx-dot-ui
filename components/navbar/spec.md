# Navbar

## Kegunaan

Navbar adalah bilah di bagian paling atas halaman. Navbar menampilkan nama aplikasi, tautan ke bagian utama, dan aksi umum seperti notifikasi dan profil.

## Kapan dipakai

- Di setiap halaman setelah pengguna masuk.
- Aplikasi punya dua sampai lima bagian utama.

## Kapan tidak dipakai

- Halaman login dan lupa password. Halaman itu tidak punya navigasi.
- Lebih dari lima tautan atau menu bertingkat. Pakai Sidebar.
- Berpindah panel di dalam satu halaman. Pakai Tabs.

## Anatomi

1. Wadah: `header.navbar.xui-navbar`. Tinggi `--xui-size-topbar` (56px).
2. Tombol menu (opsional): `button.xui-icon-button.xui-icon-button-ghost`. Membuka Sidebar. Tambahkan `lg:d-none` jika hanya untuk layar kecil.
3. Judul halaman (opsional): `p.xui-navbar-title`, misalnya "Inbox". Dipakai pada susunan bilah atas dari screenshot.
4. Merek (opsional): `a.navbar-brand` berisi Logo bentuk ikon (`span.xui-logo.xui-logo-icon`) dan nama aplikasi. Jika logo tidak dipakai, tanda huruf `span.xui-navbar-mark` bisa menggantikannya.
5. Tautan (opsional): `nav > ul.xui-navbar-links > li.nav-item > a.nav-link`. Tersembunyi di bawah breakpoint `lg` (1024px).
6. Aksi: `div.xui-navbar-actions`. Selalu rata kanan. Urutan dari screenshot: tombol cari `button.xui-navbar-search`, tombol muat ulang, pemilih bahasa (Segmented Control ukuran sm), tombol mode gelap, lonceng, lalu tombol profil `button.xui-navbar-profile`.
7. Garis proses (opsional): `span.xui-navbar-progress`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| bilah atas | `navbar xui-navbar` dengan `xui-navbar-title` | Susunan dari screenshot: judul halaman di kiri, alat di kanan. Menu utama ada di Sidebar. |
| dengan merek | `navbar xui-navbar` dengan `navbar-brand` dan tautan | Aplikasi kecil tanpa Sidebar. |
| sticky | tambah `xui-navbar-sticky` | Tetap terlihat di atas saat halaman digulir. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tinggi `--xui-size-topbar` (56px), jarak samping `--xui-grid-page-padding` (24px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis bawah `--xui-border`, tautan `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Tautan menjadi `--xui-text`. | Arahkan kursor ke tautan. |
| focus | Cincin fokus `--xui-focus-ring` pada tautan dan merek. | Tekan Tab. |
| active | Tautan halaman saat ini `--xui-text` dengan garis bawah `--xui-primary`. | Class `active` dan `aria-current="page"`. |
| disabled | Tautan `--xui-text-muted`, tidak bisa diklik. | Class `disabled` dan `aria-disabled="true"`. |
| loading | Garis gradasi merek berdenyut di tepi bawah. `aria-busy="true"`. | Prop `loading`. |
| error | Navbar tidak punya tampilan error. Tampilkan Alert tepat di bawah Navbar. | Render Alert di bawah Navbar. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { IconButton, Navbar, NavbarSearch, ProfileMenu, SegmentedControl } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [bahasa, setBahasa] = useState('en');
  const [gelap, setGelap] = useState(false);
  return (
    <Navbar
      title="Inbox"
      sticky
      menuButton="always"
      onMenuClick={() => console.log('buka sidebar')}
      actions={
        <>
          <NavbarSearch onClick={() => console.log('buka pencarian')} />
          <IconButton label="Muat ulang" tone="primary" size="md" icon={<i className="bi bi-arrow-clockwise" aria-hidden="true" />} />
          <SegmentedControl
            label="Bahasa"
            size="sm"
            value={bahasa}
            onChange={setBahasa}
            options={[
              { value: 'en', label: 'EN' },
              { value: 'id', label: 'ID' },
            ]}
          />
          <IconButton
            label={gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            ghost
            size="md"
            aria-pressed={gelap}
            icon={<i className={gelap ? 'bi bi-sun' : 'bi bi-moon-stars'} aria-hidden="true" />}
            onClick={() => {
              const berikut = !gelap;
              setGelap(berikut);
              document.documentElement.setAttribute('data-bs-theme', berikut ? 'dark' : 'light');
            }}
          />
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon={<i className="bi bi-bell" aria-hidden="true" />} />
          <ProfileMenu name="Local Admin" role="Owner" email="orin.connect@projectconnect.local" initials="LA" onSignOut={() => console.log('keluar')} />
        </>
      }
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | tidak ada | Nama aplikasi. Boleh kosong jika `title` diisi. |
| `title` | `ReactNode` | tidak ada | Judul halaman di sebelah tombol menu. |
| `menuButton` | `'mobile' \| 'always'` | `'mobile'` | Kapan tombol menu tampil. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama. Jika diisi, `mark` diabaikan. |
| `mark` | `ReactNode` | tidak ada | Tanda huruf di dalam kotak kuning, untuk aplikasi tanpa logo. |
| `brandHref` | `string` | `'/'` | Tujuan klik merek. |
| `items` | `NavbarItem[]` | `[]` | Tautan utama. |
| `actions` | `ReactNode` | tidak ada | Isi sisi kanan. |
| `onMenuClick` | `() => void` | tidak ada | Memunculkan tombol menu di layar kecil. |
| `onNavigate` | `(item: NavbarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. |
| `sticky` | `boolean` | `false` | Menempel di atas. |
| `loading` | `boolean` | `false` | Garis proses. |
| `label` | `string` | `'Navigasi utama'` | Nama navigasi untuk pembaca layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `NavbarItem`: `id: string`, `label: ReactNode`, `href: string`, `active?: boolean`, `disabled?: boolean`.

## Aksesibilitas

- Wadah memakai elemen `<header>`. Tautan dibungkus `<nav>` dengan `aria-label`.
- Tautan halaman saat ini memakai `aria-current="page"`.
- Tombol yang hanya berisi ikon wajib punya `aria-label`, misalnya "Buka menu".
- Urutan Tab mengikuti urutan tampilan: menu, merek, tautan, lalu aksi.

## Contoh benar dan salah

Benar: paling banyak lima tautan dan satu yang aktif.

```tsx
<Navbar brand="GX CS Connect" logo={<Logo variant="icon" decorative />} items={[{ id: 'tiket', label: 'Tiket', href: '/tiket', active: true }]} />
```

Salah: class Bootstrap 5 untuk warna dan breakpoint.

<!-- salah:mulai -->
```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <a class="navbar-brand" href="/">App</a>
</nav>
```
<!-- salah:selesai -->
