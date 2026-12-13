<!-- HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build -->
# Referensi token DoT UI

DoT UI 0.9.0. Bootstrap 6.0.0-alpha.2.

### Warna primitive

Warna mentah. Jangan dipakai langsung di komponen. Pakai warna semantic.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-color-white` | `#FFFFFF` | PPT |  |
| `--xui-color-black` | `#000000` | PPT |  |
| `--xui-color-yellow-500` | `#F9C900` | PPT | Kuning brand utama. |
| `--xui-color-yellow-300` | `#FBD94D` | PPT | Tint resmi dari slide Tints & Shades. |
| `--xui-color-yellow-600` | `#E0B500` | KETETAPAN | Hover tombol utama. PPT tidak memberi shade gelap, jadi dibuat 10% lebih gelap dari yellow-500. |
| `--xui-color-yellow-700` | `#C7A100` | KETETAPAN | Active tombol utama. 20% lebih gelap dari yellow-500. |
| `--xui-color-yellow-200` | `#F8E7B5` | UI | Garis tepi banner judul. |
| `--xui-color-yellow-100` | `#FFF8E7` | UI | Latar banner judul. |
| `--xui-color-yellow-050` | `#FFFBEB` | UI | Latar kartu statistik kuning. |
| `--xui-color-amber-700` | `#8A5A00` | UI | Teks di atas tint kuning. |
| `--xui-color-amber-800` | `#92400D` | UI | Teks status peringatan. |
| `--xui-color-orange-brand-1` | `#F5991B` | PPT | Ujung gradien 1. |
| `--xui-color-orange-brand-2` | `#F3731D` | PPT | Ujung gradien 2. |
| `--xui-color-orange-brand-3` | `#EF541F` | PPT | Ujung gradien 3. |
| `--xui-color-slate-025` | `#F8FAFC` | UI |  |
| `--xui-color-slate-050` | `#F6F8FC` | UI | Latar halaman. |
| `--xui-color-slate-100` | `#F1F5F9` | UI |  |
| `--xui-color-slate-150` | `#EEF2F6` | UI | Garis pemisah baris. |
| `--xui-color-slate-200` | `#E2E8F0` | UI | Garis tepi kartu. |
| `--xui-color-slate-300` | `#DBE2EA` | UI | Garis tepi input. |
| `--xui-color-slate-400` | `#94A4B8` | UI |  |
| `--xui-color-slate-450` | `#7E8EA2` | KETETAPAN | Garis tepi kontrol form. Garis input di screenshot (slate-300) hanya 1.3:1, di bawah syarat 3:1 WCAG 1.4.11. |
| `--xui-color-slate-500` | `#64758B` | UI |  |
| `--xui-color-slate-550` | `#5A6B82` | KETETAPAN | Teks keterangan. slate-500 dari screenshot hanya 4.43:1 di atas latar halaman, jadi digelapkan sedikit agar lolos AA. |
| `--xui-color-slate-600` | `#475569` | UI |  |
| `--xui-color-slate-700` | `#334155` | UI |  |
| `--xui-color-slate-900` | `#101827` | UI | Teks utama. |
| `--xui-color-navy-700` | `#13192C` | UI | Panel gelap halaman login. |
| `--xui-color-navy-750` | `#1B2238` | KETETAPAN | Latar lembut mode gelap. Satu tingkat lebih terang dari navy-700. |
| `--xui-color-navy-600` | `#2A3350` | KETETAPAN | Garis tepi mode gelap. Tidak ada screenshot mode gelap penuh. |
| `--xui-color-navy-800` | `#0E1324` | UI |  |
| `--xui-color-navy-900` | `#0B1020` | UI |  |
| `--xui-color-blue-050` | `#EFF6FF` | UI |  |
| `--xui-color-blue-100` | `#E7F0FE` | UI | Latar input terisi otomatis. |
| `--xui-color-blue-200` | `#BFDBFE` | UI |  |
| `--xui-color-blue-300` | `#93B4F5` | KETETAPAN | Teks info di mode gelap. Diturunkan dari blue-600. |
| `--xui-color-blue-600` | `#2463EB` | UI |  |
| `--xui-color-blue-700` | `#1C4ED8` | UI |  |
| `--xui-color-blue-950` | `#14213F` | KETETAPAN | Tint info mode gelap. |
| `--xui-color-red-050` | `#FEF2F2` | UI |  |
| `--xui-color-red-200` | `#FECACA` | UI |  |
| `--xui-color-red-300` | `#F5A3A3` | KETETAPAN | Teks bahaya di mode gelap. |
| `--xui-color-red-600` | `#DC2625` | UI |  |
| `--xui-color-red-700` | `#B91C1B` | UI |  |
| `--xui-color-red-950` | `#3A1618` | KETETAPAN | Tint bahaya mode gelap. |
| `--xui-color-green-050` | `#EFFDF4` | UI |  |
| `--xui-color-green-200` | `#BBF7D0` | UI |  |
| `--xui-color-green-300` | `#86E0A6` | KETETAPAN | Teks sukses di mode gelap. |
| `--xui-color-green-600` | `#16A34A` | UI |  |
| `--xui-color-green-700` | `#15803D` | KETETAPAN | Teks sukses. green-600 di atas tint hijau hanya 3:1, jadi dibuat lebih gelap agar lolos AA. |
| `--xui-color-green-950` | `#11301F` | KETETAPAN | Tint sukses mode gelap. |
| `--xui-color-orange-050` | `#FFF7ED` | UI |  |
| `--xui-color-orange-200` | `#FED7AA` | UI |  |
| `--xui-color-orange-500` | `#F97315` | UI |  |
| `--xui-color-orange-700` | `#C2410B` | UI |  |
| `--xui-color-yellow-950` | `#352B05` | KETETAPAN | Tint kuning mode gelap. |
| `--xui-color-gold-500` | `#EDC75B` | UI | Warna tombol utama di semua screenshot (Sign in, Save, New user, Search). |
| `--xui-color-gold-600` | `#E3B947` | KETETAPAN | Hover tombol utama. Tidak ada screenshot state hover, jadi dibuat sedikit lebih gelap dari gold-500. |
| `--xui-color-gold-700` | `#D4A937` | KETETAPAN | Active tombol utama. Tidak ada screenshot state ditekan. |
| `--xui-color-gold-400` | `#D0AC46` | UI | Garis tepi kartu pilihan yang terpilih. |
| `--xui-color-gold-200` | `#FAEDC0` | UI | Latar pilihan terpilih di daftar Select. |
| `--xui-color-gold-150` | `#F2E6AD` | UI | Latar avatar inisial. |
| `--xui-color-gold-100` | `#FDF6DC` | UI | Latar kartu pilihan terpilih dan tombol bulat muat ulang. |
| `--xui-color-gold-050` | `#FEF9EC` | UI | Latar banner kepala halaman. |
| `--xui-color-amber-750` | `#835C1C` | UI | Teks di atas tint emas: label kecil banner, pilihan terpilih. |
| `--xui-color-indigo-050` | `#EFF2FE` | UI | Latar chip filter yang aktif. |
| `--xui-color-indigo-600` | `#4138C2` | UI | Teks chip filter yang aktif. |
| `--xui-color-slate-250` | `#E8EAF0` | UI | Garis tepi kartu, input, dan baris tabel di GX CS Connect. |
| `--xui-color-rose-800` | `#92243B` | UI | Judul panel tindak lanjut. |
| `--xui-color-gold-250` | `#F5ECD3` | UI | Garis tepi banner kepala halaman. |
| `--xui-color-navy-650` | `#3A3418` | KETETAPAN | Garis tepi banner di mode gelap. Tidak ada screenshot mode gelap. |

