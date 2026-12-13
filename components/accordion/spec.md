# Accordion

## Kegunaan

Accordion adalah daftar bagian yang bisa dibuka dan ditutup. Setiap bagian punya judul. Isi baru terlihat setelah judulnya diklik. Contohnya daftar pengaturan di System Settings.

## Kapan dipakai

- Banyak kelompok pengaturan yang tidak perlu terlihat sekaligus.
- Daftar pertanyaan dan jawaban.

## Kapan tidak dipakai

- Isi yang harus selalu terlihat. Pakai Card.
- Dua sampai lima panel setara yang sering dibuka bergantian. Pakai Tabs.
- Hanya satu bagian. Tampilkan isinya langsung.

## Anatomi

1. Wadah: `div.accordion.xui-accordion`.
2. Bagian: `details.accordion-item`. Atribut `open` membuatnya terbuka.
3. Judul: `summary.accordion-header` berisi teks, keterangan `span.xui-accordion-meta` (opsional), dan ikon panah `i.accordion-icon.xui-accordion-icon`.
4. Isi: `div.accordion-body`. Tambah `xui-accordion-body-flush` jika isinya Table.

Tambahan untuk bentuk kartu (halaman pengaturan):

1. Wadah: `div.accordion.xui-accordion.xui-accordion-cards`.
2. Baris: `div.xui-accordion-row`. Tambah `xui-accordion-row-actions` jika ada tombol aksi.
3. Judul: `span.xui-accordion-title`, lalu `span.xui-accordion-tags` berisi Badge.
4. Aksi: `div.xui-accordion-actions` berisi IconButton. Letaknya sesudah `details`, bukan di dalam `summary`, supaya tombol tidak ikut membuka bagian.
5. Judul kelompok: `div.xui-accordion-group` berisi titik `xui-accordion-group-dot`, nama, Badge jumlah, dan catatan `xui-accordion-group-note`.

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| bebas | tanpa atribut `name` | Beberapa bagian boleh terbuka bersamaan. |
| kartu | class `xui-accordion-cards`, atau prop `variant="cards"` | Daftar pengaturan. Setiap bagian punya kartu, Badge, dan tombol aksi. |
| eksklusif | atribut `name` yang sama pada semua `details`, atau prop `exclusive` | Membuka satu bagian menutup bagian lain. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Jarak dalam `--xui-space-5` dan `--xui-space-6`. Lebar mengikuti wadah. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Judul berlatar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Judul berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada judul. | Tekan Tab. |
| active | Terbuka. Ikon panah berputar dan isi terlihat. | Atribut `open`, klik judul, atau tekan Enter. |
| disabled | Judul `--xui-text-muted`, tidak bisa dibuka. | Class `xui-accordion-item-disabled` dan `aria-disabled="true"`. |
| loading | Isi diganti garis kerangka. | Prop `loading`. |
| error | Isi diganti Alert merah. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { Accordion } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Accordion
      exclusive
      items={[
        { id: 'role', title: 'Role dan hak akses', meta: '4 role', content: <p className="mb-0">Atur siapa yang boleh mengubah data.</p>, defaultOpen: true },
        { id: 'zona', title: 'Zona waktu', meta: 'WITA', content: <p className="mb-0">Dipakai untuk tenggat dan laporan.</p> },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | wajib | Daftar bagian. |
| `variant` | `'joined' \| 'cards'` | `'joined'` | Bentuk menyatu atau kartu terpisah. |
| `exclusive` | `boolean` | `false` | Hanya satu bagian terbuka. |
| `loading` | `boolean` | `false` | Kerangka di setiap isi. |
| `error` | `ReactNode` | tidak ada | Pesan error di setiap isi. |
| `onToggle` | `(id: string, open: boolean) => void` | tidak ada | Dipanggil saat bagian dibuka atau ditutup. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `AccordionItem`: `id: string`, `title: ReactNode`, `meta?: ReactNode`, `tags?: ReactNode`, `actions?: ReactNode`, `flush?: boolean`, `content: ReactNode`, `defaultOpen?: boolean`, `disabled?: boolean`. Kunci `tags` dan `actions` hanya tampil pada bentuk kartu.

## Aksesibilitas

- Elemen `<details>` dan `<summary>` bawaan browser sudah bisa dibuka dengan Enter dan Spasi, dan menyebut keadaan terbuka atau tertutup kepada pembaca layar.
- Tidak butuh JavaScript.
- Ikon panah diberi `aria-hidden="true"`.
- Fitur cari di halaman milik browser bisa membuka bagian yang berisi kata yang dicari.

## Contoh benar dan salah

Benar: judul pendek yang menyebut isi bagian.

```tsx
<Accordion items={[{ id: 'notif', title: 'Notifikasi email', content: <p className="mb-0">Pilih email yang ingin diterima.</p> }]} />
```

Salah: accordion Bootstrap 5 dengan atribut collapse.

<!-- salah:mulai -->
```html
<div class="accordion-item">
  <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#satu">Role</button>
  <div id="satu" class="accordion-collapse collapse">Isi</div>
</div>
```
<!-- salah:selesai -->
