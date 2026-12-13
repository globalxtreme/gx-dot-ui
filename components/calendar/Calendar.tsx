import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type CalendarTone = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral';

export type CalendarEvent = {
  id: string;
  /** Tanggal acara, format `YYYY-MM-DD`. */
  date: string;
  title: string;
  tone?: CalendarTone;
};

export type CalendarProps = {
  /** Nama kalender untuk pembaca layar, misalnya "Kalender tugas". */
  label: string;
  /** Bulan yang ditampilkan, format `YYYY-MM`. */
  month: string;
  /** Dipanggil saat tombol bulan sebelumnya, berikutnya, atau "Hari ini" ditekan. */
  onMonthChange: (month: string) => void;
  events?: CalendarEvent[];
  /** Tanggal terpilih, format `YYYY-MM-DD`. */
  selectedDate?: string;
  /** Dipanggil saat angka tanggal diklik. Jika tidak diisi, tanggal bukan tombol. */
  onSelectDate?: (date: string) => void;
  /** Dipanggil saat acara diklik. Jika tidak diisi, acara bukan tombol. */
  onEventClick?: (event: CalendarEvent) => void;
  /** Tanggal hari ini, format `YYYY-MM-DD`. Default: tanggal perangkat. */
  today?: string;
  /** Tanggal paling awal yang bisa dipilih. */
  min?: string;
  /** Tanggal paling akhir yang bisa dipilih. */
  max?: string;
  /** Jumlah acara yang ditampilkan per tanggal. Sisanya diringkas. Default: 2. */
  maxEvents?: number;
  /** Hari pertama dalam seminggu. 1 berarti Senin, 0 berarti Minggu. Default: 1. */
  weekStartsOn?: 0 | 1;
  loading?: boolean;
  error?: ReactNode;
  className?: string;
};

const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const TONE_CLASS: Record<CalendarTone, string | false> = {
  primary: false,
  success: 'theme-success',
  danger: 'theme-danger',
  warning: 'theme-warning',
  info: 'theme-info',
  neutral: 'theme-secondary',
};

const pad = (value: number) => String(value).padStart(2, '0');
const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const toMonth = (year: number, monthIndex: number) => {
  const date = new Date(year, monthIndex, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
};

export function Calendar({
  label,
  month,
  onMonthChange,
  events = [],
  selectedDate,
  onSelectDate,
  onEventClick,
  today = toIso(new Date()),
  min,
  max,
  maxEvents = 2,
  weekStartsOn = 1,
  loading = false,
  error,
  className,
}: CalendarProps) {
  const [yearText, monthText] = month.split('-');
  const year = Number(yearText);
  const monthIndex = Number(monthText) - 1;
  const title = `${MONTHS[monthIndex]} ${year}`;
  const offset = (new Date(year, monthIndex, 1).getDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weekCount = Math.ceil((offset + daysInMonth) / 7);
  const weeks = Array.from({ length: weekCount }, (_, week) => Array.from({ length: 7 }, (_, day) => new Date(year, monthIndex, 1 - offset + week * 7 + day)));
  const dayOrder = Array.from({ length: 7 }, (_, index) => DAYS[(index + weekStartsOn) % 7]);

  return (
    <div className={cx('xui-calendar', className)} role="group" aria-label={label} aria-busy={loading || undefined}>
      <div className="xui-calendar-header">
        <h3 className="xui-calendar-title" aria-live="polite">{title}</h3>
        {loading ? (
          <span className="xui-calendar-busy" role="status">
            <span className="spinner-border spinner-sm" aria-hidden="true" />
            <span>Memuat acara</span>
          </span>
        ) : null}
        <div className="xui-calendar-nav">
          <button type="button" className="xui-button btn-outline theme-secondary btn-sm" onClick={() => onMonthChange(today.slice(0, 7))}>
            <span>Hari ini</span>
          </button>
          <button type="button" className="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan sebelumnya" onClick={() => onMonthChange(toMonth(year, monthIndex - 1))}>
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>
          <button type="button" className="xui-button btn-text theme-secondary btn-icon btn-sm" aria-label="Bulan berikutnya" onClick={() => onMonthChange(toMonth(year, monthIndex + 1))}>
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
      {error ? <div className="alert theme-danger mb-0" role="alert">{error}</div> : null}
      <div className="xui-calendar-scroll">
        <table className="xui-calendar-grid">
          <caption className="visually-hidden">{label}, {title}</caption>
          <thead>
            <tr>
              {dayOrder.map((day) => (
                <th key={day} scope="col"><abbr title={day}>{day.slice(0, 3)}</abbr></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week) => (
              <tr key={toIso(week[0])}>
                {week.map((date) => {
                  const iso = toIso(date);
                  const outside = date.getMonth() !== monthIndex;
                  const dayEvents = events.filter((event) => event.date === iso);
                  const shown = dayEvents.slice(0, maxEvents);
                  const hidden = dayEvents.length - shown.length;
                  const disabled = (min !== undefined && iso < min) || (max !== undefined && iso > max);
                  const name = `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}${dayEvents.length > 0 ? `, ${dayEvents.length} acara` : ''}`;
                  return (
                    <td key={iso} className={cx('xui-calendar-cell', outside && 'xui-calendar-outside')}>
                      {onSelectDate ? (
                        <button
                          type="button"
                          className="xui-calendar-day"
                          aria-label={name}
                          aria-pressed={iso === selectedDate}
                          aria-current={iso === today ? 'date' : undefined}
                          disabled={disabled}
                          onClick={() => onSelectDate(iso)}
                        >
                          {date.getDate()}
                        </button>
                      ) : (
                        <span className="xui-calendar-day" aria-label={name} aria-current={iso === today ? 'date' : undefined}>{date.getDate()}</span>
                      )}
                      {dayEvents.length > 0 ? (
                        <ul className="xui-calendar-events">
                          {shown.map((event) => (
                            <li key={event.id}>
                              {onEventClick ? (
                                <button type="button" className={cx('xui-calendar-event', TONE_CLASS[event.tone ?? 'primary'])} onClick={() => onEventClick(event)}>{event.title}</button>
                              ) : (
                                <span className={cx('xui-calendar-event', TONE_CLASS[event.tone ?? 'primary'])}>{event.title}</span>
                              )}
                            </li>
                          ))}
                          {hidden > 0 ? <li className="xui-calendar-more">+{hidden} lainnya</li> : null}
                        </ul>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
