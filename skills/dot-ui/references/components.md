<!-- HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build -->
# Indeks komponen DoT UI

DoT UI 0.9.0. Bootstrap 6.0.0-alpha.2.

Baca tabel ini dulu. Untuk detail satu komponen, buka `spec.md` di path komponen itu.

| Komponen | React | Status | Versi | Kategori | Kegunaan | Path |
| --- | --- | --- | --- | --- | --- | --- |
| Button | `<Button>` | stable | 1.1.1 | Aksi | Button memicu satu aksi, misalnya menyimpan form atau membuka dialog. Satu layar sebaiknya hanya punya satu tombol primary. | `components/button` |
| Input | `<Input>` | stable | 1.1.0 | Form | Input menerima satu baris teks dari pengguna, misalnya nama, email, atau password. Label, teks bantuan, dan pesan error sudah menjadi satu paket. | `components/input` |
| Select | `<Select>` | stable | 2.0.0 | Form | Select membiarkan pengguna memilih satu nilai dari daftar. Tampilannya mengikuti screenshot "50 rows": tombol pemicu dengan panah, lalu daftar pilihan dengan centang pada pilihan aktif. Daftarnya dibuka oleh Menu Bootstrap 6. | `components/select` |
| Checkbox | `<Checkbox>` | stable | 1.1.0 | Form | Checkbox dipakai untuk memilih nol, satu, atau beberapa pilihan sekaligus. Ia juga dipakai untuk satu persetujuan, misalnya "Saya setuju". | `components/checkbox` |
| Radio | `<Radio>` | stable | 1.0.1 | Form | Radio dipakai untuk memilih tepat satu dari beberapa pilihan. Semua pilihan terlihat sekaligus, jadi pengguna mudah membandingkan. | `components/radio` |
| Switch | `<Switch>` | stable | 1.1.1 | Form | Switch menyalakan atau mematikan satu pengaturan. Perubahannya langsung berlaku, tanpa tombol simpan. | `components/switch` |
| Card | `<Card>` | stable | 1.1.0 | Tampilan data | Card adalah wadah putih bergaris tepi. Card mengelompokkan isi yang saling berhubungan, misalnya satu bagian form atau satu ringkasan data. | `components/card` |
| Modal | `<Modal>` | stable | 1.0.0 | Overlay | Modal adalah jendela kecil yang muncul di atas halaman. Halaman di belakangnya digelapkan dan tidak bisa diklik sampai Modal ditutup. Di Bootstrap 6 komponen ini bernama Dialog dan memakai elemen HTML `<dialog>`. | `components/modal` |
| Table | `<Table>` | stable | 1.1.0 | Tampilan data | Table menampilkan banyak data dalam baris dan kolom supaya mudah dibandingkan. Contohnya daftar pengguna, daftar tiket, dan daftar tugas. | `components/table` |
| Badge | `<Badge>` | stable | 1.1.0 | Tampilan data | Badge adalah label kecil. Badge memberi tahu status sebuah data, misalnya "Selesai" atau "Terlambat", atau menampilkan jumlah, misalnya jumlah notifikasi. | `components/badge` |
| Alert | `<Alert>` | stable | 1.1.0 | Umpan balik | Alert adalah kotak pesan berwarna di dalam halaman. Alert memberi tahu hal penting yang berhubungan dengan isi di dekatnya, misalnya form gagal disimpan. | `components/alert` |
| Toast | `<Toast>` | stable | 1.0.0 | Umpan balik | Toast adalah pemberitahuan kecil yang muncul di sudut kanan bawah layar lalu hilang sendiri. Toast memberi tahu hasil sebuah aksi tanpa mengganggu pekerjaan pengguna. | `components/toast` |
| Tabs | `<Tabs>` | stable | 1.1.0 | Navigasi | Tabs membagi isi satu halaman menjadi beberapa panel. Hanya satu panel yang terlihat. Pengguna berpindah panel dengan mengklik nama tab. | `components/tabs` |
| Navbar | `<Navbar>` | stable | 1.1.0 | Navigasi | Navbar adalah bilah di bagian paling atas halaman. Navbar menampilkan nama aplikasi, tautan ke bagian utama, dan aksi umum seperti notifikasi dan profil. | `components/navbar` |
| Sidebar | `<Sidebar>` | stable | 1.1.1 | Navigasi | Sidebar adalah daftar menu tegak di sisi kiri halaman. Sidebar dipakai saat menu terlalu banyak untuk Navbar, atau saat menu dikelompokkan. | `components/sidebar` |
| Pagination | `<Pagination>` | stable | 2.0.0 | Navigasi | Pagination membagi daftar panjang menjadi beberapa halaman. Pengguna berpindah halaman dengan tombol nomor atau tombol panah. | `components/pagination` |
| Tooltip | `<Tooltip>` | stable | 1.0.0 | Overlay | Tooltip adalah keterangan kecil berlatar gelap. Tooltip muncul saat kursor diam di atas sebuah elemen atau saat elemen itu mendapat fokus keyboard. | `components/tooltip` |
| Empty State | `<EmptyState>` | stable | 1.0.0 | Umpan balik | Empty State mengisi ruang yang seharusnya berisi data, saat datanya belum ada. Empty State menjelaskan mengapa kosong dan apa yang bisa dilakukan berikutnya. | `components/empty-state` |
| Skeleton | `<Skeleton>` | stable | 1.0.0 | Umpan balik | Skeleton adalah kerangka abu-abu yang berdenyut. Skeleton menempati ruang isi yang sedang dimuat, supaya tata letak tidak melompat saat data datang. Komponen ini juga disebut Loading. | `components/skeleton` |
| Avatar | `<Avatar>` | stable | 1.1.0 | Tampilan data | Avatar menampilkan foto pengguna di dalam lingkaran. Jika foto tidak ada, Avatar menampilkan inisial nama. | `components/avatar` |
| Menu | `<Menu>` | stable | 1.0.0 | Overlay | Menu adalah daftar aksi yang muncul saat sebuah tombol diklik. Di Bootstrap 5 komponen ini bernama Dropdown. Di Bootstrap 6 namanya Menu. | `components/menu` |
| Drawer | `<Drawer>` | stable | 1.0.0 | Overlay | Drawer adalah panel yang masuk dari sisi layar dan menutupi sebagian halaman. Di Bootstrap 5 komponen ini bernama Offcanvas. Di Bootstrap 6 namanya Drawer dan memakai elemen HTML `<dialog>`. | `components/drawer` |
| Search Input | `<SearchInput>` | stable | 1.0.0 | Form | Search Input adalah kotak cari. Ada ikon kaca pembesar di kiri dan tombol hapus di kanan yang muncul setelah pengguna mengetik. | `components/search-input` |
| Password Input | `<PasswordInput>` | stable | 1.1.0 | Form | Password Input menerima password. Isinya tersembunyi, dan ada tombol bergambar mata untuk menampilkannya sebentar. | `components/password-input` |
| Chip Filter | `<ChipFilter>` | stable | 1.1.0 | Form | Chip Filter adalah deretan pil kecil yang bisa ditekan. Setiap pil menyalakan atau mematikan satu saringan data, misalnya status tiket. | `components/chip-filter` |
| Segmented Control | `<SegmentedControl>` | stable | 1.1.0 | Form | Segmented Control adalah bilah berisi dua sampai lima pilihan. Hanya satu pilihan yang aktif. Contohnya pengganti bahasa ID dan EN, atau rentang waktu 7 hari, 30 hari, dan 90 hari. | `components/segmented-control` |
| Stat Card | `<StatCard>` | stable | 2.0.0 | Tampilan data | Stat Card menampilkan satu angka penting dengan labelnya, misalnya "Tiket terbuka: 128". Stat Card juga bisa menunjukkan apakah angka itu naik atau turun. | `components/stat-card` |
| Page Hero | `<PageHero>` | stable | 2.0.0 | Navigasi | Page Hero adalah banner kepala halaman. Isinya label kecil, judul halaman, keterangan singkat, lalu tombol aksi di bawahnya. Bentuknya sama di setiap halaman pada screenshot: latar krem bergradasi, garis tepi tipis, dan ikon samar di pojok kanan bawah. | `components/page-hero` |
| Choice Card | `<ChoiceCard>` | stable | 1.1.0 | Form | Choice Card adalah pilihan tunggal berbentuk kartu. Setiap kartu punya ikon, judul, dan penjelasan. Contohnya memilih jenis board di dialog "Board baru". | `components/choice-card` |
| Accordion | `<Accordion>` | stable | 1.1.0 | Tampilan data | Accordion adalah daftar bagian yang bisa dibuka dan ditutup. Setiap bagian punya judul. Isi baru terlihat setelah judulnya diklik. Contohnya daftar pengaturan di System Settings. | `components/accordion` |
| Activity Feed | `<ActivityFeed>` | stable | 1.1.0 | Tampilan data | Activity Feed adalah daftar kejadian yang diurutkan menurut waktu, dari yang terbaru. Dipakai untuk log aktivitas dan daftar notifikasi. | `components/activity-feed` |
| Combobox | `<Combobox>` | stable | 2.0.0 | Form | Combobox adalah kotak pilih yang bisa diketik. Pengguna mengetik beberapa huruf, lalu daftar pilihan menyempit. Combobox memudahkan memilih satu dari banyak pilihan. | `components/combobox` |
| Date Range | `<DateRange>` | stable | 2.0.0 | Form | Date Range dipakai untuk memilih rentang tanggal: tanggal awal dan tanggal akhir. Contoh: periode laporan atau filter tanggal tiket. Kalendernya dibuat sendiri, bukan kalender bawaan browser, supaya tampilannya sama di semua browser dan sama dengan screenshot referensi. | `components/date-range` |
| Chart Card | `<ChartCard>` | stable | 1.0.0 | Tampilan data | Chart Card menampilkan grafik batang sederhana di dalam Card. Grafik dibuat dengan CSS, tanpa pustaka grafik. Setiap batang punya label dan angka yang bisa dibaca. | `components/chart-card` |
| Kanban | `<Kanban>` | stable | 1.0.0 | Tampilan data | Kanban adalah papan berisi beberapa kolom status, misalnya "Belum mulai", "Dikerjakan", dan "Selesai". Setiap tugas tampil sebagai kartu. Kartu dipindah ke kolom lain saat statusnya berubah. | `components/kanban` |
| Calendar | `<Calendar>` | stable | 1.0.0 | Tampilan data | Calendar menampilkan satu bulan dalam bentuk kotak-kotak tanggal. Acara atau tugas ditaruh di tanggalnya. Pengguna bisa pindah bulan, memilih tanggal, dan membuka acara. | `components/calendar` |
| Timeline | `<Timeline>` | stable | 1.0.0 | Tampilan data | Timeline menampilkan setiap tugas sebagai batang mendatar di atas garis waktu. Ujung kiri batang adalah tanggal mulai. Ujung kanan adalah tanggal selesai. Tampilan ini juga dikenal sebagai diagram Gantt. | `components/timeline` |
| Logo | `<Logo>` | stable | 1.0.0 | Brand | Logo menampilkan logo resmi GlobalXtreme. Ada dua bentuk: wordmark (tulisan "globalxtreme" lengkap dengan slogan) dan ikon (bulatan saja). Logo otomatis memakai versi gelap di mode terang dan versi terang di mode gelap. | `components/logo` |
| Profile Menu | `<ProfileMenu>` | stable | 1.0.0 | Navigasi | Profile Menu adalah tombol profil di ujung kanan Navbar beserta panel akun yang muncul saat tombol itu ditekan. Panelnya berisi identitas pengguna, dua ubin pintasan, daftar aksi akun, dan tombol keluar. Susunannya mengikuti screenshot menu profil. | `components/profile-menu` |
| Board Table | `<BoardTable>` | stable | 1.0.0 | Tampilan data | Board Table adalah tabel tugas yang dibagi per grup, misalnya "Hari ini" dan "Minggu ini". Setiap baris bisa digeser (drag and drop, artinya tekan, tahan, lalu pindahkan) ke urutan lain atau ke grup lain. Susunannya mengikuti screenshot board "Daily Task". | `components/board-table` |
| Breadcrumb | `<Breadcrumb>` | stable | 1.0.0 | Navigasi | Breadcrumb adalah jejak lokasi halaman. Isinya urutan halaman dari yang paling atas sampai halaman yang sedang dibuka, misalnya "Beranda > Manajemen > Pengguna". Pengguna bisa kembali ke halaman di atasnya dengan satu klik. | `components/breadcrumb` |
| Admin Layout | `<AdminLayout>` | stable | 1.0.1 | Navigasi | Admin Layout adalah kerangka siap pakai untuk aplikasi admin. Isinya menu samping setinggi layar dengan nama aplikasi di atasnya, bilah atas berisi judul halaman, jejak lokasi (Breadcrumb), isi halaman, dan kaki halaman. Pola ini mirip template admin populer seperti AdminLTE, tetapi seluruh tampilannya memakai komponen dan token DoT UI. | `components/admin-layout` |

