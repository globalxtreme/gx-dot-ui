import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type SegmentedOption = {
  value: string;
  label: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon?: string;
  disabled?: boolean;
};

export type SegmentedControlProps = {
  /** Nama kelompok untuk pembaca layar, misalnya "Rentang waktu". */
  label: string;
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  /** Ukuran. Default: md. */
  size?: 'sm' | 'md';
  /** Semua pilihan terkunci. */
  disabled?: boolean;
  /** Menampilkan spinner di samping bilah dan mengunci pilihan. */
  loading?: boolean;
  /** Pesan kesalahan di bawah bilah. */
  error?: ReactNode;
  className?: string;
};

export function SegmentedControl({ label, options, value, onChange, size = 'md', disabled = false, loading = false, error, className }: SegmentedControlProps) {
  const name = useId();
  return (
    <div className={cx('xui-segmented-wrap', className)}>
      <div className="xui-segmented-row">
        <div className={cx('xui-segmented', size === 'sm' && 'xui-segmented-sm')} role="radiogroup" aria-label={label} aria-busy={loading || undefined}>
          {options.map((option) => (
            <label key={option.value} className="xui-segmented-option">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={option.value === value}
                disabled={disabled || loading || option.disabled}
                onChange={() => onChange(option.value)}
              />
              {option.icon ? <i className={`bi bi-${option.icon}`} aria-hidden="true" /> : null}
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {loading ? <span className="spinner-border spinner-sm" role="status" aria-label="Memuat" /> : null}
      </div>
      {error ? <p className="xui-segmented-message" role="alert">{error}</p> : null}
    </div>
  );
}