### Warna semantic

Warna berdasarkan fungsi. Setiap token punya nilai light dan dark. Inilah yang dipakai komponen.

| Variabel CSS | Nilai light | Nilai dark | Sumber | Catatan |
| --- | --- | --- | --- | --- |
| `--xui-bg-page` | `var(--xui-color-slate-050)` = `#F6F8FC` | `var(--xui-color-navy-900)` = `#0B1020` | UI | Latar halaman. |
| `--xui-bg-surface` | `var(--xui-color-white)` = `#FFFFFF` | `var(--xui-color-navy-700)` = `#13192C` | UI | Latar kartu, dialog, menu. Nilai dark dari panel login. |
| `--xui-bg-subtle` | `var(--xui-color-slate-025)` = `#F8FAFC` | `var(--xui-color-navy-800)` = `#0E1324` | UI | Latar kepala tabel. |
| `--xui-bg-muted` | `var(--xui-color-slate-100)` = `#F1F5F9` | `var(--xui-color-navy-750)` = `#1B2238` | UI | Latar chip netral, input nonaktif, hover baris. Nilai dark ditetapkan DoT UI. |
| `--xui-bg-inverse` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-100)` = `#F1F5F9` | UI | Latar tooltip dan segmen aktif gelap. |
| `--xui-text` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-100)` = `#F1F5F9` | UI | Teks utama. |
| `--xui-text-secondary` | `var(--xui-color-slate-600)` = `#475569` | `var(--xui-color-slate-200)` = `#E2E8F0` | UI | Teks pendukung. |
| `--xui-text-muted` | `var(--xui-color-slate-550)` = `#5A6B82` | `var(--xui-color-slate-400)` = `#94A4B8` | KETETAPAN | Teks keterangan dan placeholder. Lihat catatan slate-550. |
| `--xui-text-inverse` | `var(--xui-color-white)` = `#FFFFFF` | `var(--xui-color-slate-900)` = `#101827` | UI | Teks di atas bg-inverse. |
| `--xui-border` | `var(--xui-color-slate-250)` = `#E8EAF0` | `var(--xui-color-navy-600)` = `#2A3350` | UI | Garis tepi umum. Nilai dark ditetapkan DoT UI. |
| `--xui-border-subtle` | `var(--xui-color-slate-150)` = `#EEF2F6` | `var(--xui-color-navy-750)` = `#1B2238` | UI | Garis pemisah baris. |
| `--xui-border-strong` | `var(--xui-color-slate-300)` = `#DBE2EA` | `var(--xui-color-slate-500)` = `#64758B` | UI | Garis tepi input. |
| `--xui-border-control` | `var(--xui-color-slate-300)` = `#DBE2EA` | `var(--xui-color-navy-600)` = `#2A3350` | UI | Garis tepi kontrol form. Mengikuti screenshot. Kontrasnya di bawah 3:1, lihat Temuan Inkonsistensi. |
| `--xui-primary` | `var(--xui-color-gold-500)` = `#EDC75B` | `var(--xui-color-gold-500)` = `#EDC75B` | UI | Warna tombol utama. Diukur dari screenshot. Kuning brand PPT tetap ada di color.yellow-500. |
| `--xui-primary-hover` | `var(--xui-color-gold-600)` = `#E3B947` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | PPT tidak mendefinisikan state hover. |
| `--xui-primary-active` | `var(--xui-color-gold-700)` = `#D4A937` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | PPT tidak mendefinisikan state active. |
| `--xui-primary-contrast` | `var(--xui-color-slate-900)` = `#101827` | `var(--xui-color-slate-900)` = `#101827` | UI | Teks di atas tombol utama. |
| `--xui-primary-subtle` | `var(--xui-color-gold-100)` = `#FDF6DC` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar banner dan item terpilih. |
| `--xui-primary-muted` | `var(--xui-color-gold-200)` = `#FAEDC0` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar pilihan terpilih di daftar Select dan Combobox. |
| `--xui-primary-soft` | `var(--xui-color-gold-150)` = `#F2E6AD` | `var(--xui-color-yellow-950)` = `#352B05` | UI | Latar avatar inisial. |
| `--xui-primary-border` | `var(--xui-color-gold-400)` = `#D0AC46` | `var(--xui-color-amber-700)` = `#8A5A00` | UI | Garis tepi di atas primary-subtle. |
| `--xui-primary-border-subtle` | `var(--xui-color-gold-250)` = `#F5ECD3` | `var(--xui-color-navy-650)` = `#3A3418` | UI | Garis tepi banner kepala halaman. |
| `--xui-primary-text` | `var(--xui-color-amber-750)` = `#835C1C` | `var(--xui-color-yellow-300)` = `#FBD94D` | UI | Teks beraksen kuning di atas latar terang. |
| `--xui-success` | `var(--xui-color-green-600)` = `#16A34A` | `var(--xui-color-green-600)` = `#16A34A` | UI |  |
| `--xui-success-subtle` | `var(--xui-color-green-050)` = `#EFFDF4` | `var(--xui-color-green-950)` = `#11301F` | UI |  |
| `--xui-success-border` | `var(--xui-color-green-200)` = `#BBF7D0` | `var(--xui-color-green-700)` = `#15803D` | UI |  |
| `--xui-success-text` | `var(--xui-color-green-700)` = `#15803D` | `var(--xui-color-green-300)` = `#86E0A6` | KETETAPAN | Lihat catatan green-700. |
| `--xui-danger` | `var(--xui-color-red-600)` = `#DC2625` | `var(--xui-color-red-600)` = `#DC2625` | UI |  |
| `--xui-danger-hover` | `var(--xui-color-red-700)` = `#B91C1B` | `var(--xui-color-red-700)` = `#B91C1B` | UI |  |
| `--xui-danger-subtle` | `var(--xui-color-red-050)` = `#FEF2F2` | `var(--xui-color-red-950)` = `#3A1618` | UI |  |
| `--xui-danger-border` | `var(--xui-color-red-200)` = `#FECACA` | `var(--xui-color-red-700)` = `#B91C1B` | UI |  |
| `--xui-danger-text` | `var(--xui-color-red-700)` = `#B91C1B` | `var(--xui-color-red-300)` = `#F5A3A3` | UI |  |
| `--xui-warning` | `var(--xui-color-orange-500)` = `#F97315` | `var(--xui-color-orange-500)` = `#F97315` | UI |  |
| `--xui-warning-subtle` | `var(--xui-color-orange-050)` = `#FFF7ED` | `var(--xui-color-yellow-950)` = `#352B05` | UI |  |
| `--xui-warning-border` | `var(--xui-color-orange-200)` = `#FED7AA` | `var(--xui-color-orange-700)` = `#C2410B` | UI |  |
| `--xui-warning-text` | `var(--xui-color-amber-800)` = `#92400D` | `var(--xui-color-orange-200)` = `#FED7AA` | UI |  |
| `--xui-info` | `var(--xui-color-blue-600)` = `#2463EB` | `var(--xui-color-blue-600)` = `#2463EB` | UI |  |
| `--xui-info-subtle` | `var(--xui-color-blue-050)` = `#EFF6FF` | `var(--xui-color-blue-950)` = `#14213F` | UI |  |
| `--xui-info-border` | `var(--xui-color-blue-200)` = `#BFDBFE` | `var(--xui-color-blue-700)` = `#1C4ED8` | UI |  |
| `--xui-info-text` | `var(--xui-color-blue-700)` = `#1C4ED8` | `var(--xui-color-blue-300)` = `#93B4F5` | UI |  |
| `--xui-accent-subtle` | `var(--xui-color-indigo-050)` = `#EFF2FE` | `var(--xui-color-blue-950)` = `#14213F` | UI | Latar chip filter dan tab pil yang aktif. |
| `--xui-accent-text` | `var(--xui-color-indigo-600)` = `#4138C2` | `var(--xui-color-blue-300)` = `#93B4F5` | UI | Teks chip filter yang aktif. |
| `--xui-focus-ring` | `var(--xui-color-amber-700)` = `#8A5A00` | `var(--xui-color-yellow-300)` = `#FBD94D` | KETETAPAN | Cincin fokus harus kontras 3:1 dengan latar. Kuning brand di atas putih tidak cukup, jadi dipakai amber gelap. |
| `--xui-backdrop` | `var(--xui-color-navy-900)` = `#0B1020` | `var(--xui-color-black)` = `#000000` | UI | Lapisan gelap di belakang dialog. Dipakai dengan opacity. |

