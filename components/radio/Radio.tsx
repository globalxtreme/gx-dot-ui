import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type RadioOption = { value: string; label: ReactNode; description?: ReactNode; disabled?: boolean };

export type RadioProps = {
  /** Judul kelompok pilihan. */
  label: ReactNode;
  /** Nama field. Semua radio dalam satu kelompok memakai nama yang sama. */
  name: string;
  /** Daftar pilihan. */
  options: RadioOption[];
  /** Nilai yang sedang terpilih. */
  value: string;
  /** Dipanggil saat pilihan berubah. */
  onChange: (value: string) => void;
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  /** Menonaktifkan semua pilihan dan menampilkan spinner saat perubahan sedang disimpan. */
  loading?: boolean;
  /** Menyusun pilihan ke samping. */
  inline?: boolean;
  className?: string;
};

export function Radio({ label, name, options, value, onChange, hint, error, disabled = false, loading = false, inline = false, className }: RadioProps) {
  const baseId = useId();
  const errorId = error ? `${baseId}-error` : undefined;
  return (
    <fieldset className={cx('form-group xui-field xui-radio', className)} aria-describedby={errorId} aria-busy={loading || undefined}>
      <legend className="form-label">
        {label}
        {loading ? <span className="spinner-border spinner-sm ms-2" role="status" aria-label="Menyimpan" /> : null}
      </legend>
      <div className={inline ? 'hstack gap-5 flex-wrap' : 'vstack gap-3'}>
        {options.map((option) => {
          const optionId = `${baseId}-${option.value}`;
          return (
            <div className="form-field" key={option.value}>
              <input
                type="radio"
                className={cx('radio', error ? 'is-invalid' : false)}
                aria-invalid={error ? true : undefined}
                id={optionId}
                name={name}
                value={option.value}
                checked={value === option.value}
                disabled={disabled || loading || option.disabled}
                onChange={() => onChange(option.value)}
              />
              <div className="form-field-content">
                <label htmlFor={optionId}>{option.label}</label>
                {option.description ? <small className="form-text">{option.description}</small> : null}
              </div>
            </div>
          );
        })}
      </div>
      {hint ? <small className="form-text">{hint}</small> : null}
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </fieldset>
  );
}
