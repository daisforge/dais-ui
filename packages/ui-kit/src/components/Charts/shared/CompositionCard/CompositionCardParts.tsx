import {
  type ChartCardAction,
  ChartCardArrow,
} from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, type HTMLAttributes } from 'react';

import styles from './CompositionCard.module.css';

type CssVariables = Record<`--${string}`, string>;

/** Стрелка действия в правом нижнем углу карточки состава. */
export function CompositionArrow({
  action,
  className,
}: {
  action?: ChartCardAction;
  className?: string;
}) {
  return (
    <ChartCardArrow action={action} className={mCls(styles.arrow, className)} />
  );
}

export interface PartDotProps extends HTMLAttributes<HTMLElement> {
  /** Цвет части. */
  color?: string;
}

/** Цветная точка части в легенде и подписях. */
export const PartDot = forwardRef<HTMLElement, PartDotProps>(
  ({ color, className, style, ...rest }, ref) => {
    const variables: CssVariables = {};
    if (color !== undefined) variables['--part-dot-color'] = color;
    const dotStyle: CSSProperties = { ...variables, ...style };
    return (
      <i
        ref={ref}
        {...rest}
        className={mCls(styles.partDot, className)}
        style={dotStyle}
      />
    );
  },
);

PartDot.displayName = 'PartDot';

/** Заполнитель области графика без данных. */
export const Empty = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => (
    <div ref={ref} {...rest} className={mCls(styles.empty, className)} />
  ),
);

Empty.displayName = 'Empty';

/** Класс однострочного текста с многоточием. */
export const ellipsisClassName: string = styles.ellipsis;

/** Класс кнопки части (пункт легенды, строка полос, плитка) — только для `<button>`. */
export const partButtonClassName: string = styles.partButton;
