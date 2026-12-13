Token adalah nama untuk nilai desain. Semua token DoT UI berawalan `--xui-` dan tersedia sebagai variabel CSS. Sumbernya satu file: `tokens/tokens.json`.

Cara memakai token di CSS:

```css
.kotak-saya {
  padding: var(--xui-space-5);
  border-radius: var(--xui-radius-lg);
  background-color: var(--xui-bg-surface);
  color: var(--xui-text);
}
```

Ada dua lapis token warna:

- **Primitif**. Warna mentah, misalnya `--xui-color-yellow-500`. Jangan dipakai langsung di komponen.
- **Semantik**. Warna menurut perannya, misalnya `--xui-primary` atau `--xui-text-muted`. Ini yang dipakai di komponen. Nilainya berganti otomatis di mode gelap.

Mode gelap aktif jika elemen `<html>` diberi atribut `data-bs-theme="dark"`. Token semantik ditulis dengan fungsi CSS `light-dark()`, sehingga satu variabel menyimpan dua nilai.

Kolom "Sumber" pada tabel berarti:

- `PPT`: nilai dari dokumen merek.
- `UI`: nilai diukur dari screenshot aplikasi.
- `KETETAPAN`: nilai tidak terlihat di referensi dan ditetapkan sebagai standar DoT UI. Alasannya ada di kolom catatan.

<!-- build:tokens -->
