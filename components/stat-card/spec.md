# Stat Card

## Kegunaan

Stat Card menampilkan satu angka penting dengan labelnya, misalnya "Tiket terbuka: 128". Stat Card juga bisa menunjukkan apakah angka itu naik atau turun.

## Kapan dipakai

- Baris ringkasan di bagian atas dashboard.
- Dua sampai empat angka kunci yang perlu terlihat sekilas.

## Kapan tidak dipakai

- Banyak angka yang perlu dibandingkan. Pakai Table.
- Isi berupa teks atau form. Pakai Card.
- Lebih dari empat kartu dalam satu baris. Pilih angka yang paling penting.

## Anatomi

1. Wadah: `section.card.xui-card.xui-card-sm.xui-stat-card`.
2. Isi: `div.card-body` berisi kotak ikon di kiri, lalu `div.xui-stat-card-main`.
3. Label: `p.xui-stat-card-label`. Huruf besar kecil.
4. Nilai: `p.xui-stat-card-value`. Tebal dan berwarna menurut makna.
5. Kaki: `div.xui-stat-card-foot` berisi Badge perubahan dan keterangan.
6. Kotak ikon (opsional): `span.xui-stat-card-icon`. Ukuran 44px, sudut `--xui-radius-lg`.
7. Garis kemajuan (opsional): `div.xui-stat-card-progress` dengan `role="progressbar"`. Lebarnya diisi lewat `style="--_progress: 80%"`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| default | `xui-stat-card` | Angka baca saja. |
| interactive | elemen `<a>` ditambah `xui-card-interactive` | Kartu membuka halaman rincian. |
| danger | tambah `xui-stat-card-danger` | Angka yang buruk, misalnya tiket belum ditangani. |
| warning | tambah `xui-stat-card-warning` | Angka yang perlu perhatian, misalnya antrean baru. |
| success | tambah `xui-stat-card-success` | Angka yang baik, misalnya tiket selesai. |
| info | tambah `xui-stat-card-info` | Angka netral yang perlu dibedakan. |

Warna Badge perubahan mengikuti makna, bukan arah. Tiket terbuka yang naik memakai `theme-danger`. Tugas selesai yang naik memakai `theme-success`.

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Nilai `--xui-font-size-2xl` (24px), seperti kartu Operations snapshot di screenshot. Lebar mengikuti kolom grid. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Sama dengan Card ukuran sm. | Tidak perlu apa pun. |
| hover | Hanya varian interactive: garis dan bayangan lebih tegas. | Arahkan kursor. |
| focus | Hanya varian interactive: cincin fokus `--xui-focus-ring`. | Tekan Tab. |
| active | Hanya varian interactive: latar `--xui-bg-subtle`. | Sedang ditekan. |
| disabled | Redup dengan `--xui-opacity-disabled`. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Nilai diganti garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Nilai diganti tanda pisah, garis `--xui-danger-border`, pesan di kaki. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { StatCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <div className="row g-4">
      <div className="col-12 md:col-6">
        <StatCard label="Tiket terbuka" value="128" icon="inbox" trend={{ direction: 'up', text: '12%', tone: 'danger' }} helper="dibanding minggu lalu" />
      </div>
      <div className="col-12 md:col-6">
        <StatCard label="Selesai tepat waktu" value="94%" icon="check2-circle" trend={{ direction: 'up', text: '3%', tone: 'success' }} href="/laporan/sla" />
      </div>
    </div>
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama angka. |
| `value` | `ReactNode` | wajib | Nilai utama. |
| `trend` | `StatCardTrend` | tidak ada | Perubahan. |
| `helper` | `ReactNode` | tidak ada | Keterangan kecil. |
| `icon` | `string` | tidak ada | Nama ikon tanpa awalan `bi-`. |
| `tone` | `'primary' \| 'danger' \| 'warning' \| 'success' \| 'info'` | `'primary'` | Makna angka. Mewarnai kotak ikon dan angka. |
| `progress` | `number` | tidak ada | Garis kemajuan 0 sampai 100. |
| `progressLabel` | `string` | tidak ada | Nama garis kemajuan untuk pembaca layar. |
| `href` | `string` | tidak ada | Menjadikan kartu sebuah tautan. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `StatCardTrend`: `direction: 'up' | 'down' | 'flat'`, `text: string`, `tone?: 'success' | 'danger' | 'neutral'`.

## Aksesibilitas

- Keyboard: Stat card biasa tidak menerima fokus. Jika punya tautan, tautan dicapai dengan Tab dan dibuka dengan Enter.
- Arah perubahan punya teks tersembunyi "naik", "turun", atau "tetap". Panah dan warna saja tidak cukup.
- Ikon hiasan diberi `aria-hidden="true"`.
- Label ditulis sebelum nilai, sehingga pembaca layar menyebut "Tiket terbuka, 128".

## Contoh benar dan salah

Benar: label jelas dan warna perubahan mengikuti makna.

```tsx
<StatCard label="Tugas terlambat" value="7" trend={{ direction: 'down', text: '2', tone: 'success' }} />
```

Salah: angka tanpa label dan warna ditulis langsung.

<!-- salah:mulai -->
```html
<div class="card"><h1 style="color: #16a34a">128</h1></div>
```
<!-- salah:selesai -->
