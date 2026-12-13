# Skeleton

## Kegunaan

Skeleton adalah kerangka abu-abu yang berdenyut. Skeleton menempati ruang isi yang sedang dimuat, supaya tata letak tidak melompat saat data datang. Komponen ini juga disebut Loading.

## Kapan dipakai

- Halaman atau Card dimuat untuk pertama kali dan bentuk isinya sudah diketahui.
- Daftar, profil, atau grafik yang butuh waktu lebih dari sepertiga detik untuk tampil.

## Kapan tidak dipakai

- Menunggu hasil klik tombol. Pakai prop `loading` pada Button.
- Proses tanpa bentuk isi yang jelas, misalnya mengunggah berkas. Pakai spinner (`spinner-border`) atau Toast dengan opsi `loading`.
- Data sudah pernah tampil lalu dimuat ulang. Biarkan data lama terlihat dan tambahkan `aria-busy="true"`.

## Anatomi

1. Kelompok: `div.placeholder-glow.xui-skeleton-group` dengan `role="status"`.
2. Teks tersembunyi: `span.visually-hidden` berisi "Memuat".
3. Bentuk: `span.placeholder.xui-skeleton`. Satu atau beberapa.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| text | `placeholder xui-skeleton` ditambah `w-100`, `w-75`, atau `w-50` | Baris teks. Baris terakhir dibuat lebih pendek. |
| circle | tambah `xui-skeleton-circle` | Avatar atau ikon bulat. |
| rect | tambah `xui-skeleton-rect` | Gambar, grafik, atau kartu. |

## Ukuran

| Ukuran | Class | circle | rect |
| --- | --- | --- | --- |
| sm | `xui-skeleton-sm` | `--xui-size-avatar-sm` (28px) | tinggi 64px |
| md | tanpa class tambahan | `--xui-size-avatar-md` (36px) | tinggi 128px |
| lg | `xui-skeleton-lg` | `--xui-size-avatar-lg` (56px) | tinggi 256px |

Varian text tidak punya ukuran. Tingginya mengikuti ukuran huruf di sekitarnya.

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Bentuk abu-abu `--xui-border-control` yang berdenyut pelan. | Tidak perlu apa pun. |
| hover | Tidak berubah. Skeleton bukan elemen interaktif. | Tidak ada. |
| focus | Tidak menerima fokus. | Tidak ada. |
| active | Sama dengan default. Animasi berjalan selama komponen tampil. | Tidak ada. |
| disabled | Animasi berhenti dan bentuk meredup. | Class `xui-skeleton-static` atau prop `paused`. |
| loading | Skeleton adalah tampilan loading itu sendiri. `aria-busy="true"`. | Render komponen selama data dimuat. |
| error | Skeleton tidak menampilkan error. Ganti dengan Empty State varian error. | Render Empty State. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Card, Skeleton } from '@globalxtreme/dot-ui';

export function Contoh({ memuat }: { memuat: boolean }) {
  return (
    <Card title="Profil">
      {memuat ? (
        <div className="hstack gap-4 align-items-start">
          <Skeleton variant="circle" size="lg" label="Memuat foto profil" />
          <Skeleton lines={3} label="Memuat data profil" className="flex-grow-1" />
        </div>
      ) : (
        <p className="mb-0">Arbianto Mauday, Super Admin.</p>
      )}
    </Card>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circle' \| 'rect'` | `'text'` | Bentuk. |
| `lines` | `number` | `3` | Jumlah baris varian text. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran varian circle dan rect. |
| `label` | `string` | `'Memuat'` | Teks untuk pembaca layar. |
| `paused` | `boolean` | `false` | Menghentikan animasi. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Skeleton tidak menerima fokus dan dilewati oleh Tab.
- Kelompok memakai `role="status"` dan teks tersembunyi, sehingga pembaca layar mengucapkan "Memuat".
- Wadah isi yang sedang dimuat sebaiknya diberi `aria-busy="true"`.
- Animasi berhenti otomatis jika pengguna mengaktifkan pengaturan "kurangi gerakan" di perangkatnya.
- Jangan menaruh teks sungguhan di dalam bentuk skeleton.

## Contoh benar dan salah

Benar: bentuk skeleton meniru bentuk isi yang akan datang.

```tsx
<Skeleton lines={2} label="Memuat judul tugas" />
```

Salah: spinner besar di tengah halaman untuk isi yang bentuknya sudah diketahui, dengan ukuran ditulis langsung.

<!-- salah:mulai -->
```html
<div class="spinner-border" style="width: 80px; height: 80px"></div>
```
<!-- salah:selesai -->
