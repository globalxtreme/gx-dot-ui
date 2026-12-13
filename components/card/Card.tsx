import { useId, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type CardPadding = 'sm' | 'md' | 'lg';

export type CardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** Judul di kepala card. */
  title?: ReactNode;
  /** Keterangan kecil di bawah judul. */
  subtitle?: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". Tampil di kotak kecil sebelum judul. */
  icon?: string;
  /** Menambah tombol untuk menyembunyikan dan menampilkan isi. */
  collapsible?: boolean;
  /** Isi tersembunyi saat pertama tampil. Hanya berlaku jika `collapsible`. */
  defaultCollapsed?: boolean;
  /** Tombol atau tautan di sisi kanan kepala card. */
  actions?: ReactNode;
  /** Isi kaki card, misalnya tombol Simpan. */
  footer?: ReactNode;
  /** Jarak dalam. Default: md. */
  padding?: CardPadding;
  /** Menampilkan kerangka abu-abu selama data dimuat. */
  loading?: boolean;
  /** Pesan kesalahan. Menggantikan isi card. */
  error?: ReactNode;
  /** Card tampak redup dan tidak bisa diklik. */
  disabled?: boolean;
  children?: ReactNode;
};

const PADDING_CLASS: Record<CardPadding, string | false> = { sm: 'xui-card-sm', md: false, lg: 'xui-card-lg' };

export function Card({ title, subtitle, icon, collapsible = false, defaultCollapsed = false, actions, footer, padding = 'md', loading = false, error, disabled = false, className, children, ...rest }: CardProps) {
  const hasHeader = Boolean(title || subtitle || actions || collapsible);
  const bodyId = useId();
  const [collapsed, setCollapsed] = useState(collapsible && defaultCollapsed);
  const hidden = collapsible && collapsed;
  return (
    <section
      className={cx('card xui-card', PADDING_CLASS[padding], disabled && 'xui-card-disabled', error ? 'xui-card-error' : false, hidden && 'xui-card-collapsed', className)}
      aria-busy={loading || undefined}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {hasHeader ? (
        <header className="card-header">
          <div className={icon ? 'xui-card-heading' : 'min-w-0'}>
            {icon ? <span className="xui-card-icon" aria-hidden="true"><i className={`bi bi-${icon}`} /></span> : null}
            {icon ? (
              <div className="min-w-0">
                {title ? <h3 className="xui-card-title">{title}</h3> : null}
                {subtitle ? <p className="xui-card-subtitle">{subtitle}</p> : null}
              </div>
            ) : (
              <>
                {title ? <h3 className="xui-card-title">{title}</h3> : null}
                {subtitle ? <p className="xui-card-subtitle">{subtitle}</p> : null}
              </>
            )}
          </div>
          {actions || collapsible ? (
            <div className="hstack gap-2 ms-auto">
              {actions}
              {collapsible ? (
                <button type="button" className="xui-icon-button" aria-label={collapsed ? 'Tampilkan isi' : 'Sembunyikan isi'} aria-expanded={!collapsed} aria-controls={bodyId} onClick={() => setCollapsed((value) => !value)}>
                  <i className={cx('bi', collapsed ? 'bi-chevron-down' : 'bi-chevron-up')} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}
        </header>
      ) : null}
      <div className="card-body" id={bodyId} hidden={hidden || undefined}>
        {error ? (
          <div className="alert theme-danger mb-0" role="alert">{error}</div>
        ) : loading ? (
          <div className="placeholder-glow" role="status">
            <span className="visually-hidden">Memuat</span>
            <span className="placeholder w-100" />
            <span className="placeholder w-75" />
            <span className="placeholder w-50" />
          </div>
        ) : (
          children
        )}
      </div>
      {footer && !hidden ? <footer className="card-footer">{footer}</footer> : null}
    </section>
  );
}
