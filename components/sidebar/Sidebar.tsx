import { useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type SidebarItem = {
  id: string;
  label: string;
  /** Tujuan tautan. Boleh kosong untuk butir yang punya `children`. */
  href?: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-", misalnya "house". */
  icon?: string;
  /** Badge di sisi kanan, misalnya jumlah. */
  badge?: ReactNode;
  /** Menandai halaman yang sedang dibuka. */
  active?: boolean;
  disabled?: boolean;
  /** Submenu satu tingkat. Butir induk menjadi tombol buka tutup. */
  children?: SidebarItem[];
  /** Submenu terbuka saat pertama tampil. Otomatis terbuka jika salah satu anaknya `active`. */
  defaultOpen?: boolean;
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
                {group.items.map((item) =>
                  item.children && item.children.length > 0 ? (
                    <SidebarParent key={item.id} item={item} collapsed={collapsed} onNavigate={onNavigate} />
                  ) : (
                    <li key={item.id}>
                      <SidebarLink item={item} collapsed={collapsed} onNavigate={onNavigate} />
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))
        )}
      </nav>
      {footer ? <div className="xui-sidebar-footer">{footer}</div> : null}
    </aside>
  );
}

type LinkProps = {
  item: SidebarItem;
  collapsed: boolean;
  onNavigate?: SidebarProps['onNavigate'];
};

function SidebarLink({ item, collapsed, onNavigate }: LinkProps) {
  return (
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
  );
}

function SidebarParent({ item, collapsed, onNavigate }: LinkProps) {
  const children = item.children ?? [];
  const childActive = children.some((child) => child.active);
  const [open, setOpen] = useState(item.defaultOpen ?? childActive);
  if (collapsed) {
    // Mode rail hanya menampilkan ikon. Induk menjadi tautan ke anak yang aktif atau anak pertama.
    const target = children.find((child) => child.active) ?? children[0];
    return (
      <li>
        <SidebarLink item={{ ...item, href: target?.href, active: childActive, children: undefined }} collapsed onNavigate={(_, event) => { if (target) onNavigate?.(target, event); }} />
      </li>
    );
  }
  return (
    <li>
      <details className="xui-sidebar-sub" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary className={cx('xui-sidebar-link', childActive && 'xui-sidebar-link-parent', item.disabled && 'disabled')} aria-disabled={item.disabled || undefined}>
          {item.icon ? <i className={`bi bi-${item.icon}`} aria-hidden="true" /> : null}
          <span className="xui-sidebar-label">{item.label}</span>
          {item.badge}
          <i className="bi bi-chevron-down xui-sidebar-caret" aria-hidden="true" />
        </summary>
        <ul className="xui-sidebar-sublist">
          {children.map((child) => (
            <li key={child.id}>
              <SidebarLink item={child} collapsed={false} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}
