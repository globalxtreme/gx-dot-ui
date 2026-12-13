# Modal

## Kegunaan

Modal adalah jendela kecil yang muncul di atas halaman. Halaman di belakangnya digelapkan dan tidak bisa diklik sampai Modal ditutup. Di Bootstrap 6 komponen ini bernama Dialog dan memakai elemen HTML `<dialog>`.

## Kapan dipakai

- Konfirmasi sebelum aksi yang tidak bisa dibatalkan, misalnya menghapus data.
- Form pendek, maksimal lima field, yang tidak perlu halaman sendiri.
- Pilihan yang harus dijawab sebelum melanjutkan.

## Kapan tidak dipakai

- Form panjang atau detail satu data. Pakai Drawer atau halaman sendiri.
- Pemberitahuan yang tidak butuh jawaban. Pakai Toast atau Alert.
- Modal yang membuka Modal lain. Gabungkan langkahnya dalam satu Modal.

## Anatomi

1. Wadah: `dialog.dialog.xui-modal`.
2. Kepala: `div.dialog-header` berisi judul `h2.dialog-title`, keterangan `p.xui-modal-description` (opsional), dan tombol tutup `button.btn-close`.
3. Isi: `div.dialog-body`.
4. Kaki (opsional): `div.dialog-footer`. Tombol utama berada paling kanan.
5. Latar gelap: dibuat otomatis oleh browser (`::backdrop`).

## Varian

| Varian | Cara membuat | Kapan dipakai |
| --- | --- | --- |
| default | `data-bs-toggle="dialog"` pada tombol pembuka | Bisa ditutup dengan Esc dan klik di luar. |
| static | tambah `data-bs-backdrop="static"` pada tombol pembuka, atau prop `dismissible={false}` | Pengguna wajib memilih salah satu tombol. |

## Ukuran

| Ukuran | Class | Lebar |
| --- | --- | --- |
| sm | `dialog-sm` | Mengikuti Bootstrap 6. Untuk konfirmasi. |
| md | tanpa class tambahan | `--xui-size-dialog` (512px) |
| lg | `dialog-lg` | Mengikuti Bootstrap 6. Untuk form dua kolom. |
| xl | `dialog-xl` | Mengikuti Bootstrap 6. Untuk tabel pilihan. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tertutup. Tidak terlihat. | Tidak perlu apa pun. |
| hover | Tombol di dalam Modal mengikuti state hover Button. | Arahkan kursor ke tombol. |
| focus | Saat dibuka, fokus pindah ke dalam Modal dan tidak bisa keluar dengan Tab. | Buka Modal. |
| active | Terbuka, latar halaman gelap. | `data-bs-toggle="dialog"` atau prop `open`. |
| disabled | Tombol pembuka memakai atribut `disabled`. Modal tidak bisa dibuka. | Atribut `disabled` pada tombol pembuka. |
| loading | Spinner dan teks "Memproses" di kaki. Tombol tutup terkunci. `aria-busy="true"`. | Prop `loading`. |
| error | Alert merah di atas isi. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Button, Input, Modal } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [buka, setBuka] = useState(false);
  const [nama, setNama] = useState('');
  return (
    <>
      <Button onClick={() => setBuka(true)}>Board baru</Button>
      <Modal
        open={buka}
        onClose={() => setBuka(false)}
        title="Board baru"
        description="Board mengelompokkan tugas satu tim."
        footer={
          <>
            <Button variant="secondary" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={() => setBuka(false)}>Buat board</Button>
          </>
        }
      >
        <Input label="Nama board" required value={nama} onChange={(event) => setNama(event.target.value)} />
      </Modal>
    </>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `open` | `boolean` | wajib | Modal terbuka jika `true`. |
| `onClose` | `() => void` | wajib | Dipanggil saat pengguna menutup. |
| `title` | `ReactNode` | wajib | Judul. |
| `description` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Lebar. |
| `footer` | `ReactNode` | tidak ada | Tombol di kaki. |
| `error` | `ReactNode` | tidak ada | Pesan error di atas isi. |
| `loading` | `boolean` | `false` | Tanda proses, mengunci tombol tutup. |
| `dismissible` | `boolean` | `true` | Boleh ditutup dengan Esc dan klik di luar. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | tidak ada | Isi. |

Komponen React memakai fungsi bawaan browser `showModal()` dan `close()` pada elemen `<dialog>`. Tidak perlu JavaScript Bootstrap.

## Aksesibilitas

- Elemen `<dialog>` yang dibuka sebagai Modal otomatis mengurung fokus dan mengembalikan fokus ke tombol pembuka saat ditutup.
- Judul terhubung lewat `aria-labelledby`. Keterangan terhubung lewat `aria-describedby`.
- Tombol Esc menutup Modal, kecuali varian static atau saat loading.
- Tombol tutup punya `aria-label="Tutup"`.
- Tombol yang paling aman, misalnya "Batal", ditulis lebih dulu sehingga mendapat fokus pertama.

## Contoh benar dan salah

Benar: judul berupa pertanyaan yang jelas dan tombol menyebut aksinya.

```tsx
<Modal open={buka} onClose={tutup} title="Hapus board ini?" footer={<Button variant="danger">Hapus</Button>}>
  Semua tugas di dalam board ikut terhapus.
</Modal>
```

Salah: struktur Modal Bootstrap 5.

<!-- salah:mulai -->
```html
<div class="modal fade" id="hapus">
  <div class="modal-dialog"><div class="modal-content">Yakin?</div></div>
</div>
```
<!-- salah:selesai -->
