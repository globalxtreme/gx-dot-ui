import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'danger' | 'warning' | 'info';
export type BadgeAppearance = 'subtle' | 'solid' | 'outline';

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Makna warna. Default: neutral. */
  tone?: BadgeTone;
  /** Gaya tampilan. Default: subtle. */
  appearance?: BadgeAppearance;
  /** Ukuran. Default: md. */
  size?: 'md' | 'lg';
  /** Sudut membulat penuh. */
  pill?: boolean;
  /** Titik warna di depan teks. */
  dot?: boolean;
  /** Menampilkan spinner kecil, misalnya saat status sedang diperbarui. */
  loading?: boolean;
  /** Tampak redup. */
  disabled?: boolean;
  children: ReactNode;
};

const TONE_CLASS: Record<BadgeTone, string> = {
  neutral: 'theme-secondary',
  primary: 'theme-primary',
  success: 'theme-success',
  danger: 'theme-danger',
  warning: 'theme-warning',
  info: 'theme-info',
};

const APPEARANCE_CLASS: Record<BadgeAppearance, string | false> = { subtle: 'badge-subtle', solid: false, outline: 'badge-outline' };

export function Badge({ tone = 'neutral', appearance = 'subtle', size = 'md', pill = false, dot = false, loading = false, disabled = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx('badge xui-badge', APPEARANCE_CLASS[appearance], TONE_CLASS[tone], size === 'lg' && 'badge-lg', pill && 'xui-badge-pill', dot && !loading && 'xui-badge-dot', disabled && 'xui-badge-disabled', className)}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="spinner-border spinner-sm" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
