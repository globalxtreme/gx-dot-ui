import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> & {
  /** Teks di samping saklar. */
  label: ReactNode;
  /** Keterangan kecil di bawah label. */
  description?: ReactNode;
  /** Pesan kesalahan, misalnya saat perubahan gagal disimpan. */
  error?: ReactNode;
  /** Menonaktifkan saklar dan menampilkan spinner saat perubahan sedang disimpan. */
  loading?: boolean;
};

export function Switch({ label, description, error, loading = false, id, disabled, className, ...rest }: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={cx('form-field xui-field xui-switch', className)}>
      <div className="switch">
        <input
          type="checkbox"
          role="switch"
          id={inputId}
          className={error ? 'is-invalid' : undefined}
          aria-invalid={error ? true : undefined}
          disabled={disabled || loading}
          aria-describedby={error ? `${inputId}-error` : undefined}
          aria-busy={loading || undefined}
          {...rest}
        />
      </div>
      <div className="form-field-content">
        <label htmlFor={inputId}>
          {label}
          {loading ? <span className="spinner-border spinner-sm ms-2" role="status" aria-label="Menyimpan" /> : null}
        </label>
        {description ? <small className="form-text">{description}</small> : null}
        {error ? <div id={`${inputId}-error`} className="invalid-feedback d-block">{error}</div> : null}
      </div>
    </div>
  );
}
