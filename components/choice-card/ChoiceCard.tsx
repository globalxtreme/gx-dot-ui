import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ChoiceCardOption = {
  value: string;
  title: ReactNode;
  description?: ReactNode;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon?: string;
  disabled?: boolean;
};

export type ChoiceCardProps = {
  /** Pertanyaan atau nama kelompok. Menjadi legend. */
  label: ReactNode;
  /** Menyembunyikan legend secara visual. */
  hideLabel?: boolean;
  options: ChoiceCardOption[];
  value: string;
  onChange: (value: string) => void;
  /** Jumlah kolom di layar lebar. Default: 2. */
  columns?: 1 | 2 | 3;
  /** Semua kartu terkunci. */
  disabled?: boolean;
  /** Mengunci kartu dan memberi tanda proses. */
  loading?: boolean;
  /** Pesan kesalahan di bawah kartu. */
  error?: ReactNode;
  className?: string;
};

const COLUMN_CLASS = { 1: false, 2: 'xui-choice-group-2', 3: 'xui-choice-group-3' } as const;

export function ChoiceCard({ label, hideLabel = false, options, value, onChange, columns = 2, disabled = false, loading = false, error, className }: ChoiceCardProps) {
  const name = useId();
  const errorId = `${name}-error`;
  return (
    <fieldset
      className={cx('xui-choice-group xui-field', COLUMN_CLASS[columns], error ? 'xui-choice-group-invalid' : false, className)}
      aria-busy={loading || undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className={cx(hideLabel && 'visually-hidden')}>{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="xui-choice-card">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            disabled={disabled || loading || option.disabled}
            onChange={() => onChange(option.value)}
          />
          {option.icon ? <span className="xui-choice-card-icon" aria-hidden="true"><i className={`bi bi-${option.icon}`} /></span> : null}
          <span className="xui-choice-card-body">
            <span className="xui-choice-card-title">{option.title}</span>
            {option.description ? <span className="xui-choice-card-text">{option.description}</span> : null}
          </span>
        </label>
      ))}
      {loading ? (
        <div className="xui-field-busy" role="status">
          <span className="spinner-border spinner-sm" aria-hidden="true" />
          <span>Menyimpan pilihan</span>
        </div>
      ) : null}
      {error ? <p className="xui-choice-message" id={errorId} role="alert">{error}</p> : null}
    </fieldset>
  );
}
