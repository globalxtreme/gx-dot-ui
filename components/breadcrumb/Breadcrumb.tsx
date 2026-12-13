import type { MouseEvent } from 'react';
import { cx } from '../../src/cx';

export type BreadcrumbItem = {
  /** Teks tautan. */
  label: string;
  /** Tujuan tautan. Butir terakhir adalah halaman yang sedang dibuka dan tidak perlu href. */
  href?: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-", misalnya "house". */
  icon?: string;
  /** Butir tidak bisa diklik, misalnya karena pengguna tidak punya akses. */
  disabled?: boolean;
};

export type BreadcrumbProps = {
  /** Urutan halaman dari yang paling atas. Butir terakhir adalah halaman sekarang. */
  items: BreadcrumbItem[];
  /** Nama navigasi untuk pembaca layar. Default: "Lokasi halaman". */
  label?: string;
  /** Menampilkan kerangka saat judul halaman belum dimuat. */
  loading?: boolean;
  /** Dipanggil saat butir diklik. Pakai untuk router sisi klien. */
  onNavigate?: (item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
};

export function Breadcrumb({ items, label = 'Lokasi halaman', loading = false, onNavigate, className }: BreadcrumbProps) {
  if (loading) {
    return (
      <nav aria-label={label} aria-busy="true" className={cx('xui-breadcrumb placeholder-glow', className)}>
        <span className="visually-hidden">Memuat lokasi halaman</span>
        <span className="placeholder xui-breadcrumb-placeholder" aria-hidden="true" />
      </nav>
    );
  }
  return (
    <nav aria-label={label} className={cx('xui-breadcrumb', className)}>
      <ol className="breadcrumb">
        {items.flatMap((item, index) => {
          const current = index === items.length - 1;
          const content = (
            <>
              {item.icon ? <i className={`bi bi-${item.icon}`} aria-hidden="true" /> : null}
              <span>{item.label}</span>
            </>
          );
          const node = (
            <li key={`item-${index}`} className="breadcrumb-item" aria-current={current ? 'page' : undefined}>
              {current || !item.href || item.disabled ? (
                <span className={cx('breadcrumb-link', current && 'active', item.disabled && 'disabled')} aria-disabled={item.disabled || undefined}>
                  {content}
                </span>
              ) : (
                <a className="breadcrumb-link" href={item.href} onClick={(event) => onNavigate?.(item, event)}>
                  {content}
                </a>
              )}
            </li>
          );
          return index === 0 ? [node] : [<li key={`divider-${index}`} className="breadcrumb-divider" aria-hidden="true" />, node];
        })}
      </ol>
    </nav>
  );
}