## Ringkasan props

### Button (`<Button>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'subtle' \| 'ghost' \| 'danger' \| 'danger-outline' \| 'danger-ghost'` | `'primary'` | Gaya tombol. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran tombol. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `block` | `boolean` | `false` | Selebar wadahnya. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |
| `iconStart` | `ReactNode` | tidak ada | Ikon sebelum teks. |
| `iconEnd` | `ReactNode` | tidak ada | Ikon sesudah teks. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipe tombol HTML. |
| `children` | `ReactNode` | wajib | Label tombol. |

Semua atribut `<button>` lain, misalnya `onClick` dan `disabled`, diteruskan apa adanya.

Props `IconButton`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama tombol untuk pembaca layar. |
| `icon` | `ReactNode` | wajib | Nama ikon Bootstrap Icons tanpa awalan `bi-`, misalnya `"pencil"`. Boleh juga elemen ikon sendiri. |
| `tone` | `'neutral' \| 'danger' \| 'primary'` | `'neutral'` | Warna. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Bentuk. |
| `size` | `'sm' \| 'md'` | `'sm'` | 32px atau 38px. |
| `soft` | `boolean` | `false` | Garis tepi abu-abu tipis. |
| `ghost` | `boolean` | `false` | Tanpa garis tepi dan tanpa latar. |
| `loading` | `boolean` | `false` | Menampilkan spinner dan mencegah klik. |

