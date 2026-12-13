import { useEffect, useId, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /** Teks di samping kotak centang. */
  label: ReactNode;
  /** Keterangan kecil di bawah label. */
  description?: ReactNode;
  /** Menyembunyikan label dari layar. Label tetap dibaca pembaca layar. Pakai di dalam tabel. */
  hideLabel?: boolean;
  /** Pesan kesalahan. */
  error?: ReactNode;
  /** Tampilan setengah terpilih, misalnya saat sebagian baris tabel terpilih. */
  indeterminate?: boolean;
  /** Menonaktifkan kotak dan menampilkan spinner saat perubahan sedang disimpan. */
  loading?: boolean;
};

export function Checkbox({ label, description, hideLabel = false, error, indeterminate = false, loading = false, id, disabled, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <div className={cx('form-field xui-field xui-checkbox', className)}>
      <input
        ref={ref}
        type="checkbox"
        id={inputId}
        className={cx('check', error ? 'is-invalid' : false)}
        disabled={disabled || loading}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        aria-busy={loading || undefined}
        {...rest}
      />
      <div className={cx('form-field-content', hideLabel && 'visually-hidden')}>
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
