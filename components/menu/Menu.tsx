import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Menu as BootstrapMenu } from 'bootstrap';
import { cx } from '../../src/cx';

export type MenuItem = {
  id: string;
  label: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon?: string;
  /** Dipanggil saat butir dipilih. */
  onSelect?: () => void;
  /** Jika diisi, butir menjadi tautan. */
  href?: string;
  /** Aksi berbahaya, misalnya hapus. Teks berwarna merah. */
  danger?: boolean;
  disabled?: boolean;
  /** Menaruh garis pemisah di atas butir ini. */
  dividerBefore?: boolean;
};

export type MenuPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'right-start' | 'left-start';

export type MenuProps = {
  /** Isi tombol pembuka. Untuk tombol ikon, isi dengan elemen ikon. */
  trigger: ReactNode;
  /** Nama tombol pembuka untuk pembaca layar. Wajib jika `trigger` hanya ikon. */
  triggerLabel?: string;
  /** Class tombol pembuka. Default: tombol outline sekunder. */
  triggerClassName?: string;
  items: MenuItem[];
  /** Posisi menu terhadap tombol. Default: bottom-start. */
  placement?: MenuPlacement;
  /** Tombol pembuka tidak bisa diklik. */
  disabled?: boolean;
  /** Mengganti daftar dengan tanda memuat. */
  loading?: boolean;
  /** Mengganti daftar dengan pesan kesalahan. */
  error?: ReactNode;
  className?: string;
};

export function Menu({ trigger, triggerLabel, triggerClassName = 'xui-button btn-outline theme-secondary', items, placement = 'bottom-start', disabled = false, loading = false, error, className }: MenuProps) {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = button.current;
    if (!element) return undefined;
    const instance = new BootstrapMenu(element, { placement });
    return () => instance.dispose();
  }, [placement]);

  return (
    <span className={cx('xui-menu-wrap', className)}>
      <button ref={button} type="button" className={triggerClassName} data-bs-toggle="menu" aria-expanded="false" aria-label={triggerLabel} disabled={disabled}>
        {trigger}
      </button>
      <div className="menu xui-menu" aria-busy={loading || undefined}>
        {error ? (
          <p className="xui-menu-message xui-menu-message-error" role="alert">{error}</p>
        ) : loading ? (
          <p className="xui-menu-message" role="status">
            <span className="spinner-border spinner-sm" aria-hidden="true" />
            <span>Memuat</span>
          </p>
        ) : (
          items.map((item) => {
            const classes = cx('menu-item', item.danger && 'xui-menu-item-danger', item.disabled && 'disabled');
            const content = (
              <>
                {item.icon ? <i className={`bi bi-${item.icon}`} aria-hidden="true" /> : null}
                <span>{item.label}</span>
              </>
            );
            return (
              <span key={item.id} className="d-contents">
                {item.dividerBefore ? <hr className="menu-divider" /> : null}
                {item.href ? (
                  <a className={classes} href={item.href} aria-disabled={item.disabled || undefined} tabIndex={item.disabled ? -1 : undefined} onClick={item.onSelect}>
                    {content}
                  </a>
                ) : (
                  <button type="button" className={classes} disabled={item.disabled} onClick={item.onSelect}>
                    {content}
                  </button>
                )}
              </span>
            );
          })
        )}
      </div>
    </span>
  );
}