### Input (`<Input>`, stable)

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

### Select (`<Select>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `SelectOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan nilai pilihan baru. |
| `placeholder` | `string` | tidak ada | Teks saat belum ada pilihan. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran kontrol. |
| `pill` | `boolean` | `false` | Bentuk pil untuk bilah filter. |
| `iconStart` | `ReactNode` | tidak ada | Ikon di kiri nilai. |
| `loading` | `boolean` | `false` | Menonaktifkan kontrol dan menampilkan spinner. |
| `disabled` | `boolean` | `false` | Menonaktifkan kontrol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan label secara visual saja. |
| `name` | `string` | tidak ada | Jika diisi, nilai ikut terkirim saat form dikirim. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SelectOption`: `value: string`, `label: string`, `meta?: string` (keterangan kecil di kanan), `disabled?: boolean`.

### Checkbox (`<Checkbox>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping kotak. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil di bawah label. |
| `hideLabel` | `boolean` | `false` | Label disembunyikan dari layar, tetap dibaca pembaca layar. Pakai di dalam tabel. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `indeterminate` | `boolean` | `false` | Tampilan setengah terpilih. |
| `loading` | `boolean` | `false` | Menonaktifkan kotak dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, `name`, dan `disabled`, diteruskan apa adanya.

### Radio (`<Radio>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Judul kelompok. |
| `name` | `string` | wajib | Nama field yang sama untuk semua pilihan. |
| `options` | `{ value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan kelompok. |
| `error` | `ReactNode` | tidak ada | Pesan error kelompok. |
| `disabled` | `boolean` | `false` | Menonaktifkan semua pilihan. |
| `loading` | `boolean` | `false` | Menonaktifkan semua pilihan dan menampilkan spinner. |
| `inline` | `boolean` | `false` | Menyusun pilihan ke samping. |
| `className` | `string` | tidak ada | Class tambahan. |

### Switch (`<Switch>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks di samping saklar. |
| `description` | `ReactNode` | tidak ada | Keterangan kecil. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Menonaktifkan saklar dan menampilkan spinner. |

Semua atribut `<input>` lain, misalnya `checked`, `onChange`, dan `disabled`, diteruskan apa adanya.

### Card (`<Card>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | tidak ada | Judul di kepala card. |
| `subtitle` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `icon` | `string` | tidak ada | Nama ikon tanpa awalan `bi-`. Tampil di kotak kecil sebelum judul. |
| `collapsible` | `boolean` | `false` | Menambah tombol sembunyikan dan tampilkan isi. |
| `defaultCollapsed` | `boolean` | `false` | Isi tersembunyi saat pertama tampil. |
| `actions` | `ReactNode` | tidak ada | Tombol di sisi kanan kepala. |
| `footer` | `ReactNode` | tidak ada | Isi kaki card. |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | Jarak dalam. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti isi. |
| `disabled` | `boolean` | `false` | Meredupkan card. |
| `children` | `ReactNode` | tidak ada | Isi card. |

