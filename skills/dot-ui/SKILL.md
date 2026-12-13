---
name: dot-ui
description: Membuat atau mengubah antarmuka (halaman, form, tabel, komponen) memakai design system DoT UI milik GlobalXtreme. Pakai setiap kali diminta menulis kode UI dengan React 19, TypeScript, dan Bootstrap 6 di proyek yang memasang DoT UI, atau saat diminta menambah komponen dan token DoT UI.
---

# Skill DoT UI

Skill ini berisi cara kerja untuk menulis antarmuka dengan DoT UI. Ikuti urutannya. Detail ada di folder `references/` di samping file ini.

## Langkah kerja

1. Baca `references/components.md`. File itu berisi indeks semua komponen, statusnya, dan ringkasan props.
2. Pilih komponen yang sudah ada untuk setiap bagian antarmuka yang diminta. Hanya pakai komponen berstatus `stable`. Untuk detail satu komponen, baca `spec.md` di path yang tertulis di indeks.
3. Untuk jarak, warna, dan ukuran di luar komponen, pakai token. Daftar token ada di `references/tokens.md`.
4. Susun halaman dengan utilitas tata letak Bootstrap 6 (`vstack`, `hstack`, `row`, `gap-*`, awalan breakpoint seperti `md:`). Sintaks yang benar ada di `references/bootstrap6.md`. Contoh halaman utuh ada di `references/recipes.md`.
5. Jika diminta membuat aplikasi admin baru dari nol, jangan menyusun kerangka sendiri. Pakai Template Admin. Caranya ada di `references/recipes.md`, mulai dari judul "Apa itu Template Admin" sampai "Aturan template".
6. Jalankan checklist akhir di bagian bawah file ini sebelum menyerahkan hasil.

## Aturan wajib

1. Nilai desain hanya dari token `--xui-`. Tulis `var(--xui-space-5)`, bukan `16px`.
2. Antarmuka hanya disusun dari komponen DoT UI yang terdaftar di `components/registry.json`.
3. Hanya sintaks Bootstrap 6. Tabel pengganti sintaks Bootstrap 5 ada di `references/bootstrap6.md`.
4. Kode React memakai React 19, function component, hooks, dan TypeScript. Impor komponen dari `@globalxtreme/dot-ui`.
5. Setiap kontrol form punya label. Setiap tombol ikon punya `aria-label`. Setiap ikon hiasan punya `aria-hidden="true"`.
6. Teks antarmuka memakai Bahasa Indonesia yang singkat dan jelas, kecuali pengguna meminta bahasa lain.

## Larangan

1. Jangan menulis warna langsung (`#F9C900`, `rgb()`, `hsl()`, nama warna) atau ukuran langsung (`px`, `rem`, `em`) di CSS, atribut `style`, atau props.
2. Jangan memakai class Bootstrap 5, misalnya `btn-primary`, `form-select`, `d-md-none`, `modal`, `dropdown-menu`, `offcanvas`.
3. Jangan membuat komponen sendiri jika komponen dengan fungsi yang sama sudah ada di registry.
4. Jangan memakai komponen berstatus `deprecated`. Pakai pengganti yang tertulis di kolom status.
5. Jangan memakai komponen berstatus `draft` untuk kode produksi.
6. Jangan memasang `react-bootstrap` atau Tailwind.
7. Jangan mengedit file hasil build. Daftarnya ada di `AGENTS.md`.

## Jika komponen yang dibutuhkan belum ada

1. Periksa lagi `references/components.md`. Sering kali kebutuhan bisa dipenuhi dengan menggabungkan komponen yang ada.
2. Jika memang belum ada, ikuti alur "Menambah komponen baru" di `CONTRIBUTING.md` (di akar repo DoT UI). Alur itu dimulai dengan `npm run ds:new <nama>`.
3. Jika Anda bekerja di proyek pemakai dan tidak bisa mengubah repo DoT UI, susun bagian itu dari utilitas Bootstrap 6 dan token `--xui-`, lalu beri tahu pengguna bahwa komponen tersebut perlu diusulkan ke DoT UI.

## File rujukan

| File | Isi | Kapan dibaca |
| --- | --- | --- |
| `references/components.md` | Indeks komponen dan ringkasan props | Selalu, di awal. |
| `references/tokens.md` | Semua token, kontras, dan pemetaan ke Bootstrap 6 | Saat butuh warna, jarak, atau ukuran. |
| `references/bootstrap6.md` | Sintaks Bootstrap 6, tabel pengganti Bootstrap 5, cara upgrade | Saat menulis class tata letak atau ragu soal sintaks. |
| `references/recipes.md` | Contoh halaman utuh dalam HTML dan React | Saat menyusun halaman. |
| `templates/component/` | Template komponen baru | Dipakai otomatis oleh `npm run ds:new`. |

## Contoh permintaan dan hasil yang benar

### Contoh 1

Permintaan: "buatkan halaman daftar pelanggan dengan filter dan pagination".

Cara berpikir: halaman daftar butuh Navbar, kotak cari (Input), filter (Select), Table, Badge untuk status, Pagination, dan Empty State untuk hasil kosong. Semuanya ada di registry.

Hasil yang benar (ringkas, versi lengkap ada di `references/recipes.md` bagian "Halaman daftar"):

