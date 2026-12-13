import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type TimelineTone = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral';

export type TimelineItem = {
  id: string;
  label: string;
  /** Tanggal mulai, format `YYYY-MM-DD`. */
  start: string;
  /** Tanggal selesai, format `YYYY-MM-DD`. */
  end: string;
  tone?: TimelineTone;
  /** Jika diisi, nama tugas menjadi tautan. */
  href?: string;
  disabled?: boolean;
};

export type TimelineProps = {
  /** Nama timeline untuk pembaca layar. */
  label: string;
  /** Tanggal paling kiri, format `YYYY-MM-DD`. */
  start: string;
  /** Tanggal paling kanan, format `YYYY-MM-DD`. */
  end: string;
  items: TimelineItem[];
  /** Jarak antar garis tanggal di kepala. Default: `week`. */
  scale?: 'week' | 'month';
  /** Judul kolom nama. Default: "Tugas". */
  itemHeading?: string;
  /** Tanggal hari ini, format `YYYY-MM-DD`. Default: tanggal perangkat. Garis merah digambar jika masih di dalam rentang. */
  today?: string;
  loading?: boolean;
  error?: ReactNode;
  /** Teks saat `items` kosong. */
  empty?: ReactNode;
  className?: string;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAY = 86_400_000;
const TONE_CLASS: Record<TimelineTone, string | false> = {
  primary: false,
  success: 'theme-success',
  danger: 'theme-danger',
  warning: 'theme-warning',
  info: 'theme-info',
  neutral: 'theme-secondary',
};
const SKELETON = ['a', 'b', 'c'];

const parse = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
};
const short = (time: number) => {
  const date = new Date(time);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
};
const todayIso = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
const vars = (values: Record<string, string>) => values as CSSProperties;

export function Timeline({ label, start, end, items, scale = 'week', itemHeading = 'Tugas', today = todayIso(), loading = false, error, empty = 'Belum ada tugas pada rentang ini.', className }: TimelineProps) {
  const first = parse(start);
  const last = parse(end);
  const total = Math.max(1, (last - first) / DAY + 1);
  const position = (time: number) => Math.min(100, Math.max(0, ((time - first) / DAY / total) * 100));

  const ticks: { time: number; text: string }[] = [];
  if (scale === 'month') {
    const cursor = new Date(first);
    ticks.push({ time: first, text: `${MONTHS[cursor.getUTCMonth()]} ${cursor.getUTCFullYear()}` });
    let next = Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1);
    while (next <= last) {
      const date = new Date(next);
      ticks.push({ time: next, text: `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}` });
      next = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
    }
  } else {
    for (let time = first; time <= last; time += 7 * DAY) ticks.push({ time, text: short(time) });
  }

  const now = parse(today);
  const showToday = now >= first && now <= last;
  const todayStyle = vars({ '--_start': `${position(now + DAY / 2)}%` });

  let body: ReactNode;
  if (error) {
    body = <div className="xui-timeline-message" role="alert">{error}</div>;
  } else if (loading) {
    body = (
      <ul className="xui-timeline-list">
        {SKELETON.map((key) => (
          <li key={key} className="xui-timeline-row placeholder-glow">
            <span className="xui-timeline-label"><span className="placeholder w-75" /></span>
            <div className="xui-timeline-track" />
          </li>
        ))}
      </ul>
    );
  } else if (items.length === 0) {
    body = <p className="xui-timeline-message" role="status">{empty}</p>;
  } else {
    body = (
      <ul className="xui-timeline-list">
        {items.map((item) => {
          const from = parse(item.start);
          const to = parse(item.end);
          const left = position(from);
          const right = position(to + DAY);
          return (
            <li key={item.id} className={cx('xui-timeline-row', item.disabled && 'xui-timeline-row-disabled')} aria-disabled={item.disabled || undefined}>
              <span className="xui-timeline-label">
                {item.href && !item.disabled ? <a className="xui-timeline-name" href={item.href}>{item.label}</a> : <span className="xui-timeline-name">{item.label}</span>}
                <span className="xui-timeline-meta">{short(from)} sampai {short(to)}</span>
              </span>
              <div className="xui-timeline-track" aria-hidden="true">
                <span className={cx('xui-timeline-bar', TONE_CLASS[item.tone ?? 'primary'])} style={vars({ '--_start': `${left}%`, '--_span': `${Math.max(0, right - left)}%` })} />
                {showToday ? <span className="xui-timeline-today" style={todayStyle} /> : null}
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className={cx('xui-timeline', className)} role="group" aria-label={label} aria-busy={loading || undefined}>
      <div className="xui-timeline-row xui-timeline-head" aria-hidden="true">
        <span className="xui-timeline-label">{itemHeading}</span>
        <div className="xui-timeline-track">
          {ticks.map((tick) => (
            <span key={tick.time} className="xui-timeline-tick" style={vars({ '--_start': `${position(tick.time)}%` })}>{tick.text}</span>
          ))}
        </div>
      </div>
      {body}
      {showToday && !error && !loading && items.length > 0 ? (
        <p className="xui-timeline-legend"><span className="xui-timeline-legend-mark" aria-hidden="true" />Garis merah: hari ini, {short(now)}.</p>
      ) : null}
    </div>
  );
}
