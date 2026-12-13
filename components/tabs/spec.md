# Tabs

## Kegunaan

Tabs membagi isi satu halaman menjadi beberapa panel. Hanya satu panel yang terlihat. Pengguna berpindah panel dengan mengklik nama tab.

## Kapan dipakai

- Isi satu halaman punya beberapa bagian setara, misalnya "Umum", "Role", dan "Log aktivitas" di Pengaturan Sistem.
- Mengganti cara melihat data yang sama, misalnya Tabel dan Kanban.

## Kapan tidak dipakai

- Berpindah ke halaman lain. Pakai Navbar atau Sidebar.
- Langkah berurutan yang harus diselesaikan satu per satu. Pakai form bertahap.
- Lebih dari enam tab. Pakai Sidebar atau Select.

## Anatomi

1. Daftar tab: `ul.nav.xui-tabs` ditambah `nav-underline` atau `nav-pills`, dengan `role="tablist"`.
2. Butir: `li.nav-item` dengan `role="presentation"`.
3. Tab: `button.nav-link` dengan `role="tab"`. Tab aktif memakai class `active`.
4. Wadah panel: `div.tab-content.xui-tabs-panels`.
5. Panel: `div.tab-pane` dengan `role="tabpanel"`. Panel aktif memakai class `active`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| underline | `nav-underline` | Pilihan utama. Garis bawah `--xui-primary` pada tab aktif. |
| pills | `nav-pills` | Pengganti tampilan yang ringkas, seperti Tabel dan Kanban. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Teks `--xui-font-size-md` (14px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Teks `--xui-text-secondary`. | Tidak perlu apa pun. |
| hover | Teks `--xui-text`. Varian underline menampilkan garis bawah `--xui-border-strong`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab, lalu tombol panah. |
| active | Teks `--xui-text` tebal. Garis bawah `--xui-primary` atau latar `--xui-bg-surface`. | Class `active` dan `aria-selected="true"`. |
| disabled | Teks `--xui-text-muted`, tidak bisa diklik. | Atribut `disabled`. |
| loading | Panel aktif berisi garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Panel aktif berisi Alert merah. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Tabs } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [aktif, setAktif] = useState('umum');
  return (
    <Tabs
      label="Pengaturan sistem"
      value={aktif}
      onChange={setAktif}
      items={[
        { id: 'umum', label: 'Umum', content: <p>Nama perusahaan, zona waktu, dan bahasa.</p> },
        { id: 'role', label: 'Role', content: <p>Daftar role dan hak akses.</p> },
        { id: 'tagihan', label: 'Tagihan', content: <p>Belum tersedia.</p>, disabled: true },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok tab untuk pembaca layar. |
| `items` | `TabItem[]` | wajib | Daftar tab. |
| `value` | `string` | tidak ada | Tab aktif, jika dikendalikan dari luar. |
| `defaultValue` | `string` | tab pertama | Tab aktif pertama, jika tidak dikendalikan. |
| `onChange` | `(id: string) => void` | tidak ada | Dipanggil saat tab berganti. |
| `variant` | `'underline' \| 'pills'` | `'underline'` | Gaya. |
| `loading` | `boolean` | `false` | Kerangka di panel aktif. |
| `error` | `ReactNode` | tidak ada | Pesan error di panel aktif. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `TabItem`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `id` | `string` | wajib | Kunci unik. |
| `label` | `ReactNode` | wajib | Teks tab. |
| `content` | `ReactNode` | wajib | Isi panel. |
| `icon` | `ReactNode` | tidak ada | Ikon sebelum teks. |
| `badge` | `ReactNode` | tidak ada | Badge sesudah teks. |
| `disabled` | `boolean` | `false` | Tab tidak bisa dipilih. |

## Aksesibilitas

- Daftar tab memakai `role="tablist"` dan `aria-label`.
- Setiap tab memakai `role="tab"`, `aria-selected`, dan `aria-controls`. Setiap panel memakai `role="tabpanel"` dan `aria-labelledby`.
- Tombol Tab masuk ke tab aktif. Panah kiri dan kanan berpindah tab. Home ke tab pertama, End ke tab terakhir.
- Panel bisa menerima fokus (`tabindex="0"`) supaya isinya mudah dicapai dengan keyboard.

## Contoh benar dan salah

Benar: nama tab pendek dan setara.

```tsx
<Tabs label="Profil" items={[{ id: 'data', label: 'Data pribadi', content: <p>Isi</p> }, { id: 'aman', label: 'Keamanan', content: <p>Isi</p> }]} />
```

Salah: tab dipakai sebagai tautan ke halaman lain dan tanpa `role`.

<!-- salah:mulai -->
```html
<ul class="nav nav-tabs">
  <li class="nav-item"><a class="nav-link" href="/laporan">Laporan</a></li>
</ul>
```
<!-- salah:selesai -->
