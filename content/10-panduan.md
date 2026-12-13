# Tiga cara memasang DoT UI

Ada tiga cara memasang DoT UI. Pilih satu sesuai bentuk proyek Anda.

| Panduan | Bentuk proyek | Letak DoT UI |
| --- | --- | --- |
| A. Monolith | Satu aplikasi dalam satu repo. | Disalin ke folder `src/design-system/` di aplikasi itu. |
| B. Microservice atau micro-frontend | Banyak aplikasi, masing-masing punya repo sendiri. | Dipasang sebagai paket npm berversi dari registry privat. |
| C. Monorepo | Banyak aplikasi dalam satu repo. | Tinggal di `packages/tokens` dan `packages/ui` di repo yang sama. |

Arti istilah:

- Monolith: satu aplikasi yang semua kodenya berada dalam satu proyek.
- Microservice: aplikasi besar yang dipecah menjadi layanan kecil. Micro-frontend adalah versi antarmukanya: tiap layanan punya antarmuka sendiri.
- Monorepo: satu repo yang berisi banyak proyek.
- Paket npm: kumpulan kode yang dipasang dengan perintah `npm install`.
- Registry: server tempat paket npm disimpan. Registry privat hanya bisa diakses orang dalam perusahaan.

Hal yang sama di ketiga panduan:

1. Yang dibutuhkan: Node.js versi 20.19 ke atas atau 22.12 ke atas, dan Git. Periksa dengan `node --version` dan `git --version`.
2. Perintah ditulis untuk terminal macOS dan Linux. Di Windows, pakai Git Bash.
3. Semua versi paket ditulis persis, tanpa `^` atau `~`. Bootstrap yang dipakai adalah {{bootstrap}}.
4. Urutan CSS selalu sama: Bootstrap dulu, lalu Bootstrap Icons, lalu DoT UI, lalu CSS aplikasi.
5. Skill dan `AGENTS.md` dipasang dengan satu perintah. Perintah itu menyalin folder `skills/dot-ui/` dan menulis bagian "DoT UI" di `AGENTS.md` proyek Anda. Isi `AGENTS.md` yang lain tidak diubah.

Dua nilai di panduan ini belum diketahui dan harus Anda ganti sendiri:

| Tulisan di panduan | Ganti dengan |
| --- | --- |
| `GANTI_URL_REPO_DOT_UI` | Alamat Git repo DoT UI milik GlobalXtreme. |
| `GANTI_ALAMAT_REGISTRY` | Alamat registry npm privat milik GlobalXtreme, tanpa `https://`. |
