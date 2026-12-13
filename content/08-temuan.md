# Temuan Inkonsistensi

Inkonsistensi berarti dua sumber menyebut nilai yang berbeda untuk hal yang sama. Aturan awalnya: jika dokumen merek (PPT) dan screenshot berbeda, PPT yang diikuti.

Sejak versi 0.6.0 ada satu pengecualian atas permintaan pemilik proyek: tampilan komponen dan halaman harus sama dengan screenshot referensi. Karena itu warna tombol, garis tepi, sudut, dan tinggi kontrol sekarang mengikuti screenshot. PPT tetap menjadi sumber untuk logo, warna merek di gradasi, huruf, dan nada bahasa.

| No | Temuan | Menurut PPT | Menurut screenshot | Keputusan |
| --- | --- | --- | --- | --- |
| 1 | Warna kuning utama | `#F9C900` | Tombol utama emas `#EDC75B` | Ikut screenshot untuk tombol dan elemen aktif: `--xui-primary` bernilai `#EDC75B`. Kuning PPT `#F9C900` tetap ada sebagai `--xui-color-yellow-500` dan dipakai di logo. Perlu dikonfirmasi ke tim merek. |
| 2 | Kode warna kuning di dalam PPT sendiri | Ditulis `#F9C900`, tetapi nilai RGB di sebelahnya (248, 204, 19) sama dengan `#F8CC13` | Tidak ada | Ikut kode hex `#F9C900`, karena itu yang ditulis sebagai kode warna. Perlu dikonfirmasi ke tim merek. |
| 3 | Huruf | Neue Haas Grotesk Display dan Nimbus Sans | Project Connect memakai huruf mirip Manrope. GX CS Connect memakai huruf mirip Inter. | Ikut PPT. Manrope dan Inter menjadi cadangan di dalam token huruf. |
| 4 | Dua aplikasi memakai huruf berbeda | Satu pasang huruf | Dua huruf berbeda | Disatukan. Semua aplikasi memakai token huruf yang sama. |
| 5 | Warna teks di atas emas | Putih dan hitam sama-sama warna merek | Tombol emas dengan teks gelap | Teks gelap. Putih di atas emas gagal WCAG AA. |
| 6 | Radius sudut input dan tombol | Tidak disebut | 8px | Ikut screenshot. `--xui-radius-md` bernilai 8px. |
| 7 | Tinggi tombol dan input | Tidak disebut | 44px di halaman login, 36 sampai 38px di halaman lain | Dua ukuran resmi: `md` 38px dan `lg` 44px. Login memakai `lg`. |
| 8 | Lebar sidebar | Tidak disebut | Sekitar 325px | Dibulatkan menjadi `--xui-size-sidebar` (320px) supaya masuk kelipatan 8. |
| 9 | Warna teks abu-abu | Tidak disebut | `#64758B` di atas latar `#F6F8FC` | Digelapkan menjadi `#5A6B82` (`--xui-text-muted`). Nilai asli hanya 4,43 banding 1, sedikit di bawah batas 4,5. |
| 10 | Garis tepi input | Tidak disebut | Abu-abu muda, sama terangnya dengan garis kartu | Ikut screenshot. `--xui-border-control` memakai abu-abu muda. Kontrasnya di bawah 3 banding 1 yang diminta WCAG 1.4.11 untuk batas kontrol. Sebagai gantinya, setiap kontrol punya latar putih di atas latar halaman abu-abu, dan cincin fokus emas yang jelas. Tim perlu memutuskan apakah ini cukup. |
| 11 | Latar halaman dua aplikasi | Tidak disebut | Project Connect `#F6F8FC`, CS Connect `#F1F3F7` | Disatukan memakai nilai Project Connect. |
| 12 | Warna label kecil (eyebrow) dua aplikasi | Tidak disebut | Project Connect `#835C1C`, CS Connect `#A9632B` | Disatukan memakai `#835C1C` (`--xui-primary-text`). |
| 13 | Susunan halaman login | Tidak disebut | Form di kiri, panel gelap bersudut bulat di kanan | Ikut screenshot. Versi sebelumnya menaruh panel di kiri. |

