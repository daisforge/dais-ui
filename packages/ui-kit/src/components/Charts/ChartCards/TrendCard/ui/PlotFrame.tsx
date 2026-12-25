import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, type HTMLAttributes } from 'react';

import styles from '../TrendCard.module.css';

type CssVariables = Record<`--${string}`, string>;

export interface PlotFrameProps extends HTMLAttributes<HTMLDivElement> {
  /** Высота области графика, px. */
  height: number;
  /** id маски цветного хвоста линии (вариант pair). */
  clipId?: string;
}

/** Область графика заданной высоты, не выше места в раскладке. */
export const PlotFrame = forwardRef<HTMLDivElement, PlotFrameProps>(
  ({ height, clipId, className, style, ...rest }, ref) => {
    const variables: CssVariables = { '--trend-plot-height': `${height}px` };
    if (clipId) variables['--trend-tail-clip'] = `url(#${clipId})`;
    const frameStyle: CSSProperties = { ...variables, ...style };
    return (
      <div
        ref={ref}
        {...rest}
        className={mCls(styles.plotFrame, className)}
        style={frameStyle}
      />
    );
  },
);

PlotFrame.displayName = 'PlotFrame';

/** Область графика без графика: сообщение по центру. */
export const EmptyPlot = forwardRef<HTMLDivElement, PlotFrameProps>(
  ({ className, ...rest }, ref) => (
    <PlotFrame
      ref={ref}
      {...rest}
      className={mCls(styles.emptyPlot, className)}
    />
  ),
);

EmptyPlot.displayName = 'EmptyPlot';
