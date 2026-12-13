import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/cx';

export type __Name__Props = HTMLAttributes<HTMLDivElement> & {
  /** Isi komponen. */
  children: ReactNode;
};

export function __Name__({ children, className, ...rest }: __Name__Props) {
  return (
    <div className={cx('xui-__name__', className)} {...rest}>
      {children}
    </div>
  );
}
