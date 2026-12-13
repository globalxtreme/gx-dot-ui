import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ActivityTone = 'neutral' | 'danger' | 'warning' | 'success' | 'info';

export type ActivityItem = {
  id: string;
  /** Judul satu baris, misalnya "Ada 10 tugas terlambat". Jika diisi, `content` menjadi baris keterangan di bawahnya. */
  title?: ReactNode;
  /** Kalimat kejadian, misalnya "Dewi memindahkan tugas ke Selesai". */
  content?: ReactNode;
  /** Waktu yang ditampilkan, misalnya "2 jam lalu". */
  time: string;
  /** Waktu dalam format ISO untuk atribut datetime, misalnya "2026-12-13T09:30:00+08:00". */
  dateTime?: string;
  /** Nama pelaku. Jika diisi, inisialnya ditampilkan di lingkaran. */
  actor?: string;
  /** Keterangan pelaku, misalnya email. Hanya untuk bentuk kartu. */
  actorText?: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". Default: "bell". */
  icon?: string;
  /** Warna lingkaran ikon. Default: neutral. */
  tone?: ActivityTone;
  /** Belum dibaca. Diberi latar emas muda. */
  unread?: boolean;
  /** Jika diisi, butir menjadi tautan. Hanya untuk bentuk daftar. */
  href?: string;
  disabled?: boolean;
  /** Label jenis kejadian, misalnya "Masuk". Hanya untuk bentuk kartu. */
  badge?: string;
  /** Rincian berupa pasangan nama dan nilai. Hanya untuk bentuk kartu. */
  details?: { label: string; value: ReactNode }[];
  /** Kode kejadian, misalnya "auth.sign_in". Hanya untuk bentuk kartu. */
  code?: string;
  /** Teks kecil sesudah kode, misalnya alamat IP. */
  codeText?: string;
  /** Judul kelompok, misalnya tanggal. Butir dengan kelompok sama harus berurutan. Hanya untuk bentuk kartu. */
  group?: string;
};

export type ActivityFeedProps = {
  /** Nama daftar untuk pembaca layar, misalnya "Log aktivitas". */
  label: string;
  items: ActivityItem[];
  /** Bentuk. `list` untuk notifikasi. `cards` untuk log aktivitas. Default: list. */
  variant?: 'list' | 'cards';
  /** Menampilkan tiga butir kerangka. */
  loading?: boolean;
  /** Pesan kesalahan pengganti daftar. */
  error?: ReactNode;
  /** Isi saat daftar kosong. Default: "Belum ada aktivitas.". */
  empty?: ReactNode;
  className?: string;
};

const BADGE_THEME: Record<ActivityTone, string> = {
  neutral: 'theme-secondary',
  danger: 'theme-danger',
  warning: 'theme-warning',
  success: 'theme-success',
  info: 'theme-info',
};

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

const SKELETON = ['a', 'b', 'c'];

export function ActivityFeed({ label, items, variant = 'list', loading = false, error, empty = 'Belum ada aktivitas.', className }: ActivityFeedProps) {
  if (error) return <div className={cx('xui-activity-message', className)} role="alert">{error}</div>;
  if (loading) {
    return (
      <ol className={cx('xui-activity', className)} aria-label={label} aria-busy="true">
        {SKELETON.map((id) => (
          <li key={id}>
            <div className="xui-activity-item placeholder-glow">
              <span className="xui-activity-icon placeholder" />
              <span className="xui-activity-body">
                <span className="placeholder w-75" />
                <span className="placeholder placeholder-sm w-25" />
              </span>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (items.length === 0) return <div className={cx('xui-activity-message', className)} role="status">{empty}</div>;
  const iconClass = (item: ActivityItem, square: boolean) =>
    cx('xui-activity-icon', square && 'xui-activity-icon-square', item.tone && item.tone !== 'neutral' && `xui-activity-icon-${item.tone}`);

  if (variant === 'cards') {
    return (
      <ol className={cx('xui-activity xui-activity-cards', className)} aria-label={label}>
        {items.flatMap((item, index) => {
          const card = (
            <li key={item.id}>
              <article className={cx('xui-activity-card', item.disabled && 'xui-activity-item-disabled')}>
                <span className={iconClass(item, true)} aria-hidden="true"><i className={`bi bi-${item.icon ?? 'bell'}`} /></span>
                <div className="xui-activity-body">
                  <div className="xui-activity-card-head">
                    {item.badge ? <span className={cx('badge xui-badge xui-badge-pill badge-subtle', BADGE_THEME[item.tone ?? 'neutral'])}>{item.badge}</span> : <span>{item.title}</span>}
                    <time className="xui-activity-time" dateTime={item.dateTime}>{item.time}</time>
                  </div>
                  {item.actor ? (
                    <div className="xui-activity-actor">
                      <span className="avatar xui-avatar" aria-hidden="true">{initials(item.actor)}</span>
                      <span>
                        <span className="xui-activity-actor-name">{item.actor}</span>
                        {item.actorText ? <span className="xui-activity-actor-text">{item.actorText}</span> : null}
                      </span>
                    </div>
                  ) : null}
                  {item.content ? <p className="xui-activity-text">{item.content}</p> : null}
                  {item.details && item.details.length > 0 ? (
                    <dl className="xui-activity-details">
                      {item.details.map((detail) => (
                        <div key={detail.label}>
                          <dt>{detail.label}:</dt>
                          <dd>{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {item.code ? (
                    <p className="xui-activity-code">
                      <code>{item.code}</code>
                      {item.codeText ? ` · ${item.codeText}` : null}
                    </p>
                  ) : null}
                </div>
              </article>
            </li>
          );
          const startsGroup = item.group && item.group !== items[index - 1]?.group;
          return startsGroup ? [<li key={`group-${item.group}`} className="xui-activity-group" role="presentation">{item.group}</li>, card] : [card];
        })}
      </ol>
    );
  }

  return (
    <ol className={cx('xui-activity', className)} aria-label={label}>
      {items.map((item) => {
        const classes = cx('xui-activity-item', item.unread && 'xui-activity-item-unread', item.disabled && 'xui-activity-item-disabled');
        const inner = (
          <>
            {item.actor ? (
              <span className="avatar xui-avatar xui-avatar-sm" aria-hidden="true">{initials(item.actor)}</span>
            ) : (
              <span className={iconClass(item, false)} aria-hidden="true"><i className={`bi bi-${item.icon ?? 'bell'}`} /></span>
            )}
            <span className="xui-activity-body">
              {item.title ? (
                <span className="xui-activity-title">
                  {item.unread ? <span className="visually-hidden">Belum dibaca. </span> : null}
                  {item.title}
                </span>
              ) : null}
              {item.content ? (
                <span className="xui-activity-text">
                  {item.unread && !item.title ? <span className="visually-hidden">Belum dibaca. </span> : null}
                  {item.content}
                </span>
              ) : null}
              <time className="xui-activity-time" dateTime={item.dateTime}>{item.time}</time>
            </span>
          </>
        );
        return (
          <li key={item.id}>
            {item.href && !item.disabled ? <a className={classes} href={item.href}>{inner}</a> : <div className={classes}>{inner}</div>}
          </li>
        );
      })}
    </ol>
  );
}
