Semua isi bagian ini diambil dari dokumen merek GlobalXtreme (file PPT). Jika ada perbedaan dengan screenshot aplikasi, dokumen merek yang diikuti.

# Identitas merek

| Hal | Isi | Sumber |
| --- | --- | --- |
| Tagline | "Committed to better quality" | PPT |
| Pesan untuk GX Business | "THINK FIRST CLASS" | PPT |
| Arketipe | The Ruler: stabil, bertanggung jawab, percaya diri | PPT |
| Nada suara | Confident, Clarity, Dominant | PPT |

Arketipe adalah watak merek. The Ruler berarti merek tampil sebagai pemimpin yang tenang dan bisa diandalkan.

# Logo

Logo GlobalXtreme punya dua bentuk:

- Wordmark: tulisan "globalxtreme" dengan slogan "committed to better quality" di bawahnya.
- Ikon: bulatan dengan potongan kuning. Ikon yang sama menjadi huruf "o" di wordmark.

Masing-masing punya versi gelap untuk latar terang dan versi terang untuk latar gelap. File aslinya ada di folder `assets/logo/`.

```html
<div class="row g-4">
  <div class="col-12 md:col-6">
    <div class="card xui-card" data-bs-theme="light">
      <div class="card-body hstack gap-5 flex-wrap align-items-center">
        <span class="xui-logo xui-logo-wordmark xui-logo-lg" role="img" aria-label="GlobalXtreme"></span>
        <span class="xui-logo xui-logo-icon xui-logo-lg" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
      </div>
    </div>
  </div>
  <div class="col-12 md:col-6">
    <div class="card xui-card" data-bs-theme="dark">
      <div class="card-body hstack gap-5 flex-wrap align-items-center">
        <span class="xui-logo xui-logo-wordmark xui-logo-lg" role="img" aria-label="GlobalXtreme"></span>
        <span class="xui-logo xui-logo-icon xui-logo-lg" role="img" aria-label="GlobalXtreme"><svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false"><path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z"/><path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z"/><path class="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z"/></svg></span>
      </div>
    </div>
  </div>
</div>
```
PREVIEW

Di kode, logo dipasang dengan komponen Logo. Lihat bagian Komponen, lalu Logo.

Aturan pemakaian:

1. Pakai file logo resmi lewat komponen Logo. Jangan menggambar ulang, memiringkan, atau mengganti warnanya.
2. Di atas latar terang, pakai logo versi gelap. Di atas latar gelap, pakai logo versi terang. Komponen Logo memilihnya otomatis.
3. Beri ruang kosong di sekeliling logo. Jarak minimal sama dengan tinggi ikon.
4. Jangan menaruh logo di atas foto yang ramai tanpa bidang polos di belakangnya.
5. Di Navbar, pakai ikon diikuti nama aplikasi. Di halaman login, pakai wordmark.
6. Tinggi wordmark paling besar 51px, karena file PNG-nya setinggi 103 piksel. Untuk ukuran lebih besar, minta file vektor ke tim merek.

> Ketetapan: aturan nomor 2 sampai 5 adalah praktik umum pemakaian logo. Dokumen merek hanya menunjukkan variasi logonya. Wordmark hanya tersedia sebagai PNG, belum sebagai vektor.

# Warna merek

| Nama | Nilai | Token | Pemakaian |
| --- | --- | --- | --- |
| Kuning GlobalXtreme | `#F9C900` | `--xui-color-yellow-500` | Warna merek: logo dan gradasi. |
| Emas antarmuka | `#EDC75B` | `--xui-color-gold-500` | Tombol utama dan penanda aktif. Diukur dari screenshot, bukan dari PPT. Lihat bagian Temuan Inkonsistensi nomor 1. |
| Kuning muda | `#FBD94D` | `--xui-color-yellow-300` | Tint, yaitu versi lebih terang dari warna utama. |
| Putih | `#FFFFFF` | `--xui-color-white` | Latar permukaan. |
| Hitam | `#000000` | `--xui-color-black` | Teks di atas kuning. |
| Gradasi 1 | `#F9C900` ke `#F5991B` | `--xui-gradient-brand-1` | Hiasan, bukan untuk teks. |
| Gradasi 2 | `#F9C900` ke `#F3731D` | `--xui-gradient-brand-2` | Hiasan. |
| Gradasi 3 | `#F9C900` ke `#EF541F` | `--xui-gradient-brand-3` | Hiasan. |

Teks di atas kuning dan emas selalu gelap (`--xui-primary-contrast`). Teks putih di atasnya tidak lolos kontras.

# Huruf

| Peran | Huruf menurut PPT | Token |
| --- | --- | --- |
| Judul dan tagline | Neue Haas Grotesk Display | `--xui-font-display` |
| Teks isi | Nimbus Sans | `--xui-font-body` |

Kedua huruf itu berlisensi komersial. DoT UI tidak menyertakan file hurufnya. Token berisi daftar cadangan: jika huruf merek tidak terpasang, browser memakai Manrope, lalu Inter, lalu huruf bawaan sistem.

# Nada suara di antarmuka

| Nada | Artinya di teks antarmuka | Contoh |
| --- | --- | --- |
| Confident | Kalimat aktif dan pasti. Tanpa "mungkin" atau "sepertinya". | "Perubahan disimpan." |
| Clarity | Kata sederhana, satu gagasan per kalimat. | "Password minimal 8 karakter." |
| Dominant | Langsung ke aksi. Tombol menyebut hasilnya. | "Buat board", bukan "OK". |

# Prinsip desain

1. **Jelas lebih dulu**. Satu aksi utama per layar, ditandai tombol emas.
2. **Tenang dan rapi**. Latar abu-abu sangat muda, permukaan putih, garis tipis. Kuning hanya untuk hal penting.
3. **Stabil**. Komponen yang sama selalu terlihat dan berperilaku sama.
4. **Bertanggung jawab**. Setiap aksi berbahaya meminta konfirmasi. Setiap kesalahan menjelaskan cara memperbaikinya.
5. **Untuk semua orang**. Kontras minimal WCAG AA, bisa dipakai dengan keyboard.

WCAG adalah standar aksesibilitas web. Tingkat AA meminta kontras teks minimal 4,5 banding 1.

# Gaya gambar

Menurut dokumen merek, foto memakai komposisi rule of thirds dengan nuansa terang dan hangat. Rule of thirds berarti objek utama ditaruh di sepertiga bidang gambar, bukan tepat di tengah.