Nilai yang diukur ulang dari screenshot pada versi 0.6.0:

| Bagian | Nilai terukur | Token |
| --- | --- | --- |
| Tombol utama | `#EDC75B` | `--xui-primary` |
| Garis kartu dan tabel | `#E8EAF0` | `--xui-border` |
| Kepala halaman (hero) | Gradasi `#FFFCF6` ke `#FDF3DA`, garis `#F5ECD3`, tinggi sekitar 180px | `--xui-gradient-hero`, `--xui-primary-border-subtle`, `--xui-size-hero` |
| Baris tabel | Tinggi 57px | `--xui-size-row` |
| Avatar | 36px, latar `#F2E6AD` | `--xui-size-avatar-md`, `--xui-primary-soft` |
| Pilihan terpilih di Select | Latar `#FAEDC0`, teks `#835C1C` | `--xui-primary-muted`, `--xui-primary-text` |
| Choice Card terpilih | Latar `#FDF6DC`, garis `#D0AC46` | `--xui-primary-subtle`, `--xui-primary-border` |
| Chip aktif | Latar `#EFF2FE`, teks `#4138C2` | `--xui-accent-subtle`, `--xui-accent-text` |
| Lebar menu profil | 287px, dibulatkan ke 288px | `--xui-size-menu` |
| Kalender Date Range | Kepala gradasi krem `#FFF6DC` ke putih, hari ini lingkaran `#FFFAE9` dengan angka emas tebal, tanggal luar bulan abu-abu, kaki `#F7F9FB`, minggu mulai Senin | `--xui-primary-subtle`, `--xui-primary-text`, `--xui-text-muted`, `--xui-bg-subtle` |

# Bagian screenshot yang belum menjadi komponen

Semua bagian di 18 screenshot referensi sekarang punya komponen atau pola. Tabel ini mencatat bagian yang sengaja tidak dijadikan komponen tersendiri, dan satu perilaku yang belum dibuat.

| Bagian di screenshot | Status | Yang dipakai |
| --- | --- | --- |
| Sel board yang bisa diedit langsung | Belum dibuat. Butuh keputusan tim soal cara simpan dan validasi per sel. | Board Table untuk tampilan dan geser baris. Edit lewat Modal atau Drawer. |
| Kolom board "Waktu" (tombol putar), "Referensi", dan "Teks" | Tidak punya tampilan khusus. | Isi sel Board Table boleh berupa elemen apa pun, misalnya IconButton atau tautan. |
| Hiasan orbit di panel login | Disederhanakan. | Kartu kecil `xui-auth-art-card`. Gambar aslinya butuh file ilustrasi dari tim desain. |
| Zona berbahaya | Bagian dari komponen Alert. | `DangerZone`. |
| Panel tindak lanjut | Bagian dari komponen Alert. | `AlertPanel`. |
| Kotak catatan krem | Bagian dari komponen Alert. | Alert dengan `tone="note"`. |
| Tombol ikon | Bagian dari komponen Button. | `IconButton`. |
| Pil status | Bagian dari komponen Badge. | Badge dengan `pill`, `dot`, atau class `xui-badge-caps`. |
| Daftar notifikasi dan log aktivitas | Satu komponen dengan dua bentuk. | Activity Feed `variant="list"` dan `variant="cards"`. |

Batas komponen yang sudah dibuat:

