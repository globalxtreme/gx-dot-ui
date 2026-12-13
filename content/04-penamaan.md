# Token

Pola: `--xui-<kelompok>-<nama>`.

| Aturan | Contoh benar | Contoh salah |
| --- | --- | --- |
| Selalu berawalan `--xui-`. | `--xui-space-5` | `--space-5` |
| Huruf kecil, kata dipisah tanda hubung. | `--xui-font-size-lg` | `--xui-fontSizeLg` |
| Warna primitif: `--xui-color-<warna>-<tingkat>`. Tingkat 050 paling terang, 950 paling gelap. | `--xui-color-yellow-500` | `--xui-kuning` |
| Warna semantik menyebut peran, bukan warna. | `--xui-danger-text` | `--xui-red-text` |
| Skala memakai angka berurutan atau ukuran baju. | `--xui-space-3`, `--xui-radius-lg` | `--xui-space-kecil` |

Variabel CSS yang hanya dipakai di dalam satu komponen berawalan `--_`, misalnya `--_toast-accent`. Variabel itu bukan token dan tidak boleh dipakai di luar komponennya.

# Class CSS

Pola: `xui-<komponen>` untuk akar, `xui-<komponen>-<bagian>` untuk bagian, `xui-<komponen>-<varian>` untuk varian.

| Jenis | Contoh |
| --- | --- |
| Akar komponen | `xui-card` |
| Bagian | `xui-card-title` |
| Varian atau ukuran | `xui-card-sm`, `xui-card-interactive` |
| Keadaan | Class Bootstrap (`active`, `disabled`, `show`, `is-invalid`) atau atribut ARIA (`aria-selected="true"`). |

Aturan:

1. Class DoT UI selalu berawalan `xui-`. Class tanpa awalan itu milik Bootstrap 6.
2. Akar komponen memakai class Bootstrap 6 dan class `xui-` bersama-sama. Contoh: `class="card xui-card"`.
3. Warna diatur dengan class `theme-*` Bootstrap 6. Contoh: `btn-solid theme-primary`.
4. Jarak dan tata letak di halaman memakai utilitas Bootstrap 6, misalnya `vstack gap-4` dan `md:d-none`.
5. Jangan menulis atribut `style` untuk warna atau ukuran.

# Komponen React

| Hal | Aturan | Contoh |
| --- | --- | --- |
| Nama komponen | PascalCase, yaitu setiap kata diawali huruf besar. Sama dengan judul komponen. | `EmptyState` |
| Nama file | Sama dengan nama komponen. | `EmptyState.tsx` |
| Nama folder | kebab-case, yaitu huruf kecil dengan tanda hubung. | `components/empty-state/` |
| Tipe props | `<Nama>Props`, diekspor. | `EmptyStateProps` |
| Prop pilihan gaya | `variant`, `tone`, `size`. Nilainya string. | `size="sm"` |
| Prop ya atau tidak | Kata sifat tanpa "is". | `loading`, `disabled`, `pill` |
| Prop peristiwa | Diawali `on`. | `onClose`, `onChange` |
| Prop isi | `children` untuk isi utama. Isi lain diberi nama bagiannya. | `title`, `footer`, `actions` |
| Ekspor | Named export. Tidak ada default export. | `export function Button` |

Semua komponen adalah function component dan memakai hooks. Hooks adalah fungsi React yang namanya diawali `use`, misalnya `useState`.

# File dan folder

| Jenis | Aturan | Contoh |
| --- | --- | --- |
| Spesifikasi | Selalu `spec.md`. | `components/button/spec.md` |
| CSS komponen | `<nama>.css`. | `components/button/button.css` |
| Contoh HTML | `<nama>.example.html`. | `components/button/button.example.html` |
| Atribut `id` di contoh | Diawali nama komponen supaya tidak bentrok. | `id="modalContohForm"` |
