import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { Menu as BootstrapMenu } from 'bootstrap';
import { cx } from '../../src/cx';

export type SelectOption = {
  value: string;
  label: string;
  /** Keterangan kecil di kanan, misalnya "UTC+08:00". */
  meta?: string;
  disabled?: boolean;
};
export type SelectSize = 'sm' | 'md' | 'lg';

export type SelectProps = {
  /** Teks label di atas kontrol. */
  label: ReactNode;
  /** Daftar pilihan. */
  options: SelectOption[];
  /** Nilai pilihan aktif. String kosong berarti belum memilih. */
  value: string;
  /** Dipanggil dengan nilai pilihan baru. */
  onChange: (value: string) => void;
  /** Teks saat belum ada pilihan, misalnya "Pilih role". */
  placeholder?: string;
  hint?: ReactNode;
  error?: ReactNode;
  size?: SelectSize;
  /** Bentuk pil dengan teks tebal, untuk bilah filter. */
  pill?: boolean;
  /** Ikon di kiri nilai. */
  iconStart?: ReactNode;
  /** Menonaktifkan kontrol dan menampilkan spinner saat pilihan sedang dimuat. */
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Menyembunyikan label secara visual. Label tetap dibaca pembaca layar. */
  hideLabel?: boolean;
  /** Jika diisi, nilai ikut terkirim saat form dikirim. */
  name?: string;
  className?: string;
};

const SIZE_CLASS: Record<SelectSize, string | false> = { sm: 'xui-select-trigger-sm', md: false, lg: 'xui-select-trigger-lg' };

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder,
  hint,
  error,
  size = 'md',
  pill = false,
  iconStart,
  loading = false,
  disabled = false,
  required = false,
  hideLabel = false,
  name,
  className,
}: SelectProps) {
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const element = trigger.current;
    if (!element) return undefined;
    const instance = new BootstrapMenu(element, { placement: 'bottom-start' });
    return () => instance.dispose();
  }, []);

  return (
    <div className={cx('form-field xui-field xui-select', className)}>
      <span id={labelId} className={cx('form-label', hideLabel && 'visually-hidden')}>
        {label}
        {required ? <span className="xui-field-required" aria-hidden="true"> *</span> : null}
      </span>
      <span className="xui-menu-wrap xui-select-wrap">
        <button
          ref={trigger}
          type="button"
          className={cx('xui-select-trigger', SIZE_CLASS[size], pill && 'xui-select-trigger-pill', error ? 'is-invalid' : false)}
          data-bs-toggle="menu"
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-labelledby={`${labelId} ${valueId}`}
          aria-describedby={cx(hintId, errorId) || undefined}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          aria-busy={loading || undefined}
          disabled={disabled || loading}
        >
          {loading ? <span className="spinner-border spinner-sm" aria-hidden="true" /> : iconStart}
          <span id={valueId} className={cx('xui-select-value', !selected && 'xui-select-placeholder')}>
            {loading ? 'Memuat pilihan' : selected?.label ?? placeholder ?? ''}
          </span>
          {selected?.meta && !loading ? <span className="xui-select-meta">{selected.meta}</span> : null}
          <i className="bi bi-chevron-down xui-select-caret" aria-hidden="true" />
        </button>
        <div className="menu xui-menu xui-select-menu" role="listbox" aria-labelledby={labelId}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              className={cx('menu-item xui-select-option', option.disabled && 'disabled')}
              aria-selected={option.value === value}
              aria-disabled={option.disabled || undefined}
              disabled={option.disabled}
              onClick={() => onChange(option.value)}
            >
              <span>{option.label}</span>
              {option.meta ? <span className="xui-select-meta">{option.meta}</span> : null}
              <i className="bi bi-check-lg xui-select-check" aria-hidden="true" />
            </button>
          ))}
        </div>
      </span>
      {name ? <input type="hidden" name={name} value={value} /> : null}
      {hint ? <div id={hintId} className="form-text">{hint}</div> : null}
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}