### Gradien brand

Tiga gradien resmi dari PPT. Hanya untuk ilustrasi dan banner pemasaran, bukan untuk tombol.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-gradient-brand-1` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-1))` | PPT | Arah 135deg ditetapkan DoT UI. PPT hanya menulis dua warna ujung. |
| `--xui-gradient-brand-2` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-2))` | PPT |  |
| `--xui-gradient-brand-3` | `linear-gradient(135deg, var(--xui-color-yellow-500), var(--xui-color-orange-brand-3))` | PPT |  |
| `--xui-gradient-hero` | `linear-gradient(100deg, var(--xui-bg-surface), var(--xui-primary-subtle))` | UI | Banner judul halaman: putih ke kuning muda. |

### Tipografi: font family

Font PPT ada di urutan pertama. Keduanya berlisensi komersial, jadi browser memakai fallback bila font belum dipasang.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-display` | `'Neue Haas Grotesk Display', 'Manrope', 'Helvetica Neue', Arial, sans-serif` | PPT | Fallback Manrope ditetapkan DoT UI: tampak dipakai di screenshot Project Connect. |
| `--xui-font-body` | `'Nimbus Sans', 'Manrope', 'Inter', 'Helvetica Neue', Arial, sans-serif` | PPT | Fallback Manrope dan Inter ditetapkan dari screenshot. |
| `--xui-font-mono` | `ui-monospace, 'SF Mono', Menlo, Consolas, monospace` | KETETAPAN | Kode tiket di screenshot memakai font monospace. Namanya tidak terbaca. |

