import { useId, useState } from 'react';
import type { DragEvent, KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type BoardTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

/** Sel berwarna, misalnya status "Macet" atau prioritas "Tinggi". */
export type BoardTag = {
  label: string;
  tone: BoardTone;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon?: string;
};

export type BoardCellValue = ReactNode | BoardTag;

export type BoardColumn = {
  /** Kunci kolom. Dipakai untuk mengambil isi dari `row.cells`. */
  id: string;
  /** Judul kolom. */
  label: string;
  /** Nama ikon Bootstrap Icons tanpa awalan "bi-". */
  icon?: string;
};

export type BoardRow = {
  id: string;
  /** Nama tugas. Tampil di kolom pertama. */
  name: string;
  /** Jumlah komentar. Tampil sebagai label kecil di samping nama. */
  comments?: number;
  /** Isi sel untuk setiap kolom. Kuncinya `column.id`. */
  cells: Record<string, BoardCellValue>;
  /** Baris redup, tidak bisa dipilih dan tidak bisa digeser. */
  disabled?: boolean;
};

export type BoardGroup = {
  id: string;
  /** Nama grup, misalnya "Hari ini". */
  title: string;
  /** Warna judul dan garis kiri. Default: neutral. */
  tone?: BoardTone;
  rows: BoardRow[];
  /** Isi baris ringkasan untuk kolom yang tidak berisi sel berwarna, misalnya rentang tanggal. Kuncinya `column.id`. */
  summary?: Record<string, ReactNode>;
  /** Tertutup saat pertama tampil. */
  defaultCollapsed?: boolean;
};

export type BoardTableProps = {
  /** Nama board untuk pembaca layar, misalnya "Board Daily Task". */
  label: string;
  /** Judul kolom pertama. Default: "Tugas". */
  itemLabel?: string;
  columns: BoardColumn[];
  groups: BoardGroup[];
  /** Dipanggil saat baris digeser. `toIndex` adalah posisi baru di grup tujuan, dihitung sesudah baris dicabut dari tempat lama. Jika tidak diisi, baris tidak bisa digeser. */
  onMove?: (rowId: string, toGroupId: string, toIndex: number) => void;
  /** Dipanggil saat tombol "Tambah tugas" ditekan. Jika tidak diisi, tombol tidak tampil. */
  onAddItem?: (groupId: string) => void;
  /** Teks tombol tambah. Default: "Tambah tugas". */
  addLabel?: string;
  /** Isi di kanan judul grup, misalnya tombol menu. */
  renderGroupActions?: (group: BoardGroup) => ReactNode;
  /** Daftar id baris yang dipilih. Jika diisi bersama `onSelectedChange`, kolom centang tampil. */
  selectedIds?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Teks untuk grup tanpa baris. */
  emptyText?: string;
  /** Menampilkan kerangka pengganti board. */
  loading?: boolean;
  /** Pesan kesalahan pengganti board. */
  error?: ReactNode;
  /** Seluruh board redup dan tidak bisa dipakai. */
  disabled?: boolean;
  className?: string;
};

function isTag(value: BoardCellValue): value is BoardTag {
  return typeof value === 'object' && value !== null && 'tone' in value && 'label' in value;
}

/** Memindahkan satu baris dan mengembalikan daftar grup yang baru. Pakai di dalam `onMove`. */
export function moveBoardRow(groups: BoardGroup[], rowId: string, toGroupId: string, toIndex: number): BoardGroup[] {
  let moved: BoardRow | undefined;
  const without = groups.map((group) => {
    const found = group.rows.find((row) => row.id === rowId);
    if (!found) return group;
    moved = found;
    return { ...group, rows: group.rows.filter((row) => row.id !== rowId) };
  });
  if (!moved) return groups;
  const row = moved;
  return without.map((group) => {
    if (group.id !== toGroupId) return group;
    const index = Math.max(0, Math.min(toIndex, group.rows.length));
    return { ...group, rows: [...group.rows.slice(0, index), row, ...group.rows.slice(index)] };
  });
}

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

/** Lingkaran inisial untuk kolom penanggung jawab. */
export function BoardPerson({ name }: { name: string }) {
  return <span className="avatar xui-avatar xui-avatar-sm" role="img" aria-label={name}>{initials(name)}</span>;
}

/** Tanggal tenggat. `late` memberi warna merah dan ikon peringatan. */
export function BoardDue({ late = false, children }: { late?: boolean; children: ReactNode }) {
  return (
    <span className={cx('xui-board-due', late && 'xui-board-due-late')}>
      {late ? <i className="bi bi-exclamation-circle" aria-hidden="true" /> : null}
      {late ? <span className="visually-hidden">Terlambat. </span> : null}
      {children}
    </span>
  );
}

type DropTarget = { groupId: string; index: number };

export function BoardTable({
  label,
  itemLabel = 'Tugas',
  columns,
  groups,
  onMove,
  onAddItem,
  addLabel = 'Tambah tugas',
  renderGroupActions,
  selectedIds,
  onSelectedChange,
  emptyText = 'Belum ada tugas di grup ini. Geser baris ke sini.',
  loading = false,
  error,
  disabled = false,
  className,
}: BoardTableProps) {
  const baseId = useId();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => Object.fromEntries(groups.map((group) => [group.id, Boolean(group.defaultCollapsed)])));
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<DropTarget | null>(null);
  const [announcement, setAnnouncement] = useState('');

  if (error) return <div className={cx('xui-board-message', className)} role="alert">{error}</div>;
  if (loading) {
    return (
      <div className={cx('xui-board-message placeholder-glow', className)} role="status" aria-busy="true">
        <span className="visually-hidden">Memuat board</span>
        <span className="placeholder w-100" />
        <span className="placeholder w-75" />
      </div>
    );
  }

  const selectable = Boolean(selectedIds && onSelectedChange);
  const selected = new Set(selectedIds ?? []);
  const canMove = Boolean(onMove) && !disabled;
  const columnCount = columns.length + 1 + (selectable ? 1 : 0);

  const move = (row: BoardRow, toGroup: BoardGroup, toIndex: number) => {
    if (!onMove) return;
    onMove(row.id, toGroup.id, toIndex);
    setAnnouncement(`${row.name} dipindah ke grup ${toGroup.title}, urutan ${toIndex + 1}.`);
  };

  const findRow = (rowId: string): BoardRow | undefined => groups.flatMap((group) => group.rows).find((row) => row.id === rowId);

  const drop = (event: DragEvent<HTMLElement>, toGroup: BoardGroup, toIndex: number) => {
    event.preventDefault();
    const row = dragId ? findRow(dragId) : undefined;
    setDragId(null);
    setOver(null);
    if (!row) return;
    const sameGroupIndex = toGroup.rows.findIndex((item) => item.id === row.id);
    if (sameGroupIndex === toIndex) return;
    const withoutRow = toGroup.rows.filter((item) => item.id !== row.id);
    move(row, toGroup, Math.min(toIndex, withoutRow.length));
  };

  const moveWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, row: BoardRow, groupIndex: number, rowIndex: number) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const group = groups[groupIndex];
    if (!group) return;
    if (event.key === 'ArrowUp') {
      const previous = groups[groupIndex - 1];
      if (rowIndex > 0) move(row, group, rowIndex - 1);
      else if (previous) move(row, previous, previous.rows.length);
    } else {
      const next = groups[groupIndex + 1];
      if (rowIndex < group.rows.length - 1) move(row, group, rowIndex + 1);
      else if (next) move(row, next, 0);
    }
  };

  const toggleRow = (rowId: string, checked: boolean) => {
    if (!onSelectedChange) return;
    const next = new Set(selected);
    if (checked) next.add(rowId);
    else next.delete(rowId);
    onSelectedChange([...next]);
  };

  const toggleGroup = (group: BoardGroup, checked: boolean) => {
    if (!onSelectedChange) return;
    const next = new Set(selected);
    for (const row of group.rows) {
      if (row.disabled) continue;
      if (checked) next.add(row.id);
      else next.delete(row.id);
    }
    onSelectedChange([...next]);
  };

  const summaryFor = (group: BoardGroup, column: BoardColumn): ReactNode => {
    const custom = group.summary?.[column.id];
    if (custom !== undefined) return custom;
    const tags = group.rows.map((row) => row.cells[column.id]).filter(isTag);
    if (tags.length === 0) return null;
    const counts = new Map<string, { tone: BoardTone; label: string; count: number }>();
    for (const tag of tags) {
      const entry = counts.get(tag.label) ?? { tone: tag.tone, label: tag.label, count: 0 };
      entry.count += 1;
      counts.set(tag.label, entry);
    }
    const parts = [...counts.values()];
    return (
      <span className="xui-board-bar" role="img" aria-label={parts.map((part) => `${part.label} ${part.count}`).join(', ')}>
        {parts.map((part) => (
          <span key={part.label} className={cx('xui-board-bar-part', part.tone !== 'neutral' && `xui-board-bar-${part.tone}`)} style={{ '--_share': `${(part.count / tags.length) * 100}%` } as Record<string, string>} />
        ))}
      </span>
    );
  };

  return (
    <div className={cx('xui-board-table', disabled && 'xui-board-table-disabled', className)} aria-label={label} role="group" aria-disabled={disabled || undefined}>
      <span className="visually-hidden" role="status" aria-live="polite">{announcement}</span>
      {groups.map((group, groupIndex) => {
        const titleId = `${baseId}-${group.id}-judul`;
        const bodyId = `${baseId}-${group.id}-isi`;
        const isCollapsed = Boolean(collapsed[group.id]);
        const selectableRows = group.rows.filter((row) => !row.disabled);
        const allSelected = selectableRows.length > 0 && selectableRows.every((row) => selected.has(row.id));
        return (
          <section key={group.id} className={cx('xui-board-group', group.tone && group.tone !== 'neutral' && `xui-board-group-${group.tone}`)} aria-labelledby={titleId}>
            <header className="xui-board-group-head">
              <button
                type="button"
                className="xui-board-group-toggle"
                aria-expanded={!isCollapsed}
                aria-controls={bodyId}
                aria-label={`Buka atau tutup grup ${group.title}`}
                onClick={() => setCollapsed((state) => ({ ...state, [group.id]: !state[group.id] }))}
              >
                <i className="bi bi-chevron-down" aria-hidden="true" />
              </button>
              <h3 className="xui-board-group-title" id={titleId}>{group.title}</h3>
              <span className="xui-board-group-count">{group.rows.length} tugas</span>
              {renderGroupActions ? renderGroupActions(group) : null}
            </header>
            <div className="xui-board-group-body" id={bodyId} hidden={isCollapsed || undefined}>
              <table className="xui-board-grid">
                <thead>
                  <tr>
                    {selectable ? (
                      <th scope="col" className="xui-board-check">
                        <input type="checkbox" className="check" aria-label={`Pilih semua tugas di grup ${group.title}`} checked={allSelected} disabled={selectableRows.length === 0} onChange={(event) => toggleGroup(group, event.currentTarget.checked)} />
                      </th>
                    ) : null}
                    <th scope="col" className="xui-board-item">{itemLabel}</th>
                    {columns.map((column) => (
                      <th key={column.id} scope="col">
                        {column.icon ? <i className={`bi bi-${column.icon}`} aria-hidden="true" /> : null}
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody
                  onDragOver={canMove && group.rows.length === 0 ? (event) => { event.preventDefault(); setOver({ groupId: group.id, index: 0 }); } : undefined}
                  onDrop={canMove && group.rows.length === 0 ? (event) => drop(event, group, 0) : undefined}
                >
                  {group.rows.length === 0 ? (
                    <tr className={cx('xui-board-empty', over?.groupId === group.id && 'xui-board-row-over')}>
                      <td colSpan={columnCount}>{emptyText}</td>
                    </tr>
                  ) : null}
                  {group.rows.map((row, rowIndex) => {
                    const rowCanMove = canMove && !row.disabled;
                    const isOver = over?.groupId === group.id && over.index === rowIndex && dragId !== row.id;
                    return (
                      <tr
                        key={row.id}
                        className={cx('xui-board-row', row.disabled && 'xui-board-row-disabled', dragId === row.id && 'xui-board-row-dragging', isOver && 'xui-board-row-over')}
                        aria-selected={selectable ? selected.has(row.id) : undefined}
                        draggable={rowCanMove}
                        onDragStart={rowCanMove ? (event) => { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', row.id); setDragId(row.id); } : undefined}
                        onDragEnd={() => { setDragId(null); setOver(null); }}
                        onDragOver={canMove ? (event) => { event.preventDefault(); setOver({ groupId: group.id, index: rowIndex }); } : undefined}
                        onDrop={canMove ? (event) => drop(event, group, rowIndex) : undefined}
                      >
                        {selectable ? (
                          <td className="xui-board-check">
                            <input type="checkbox" className="check" aria-label={`Pilih ${row.name}`} checked={selected.has(row.id)} disabled={row.disabled} onChange={(event) => toggleRow(row.id, event.currentTarget.checked)} />
                          </td>
                        ) : null}
                        <th scope="row" className="xui-board-item">
                          <span className="xui-board-item-inner">
                            {onMove ? (
                              <button type="button" className="xui-board-handle" aria-label={`Pindahkan ${row.name}. Tekan panah atas atau bawah.`} disabled={!rowCanMove} onKeyDown={(event) => moveWithKeyboard(event, row, groupIndex, rowIndex)}>
                                <i className="bi bi-grip-vertical" aria-hidden="true" />
                              </button>
                            ) : null}
                            <span className="xui-board-item-name">{row.name}</span>
                            {row.comments ? (
                              <span className="xui-board-comments">
                                <i className="bi bi-chat-left-text-fill" aria-hidden="true" />
                                <span>{row.comments}</span>
                                <span className="visually-hidden"> komentar</span>
                              </span>
                            ) : null}
                          </span>
                        </th>
                        {columns.map((column) => {
                          const value = row.cells[column.id];
                          if (isTag(value)) {
                            return (
                              <td key={column.id}>
                                <span className={cx('xui-board-cell', value.tone !== 'neutral' && `xui-board-cell-${value.tone}`)}>
                                  {value.icon ? <i className={`bi bi-${value.icon}`} aria-hidden="true" /> : null}
                                  {value.label}
                                </span>
                              </td>
                            );
                          }
                          return <td key={column.id} className="xui-board-center">{value}</td>;
                        })}
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot
                  onDragOver={canMove ? (event) => { event.preventDefault(); setOver({ groupId: group.id, index: group.rows.length }); } : undefined}
                  onDrop={canMove ? (event) => drop(event, group, group.rows.length) : undefined}
                >
                  {onAddItem ? (
                    <tr className={cx('xui-board-add', over?.groupId === group.id && over.index === group.rows.length && group.rows.length > 0 && 'xui-board-row-over')}>
                      {selectable ? <td /> : null}
                      <td colSpan={columns.length + 1}>
                        <button type="button" className="xui-board-add-button" onClick={() => onAddItem(group.id)}>
                          <i className="bi bi-plus-lg" aria-hidden="true" />
                          <span>{addLabel}</span>
                        </button>
                      </td>
                    </tr>
                  ) : null}
                  <tr className="xui-board-summary">
                    {selectable ? <td /> : null}
                    <td />
                    {columns.map((column) => <td key={column.id}>{summaryFor(group, column)}</td>)}
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
