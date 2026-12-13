import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type TabItem = {
  /** Kunci unik tab. */
  id: string;
  /** Teks tab. */
  label: ReactNode;
  /** Isi panel. */
  content: ReactNode;
  /** Ikon sebelum teks. */
  icon?: ReactNode;
  /** Badge sesudah teks, misalnya jumlah. */
  badge?: ReactNode;
  disabled?: boolean;
};

export type TabsProps = {
  /** Nama kelompok tab untuk pembaca layar, misalnya "Pengaturan sistem". */
  label: string;
  items: TabItem[];
  /** Tab aktif (mode terkontrol). */
  value?: string;
  /** Tab aktif pertama (mode tidak terkontrol). Default: tab pertama. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Gaya. Default: underline. */
  variant?: 'underline' | 'pills';
  /** Mengganti isi panel dengan kerangka. */
  loading?: boolean;
  /** Mengganti isi panel dengan pesan kesalahan. */
  error?: ReactNode;
  className?: string;
};

export function Tabs({ label, items, value, defaultValue, onChange, variant = 'underline', loading = false, error, className }: TabsProps) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.id ?? '');
  const active = value ?? internal;
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  const select = (id: string) => {
    if (value === undefined) setInternal(id);
    onChange?.(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const enabled = items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.id === active);
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % enabled.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = enabled.length - 1;
    else return;
    event.preventDefault();
    const target = enabled[next];
    if (!target) return;
    select(target.id);
    buttons.current.get(target.id)?.focus();
  };

  return (
    <div className={className}>
      <ul className={cx('nav xui-tabs', variant === 'pills' ? 'nav-pills' : 'nav-underline')} role="tablist" aria-label={label}>
        {items.map((item) => (
          <li key={item.id} className="nav-item" role="presentation">
            <button
              type="button"
              ref={(element) => {
                if (element) buttons.current.set(item.id, element);
                else buttons.current.delete(item.id);
              }}
              className={cx('nav-link', item.id === active && 'active')}
              id={`${baseId}-tab-${item.id}`}
              role="tab"
              aria-selected={item.id === active}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={item.id === active ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              onKeyDown={onKeyDown}
            >
              {item.icon}
              {item.label}
              {item.badge}
            </button>
          </li>
        ))}
      </ul>
      <div className="tab-content xui-tabs-panels">
        {items.map((item) => (
          <div
            key={item.id}
            className={cx('tab-pane', item.id === active && 'active')}
            id={`${baseId}-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${item.id}`}
            aria-busy={(loading && item.id === active) || undefined}
            tabIndex={0}
          >
            {item.id !== active ? null : error ? (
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
        ))}
      </div>
    </div>
  );
}
