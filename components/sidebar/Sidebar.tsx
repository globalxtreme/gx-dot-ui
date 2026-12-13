import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type SidebarItem = {
  id: string;
  label: string;
  href: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-", misalnya "house". */
  icon?: string;
  /** Badge di sisi kanan, misalnya jumlah. */
  badge?: ReactNode;
  /** Menandai halaman yang sedang dibuka. */
  active?: boolean;
  disabled?: boolean;
};

export type SidebarGroup = {
  id: string;
  /** Judul kelompok dengan huruf besar kecil. */
  heading?: string;
  items: SidebarItem[];
};

export type SidebarProps = {
  /** Nama navigasi untuk pembaca layar, misalnya "Menu Spaces". */
  label: string;
  groups: SidebarGroup[];
  /** Isi di atas daftar, misalnya judul atau kotak cari. */
  header?: ReactNode;
  /** Isi di bawah daftar, misalnya profil pengguna. */
  footer?: ReactNode;
  /** Hanya menampilkan ikon. Setiap butir wajib punya `icon`. */
  collapsed?: boolean;
  /** Mengganti daftar dengan kerangka. */
  loading?: boolean;
  /** Mengganti daftar dengan pesan kesalahan. */
  error?: ReactNode;
  /** Dipanggil saat butir diklik. Pakai untuk router sisi klien. */
  onNavigate?: (item: SidebarItem, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
};

export function Sidebar({ label, groups, header, footer, collapsed = false, loading = false, error, onNavigate, className }: SidebarProps) {
  return (
    <aside className={cx('xui-sidebar', collapsed && 'xui-sidebar-rail', className)}>
      {header ? <div className="xui-sidebar-header">{header}</div> : null}
      <nav aria-label={label} aria-busy={loading || undefined}>
        {error ? (
          <div className="alert theme-danger mb-0" role="alert">{error}</div>
        ) : loading ? (
          <div className="placeholder-glow vstack gap-3" role="status">
            <span className="visually-hidden">Memuat menu</span>
            <span className="placeholder placeholder-lg w-100" />
            <span className="placeholder placeholder-lg w-100" />
            <span className="placeholder placeholder-lg w-75" />
          </div>
        ) : (
          groups.map((group) => (
            <div key={group.id} className="xui-sidebar-group">
              {group.heading ? <p className="xui-sidebar-heading">{group.heading}</p> : null}
              <ul className="xui-sidebar-list">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a
                      className={cx('xui-sidebar-link', item.active && 'active', item.disabled && 'disabled')}
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      aria-current={item.active ? 'page' : undefined}
                      aria-disabled={item.disabled || undefined}
                      tabIndex={item.disabled ? -1 : undefined}
                      onClick={(event) => onNavigate?.(item, event)}
                    >
                      {item.icon ? <i className={`bi bi-${item.icon}`} aria-hidden="true" /> : null}
                      <span className="xui-sidebar-label">{item.label}</span>
                      {item.badge}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </nav>
      {footer ? <div className="xui-sidebar-footer">{footer}</div> : null}
    </aside>
  );
}
