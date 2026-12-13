import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost' | 'danger' | 'danger-outline' | 'danger-ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Gaya tombol. Default: primary. */
  variant?: ButtonVariant;
  /** Ukuran tombol. Default: md. */
  size?: ButtonSize;
  /** Sudut membulat penuh seperti pil. */
  pill?: boolean;
  /** Tombol selebar wadahnya. */
  block?: boolean;
  /** Menampilkan spinner dan mencegah klik. */
  loading?: boolean;
  /** Ikon sebelum teks. */
  iconStart?: ReactNode;
  /** Ikon sesudah teks. */
  iconEnd?: ReactNode;
  children: ReactNode;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-solid theme-primary',
  secondary: 'btn-outline theme-secondary',
  subtle: 'btn-subtle theme-secondary',
  ghost: 'btn-text theme-secondary',
  danger: 'btn-solid theme-danger',
  'danger-outline': 'btn-outline theme-danger',
  'danger-ghost': 'btn-text theme-danger',
};

const SIZE_CLASS: Record<ButtonSize, string | false> = { sm: 'btn-sm', md: false, lg: 'btn-lg' };

export function Button({
  variant = 'primary',
  size = 'md',
  pill = false,
  block = false,
  loading = false,
  iconStart,
  iconEnd,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('xui-button', VARIANT_CLASS[variant], SIZE_CLASS[size], pill && 'xui-button-pill', block && 'w-100', className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="spinner-border spinner-sm" aria-hidden="true" /> : iconStart}
      <span>{children}</span>
      {iconEnd}
    </button>
  );
}

export type IconButtonTone = 'neutral' | 'danger' | 'primary';
export type IconButtonShape = 'circle' | 'square';

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  /** Nama tombol untuk pembaca layar, misalnya "Ubah Abdillah Azmi". Wajib karena tombol tidak punya teks. */
  label: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-" (misalnya "pencil"), atau elemen ikon sendiri. */
  icon: ReactNode;
  /** Warna. Default: neutral. */
  tone?: IconButtonTone;
  /** Bentuk. Default: circle. */
  shape?: IconButtonShape;
  /** Ukuran. sm 32px, md 38px. Default: sm. */
  size?: 'sm' | 'md';
  /** Garis tepi abu-abu tipis, bukan garis tepi berwarna. */
  soft?: boolean;
  /** Tanpa garis tepi dan tanpa latar. */
  ghost?: boolean;
  /** Menampilkan spinner dan mencegah klik. */
  loading?: boolean;
};

export function IconButton({ label, icon, tone = 'neutral', shape = 'circle', size = 'sm', soft = false, ghost = false, loading = false, type = 'button', disabled, className, ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'xui-icon-button',
        tone !== 'neutral' && `xui-icon-button-${tone}`,
        shape === 'square' && 'xui-icon-button-square',
        size === 'md' && 'xui-icon-button-md',
        soft && 'xui-icon-button-soft',
        ghost && 'xui-icon-button-ghost',
        className,
      )}
      aria-label={label}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="spinner-border spinner-sm" aria-hidden="true" /> : typeof icon === 'string' ? <i className={`bi bi-${icon}`} aria-hidden="true" /> : icon}
    </button>
  );
}
