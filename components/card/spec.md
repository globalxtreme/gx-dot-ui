# Card

## Kegunaan

Card adalah wadah putih bergaris tepi. Card mengelompokkan isi yang saling berhubungan, misalnya satu bagian form atau satu ringkasan data.

## Kapan dipakai

- Mengelompokkan isi satu topik di dalam halaman.
- Menampilkan ringkasan yang bisa diklik menuju halaman detail.
- Membungkus tabel, grafik, atau form supaya punya judul dan batas yang jelas.

## Kapan tidak dipakai

- Angka ringkasan tunggal seperti "Total tiket". Pakai Stat Card.
- Isi yang menutupi halaman dan meminta keputusan. Pakai Modal.
- Card di dalam card. Pakai garis pemisah atau judul bagian.

## Anatomi

1. Wadah: `section.card.xui-card`.
2. Kepala (opsional): `header.card-header`. Berisi judul `h3.xui-card-title`, keterangan `p.xui-card-subtitle`, dan tombol aksi.
3. Isi: `div.card-body`. Wajib ada.
4. Kaki (opsional): `footer.card-footer`.

Tambahan untuk kepala bagian dengan ikon: `div.xui-card-heading` membungkus `span.xui-card-icon` dan blok judul. Tombol sembunyikan isi memakai `button.xui-icon-button` dengan `aria-expanded` dan `aria-controls`. Saat isi tersembunyi, `div.card-body` diberi atribut `hidden` dan Card diberi class `xui-card-collapsed`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `card xui-card` | Wadah isi biasa. |
| interactive | tambah `xui-card-interactive` pada elemen `<a>` atau `<button>` | Seluruh card bisa diklik. |

## Ukuran

| Ukuran | Class | Jarak dalam |
| --- | --- | --- |
| sm | `xui-card-sm` | `--xui-space-5` (16px). Untuk daftar card yang rapat. |
| md | tanpa class tambahan | `--xui-space-6` (20px). |
| lg | `xui-card-lg` | `--xui-space-8` (32px). Untuk card utama seperti form login. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar `--xui-bg-surface`, garis `--xui-border`, bayangan `--xui-shadow-xs`. | Tidak perlu apa pun. |
| hover | Hanya varian interactive: garis `--xui-border-control`, bayangan `--xui-shadow-sm`. | Arahkan kursor. |
| focus | Hanya varian interactive: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian interactive: latar `--xui-bg-subtle`. | Sedang ditekan. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Isi diganti tiga garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Garis `--xui-danger-border` dan pesan di dalam Alert merah. | Class `xui-card-error` atau prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Button, Card } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Card
      title="Data pribadi"
      subtitle="Nama dan kontak yang tampil di profil."
      actions={<Button variant="secondary" size="sm">Ubah</Button>}
      footer={<span className="xui-text-muted fs-sm">Terakhir diubah 2 jam lalu</span>}
    >
      <p className="mb-0">Arbianto Mauday, Super Admin.</p>
    </Card>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | tidak ada | Judul di kepala card. |
| `subtitle` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `icon` | `string` | tidak ada | Nama ikon tanpa awalan `bi-`. Tampil di kotak kecil sebelum judul. |
| `collapsible` | `boolean` | `false` | Menambah tombol sembunyikan dan tampilkan isi. |
| `defaultCollapsed` | `boolean` | `false` | Isi tersembunyi saat pertama tampil. |
| `actions` | `ReactNode` | tidak ada | Tombol di sisi kanan kepala. |
| `footer` | `ReactNode` | tidak ada | Isi kaki card. |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | Jarak dalam. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti isi. |
| `disabled` | `boolean` | `false` | Meredupkan card. |
| `children` | `ReactNode` | tidak ada | Isi card. |

Atribut HTML lain, misalnya `id` dan `aria-label`, diteruskan ke elemen `<section>`.

## Aksesibilitas

- Keyboard: kartu biasa tidak menerima fokus. Card interactive menerima fokus dengan Tab dan dibuka dengan Enter. Tombol lipat di kepala kartu dibuka dan ditutup dengan Enter atau Spasi.
- Judul memakai `<h3>`. Sesuaikan tingkat judul dengan urutan judul halaman jika menulis HTML sendiri.
- Card interactive harus berupa satu `<a>` atau `<button>`. Jangan menaruh tombol lain di dalamnya.
- Saat loading, wadah diberi `aria-busy="true"` dan ada teks tersembunyi "Memuat".
- Pesan error memakai `role="alert"` supaya langsung dibacakan.

## Contoh benar dan salah

Benar: satu card untuk satu topik, dengan judul yang jelas.

```tsx
<Card title="Keamanan">Password terakhir diganti 30 hari lalu.</Card>
```

Salah: card di dalam card dan warna latar ditulis langsung.

<!-- salah:mulai -->
```html
<div class="card" style="background: #ffffff">
  <div class="card"><div class="card-body">Isi</div></div>
</div>
```
<!-- salah:selesai -->
