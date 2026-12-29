import { wideCompositionPlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/constants';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, type HTMLAttributes } from 'react';

import { legendGap } from '../layout';
import styles from '../ShareBarsCard.module.css';

type CssVariables = Record<`--${string}`, string>;

interface DotsProps extends HTMLAttributes<HTMLDivElement> {
  /** Оставить место под стрелку действия. @default true */
  arrow?: boolean;
  /** Колонки легенды. @default 2 */
  columns?: 1 | 2;
  /** Зазор между строками, px. @default legendGap */
  rowGap?: number;
}

/** Легенда S: сетка пунктов в одну или две колонки. */
export const Dots = forwardRef<HTMLDivElement, DotsProps>(
  (
    {
      arrow = true,
      columns = 2,
      rowGap = legendGap,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    const variables: CssVariables = {
      '--share-legend-row-gap': `${rowGap}px`,
    };
    const dotsStyle: CSSProperties = { ...variables, ...style };
    return (
      <div
        ref={ref}
        {...rest}
        className={mCls(styles.dots, className)}
        style={dotsStyle}
        data-arrow={arrow || undefined}
        data-columns={columns}
      />
    );
  },
);

Dots.displayName = 'Dots';

interface ChartColumnProps extends HTMLAttributes<HTMLDivElement> {
  /** Ширина графика M, px. @default wideCompositionPlotWidth */
  width?: number;
}

/** Колонка графика полос в карточке M. */
export const ChartColumn = forwardRef<HTMLDivElement, ChartColumnProps>(
  ({ width = wideCompositionPlotWidth, className, style, ...rest }, ref) => {
    const variables: CssVariables = { '--share-plot-width': `${width}px` };
    const columnStyle: CSSProperties = { ...variables, ...style };
    return (
      <div
        ref={ref}
        {...rest}
        className={mCls(styles.chartColumn, className)}
        style={columnStyle}
      />
    );
  },
);

ChartColumn.displayName = 'ChartColumn';
