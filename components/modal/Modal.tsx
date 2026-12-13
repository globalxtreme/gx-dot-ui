import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export type ModalProps = {
  /** Modal terbuka jika true. */
  open: boolean;
  /** Dipanggil saat pengguna menutup Modal (tombol tutup, tombol Esc, atau klik di luar). */
  onClose: () => void;
  /** Judul modal. Wajib agar bisa dibaca pembaca layar. */
  title: ReactNode;
  /** Keterangan singkat di bawah judul. */
  description?: ReactNode;
  /** Lebar modal. Default: md. */
  size?: ModalSize;
  /** Tombol di kaki modal, misalnya Batal dan Simpan. */
  footer?: ReactNode;
  /** Pesan kesalahan di atas isi. */
  error?: ReactNode;
  /** Menampilkan tanda proses dan mengunci tombol tutup. */
  loading?: boolean;
  /** Jika false, Modal tidak bisa ditutup dengan Esc atau klik di luar. Default: true. */
  dismissible?: boolean;
  className?: string;
  children?: ReactNode;
};

const SIZE_CLASS: Record<ModalSize, string | false> = { sm: 'dialog-sm', md: false, lg: 'dialog-lg', xl: 'dialog-xl' };

export function Modal({ open, onClose, title, description, size = 'md', footer, error, loading = false, dismissible = true, className, children }: ModalProps) {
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
      className={cx('dialog xui-modal', SIZE_CLASS[size], className)}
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
      <div className="dialog-header">
        <div className="min-w-0">
          <h2 className="dialog-title" id={titleId}>{title}</h2>
          {description ? <p className="xui-modal-description" id={descriptionId}>{description}</p> : null}
        </div>
        <button type="button" className="btn-close" aria-label="Tutup" onClick={onClose} disabled={loading} />
      </div>
      <div className="dialog-body">
        {error ? <div className="alert theme-danger" role="alert">{error}</div> : null}
        {children}
      </div>
      {footer || loading ? (
        <div className="dialog-footer">
          {loading ? (
            <span className="xui-modal-busy" role="status">
              <span className="spinner-border spinner-sm" aria-hidden="true" />
              <span>Memproses</span>
            </span>
          ) : null}
          {footer}
        </div>
      ) : null}
    </dialog>
  );
}
