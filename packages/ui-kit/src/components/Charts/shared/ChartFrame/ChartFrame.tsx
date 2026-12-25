import { br, s } from '@ui-kit/constants';
import {
  dataBlue,
  inverseSurfaceSolidCardBrightness,
  inverseTextPrimary,
  outlineSolidPrimary,
  surfaceSolidCard,
  textPrimary,
  textSecondary,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, forwardRef, type ReactElement } from 'react';
import {
  type RechartsTheme,
  RechartsThemeProvider,
  ResponsiveContainer,
} from 'recharts';

import { seriesPalette } from '../../constants/seriesPalette';
import styles from './ChartFrame.module.css';

// В DefaultTooltipContent цвет точки имеет приоритет над темой. Явный
// itemStyle сохраняет контраст текста при любом цвете, переданном продуктом.
export const tooltipItemStyle = { color: inverseTextPrimary };

const chartTheme: RechartsTheme = {
  graphicalItems: seriesPalette.map((color) => ({
    fill: color,
    stroke: color,
  })),
  typography: {
    color: textPrimary,
    fontFamily: 'inherit',
    fontSize: 'inherit',
  },
  pageBackground: surfaceSolidCard,
  grid: { stroke: outlineSolidPrimary },
  axis: { stroke: textSecondary },
  legend: { labelStyle: { color: textPrimary } },
  cursor: { stroke: dataBlue, strokeDasharray: '3 3', fill: 'transparent' },
  tooltip: {
    contentStyle: {
      backgroundColor: inverseSurfaceSolidCardBrightness,
      color: inverseTextPrimary,
      border: 0,
      borderRadius: br.s,
      padding: `${s.x4} ${s.x8}`,
    },
    labelStyle: { color: inverseTextPrimary },
  },
};

type CssVariables = Record<`--${string}`, string>;

const getHeightStyle = (height: number | string): CSSProperties => {
  const cssVariables: CssVariables = {
    '--chart-frame-height': typeof height === 'number' ? `${height}px` : height,
  };
  return cssVariables;
};

interface ChartFrameProps {
  children: ReactElement | null;
  className?: string;
  height?: number | string;
  ariaLabel?: string;
  emptyText?: string;
}

export const ChartFrame = forwardRef<HTMLDivElement, ChartFrameProps>(
  (
    {
      children,
      className,
      height = 240,
      ariaLabel,
      emptyText = 'Нет данных для отображения',
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={mCls(styles.root, className)}
      style={getHeightStyle(height)}
      role="group"
      aria-label={ariaLabel}
    >
      {children ? (
        <RechartsThemeProvider value={chartTheme}>
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            {children}
          </ResponsiveContainer>
        </RechartsThemeProvider>
      ) : (
        <div className={styles.empty} role="status">
          {emptyText}
        </div>
      )}
    </div>
  ),
);
