# Empty State

## Kegunaan

Empty State mengisi ruang yang seharusnya berisi data, saat datanya belum ada. Empty State menjelaskan mengapa kosong dan apa yang bisa dilakukan berikutnya.

## Kapan dipakai

- Daftar atau tabel belum punya data sama sekali.
- Pencarian atau filter tidak menemukan hasil.
- Data gagal dimuat dan pengguna perlu tombol "Coba lagi".

## Kapan tidak dipakai

- Data sedang dimuat untuk pertama kali. Pakai Skeleton.
- Kesalahan pada satu field. Pakai prop `error` pada kontrol form.
- Halaman tidak ditemukan (404). Pakai halaman khusus.

## Anatomi

1. Wadah: `div.xui-empty-state`. Isi rata tengah, lebar maksimal `--xui-size-form`.
2. Ikon: `span.xui-empty-state-icon` berisi `i.bi`. Lingkaran abu-abu.
3. Judul: `h3.xui-empty-state-title`.
4. Penjelasan (opsional): `p.xui-empty-state-text`.
5. Aksi (opsional): `div.xui-empty-state-actions` berisi satu atau dua Button.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| neutral | `xui-empty-state` | Belum ada data atau hasil pencarian kosong. |
| error | tambah `xui-empty-state-error` | Data gagal dimuat. Ikon berwarna merah. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Ikon 56px, jarak atas bawah `--xui-space-9` (40px). Untuk satu halaman penuh. |
| sm | `xui-empty-state-sm` | Ikon 36px, jarak atas bawah `--xui-space-7` (24px). Untuk di dalam Card atau Table. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Ikon abu-abu, judul, penjelasan, dan tombol. | Tidak perlu apa pun. |
| hover | Tidak berubah. Tombol di dalamnya mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Cincin fokus pada tombol aksi. | Tekan Tab. |
| active | Tidak berubah. Tombol di dalamnya mengikuti state active Button. | Klik tombol. |
| disabled | Redup dengan `--xui-opacity-disabled`. Dipakai saat fitur tidak tersedia untuk role pengguna. | Class `xui-empty-state-disabled` atau prop `disabled`. |
| loading | Ikon diganti spinner. `aria-busy="true"`. | Prop `loading`. |
| error | Ikon `bi-exclamation-triangle` berlatar `--xui-danger-subtle`, `role="alert"`. | Prop `tone="error"`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Button, EmptyState } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <EmptyState
      icon="search"
      title='Tidak ada hasil untuk "invoice"'
      description="Periksa ejaan atau hapus sebagian filter."
      actions={<Button variant="secondary" size="sm">Hapus filter</Button>}
      size="sm"
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Kalimat utama. |
| `description` | `ReactNode` | tidak ada | Penjelasan. |
| `icon` | `string` | `'inbox'` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `actions` | `ReactNode` | tidak ada | Tombol tindak lanjut. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `tone` | `'neutral' \| 'error'` | `'neutral'` | Makna. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: Empty state tidak menerima fokus. Tombol aksinya dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian neutral memakai `role="status"`. Varian error memakai `role="alert"`.
- Ikon diberi `aria-hidden="true"` karena maknanya ada di judul.
- Judul memakai `<h3>`. Sesuaikan tingkat judul dengan halaman jika menulis HTML sendiri.
- Selalu sediakan satu langkah berikutnya, berupa tombol atau kalimat petunjuk.

## Contoh benar dan salah

Benar: menjelaskan keadaan dan memberi jalan keluar.

```tsx
<EmptyState title="Belum ada tugas" description="Buat tugas pertama untuk tim Anda." actions={<Button>Buat tugas</Button>} />
```

Salah: hanya teks abu-abu tanpa penjelasan dan tanpa aksi.

<!-- salah:mulai -->
```html
<p style="color: #999999">No data</p>
```
<!-- salah:selesai -->
