import { useId, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> & {
  /** Teks label. Wajib. */
  label: ReactNode;
  /** Teks bantuan, misalnya syarat password. */
  hint?: ReactNode;
  /** Pesan kesalahan. */
  error?: ReactNode;
  /** Ukuran kontrol. Default: md. Halaman login memakai lg. */
  size?: 'sm' | 'md' | 'lg';
  /** Menampilkan tanda proses di bawah kontrol. */
  loading?: boolean;
  /** Ikon di kiri input, misalnya `<i className="bi bi-lock" />`. */
  iconStart?: ReactNode;
  /** Latar biru muda seperti di halaman login. */
  tinted?: boolean;
  /** Tautan di kanan label, misalnya "Lupa password?". */
  labelAction?: ReactNode;
};

const SIZE_CLASS = { sm: 'form-control-sm', md: false, lg: 'form-control-lg' } as const;

export function PasswordInput({ label, hint, error, size = 'md', loading = false, iconStart, tinted = false, labelAction, id, required, disabled, className, autoComplete = 'current-password', ...rest }: PasswordInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [visible, setVisible] = useState(false);
  const labelNode = (
    <label htmlFor={inputId} className="form-label">
      {label}
      {required ? <span className="xui-field-required" aria-hidden="true"> *</span> : null}
    </label>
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
      <div className="xui-password">
        {iconStart ? <span className="xui-input-icon xui-input-icon-start" aria-hidden="true">{iconStart}</span> : null}
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          className={cx('form-control xui-input xui-password-input', SIZE_CLASS[size], tinted && 'xui-input-tinted', error ? 'is-invalid' : false)}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={cx(hintId, errorId) || undefined}
          aria-busy={loading || undefined}
          {...rest}
        />
        <button
          type="button"
          className="xui-password-toggle"
          aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => setVisible((current) => !current)}
        >
          <i className={cx('bi', visible ? 'bi-eye-slash' : 'bi-eye')} aria-hidden="true" />
        </button>
      </div>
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
