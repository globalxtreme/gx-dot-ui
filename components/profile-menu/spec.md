# Profile Menu

## Kegunaan

Profile Menu adalah tombol profil di ujung kanan Navbar beserta panel akun yang muncul saat tombol itu ditekan. Panelnya berisi identitas pengguna, dua ubin pintasan, daftar aksi akun, dan tombol keluar. Susunannya mengikuti screenshot menu profil.

## Kapan dipakai

- Di sisi kanan Navbar, satu kali per halaman.
- Aplikasi punya aksi akun seperti profil, pindah workspace, dan keluar.

## Kapan tidak dipakai

- Daftar aksi biasa untuk satu baris data. Pakai Menu.
- Menampilkan foto pengguna saja. Pakai Avatar.
- Navigasi utama aplikasi. Pakai Sidebar.

## Anatomi

1. Pembungkus: `span.xui-menu-wrap`.
2. Tombol profil: `button.xui-navbar-profile` dengan `data-bs-toggle="menu"`. Berisi Avatar kecil, nama, peran, dan panah.
3. Panel: `div.menu.xui-menu.xui-profile-menu`. Lebar `--xui-size-menu` (288px).
4. Kepala: `div.xui-profile-menu-head` berisi Avatar besar dengan titik status, nama, email, dan pil `span.xui-profile-menu-tag`.
5. Ubin (opsional): `div.xui-profile-menu-tiles` berisi paling banyak dua `a.xui-profile-menu-tile`.
6. Daftar (opsional): `div.xui-profile-menu-list` berisi `button.xui-profile-menu-item`.
7. Kotak ikon: `span.xui-profile-menu-icon` dengan class warna, misalnya `xui-profile-menu-icon-info`.
8. Kaki: `div.xui-profile-menu-foot` berisi tombol `button.xui-profile-menu-signout` dan teks versi.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `menu xui-menu xui-profile-menu` | Panel melayang di bawah tombol profil. |
| statis | tambah `xui-profile-menu-static` | Panel selalu terlihat. Hanya untuk dokumentasi. |

Warna kotak ikon: `xui-profile-menu-icon-info` (biru), `-accent` (biru keunguan), `-success` (hijau), `-danger` (merah), `-warning` (jingga). Tanpa class warna berarti abu-abu.

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar panel `--xui-size-menu` (288px). Tombol profil setinggi `--xui-size-control-md` (38px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tombol profil berbentuk pil dengan garis tepi tipis. Panel tertutup. | Tidak perlu apa pun. |
| hover | Tombol profil bergaris emas dengan cincin emas tipis. Ubin dan butir berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada tombol, ubin, butir, dan tombol keluar. | Tekan Tab. |
| active | Panel terbuka, panah berputar, tombol profil bergaris emas. | Klik tombol, atau tekan Enter atau Spasi. |
| disabled | Tombol profil redup dan tidak bisa ditekan. Satu butir bisa dimatikan sendiri. | Atribut `disabled`. |
| loading | Isi panel diganti spinner dan teks "Memuat akun". | Prop `loading`. |
| error | Isi panel diganti pesan merah. Tombol keluar tetap ada supaya pengguna tidak terkunci. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { ProfileMenu } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <ProfileMenu
      name="Local Admin"
      role="Owner"
      email="orin.connect@projectconnect.local"
      initials="LA"
      online
      tags={[
        { id: 'peran', label: 'Owner', icon: 'patch-check-fill', primary: true },
        { id: 'workspace', label: 'GlobalXtreme' },
      ]}
      tiles={[
        { id: 'profil', title: 'Profil', description: 'Data diri dan preferensi', icon: 'person-circle', tone: 'info', href: '/profile' },
        { id: 'workspace', title: 'Semua workspace', description: 'Pindah atau buat baru', icon: 'columns-gap', tone: 'accent', href: '/workspaces' },
      ]}
      items={[
        { id: 'pasang', title: 'Pasang aplikasi', description: 'Buka seperti aplikasi desktop', icon: 'download', tone: 'success', onSelect: () => console.log('pasang') },
        { id: 'masukan', title: 'Kirim masukan', description: 'Beri tahu tim apa yang perlu diperbaiki', icon: 'chat-heart', tone: 'danger', onSelect: () => console.log('masukan') },
        { id: 'admin', title: 'Platform Admin', description: 'Kelola seluruh platform', icon: 'shield-lock', tone: 'warning', href: '/admin' },
      ]}
      onSignOut={() => console.log('keluar')}
      footerText="Versi 2026.12.12.6"
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama pengguna. |
| `role` | `string` | tidak ada | Peran di tombol profil. |
| `email` | `string` | tidak ada | Email di kepala panel. |
| `initials` | `string` | wajib | Inisial untuk avatar. |
| `avatarSrc` | `string` | tidak ada | Alamat foto. |
| `online` | `boolean` | `false` | Titik hijau di avatar kepala panel. |
| `tags` | `ProfileMenuTag[]` | `[]` | Pil kecil di bawah email. |
| `tiles` | `ProfileMenuEntry[]` | `[]` | Ubin besar. Paling banyak dua. |
| `items` | `ProfileMenuEntry[]` | `[]` | Butir daftar. |
| `onSignOut` | `() => void` | wajib | Dipanggil saat "Keluar" ditekan. |
| `signOutLabel` | `string` | `'Keluar'` | Teks tombol keluar. |
| `footerText` | `ReactNode` | tidak ada | Teks kecil di kanan bawah. |
| `disabled` | `boolean` | `false` | Mematikan tombol profil. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam panel. |
| `error` | `ReactNode` | tidak ada | Pesan error di dalam panel. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ProfileMenuEntry`: `id: string`, `title: string`, `description?: string`, `icon: string`, `tone?: 'neutral' | 'info' | 'accent' | 'success' | 'danger' | 'warning'`, `href?: string`, `onSelect?: () => void`, `disabled?: boolean`.

Isi `ProfileMenuTag`: `id: string`, `label: string`, `icon?: string`, `primary?: boolean`.

## Aksesibilitas

- Keyboard: Tab untuk fokus ke tombol profil, Enter atau Spasi untuk membuka, Tab untuk berpindah antar ubin dan butir, Escape untuk menutup.
- Tombol profil punya `aria-label` "Menu akun" diikuti nama pengguna, dan `aria-expanded` yang diatur Bootstrap 6.
- Avatar dan ikon diberi `aria-hidden="true"` karena nama dan judul butir sudah terbaca.
- Pesan memuat memakai `role="status"`. Pesan error memakai `role="alert"`.
- Tombol keluar selalu tersedia, juga saat panel gagal dimuat.

## Contoh benar dan salah

Benar: satu Profile Menu di ujung kanan Navbar, dengan tombol keluar.

```tsx
<ProfileMenu name="Local Admin" role="Owner" initials="LA" onSignOut={() => console.log('keluar')} />
```

Salah: class Bootstrap 5 dan tombol keluar disembunyikan di dalam menu lain.

<!-- salah:mulai -->
```html
<div class="dropdown"><button class="btn dropdown-toggle" data-bs-toggle="dropdown">Local Admin</button></div>
```
<!-- salah:selesai -->
