import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type AccordionItem = {
  id: string;
  title: ReactNode;
  /** Keterangan kecil di samping judul, misalnya "4 role". */
  meta?: ReactNode;
  content: ReactNode;
  /** Label di samping judul, misalnya beberapa Badge. Hanya untuk bentuk kartu. */
  tags?: ReactNode;
  /** Tombol aksi di kanan judul, misalnya IconButton ubah dan hapus. Hanya untuk bentuk kartu. */
  actions?: ReactNode;
  /** Isi menempel ke tepi, tanpa jarak dalam. Pakai saat isinya Table. */
  flush?: boolean;
  /** Terbuka saat pertama tampil. */
  defaultOpen?: boolean;
  disabled?: boolean;
};

export type AccordionProps = {
  items: AccordionItem[];
  /** Bentuk. `joined` menyatukan semua bagian. `cards` memberi setiap bagian kartu sendiri. Default: joined. */
  variant?: 'joined' | 'cards';
  /** Jika true, membuka satu bagian menutup bagian lain. */
  exclusive?: boolean;
  /** Mengganti isi setiap bagian dengan kerangka. */
  loading?: boolean;
  /** Pesan kesalahan pengganti isi setiap bagian. */
  error?: ReactNode;
  /** Dipanggil saat satu bagian dibuka atau ditutup. */
  onToggle?: (id: string, open: boolean) => void;
  className?: string;
};

export function Accordion({ items, variant = 'joined', exclusive = false, loading = false, error, onToggle, className }: AccordionProps) {
  const groupName = useId();
  const cards = variant === 'cards';
  return (
    <div className={cx('accordion xui-accordion', cards && 'xui-accordion-cards', className)}>
      {items.map((item) => {
        const details = (
          <details
            key={item.id}
            className={cx('accordion-item', item.disabled && 'xui-accordion-item-disabled')}
            name={exclusive ? groupName : undefined}
            open={item.defaultOpen || undefined}
            onToggle={(event) => onToggle?.(item.id, event.currentTarget.open)}
          >
            <summary className="accordion-header" aria-disabled={item.disabled || undefined} tabIndex={item.disabled ? -1 : undefined}>
              <span className={cards ? 'xui-accordion-title' : undefined}>{item.title}</span>
              {cards && item.tags ? <span className="xui-accordion-tags">{item.tags}</span> : null}
              {item.meta ? <span className="xui-accordion-meta">{item.meta}</span> : null}
              <i className="bi bi-chevron-down accordion-icon xui-accordion-icon" aria-hidden="true" />
            </summary>
            <div className={cx('accordion-body', item.flush && 'xui-accordion-body-flush')} aria-busy={loading || undefined}>
              {error ? (
                <div className="alert theme-danger mb-0" role="alert">{error}</div>
              ) : loading ? (
                <div className="placeholder-glow" role="status">
                  <span className="visually-hidden">Memuat</span>
                  <span className="placeholder w-100" />
                  <span className="placeholder w-75" />
                </div>
              ) : (
                item.content
              )}
            </div>
          </details>
        );
        if (!cards) return details;
        return (
          <div key={item.id} className={cx('xui-accordion-row', item.actions ? 'xui-accordion-row-actions' : false)}>
            {details}
            {item.actions ? <div className="xui-accordion-actions">{item.actions}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
