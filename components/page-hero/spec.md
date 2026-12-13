# Page Hero

## Kegunaan

Page Hero adalah banner kepala halaman. Isinya label kecil, judul halaman, keterangan singkat, lalu tombol aksi di bawahnya. Bentuknya sama di setiap halaman pada screenshot: latar krem bergradasi, garis tepi tipis, dan ikon samar di pojok kanan bawah.

## Kapan dipakai

- Di bagian paling atas isi setiap halaman, di bawah Navbar.
- Kepala bagian di dalam halaman, dengan varian plain.

## Kapan tidak dipakai

- Halaman login. Halaman itu punya tata letak sendiri.
- Lebih dari satu Page Hero dalam satu halaman.

## Anatomi

1. Wadah: `header.xui-page-hero`. Banner berlatar krem bergradasi dengan garis tepi tipis dan sudut `--xui-radius-lg`.
2. Bagian teks: `div.xui-page-hero-main`.
3. Label kecil (opsional): `p.xui-eyebrow`.
4. Judul: `h1.xui-page-hero-title`. Satu-satunya `h1` di halaman.
5. Keterangan (opsional): `p.xui-page-hero-text`.
6. Aksi (opsional): `div.xui-page-hero-actions`. Letaknya di bawah keterangan. Tombolnya pil ukuran sm. Keterangan kecil memakai `span.xui-page-hero-pill`.
7. Kotak samping (opsional): `div.xui-page-hero-aside` di pojok kanan atas.
8. Ikon hiasan (opsional): `i.xui-page-hero-mark` di pojok kanan bawah. Selalu `aria-hidden="true"`.
9. Pesan error (opsional): `div.alert.xui-page-hero-error`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| banner | `xui-page-hero` | Pilihan utama. Dipakai di puncak setiap halaman, persis seperti screenshot. |
| plain | tambah `xui-page-hero-plain` | Kepala bagian di dalam halaman, misalnya "Anggota tim". Tanpa latar. |

## Ukuran

| Ukuran | Class | Ukuran judul |
| --- | --- | --- |
| banner | tanpa class tambahan | `--xui-font-size-3xl` (30px). Jarak dalam `--xui-space-7` atas bawah dan `--xui-space-8` kiri kanan. |
| plain | `xui-page-hero-plain` | `--xui-font-size-2xl` (24px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Banner krem dengan judul, keterangan, dan aksi. | Tidak perlu apa pun. |
| hover | Tidak berubah. Tombol aksi mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Cincin fokus pada tombol aksi. | Tekan Tab. |
| active | Tidak berubah. Tombol aksi mengikuti state active Button. | Klik tombol. |
| disabled | Tombol aksi memakai atribut `disabled`. Teks tetap terbaca. | Atribut `disabled` pada tombol. |
| loading | Judul dan keterangan diganti kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah selebar wadah di bawah teks. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Button, PageHero } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <PageHero
      eyebrow="Management"
      title="Pengguna"
      description="Tentukan siapa yang boleh masuk dan apa yang boleh mereka ubah."
      icon="people"
      actions={
        <>
          <Button variant="secondary" size="sm" pill iconStart={<i className="bi bi-trash3" aria-hidden="true" />}>Sampah</Button>
          <Button size="sm" pill iconStart={<i className="bi bi-plus-circle" aria-hidden="true" />}>Pengguna baru</Button>
        </>
      }
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | tidak ada | Label kecil di atas judul. |
| `title` | `ReactNode` | wajib | Judul halaman. |
| `description` | `ReactNode` | tidak ada | Keterangan. |
| `actions` | `ReactNode` | tidak ada | Tombol aksi di bawah keterangan. |
| `aside` | `ReactNode` | tidak ada | Isi kotak di pojok kanan atas. |
| `icon` | `string` | tidak ada | Nama ikon hiasan di pojok kanan bawah. |
| `headingLevel` | `'h1' \| 'h2' \| 'h3'` | `'h1'` untuk banner, `'h2'` untuk plain | Tingkat judul. |
| `variant` | `'banner' \| 'plain'` | `'banner'` | Gaya. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Page hero tidak menerima fokus. Tombol dan tautan di dalamnya dicapai dengan Tab sesuai urutan tampilan.
- Judul memakai `<h1>`. Satu halaman hanya punya satu `<h1>`.
- Wadah memakai elemen `<header>`.
- Ikon hiasan diberi `aria-hidden="true"` supaya tidak dibaca.
- Paling banyak satu tombol utama (emas). Tombol lain memakai varian sekunder.
- Di layar sempit, kotak samping turun ke bawah teks secara otomatis.

## Contoh benar dan salah

Benar: satu tombol utama dan judul pendek.

```tsx
<PageHero eyebrow="Boards" title="Spaces" icon="kanban" actions={<Button size="sm" pill>Space baru</Button>} />
```

Salah: dua tombol utama dan ukuran judul ditulis langsung.

<!-- salah:mulai -->
```html
<h1 style="font-size: 30px">Pengguna</h1>
<button class="btn btn-primary">Tambah</button><button class="btn btn-primary">Ekspor</button>
```
<!-- salah:selesai -->
