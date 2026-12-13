# Password Input

## Kegunaan

Password Input menerima password. Isinya tersembunyi, dan ada tombol bergambar mata untuk menampilkannya sebentar.

## Kapan dipakai

- Halaman login, ganti password, dan pembuatan akun.
- Data rahasia lain yang diketik pengguna, misalnya kunci API.

## Kapan tidak dipakai

- Teks biasa. Pakai Input.
- Kode sekali pakai (OTP). Pakai komponen OTP Bootstrap 6.

## Anatomi

1. Wadah field: `div.form-field.xui-field`.
2. Label: `label.form-label`.
3. Pembungkus: `div.xui-password`.
4. Kontrol: `input.form-control.xui-input.xui-password-input`. Atribut `type` berganti antara `password` dan `text`.
5. Tombol mata: `button.xui-password-toggle` dengan `aria-pressed`.
6. Teks bantuan (opsional): `div.form-text`. Pesan error (opsional): `div.invalid-feedback`.

## Varian

| Varian | Atribut | Kapan dipakai |
| --- | --- | --- |
| password saat ini | `autocomplete="current-password"` | Halaman login. |
| password baru | `autocomplete="new-password"` | Ganti password dan pendaftaran. |

## Ukuran

| Ukuran | Class | Tinggi |
| --- | --- | --- |
| sm | `form-control-sm` | `--xui-size-control-sm` (32px) |
| md | tanpa class tambahan | `--xui-size-control-md` (38px) |
| lg | `form-control-lg` | `--xui-size-control-lg` (44px). Dipakai di halaman login. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Isi tersembunyi sebagai titik. Ikon `bi-eye`. | Tidak perlu apa pun. |
| hover | Garis tepi `--xui-text-secondary`. Tombol mata berlatar `--xui-bg-muted`. | Arahkan kursor. |
| focus | Garis tepi `--xui-primary` dan cincin fokus. | Klik atau tekan Tab. |
| active | Isi terlihat. Ikon `bi-eye-slash`, `aria-pressed="true"`. | Klik tombol mata. |
| disabled | Latar `--xui-bg-muted`, tombol mata terkunci. | Atribut `disabled`. |
| loading | Spinner dan teks "Memeriksa" di bawah kontrol. | Prop `loading`. |
| error | Garis tepi `--xui-danger` dan pesan di bawah. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { useState } from 'react';
import { PasswordInput } from '@globalxtreme/dot-ui';

export function Contoh() {
  const [password, setPassword] = useState('');
  return (
    <PasswordInput
      label="Password"
      size="lg"
      required
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      error={password !== '' && password.length < 8 ? 'Password minimal 8 karakter.' : undefined}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri input, misalnya gembok. |
| `tinted` | `boolean` | `false` | Latar biru muda seperti di halaman login. |
| `labelAction` | `ReactNode` | tidak ada | Tautan di kanan label, misalnya "Lupa password?". |
| `autoComplete` | `string` | `'current-password'` | Isi `new-password` untuk password baru. |

Atribut `<input>` lain, misalnya `value`, `onChange`, `required`, dan `disabled`, diteruskan apa adanya.

## Aksesibilitas

- Keyboard: Tab untuk fokus ke kotak, lalu Tab sekali lagi ke tombol lihat sandi. Enter atau Spasi menampilkan atau menyembunyikan sandi.
- Tombol mata punya `aria-label` yang berganti: "Tampilkan password" atau "Sembunyikan password".
- `aria-pressed` memberi tahu apakah password sedang terlihat.
- Atribut `autocomplete` membantu pengelola password mengisi otomatis.
- Jangan mematikan fitur tempel (paste) pada kolom password.

## Contoh benar dan salah

Benar: syarat password ditulis sebagai teks bantuan.

```tsx
<PasswordInput label="Password baru" autoComplete="new-password" hint="Minimal 8 karakter, berisi huruf dan angka." />
```

Salah: tombol mata tanpa nama dan tanpa label.

<!-- salah:mulai -->
```html
<input type="password" placeholder="Password"><button><i class="bi bi-eye"></i></button>
```
<!-- salah:selesai -->
