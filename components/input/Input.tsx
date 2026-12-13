import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type InputSize = 'sm' | 'md' | 'lg';

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Teks label di atas kontrol. Wajib agar bisa dibaca pembaca layar. */
  label: ReactNode;
  /** Teks bantuan di bawah kontrol. */
  hint?: ReactNode;
  /** Pesan kesalahan. Jika diisi, kontrol tampil dalam state error. */
  error?: ReactNode;
  /** Ukuran kontrol. Default: md. */
  size?: InputSize;
  /** Menampilkan spinner, misalnya saat memeriksa ketersediaan username. */
  loading?: boolean;
  /** Menyembunyikan label secara visual. Label tetap dibaca pembaca layar. */
  hideLabel?: boolean;
  /** Ikon di sisi kiri dalam kotak. */
  iconStart?: ReactNode;
  /** Ikon di sisi kanan dalam kotak, misalnya centang hijau saat nilai valid. */
  iconEnd?: ReactNode;
  /** Latar biru muda seperti kotak isian halaman login. */
  tinted?: boolean;
  /** Elemen di kanan label, misalnya tautan "Lupa password?". */
  labelAction?: ReactNode;
};

const SIZE_CLASS: Record<InputSize, string | false> = { sm: 'form-control-sm', md: false, lg: 'form-control-lg' };

export function Input({ label, hint, error, size = 'md', loading = false, hideLabel = false, iconStart, iconEnd, tinted = false, labelAction, id, required, className, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const labelNode = (
    <label htmlFor={inputId} className={cx('form-label', hideLabel && 'visually-hidden')}>
      {label}
      {required ? <span className="xui-field-required" aria-hidden="true"> *</span> : null}
    </label>
  );
  const control = (
    <input
      id={inputId}
      className={cx('form-control xui-input', SIZE_CLASS[size], tinted && 'xui-input-tinted', error ? 'is-invalid' : false)}
      required={required}
      aria-invalid={error ? true : undefined}
      aria-describedby={cx(hintId, errorId) || undefined}
      aria-busy={loading || undefined}
      {...rest}
    />
  );
  return (
    <div className={cx('form-field xui-field', className)}>
      {labelAction ? (
        <div className="xui-field-label-row">
          {labelNode}
          {labelAction}
        </div>
      ) : (
        labelNode
      )}
      {iconStart || iconEnd ? (
        <div className="xui-input-group">
          {iconStart ? <span className="xui-input-icon xui-input-icon-start" aria-hidden="true">{iconStart}</span> : null}
          {control}
          {iconEnd ? <span className="xui-input-icon xui-input-icon-end" aria-hidden="true">{iconEnd}</span> : null}
        </div>
      ) : (
        control
      )}
      {loading ? (
        <div className="xui-field-busy" role="status">
          <span className="spinner-border spinner-sm" aria-hidden="true" />
          <span>Memeriksa</span>
        </div>
      ) : null}
      {hint ? <div id={hintId} className="form-text">{hint}</div> : null}
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}