### Tipografi: skala ukuran

Ukuran huruf. 1rem = 16px. Diperkirakan dari tinggi huruf di screenshot (skala layar 2x).

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-size-2xs` | `0.6875rem` | UI | 11px. Label kecil huruf besar. |
| `--xui-font-size-xs` | `0.75rem` | UI | 12px. Badge dan keterangan. |
| `--xui-font-size-sm` | `0.8125rem` | UI | 13px. Sel tabel. |
| `--xui-font-size-md` | `0.875rem` | UI | 14px. Teks isi dan kontrol form. |
| `--xui-font-size-lg` | `1rem` | UI | 16px. Judul kartu. |
| `--xui-font-size-xl` | `1.25rem` | UI | 20px. Judul dialog. |
| `--xui-font-size-2xl` | `1.5rem` | UI | 24px. Judul halaman login. |
| `--xui-font-size-3xl` | `1.875rem` | UI | 30px. Judul banner. |

### Tipografi: weight

Ketebalan huruf.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-font-weight-regular` | `400` | UI |  |
| `--xui-font-weight-medium` | `500` | UI |  |
| `--xui-font-weight-semibold` | `600` | UI |  |
| `--xui-font-weight-bold` | `700` | UI |  |
| `--xui-font-weight-extrabold` | `800` | UI | Judul banner dan angka statistik. |

