Setiap komponen tersedia dalam dua bentuk: HTML dengan class, dan komponen React. Keduanya menghasilkan tampilan yang sama.

Setiap komponen punya status:

| Status | Arti |
| --- | --- |
| `stable` | Siap dipakai. Perubahan mengikuti aturan versi. |
| `draft` | Masih dikerjakan. Boleh dicoba, belum boleh dipakai di produksi. |
| `deprecated` | Akan dihapus. Jangan dipakai di kode baru. Pakai penggantinya. |

Setiap spesifikasi komponen punya urutan yang sama: kegunaan, kapan dipakai, kapan tidak dipakai, anatomi, varian, ukuran, state, kode HTML, kode React, props, aksesibilitas, lalu contoh benar dan salah.

Beberapa istilah yang sering muncul:

- **Varian**: pilihan gaya dari komponen yang sama, misalnya tombol utama dan tombol sekunder.
- **State**: keadaan komponen pada satu waktu, misalnya hover (kursor di atasnya), focus (dipilih dengan keyboard), dan disabled (tidak bisa dipakai).
- **Props**: pengaturan yang dikirim ke komponen React, misalnya `size="sm"`.
- **ARIA**: atribut HTML yang memberi keterangan tambahan kepada pembaca layar, misalnya `aria-label`.

Daftar komponen:

<!-- build:indeks-komponen -->
