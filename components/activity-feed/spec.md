# Activity Feed

## Kegunaan

Activity Feed adalah daftar kejadian yang diurutkan menurut waktu, dari yang terbaru. Dipakai untuk log aktivitas dan daftar notifikasi.

## Kapan dipakai

- Halaman Log aktivitas dan halaman Notifikasi.
- Popover notifikasi di Navbar.
- Riwayat perubahan satu tiket atau tugas.

## Kapan tidak dipakai

- Data dengan banyak kolom yang perlu diurutkan. Pakai Table.
- Pemberitahuan sesaat setelah aksi. Pakai Toast.
- Percakapan dua arah. Itu butuh komponen obrolan.

## Anatomi

Bentuk daftar (untuk notifikasi):

1. Daftar: `ol.xui-activity` dengan `aria-label`.
2. Butir: `li` berisi `a.xui-activity-item` (bisa diklik) atau `div.xui-activity-item`.
3. Lambang: Avatar berisi inisial pelaku, atau `span.xui-activity-icon` berisi ikon. Warna lambang diatur dengan `xui-activity-icon-danger`, `-warning`, `-success`, atau `-info`.
4. Isi: `span.xui-activity-body` berisi judul `span.xui-activity-title`, keterangan `span.xui-activity-text`, dan waktu `time.xui-activity-time`.
5. Pesan: `div.xui-activity-message` untuk keadaan kosong atau gagal.

Bentuk kartu (untuk log aktivitas):

1. Daftar: `ol.xui-activity.xui-activity-cards`.
2. Judul kelompok: `li.xui-activity-group`, misalnya tanggal.
3. Kartu: `li` berisi `article.xui-activity-card`.
4. Lambang kotak: `span.xui-activity-icon.xui-activity-icon-square`.
5. Kepala kartu: `div.xui-activity-card-head` berisi Badge jenis kejadian dan waktu.
6. Pelaku: `div.xui-activity-actor` berisi Avatar, nama `xui-activity-actor-name`, dan keterangan `xui-activity-actor-text`.
7. Rincian: `dl.xui-activity-details` berisi pasangan nama dan nilai.
8. Kode kejadian: `p.xui-activity-code`.

## Varian

| Varian | Class | Kapan dipakai |
| --- | --- | --- |
| daftar | `xui-activity` | Notifikasi. Butir dipisah garis. |
| kartu | tambah `xui-activity-cards` | Log aktivitas. Setiap kejadian punya kartu sendiri. |
| belum dibaca | tambah `xui-activity-item-unread` pada butir | Notifikasi baru. Latar `--xui-primary-subtle` dan garis emas di kiri. |

## Ukuran

| Ukuran | Class | Keterangan |
| --- | --- | --- |
| md | tanpa class tambahan | Satu ukuran. Lambang `--xui-size-avatar-md` (36px). Lebar mengikuti wadah. |

## State

| State | Tampilan | Cara memicu |
| --- | --- | --- |
| default | Butir dengan garis pemisah `--xui-border-subtle`. | Tidak perlu apa pun. |
| hover | Butir tautan berlatar `--xui-bg-subtle`. | Arahkan kursor. |
| focus | Cincin fokus `--xui-focus-ring` pada butir tautan. | Tekan Tab. |
| active | Butir belum dibaca: latar `--xui-primary-subtle`. | Class `xui-activity-item-unread` atau `unread: true`. |
| disabled | Redup dengan `--xui-opacity-disabled`, tidak bisa diklik. | Class `xui-activity-item-disabled` atau `disabled: true`. |
| loading | Tiga butir kerangka. `aria-busy="true"`. | Prop `loading`. |
| error | Pesan di tengah dengan `role="alert"`. | Prop `error`. |

## Kode HTML

<!-- example:html -->

## Kode React

Bentuk daftar untuk notifikasi:

```tsx
import { ActivityFeed, Card } from '@globalxtreme/dot-ui';

export function Contoh() {
  return (
    <Card title="Notifikasi">
      <ActivityFeed
        label="Notifikasi"
        items={[
          { id: 'n1', icon: 'exclamation-triangle', tone: 'danger', title: 'Ada 10 tugas terlambat', content: 'Tugas di board Daily Task sudah lewat tenggat.', time: '10 menit lalu', dateTime: '2026-12-13T09:30:00+08:00', unread: true, href: '/tugas' },
          { id: 'n2', icon: 'clock-history', tone: 'warning', title: 'Rilis Desember jatuh tempo besok', time: '2 jam lalu', href: '/tugas/97' },
        ]}
      />
    </Card>
  );
}
```

Bentuk kartu untuk log aktivitas:

```tsx
import { ActivityFeed } from '@globalxtreme/dot-ui';

export function ContohLog() {
  return (
    <ActivityFeed
      label="Log aktivitas"
      variant="cards"
      items={[
        {
          id: 'a1',
          group: 'Minggu, 13 Desember 2026',
          icon: 'box-arrow-in-right',
          tone: 'success',
          badge: 'Masuk',
          time: '09.30',
          dateTime: '2026-12-13T09:30:00+08:00',
          actor: 'Dewi Lestari',
          actorText: 'dewi@contoh.co.id',
          details: [{ label: 'Metode', value: 'kata sandi' }],
          code: 'auth.sign_in',
          codeText: '192.168.65.1',
        },
      ]}
    />
  );
}
```

## Props

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama daftar untuk pembaca layar. |
| `items` | `ActivityItem[]` | wajib | Daftar kejadian, terbaru di atas. |
| `variant` | `'list' \| 'cards'` | `'list'` | Bentuk daftar atau kartu. |
| `loading` | `boolean` | `false` | Butir kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada aktivitas.'` | Isi saat kosong. Bisa diisi Empty State. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ActivityItem`:

| Kunci | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `string` | Wajib. Penanda unik. |
| `time` | `string` | Wajib. Waktu yang ditampilkan. |
| `title` | `ReactNode` | Judul satu baris. |
| `content` | `ReactNode` | Kalimat kejadian atau keterangan di bawah judul. |
| `dateTime` | `string` | Waktu format ISO untuk atribut `datetime`. |
| `actor` | `string` | Nama pelaku. Inisialnya tampil di Avatar. |
| `actorText` | `string` | Keterangan pelaku, misalnya email. Bentuk kartu saja. |
| `icon` | `string` | Nama ikon tanpa awalan `bi-`. Default `bell`. |
| `tone` | `'neutral' \| 'danger' \| 'warning' \| 'success' \| 'info'` | Warna lambang dan Badge. |
| `unread` | `boolean` | Belum dibaca. Bentuk daftar saja. |
| `href` | `string` | Butir menjadi tautan. Bentuk daftar saja. |
| `disabled` | `boolean` | Butir redup. |
| `badge` | `string` | Label jenis kejadian. Bentuk kartu saja. |
| `details` | `{ label: string; value: ReactNode }[]` | Rincian. Bentuk kartu saja. |
| `code` | `string` | Kode kejadian. Bentuk kartu saja. |
| `codeText` | `string` | Teks sesudah kode, misalnya alamat IP. |
| `group` | `string` | Judul kelompok. Butir sekelompok harus berurutan. Bentuk kartu saja. |

## Aksesibilitas

- Keyboard: Butir aktivitas tidak menerima fokus. Tautan di dalam butir dicapai dengan Tab dan dibuka dengan Enter.
- Daftar memakai `<ol>` karena urutan waktunya bermakna.
- Waktu memakai elemen `<time>` dengan atribut `datetime`.
- Butir belum dibaca punya teks tersembunyi "Belum dibaca", bukan hanya warna latar.
- Lambang diberi `aria-hidden="true"` karena nama pelaku sudah ada di kalimat.

## Contoh benar dan salah

Benar: kalimat menyebut siapa, melakukan apa, dan pada apa.

```tsx
<ActivityFeed label="Log aktivitas" items={[{ id: 'a1', actor: 'Komang Adi', content: 'Komang Adi mengarsipkan board "Uji Coba".', time: 'Kemarin' }]} />
```

Salah: waktu tanpa elemen `time` dan penanda belum dibaca hanya dengan warna yang ditulis langsung.

<!-- salah:mulai -->
```html
<div style="background: #fff8e7">Tugas baru <small>10m</small></div>
```
<!-- salah:selesai -->