### Tipografi: line-height

Jarak antar baris teks.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-line-height-tight` | `1.2` | KETETAPAN | Untuk judul. Tidak bisa diukur pasti dari screenshot. |
| `--xui-line-height-snug` | `1.4` | KETETAPAN | Untuk teks kecil. |
| `--xui-line-height-normal` | `1.5` | KETETAPAN | Untuk teks isi. Sama dengan bawaan Bootstrap 6. |

### Tipografi: letter-spacing

Jarak antar huruf.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-letter-spacing-normal` | `0` | UI |  |
| `--xui-letter-spacing-wide` | `0.08em` | KETETAPAN | Label kecil huruf besar di screenshot tampak renggang. Nilai persisnya tidak terukur. |

### Spacing

Jarak antar elemen. Kelipatan 4px.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-space-0` | `0` | UI |  |
| `--xui-space-1` | `0.125rem` | UI | 2px |
| `--xui-space-2` | `0.25rem` | UI | 4px |
| `--xui-space-3` | `0.5rem` | UI | 8px. Jarak antar tombol di login. |
| `--xui-space-4` | `0.75rem` | UI | 12px |
| `--xui-space-5` | `1rem` | UI | 16px |
| `--xui-space-6` | `1.25rem` | UI | 20px |
| `--xui-space-7` | `1.5rem` | UI | 24px. Padding halaman dan kartu. |
| `--xui-space-8` | `2rem` | UI | 32px |
| `--xui-space-9` | `2.5rem` | KETETAPAN | 40px. Melengkapi skala. |
| `--xui-space-10` | `3rem` | KETETAPAN | 48px. Melengkapi skala. |
| `--xui-space-11` | `4rem` | KETETAPAN | 64px. Melengkapi skala. |

### Ukuran kontrol dan layout

Tinggi kontrol dan ukuran kerangka aplikasi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-size-control-xs` | `1.75rem` | UI | 28px. Tombol nomor halaman di Pagination. |
| `--xui-size-control-sm` | `2rem` | UI | 32px. Tombol toolbar. |
| `--xui-size-control-md` | `2.375rem` | UI | 38px. Tinggi input cari dan Select di halaman Users. |
| `--xui-size-control-lg` | `2.75rem` | UI | 44px. Terukur 43px di form login. |
| `--xui-size-topbar` | `3.5rem` | UI | 56px. Terukur 55px. |
| `--xui-size-sidebar` | `20rem` | UI | 320px. Terukur sekitar 325px. |
| `--xui-size-sidebar-rail` | `3.5rem` | UI | 56px. Sidebar yang diciutkan. |
| `--xui-size-icon-sm` | `1rem` | UI | 16px |
| `--xui-size-icon-md` | `1.25rem` | UI | 20px |
| `--xui-size-icon-lg` | `1.5rem` | UI | 24px |
| `--xui-size-avatar-sm` | `1.75rem` | UI | 28px |
| `--xui-size-avatar-md` | `2.25rem` | UI | 36px |
| `--xui-size-avatar-lg` | `3.5rem` | UI | 56px |
| `--xui-size-form` | `26rem` | UI | 416px. Lebar form login terukur 410px. |
| `--xui-size-dialog` | `32rem` | UI | 512px. Lebar dialog Board settings sekitar 500px. |
| `--xui-size-drawer` | `36rem` | UI | 576px. Panel samping Edit employee. Perkiraan visual. |
| `--xui-size-hero` | `11.25rem` | UI | 180px. Tinggi banner kepala halaman di halaman Users. |
| `--xui-size-row` | `3.5625rem` | UI | 57px. Tinggi baris tabel yang berisi avatar. |
| `--xui-size-menu` | `18rem` | UI | 288px. Lebar menu profil. |

