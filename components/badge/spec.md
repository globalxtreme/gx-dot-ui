# Badge

## Kegunaan

Badge adalah label kecil. Badge memberi tahu status sebuah data, misalnya "Selesai" atau "Terlambat", atau menampilkan jumlah, misalnya jumlah notifikasi.

## Kapan dipakai

- Status di baris tabel atau di kepala card.
- Jumlah kecil di samping menu, misalnya "3" pesan baru.
- Penanda singkat seperti "Baru" atau "Beta".

## Kapan tidak dipakai

- Pesan yang perlu dibaca lengkap. Pakai Alert.
- Sesuatu yang bisa diklik untuk menyaring data. Pakai Chip Filter.
- Kalimat panjang. Badge maksimal dua atau tiga kata.

## Anatomi

1. Wadah: `span.badge.xui-badge` ditambah class tampilan dan class `theme-*`.
2. Titik status (opsional): class `xui-badge-dot`.
3. Teks: satu sampai tiga kata.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| subtle | `badge-subtle theme-*` | Pilihan utama. Latar tipis, teks berwarna. |
| solid | `theme-*` saja | Jumlah atau penanda yang harus menonjol. |
| outline | `badge-outline theme-*` | Penanda sekunder di atas latar berwarna. |
| pill | tambah `xui-badge-pill` | Status dengan titik, seperti "Aktif". |

Makna warna: `theme-secondary` netral, `theme-primary` merek, `theme-success` berhasil, `theme-danger` gagal atau terlambat, `theme-warning` perlu perhatian, `theme-info` informasi.

Tambahan dari screenshot:

| Tambahan | Class | Contoh |
| --- | --- | --- |
| pil | `xui-badge-pill` | "Active", "OIDC", "Super Admin". |
| huruf besar | `xui-badge-caps` dengan `badge-subtle` | "IN PROGRESS", "URGENT FOLLOW-UP". |
| kode | `xui-badge-code` | "service_incident". |
| garis tipis | `badge-outline theme-secondary` | Role "Editor". |

## Ukuran

| Ukuran | Class | Ukuran teks |
| --- | --- | --- |
| md | tanpa class tambahan | `--xui-font-size-xs` (12px) |
| lg | `badge-lg` | Mengikuti Bootstrap 6, sedikit lebih besar. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Warna sesuai class `theme-*`. | Tidak perlu apa pun. |
| hover | Tidak berubah. Badge bukan elemen interaktif. | Tidak ada. |
| focus | Tidak menerima fokus. | Tidak ada. |
| active | Tidak berubah. | Tidak ada. |
| disabled | Redup dengan `--xui-opacity-disabled`. Dipakai untuk data yang diarsipkan. | Class `xui-badge-disabled` atau prop `disabled`. |
| loading | Spinner kecil di depan teks. `aria-busy="true"`. | Prop `loading`. |
| error | Pakai warna `theme-danger` dengan teks yang menjelaskan, misalnya "Gagal". | Prop `tone="danger"`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Badge } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="hstack gap-2">
      <Badge tone="success" pill dot>Aktif</Badge>
      <Badge tone="danger">Terlambat</Badge>
      <Badge tone="primary" appearance="solid">Baru</Badge>
    </div>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'` | `'neutral'` | Makna warna. |
| `appearance` | `'subtle' \| 'solid' \| 'outline'` | `'subtle'` | Gaya tampilan. |
| `size` | `'md' \| 'lg'` | `'md'` | Ukuran. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `dot` | `boolean` | `false` | Titik warna di depan teks. |
| `loading` | `boolean` | `false` | Menampilkan spinner. |
| `disabled` | `boolean` | `false` | Meredupkan badge. |
| `children` | `ReactNode` | wajib | Teks badge. |

## Aksesibilitas

- Keyboard: Badge hanya teks, jadi tidak menerima fokus. Jika Badge berada di dalam tombol, ikuti aturan keyboard tombol.
- Arti status harus ada di teks, bukan hanya di warna. Tulis "Terlambat", jangan hanya kotak merah.
- Badge berisi angka perlu konteks untuk pembaca layar. Tambahkan teks tersembunyi, misalnya `<span class="visually-hidden">pesan baru</span>`.
- Pasangan warna teks dan latar varian subtle sudah lolos kontras 4,5:1.

## Contoh benar dan salah

Benar: teks menjelaskan status.

```tsx
<Badge tone="warning">Berisiko</Badge>
```

Salah: class warna Bootstrap 5 dan badge tanpa teks.

<!-- salah:mulai -->
```html
<span class="badge bg-warning"></span>
```
<!-- salah:selesai -->
