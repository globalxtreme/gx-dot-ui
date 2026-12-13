import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { cx } from '../../src/cx';

/** Tanggal dalam format ISO "YYYY-MM-DD". String kosong berarti belum dipilih. */
export type DateRangeValue = { start: string; end: string };

const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAYS = [
  { short: 'Sen', long: 'Senin' },
  { short: 'Sel', long: 'Selasa' },
  { short: 'Rab', long: 'Rabu' },
  { short: 'Kam', long: 'Kamis' },
  { short: 'Jum', long: 'Jumat' },
  { short: 'Sab', long: 'Sabtu' },
  { short: 'Min', long: 'Minggu' },
];

type Parts = { year: number; month: number; day: number };

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function toIso(parts: Parts): string {
  return `${parts.year}-${pad(parts.month + 1)}-${pad(parts.day)}`;
}

function fromIso(iso: string): Parts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) - 1, day: Number(match[3]) };
}

function fromDate(date: Date): Parts {
  return { year: date.getFullYear(), month: date.getMonth(), day: date.getDate() };
}

function addDays(iso: string, amount: number): string {
  const parts = fromIso(iso);
  if (!parts) return iso;
  return toIso(fromDate(new Date(parts.year, parts.month, parts.day + amount)));
}

function addMonths(iso: string, amount: number): string {
  const parts = fromIso(iso);
  if (!parts) return iso;
  const last = new Date(parts.year, parts.month + amount + 1, 0).getDate();
  return toIso({ ...fromDate(new Date(parts.year, parts.month + amount, 1)), day: Math.min(parts.day, last) });
}

/** Senin = 0 sampai Minggu = 6. */
function weekdayIndex(iso: string): number {
  const parts = fromIso(iso);
  if (!parts) return 0;
  return (new Date(parts.year, parts.month, parts.day).getDay() + 6) % 7;
}

/** Mengubah "2026-12-13" menjadi "13 Des 2026". */
export function formatDateShort(iso: string): string {
  const parts = fromIso(iso);
  return parts ? `${parts.day} ${MONTHS_SHORT[parts.month]} ${parts.year}` : '';
}

function formatDateLong(iso: string): string {
  const parts = fromIso(iso);
  return parts ? `${DAYS[weekdayIndex(iso)]?.long}, ${parts.day} ${MONTHS[parts.month]} ${parts.year}` : '';
}

function todayIso(): string {
  return toIso(fromDate(new Date()));
}

function clamp(iso: string, min?: string, max?: string): string {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}

type PanelProps = {
  id: string;
  /** Tanggal yang bisa difokuskan dengan Tab saat panel terbuka. */
  focusDate: string;
  onFocusDate: (iso: string) => void;
  selected?: string;
  rangeStart?: string;
  rangeEnd?: string;
  min?: string;
  max?: string;
  todayLabel: string;
  onPick: (iso: string) => void;
  onClose: () => void;
};

