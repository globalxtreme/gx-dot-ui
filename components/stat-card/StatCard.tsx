import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type StatCardTrend = {
  /** Arah perubahan. */
  direction: 'up' | 'down' | 'flat';
  /** Teks perubahan, misalnya "12%". */
  text: string;
  /** Makna perubahan. Naik tidak selalu baik. Default: neutral. */
  tone?: 'success' | 'danger' | 'neutral';
};

export type StatCardProps = {
  /** Nama angka, misalnya "Tiket terbuka". */
  label: string;
  /** Angka atau nilai utama. */
  value: ReactNode;
  /** Perubahan dibanding periode sebelumnya. */
  trend?: StatCardTrend;
  /** Keterangan kecil, misalnya "dibanding minggu lalu". */
  helper?: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". Tampil di kotak sebelah kiri. */
  icon?: string;
  /** Makna angka. Mewarnai kotak ikon, angka, dan garis kemajuan. Default: primary. */
  tone?: 'primary' | 'danger' | 'warning' | 'success' | 'info';
  /** Garis kemajuan 0 sampai 100 di bawah keterangan. */
  progress?: number;
  /** Nama garis kemajuan untuk pembaca layar. Wajib jika `progress` diisi. */
  progressLabel?: string;
  /** Jika diisi, seluruh kartu menjadi tautan. */
  href?: string;
  /** Menampilkan kerangka. */
  loading?: boolean;
  /** Pesan kesalahan pengganti keterangan. Nilai diganti tanda pisah. */
  error?: ReactNode;
  /** Tampak redup dan tidak bisa diklik. */
  disabled?: boolean;
  className?: string;
};

const TREND_ICON = { up: 'bi-arrow-up-right', down: 'bi-arrow-down-right', flat: 'bi-dash' } as const;
const TREND_THEME = { success: 'theme-success', danger: 'theme-danger', neutral: 'theme-secondary' } as const;
const TREND_WORD = { up: 'naik', down: 'turun', flat: 'tetap' } as const;

export function StatCard({ label, value, trend, helper, icon, tone = 'primary', progress, progressLabel, href, loading = false, error, disabled = false, className }: StatCardProps) {
  const classes = cx('card xui-card xui-card-sm xui-stat-card', tone !== 'primary' && `xui-stat-card-${tone}`, href && !disabled && 'xui-card-interactive', disabled && 'xui-card-disabled', error ? 'xui-card-error xui-stat-card-error' : false, className);
  const body = (
    <div className="card-body">
      {icon ? <span className="xui-stat-card-icon" aria-hidden="true"><i className={`bi bi-${icon}`} /></span> : null}
      <div className="xui-stat-card-main">
        <p className="xui-stat-card-label">{label}</p>
        {loading ? (
          <div className="placeholder-glow" role="status">
            <span className="visually-hidden">Memuat {label}</span>
            <span className="placeholder placeholder-lg w-50" />
          </div>
        ) : (
          <p className="xui-stat-card-value">{error ? '–' : value}</p>
        )}
        <div className="xui-stat-card-foot">
          {error ? (
            <span role="alert">{error}</span>
          ) : loading ? null : (
            <>
              {trend ? (
                <span className={cx('badge xui-badge badge-subtle', TREND_THEME[trend.tone ?? 'neutral'])}>
                  <i className={cx('bi', TREND_ICON[trend.direction])} aria-hidden="true" />
                  <span className="visually-hidden">{TREND_WORD[trend.direction]}</span>
                  {trend.text}
                </span>
              ) : null}
              {helper ? <span>{helper}</span> : null}
            </>
          )}
        </div>
        {progress !== undefined && !loading && !error ? (
          <div
            className="xui-stat-card-progress"
            role="progressbar"
            aria-label={progressLabel}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            style={{ '--_progress': `${Math.max(0, Math.min(100, progress))}%` } as CSSProperties}
          >
            <span />
          </div>
        ) : null}
      </div>
    </div>
  );
  if (href && !disabled) {
    return <a className={classes} href={href} aria-busy={loading || undefined}>{body}</a>;
  }
  return <section className={classes} aria-busy={loading || undefined} aria-disabled={disabled || undefined}>{body}</section>;
}
