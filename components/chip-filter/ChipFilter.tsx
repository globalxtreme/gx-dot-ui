import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ChipFilterOption = {
  value: string;
  label: ReactNode;
  /** Jumlah data untuk pilihan ini. */
  count?: number;
  disabled?: boolean;
};

export type ChipFilterProps = {
  /** Nama kelompok untuk pembaca layar, misalnya "Filter status tiket". */
  label: string;
  options: ChipFilterOption[];
  /** Nilai yang sedang dipilih. */
  value: string[];
  onChange: (value: string[]) => void;
  /** Boleh memilih lebih dari satu. Default: true. */
  multiple?: boolean;
  /** Semua chip tidak bisa ditekan. */
  disabled?: boolean;
  /** Menampilkan spinner dan mengunci chip. */
  loading?: boolean;
  /** Pesan kesalahan di bawah deretan chip. */
  error?: ReactNode;
  className?: string;
};

export function ChipFilter({ label, options, value, onChange, multiple = true, disabled = false, loading = false, error, className }: ChipFilterProps) {
  const toggle = (optionValue: string) => {
    const selected = value.includes(optionValue);
    if (multiple) onChange(selected ? value.filter((item) => item !== optionValue) : [...value, optionValue]);
    else onChange(selected ? [] : [optionValue]);
  };
  return (
    <div className={className}>
      <div className="xui-chip-group" role="group" aria-label={label} aria-busy={loading || undefined}>
        {options.map((option) => {
          const selected = value.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              className={cx('chip xui-chip', selected && 'active')}
              aria-pressed={selected}
              disabled={disabled || loading || option.disabled}
              onClick={() => toggle(option.value)}
            >
              {option.label}
              {option.count !== undefined ? <span className="xui-chip-count">{option.count}</span> : null}
            </button>
          );
        })}
        {loading ? <span className="spinner-border spinner-sm" role="status" aria-label="Memuat" /> : null}
      </div>
      {error ? <p className="xui-chip-message" role="alert">{error}</p> : null}
    </div>
  );
}
