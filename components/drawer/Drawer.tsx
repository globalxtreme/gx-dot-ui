import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type DrawerProps = {
  /** Drawer terbuka jika true. */
  open: boolean;
  /** Dipanggil saat pengguna menutup drawer. */
  onClose: () => void;
  /** Judul. Wajib agar bisa dibaca pembaca layar. */
  title: ReactNode;
  /** Keterangan singkat di bawah judul. */
  description?: ReactNode;
  /** Sisi tempat drawer muncul. Default: end (kanan). */
  placement?: 'start' | 'end';
  /** Lebar. Default: md. */
  size?: 'sm' | 'md';
  /** Tombol di kaki drawer. */
  footer?: ReactNode;
  /** Pesan kesalahan di atas isi. */
  error?: ReactNode;
  /** Menampilkan tanda proses dan mengunci tombol tutup. */
  loading?: boolean;
  /** Jika false, drawer tidak bisa ditutup dengan Esc atau klik di luar. Default: true. */
  dismissible?: boolean;
  className?: string;
  children?: ReactNode;
};

export function Drawer({ open, onClose, title, description, placement = 'end', size = 'md', footer, error, loading = false, dismissible = true, className, children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const locked = loading || !dismissible;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx('drawer xui-drawer', placement === 'start' ? 'drawer-start' : 'drawer-end', size === 'sm' && 'xui-drawer-sm', className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-busy={loading || undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (!locked) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !locked) onClose();
      }}
    >
      <div className="drawer-header">
        <div className="min-w-0">
          <h2 className="drawer-title" id={titleId}>{title}</h2>
          {description ? <p className="xui-drawer-description" id={descriptionId}>{description}</p> : null}
        </div>
        <button type="button" className="btn-close" aria-label="Tutup" onClick={onClose} disabled={loading} />
      </div>
      <div className="drawer-body">
        {error ? <div className="alert theme-danger mb-0" role="alert">{error}</div> : null}
        {children}
      </div>
      {footer || loading ? (
        <div className="drawer-footer">
          {loading ? (
            <span className="xui-drawer-busy" role="status">
              <span className="spinner-border spinner-sm" aria-hidden="true" />
              <span>Menyimpan</span>
            </span>
          ) : null}
          {footer}
        </div>
      ) : null}
    </dialog>
  );
}
