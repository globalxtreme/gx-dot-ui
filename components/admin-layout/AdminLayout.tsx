import { useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';
import { Breadcrumb } from '../breadcrumb/Breadcrumb';
import type { BreadcrumbItem } from '../breadcrumb/Breadcrumb';
import { Drawer } from '../drawer/Drawer';
import { Sidebar } from '../sidebar/Sidebar';
import type { SidebarGroup, SidebarItem } from '../sidebar/Sidebar';

export type AdminLayoutProps = {
  /** Nama aplikasi di kepala menu samping, misalnya "Project Connect". */
  brand: ReactNode;
  /** Logo di depan nama aplikasi. Pakai `<Logo variant="icon" decorative />`. */
  logo?: ReactNode;
  /** Tujuan saat nama aplikasi diklik. Default: "#/". */
  brandHref?: string;
  /** Judul halaman di bilah atas. */
  title: ReactNode;
  /** Jejak lokasi di atas isi. Kosongkan untuk menyembunyikan. */
  breadcrumb?: BreadcrumbItem[];
  /** Kelompok menu samping. Butir boleh punya `children` untuk submenu. */
  menu: SidebarGroup[];
  /** Nama menu samping untuk pembaca layar. Default: "Menu utama". */
  menuLabel?: string;
  /** Isi sisi kanan bilah atas: cari, bahasa, mode gelap, notifikasi, profil. */
  actions?: ReactNode;
  /** Isi kiri kaki halaman, misalnya hak cipta. */
  footer?: ReactNode;
  /** Isi kanan kaki halaman, misalnya nomor versi. */
  footerEnd?: ReactNode;
  /** Menu samping dibuat ringkas (hanya ikon) saat pertama tampil. */
  defaultCollapsed?: boolean;
  /** Dipanggil saat menu samping diringkas atau dilebarkan. Pakai untuk menyimpan pilihan pengguna. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Menu dan jejak lokasi menampilkan kerangka. */
  loading?: boolean;
  /** Pesan kesalahan menu samping. */
  menuError?: ReactNode;
  /** Dipanggil saat tautan menu atau jejak lokasi diklik. Pakai untuk router sisi klien. */
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  /** Isi halaman. Biasanya `main.xui-page`. */
  children: ReactNode;
};

const WIDE_SCREEN = '(min-width: 1024px)';

export function AdminLayout({
  brand,
  logo,
  brandHref = '#/',
  title,
  breadcrumb,
  menu,
  menuLabel = 'Menu utama',
  actions,
  footer,
  footerEnd,
  defaultCollapsed = false,
  onCollapsedChange,
  loading = false,
  menuError,
  onNavigate,
  className,
  children,
}: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleMenu = () => {
    const wide = typeof window !== 'undefined' && window.matchMedia(WIDE_SCREEN).matches;
    if (wide) {
      const next = !collapsed;
      setCollapsed(next);
      onCollapsedChange?.(next);
    } else {
      setDrawerOpen(true);
    }
  };

  const navigate = (item: SidebarItem, event: MouseEvent<HTMLAnchorElement>) => {
    setDrawerOpen(false);
    if (item.href) onNavigate?.(item.href, event);
  };

  const brandNode = (
    <a className="xui-admin-brand" href={brandHref} title={collapsed ? String(brand) : undefined}>
      {logo}
      <span className="xui-admin-brand-name">{brand}</span>
    </a>
  );

  return (
    <div className={cx('xui-admin', collapsed && 'xui-admin-collapsed', className)}>
      <div className="xui-admin-aside">
        {brandNode}
        <Sidebar label={menuLabel} groups={menu} collapsed={collapsed} loading={loading} error={menuError} onNavigate={navigate} />
      </div>
      <div className="xui-admin-main">
        <header className="navbar xui-navbar xui-admin-topbar">
          <button
            type="button"
            className="xui-icon-button xui-icon-button-md xui-icon-button-ghost"
            aria-label={collapsed ? 'Lebarkan menu' : 'Ringkas menu'}
            aria-expanded={!collapsed}
            data-xui-admin-toggle
            onClick={toggleMenu}
          >
            <i className="bi bi-list" aria-hidden="true" />
          </button>
          <p className="xui-navbar-title">{title}</p>
          {actions ? <div className="xui-navbar-actions">{actions}</div> : null}
        </header>
        <div className="xui-admin-content">
          {breadcrumb && breadcrumb.length > 0 ? (
            <div className="xui-admin-crumbs">
              <Breadcrumb items={breadcrumb} loading={loading} onNavigate={(item, event) => item.href && onNavigate?.(item.href, event)} />
            </div>
          ) : null}
          {children}
        </div>
        {footer || footerEnd ? (
          <footer className="xui-admin-footer">
            <div>{footer}</div>
            {footerEnd ? <div className="xui-admin-footer-end">{footerEnd}</div> : null}
          </footer>
        ) : null}
      </div>
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title={brand} placement="start" size="sm" className="xui-admin-drawer">
        <Sidebar label={menuLabel} groups={menu} loading={loading} error={menuError} onNavigate={navigate} />
      </Drawer>
    </div>
  );
}
