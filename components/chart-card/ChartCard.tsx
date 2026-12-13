import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ChartTone = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral';

export type ChartItem = {
  id: string;
  label: string;
  value: number;
  /** Teks nilai yang ditampilkan, misalnya "94%". Default: angka `value`. */
  valueText?: string;
  tone?: ChartTone;
};

export type ChartCardProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Tombol atau kontrol di kanan judul, misalnya Segmented Control periode. */
  actions?: ReactNode;
  items: ChartItem[];
  /** `bars`: batang mendatar. `columns`: batang berdiri untuk urutan waktu. */
  variant?: 'bars' | 'columns';
  /** Nilai yang dianggap 100%. Default: nilai terbesar di `items`. */
  max?: number;
  /** Kalimat ringkasan di bawah grafik. */
  summary?: ReactNode;
  loading?: boolean;
  error?: ReactNode;
  /** Teks saat `items` kosong. */
  empty?: ReactNode;
  disabled?: boolean;
  className?: string;
};

const TONE_CLASS: Record<ChartTone, string | false> = {
  primary: false,
  success: 'theme-success',
  danger: 'theme-danger',
  warning: 'theme-warning',
  info: 'theme-info',
  neutral: 'theme-secondary',
};

export function ChartCard({ title, subtitle, actions, items, variant = 'bars', max, summary, loading = false, error, empty = 'Belum ada data.', disabled = false, className }: ChartCardProps) {
  const top = max ?? Math.max(0, ...items.map((item) => item.value));
  const percent = (value: number) => (top > 0 ? Math.min(100, Math.max(0, (value / top) * 100)) : 0);

  let body: ReactNode;
  if (error) {
    body = <div className="alert theme-danger mb-0" role="alert">{error}</div>;
  } else if (loading) {
    body = (
      <div className="placeholder-glow vstack gap-3" role="status">
        <span className="visually-hidden">Memuat grafik</span>
        <span className="placeholder w-100" />
        <span className="placeholder w-75" />
        <span className="placeholder w-50" />
      </div>
    );
  } else if (items.length === 0) {
    body = <p className="xui-chart-summary" role="status">{empty}</p>;
  } else {
    body = (
      <>
        <ul className={cx('xui-chart', variant === 'columns' && 'xui-chart-columns')}>
          {items.map((item) => (
            <li key={item.id} className={cx('xui-chart-item', TONE_CLASS[item.tone ?? 'primary'])} style={{ '--_bar': `${percent(item.value)}%` } as CSSProperties}>
              <span className="xui-chart-label">{item.label}</span>
              <span className="xui-chart-value">{item.valueText ?? item.value}</span>
              <span className="xui-chart-track" aria-hidden="true">
                <span className="xui-chart-bar" />
              </span>
            </li>
          ))}
        </ul>
        {summary ? <p className="xui-chart-summary">{summary}</p> : null}
      </>
    );
  }

  return (
    <section className={cx('card xui-card xui-chart-card', disabled && 'xui-card-disabled', error ? 'xui-card-error' : false, className)} aria-busy={loading || undefined} aria-disabled={disabled || undefined}>
      <header className="card-header">
        <div className="min-w-0">
          <h3 className="xui-card-title">{title}</h3>
          {subtitle ? <p className="xui-card-subtitle">{subtitle}</p> : null}
        </div>
        {actions ? <div className="hstack gap-2 ms-auto">{actions}</div> : null}
      </header>
      <div className="card-body vstack gap-4">{body}</div>
    </section>
  );
}
