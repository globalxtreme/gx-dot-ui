# Halaman login

Halaman login punya dua bagian. Di kiri ada form di atas latar halaman yang terang. Di kanan ada panel gelap bersudut bulat berisi hiasan dan kalimat ajakan. Di layar di bawah 1024px, panel disembunyikan dan form tampil sendiri.

Ukuran yang diukur dari screenshot: lebar form 410px (dibulatkan menjadi `--xui-size-form`, 416px), tinggi input dan tombol 44px (ukuran `lg`), sudut input 8px (`--xui-radius-md`).

Susunan:

1. `div.xui-auth` sebagai pembungkus.
2. `main.xui-auth-main` berisi `form.xui-auth-form`.
3. Di dalam form, dari atas: baris `div.xui-auth-top` (pilihan bahasa dan tombol mode gelap), logo, judul `h1.xui-auth-title`, Input email dengan latar biru muda, Password Input dengan tautan "Lupa password?" di kanan label, tombol utama selebar form, tombol masuk lewat GX Heart, tautan ke aplikasi lain, dan kaki `p.xui-auth-foot`.
4. `aside.xui-auth-panel` dengan `data-bs-theme="dark"`. Atribut ini membuat token di dalamnya memakai nilai mode gelap.

Kode HTML:

```html
<div class="xui-auth xui-preview-short">
  <main class="xui-auth-main">
    <form class="xui-auth-form" novalidate>
      <div class="xui-auth-top">
        <div class="xui-segmented xui-segmented-sm" role="radiogroup" aria-label="Bahasa">
          <label class="xui-segmented-option"><input type="radio" name="loginBahasa" value="en"><span>EN</span></label>
          <label class="xui-segmented-option"><input type="radio" name="loginBahasa" value="id" checked><span>ID</span></label>
        </div>
        <button type="button" class="xui-icon-button" aria-label="Ganti ke mode gelap"><i class="bi bi-moon" aria-hidden="true"></i></button>
      </div>
      <a class="xui-logo xui-logo-wordmark" href="#loginBeranda" aria-label="GlobalXtreme, ke halaman utama"></a>
      <div class="vstack gap-1">
        <h1 class="xui-auth-title">Selamat datang di GlobalXtreme</h1>
        <p class="xui-text-muted mb-0">Masuk untuk mengelola tiket dan pekerjaan tim.</p>
      </div>
      <div class="form-field xui-field">
        <label for="loginEmail" class="form-label">Email atau username</label>
        <div class="xui-input-group">
          <span class="xui-input-icon xui-input-icon-start" aria-hidden="true"><i class="bi bi-person"></i></span>
          <input type="text" class="form-control xui-input form-control-lg xui-input-tinted" id="loginEmail" autocomplete="username" value="dewi.lestari" required>
          <span class="xui-input-icon xui-input-icon-end xui-input-icon-success" aria-hidden="true"><i class="bi bi-check-circle-fill"></i></span>
        </div>
      </div>
      <div class="form-field xui-field">
        <div class="xui-field-label-row">
          <label for="loginPassword" class="form-label">Password</label>
          <a href="#loginLupa">Lupa password?</a>
        </div>
        <div class="xui-password">
          <span class="xui-input-icon xui-input-icon-start" aria-hidden="true"><i class="bi bi-lock"></i></span>
          <input type="password" class="form-control xui-input xui-password-input form-control-lg xui-input-tinted" id="loginPassword" autocomplete="current-password" required>
          <button type="button" class="xui-password-toggle" aria-label="Tampilkan password" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button>
        </div>
      </div>
      <button type="submit" class="xui-button btn-solid theme-primary btn-lg w-100"><span>Masuk</span><i class="bi bi-arrow-right" aria-hidden="true"></i></button>
      <button type="button" class="xui-button btn-outline theme-secondary btn-lg w-100"><i class="bi bi-heart" aria-hidden="true"></i><span>Masuk dengan GX Heart</span></button>
      <p class="text-center mb-0">Bukan ruang kerja Anda? <a href="#loginLain">Masuk ke Project Connect</a></p>
      <p class="xui-auth-foot">© 2026 GlobalXtreme · Versi 2026.12.12.6</p>
    </form>
  </main>
  <aside class="xui-auth-panel" data-bs-theme="dark">
    <p class="xui-eyebrow mb-0">CS Connect</p>
    <div class="xui-auth-art" aria-hidden="true">
      <span class="xui-auth-art-card"><i class="bi bi-calendar-week"></i>Minggu ini</span>
      <span class="xui-auth-art-card"><i class="bi bi-megaphone"></i>Kabar terbaru</span>
      <span class="xui-auth-art-card"><i class="bi bi-kanban"></i>Board</span>
      <span class="xui-auth-art-card"><i class="bi bi-person-check"></i>Tugas saya</span>
    </div>
    <div class="vstack gap-3">
      <p class="xui-auth-tagline">Rencanakan pekerjaan. Pantau setiap tugas. <span class="xui-auth-accent">Selesaikan bersama.</span></p>
      <p class="xui-text-secondary mb-0">Satu tempat untuk tiket, board, dan laporan tim.</p>
    </div>
  </aside>
</div>
```
PREVIEW