Atribut HTML lain, misalnya `id` dan `aria-label`, diteruskan ke elemen `<section>`.

### Modal (`<Modal>`, stable)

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

### Table (`<Table>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `caption` | `string` | wajib | Judul tabel untuk pembaca layar. |
| `showCaption` | `boolean` | `false` | Menampilkan judul di atas tabel. |
| `columns` | `TableColumn<T>[]` | wajib | Daftar kolom. |
| `rows` | `T[]` | wajib | Data baris. |
| `rowKey` | `(row: T) => string` | wajib | Kunci unik baris. |
| `size` | `'sm' \| 'md'` | `'md'` | Kerapatan. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada data.'` | Isi saat data kosong. Bisa diisi Empty State. |
| `sort` | `TableSort` | tidak ada | Urutan saat ini. |
| `onSortChange` | `(sort: TableSort) => void` | tidak ada | Dipanggil saat kepala kolom diklik. |
| `onRowClick` | `(row: T) => void` | tidak ada | Membuat baris bisa diklik. |
| `selectedKey` | `string` | tidak ada | Kunci baris terpilih. |
| `isRowDisabled` | `(row: T) => boolean` | tidak ada | Baris redup. |
| `caution` | `boolean` | `false` | Kepala tabel merah muda. |
| `flush` | `boolean` | `false` | Tanpa garis tepi dan sudut. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Isi `TableColumn<T>`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `key` | `string` | wajib | Kunci kolom. |
| `header` | `ReactNode` | wajib | Teks kepala kolom. |
| `render` | `(row: T) => ReactNode` | tidak ada | Isi sel buatan sendiri. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Perataan. Angka memakai `end`. |
| `sortable` | `boolean` | `false` | Kolom bisa diurutkan. |
| `className` | `string` | tidak ada | Class tambahan pada sel kolom ini. |

Komponen ini tidak mengurutkan data sendiri. Urutkan data di kode pemanggil atau di server, lalu kirim hasilnya lewat `rows`.

### Badge (`<Badge>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'` | `'neutral'` | Makna warna. |
| `appearance` | `'subtle' \| 'solid' \| 'outline'` | `'subtle'` | Gaya tampilan. |
| `size` | `'md' \| 'lg'` | `'md'` | Ukuran. |
| `pill` | `boolean` | `false` | Sudut membulat penuh. |
| `dot` | `boolean` | `false` | Titik warna di depan teks. |
| `loading` | `boolean` | `false` | Menampilkan spinner. |
| `disabled` | `boolean` | `false` | Meredupkan badge. |
| `children` | `ReactNode` | wajib | Teks badge. |

### Alert (`<Alert>`, stable)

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

### Toast (`<Toast>`, stable)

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

### Tabs (`<Tabs>`, stable)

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

### Navbar (`<Navbar>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | tidak ada | Nama aplikasi. Boleh kosong jika `title` diisi. |
| `title` | `ReactNode` | tidak ada | Judul halaman di sebelah tombol menu. |
| `menuButton` | `'mobile' \| 'always'` | `'mobile'` | Kapan tombol menu tampil. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama. Jika diisi, `mark` diabaikan. |
| `mark` | `ReactNode` | tidak ada | Tanda huruf di dalam kotak kuning, untuk aplikasi tanpa logo. |
| `brandHref` | `string` | `'/'` | Tujuan klik merek. |
| `items` | `NavbarItem[]` | `[]` | Tautan utama. |
| `actions` | `ReactNode` | tidak ada | Isi sisi kanan. |
| `onMenuClick` | `() => void` | tidak ada | Memunculkan tombol menu di layar kecil. |
| `onNavigate` | `(item: NavbarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. |
| `sticky` | `boolean` | `false` | Menempel di atas. |
| `loading` | `boolean` | `false` | Garis proses. |
| `label` | `string` | `'Navigasi utama'` | Nama navigasi untuk pembaca layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `NavbarItem`: `id: string`, `label: ReactNode`, `href: string`, `active?: boolean`, `disabled?: boolean`.

### Sidebar (`<Sidebar>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama navigasi untuk pembaca layar. |
| `groups` | `SidebarGroup[]` | wajib | Kelompok menu. |
| `header` | `ReactNode` | tidak ada | Isi di atas daftar. |
| `footer` | `ReactNode` | tidak ada | Isi di bawah daftar. |
| `collapsed` | `boolean` | `false` | Varian rail. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `onNavigate` | `(item: SidebarItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat butir diklik. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SidebarGroup`: `id: string`, `heading?: string`, `items: SidebarItem[]`.

Isi `SidebarItem`: `id: string`, `label: string`, `href?: string`, `icon?: string`, `badge?: ReactNode`, `active?: boolean`, `disabled?: boolean`, `children?: SidebarItem[]`, `defaultOpen?: boolean`.

Butir yang punya `children` menjadi submenu. Submenu terbuka sendiri jika salah satu anaknya `active`. Di mode rail, butir induk menjadi tautan ke anak yang aktif atau anak pertama.

