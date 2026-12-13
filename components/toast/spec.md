# Toast

## Kegunaan

Toast adalah pemberitahuan kecil yang muncul di sudut kanan bawah layar lalu hilang sendiri. Toast memberi tahu hasil sebuah aksi tanpa mengganggu pekerjaan pengguna.

## Kapan dipakai

- Konfirmasi singkat setelah aksi, misalnya "Perubahan disimpan".
- Hasil proses di latar belakang, misalnya ekspor selesai.
- Aksi yang bisa dibatalkan, dengan tombol "Urungkan".

## Kapan tidak dipakai

- Pesan yang harus tetap terlihat sampai diperbaiki. Pakai Alert.
- Kesalahan pada field form. Pakai prop `error` pada kontrol form.
- Meminta keputusan. Pakai Modal.

## Anatomi

1. Wadah tumpukan: `div.toast-container.xui-toast-container.position-fixed.bottom-0.end-0.p-3`. Hanya satu per halaman.
2. Kotak: `div.toast.xui-toast`. Class `show` membuatnya terlihat.
3. Isi: `div.toast-body` berisi ikon `xui-toast-icon`, teks `xui-toast-content`, dan tombol tutup `btn-close`.
4. Judul: `p.xui-toast-title`. Keterangan (opsional): `div.xui-toast-text`.
5. Aksi (opsional): `div.xui-toast-action` berisi satu Button kecil.

## Varian

| Varian | Class | Ikon | Kapan dipakai |
| --- | --- | --- | --- |
| info | tanpa class tambahan | `bi-info-circle-fill` | Informasi netral. |
| success | `xui-toast-success` | `bi-check-circle-fill` | Aksi berhasil. |
| warning | `xui-toast-warning` | `bi-exclamation-triangle-fill` | Perlu perhatian. |
| danger | `xui-toast-danger` | `bi-x-octagon-fill` | Aksi gagal. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lebar maksimal `--xui-size-form` (416px). |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tersembunyi. | Tidak perlu apa pun. |
| hover | Tombol tutup dan tombol aksi mengikuti state hover masing-masing. | Arahkan kursor. |
| focus | Cincin fokus pada tombol tutup atau tombol aksi. Toast tidak merebut fokus saat muncul. | Tekan Tab. |
| active | Terlihat dengan class `show`, lalu hilang setelah 5 detik. | `toast.show({ title: 'Tersimpan' })` di React, atau `Toast.getOrCreateInstance(elemen).show()` di HTML. |
| disabled | Tidak ada. Toast yang tidak perlu tidak ditampilkan. | Jangan panggil `show`. |
| loading | Ikon diganti spinner. `aria-busy="true"`. Beri `duration: 0` supaya tidak hilang sebelum proses selesai. | Opsi `loading`. |
| error | Varian danger dengan `role="alert"`. | Opsi `tone: 'danger'`. |

## Kode HTML

Contoh di bawah menampilkan toast dalam keadaan terlihat supaya mudah dipelajari.

<!-- example:html -->

Di halaman sungguhan, taruh toast tanpa class `show` di dalam wadah tumpukan. Lalu tampilkan dengan JavaScript Bootstrap 6:

```html
<div class="toast-container xui-toast-container position-fixed bottom-0 end-0 p-3">
  <div class="toast xui-toast xui-toast-success" id="toastTersimpan" role="status" aria-atomic="true">
    <div class="toast-body">
      <i class="bi bi-check-circle-fill xui-toast-icon" aria-hidden="true"></i>
      <div class="xui-toast-content"><p class="xui-toast-title">Perubahan disimpan</p></div>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Tutup pemberitahuan"></button>
    </div>
  </div>
</div>
<script type="module">
  import { Toast } from 'https://cdn.jsdelivr.net/npm/bootstrap@{{bootstrap}}/dist/js/bootstrap.bundle.min.js';
  Toast.getOrCreateInstance(document.getElementById('toastTersimpan')).show();
</script>
```

## Kode React

```tsx
import { Button, ToastProvider, useToast } from '@globalxtreme/dot-ui';

function TombolSimpan() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.show({ tone: 'success', title: 'Perubahan disimpan' })}>
      Simpan
    </Button>
  );
}

export function Contoh() {
  return (
    <ToastProvider>
      <TombolSimpan />
    </ToastProvider>
  );
}
```

## Props

Opsi `toast.show(options)`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Makna pesan. |
| `title` | `ReactNode` | wajib | Kalimat utama. |
| `message` | `ReactNode` | tidak ada | Keterangan tambahan. |
| `action` | `ReactNode` | tidak ada | Satu tombol tindak lanjut. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `duration` | `number` | `5000` | Lama tampil dalam milidetik. `0` berarti tetap tampil. |

`toast.show` mengembalikan `id` bertipe `string`. Tutup lebih awal dengan `toast.dismiss(id)`.

`ToastProvider` menerima `children: ReactNode`. Pasang satu kali di akar aplikasi.

Komponen `Toast` (satu kotak, tanpa pewaktu) menerima `tone`, `title`, `children`, `action`, `onClose: () => void`, `loading`, dan `className`.

## Aksesibilitas

- Keyboard: Toast tidak merebut fokus. Tombol tutup dicapai dengan Tab dan ditekan dengan Enter atau Spasi.
- Varian info dan success memakai `role="status"`. Varian warning dan danger memakai `role="alert"`.
- `aria-atomic="true"` membuat pembaca layar membacakan seluruh isi toast.
- Toast tidak boleh menjadi satu-satunya tempat informasi penting, karena bisa hilang sebelum terbaca.
- Lama tampil minimal 5 detik. Tambah waktunya jika teks panjang atau ada tombol aksi.
- Tombol tutup punya `aria-label="Tutup pemberitahuan"`.

## Contoh benar dan salah

Benar: kalimat pendek yang menyebut hasilnya.

```tsx
toast.show({ tone: 'success', title: 'Tiket ditutup', action: <Button variant="ghost" size="sm">Urungkan</Button> });
```

Salah: pesan error form yang panjang dimasukkan ke toast, sehingga hilang sebelum sempat diperbaiki.

<!-- salah:mulai -->
```tsx
toast.show({ tone: 'danger', title: 'Email salah, password kurang dari 8 karakter, nomor telepon kosong', duration: 2000 });
```
<!-- salah:selesai -->
