import { br, s } from '@ui-kit/constants';
import {
  dataBlue,
  inverseSurfaceSolidCardBrightness,
  inverseTextPrimary,
  outlineSolidPrimary,
  surfaceSolidCard,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import { forwardRef, type ReactElement } from 'react';
import {
  type RechartsTheme,
  RechartsThemeProvider,
  ResponsiveContainer,
} from 'recharts';
import styled from 'styled-components';

import { seriesPalette } from '../../constants/seriesPalette';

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

const Root = styled.div<{ $height: number | string }>`
  min-width: 0;
  width: 100%;
  height: ${({ $height }) =>
    typeof $height === 'number' ? `${$height}px` : $height};
  color: ${() => textPrimary};
  ${() => textXS}
`;

const Empty = styled.div`
  display: grid;
  height: 100%;
  place-items: center;
  color: ${() => textSecondary};
`;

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
    <Root
      ref={ref}
      className={className}
      $height={height}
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
        <Empty role="status">{emptyText}</Empty>
      )}
    </Root>
  ),
);