### Radius

Kelengkungan sudut.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-radius-none` | `0` | UI |  |
| `--xui-radius-xs` | `0.25rem` | UI | 4px. Checkbox. |
| `--xui-radius-sm` | `0.375rem` | UI | 6px. Badge persegi. |
| `--xui-radius-md` | `0.5rem` | UI | 10px. Input dan tombol. Terukur 8 sampai 10px. |
| `--xui-radius-lg` | `0.75rem` | UI | 12px. Menu dan kartu kecil. |
| `--xui-radius-xl` | `1rem` | UI | 16px. Kartu, dialog, banner. Perkiraan visual. |
| `--xui-radius-pill` | `999px` | UI | Chip, segmented control, tombol pil. |

### Shadow

Bayangan. Di screenshot bayangan sangat tipis.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-shadow-none` | `none` | UI |  |
| `--xui-shadow-xs` | `0 1px 2px color-mix(in srgb, var(--xui-color-slate-900) 5%, transparent)` | UI | Kartu. |
| `--xui-shadow-sm` | `0 2px 6px color-mix(in srgb, var(--xui-color-slate-900) 6%, transparent)` | UI | Kartu yang terangkat. |
| `--xui-shadow-md` | `0 8px 24px color-mix(in srgb, var(--xui-color-slate-900) 12%, transparent)` | UI | Menu dan popover. |
| `--xui-shadow-lg` | `0 24px 48px color-mix(in srgb, var(--xui-color-slate-900) 18%, transparent)` | UI | Dialog dan drawer. |

### Border

Tebal garis tepi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-border-width-none` | `0` | UI |  |
| `--xui-border-width-thin` | `1px` | UI | Semua garis tepi di screenshot 1px. |
| `--xui-border-width-thick` | `2px` | UI | Garis aksen kiri grup dan kartu kanban. |
| `--xui-border-width-focus` | `3px` | KETETAPAN | Tebal cincin fokus. Sama dengan bawaan Bootstrap 6. |

### Z-index

Urutan tumpukan. Nilainya sama dengan Bootstrap 6 supaya tidak bentrok.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-z-base` | `0` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-menu` | `1000` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-sticky` | `1010` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-fixed` | `1020` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-drawer` | `1030` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-dialog` | `1040` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-popover` | `1050` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-tooltip` | `1060` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-z-toast` | `1070` | KETETAPAN | Mengikuti Bootstrap 6. |

### Breakpoint dan grid

Lebar layar tempat layout berubah. Sama dengan Bootstrap 6. Variabel CSS tidak bisa dipakai di dalam media query, jadi token ini untuk dokumentasi dan JavaScript.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-breakpoint-sm` | `576px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-md` | `768px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-lg` | `1024px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-xl` | `1280px` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-breakpoint-2xl` | `1536px` | KETETAPAN | Mengikuti Bootstrap 6. |

### Grid