| Komponen | Batas | Jika butuh lebih |
| --- | --- | --- |
| Board Table | Baris bisa digeser antar grup dan antar urutan. Kolom tidak bisa digeser, dilebarkan, atau ditambah dari tampilan. Sel tidak bisa diedit langsung. | Atur kolom lewat prop `columns`. |
| Select | Daftar pilihan dibuat sendiri, bukan elemen `select` bawaan browser. Di ponsel tidak memunculkan pemilih bawaan. | Tidak ada. |
| Kanban | Kartu pindah antar kolom. Urutan kartu di dalam satu kolom tidak bisa diubah dengan seret. | Atur urutan lewat data `cards`. |
| Chart Card | Hanya grafik batang. Tidak ada grafik garis, pai, sumbu, atau tooltip. | Pakai pustaka grafik pilihan tim di dalam Card, dengan warna dari token. |
| Calendar | Hanya tampilan bulan. Tidak ada tampilan minggu atau hari. | Usulkan lewat alur "Menambah komponen baru". |
| Timeline | Batang tidak bisa digeser atau ditarik untuk mengubah tanggal. | Ubah tanggal lewat form. |
| Date Range | Satu panel kalender berisi satu bulan. Tidak ada tampilan dua bulan berdampingan. | Tekan panah bulan, atau Page Up dan Page Down. |

Untuk menambah komponen, ikuti alur "Menambah komponen baru" di `CONTRIBUTING.md`.

# Selisih contoh halaman dengan screenshot

Hasil audit 0.7.1. Contoh halaman sengaja lebih pendek dari screenshot supaya mudah dibaca. Susunan, warna, dan ukurannya sama. Selisih yang masih ada:

| Halaman | Selisih | Alasan |
| --- | --- | --- |
| Semua halaman | Jumlah baris, kartu, dan butir lebih sedikit. | Contoh cukup menunjukkan pola. Data asli datang dari API. |
| Semua halaman | Teks Bahasa Indonesia. | Ketetapan 20. |
| Analitik | Screenshot punya 6 kartu angka dan tombol mata serta perbesar di kepala kartu. Contoh punya 3 kartu dan tombol lipat. | Pola kartunya sama. Tambah kartu dan tombol lewat prop `actions` di Card. |
| Analitik | Spanduk di screenshot punya cahaya emas bulat di kanan atas. Contoh memakai gradasi lurus. | Cahaya bulat butuh nilai posisi dan ukuran yang tidak bisa diukur pasti dari screenshot. |
| Kotak masuk tiket | Di screenshot, pilihan rentang tanggal dan kotak cari ada di dua kartu terpisah. Contoh menggabungkannya di satu kartu. | Satu kartu lebih ringkas. Pisahkan jika halaman butuh. |
| Kotak masuk tiket | Kolom tiket di screenshot berisi banyak label (wilayah, bahasa, VIP). Contoh hanya berisi kode tiket dan pelanggan. | Label tambahan memakai Badge, polanya sama. |
| Notifikasi | Contoh memberi latar krem pada butir yang belum dibaca. Screenshot tidak menunjukkan butir belum dibaca. | Ketetapan DoT UI. Latar mengikuti warna `--xui-primary-subtle`. |
| Profil | Rincian akun di screenshot ditulis bertumpuk (label di atas nilai). Contoh memakai dua kolom (`xui-definition`). | Dua kolom lebih mudah dipindai. Bisa diganti dengan susunan bertumpuk. |
| Login | Hiasan orbit di panel kanan disederhanakan. | Butuh file ilustrasi asli dari tim desain. |

# Daftar Ketetapan

Ketetapan adalah nilai yang tidak terlihat di PPT maupun screenshot, lalu ditetapkan sebagai standar DoT UI. Alasan setiap ketetapan ditulis di tabel. Untuk mengubahnya, ikuti alur di `CONTRIBUTING.md`.

Ketetapan umum:

