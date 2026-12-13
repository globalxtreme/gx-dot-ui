import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type PaginationProps = {
  /** Halaman saat ini, mulai dari 1. */
  page: number;
  /** Jumlah seluruh halaman. */
  pageCount: number;
  /** Dipanggil dengan nomor halaman baru. */
  onChange: (page: number) => void;
  /** Jumlah nomor di kiri dan kanan halaman saat ini. Default: 1. */
  siblingCount?: number;
  /** Teks ringkasan di sisi kiri, misalnya "Menampilkan 1 sampai 10 dari 240". */
  summary?: ReactNode;
  /** Menampilkan teks "Halaman 1 / 2" di sebelah ringkasan. Default: true. */
  showPage?: boolean;
  /** Teks tombol mundur. Default: "Sebelumnya". */
  previousLabel?: string;
  /** Teks tombol maju. Default: "Berikutnya". */
  nextLabel?: string;
  /** Nama navigasi untuk pembaca layar. Default: "Halaman". */
  label?: string;
  /** Semua tombol tidak bisa diklik. */
  disabled?: boolean;
  /** Menampilkan spinner di ringkasan dan mengunci tombol. */
  loading?: boolean;
  /** Pesan kesalahan pengganti ringkasan. */
  error?: ReactNode;
  className?: string;
};

type Slot = number | 'gap-start' | 'gap-end';

function buildSlots(page: number, pageCount: number, siblingCount: number): Slot[] {
  const total = siblingCount * 2 + 5;
  if (pageCount <= total) return Array.from({ length: pageCount }, (_, index) => index + 1);
  const left = Math.max(page - siblingCount, 2);
  const right = Math.min(page + siblingCount, pageCount - 1);
  const slots: Slot[] = [1];
  if (left > 2) slots.push('gap-start');
  for (let value = left; value <= right; value += 1) slots.push(value);
  if (right < pageCount - 1) slots.push('gap-end');
  slots.push(pageCount);
  return slots;
}

export function Pagination({ page, pageCount, onChange, siblingCount = 1, summary, showPage = true, previousLabel = 'Sebelumnya', nextLabel = 'Berikutnya', label = 'Halaman', disabled = false, loading = false, error, className }: PaginationProps) {
  const locked = disabled || loading;
  const go = (target: number) => {
    if (locked || target < 1 || target > pageCount || target === page) return;
    onChange(target);
  };
  const atStart = page <= 1;
  const atEnd = page >= pageCount;

  return (
    <div className={cx('xui-pagination-bar', className)}>
      <p className={cx('xui-pagination-summary', error ? 'xui-pagination-error' : false)} role={error ? 'alert' : 'status'}>
        {error ? error : loading ? (
          <span className="xui-pagination-busy">
            <span className="spinner-border spinner-sm" aria-hidden="true" />
            <span>Memuat halaman {page}</span>
          </span>
        ) : (
          <>
            {summary ? <span>{summary}</span> : null}
            {showPage ? <strong className="xui-pagination-page">Halaman {page} / {pageCount}</strong> : null}
          </>
        )}
      </p>
      <nav aria-label={label} aria-busy={loading || undefined}>
        <ul className="pagination xui-pagination">
          <li className={cx('page-item', (atStart || locked) && 'disabled')}>
            <button type="button" className="page-link xui-pagination-step" disabled={atStart || locked} onClick={() => go(page - 1)}>
              <i className="bi bi-chevron-left" aria-hidden="true" />
              <span>{previousLabel}</span>
            </button>
          </li>
          {buildSlots(page, pageCount, siblingCount).map((slot) =>
            typeof slot === 'number' ? (
              <li key={slot} className={cx('page-item', slot === page && 'active', locked && slot !== page && 'disabled')}>
                <button
                  type="button"
                  className="page-link"
                  aria-label={`Halaman ${slot}`}
                  aria-current={slot === page ? 'page' : undefined}
                  disabled={locked && slot !== page}
                  onClick={() => go(slot)}
                >
                  {slot}
                </button>
              </li>
            ) : (
              <li key={slot} className="page-item" aria-hidden="true">
                <span className="xui-pagination-gap">…</span>
              </li>
            ),
          )}
          <li className={cx('page-item', (atEnd || locked) && 'disabled')}>
            <button type="button" className="page-link xui-pagination-step" disabled={atEnd || locked} onClick={() => go(page + 1)}>
              <span>{nextLabel}</span>
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
