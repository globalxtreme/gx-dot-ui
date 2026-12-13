import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type EmptyStateProps = {
  /** Kalimat utama, misalnya "Belum ada tugas". */
  title: ReactNode;
  /** Penjelasan dan langkah berikutnya. */
  description?: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". Default: "inbox". */
  icon?: string;
  /** Tombol tindak lanjut, misalnya "Buat tugas". */
  actions?: ReactNode;
  /** Ukuran. Default: md. Pakai sm di dalam Card atau Table. */
  size?: 'sm' | 'md';
  /** Makna. `error` dipakai saat data gagal dimuat. Default: neutral. */
  tone?: 'neutral' | 'error';
  /** Mengganti ikon dengan spinner. */
  loading?: boolean;
  /** Tampak redup, misalnya saat fitur belum tersedia untuk role pengguna. */
  disabled?: boolean;
  className?: string;
};

export function EmptyState({ title, description, icon = 'inbox', actions, size = 'md', tone = 'neutral', loading = false, disabled = false, className }: EmptyStateProps) {
  const isError = tone === 'error';
  return (
    <div
      className={cx('xui-empty-state', size === 'sm' && 'xui-empty-state-sm', isError && 'xui-empty-state-error', disabled && 'xui-empty-state-disabled', className)}
      role={isError ? 'alert' : 'status'}
      aria-busy={loading || undefined}
    >
      <span className="xui-empty-state-icon" aria-hidden="true">
        {loading ? <span className="spinner-border spinner-sm" /> : <i className={`bi bi-${isError && icon === 'inbox' ? 'exclamation-triangle' : icon}`} />}
      </span>
      <h3 className="xui-empty-state-title">{title}</h3>
      {description ? <p className="xui-empty-state-text">{description}</p> : null}
      {actions ? <div className="xui-empty-state-actions">{actions}</div> : null}
    </div>
  );
}