Kode React:

```tsx
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, IconButton, Input, Logo, PasswordInput, SegmentedControl } from '@globalxtreme/dot-ui';

export function HalamanLogin({ onMasuk }: { onMasuk: (username: string, password: string) => Promise<boolean> }) {
  const [bahasa, setBahasa] = useState('id');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [proses, setProses] = useState(false);
  const [gagal, setGagal] = useState(false);

  const kirim = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProses(true);
    setGagal(false);
    const berhasil = await onMasuk(username, password);
    setProses(false);
    if (!berhasil) setGagal(true);
  };

  return (
    <div className="xui-auth">
      <main className="xui-auth-main">
        <form className="xui-auth-form" noValidate onSubmit={kirim}>
          <div className="xui-auth-top">
            <SegmentedControl label="Bahasa" size="sm" value={bahasa} onChange={setBahasa} options={[{ value: 'en', label: 'EN' }, { value: 'id', label: 'ID' }]} />
            <IconButton label="Ganti ke mode gelap" icon="moon" />
          </div>
          <Logo href="/" label="GlobalXtreme, ke halaman utama" />
          <div className="vstack gap-1">
            <h1 className="xui-auth-title">Selamat datang di GlobalXtreme</h1>
            <p className="xui-text-muted mb-0">Masuk untuk mengelola tiket dan pekerjaan tim.</p>
          </div>
          {gagal ? <Alert tone="danger">Email, username, atau password salah.</Alert> : null}
          <Input
            label="Email atau username"
            size="lg"
            tinted
            required
            autoComplete="username"
            iconStart={<i className="bi bi-person" />}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <PasswordInput
            label="Password"
            size="lg"
            tinted
            required
            iconStart={<i className="bi bi-lock" />}
            labelAction={<a href="/lupa-password">Lupa password?</a>}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" size="lg" block loading={proses} iconEnd={<i className="bi bi-arrow-right" aria-hidden="true" />}>Masuk</Button>
          <Button type="button" variant="secondary" size="lg" block iconStart={<i className="bi bi-heart" aria-hidden="true" />}>Masuk dengan GX Heart</Button>
          <p className="text-center mb-0">Bukan ruang kerja Anda? <a href="/project-connect">Masuk ke Project Connect</a></p>
          <p className="xui-auth-foot">© 2026 GlobalXtreme · Versi 2026.12.12.6</p>
        </form>
      </main>
      <aside className="xui-auth-panel" data-bs-theme="dark">
        <p className="xui-eyebrow mb-0">CS Connect</p>
        <div className="xui-auth-art" aria-hidden="true">
          <span className="xui-auth-art-card"><i className="bi bi-calendar-week" />Minggu ini</span>
          <span className="xui-auth-art-card"><i className="bi bi-megaphone" />Kabar terbaru</span>
          <span className="xui-auth-art-card"><i className="bi bi-kanban" />Board</span>
          <span className="xui-auth-art-card"><i className="bi bi-person-check" />Tugas saya</span>
        </div>
        <div className="vstack gap-3">
          <p className="xui-auth-tagline">Rencanakan pekerjaan. Pantau setiap tugas. <span className="xui-auth-accent">Selesaikan bersama.</span></p>
          <p className="xui-text-secondary mb-0">Satu tempat untuk tiket, board, dan laporan tim.</p>
        </div>
      </aside>
    </div>
  );
}
```
