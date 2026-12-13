// Kerangka aplikasi admin: halaman login, lalu Admin Layout untuk semua halaman lain.
import { useEffect, useState } from 'react';
import { AdminLayout, IconButton, Logo, NavbarSearch, ProfileMenu, SegmentedControl } from '@globalxtreme/dot-ui';
import { PENGGUNA_AKTIF } from './data';
import { menuUntuk } from './menu';
import { HalamanLogin } from './pages/Login';
import { navigate, usePath } from './router';
import { ROUTES } from './routes';
import { HalamanTidakDitemukan } from './views/TidakDitemukan';

const NAMA_APLIKASI = 'Project Connect';
const VERSI = '2026.12.12.6';
const KUNCI_RINGKAS = 'dot-ui-admin-menu-ringkas';
const KUNCI_TEMA = 'dot-ui-admin-tema';

export function App() {
  const path = usePath();
  const [masuk, setMasuk] = useState(() => sessionStorage.getItem('dot-ui-admin-masuk') === '1');
  const [bahasa, setBahasa] = useState('id');
  const [gelap, setGelap] = useState(() => localStorage.getItem(KUNCI_TEMA) === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', gelap ? 'dark' : 'light');
    localStorage.setItem(KUNCI_TEMA, gelap ? 'dark' : 'light');
  }, [gelap]);

  const route = ROUTES.find((item) => item.path === path);

  useEffect(() => {
    document.title = `${route?.title ?? 'Halaman tidak ditemukan'} · ${NAMA_APLIKASI}`;
  }, [route]);

  if (!masuk || path === '/login') {
    return (
      <HalamanLogin
        onMasuk={async (username, password) => {
          // Ganti dengan panggilan API login. Contoh ini menerima username dan password apa pun yang tidak kosong.
          await new Promise((selesai) => setTimeout(selesai, 600));
          const berhasil = username.trim() !== '' && password !== '';
          if (berhasil) {
            sessionStorage.setItem('dot-ui-admin-masuk', '1');
            setMasuk(true);
            navigate('/');
          }
          return berhasil;
        }}
      />
    );
  }

  const keluar = () => {
    sessionStorage.removeItem('dot-ui-admin-masuk');
    setMasuk(false);
    navigate('/login');
  };

  return (
    <AdminLayout
      brand={NAMA_APLIKASI}
      logo={<Logo variant="icon" decorative />}
      title={route?.title ?? 'Halaman tidak ditemukan'}
      breadcrumb={[{ label: 'Beranda', href: '#/', icon: 'house' }, ...(route?.parents ?? []), { label: route?.title ?? 'Tidak ditemukan' }]}
      menu={menuUntuk(path)}
      defaultCollapsed={localStorage.getItem(KUNCI_RINGKAS) === '1'}
      onCollapsedChange={(ringkas) => localStorage.setItem(KUNCI_RINGKAS, ringkas ? '1' : '0')}
      actions={
        <>
          <NavbarSearch onClick={() => navigate('/panduan')} />
          <IconButton label="Muat ulang" tone="primary" size="md" icon={<i className="bi bi-arrow-clockwise" aria-hidden="true" />} onClick={() => window.location.reload()} />
          <SegmentedControl
            label="Bahasa"
            size="sm"
            value={bahasa}
            onChange={setBahasa}
            options={[
              { value: 'en', label: 'EN' },
              { value: 'id', label: 'ID' },
            ]}
          />
          <IconButton
            label={gelap ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            ghost
            size="md"
            aria-pressed={gelap}
            icon={<i className={gelap ? 'bi bi-sun' : 'bi bi-moon-stars'} aria-hidden="true" />}
            onClick={() => setGelap(!gelap)}
          />
          <IconButton label="Notifikasi, 3 belum dibaca" soft size="md" icon={<i className="bi bi-bell" aria-hidden="true" />} onClick={() => navigate('/notifikasi')} />
          <ProfileMenu
            name={PENGGUNA_AKTIF.nama}
            role={PENGGUNA_AKTIF.role}
            email={PENGGUNA_AKTIF.email}
            initials={PENGGUNA_AKTIF.inisial}
            items={[
              { id: 'profil', title: 'Profil saya', icon: 'person', href: '#/profil' },
              { id: 'pengaturan', title: 'Pengaturan', icon: 'gear', href: '#/pengaturan' },
            ]}
            onSignOut={keluar}
            footerText={`Versi ${VERSI}`}
          />
        </>
      }
      footer="© 2026 GlobalXtreme"
      footerEnd={`Versi ${VERSI}`}
    >
      {route ? route.render() : <HalamanTidakDitemukan />}
    </AdminLayout>
  );
}