### Pagination (`<Pagination>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `page` | `number` | wajib | Halaman saat ini, mulai dari 1. |
| `pageCount` | `number` | wajib | Jumlah halaman. |
| `onChange` | `(page: number) => void` | wajib | Dipanggil dengan nomor halaman baru. |
| `siblingCount` | `number` | `1` | Jumlah nomor di kiri dan kanan halaman saat ini. |
| `summary` | `ReactNode` | tidak ada | Teks ringkasan. |
| `showPage` | `boolean` | `true` | Menampilkan teks "Halaman 2 / 24". |
| `previousLabel` | `string` | `'Sebelumnya'` | Teks tombol mundur. |
| `nextLabel` | `string` | `'Berikutnya'` | Teks tombol maju. |
| `label` | `string` | `'Halaman'` | Nama navigasi untuk pembaca layar. |
| `disabled` | `boolean` | `false` | Mengunci semua tombol. |
| `loading` | `boolean` | `false` | Spinner di ringkasan. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti ringkasan. |
| `className` | `string` | tidak ada | Class tambahan. |

### Tooltip (`<Tooltip>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `content` | `string` | wajib | Teks tooltip. |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Posisi. |
| `disabled` | `boolean` | `false` | Tooltip tidak muncul. |
| `children` | `ReactNode` | wajib | Elemen pemicu. |
| `className` | `string` | tidak ada | Class tambahan pada pembungkus. |

Komponen React membungkus pemicu dengan `span.xui-tooltip-anchor` lalu memasang class `Tooltip` dari paket `bootstrap`. Karena itu proyek pemakai wajib memasang `bootstrap` dan `@floating-ui/dom`.

### Empty State (`<EmptyState>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `title` | `ReactNode` | wajib | Kalimat utama. |
| `description` | `ReactNode` | tidak ada | Penjelasan. |
| `icon` | `string` | `'inbox'` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `actions` | `ReactNode` | tidak ada | Tombol tindak lanjut. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `tone` | `'neutral' \| 'error'` | `'neutral'` | Makna. |
| `loading` | `boolean` | `false` | Ikon menjadi spinner. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

### Skeleton (`<Skeleton>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circle' \| 'rect'` | `'text'` | Bentuk. |
| `lines` | `number` | `3` | Jumlah baris varian text. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran varian circle dan rect. |
| `label` | `string` | `'Memuat'` | Teks untuk pembaca layar. |
| `paused` | `boolean` | `false` | Menghentikan animasi. |
| `className` | `string` | tidak ada | Class tambahan. |

### Avatar (`<Avatar>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama lengkap. |
| `src` | `string` | tidak ada | Alamat foto. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | tidak ada | Titik status. |
| `loading` | `boolean` | `false` | Lingkaran kerangka. |
| `disabled` | `boolean` | `false` | Meredupkan. |
| `className` | `string` | tidak ada | Class tambahan. |

### Menu (`<Menu>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | wajib | Isi tombol pembuka. |
| `triggerLabel` | `string` | tidak ada | Nama tombol untuk pembaca layar. Wajib jika isinya hanya ikon. |
| `triggerClassName` | `string` | `'xui-button btn-outline theme-secondary'` | Class tombol pembuka. |
| `items` | `MenuItem[]` | wajib | Daftar butir. |
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end' \| 'right-start' \| 'left-start'` | `'bottom-start'` | Posisi menu. |
| `disabled` | `boolean` | `false` | Mengunci tombol pembuka. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `MenuItem`: `id: string`, `label: ReactNode`, `icon?: string`, `onSelect?: () => void`, `href?: string`, `danger?: boolean`, `disabled?: boolean`, `dividerBefore?: boolean`.

Komponen React memasang class `Menu` dari paket `bootstrap`. Posisi dihitung oleh Floating UI.

### Drawer (`<Drawer>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `open` | `boolean` | wajib | Drawer terbuka jika `true`. |
| `onClose` | `() => void` | wajib | Dipanggil saat pengguna menutup. |
| `title` | `ReactNode` | wajib | Judul. |
| `description` | `ReactNode` | tidak ada | Keterangan di bawah judul. |
| `placement` | `'start' \| 'end'` | `'end'` | Sisi muncul. |
| `size` | `'sm' \| 'md'` | `'md'` | Lebar. |
| `footer` | `ReactNode` | tidak ada | Tombol di kaki. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `dismissible` | `boolean` | `true` | Boleh ditutup dengan Esc dan klik di luar. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | tidak ada | Isi. |

Komponen React memakai fungsi bawaan browser `showModal()` dan `close()`. Tidak perlu JavaScript Bootstrap.

### Search Input (`<SearchInput>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Label untuk pembaca layar. |
| `showLabel` | `boolean` | `false` | Menampilkan label di atas kontrol. |
| `value` | `string` | wajib | Teks saat ini. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil dengan teks baru. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ukuran. |
| `loading` | `boolean` | `false` | Spinner di kanan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |

Atribut `<input>` lain, misalnya `placeholder` dan `disabled`, diteruskan apa adanya.

### Password Input (`<PasswordInput>`, stable)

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

### Chip Filter (`<ChipFilter>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `ChipFilterOption[]` | wajib | Daftar pilihan. |
| `value` | `string[]` | wajib | Nilai terpilih. |
| `onChange` | `(value: string[]) => void` | wajib | Dipanggil saat pilihan berubah. |
| `multiple` | `boolean` | `true` | Boleh memilih lebih dari satu. |
| `disabled` | `boolean` | `false` | Mengunci semua chip. |
| `loading` | `boolean` | `false` | Spinner dan mengunci chip. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChipFilterOption`: `value: string`, `label: ReactNode`, `count?: number`, `disabled?: boolean`.

### Segmented Control (`<SegmentedControl>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kelompok untuk pembaca layar. |
| `options` | `SegmentedOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `size` | `'sm' \| 'md'` | `'md'` | Ukuran. |
| `disabled` | `boolean` | `false` | Mengunci semua pilihan. |
| `loading` | `boolean` | `false` | Spinner dan mengunci pilihan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `SegmentedOption`: `value: string`, `label: ReactNode`, `icon?: string`, `disabled?: boolean`.

### Stat Card (`<StatCard>`, stable)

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

### Page Hero (`<PageHero>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | tidak ada | Label kecil di atas judul. |
| `title` | `ReactNode` | wajib | Judul halaman. |
| `description` | `ReactNode` | tidak ada | Keterangan. |
| `actions` | `ReactNode` | tidak ada | Tombol aksi di bawah keterangan. |
| `aside` | `ReactNode` | tidak ada | Isi kotak di pojok kanan atas. |
| `icon` | `string` | tidak ada | Nama ikon hiasan di pojok kanan bawah. |
| `headingLevel` | `'h1' \| 'h2' \| 'h3'` | `'h1'` untuk banner, `'h2'` untuk plain | Tingkat judul. |
| `variant` | `'banner' \| 'plain'` | `'banner'` | Gaya. |
| `loading` | `boolean` | `false` | Kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

