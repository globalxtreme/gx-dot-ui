import type { ReactNode } from 'react';
import { cx } from '../../src/cx';

export type TableSortDirection = 'asc' | 'desc';
export type TableSort = { key: string; direction: TableSortDirection };

export type TableColumn<T> = {
  /** Kunci unik kolom. Jika `render` kosong, nilai diambil dari `row[key]`. */
  key: string;
  /** Teks kepala kolom. */
  header: ReactNode;
  /** Cara menggambar isi sel. */
  render?: (row: T) => ReactNode;
  /** Perataan isi. Angka sebaiknya `end`. Default: start. */
  align?: 'start' | 'center' | 'end';
  /** Kolom bisa diurutkan. */
  sortable?: boolean;
  /** Class tambahan pada sel kolom ini, misalnya `xui-table-check` untuk kolom kotak centang. */
  className?: string;
};

export type TableProps<T> = {
  /** Judul tabel untuk pembaca layar. Tidak tampil kecuali `showCaption` true. */
  caption: string;
  showCaption?: boolean;
  columns: TableColumn<T>[];
  rows: T[];
  /** Mengembalikan kunci unik untuk setiap baris. */
  rowKey: (row: T) => string;
  /** Kerapatan baris. Default: md. */
  size?: 'sm' | 'md';
  /** Menampilkan baris kerangka selama data dimuat. */
  loading?: boolean;
  /** Pesan kesalahan pengganti isi tabel. */
  error?: ReactNode;
  /** Isi saat tidak ada data. Default: teks "Belum ada data.". */
  empty?: ReactNode;
  /** Urutan saat ini. */
  sort?: TableSort;
  /** Dipanggil saat kepala kolom yang bisa diurutkan diklik. */
  onSortChange?: (sort: TableSort) => void;
  /** Jika diisi, baris bisa diklik dan dipilih dengan Enter. */
  onRowClick?: (row: T) => void;
  /** Kunci baris yang sedang dipilih. */
  selectedKey?: string;
  /** Menentukan baris yang tampil redup dan tidak bisa diklik. */
  isRowDisabled?: (row: T) => boolean;
  /** Kepala tabel berwarna merah muda, untuk tabel di dalam AlertPanel. */
  caution?: boolean;
  /** Tanpa garis tepi dan sudut, untuk tabel yang menempel di dalam Card atau panel. */
  flush?: boolean;
  className?: string;
};

const ALIGN_CLASS = { start: false, center: 'text-center', end: 'text-end' } as const;
const SKELETON_ROWS = ['a', 'b', 'c'];

export function Table<T>({ caption, showCaption = false, columns, rows, rowKey, size = 'md', loading = false, error, empty = 'Belum ada data.', sort, onSortChange, onRowClick, selectedKey, isRowDisabled, caution = false, flush = false, className }: TableProps<T>) {
  const nextSort = (key: string): TableSort => ({ key, direction: sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc' });
  const ariaSort = (column: TableColumn<T>) => {
    if (!column.sortable) return undefined;
    if (sort?.key !== column.key) return 'none' as const;
    return sort.direction === 'asc' ? ('ascending' as const) : ('descending' as const);
  };
  const sortIcon = (column: TableColumn<T>) => {
    if (sort?.key !== column.key) return 'bi-arrow-down-up';
    return sort.direction === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };
  const cellValue = (row: T, column: TableColumn<T>): ReactNode => {
    if (column.render) return column.render(row);
    const value = (row as Record<string, unknown>)[column.key];
    return value === null || value === undefined ? '' : String(value);
  };

  let body: ReactNode;
  if (error) {
    body = (
      <tr>
        <td colSpan={columns.length} className="xui-table-message" role="alert">{error}</td>
      </tr>
    );
  } else if (loading) {
    body = SKELETON_ROWS.map((id) => (
      <tr key={id} className="placeholder-glow">
        {columns.map((column) => (
          <td key={column.key}><span className="placeholder w-75" /></td>
        ))}
      </tr>
    ));
  } else if (rows.length === 0) {
    body = (
      <tr>
        <td colSpan={columns.length} className="xui-table-message">{empty}</td>
      </tr>
    );
  } else {
    body = rows.map((row) => {
      const key = rowKey(row);
      const disabled = isRowDisabled ? isRowDisabled(row) : false;
      const clickable = Boolean(onRowClick) && !disabled;
      return (
        <tr
          key={key}
          className={cx(clickable && 'xui-table-row-clickable', disabled && 'xui-table-row-disabled')}
          aria-selected={selectedKey === undefined ? undefined : selectedKey === key}
          aria-disabled={disabled || undefined}
          tabIndex={clickable ? 0 : undefined}
          onClick={clickable ? () => onRowClick?.(row) : undefined}
          onKeyDown={clickable ? (event) => {
            if (event.key === 'Enter' && event.target === event.currentTarget) onRowClick?.(row);
          } : undefined}
        >
          {columns.map((column) => (
            <td key={column.key} className={cx(ALIGN_CLASS[column.align ?? 'start'], column.className)}>{cellValue(row, column)}</td>
          ))}
        </tr>
      );
    });
  }

  return (
    <div className={cx('xui-table-wrap', flush && 'xui-table-wrap-flush', className)}>
      <table className={cx('table table-hover xui-table', size === 'sm' && 'table-sm', caution && 'xui-table-caution')} aria-busy={loading || undefined}>
        <caption className={cx(!showCaption && 'visually-hidden')}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" className={cx(ALIGN_CLASS[column.align ?? 'start'], column.className)} aria-sort={ariaSort(column)}>
                {column.sortable ? (
                  <button type="button" className="xui-table-sort" onClick={() => onSortChange?.(nextSort(column.key))}>
                    {column.header}
                    <i className={cx('bi', sortIcon(column))} aria-hidden="true" />
                  </button>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{body}</tbody>
      </table>
    </div>
  );
}
