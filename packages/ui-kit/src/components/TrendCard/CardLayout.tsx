import { type ReactNode, useState } from 'react';

import { formatNumber } from './format';
import {
  Card,
  CompactDetail,
  CompactFooter,
  CompactPlot,
  CompactSpacer,
  CompactSummary,
  Corner,
  Header,
  LargeFooter,
  LargePlot,
  PeriodBadge,
  SideArea,
  SideBySide,
  SidePlot,
  Summary,
  Title,
  ToneText,
  Value,
} from './styled';
import type { TrendCardSize } from './types';

export const lineCardChartHeight: Record<TrendCardSize, number> = {
  s: 124,
  m: 190,
  l: 310,
};

export const NB = '\u00a0';
export const pctText = (value: number) => `${formatNumber(Math.round(value))}%`;

export function Tone({
  value,
  children,
}: {
  value: number;
  children: ReactNode;
}) {
  return <ToneText $positive={value >= 0}>{children}</ToneText>;
}

export function Big({
  value,
  unit,
  size,
}: {
  value: ReactNode;
  unit?: string;
  size: number;
}) {
  return (
    <Value $size={size}>
      {value}
      {unit && <span>{unit}</span>}
    </Value>
  );
}

export function TrendCorner() {
  return (
    <Corner aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Corner>
  );
}

export function CardHeading({
  title,
  fullTitle = title,
  period,
}: {
  title: string;
  fullTitle?: string;
  period?: string | number;
}) {
  return (
    <Header>
      <Title title={fullTitle}>{title}</Title>
      {period !== undefined && (
        <PeriodBadge title={String(period)}>
          <span>{period}</span>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path
              d="M2 3.5 5 6.5 8 3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </PeriodBadge>
      )}
    </Header>
  );
}

interface LayoutProps {
  size: TrendCardSize;
  title: string;
  short?: string;
  year: number;
  cardRadius?: number;
  color?: string;
  chart: ReactNode;
  num: string;
  unit?: string;
  cap: ReactNode;
  side: ReactNode;
}

export function Layout({
  size,
  title,
  short,
  year,
  cardRadius,
  color,
  chart,
  num,
  unit,
  cap,
  side,
}: LayoutProps) {
  return (
    <Card
      $size={size}
      $radius={cardRadius}
      $accent={color}
      $solid
      aria-label={title}
    >
      <CardHeading
        title={size === 's' ? short ?? title : title}
        fullTitle={title}
        period={year}
      />
      {size === 's' && (
        <>
          <CompactPlot>{chart}</CompactPlot>
          <CompactSpacer />
          <CompactFooter>
            <CompactSummary>
              <Big value={num} unit={unit} size={32} />
              <CompactDetail>{cap}</CompactDetail>
            </CompactSummary>
            <TrendCorner />
          </CompactFooter>
        </>
      )}
      {size === 'm' && (
        <SideBySide>
          <SidePlot>{chart}</SidePlot>
          <SideArea>
            <Summary>{side}</Summary>
            <TrendCorner />
          </SideArea>
        </SideBySide>
      )}
      {size === 'l' && (
        <>
          <LargePlot>{chart}</LargePlot>
          <LargeFooter>
            <Summary>{side}</Summary>
            <TrendCorner />
          </LargeFooter>
        </>
      )}
    </Card>
  );
}

/** Наведение показывает период, щелчок его закрепляет. */
export function usePick(
  defaultIndex: number,
  lastIndex: number,
  scope?: number,
) {
  const [picked, setPicked] = useState<{
    scope?: number;
    hovered?: number;
    pinned?: number;
  }>({ scope });
  const valid = (index?: number) =>
    index !== undefined && index >= 0 && index <= lastIndex ? index : undefined;
  const hovered = picked.scope === scope ? valid(picked.hovered) : undefined;
  const pinned = picked.scope === scope ? valid(picked.pinned) : undefined;
  // Сброс сразу при смене отчётного окна, чтобы старый выбор не вернулся при расширении.
  if (
    picked.scope !== scope ||
    picked.hovered !== hovered ||
    picked.pinned !== pinned
  ) {
    setPicked({ scope, hovered, pinned });
  }

  return {
    selectedIndex: hovered ?? pinned ?? defaultIndex,
    onHover: (index?: number) =>
      setPicked((previous) => ({ ...previous, hovered: valid(index) })),
    onSelect: (index: number) =>
      setPicked((previous) => ({ ...previous, pinned: valid(index) })),
  };
}
