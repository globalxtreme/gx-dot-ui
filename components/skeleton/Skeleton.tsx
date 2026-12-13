import { cx } from '../../src/cx';

export type SkeletonProps = {
  /** Bentuk. `text` untuk baris teks, `circle` untuk avatar, `rect` untuk gambar atau grafik. Default: text. */
  variant?: 'text' | 'circle' | 'rect';
  /** Jumlah baris untuk varian text. Default: 3. Baris terakhir lebih pendek. */
  lines?: number;
  /** Ukuran untuk varian circle dan rect. Default: md. */
  size?: 'sm' | 'md' | 'lg';
  /** Teks untuk pembaca layar. Default: "Memuat". */
  label?: string;
  /** Menghentikan animasi, misalnya saat pemuatan gagal. */
  paused?: boolean;
  className?: string;
};

const SIZE_CLASS = { sm: 'xui-skeleton-sm', md: false, lg: 'xui-skeleton-lg' } as const;

export function Skeleton({ variant = 'text', lines = 3, size = 'md', label = 'Memuat', paused = false, className }: SkeletonProps) {
  const count = Math.max(1, lines);
  return (
    <div className={cx('placeholder-glow xui-skeleton-group', paused && 'xui-skeleton-static', className)} role="status" aria-busy={!paused}>
      <span className="visually-hidden">{label}</span>
      {variant === 'text'
        ? Array.from({ length: count }, (_, index) => (
            <span key={index} className={cx('placeholder xui-skeleton', count > 1 && index === count - 1 ? 'w-50' : 'w-100')} />
          ))
        : <span className={cx('placeholder xui-skeleton', variant === 'circle' ? 'xui-skeleton-circle' : 'xui-skeleton-rect', SIZE_CLASS[size])} />}
    </div>
  );
}
