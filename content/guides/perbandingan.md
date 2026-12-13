# Tabel perbandingan

| Hal | A. Monolith | B. Microservice | C. Monorepo |
| --- | --- | --- | --- |
| Jumlah aplikasi | Satu | Banyak, repo terpisah | Banyak, satu repo |
| Letak DoT UI | `src/design-system/` (salinan) | `node_modules/@globalxtreme/dot-ui` (paket) | `packages/tokens` dan `packages/ui` (sumber) |
| Butuh registry privat | Tidak | Ya | Tidak |
| Cara menerima update | `git pull` di repo DoT UI, lalu `npm run ds:sync` | `npm install --save-exact` versi baru | Langsung, lalu `npm run ui:build` |
| Kecepatan update sampai ke aplikasi | Sedang | Paling lambat, tetapi paling terkendali | Paling cepat |
| Versi antar aplikasi bisa berbeda | Tidak berlaku | Ya | Tidak, semua ikut versi di repo |
| Risiko React atau Bootstrap ganda | Rendah | Sedang, dijaga `peerDependencies` dan `dedupe` | Rendah, satu `node_modules` |
| Cara memasang skill | Otomatis oleh `npm run ds:sync` | `npx dot-ui-install-skill` | Tidak disalin, `AGENTS.md` menunjuk ke `packages/ui` |
| Tingkat kesulitan awal | Paling mudah | Sedang | Sedang |
| Cocok untuk | Tim kecil, satu produk | Banyak tim, rilis sendiri-sendiri | Banyak aplikasi, rilis bersama |

Cara memilih dengan cepat:

1. Hanya satu aplikasi? Pakai A.
2. Banyak aplikasi di repo terpisah? Pakai B.
3. Banyak aplikasi di satu repo? Pakai C.

Pindah dari A ke B atau C tidak mengubah kode halaman, karena semua panduan mengimpor dari `@globalxtreme/dot-ui`. Yang berubah hanya cara pasang dan satu baris import CSS.