/** Panel kalender satu bulan. Dipakai oleh DatePicker dan DateRange. */
function DatePanel({ id, focusDate, onFocusDate, selected, rangeStart, rangeEnd, min, max, todayLabel, onPick, onClose }: PanelProps) {
  const titleId = `${id}-judul`;
  const grid = useRef<HTMLTableElement>(null);
  const today = todayIso();
  const view = fromIso(focusDate) ?? fromDate(new Date());
  const firstOfMonth = toIso({ year: view.year, month: view.month, day: 1 });
  const gridStart = addDays(firstOfMonth, -weekdayIndex(firstOfMonth));
  const cells = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  const weeks = Array.from({ length: 6 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
  const previousDisabled = Boolean(min && addDays(firstOfMonth, -1) < min);
  const lastOfMonth = addDays(addMonths(firstOfMonth, 1), -1);
  const nextDisabled = Boolean(max && addDays(lastOfMonth, 1) > max);

  useEffect(() => {
    grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focusDate}"]`)?.focus();
  }, [focusDate]);

  const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focusDate, -1),
      ArrowRight: () => addDays(focusDate, 1),
      ArrowUp: () => addDays(focusDate, -7),
      ArrowDown: () => addDays(focusDate, 7),
      Home: () => addDays(focusDate, -weekdayIndex(focusDate)),
      End: () => addDays(focusDate, 6 - weekdayIndex(focusDate)),
      PageUp: () => addMonths(focusDate, -1),
      PageDown: () => addMonths(focusDate, 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    onFocusDate(clamp(move(), min, max));
  };

  return (
    <div
      id={id}
      className="xui-datepicker"
      role="dialog"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      }}
    >
      <div className="xui-datepicker-head">
        <button type="button" className="xui-datepicker-nav" aria-label="Bulan sebelumnya" disabled={previousDisabled} onClick={() => onFocusDate(clamp(addMonths(focusDate, -1), min, max))}>
          <i className="bi bi-chevron-left" aria-hidden="true" />
        </button>
        <h2 className="xui-datepicker-title" id={titleId} aria-live="polite">{MONTHS[view.month]} {view.year}</h2>
        <button type="button" className="xui-datepicker-nav" aria-label="Bulan berikutnya" disabled={nextDisabled} onClick={() => onFocusDate(clamp(addMonths(focusDate, 1), min, max))}>
          <i className="bi bi-chevron-right" aria-hidden="true" />
        </button>
      </div>
      <table ref={grid} className="xui-datepicker-grid" aria-labelledby={titleId} onKeyDown={onKeyDown}>
        <thead>
          <tr>
            {DAYS.map((day) => (
              <th key={day.short} scope="col"><abbr title={day.long}>{day.short}</abbr></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((iso) => {
                const parts = fromIso(iso);
                const outside = parts?.month !== view.month;
                const disabled = Boolean((min && iso < min) || (max && iso > max));
                const isStart = Boolean(rangeStart && iso === rangeStart);
                const isEnd = Boolean(rangeEnd && iso === rangeEnd);
                const between = Boolean(rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd);
                const pressed = iso === selected || isStart || isEnd;
                const hasRange = Boolean(rangeStart && rangeEnd && rangeStart < rangeEnd);
                return (
                  <td
                    key={iso}
                    className={cx(
                      between && 'xui-datepicker-in-range',
                      hasRange && isStart && 'xui-datepicker-range-start',
                      hasRange && isEnd && 'xui-datepicker-range-end',
                    )}
                  >
                    <button
                      type="button"
                      data-date={iso}
                      className={cx('xui-datepicker-day', outside && 'xui-datepicker-outside', iso === today && !pressed && 'xui-datepicker-today')}
                      aria-label={formatDateLong(iso)}
                      aria-pressed={pressed}
                      aria-current={iso === today ? 'date' : undefined}
                      tabIndex={iso === focusDate ? 0 : -1}
                      disabled={disabled}
                      onClick={() => onPick(iso)}
                    >
                      {parts?.day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="xui-datepicker-foot">
        <button type="button" className="xui-datepicker-today-button" disabled={Boolean((min && today < min) || (max && today > max))} onClick={() => onPick(today)}>
          {todayLabel}
        </button>
      </div>
    </div>
  );
}

type TriggerProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  open: boolean;
  panelId: string;
  invalid: boolean;
  disabled: boolean;
  size: 'sm' | 'md';
  onToggle: () => void;
};

function DateTrigger({ id, label, value, placeholder, open, panelId, invalid, disabled, size, onToggle }: TriggerProps) {
  return (
    <>
      <span id={`${id}-label`} className="visually-hidden">{label}</span>
      <button
        type="button"
        id={id}
        className={cx('form-control xui-input xui-date-trigger', size === 'sm' && 'form-control-sm', invalid && 'is-invalid')}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-labelledby={`${id}-label ${id}-nilai`}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={onToggle}
      >
        <span id={`${id}-nilai`} className={cx('xui-date-value', !value && 'xui-date-placeholder')}>{value ? formatDateShort(value) : placeholder}</span>
        <i className="bi bi-calendar3 xui-date-icon" aria-hidden="true" />
      </button>
    </>
  );
}

/** Menutup panel saat klik di luar wadah. */
function useOutsideClose(ref: RefObject<HTMLElement | null>, active: boolean, close: () => void) {
  useEffect(() => {
    if (!active) return undefined;
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) close();
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [active, close, ref]);
}

export type DateRangeProps = {
  /** Nama kelompok, misalnya "Periode laporan". */
  label: ReactNode;
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  /** Tanggal paling awal yang boleh dipilih, format "YYYY-MM-DD". */
  min?: string;
  /** Tanggal paling akhir yang boleh dipilih, format "YYYY-MM-DD". */
  max?: string;
  /** Nama kotak awal untuk pembaca layar. Default: "Tanggal awal". */
  startLabel?: string;
  /** Nama kotak akhir untuk pembaca layar. Default: "Tanggal akhir". */
  endLabel?: string;
  /** Teks di kotak yang belum diisi. Default: "Pilih tanggal". */
  placeholder?: string;
  /** Teks tombol di kaki kalender. Default: "Hari ini". */
  todayLabel?: string;
  hint?: ReactNode;
  error?: ReactNode;
  size?: 'sm' | 'md';
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  /** Menyembunyikan nama kelompok dari layar. Tetap dibaca pembaca layar. */
  hideLabel?: boolean;
  className?: string;
};

export function DateRange({
  label,
  value,
  onChange,
  min,
  max,
  startLabel = 'Tanggal awal',
  endLabel = 'Tanggal akhir',
  placeholder = 'Pilih tanggal',
  todayLabel = 'Hari ini',
  hint,
  error,
  size = 'md',
  disabled = false,
  loading = false,
  required = false,
  hideLabel = false,
  className,
}: DateRangeProps) {
  const baseId = useId();
  const startId = `${baseId}-start`;
  const endId = `${baseId}-end`;
  const panelId = `${baseId}-panel`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const [open, setOpen] = useState<'start' | 'end' | null>(null);
  const [focusDate, setFocusDate] = useState('');
  const wrap = useRef<HTMLFieldSetElement>(null);
  const wrongOrder = value.start !== '' && value.end !== '' && value.end < value.start;
  const message = error ?? (wrongOrder ? 'Tanggal akhir tidak boleh sebelum tanggal awal.' : undefined);
  const errorId = message ? `${baseId}-error` : undefined;
  const off = disabled || loading;

  const close = () => {
    const part = open;
    setOpen(null);
    if (part) document.getElementById(part === 'start' ? startId : endId)?.focus();
  };
  useOutsideClose(wrap, open !== null, () => setOpen(null));

  const openPart = (part: 'start' | 'end') => {
    if (open === part) {
      setOpen(null);
      return;
    }
    const current = part === 'start' ? value.start : value.end;
    const fallback = part === 'end' && value.start ? value.start : todayIso();
    setFocusDate(clamp(current || fallback, part === 'end' ? value.start || min : min, max));
    setOpen(part);
  };

  const pick = (iso: string) => {
    if (open === 'start') {
      const end = value.end && value.end < iso ? '' : value.end;
      onChange({ start: iso, end });
      setFocusDate(end || iso);
      setOpen('end');
      return;
    }
    onChange({ start: value.start, end: iso });
    setOpen(null);
    document.getElementById(endId)?.focus();
  };

  const panel = (
    <DatePanel
      id={panelId}
      focusDate={focusDate}
      onFocusDate={setFocusDate}
      rangeStart={value.start || undefined}
      rangeEnd={value.end || undefined}
      min={open === 'end' ? value.start || min : min}
      max={max}
      todayLabel={todayLabel}
      onPick={pick}
      onClose={close}
    />
  );

  return (
    <fieldset
      ref={wrap}
      className={cx('xui-field xui-date-range', size === 'sm' && 'xui-date-range-sm', className)}
      aria-describedby={cx(hintId, errorId) || undefined}
      aria-busy={loading || undefined}
    >
      <legend className={cx('form-label', hideLabel && 'visually-hidden')}>
        {label}
        {required ? <span className="xui-field-required" aria-hidden="true"> *</span> : null}
        {loading ? <span className="spinner-border spinner-sm ms-2" role="status" aria-label="Memuat" /> : null}
      </legend>
      <div className="xui-date-range-controls">
        <div className="xui-date-range-part">
          <DateTrigger id={startId} label={startLabel} value={value.start} placeholder={placeholder} open={open === 'start'} panelId={panelId} invalid={Boolean(message)} disabled={off} size={size} onToggle={() => openPart('start')} />
          {open === 'start' ? panel : null}
        </div>
        <span className="xui-date-range-separator" aria-hidden="true">-</span>
        <div className="xui-date-range-part">
          <DateTrigger id={endId} label={endLabel} value={value.end} placeholder={placeholder} open={open === 'end'} panelId={panelId} invalid={Boolean(message)} disabled={off} size={size} onToggle={() => openPart('end')} />
          {open === 'end' ? panel : null}
        </div>
      </div>
      {hint ? <div id={hintId} className="form-text">{hint}</div> : null}
      {message ? <div id={errorId} className="invalid-feedback d-block">{message}</div> : null}
    </fieldset>
  );
}

export type DatePickerProps = {
  /** Nama kotak, misalnya "Tenggat". */
  label: ReactNode;
  /** Tanggal terpilih, format "YYYY-MM-DD". String kosong berarti belum dipilih. */
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  /** Teks di kotak yang belum diisi. Default: "Pilih tanggal". */
  placeholder?: string;
  /** Teks tombol di kaki kalender. Default: "Hari ini". */
  todayLabel?: string;
  hint?: ReactNode;
  error?: ReactNode;
  size?: 'sm' | 'md';
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  hideLabel?: boolean;
  className?: string;
};

/** Satu kotak tanggal dengan kalender yang sama seperti DateRange. */
export function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  placeholder = 'Pilih tanggal',
  todayLabel = 'Hari ini',
  hint,
  error,
  size = 'md',
  disabled = false,
  loading = false,
  required = false,
  hideLabel = false,
  className,
}: DatePickerProps) {
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const [open, setOpen] = useState(false);
  const [focusDate, setFocusDate] = useState('');
  const wrap = useRef<HTMLDivElement>(null);
  useOutsideClose(wrap, open, () => setOpen(false));

  const close = () => {
    setOpen(false);
    document.getElementById(triggerId)?.focus();
  };

  return (
    <div ref={wrap} className={cx('form-field xui-field', className)} aria-describedby={cx(hintId, errorId) || undefined} aria-busy={loading || undefined}>
      <span className={cx('form-label', hideLabel && 'visually-hidden')} aria-hidden="true">
        {label}
        {required ? <span className="xui-field-required"> *</span> : null}
        {loading ? <span className="spinner-border spinner-sm ms-2" role="status" aria-label="Memuat" /> : null}
      </span>
      <div className="xui-date-range-part">
        <DateTrigger
          id={triggerId}
          label={typeof label === 'string' ? label : 'Tanggal'}
          value={value}
          placeholder={placeholder}
          open={open}
          panelId={panelId}
          invalid={Boolean(error)}
          disabled={disabled || loading}
          size={size}
          onToggle={() => {
            if (open) {
              setOpen(false);
              return;
            }
            setFocusDate(clamp(value || todayIso(), min, max));
            setOpen(true);
          }}
        />
        {open ? (
          <DatePanel
            id={panelId}
            focusDate={focusDate}
            onFocusDate={setFocusDate}
            selected={value || undefined}
            min={min}
            max={max}
            todayLabel={todayLabel}
            onPick={(iso) => {
              onChange(iso);
              close();
            }}
            onClose={close}
          />
        ) : null}
      </div>
      {hint ? <div id={hintId} className="form-text">{hint}</div> : null}
      {error ? <div id={errorId} className="invalid-feedback d-block">{error}</div> : null}
    </div>
  );
}
