# Drawer

## Kegunaan

Drawer adalah panel yang masuk dari sisi layar dan menutupi sebagian halaman. Di Bootstrap 5 komponen ini bernama Offcanvas. Di Bootstrap 6 namanya Drawer dan memakai elemen HTML `<dialog>`.

## Kapan dipakai

- Mengubah atau melihat detail satu data tanpa meninggalkan daftar, misalnya "Ubah karyawan".
- Form dengan lebih dari lima field yang tidak butuh halaman sendiri.
- Menampilkan Sidebar di layar kecil.

## Kapan tidak dipakai

- Konfirmasi singkat. Pakai Modal.
- Pemberitahuan. Pakai Toast.
- Isi yang butuh seluruh lebar layar. Pakai halaman sendiri.

## Anatomi

1. Wadah: `dialog.drawer.xui-drawer` ditambah `drawer-end` (kanan) atau `drawer-start` (kiri).
2. Kepala: `div.drawer-header` berisi judul `h2.drawer-title`, keterangan `p.xui-drawer-description` (opsional), dan tombol tutup `button.btn-close`.
3. Isi: `div.drawer-body`. Bisa digulir.
4. Kaki (opsional): `div.drawer-footer`. Tombol utama paling kanan.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| end | `drawer-end` | Pilihan utama. Detail dan form. |
| start | `drawer-start` | Navigasi di layar kecil. |

## Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| sm | `xui-drawer-sm` | `--xui-size-sidebar` (320px) |
| md | tanpa class tambahan | `--xui-size-drawer` (576px) |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Tidak terlihat. | Tidak perlu apa pun. |
| hover | Tombol di dalam Drawer mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Saat dibuka, fokus pindah ke dalam Drawer dan terkurung di sana. | Buka Drawer. |
| active | Terbuka, halaman di belakangnya gelap. | `data-bs-toggle="drawer"` atau prop `open`. |
| disabled | Tombol pembuka memakai atribut `disabled`. | Atribut `disabled` pada tombol pembuka. |
| loading | Spinner dan teks "Menyimpan" di kaki. Tombol tutup terkunci. | Prop `loading`. |
| error | Alert merah di atas isi. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Button, Drawer, Input } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [buka, setBuka] = useState(false);
  const [nama, setNama] = useState('Dewi Lestari');
  return (
    <>
      <Button onClick={() => setBuka(true)}>Ubah karyawan</Button>
      <Drawer
        open={buka}
        onClose={() => setBuka(false)}
        title="Ubah karyawan"
        description="Perubahan berlaku setelah disimpan."
        footer={
          <>
            <Button variant="secondary" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={() => setBuka(false)}>Simpan</Button>
          </>
        }
      >
        <Input label="Nama lengkap" value={nama} onChange={(event) => setNama(event.target.value)} />
      </Drawer>
    </>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `open` | `boolean` | wajib | Drawer terbuka jika `true`. |
| `onClose` | `() => void` | wajib | Dipanggil saat pengguna menutup. |
| `title` | `ReactNode` | wajib | Judul. |
| `description` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `placement` | `'start' \| 'end'` | `'end'` | Sisi muncul. |
| `size` | `'sm' \| 'md'` | `'md'` | Lebar. |
| `footer` | `ReactNode` | tidak ada | Tombol di kaki. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `dismissible` | `boolean` | `true` | Boleh ditutup dengan Esc dan klik di luar. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | tidak ada | Isi. |

Komponen React memakai fungsi bawaan browser `showModal()` dan `close()`. Tidak perlu JavaScript Bootstrap.

## Aksesibilitas

- Keyboard: Tab dan Shift+Tab berputar di dalam Drawer selama terbuka. Escape menutup Drawer dan mengembalikan fokus ke tombol pembuka.
- Elemen `<dialog>` mengurung fokus dan mengembalikannya ke tombol pembuka saat ditutup.
- Judul terhubung lewat `aria-labelledby`.
- Esc menutup Drawer, kecuali saat loading atau `dismissible` bernilai `false`.
- Tombol tutup punya `aria-label="Tutup"`.

## Contoh benar dan salah

Benar: judul menyebut aksi dan datanya.

```tsx
<Drawer open={buka} onClose={tutup} title="Ubah karyawan">Isi form</Drawer>
```

Salah: struktur Offcanvas Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="offcanvas offcanvas-end" id="ubah">
  <div class="offcanvas-body">Isi form</div>
</div>
```
<!-- salah:selesai -->