```tsx
import { useState } from 'react';
import { Badge, Button, EmptyState, Input, Pagination, Select, Table } from '@globalxtreme/dot-ui';
import type { TableColumn } from '@globalxtreme/dot-ui';

type Pelanggan = { id: string; nama: string; aktif: boolean };

const KOLOM: TableColumn<Pelanggan>[] = [
  { key: 'nama', header: 'Nama' },
  { key: 'aktif', header: 'Status', render: (p) => <Badge tone={p.aktif ? 'success' : 'neutral'} pill dot>{p.aktif ? 'Aktif' : 'Nonaktif'}</Badge> },
];

export function HalamanPelanggan({ data, total }: { data: Pelanggan[]; total: number }) {
  const [cari, setCari] = useState('');
  const [status, setStatus] = useState('');
  const [halaman, setHalaman] = useState(1);
  return (
    <main className="p-4 vstack gap-5">
      <div className="hstack gap-4 flex-wrap">
        <h1 className="fs-2xl fw-bold mb-0">Pelanggan</h1>
        <Button className="ms-auto">Tambah pelanggan</Button>
      </div>
      <form className="hstack gap-3 flex-wrap align-items-end" role="search" aria-label="Filter pelanggan">
        <Input className="flex-grow-1" label="Cari" type="search" value={cari} onChange={(e) => setCari(e.target.value)} />
        <Select label="Status" placeholder="Semua status" options={[{ value: 'aktif', label: 'Aktif' }, { value: 'nonaktif', label: 'Nonaktif' }]} value={status} onChange={setStatus} />
      </form>
      <Table caption="Daftar pelanggan" columns={KOLOM} rows={data} rowKey={(p) => p.id} empty={<EmptyState size="sm" icon="search" title="Tidak ada pelanggan yang cocok" />} />
      <Pagination page={halaman} pageCount={Math.ceil(total / 10)} onChange={setHalaman} label="Halaman daftar pelanggan" summary={`Total ${total} pelanggan`} />
    </main>
  );
}
```

### Contoh 2

Permintaan: "tambahkan konfirmasi sebelum menghapus tiket".

Cara berpikir: konfirmasi aksi berbahaya memakai Modal ukuran `sm`. Tombol berbahaya memakai Button varian `danger`. Setelah berhasil, tampilkan Toast.

```tsx
import { useState } from 'react';
import { Button, Modal, useToast } from '@globalxtreme/dot-ui';

export function HapusTiket({ onHapus }: { onHapus: () => Promise<void> }) {
  const [buka, setBuka] = useState(false);
  const [proses, setProses] = useState(false);
  const toast = useToast();
  const hapus = async () => {
    setProses(true);
    await onHapus();
    setProses(false);
    setBuka(false);
    toast.show({ tone: 'success', title: 'Tiket dihapus' });
  };
  return (
    <>
      <Button variant="danger-outline" onClick={() => setBuka(true)}>Hapus tiket</Button>
      <Modal
        open={buka}
        onClose={() => setBuka(false)}
        size="sm"
        title="Hapus tiket ini?"
        loading={proses}
        footer={
          <>
            <Button variant="secondary" onClick={() => setBuka(false)}>Batal</Button>
            <Button variant="danger" loading={proses} onClick={hapus}>Hapus</Button>
          </>
        }
      >
        Tiket dan seluruh percakapannya ikut terhapus. Tindakan ini tidak bisa dibatalkan.
      </Modal>
    </>
  );
}
```

### Contoh 3

Permintaan: "buat kartu ringkasan dengan judul, angka besar, dan keterangan, pakai HTML saja".

Cara berpikir: wadahnya Card. Angka besar dan keterangan memakai utilitas teks Bootstrap 6 dan class teks DoT UI. Tidak ada warna atau ukuran yang ditulis langsung.

```html
<section class="card xui-card xui-card-sm">
  <div class="card-body">
    <p class="xui-eyebrow mb-0">Tiket terbuka</p>
    <p class="fs-3xl fw-bold mb-0">128</p>
    <p class="xui-text-muted fs-sm mb-0">12 lebih banyak dari kemarin</p>
  </div>
</section>
```

Hasil yang salah untuk permintaan yang sama: `<div class="card" style="padding: 16px; border-radius: 12px"><h1 style="color: #101827">128</h1></div>`. Salah karena ukuran dan warna ditulis langsung dan tidak memakai class `xui-card`.

## Checklist akhir

Periksa satu per satu sebelum menyerahkan hasil:

- [ ] Semua komponen yang dipakai ada di `references/components.md` dan berstatus `stable`.
- [ ] Tidak ada warna atau ukuran yang ditulis langsung. Semua lewat token `--xui-`, class komponen, atau utilitas Bootstrap 6.
- [ ] Tidak ada class, atribut, atau impor Bootstrap 5.
- [ ] Kode React berupa function component dengan TypeScript, dan mengimpor dari `@globalxtreme/dot-ui`.
- [ ] Setiap kontrol form punya label. Setiap tombol ikon punya `aria-label`.
- [ ] Keadaan memuat, kosong, dan gagal sudah ditangani (prop `loading`, `error`, atau Empty State).
- [ ] Tata letak tetap rapi di layar sempit (periksa pemakaian `flex-wrap` dan awalan breakpoint).
- [ ] Jika bekerja di repo DoT UI: `npm run ds:check` dan `npm run docs:build` selesai tanpa error.
