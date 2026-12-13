// Router hash sederhana. Alamat halaman ditulis setelah tanda #, misalnya #/pengguna.
// Router hash tidak butuh pengaturan server, jadi aplikasi bisa dibuka dari hosting statis mana pun.
// Jika tim memakai React Router, ganti file ini dan biarkan file lain tetap sama.
import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const readPath = () => {
  const path = window.location.hash.replace(/^#/, '');
  return path === '' ? '/' : path;
};

/** Alamat halaman yang sedang dibuka, misalnya "/pengguna". */
export function usePath(): string {
  return useSyncExternalStore(subscribe, readPath, () => '/');
}

/** Pindah halaman dari kode, misalnya setelah form disimpan. */
export function navigate(path: string) {
  window.location.hash = path;
}
