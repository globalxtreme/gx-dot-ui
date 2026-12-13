# Alert

## Kegunaan

Alert adalah kotak pesan berwarna di dalam halaman. Alert memberi tahu hal penting yang berhubungan dengan isi di dekatnya, misalnya form gagal disimpan.

## Kapan dipakai

- Hasil sebuah aksi yang harus tetap terlihat, misalnya daftar kesalahan form.
- Peringatan yang berlaku untuk seluruh halaman atau satu bagian.
- Informasi yang perlu dibaca sebelum melanjutkan.

## Kapan tidak dipakai

- Konfirmasi singkat yang boleh hilang sendiri, misalnya "Tersimpan". Pakai Toast.
- Kesalahan satu field. Pakai prop `error` pada Input atau Select.
- Meminta keputusan pengguna. Pakai Modal.

## Anatomi

1. Wadah: `div.alert.xui-alert` ditambah class `theme-*`.
2. Ikon: `i.bi.xui-alert-icon`. Ikon berbeda untuk setiap makna.
3. Isi: `div.xui-alert-content` berisi judul `p.xui-alert-title` (opsional), teks `div.xui-alert-text`, dan tombol `div.xui-alert-actions` (opsional).
4. Tombol tutup (opsional): `button.btn-close`.

Panel tindak lanjut (komponen `AlertPanel`):

1. Wadah: `section.xui-alert-panel`. Tambah `xui-alert-panel-warning` untuk warna peringatan.
2. Kepala: `div.xui-alert-panel-head` berisi judul `h3.xui-alert-panel-title` dan tombol `div.xui-alert-panel-actions`.
3. Isi: `div.xui-alert-panel-body`, biasanya Table dengan class `xui-table-caution`.

Zona bahaya (komponen `DangerZone`):

1. Wadah: `section.xui-danger-zone` dengan judul `h3.xui-danger-zone-title`.
2. Daftar: `div.xui-danger-zone-list`.
3. Aksi: `button.xui-danger-zone-action` berisi ikon `span.xui-danger-zone-icon`, nama `span.xui-danger-zone-name`, dan keterangan `span.xui-danger-zone-desc`. Aksi yang menghapus data memakai `xui-danger-zone-icon-danger` dan `xui-danger-zone-name-danger`.

## Varian

| Varian | Class | Ikon | Kapan dipakai |
| --- | --- | --- | --- |
| info | `theme-info` | `bi-info-circle-fill` | Informasi netral. |
| success | `theme-success` | `bi-check-circle-fill` | Aksi berhasil. |
| warning | `theme-warning` | `bi-exclamation-triangle-fill` | Perlu perhatian, belum gagal. |
| danger | `theme-danger` | `bi-x-octagon-fill` | Gagal atau berbahaya. |
| note | `xui-alert-note` | `bi-lightbulb` | Tips di dalam panduan. Kotak krem. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran saja. Lebar mengikuti wadah. Jarak dalam `--xui-space-4` dan `--xui-space-5`. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Latar tipis dan garis tepi sesuai `theme-*`. | Tidak perlu apa pun. |
| hover | Alert tidak berubah. Tombol tutup menjadi lebih jelas. | Arahkan kursor ke tombol tutup. |
| focus | Cincin fokus pada tombol tutup atau tombol aksi. | Tekan Tab. |
| active | Tombol tutup ditekan, alert hilang. | Klik tombol tutup. |
| disabled | Tidak ada. Alert yang tidak relevan dihapus dari halaman. | Jangan render alert. |
| loading | Ikon diganti spinner. `aria-busy="true"`. | Prop `loading`. |
| error | Varian danger dengan `role="alert"`. | Prop `tone="danger"`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Alert, Button } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [tampil, setTampil] = useState(true);
  if (!tampil) return null;
  return (
    <Alert
      tone="warning"
      title="3 tugas melewati tenggat"
      actions={<Button variant="secondary" size="sm">Lihat tugas</Button>}
      onDismiss={() => setTampil(false)}
    >
      Periksa tugas yang berisiko sebelum rapat mingguan.
    </Alert>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'note'` | `'info'` | Makna pesan. |
| `title` | `ReactNode` | tidak ada | Judul tebal. |
| `actions` | `ReactNode` | tidak ada | Tombol di bawah pesan. |
| `onDismiss` | `() => void` | tidak ada | Memunculkan tombol tutup. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `children` | `ReactNode` | tidak ada | Isi pesan. |

Props `AlertPanel`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Judul panel. |
| `icon` | `string` | `'bell'` | Nama ikon tanpa awalan `bi-`. |
| `tone` | `'danger' \| 'warning'` | `'danger'` | Warna garis dan judul. |
| `actions` | `ReactNode` | tidak ada | Tombol di kanan judul. |
| `children` | `ReactNode` | tidak ada | Isi panel. |
| `className` | `string` | tidak ada | Class tambahan. |

Props `DangerZone`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `'Zona bahaya'` | Judul kelompok. |
| `actions` | `DangerZoneAction[]` | wajib | Daftar aksi. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `DangerZoneAction`: `id: string`, `label: string`, `icon: string`, `description?: string`, `destructive?: boolean`, `disabled?: boolean`, `onClick?: () => void`.

Contoh pemakaian keduanya:

```tsx
import { AlertPanel, Button, DangerZone } from '@globalxtreme/dot-ui';

export function ContohPanel() {
  return (
    <>
      <AlertPanel title="1 Perlu tindak lanjut" actions={<Button variant="secondary" size="sm">Semua tindak lanjut</Button>}>
        <p className="p-4 mb-0">Tiket CS-20261212-0007 belum dibalas selama 2 jam.</p>
      </AlertPanel>
      <DangerZone
        actions={[
          { id: 'arsip', label: 'Arsipkan board', description: 'Sembunyikan dari daftar. Bisa dipulihkan.', icon: 'archive' },
          { id: 'hapus', label: 'Hapus board', description: 'Pindahkan ke tempat sampah.', icon: 'trash3', destructive: true },
        ]}
      />
    </>
  );
}
```

## Aksesibilitas

- Keyboard: Alert tidak menerima fokus. Tombol tutup dan tombol aksi di dalamnya dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian info dan success memakai `role="status"`. Pembaca layar membacakannya saat ada jeda.
- Varian warning dan danger memakai `role="alert"`. Pembaca layar membacakannya segera.
- Ikon diberi `aria-hidden="true"` karena maknanya sudah ada di teks.
- Tombol tutup punya `aria-label="Tutup pesan"`.

## Contoh benar dan salah

Benar: pesan menjelaskan apa yang terjadi dan apa yang harus dilakukan.

```tsx
<Alert tone="danger" title="Gagal menyimpan">Koneksi terputus. Coba lagi.</Alert>
```

Salah: class warna Bootstrap 5 dan pesan tanpa penjelasan.

<!-- salah:mulai -->
```html
<div class="alert alert-danger alert-dismissible">Error!</div>
```
<!-- salah:selesai -->