Grid 12 kolom milik Bootstrap 6.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-grid-columns` | `12` | KETETAPAN | Mengikuti Bootstrap 6. |
| `--xui-grid-gutter` | `1.5rem` | UI | 24px. Jarak antar kartu di dashboard sekitar 16 sampai 24px. |
| `--xui-grid-page-padding` | `1.5rem` | UI | 24px. Terukur sekitar 22px. |

### Motion

Durasi dan easing animasi. Screenshot tidak menunjukkan gerak, jadi semuanya ditetapkan sebagai standar DoT UI.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-motion-duration-none` | `1ms` | KETETAPAN | Dipakai saat pengguna meminta gerak dikurangi (prefers-reduced-motion). |
| `--xui-motion-duration-fast` | `100ms` | KETETAPAN | Hover dan focus. |
| `--xui-motion-duration-base` | `150ms` | KETETAPAN | Sama dengan transisi kontrol Bootstrap 6. |
| `--xui-motion-duration-slow` | `250ms` | KETETAPAN | Dialog, drawer, toast. |
| `--xui-motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | KETETAPAN | Gerak umum. |
| `--xui-motion-ease-overlay` | `cubic-bezier(0.22, 1, 0.36, 1)` | KETETAPAN | Sama dengan overlay Bootstrap 6. |

### Opacity

Tingkat transparansi.

| Variabel CSS | Nilai | Sumber | Catatan |
| --- | --- | --- | --- |
| `--xui-opacity-disabled` | `0.55` | UI | Tombol nonaktif di halaman lupa password. |
| `--xui-opacity-backdrop` | `0.45` | UI | Lapisan di belakang dialog. |

### Rasio kontras

Dihitung otomatis dari nilai token dengan rumus WCAG 2. Teks biasa minimal 4.5:1. Elemen grafis seperti cincin fokus minimal 3:1.

| Teks | Latar | Light | Dark | Minimal | Hasil |
| --- | --- | --- | --- | --- | --- |
| `--xui-text` | `--xui-bg-surface` | 17.77:1 | 15.93:1 | 4.5:1 | Lolos |
| `--xui-text` | `--xui-bg-page` | 16.71:1 | 17.28:1 | 4.5:1 | Lolos |
| `--xui-text-secondary` | `--xui-bg-surface` | 7.58:1 | 14.16:1 | 4.5:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-surface` | 5.44:1 | 6.87:1 | 4.5:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-page` | 5.12:1 | 7.45:1 | 4.5:1 | Lolos |
| `--xui-text-inverse` | `--xui-bg-inverse` | 17.77:1 | 16.22:1 | 4.5:1 | Lolos |
| `--xui-primary-contrast` | `--xui-primary` | 10.93:1 | 10.93:1 | 4.5:1 | Lolos |
| `--xui-primary-contrast` | `--xui-primary-hover` | 9.56:1 | 12.80:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-primary-subtle` | 5.52:1 | 10.10:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-bg-surface` | 5.98:1 | 12.58:1 | 4.5:1 | Lolos |
| `--xui-success-text` | `--xui-success-subtle` | 4.78:1 | 9.02:1 | 4.5:1 | Lolos |
| `--xui-danger-text` | `--xui-danger-subtle` | 5.92:1 | 8.14:1 | 4.5:1 | Lolos |
| `--xui-warning-text` | `--xui-warning-subtle` | 6.68:1 | 10.35:1 | 4.5:1 | Lolos |
| `--xui-info-text` | `--xui-info-subtle` | 6.16:1 | 7.65:1 | 4.5:1 | Lolos |
| `--xui-color-white` | `--xui-danger` | 4.83:1 | 4.83:1 | 4.5:1 | Lolos |
| `--xui-focus-ring` | `--xui-bg-surface` | 5.93:1 | 12.58:1 | 3:1 | Lolos |
| `--xui-text-muted` | `--xui-bg-muted` | 4.97:1 | 6.20:1 | 4.5:1 | Lolos |
| `--xui-accent-text` | `--xui-accent-subtle` | 7.32:1 | 7.65:1 | 4.5:1 | Lolos |
| `--xui-primary-text` | `--xui-primary-muted` | 5.11:1 | 10.10:1 | 4.5:1 | Lolos |

### Pemetaan token DoT UI ke variabel Bootstrap 6

Bootstrap 6 membaca warnanya dari variabel CSS berawalan `--bs-`. DoT UI mengisi variabel itu dengan token `--xui-`. Hasilnya, semua class Bootstrap otomatis memakai warna dan ukuran GlobalXtreme tanpa menimpa class satu per satu.

| Variabel Bootstrap 6 | Token DoT UI | Catatan |
| --- | --- | --- |
| `--bs-body-font-family` | `--xui-font-body` | Font seluruh halaman. |
| `--bs-body-font-size` | `--xui-font-size-md` | Ukuran teks isi. |
| `--bs-body-line-height` | `--xui-line-height-normal` |  |
| `--bs-font-mono` | `--xui-font-mono` |  |
| `--bs-bg-body` | `--xui-bg-page` | Latar halaman. |
| `--bs-bg-1` | `--xui-bg-subtle` |  |
| `--bs-bg-2` | `--xui-bg-muted` |  |
| `--bs-bg-3` | `--xui-bg-muted` |  |
| `--bs-fg-body` | `--xui-text` | Teks utama. |
| `--bs-fg-1` | `--xui-text` |  |
| `--bs-fg-2` | `--xui-text-secondary` |  |
| `--bs-fg-3` | `--xui-text-muted` |  |
| `--bs-fg-4` | `--xui-text-muted` |  |
| `--bs-border-color` | `--xui-border` |  |
| `--bs-border-body` | `--xui-border-strong` |  |
| `--bs-border-muted` | `--xui-border` |  |
| `--bs-border-subtle` | `--xui-border-subtle` |  |
| `--bs-border-width` | `--xui-border-width-thin` |  |
| `--bs-primary-base` | `--xui-primary` | Dipakai .theme-primary. |
| `--bs-primary-bg` | `--xui-primary` |  |
| `--bs-primary-contrast` | `--xui-primary-contrast` | Teks di atas tombol utama. |
| `--bs-primary-fg` | `--xui-primary-text` |  |
| `--bs-primary-fg-emphasis` | `--xui-primary-text` |  |
| `--bs-primary-bg-subtle` | `--xui-primary-subtle` |  |
| `--bs-primary-bg-muted` | `--xui-primary-border` |  |
| `--bs-primary-border` | `--xui-primary-border` |  |
| `--bs-primary-focus-ring` | `--xui-focus-ring` |  |
| `--bs-success-base` | `--xui-success` |  |
| `--bs-success-bg` | `--xui-success` |  |
| `--bs-success-fg` | `--xui-success-text` |  |
| `--bs-success-fg-emphasis` | `--xui-success-text` |  |
| `--bs-success-bg-subtle` | `--xui-success-subtle` |  |
| `--bs-success-border` | `--xui-success-border` |  |
| `--bs-danger-base` | `--xui-danger` |  |
| `--bs-danger-bg` | `--xui-danger` |  |
| `--bs-danger-fg` | `--xui-danger-text` |  |
| `--bs-danger-fg-emphasis` | `--xui-danger-text` |  |
| `--bs-danger-bg-subtle` | `--xui-danger-subtle` |  |
| `--bs-danger-border` | `--xui-danger-border` |  |
| `--bs-warning-base` | `--xui-warning` |  |
| `--bs-warning-bg` | `--xui-warning` |  |
| `--bs-warning-fg` | `--xui-warning-text` |  |
| `--bs-warning-fg-emphasis` | `--xui-warning-text` |  |
| `--bs-warning-bg-subtle` | `--xui-warning-subtle` |  |
| `--bs-warning-border` | `--xui-warning-border` |  |
| `--bs-info-base` | `--xui-info` |  |
| `--bs-info-bg` | `--xui-info` |  |
| `--bs-info-contrast` | `--xui-color-white` | Biru UI cukup gelap untuk teks putih. |
| `--bs-info-fg` | `--xui-info-text` |  |
| `--bs-info-fg-emphasis` | `--xui-info-text` |  |
| `--bs-info-bg-subtle` | `--xui-info-subtle` |  |
| `--bs-info-border` | `--xui-info-border` |  |
| `--bs-link-color` | `--xui-info-text` | Tautan. |
| `--bs-focus-ring-color` | `--xui-focus-ring` |  |
| `--bs-focus-ring-width` | `--xui-border-width-focus` |  |
| `--bs-control-checked-bg` | `--xui-primary` | Checkbox, radio, switch aktif. |
| `--bs-control-active-bg` | `--xui-primary` |  |
| `--bs-control-disabled-bg` | `--xui-bg-muted` |  |
| `--bs-control-disabled-opacity` | `--xui-opacity-disabled` |  |
| `--bs-btn-input-min-height` | `--xui-size-control-md` | Tinggi tombol dan input ukuran sedang. |
| `--bs-btn-input-font-size` | `--xui-font-size-md` |  |
| `--bs-btn-input-border-radius` | `--xui-radius-md` |  |
| `--bs-btn-input-sm-min-height` | `--xui-size-control-sm` |  |
| `--bs-btn-input-sm-font-size` | `--xui-font-size-sm` |  |
| `--bs-btn-input-sm-border-radius` | `--xui-radius-md` |  |
| `--bs-btn-input-lg-min-height` | `--xui-size-control-lg` |  |
| `--bs-btn-input-lg-font-size` | `--xui-font-size-md` |  |
| `--bs-btn-input-lg-border-radius` | `--xui-radius-md` |  |
| `--bs-transition-timing-overlay` | `--xui-motion-ease-overlay` |  |

### Token dalam bentuk JSON

File `tokens/tokens.json` adalah sumbernya. Potongan di bawah menunjukkan bentuk satu token.

```json
{
  "yellow-500": {
    "value": "#F9C900",
    "source": "PPT",
    "note": "Kuning brand utama."
  }
}
```
