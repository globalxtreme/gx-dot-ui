import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'onChange' | 'type'> & {
  /** Label. Disembunyikan secara visual kecuali `showLabel` true. */
  label: string;
  showLabel?: boolean;
  value: string;
  /** Dipanggil dengan teks baru setiap kali pengguna mengetik atau menghapus. */
  onChange: (value: string) => void;
  /** Ukuran kontrol. Default: md. */
  size?: 'sm' | 'md' | 'lg';
  /** Menampilkan spinner di sisi kanan saat pencarian berjalan. */
  loading?: boolean;
  /** Pesan kesalahan di bawah kontrol. */
  error?: ReactNode;
};

const SIZE_CLASS = { sm: 'form-control-sm', md: false, lg: 'form-control-lg' } as const;

export function SearchInput({ label, showLabel = false, value, onChange, size = 'md', loading = false, error, id, className, disabled, ...rest }: SearchInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className={cx('form-field xui-field', className)}>
      <label htmlFor={inputId} className={cx('form-label', !showLabel && 'visually-hidden')}>{label}</label>
      <div className="xui-search">
        <i className="bi bi-search xui-search-icon" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          className={cx('form-control xui-input xui-search-input', SIZE_CLASS[size], error ? 'is-invalid' : false)}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          aria-busy={loading || undefined}
          onChange={(event) => onChange(event.target.value)}
          {...rest}
        />
        <span className="xui-search-end">
          {loading ? (
            <span className="spinner-border spinner-sm" role="status" aria-label="Mencari" />
          ) : value && !disabled ? (
            <button type="button" className="xui-search-clear" aria-label="Hapus pencarian" onClick={() => onChange('')}>
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          ) : null}
        </span>
      </div>
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}
