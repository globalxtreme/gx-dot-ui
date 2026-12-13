# __Title__

## Kegunaan

__Title__ dipakai untuk satu tujuan yang jelas. Ganti kalimat ini dengan satu atau dua kalimat yang menjelaskan tujuannya.

## Kapan dipakai

- Tulis situasi pertama yang cocok untuk komponen ini.
- Tulis situasi kedua.

## Kapan tidak dipakai

- Tulis situasi yang tidak cocok, dan sebutkan komponen penggantinya.

## Anatomi

1. Wadah: elemen terluar dengan class `xui-__name__`.
2. Isi: konten di dalam wadah.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-__name__` | Tampilan bawaan. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Ukuran bawaan. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Tampilan awal. | Tidak perlu apa pun. |
| hover | Jelaskan perubahan saat kursor di atasnya, atau tulis "Tidak berlaku" beserta alasannya. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Jelaskan tampilan saat ditekan atau terpilih. | Klik atau tekan Enter. |
| disabled | Jelaskan tampilan nonaktif. | Atribut `disabled`. |
| loading | Jelaskan tampilan saat memuat. | Prop `loading`. |
| error | Jelaskan tampilan saat ada kesalahan. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { __Name__ } from '@globalxtreme/dot-ui';

export function Contoh() {
  return <__Name__>Isi</__Name__>;
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `children` | `ReactNode` | wajib | Isi komponen. |
| `className` | `string` | tidak ada | Class tambahan. |

## Aksesibilitas

- Keyboard: jelaskan tombol yang didukung.
- ARIA: jelaskan role dan atribut yang dipakai.

## Contoh benar dan salah

Benar: memakai komponen dan token.

```tsx
<__Name__>Isi</__Name__>
```

Salah: menulis gaya sendiri dengan warna hardcode.

<!-- salah:mulai -->
```tsx
<div style={{ background: 'yellow' }}>Isi</div>
```
<!-- salah:selesai -->