### Choice Card (`<ChoiceCard>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Pertanyaan. Menjadi `legend`. |
| `hideLabel` | `boolean` | `false` | Menyembunyikan `legend` secara visual. |
| `options` | `ChoiceCardOption[]` | wajib | Daftar kartu. |
| `value` | `string` | wajib | Nilai terpilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berganti. |
| `columns` | `1 \| 2 \| 3` | `2` | Jumlah kolom. |
| `disabled` | `boolean` | `false` | Mengunci semua kartu. |
| `loading` | `boolean` | `false` | Tanda proses. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ChoiceCardOption`: `value: string`, `title: ReactNode`, `description?: ReactNode`, `icon?: string`, `disabled?: boolean`.

### Accordion (`<Accordion>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | wajib | Daftar bagian. |
| `variant` | `'joined' \| 'cards'` | `'joined'` | Bentuk menyatu atau kartu terpisah. |
| `exclusive` | `boolean` | `false` | Hanya satu bagian terbuka. |
| `loading` | `boolean` | `false` | Kerangka di setiap isi. |
| `error` | `ReactNode` | tidak ada | Pesan error di setiap isi. |
| `onToggle` | `(id: string, open: boolean) => void` | tidak ada | Dipanggil saat bagian dibuka atau ditutup. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `AccordionItem`: `id: string`, `title: ReactNode`, `meta?: ReactNode`, `tags?: ReactNode`, `actions?: ReactNode`, `flush?: boolean`, `content: ReactNode`, `defaultOpen?: boolean`, `disabled?: boolean`. Kunci `tags` dan `actions` hanya tampil pada bentuk kartu.

### Activity Feed (`<ActivityFeed>`, stable)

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

### Combobox (`<Combobox>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Teks label. |
| `options` | `ComboboxOption[]` | wajib | Daftar pilihan. |
| `value` | `string` | wajib | Nilai terpilih. String kosong berarti belum memilih. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat pilihan berubah. |
| `placeholder` | `string` | tidak ada | Teks di tombol saat belum ada pilihan. |
| `searchPlaceholder` | `string` | `'Cari'` | Teks abu-abu di kotak cari. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi tombol. |
| `inline` | `boolean` | `false` | Panel selalu terlihat. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam daftar. |
| `disabled` | `boolean` | `false` | Mematikan tombol. |
| `required` | `boolean` | `false` | Menandai wajib diisi. |
| `hideLabel` | `boolean` | `false` | Label hanya untuk pembaca layar. |
| `emptyText` | `string` | `'Tidak ada pilihan yang cocok.'` | Teks saat hasil kosong. |
| `onSearch` | `(query: string) => void` | tidak ada | Dipanggil saat teks berubah. Untuk mengambil pilihan dari server. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ComboboxOption`: `value: string`, `label: string`, `description?: string` (baris kecil di bawah label), `meta?: string` (keterangan di kanan), `group?: string` (judul kelompok), `disabled?: boolean`. Pilihan dengan `group` yang sama harus berurutan.

### Date Range (`<DateRange>`, stable)

Props `DateRange`:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `ReactNode` | wajib | Nama kelompok. |
| `value` | `DateRangeValue` | wajib | `{ start: string; end: string }`. Format `YYYY-MM-DD`. String kosong berarti belum dipilih. |
| `onChange` | `(value: DateRangeValue) => void` | wajib | Dipanggil setiap kali tanggal dipilih. |
| `min` | `string` | tidak ada | Tanggal paling awal yang boleh dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang boleh dipilih. |
| `startLabel` | `string` | `'Tanggal awal'` | Nama kotak awal untuk pembaca layar. |
| `endLabel` | `string` | `'Tanggal akhir'` | Nama kotak akhir untuk pembaca layar. |
| `placeholder` | `string` | `'Pilih tanggal'` | Teks kotak kosong. |
| `todayLabel` | `string` | `'Hari ini'` | Teks tombol di kaki kalender. |
| `hint` | `ReactNode` | tidak ada | Teks bantuan. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `size` | `'sm' \| 'md'` | `'md'` | Tinggi kotak. |
| `disabled` | `boolean` | `false` | Kedua kotak mati. |
| `loading` | `boolean` | `false` | Kedua kotak mati dan spinner tampil. |
| `required` | `boolean` | `false` | Tanda bintang di nama kelompok. |
| `hideLabel` | `boolean` | `false` | Nama kelompok disembunyikan dari layar. |
| `className` | `string` | tidak ada | Class tambahan. |

Props `DatePicker` sama dengan `DateRange`, kecuali:

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `value` | `string` | wajib | Satu tanggal, format `YYYY-MM-DD`. |
| `onChange` | `(value: string) => void` | wajib | Dipanggil saat tanggal dipilih. Kalender lalu tertutup. |

`DatePicker` tidak punya `startLabel` dan `endLabel`. Jika `label` bukan teks biasa, nama untuk pembaca layar menjadi "Tanggal".

Ekspor tambahan: `formatDateShort(iso: string): string` mengubah `2026-12-13` menjadi `13 Des 2026`.

### Chart Card (`<ChartCard>`, stable)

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

### Kanban (`<Kanban>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama papan untuk pembaca layar. |
| `columns` | `KanbanColumn[]` | wajib | Daftar kolom, dari kiri ke kanan. |
| `cards` | `KanbanCard[]` | wajib | Semua kartu. Kolomnya ditentukan `columnId`. |
| `onMove` | `(cardId: string, toColumnId: string) => void` | tidak ada | Dipanggil saat kartu dipindah. Jika kosong, papan baca saja. |
| `onCardClick` | `(card: KanbanCard) => void` | tidak ada | Dipanggil saat judul kartu diklik. |
| `loading` | `boolean` | `false` | Kartu kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `KanbanColumn`: `id: string`, `title: string`, `empty?: string`.

