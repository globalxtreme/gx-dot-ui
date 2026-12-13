import { useState } from 'react';
import { cx } from '../../src/cx';

export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

export type AvatarProps = {
  /** Nama lengkap. Dipakai untuk inisial dan teks pengganti gambar. */
  name: string;
  /** Alamat foto. Jika kosong atau gagal dimuat, inisial ditampilkan. */
  src?: string;
  /** Ukuran. Default: md. */
  size?: 'sm' | 'md' | 'lg';
  /** Titik status di sudut kanan bawah. */
  status?: AvatarStatus;
  /** Menampilkan lingkaran kerangka. */
  loading?: boolean;
  /** Tampak redup, misalnya pengguna nonaktif. */
  disabled?: boolean;
  className?: string;
};

const SIZE_CLASS = { sm: 'xui-avatar-sm', md: false, lg: 'xui-avatar-lg' } as const;
const STATUS_LABEL: Record<AvatarStatus, string> = { online: 'daring', offline: 'luring', busy: 'sibuk', away: 'tidak di tempat' };

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, size = 'md', status, loading = false, disabled = false, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const classes = cx('avatar xui-avatar', SIZE_CLASS[size], disabled && 'xui-avatar-disabled', className);
  if (loading) {
    return (
      <span className={cx(classes, 'placeholder-glow')} role="status" aria-busy="true">
        <span className="visually-hidden">Memuat foto {name}</span>
        <span className="placeholder avatar-img" />
      </span>
    );
  }
  const showImage = Boolean(src) && !failed;
  return (
    <span className={classes} role="img" aria-label={status ? `${name}, ${STATUS_LABEL[status]}` : name}>
      {showImage ? <img className="avatar-img" src={src} alt="" onError={() => setFailed(true)} /> : <span aria-hidden="true">{initials(name)}</span>}
      {status ? <span className={`avatar-status status-${status}`} /> : null}
    </span>
  );
}
