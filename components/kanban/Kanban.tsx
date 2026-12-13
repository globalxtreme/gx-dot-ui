import { useState } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../src/cx';
import { Avatar } from '../avatar/Avatar';
import { Badge } from '../badge/Badge';
import type { BadgeTone } from '../badge/Badge';
import { Menu } from '../menu/Menu';

export type KanbanColumn = {
  id: string;
  title: string;
  /** Teks saat kolom kosong. */
  empty?: string;
};

export type KanbanCard = {
  id: string;
  /** Kolom tempat kartu berada. */
  columnId: string;
  title: string;
  description?: string;
  /** Label kecil, misalnya prioritas. */
  badge?: { text: string; tone?: BadgeTone };
  /** Nama penanggung jawab. Ditampilkan sebagai Avatar. */
  assignee?: string;
  /** Teks tenggat, misalnya "13 Des". */
  due?: string;
  /** Kartu tidak bisa dipindah dan tidak bisa diklik. */
  disabled?: boolean;
};

export type KanbanProps = {
  /** Nama papan untuk pembaca layar. */
  label: string;
  columns: KanbanColumn[];
  cards: KanbanCard[];
  /** Dipanggil saat kartu dipindah ke kolom lain. Jika tidak diisi, kartu tidak bisa dipindah. */
  onMove?: (cardId: string, toColumnId: string) => void;
  /** Dipanggil saat judul kartu diklik. */
  onCardClick?: (card: KanbanCard) => void;
  loading?: boolean;
  error?: ReactNode;
  className?: string;
};

const SKELETON = ['a', 'b'];

export function Kanban({ label, columns, cards, onMove, onCardClick, loading = false, error, className }: KanbanProps) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  if (error) return <div className={cx('alert theme-danger mb-0', className)} role="alert">{error}</div>;

  const drop = (columnId: string) => {
    const card = cards.find((item) => item.id === dragId);
    if (card && card.columnId !== columnId) onMove?.(card.id, columnId);
    setDragId(null);
    setOverId(null);
  };

  return (
    <div className={cx('xui-kanban', className)} role="group" aria-label={label} aria-busy={loading || undefined}>
      {columns.map((column) => {
        const items = cards.filter((card) => card.columnId === column.id);
        const titleId = `kanban-${column.id}-title`;
        return (
          <section
            key={column.id}
            className={cx('xui-kanban-column', overId === column.id && 'xui-kanban-column-over')}
            aria-labelledby={titleId}
            onDragOver={(event) => {
              if (!dragId) return;
              event.preventDefault();
              setOverId(column.id);
            }}
            onDragLeave={() => setOverId((current) => (current === column.id ? null : current))}
            onDrop={(event) => {
              event.preventDefault();
              drop(column.id);
            }}
          >
            <header className="xui-kanban-column-header">
              <h3 className="xui-kanban-column-title" id={titleId}>{column.title}</h3>
              {loading ? null : <Badge aria-label={`${items.length} kartu`}>{items.length}</Badge>}
            </header>
            {loading ? (
              <ul className="xui-kanban-list">
                {SKELETON.map((key) => (
                  <li key={key} className="xui-kanban-card placeholder-glow">
                    <span className="placeholder w-75" />
                    <span className="placeholder placeholder-sm w-50" />
                  </li>
                ))}
              </ul>
            ) : items.length === 0 ? (
              <p className="xui-kanban-empty">{column.empty ?? 'Belum ada kartu.'}</p>
            ) : (
              <ul className="xui-kanban-list">
                {items.map((card) => {
                  const movable = Boolean(onMove) && !card.disabled;
                  return (
                    <li key={card.id}>
                      <article
                        className={cx('xui-kanban-card', card.disabled && 'xui-kanban-card-disabled', dragId === card.id && 'xui-kanban-card-dragging')}
                        draggable={movable || undefined}
                        aria-disabled={card.disabled || undefined}
                        onDragStart={(event) => {
                          event.dataTransfer.effectAllowed = 'move';
                          event.dataTransfer.setData('text/plain', card.id);
                          setDragId(card.id);
                        }}
                        onDragEnd={() => {
                          setDragId(null);
                          setOverId(null);
                        }}
                      >
                        {onCardClick && !card.disabled ? (
                          <button type="button" className="xui-kanban-card-title" onClick={() => onCardClick(card)}>{card.title}</button>
                        ) : (
                          <h4 className="xui-kanban-card-title">{card.title}</h4>
                        )}
                        {card.description ? <p className="xui-kanban-card-text">{card.description}</p> : null}
                        <div className="xui-kanban-card-foot">
                          {card.badge ? <Badge tone={card.badge.tone}>{card.badge.text}</Badge> : null}
                          {card.assignee ? <Avatar name={card.assignee} size="sm" /> : null}
                          {card.due ? <span><i className="bi bi-calendar-event" aria-hidden="true" /> {card.due}</span> : null}
                          {movable ? (
                            <Menu
                              trigger={<i className="bi bi-arrows-move" aria-hidden="true" />}
                              triggerLabel={`Pindahkan "${card.title}"`}
                              triggerClassName="xui-button btn-text theme-secondary btn-icon btn-sm"
                              placement="bottom-end"
                              items={columns
                                .filter((target) => target.id !== card.columnId)
                                .map((target) => ({ id: target.id, label: `Pindahkan ke ${target.title}`, onSelect: () => onMove?.(card.id, target.id) }))}
                            />
                          ) : null}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
