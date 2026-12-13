import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'note';

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** Makna pesan. `note` adalah kotak krem untuk tips. Default: info. */
  tone?: AlertTone;
  /** Judul singkat yang ditebalkan. */
  title?: ReactNode;
  /** Tombol tindak lanjut di bawah pesan. */
  actions?: ReactNode;
  /** Jika diisi, tombol tutup muncul dan fungsi ini dipanggil saat diklik. */
  onDismiss?: () => void;
  /** Mengganti ikon dengan spinner, untuk proses yang sedang berjalan. */
  loading?: boolean;
  children?: ReactNode;
};

const TONE: Record<AlertTone, { theme: string; icon: string; role: 'status' | 'alert' | 'note' }> = {
  note: { theme: 'xui-alert-note', icon: 'bi-lightbulb', role: 'note' },
  info: { theme: 'theme-info', icon: 'bi-info-circle-fill', role: 'status' },
  success: { theme: 'theme-success', icon: 'bi-check-circle-fill', role: 'status' },
  warning: { theme: 'theme-warning', icon: 'bi-exclamation-triangle-fill', role: 'alert' },
  danger: { theme: 'theme-danger', icon: 'bi-x-octagon-fill', role: 'alert' },
};

export function Alert({ tone = 'info', title, actions, onDismiss, loading = false, className, children, ...rest }: AlertProps) {
  const config = TONE[tone];
  return (
    <div className={cx('alert xui-alert', config.theme, className)} role={config.role} aria-busy={loading || undefined} {...rest}>
      {loading ? (
        <span className="spinner-border spinner-sm xui-alert-icon" aria-hidden="true" />
      ) : (
        <i className={cx('bi xui-alert-icon', config.icon)} aria-hidden="true" />
      )}
      <div className="xui-alert-content">
        {title ? <p className="xui-alert-title">{title}</p> : null}
        {children ? <div className="xui-alert-text">{children}</div> : null}
        {actions ? <div className="xui-alert-actions">{actions}</div> : null}
      </div>
      {onDismiss ? <button type="button" className="btn-close" aria-label="Tutup pesan" onClick={onDismiss} /> : null}
    </div>
  );
}

export type AlertPanelProps = {
  /** Judul panel, misalnya "1 Perlu tindak lanjut". */
  title: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". Default: "bell". */
  icon?: string;
  /** Warna garis dan judul. Default: danger. */
  tone?: 'danger' | 'warning';
  /** Tombol di kanan judul. */
  actions?: ReactNode;
  /** Isi panel, biasanya Table dengan class `xui-table-caution`. */
  children?: ReactNode;
  className?: string;
};

export function AlertPanel({ title, icon = 'bell', tone = 'danger', actions, children, className }: AlertPanelProps) {
  return (
    <section className={cx('xui-alert-panel', tone === 'warning' && 'xui-alert-panel-warning', className)}>
      <div className="xui-alert-panel-head">
        <h3 className="xui-alert-panel-title"><i className={`bi bi-${icon}`} aria-hidden="true" /><span>{title}</span></h3>
        {actions ? <div className="xui-alert-panel-actions">{actions}</div> : null}
      </div>
      {children ? <div className="xui-alert-panel-body">{children}</div> : null}
    </section>
  );
}

export type DangerZoneAction = {
  id: string;
  /** Nama aksi, misalnya "Hapus board". */
  label: string;
  /** Penjelasan singkat akibat aksi. */
  description?: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon: string;
  /** Aksi yang menghapus data. Ikon dan nama menjadi merah. */
  destructive?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

export type DangerZoneProps = {
  /** Judul kelompok. Default: "Zona bahaya". */
  title?: ReactNode;
  actions: DangerZoneAction[];
  className?: string;
};

export function DangerZone({ title = 'Zona bahaya', actions, className }: DangerZoneProps) {
  return (
    <section className={cx('xui-danger-zone', className)}>
      <h3 className="xui-danger-zone-title">{title}</h3>
      <div className="xui-danger-zone-list">
        {actions.map((action) => (
          <button key={action.id} type="button" className="xui-danger-zone-action" disabled={action.disabled} onClick={action.onClick}>
            <span className={cx('xui-danger-zone-icon', action.destructive && 'xui-danger-zone-icon-danger')} aria-hidden="true"><i className={`bi bi-${action.icon}`} /></span>
            <span className="xui-danger-zone-text">
              <span className={cx('xui-danger-zone-name', action.destructive && 'xui-danger-zone-name-danger')}>{action.label}</span>
              {action.description ? <span className="xui-danger-zone-desc">{action.description}</span> : null}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
