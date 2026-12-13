import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type PageHeroProps = {
  /** Label kecil huruf besar di atas judul, misalnya "Management". */
  eyebrow?: ReactNode;
  /** Judul halaman. */
  title: ReactNode;
  /** Keterangan satu atau dua kalimat. */
  description?: ReactNode;
  /** Tombol aksi di bawah keterangan. Pakai Button `pill` ukuran `sm`. Paling banyak satu tombol utama. */
  actions?: ReactNode;
  /** Isi kotak di pojok kanan atas, misalnya status muat ulang otomatis. */
  aside?: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-" untuk hiasan samar di pojok kanan bawah. */
  icon?: string;
  /** Gaya. `banner` berlatar krem bergradasi. `plain` tanpa latar. Default: banner. */
  variant?: 'banner' | 'plain';
  /** Tingkat judul. Default: h1 untuk banner, h2 untuk plain. */
  headingLevel?: 'h1' | 'h2' | 'h3';
  /** Mengganti judul dan keterangan dengan kerangka. */
  loading?: boolean;
  /** Pesan kesalahan di bawah kepala halaman. */
  error?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, description, actions, aside, icon, variant = 'banner', headingLevel, loading = false, error, className }: PageHeroProps) {
  const Heading = headingLevel ?? (variant === 'banner' ? 'h1' : 'h2');
  return (
    <header className={cx('xui-page-hero', variant === 'plain' && 'xui-page-hero-plain', className)} aria-busy={loading || undefined}>
      <div className="xui-page-hero-main">
        {eyebrow ? <p className="xui-eyebrow mb-0">{eyebrow}</p> : null}
        {loading ? (
          <div className="placeholder-glow vstack gap-2" role="status">
            <span className="visually-hidden">Memuat kepala halaman</span>
            <span className="placeholder placeholder-lg w-50" />
            <span className="placeholder w-75" />
          </div>
        ) : (
          <>
            <Heading className="xui-page-hero-title">{title}</Heading>
            {description ? <p className="xui-page-hero-text">{description}</p> : null}
          </>
        )}
        {actions ? <div className="xui-page-hero-actions">{actions}</div> : null}
      </div>
      {aside ? <div className="xui-page-hero-aside">{aside}</div> : null}
      {icon && variant === 'banner' ? <i className={`bi bi-${icon} xui-page-hero-mark`} aria-hidden="true" /> : null}
      {error ? <div className="alert theme-danger mb-0 xui-page-hero-error" role="alert">{error}</div> : null}
    </header>
  );
}
