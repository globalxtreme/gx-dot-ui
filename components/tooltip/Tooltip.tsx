import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Tooltip as BootstrapTooltip } from 'bootstrap';
import { cx } from '../../src/cx';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export type TooltipProps = {
  /** Teks tooltip. Singkat, paling banyak satu kalimat. */
  content: string;
  /** Posisi terhadap elemen. Default: top. Pindah otomatis jika tidak muat. */
  placement?: TooltipPlacement;
  /** Tooltip tidak muncul. */
  disabled?: boolean;
  /** Elemen pemicu, misalnya Button ikon. Harus bisa menerima fokus. */
  children: ReactNode;
  className?: string;
};

export function Tooltip({ content, placement = 'top', disabled = false, children, className }: TooltipProps) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = anchor.current;
    if (!element || disabled || !content) return undefined;
    const instance = new BootstrapTooltip(element, {
      title: content,
      placement,
      customClass: 'xui-tooltip',
      trigger: 'hover focus',
    });
    return () => instance.dispose();
  }, [content, placement, disabled]);

  return (
    <span ref={anchor} className={cx('xui-tooltip-anchor', className)}>
      {children}
    </span>
  );
}
