import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Menu as BootstrapMenu } from 'bootstrap';
import { cx } from '../../src/cx';

export type ProfileMenuTone = 'neutral' | 'info' | 'accent' | 'success' | 'danger' | 'warning';

export type ProfileMenuEntry = {
  id: string;
  /** Judul butir, misalnya "Profil". */
  title: string;
  /** Keterangan satu baris di bawah judul. */
  description?: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon: string;
  /** Warna kotak ikon. Default: neutral. */
  tone?: ProfileMenuTone;
  /** Jika diisi, butir menjadi tautan. */
  href?: string;
  /** Dipanggil saat butir dipilih. */
  onSelect?: () => void;
  disabled?: boolean;
};

export type ProfileMenuTag = { id: string; label: string; icon?: string; primary?: boolean };

export type ProfileMenuProps = {
  /** Nama pengguna. */
  name: string;
  /** Peran yang tampil di tombol, misalnya "Owner". */
  role?: string;
  /** Email di kepala panel. */
  email?: string;
  /** Inisial untuk avatar, misalnya "LA". */
  initials: string;
  /** Alamat foto. Jika kosong, avatar menampilkan inisial. */
  avatarSrc?: string;
  /** Menampilkan titik hijau di avatar kepala panel. */
  online?: boolean;
  /** Pil kecil di bawah email, misalnya peran dan nama workspace. */
  tags?: ProfileMenuTag[];
  /** Ubin besar. Paling banyak dua. */
  tiles?: ProfileMenuEntry[];
  /** Butir daftar di bawah ubin. */
  items?: ProfileMenuEntry[];
  /** Dipanggil saat "Keluar" ditekan. */
  onSignOut: () => void;
  /** Teks tombol keluar. Default: "Keluar". */
  signOutLabel?: string;
  /** Teks kecil di kanan bawah, misalnya "Versi 2026.12.12.6". */
  footerText?: ReactNode;
  /** Tombol profil tidak bisa ditekan. */
  disabled?: boolean;
  /** Mengganti isi panel dengan tanda memuat. */
  loading?: boolean;
  /** Mengganti isi panel dengan pesan kesalahan. Tombol keluar tetap ada. */
  error?: ReactNode;
  className?: string;
};

function Entry({ entry, kind }: { entry: ProfileMenuEntry; kind: 'tile' | 'item' }) {
  const className = kind === 'tile' ? 'xui-profile-menu-tile' : 'xui-profile-menu-item';
  const icon = (
    <span className={cx('xui-profile-menu-icon', entry.tone && entry.tone !== 'neutral' && `xui-profile-menu-icon-${entry.tone}`)} aria-hidden="true">
      <i className={`bi bi-${entry.icon}`} />
    </span>
  );
  const text = (
    <>
      <span className="xui-profile-menu-title">{entry.title}</span>
      {entry.description ? <span className="xui-profile-menu-text">{entry.description}</span> : null}
    </>
  );
  const content = kind === 'tile' ? <>{icon}{text}</> : <>{icon}<span className="xui-profile-menu-item-body">{text}</span></>;
  if (entry.href && !entry.disabled) {
    return <a className={className} href={entry.href} onClick={entry.onSelect}>{content}</a>;
  }
  return <button type="button" className={className} disabled={entry.disabled} onClick={entry.onSelect}>{content}</button>;
}

export function ProfileMenu({
  name,
  role,
  email,
  initials,
  avatarSrc,
  online = false,
  tags = [],
  tiles = [],
  items = [],
  onSignOut,
  signOutLabel = 'Keluar',
  footerText,
  disabled = false,
  loading = false,
  error,
  className,
}: ProfileMenuProps) {
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = trigger.current;
    if (!element) return undefined;
    const instance = new BootstrapMenu(element, { placement: 'bottom-end' });
    return () => instance.dispose();
  }, []);

  const face = avatarSrc ? <img className="avatar-img" src={avatarSrc} alt="" /> : initials;

  return (
    <span className={cx('xui-menu-wrap', className)}>
      <button ref={trigger} type="button" className="xui-navbar-profile" data-bs-toggle="menu" aria-expanded="false" aria-label={`Menu akun ${name}`} disabled={disabled}>
        <span className="avatar xui-avatar xui-avatar-sm" aria-hidden="true">{face}</span>
        <span className="xui-navbar-profile-text">
          <span className="xui-navbar-profile-name">{name}</span>
          {role ? <span className="xui-navbar-profile-role">{role}</span> : null}
        </span>
        <i className="bi bi-chevron-down" aria-hidden="true" />
      </button>
      <div className="menu xui-menu xui-profile-menu" aria-label="Menu akun" aria-busy={loading || undefined}>
        {error ? (
          <p className="xui-profile-menu-message xui-profile-menu-message-error" role="alert">{error}</p>
        ) : loading ? (
          <p className="xui-profile-menu-message" role="status">
            <span className="spinner-border spinner-sm" aria-hidden="true" />
            <span>Memuat akun</span>
          </p>
        ) : (
          <>
            <div className="xui-profile-menu-head">
              <span className="avatar xui-avatar xui-avatar-lg xui-profile-menu-avatar" aria-hidden="true">
                {face}
                {online ? <span className="avatar-status status-online" /> : null}
              </span>
              <div className="xui-profile-menu-who">
                <p className="xui-profile-menu-name">{name}</p>
                {email ? <p className="xui-profile-menu-email">{email}</p> : null}
                {tags.length > 0 ? (
                  <div className="xui-profile-menu-tags">
                    {tags.map((tag) => (
                      <span key={tag.id} className={cx('xui-profile-menu-tag', tag.primary && 'xui-profile-menu-tag-primary')}>
                        {tag.icon ? <i className={`bi bi-${tag.icon}`} aria-hidden="true" /> : null}
                        {tag.label}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
            {tiles.length > 0 ? (
              <div className="xui-profile-menu-tiles">
                {tiles.map((entry) => <Entry key={entry.id} entry={entry} kind="tile" />)}
              </div>
            ) : null}
            {items.length > 0 ? (
              <div className="xui-profile-menu-list">
                {items.map((entry) => <Entry key={entry.id} entry={entry} kind="item" />)}
              </div>
            ) : null}
          </>
        )}
        <div className="xui-profile-menu-foot">
          <button type="button" className="xui-profile-menu-signout" onClick={onSignOut}>
            <i className="bi bi-box-arrow-right" aria-hidden="true" />
            <span>{signOutLabel}</span>
          </button>
          {footerText ? <span>{footerText}</span> : null}
        </div>
      </div>
    </span>
  );
}
