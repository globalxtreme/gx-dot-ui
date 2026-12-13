# Cara membaca bagian ini

Bagian ini merangkum perubahan setiap versi DoT UI, dari yang terbaru ke yang terlama. Isinya dibuat otomatis oleh `npm run docs:build` dari file `CHANGELOG.md`. Changelog adalah catatan resmi perubahan setiap versi.

Setiap versi berisi kelompok berikut:

- **Ditambah**: token, komponen, atau fitur baru.
- **Diubah**: perubahan yang tidak merusak kode pemakai.
- **Diperbaiki**: perbaikan bug.
- **Deprecated**: hal yang akan dihapus, beserta penggantinya.
- **Dihapus**: hal yang sudah dihapus.
- **Catatan migrasi**: langkah mengubah kode pemakai saat naik ke versi itu. Versi dengan label "Perlu migrasi" punya bagian ini.

> Jangan mengubah bagian ini di file dokumen. Tulis perubahan di `CHANGELOG.md`, lalu jalankan `npm run docs:build`.
