# Chart Card

## Kegunaan

Chart Card menampilkan grafik batang sederhana di dalam Card. Grafik dibuat dengan CSS, tanpa pustaka grafik. Setiap batang punya label dan angka yang bisa dibaca.

## Kapan dipakai

- Membandingkan 2 sampai 8 nilai, misalnya jumlah tugas per status.
- Menunjukkan naik turun selama beberapa hari atau bulan (varian `columns`).

## Kapan tidak dipakai

- Satu angka saja. Pakai Stat Card.
- Lebih dari 8 nilai, atau angka yang perlu dibaca teliti. Pakai Table.
- Grafik garis, pai, atau grafik dengan sumbu dan tooltip. Pakai pustaka grafik pilihan tim di dalam Card, dengan warna dari token.

## Anatomi

1. Wadah: `section.card.xui-card.xui-chart-card`.
2. Kepala: `header.card-header` berisi judul `h3.xui-card-title`, subjudul, dan aksi.
3. Isi: `div.card-body.vstack.gap-4`.
4. Grafik: `ul.xui-chart`.
5. Satu batang: `li.xui-chart-item`. Panjang batang diatur lewat `style="--_bar: 50%"`.
6. Di dalam batang: `span.xui-chart-label`, `span.xui-chart-value`, dan `span.xui-chart-track` berisi `span.xui-chart-bar`.
7. Ringkasan (opsional): `p.xui-chart-summary`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| bars | `xui-chart` | Batang mendatar. Untuk membandingkan kategori. |
| columns | tambah `xui-chart-columns` | Batang berdiri. Untuk urutan waktu, paling banyak 12 batang. |

Warna batang:

| Warna | Class pada `li` | Arti |
| --- | --- | --- |
| primary | tanpa class tambahan | Netral, warna merek. |
| success | `theme-success` | Baik atau selesai. |
| danger | `theme-danger` | Buruk atau terlambat. |
| warning | `theme-warning` | Perlu perhatian. |
| info | `theme-info` | Informasi. |
| neutral | `theme-secondary` | Tidak aktif atau pembanding. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Tebal batang `--xui-space-3` (8px). Tinggi varian `columns` lima kali `--xui-size-control-md` (200px). Lebar mengikuti kolom grid. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Batang, label, dan angka. | Tidak perlu apa pun. |
| hover | Tidak ada perubahan pada batang. Tombol di kepala Card mengikuti state Button. | Arahkan kursor ke tombol. |
| focus | Batang tidak bisa difokus. Tombol di kepala Card menampilkan cincin fokus. | Tekan Tab. |
| active | Tidak ada. Batang bukan tombol. | Tidak berlaku. |
| disabled | Seluruh Card redup dengan `--xui-opacity-disabled`. | Class `xui-card-disabled` atau prop `disabled`. |
| loading | Grafik diganti tiga garis kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Garis Card `--xui-danger-border` dan Alert berisi pesan. | Class `xui-card-error` atau prop `error`. |

Jika `items` kosong, grafik diganti teks dari prop `empty`.

## Kode HTML

<!-- example:html -->

## Kode React

```tsx
import { ChartCard } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <ChartCard
      title="Tugas per status"
      subtitle="Board Daily Task, minggu ini."
      items={[
        { id: 'selesai', label: 'Selesai', value: 24, tone: 'success' },
        { id: 'dikerjakan', label: 'Dikerjakan', value: 12 },
        { id: 'belum', label: 'Belum mulai', value: 6, tone: 'neutral' },
        { id: 'terlambat', label: 'Terlambat', value: 3, tone: 'danger' },
      ]}
      summary="Total 45 tugas. 53% sudah selesai."
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Judul Card. |
| `subtitle` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `actions` | `ReactNode` | tidak ada | Kontrol di kanan judul. |
| `items` | `ChartItem[]` | wajib | Data batang. |
| `variant` | `'bars' \| 'columns'` | `'bars'` | Arah batang. |
| `max` | `number` | nilai terbesar | Nilai yang dianggap 100%. |
| `summary` | `ReactNode` | tidak ada | Kalimat ringkasan di bawah grafik. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada data.'` | Teks saat data kosong. |
| `disabled` | `boolean` | `false` | Meredupkan Card. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChartItem`: `id: string`, `label: string`, `value: number`, `valueText?: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`.

## Aksesibilitas

- Keyboard: Grafik tidak menerima fokus. Angka penting juga ditulis sebagai teks supaya terbaca tanpa melihat grafik. Kontrol di kepala kartu dicapai dengan Tab.
- Grafik adalah daftar (`ul`). Pembaca layar menyebut label lalu angkanya, misalnya "Selesai, 24".
- Batang diberi `aria-hidden="true"` karena angkanya sudah tertulis.
- Warna bukan satu-satunya pembeda. Setiap batang punya label teks.
- Tulis ringkasan satu kalimat di `summary` supaya inti grafik cepat ditangkap.
- Animasi batang dimatikan jika pengguna memilih "kurangi gerakan" di perangkatnya.

## Contoh benar dan salah

Benar: sedikit batang, label pendek, ada ringkasan.

```tsx
<ChartCard title="Tiket per kanal" items={[{ id: 'wa', label: 'WhatsApp', value: 64 }, { id: 'email', label: 'Email', value: 21 }]} summary="WhatsApp tiga kali lebih ramai dari email." />
```

Salah: batang tanpa label dan angka, warna ditulis langsung.

<!-- salah:mulai -->
```html
<div style="width: 120px; height: 8px; background: #16a34a"></div>
```
<!-- salah:selesai -->