Isi `KanbanCard`: `id: string`, `columnId: string`, `title: string`, `description?: string`, `badge?: { text: string; tone?: BadgeTone }`, `assignee?: string`, `due?: string`, `disabled?: boolean`.

Urutan kartu di dalam kolom mengikuti urutan di `cards`. Komponen ini tidak menyimpan data. Simpan hasil pindah di `onMove`.

### Calendar (`<Calendar>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama kalender untuk pembaca layar. |
| `month` | `string` | wajib | Bulan yang ditampilkan, format `YYYY-MM`. |
| `onMonthChange` | `(month: string) => void` | wajib | Dipanggil saat pindah bulan. |
| `events` | `CalendarEvent[]` | `[]` | Daftar acara. |
| `selectedDate` | `string` | tidak ada | Tanggal terpilih, format `YYYY-MM-DD`. |
| `onSelectDate` | `(date: string) => void` | tidak ada | Dipanggil saat tanggal diklik. |
| `onEventClick` | `(event: CalendarEvent) => void` | tidak ada | Dipanggil saat acara diklik. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `min` | `string` | tidak ada | Tanggal paling awal yang bisa dipilih. |
| `max` | `string` | tidak ada | Tanggal paling akhir yang bisa dipilih. |
| `maxEvents` | `number` | `2` | Jumlah acara yang tampil per tanggal. |
| `weekStartsOn` | `0 \| 1` | `1` | Hari pertama: 1 Senin, 0 Minggu. |
| `loading` | `boolean` | `false` | Tanda memuat. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `CalendarEvent`: `id: string`, `date: string`, `title: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`.

### Timeline (`<Timeline>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama timeline untuk pembaca layar. |
| `start` | `string` | wajib | Tanggal paling kiri, format `YYYY-MM-DD`. |
| `end` | `string` | wajib | Tanggal paling kanan, format `YYYY-MM-DD`. |
| `items` | `TimelineItem[]` | wajib | Daftar tugas. |
| `scale` | `'week' \| 'month'` | `'week'` | Jarak garis tanggal. |
| `itemHeading` | `string` | `'Tugas'` | Judul kolom nama. |
| `today` | `string` | tanggal perangkat | Tanggal hari ini. |
| `loading` | `boolean` | `false` | Baris kerangka. |
| `error` | `ReactNode` | tidak ada | Pesan error. |
| `empty` | `ReactNode` | `'Belum ada tugas pada rentang ini.'` | Teks saat data kosong. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `TimelineItem`: `id: string`, `label: string`, `start: string`, `end: string`, `tone?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral'`, `href?: string`, `disabled?: boolean`.

Batang yang melewati batas rentang dipotong di tepi.

### Logo (`<Logo>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `variant` | `'wordmark' \| 'icon'` | `'wordmark'` | Bentuk logo. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tinggi logo. |
| `tone` | `'auto' \| 'on-light' \| 'on-dark'` | `'auto'` | Versi warna. |
| `label` | `string` | `'GlobalXtreme'` | Nama untuk pembaca layar. |
| `decorative` | `boolean` | `false` | Menyembunyikan logo dari pembaca layar. |
| `href` | `string` | tidak ada | Menjadikan logo sebuah tautan. |
| `disabled` | `boolean` | `false` | Meredupkan logo. |
| `loading` | `boolean` | `false` | Kotak kerangka. |
| `className` | `string` | tidak ada | Class tambahan. |

### Profile Menu (`<ProfileMenu>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `name` | `string` | wajib | Nama pengguna. |
| `role` | `string` | tidak ada | Peran di tombol profil. |
| `email` | `string` | tidak ada | Email di kepala panel. |
| `initials` | `string` | wajib | Inisial untuk avatar. |
| `avatarSrc` | `string` | tidak ada | Alamat foto. |
| `online` | `boolean` | `false` | Titik hijau di avatar kepala panel. |
| `tags` | `ProfileMenuTag[]` | `[]` | Pil kecil di bawah email. |
| `tiles` | `ProfileMenuEntry[]` | `[]` | Ubin besar. Paling banyak dua. |
| `items` | `ProfileMenuEntry[]` | `[]` | Butir daftar. |
| `onSignOut` | `() => void` | wajib | Dipanggil saat "Keluar" ditekan. |
| `signOutLabel` | `string` | `'Keluar'` | Teks tombol keluar. |
| `footerText` | `ReactNode` | tidak ada | Teks kecil di kanan bawah. |
| `disabled` | `boolean` | `false` | Mematikan tombol profil. |
| `loading` | `boolean` | `false` | Tanda memuat di dalam panel. |
| `error` | `ReactNode` | tidak ada | Pesan error di dalam panel. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `ProfileMenuEntry`: `id: string`, `title: string`, `description?: string`, `icon: string`, `tone?: 'neutral' | 'info' | 'accent' | 'success' | 'danger' | 'warning'`, `href?: string`, `onSelect?: () => void`, `disabled?: boolean`.

