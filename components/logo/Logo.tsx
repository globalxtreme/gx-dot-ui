import { cx } from '../../src/cx';

export type LogoProps = {
  /** `wordmark`: tulisan "globalxtreme" lengkap. `icon`: bulatan saja. Default: wordmark. */
  variant?: 'wordmark' | 'icon';
  /** Tinggi logo. sm 24px, md 32px, lg 44px. Default: md. */
  size?: 'sm' | 'md' | 'lg';
  /** `auto` mengikuti mode terang atau gelap. `on-light` memaksa versi gelap. `on-dark` memaksa versi terang. */
  tone?: 'auto' | 'on-light' | 'on-dark';
  /** Nama yang dibaca pembaca layar. Default: "GlobalXtreme". */
  label?: string;
  /** Logo hanya hiasan karena nama sudah tertulis di sebelahnya. Logo disembunyikan dari pembaca layar. */
  decorative?: boolean;
  /** Jika diisi, logo menjadi tautan, biasanya ke halaman utama. */
  href?: string;
  /** Meredupkan logo dan mematikan tautannya. */
  disabled?: boolean;
  /** Mengganti logo dengan kotak kerangka. */
  loading?: boolean;
  className?: string;
};

const SIZE_CLASS = { sm: 'xui-logo-sm', md: false, lg: 'xui-logo-lg' } as const;
const TONE_CLASS = { auto: false, 'on-light': 'xui-logo-on-light', 'on-dark': 'xui-logo-on-dark' } as const;

function IconPaths() {
  return (
    <svg viewBox="0 0 384 384" fill="none" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M312.297 40.4036C278.929 13.5048 238.866 0 192 0C136.927 0 91.1406 18.5967 54.6412 55.6794C18.2497 92.8729 0 138.368 0 192.277C0 204.342 1.07987 215.855 2.91564 227.035L312.297 40.4036Z" />
      <path fill="currentColor" d="M341.669 69.4053L163.6 382.007C172.778 383.225 182.173 384 192 384C247.073 384 292.859 365.514 329.359 328.652C365.858 291.791 384 246.295 384 192.387C384 144.788 369.854 103.942 341.669 69.4053Z" />
      <path className="xui-logo-accent" d="M282.385 100.953L12.6348 263.785C21.7056 287.695 35.6359 309.391 54.7495 328.652C75.6989 349.906 99.8879 364.849 126.992 373.816L282.385 100.953Z" />
    </svg>
  );
}

export function Logo({ variant = 'wordmark', size = 'md', tone = 'auto', label = 'GlobalXtreme', decorative = false, href, disabled = false, loading = false, className }: LogoProps) {
  const classes = cx('xui-logo', variant === 'icon' ? 'xui-logo-icon' : 'xui-logo-wordmark', SIZE_CLASS[size], TONE_CLASS[tone], disabled && 'xui-logo-disabled', loading && 'placeholder-glow', className);
  const content = loading ? <span className="placeholder" /> : variant === 'icon' ? <IconPaths /> : null;

  if (loading) {
    return (
      <span className={cx(classes, 'xui-logo-loading')} role="status" aria-busy="true" aria-label={`Memuat logo ${label}`} style={{ backgroundImage: 'none' }}>
        {content}
      </span>
    );
  }
  if (href && !disabled) {
    return (
      <a className={classes} href={href} aria-label={label}>
        {content}
      </a>
    );
  }
  if (decorative) {
    return (
      <span className={classes} aria-hidden="true">
        {content}
      </span>
    );
  }
  return (
    <span className={classes} role="img" aria-label={label} aria-disabled={disabled || undefined}>
      {content}
    </span>
  );
}