| No | Ketetapan | Alasan |
| --- | --- | --- |
| 1 | Seluruh mode gelap | Referensi hanya menunjukkan mode terang, kecuali panel gelap di halaman login. Warna gelap diturunkan dari warna panel login (`#0B1020` sampai `#13192C`). |
| 2 | Set ikon Bootstrap Icons | Nama set ikon di screenshot tidak bisa dipastikan. |
| 3 | Komponen Toast | Tidak ada di screenshot. Tampilannya mengikuti kartu notifikasi yang ada. |
| 4 | Komponen Skeleton | Tidak ada di screenshot. Memakai placeholder Bootstrap 6 dengan warna token. |
| 5 | Komponen Tooltip | Tidak ada di screenshot. Latar gelap mengikuti `--xui-bg-inverse`. |
| 6 | State hover, focus, dan active | Screenshot adalah gambar diam. Hanya state default yang terlihat pasti. State lain diturunkan satu tingkat lebih gelap atau lebih terang. |
| 7 | Durasi dan kurva animasi | Tidak bisa diukur dari gambar. Memakai 100 sampai 250 milidetik, nilai umum untuk antarmuka. |
| 8 | Aturan pemakaian logo | PPT hanya menunjukkan variasi logo, tanpa aturan jarak dan ukuran. File logo sudah ada di `assets/logo/`. Wordmark hanya tersedia sebagai PNG 597 x 103 piksel. Ikon versi terang di komponen Logo diturunkan dari SVG ikon gelap dengan mengganti warna hitam menjadi warna teks. |
| 9 | Skala jarak | Screenshot menunjukkan jarak 4, 8, 12, 16, 22, dan 24 piksel. Disusun menjadi skala `--xui-space-0` sampai `--xui-space-11`. Nilai 22px dibulatkan ke 24px. |
| 10 | Titik henti layar (breakpoint) | Screenshot hanya ukuran desktop. Memakai breakpoint bawaan Bootstrap 6. |
| 11 | Alamat repo Git dan alamat registry npm | Belum diberikan. Panduan implementasi memakai tulisan `GANTI_URL_REPO_DOT_UI` dan `GANTI_ALAMAT_REGISTRY` yang harus diganti. |
| 12 | Cara menggabungkan micro-frontend saat berjalan | Tim belum memilih (misalnya Module Federation atau import map). Panduan B hanya memberi aturan supaya React dan CSS tidak ganda. |
| 13 | Isi halaman contoh | Nama orang, angka, dan teks di halaman contoh adalah data karangan. Susunan halamannya mengikuti screenshot. |
| 14 | Ukuran rinci Kanban, Calendar, Timeline, dan Chart Card | Screenshot menunjukkan bagian ini ada, tetapi jarak dan ukurannya tidak diukur ulang. Semuanya disusun dari token yang sudah ada, tanpa token baru. |
| 15 | Seret-lepas Kanban memakai fitur bawaan browser | Tim belum memilih pustaka seret-lepas. Fitur bawaan tidak nyaman di layar sentuh, jadi setiap kartu juga punya tombol "Pindahkan". |
| 16 | Chart Card dibuat dengan CSS | Tim belum memilih pustaka grafik. Batang CSS cukup untuk ringkasan sederhana. |
| 17 | Warna emas saat hover dan saat ditekan | Screenshot adalah gambar diam. Nilai hover `#E3B947` dan tekan `#D4A937` diturunkan dari `#EDC75B` dengan menggelapkannya bertahap. |
| 18 | Geser baris Board Table memakai fitur bawaan browser | Screenshot hanya menunjukkan teks "drop rows here". Cara gesernya tidak terlihat. Fitur bawaan tidak nyaman di layar sentuh, jadi setiap baris punya pegangan yang bisa dipakai dengan keyboard. |
| 19 | Pegangan geser di kiri nama tugas | Screenshot menunjukkan panah kecil di posisi itu, bukan pegangan. Pegangan dipilih supaya geser bisa dilakukan tanpa mouse. |
| 20 | Teks halaman contoh memakai Bahasa Indonesia | Screenshot memakai Bahasa Inggris. Susunan dan gayanya sama, teksnya diterjemahkan supaya sejalan dengan dokumen ini. |
| 21 | Tampilan tanggal terpilih dan pita rentang di kalender Date Range | Screenshot kalender hanya menunjukkan kalender kosong dengan hari ini. Tanggal terpilih dibuat lingkaran emas penuh dan tanggal di antaranya diberi pita krem, mengikuti warna tombol utama dan latar hari ini. |
| 22 | Kalender dibuka untuk kotak awal dulu, lalu pindah sendiri ke kotak akhir | Screenshot tidak menunjukkan urutan. Pola ini mengurangi satu klik. |

Ketetapan per token, dibangkitkan otomatis dari `tokens/tokens.json`:

<!-- build:ketetapan -->