Isi `ProfileMenuTag`: `id: string`, `label: string`, `icon?: string`, `primary?: boolean`.

### Board Table (`<BoardTable>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `label` | `string` | wajib | Nama board untuk pembaca layar. |
| `columns` | `BoardColumn[]` | wajib | Kolom sesudah kolom tugas. |
| `groups` | `BoardGroup[]` | wajib | Daftar grup beserta barisnya. |
| `itemLabel` | `string` | `'Tugas'` | Judul kolom pertama. |
| `onMove` | `(rowId: string, toGroupId: string, toIndex: number) => void` | tidak ada | Dipanggil saat baris digeser. Tanpa prop ini baris tidak bisa digeser. |
| `onAddItem` | `(groupId: string) => void` | tidak ada | Memunculkan tombol tambah di setiap grup. |
| `addLabel` | `string` | `'Tambah tugas'` | Teks tombol tambah. |
| `renderGroupActions` | `(group: BoardGroup) => ReactNode` | tidak ada | Isi di kanan judul grup. |
| `selectedIds` | `string[]` | tidak ada | Id baris yang dipilih. |
| `onSelectedChange` | `(ids: string[]) => void` | tidak ada | Dipanggil saat pilihan berubah. Kolom centang tampil jika prop ini dan `selectedIds` diisi. |
| `emptyText` | `string` | `'Belum ada tugas di grup ini. Geser baris ke sini.'` | Teks grup kosong. |
| `loading` | `boolean` | `false` | Kerangka pengganti board. |
| `error` | `ReactNode` | tidak ada | Pesan error pengganti board. |
| `disabled` | `boolean` | `false` | Seluruh board mati. |
| `className` | `string` | tidak ada | Class tambahan. |

Isi `BoardColumn`: `id: string`, `label: string`, `icon?: string`.

Isi `BoardGroup`: `id: string`, `title: string`, `tone?: BoardTone`, `rows: BoardRow[]`, `summary?: Record<string, ReactNode>`, `defaultCollapsed?: boolean`.

Isi `BoardRow`: `id: string`, `name: string`, `comments?: number`, `cells: Record<string, BoardCellValue>`, `disabled?: boolean`.

Isi sel (`BoardCellValue`) boleh berupa `ReactNode` biasa, atau objek `BoardTag` berisi `label: string`, `tone: BoardTone`, `icon?: string` untuk sel berwarna. `BoardTone` adalah `'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`.

Batang ringkasan dihitung sendiri dari sel berwarna di setiap kolom. Untuk kolom lain, isi `summary` pada grup.

Ekspor tambahan dari file yang sama:

| Nama | Kegunaan |
| --- | --- |
| `moveBoardRow(groups, rowId, toGroupId, toIndex)` | Fungsi yang mengembalikan daftar grup baru sesudah satu baris dipindah. Pakai di dalam `onMove`. |
| `BoardPerson` | Lingkaran inisial. Prop: `name: string`. |
| `BoardDue` | Tanggal tenggat. Prop: `late?: boolean`, `children: ReactNode`. |

### Breadcrumb (`<Breadcrumb>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | wajib | Urutan halaman. Butir terakhir adalah halaman sekarang. |
| `label` | `string` | `'Lokasi halaman'` | Nama navigasi untuk pembaca layar. |
| `loading` | `boolean` | `false` | Menampilkan kerangka. |
| `onNavigate` | `(item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan diklik. Pakai untuk router sisi klien. |
| `className` | `string` | tidak ada | Class tambahan. |

Tipe `BreadcrumbItem`:

| Kunci | Tipe | Keterangan |
| --- | --- | --- |
| `label` | `string` | Teks butir. Wajib. |
| `href` | `string` | Tujuan tautan. Tidak perlu untuk butir terakhir. |
| `icon` | `string` | Nama ikon Bootstrap Icons tanpa awalan `bi-`. |
| `disabled` | `boolean` | Butir tidak bisa diklik. |

### Admin Layout (`<AdminLayout>`, stable)

| Prop | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | wajib | Nama aplikasi di atas menu. |
| `logo` | `ReactNode` | tidak ada | Logo di depan nama aplikasi. |
| `brandHref` | `string` | `'#/'` | Tujuan saat nama aplikasi diklik. |
| `title` | `ReactNode` | wajib | Judul halaman di bilah atas. |
| `breadcrumb` | `BreadcrumbItem[]` | tidak ada | Jejak lokasi. Kosongkan untuk menyembunyikan. |
| `menu` | `SidebarGroup[]` | wajib | Kelompok menu. Butir boleh punya `children`. |
| `menuLabel` | `string` | `'Menu utama'` | Nama menu untuk pembaca layar. |
| `actions` | `ReactNode` | tidak ada | Isi kanan bilah atas. |
| `footer` | `ReactNode` | tidak ada | Isi kiri kaki halaman. |
| `footerEnd` | `ReactNode` | tidak ada | Isi kanan kaki halaman. |
| `defaultCollapsed` | `boolean` | `false` | Menu ringkas saat pertama tampil. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | tidak ada | Dipanggil saat menu diringkas atau dilebarkan. |
| `loading` | `boolean` | `false` | Menu dan jejak lokasi menampilkan kerangka. |
| `menuError` | `ReactNode` | tidak ada | Pesan kesalahan menu. |
| `onNavigate` | `(href: string, event: MouseEvent<HTMLAnchorElement>) => void` | tidak ada | Dipanggil saat tautan menu atau jejak lokasi diklik. |
| `className` | `string` | tidak ada | Class tambahan. |
| `children` | `ReactNode` | wajib | Isi halaman, biasanya `main.xui-page`. |
