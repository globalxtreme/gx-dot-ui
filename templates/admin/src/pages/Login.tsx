// HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build
// Sumber: content/pages/login.md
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
