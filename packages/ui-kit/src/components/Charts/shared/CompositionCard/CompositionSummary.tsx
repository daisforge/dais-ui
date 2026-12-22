import { mCls } from '@ui-kit/utils';
import { forwardRef, type HTMLAttributes } from 'react';

import styles from './CompositionSummary.module.css';

/** Колонки графика и итога в карточке M. */
export const Columns = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...rest }, ref) => (
  <div ref={ref} {...rest} className={mCls(styles.columns, className)} />
));

Columns.displayName = 'Columns';

/** Колонка итога: подпись, число, примечание. */
export const Totals = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...rest }, ref) => (
  <div ref={ref} {...rest} className={mCls(styles.totals, className)} />
));

Totals.displayName = 'Totals';

export const Caption = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(({ className, ...rest }, ref) => (
  <span ref={ref} {...rest} className={mCls(styles.caption, className)} />
));

Caption.displayName = 'Caption';

export interface ValueProps extends HTMLAttributes<HTMLDivElement> {
  /** Крупное число карточки M. */
  wide?: boolean;
  /** Единица — процент: без отступа перед ней. */
  percent?: boolean;
}

/** Итоговое число; единицу кладут в `<small>`. */
export const Value = forwardRef<HTMLDivElement, ValueProps>(
  ({ wide, percent, className, ...rest }, ref) => (
    <div
      ref={ref}
      {...rest}
      className={mCls(styles.value, className)}
      data-wide={wide || undefined}
      data-percent={percent || undefined}
    />
  ),
);

Value.displayName = 'Value';

export const Note = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(({ className, ...rest }, ref) => (
  <span ref={ref} {...rest} className={mCls(styles.note, className)} />
));

Note.displayName = 'Note';
