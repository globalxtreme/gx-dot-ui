import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ComboboxOption = {
  value: string;
  label: string;
  /** Baris kecil di bawah label. */
  description?: string;
  /** Keterangan kecil di kanan, misalnya "UTC+08:00 · WITA". */
  meta?: string;
  /** Nama kelompok. Pilihan dengan kelompok sama ditaruh di bawah satu judul. */
  group?: string;
  disabled?: boolean;
};
export type ComboboxSize = 'sm' | 'md' | 'lg';

export type ComboboxProps = {
  /** Teks label di atas kontrol. */
  label: ReactNode;
  /** Daftar pilihan. */
  options: ComboboxOption[];
  /** Nilai pilihan aktif. String kosong berarti belum memilih. */
  value: string;
  /** Dipanggil dengan nilai pilihan baru. */
  onChange: (value: string) => void;
  /** Teks di tombol saat belum ada pilihan. */
  placeholder?: string;
  /** Teks abu-abu di kotak cari. */
  searchPlaceholder?: string;
  hint?: ReactNode;
  error?: ReactNode;
  size?: ComboboxSize;
  /** Panel selalu terlihat, tidak melayang. */
  inline?: boolean;
  /** Menampilkan tanda memuat di dalam daftar, misalnya saat pilihan diambil dari server. */
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
  hideLabel?: boolean;
  /** Teks saat tidak ada pilihan yang cocok. */
  emptyText?: string;
  /** Dipanggil setiap kali teks pencarian berubah. Pakai untuk mengambil pilihan dari server. */
  onSearch?: (query: string) => void;
  className?: string;
};

const SIZE_CLASS: Record<ComboboxSize, string | false> = { sm: 'xui-select-trigger-sm', md: false, lg: 'xui-select-trigger-lg' };

export function Combobox({
  label,
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder = 'Cari',
  hint,
  error,
  size = 'md',
  inline = false,
  loading = false,
  disabled = false,
  required = false,
  hideLabel = false,
  emptyText = 'Tidak ada pilihan yang cocok.',
  onSearch,
  className,
}: ComboboxProps) {
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listId = `${baseId}-list`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const selected = options.find((option) => option.value === value);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return options;
    return options.filter((option) => `${option.label} ${option.meta ?? ''}`.toLowerCase().includes(keyword));
  }, [options, query]);
  const expanded = (open || inline) && !disabled;

  useEffect(() => {
    if (open) search.current?.focus();
  }, [open]);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
    if (returnFocus) trigger.current?.focus();
  };

  const move = (step: 1 | -1) => {
    if (visible.length === 0) return;
    let index = activeIndex;
    for (let count = 0; count < visible.length; count += 1) {
      index = (index + step + visible.length) % visible.length;
      if (!visible[index].disabled) break;
    }
    setActiveIndex(index);
  };

  const choose = (option: ComboboxOption) => {
    if (option.disabled) return;
    onChange(option.value);
    close(!inline);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'Enter' && activeIndex >= 0 && visible[activeIndex]) {
      event.preventDefault();
      choose(visible[activeIndex]);
    } else if (event.key === 'Escape') {
      close(true);
    }
  };

  return (
    <div
      ref={root}
      className={cx('form-field xui-field xui-combobox', inline && 'xui-combobox-inline', className)}
      onBlur={(event) => {
        // Menutup panel saat fokus pindah ke luar komponen.
        if (open && !root.current?.contains(event.relatedTarget as Node | null)) close(false);
      }}
    >
      <span id={labelId} className={cx('form-label', hideLabel && 'visually-hidden')}>
        {label}
        {required ? <span className="xui-field-required" aria-hidden="true"> *</span> : null}
      </span>
      <div className="xui-combobox-control">
        <button
          ref={trigger}
          type="button"
          className={cx('xui-select-trigger', SIZE_CLASS[size], error ? 'is-invalid' : false)}
          aria-haspopup="listbox"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-labelledby={`${labelId} ${valueId}`}
          aria-describedby={cx(hintId, errorId) || undefined}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          disabled={disabled}
          onClick={() => (open ? close(false) : setOpen(true))}
        >
          <span id={valueId} className={cx('xui-select-value', !selected && 'xui-select-placeholder')}>
            {selected?.label ?? placeholder ?? ''}
          </span>
          {selected?.meta ? <span className="xui-select-meta">{selected.meta}</span> : null}
          <i className="bi bi-chevron-down xui-select-caret" aria-hidden="true" />
        </button>
        <div className="xui-combobox-panel" hidden={!expanded}>
          <div className="xui-combobox-search">
            <i className="bi bi-search" aria-hidden="true" />
            <input
              ref={search}
              type="text"
              role="combobox"
              className="xui-combobox-input"
              autoComplete="off"
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              value={query}
              aria-expanded={expanded}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={activeIndex >= 0 && visible[activeIndex] ? `${baseId}-option-${visible[activeIndex].value}` : undefined}
              aria-busy={loading || undefined}
              onKeyDown={onKeyDown}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(-1);
                onSearch?.(event.target.value);
              }}
            />
          </div>
          <ul id={listId} className="xui-combobox-list" role="listbox" aria-labelledby={labelId}>
            {loading ? (
              <li className="xui-combobox-message" role="presentation">
                <span className="spinner-border spinner-sm" aria-hidden="true" />
                <span role="status">Memuat pilihan</span>
              </li>
            ) : visible.length === 0 ? (
              <li className="xui-combobox-message" role="presentation">
                <span role="status">{emptyText}</span>
              </li>
            ) : (
              visible.flatMap((option, index) => {
                const row = (
                  <li
                    key={option.value}
                    id={`${baseId}-option-${option.value}`}
                    role="option"
                    className={cx('xui-combobox-option', index === activeIndex && 'active')}
                    aria-selected={option.value === value}
                    aria-disabled={option.disabled || undefined}
                    onMouseDown={(event) => {
                      // Mencegah kotak cari kehilangan fokus sebelum pilihan tercatat.
                      event.preventDefault();
                      choose(option);
                    }}
                  >
                    <span className="xui-combobox-option-body">
                      <span>{option.label}</span>
                      {option.description ? <span className="xui-combobox-option-text">{option.description}</span> : null}
                    </span>
                    {option.meta ? <span className="xui-select-meta">{option.meta}</span> : null}
                    <i className="bi bi-check-lg xui-select-check" aria-hidden="true" />
                  </li>
                );
                const startsGroup = option.group && option.group !== visible[index - 1]?.group;
                return startsGroup
                  ? [<li key={`group-${option.group}`} className="xui-select-group-label" role="presentation">{option.group}</li>, row]
                  : [row];
              })
            )}
          </ul>
        </div>
      </div>
      {hint ? <div id={hintId} className="form-text">{hint}</div> : null}
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}
