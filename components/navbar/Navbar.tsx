import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type NavbarItem = {
  id: string;
  label: ReactNode;
  href: string;
  /** Menandai halaman yang sedang dibuka. */
  active?: boolean;
  disabled?: boolean;
};

export type NavbarProps = {
  /** Nama aplikasi di sisi kiri. Boleh kosong jika `title` diisi. */
  brand?: ReactNode;
  /** Judul halaman di sebelah tombol menu, misalnya "Inbox". Dipakai pada susunan bilah atas dari screenshot. */
  title?: ReactNode;
  /** Kapan tombol menu tampil. `mobile` hanya di layar kecil. `always` di semua lebar layar. Default: mobile. */
  menuButton?: 'mobile' | 'always';
  /** Tanda merek di depan nama, misalnya huruf "GX" atau gambar logo. */
  mark?: ReactNode;
  /** Logo di depan nama, biasanya `<Logo variant="icon" decorative />`. Jika diisi, `mark` diabaikan. */
  logo?: ReactNode;
  /** Tujuan saat merek diklik. Default: "/". */
  brandHref?: string;
  /** Tautan utama. Tersembunyi di layar kecil. */
  items?: NavbarItem[];
  /** Isi sisi kanan: tombol ikon, notifikasi, avatar. */
  actions?: ReactNode;
  /** Jika diisi, tombol menu muncul di layar kecil untuk membuka Sidebar. */
  onMenuClick?: () => void;
  /** Dipanggil saat tautan diklik. Pakai untuk router sisi klien. */
  onNavigate?: (item: NavbarItem, event: MouseEvent<HTMLAnchorElement>) => void;
  /** Navbar menempel di atas saat halaman digulir. */
  sticky?: boolean;
  /** Menampilkan garis proses di tepi bawah. */
  loading?: boolean;
  /** Nama navigasi untuk pembaca layar. Default: "Navigasi utama". */
  label?: string;
  className?: string;
};

export function Navbar({ brand, title, menuButton = 'mobile', mark, logo, brandHref = '/', items = [], actions, onMenuClick, onNavigate, sticky = false, loading = false, label = 'Navigasi utama', className }: NavbarProps) {
  return (
    <header className={cx('navbar xui-navbar', sticky && 'xui-navbar-sticky', className)} aria-busy={loading || undefined}>
      {onMenuClick ? (
        <button type="button" className={cx('xui-icon-button xui-icon-button-md xui-icon-button-ghost', menuButton === 'mobile' && 'lg:d-none')} aria-label="Buka menu" onClick={onMenuClick}>
          <i className="bi bi-list" aria-hidden="true" />
        </button>
      ) : null}
      {brand ? (
        <a className="navbar-brand" href={brandHref}>
          {logo ?? (mark ? <span className="xui-navbar-mark" aria-hidden="true">{mark}</span> : null)}
          <span>{brand}</span>
        </a>
      ) : null}
      {title ? <p className="xui-navbar-title">{title}</p> : null}
      {items.length > 0 ? (
        <nav aria-label={label} className="d-none lg:d-flex align-self-stretch">
          <ul className="xui-navbar-links d-flex">
            {items.map((item) => (
              <li key={item.id} className="nav-item d-flex">
                <a
                  className={cx('nav-link', item.active && 'active', item.disabled && 'disabled')}
                  href={item.href}
                  aria-current={item.active ? 'page' : undefined}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  onClick={(event) => onNavigate?.(item, event)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      {actions ? <div className="xui-navbar-actions">{actions}</div> : null}
      {loading ? <span className="xui-navbar-progress" role="status" aria-label="Memuat halaman" /> : null}
    </header>
  );
}

export type NavbarSearchProps = {
  /** Teks abu-abu di dalam tombol. Default: "Cari". */
  placeholder?: string;
  /** Petunjuk tombol pintas. Default: "⌘K". */
  shortcut?: string;
  /** Dipanggil saat tombol ditekan. Buka dialog pencarian di sini. */
  onClick: () => void;
};

/** Tombol pembuka pencarian untuk sisi kanan Navbar. */
export function NavbarSearch({ placeholder = 'Cari', shortcut = '⌘K', onClick }: NavbarSearchProps) {
  return (
    <button type="button" className="xui-navbar-search" aria-label={`${placeholder}, tombol pintas ${shortcut}`} onClick={onClick}>
      <i className="bi bi-search" aria-hidden="true" />
      <span>{placeholder}</span>
      <kbd>{shortcut}</kbd>
    </button>
  );
}
