// Isi menu samping. Tanda aktif dihitung otomatis dari alamat halaman.
import { Badge } from '@globalxtreme/dot-ui';
import type { SidebarGroup, SidebarItem } from '@globalxtreme/dot-ui';

const MENU: SidebarGroup[] = [
  {
    id: 'utama',
    items: [
      { id: 'dasbor', label: 'Dasbor', href: '#/', icon: 'speedometer2' },
      { id: 'notifikasi', label: 'Notifikasi', href: '#/notifikasi', icon: 'bell', badge: <Badge tone="danger" appearance="solid">3</Badge> },
    ],
  },
  {
    id: 'kerja',
    heading: 'Kerja',
    items: [
      {
        id: 'tiket',
        label: 'Tiket',
        icon: 'ticket-perforated',
        children: [
          { id: 'tiket-kotak', label: 'Kotak masuk', href: '#/tiket' },
          { id: 'tiket-analitik', label: 'Analitik', href: '#/analitik' },
        ],
      },
      { id: 'board', label: 'Daily Task', href: '#/board', icon: 'kanban' },
      { id: 'log', label: 'Log aktivitas', href: '#/log-aktivitas', icon: 'clock-history' },
    ],
  },
  {
    id: 'manajemen',
    heading: 'Manajemen',
    items: [
      { id: 'pengguna', label: 'Pengguna', href: '#/pengguna', icon: 'people' },
      {
        id: 'akun',
        label: 'Akun dan sistem',
        icon: 'gear',
        children: [
          { id: 'profil', label: 'Profil saya', href: '#/profil' },
          { id: 'pengaturan', label: 'Pengaturan sistem', href: '#/pengaturan' },
        ],
      },
    ],
  },
  {
    id: 'bantuan',
    heading: 'Bantuan',
    items: [
      { id: 'yang-baru', label: 'Yang baru', href: '#/yang-baru', icon: 'stars' },
      { id: 'panduan', label: 'Panduan pengguna', href: '#/panduan', icon: 'journal-text' },
    ],
  },
];

// Butir aktif jika alamatnya sama, atau jika halaman sekarang ada di bawahnya (misalnya #/pengguna untuk /pengguna/ubah).
const cocok = (href: string | undefined, path: string) =>
  href !== undefined && (href === `#${path}` || (href !== '#/' && path.startsWith(`${href.slice(1)}/`)));

const tandai = (item: SidebarItem, path: string): SidebarItem => ({
  ...item,
  active: cocok(item.href, path),
  children: item.children?.map((anak) => tandai(anak, path)),
});

/** Menu dengan butir halaman sekarang ditandai aktif. */
export function menuUntuk(path: string): SidebarGroup[] {
  return MENU.map((kelompok) => ({ ...kelompok, items: kelompok.items.map((item) => tandai(item, path)) }));
}
