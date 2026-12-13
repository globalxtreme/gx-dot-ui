# Input

## Kegunaan

Input menerima satu baris teks dari pengguna, misalnya nama, email, atau password. Label, teks bantuan, dan pesan error sudah menjadi satu paket.

## Kapan dipakai

- Teks pendek satu baris.
- Data bertipe khusus: `email`, `password`, `number`, `tel`, `date`.

## Kapan tidak dipakai

- Memilih dari daftar tetap. Pakai Select, Radio, atau Checkbox.
- Kotak pencarian dengan ikon. Pakai Search Input.
- Pilihan ya atau tidak. Pakai Switch atau Checkbox.

## Anatomi

1. Wadah: `div.form-field.xui-field`. Mengatur jarak antar bagian.
2. Label: `label.form-label`. Wajib ada.
3. Tanda wajib: bintang merah `xui-field-required` jika `required`.
4. Kontrol: `input.form-control.xui-input`.
5. Teks bantuan (opsional): `div.form-text`.
6. Pesan error (opsional): `div.invalid-feedback`.
7. Pembungkus ikon (opsional): `div.xui-input-group`. Dipakai hanya jika ada ikon kiri (`xui-input-icon-start`) atau ikon kanan (`xui-input-icon-end`).
8. Baris label (opsional): `div.xui-field-label-row`. Label di kiri, tautan kecil di kanan, misalnya "Lupa password?".

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `form-control xui-input` | Semua input teks. |
| readonly | atribut `readonly` | Nilai boleh disalin tetapi tidak boleh diubah. |
| tinted | tambahkan `xui-input-tinted` | Latar biru muda. Hanya untuk halaman login. |
| dengan ikon | bungkus dengan `xui-input-group` | Ikon orang, gembok, atau centang di dalam kotak. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px). Dipakai di halaman login. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Garis tepi `--xui-border-control`, latar `--xui-bg-surface`. | Tidak perlu apa pun. |
| hover | Garis tepi menjadi `--xui-border-strong`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin emas tipis di luarnya. | Klik atau tekan Tab. |
| active | Sama dengan focus. Kursor teks berkedip. | Sedang mengetik. |
| disabled | Latar `--xui-bg-muted`, teks tetap `--xui-text`, seperti kotak Email di halaman My profile. | Atribut `disabled`. |
| loading | Spinner kecil dan teks "Memeriksa" di bawah kontrol. `aria-busy="true"`. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan `--xui-danger-text` di bawah kontrol. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { Input } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [email, setEmail] = useState('');
  const salah = email !== '' && !email.includes('@');
  return (
    <Input
      label="Email"
      type="email"
      required
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      hint="Dipakai untuk masuk."
      error={salah ? 'Format email belum benar.' : undefined}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan di bawah kontrol. |
| `error` | `ReactNode` | tidak ada | Pesan error. Mengaktifkan state error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran kontrol. |
| `loading` | `boolean` | `false` | Menampilkan spinner. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan label secara visual saja. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri dalam kotak. |
| `iconEnd` | `ReactNode` | tidak ada | Ikon di kanan dalam kotak. |
| `tinted` | `boolean` | `false` | Latar biru muda seperti kotak isian halaman login. |
| `labelAction` | `ReactNode` | tidak ada | Elemen di kanan label, misalnya tautan. |
| `required` | `boolean` | `false` | Menambah bintang merah dan validasi wajib. |

Semua atribut `<input>` lain, misalnya `type`, `value`, `onChange`, `placeholder`, dan `disabled`, diteruskan apa adanya.

## Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak, lalu ketik. Shift+Tab kembali ke kontrol sebelumnya.
- Label terhubung ke kontrol lewat `for` dan `id`. Di React, `id` dibuat otomatis.
- Teks bantuan dan pesan error terhubung lewat `aria-describedby`.
- State error memakai `aria-invalid="true"`. Jangan hanya mengandalkan warna merah, selalu tulis pesannya.
- Placeholder bukan pengganti label.

## Contoh benar dan salah

Benar: label selalu ada, pesan error menjelaskan cara memperbaiki.

```tsx
<Input label="Username" error="Username sudah dipakai. Coba yang lain." />
```

Salah: tanpa label, hanya placeholder.

<!-- salah:mulai -->
```html
<input class="form-control" placeholder="Username">
```
<!-- salah:selesai -->
