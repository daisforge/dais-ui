import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardAction } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import { type ReactNode, useState } from 'react';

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
} from '../styled';
import type { TrendCardSize } from '../types';
import { formatNumber } from '../utils/format';

export const lineCardChartHeight: Record<TrendCardSize, number> = {
  s: 124,
  m: 190,
  l: 310,
};

export const pairCardChartHeight: Record<TrendCardSize, number> = {
  s: 112,
  m: 190,
  l: 300,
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

export function CardHeading({
  title,
  fullTitle = title,
  period,
  headerSelect,
}: {
  title: string;
  fullTitle?: string;
  period?: string | number;
  headerSelect?: ChartPeriodSelectProps;
}) {
  return (
    <Header>
      <Title title={fullTitle}>{title}</Title>
      {headerSelect ? (
        <ChartPeriodSelect {...headerSelect} />
      ) : (
        period !== undefined &&
        period !== '' && (
          <PeriodBadge title={String(period)}>
            <span>{period}</span>
          </PeriodBadge>
        )
      )}
    </Header>
  );
}

interface LayoutProps {
  size: TrendCardSize;
  title: string;
  short?: string;
  period: number | string;
  headerSelect?: ChartPeriodSelectProps;
  action?: ChartCardAction;
  cardRadius?: number;
  accent?: ChartCardAccent;
  cardGlow?: number;
  defaultAccent?: string;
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
  period,
  headerSelect,
  action,
  cardRadius,
  accent,
  cardGlow,
  defaultAccent,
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
      $accent={accent}
      $glow={cardGlow}
      $defaultAccent={defaultAccent}
      $solid
      $hasPeriodSelect={headerSelect !== undefined}
      aria-label={title}
    >
      <CardHeading
        title={size === 's' ? short ?? title : title}
        fullTitle={title}
        period={period}
        headerSelect={headerSelect}
      />
      <CardLayoutBody
        size={size}
        chart={chart}
        compactSummary={
          <>
            <Big value={num} unit={unit} size={32} />
            <CompactDetail>{cap}</CompactDetail>
          </>
        }
        side={side}
        corner={<Corner action={action} />}
      />
    </Card>
  );
}

export function CardLayoutBody({
  size,
  chart,
  compactSummary,
  side,
  corner,
}: {
  size: TrendCardSize;
  chart: ReactNode;
  compactSummary: ReactNode;
  side: ReactNode;
  corner: ReactNode;
}) {
  return (
    <>
      {size === 's' && (
        <>
          <CompactPlot>{chart}</CompactPlot>
          <CompactSpacer />
          <CompactFooter>
            <CompactSummary>{compactSummary}</CompactSummary>
            {corner}
          </CompactFooter>
        </>
      )}
      {size === 'm' && (
        <SideBySide>
          <SidePlot>{chart}</SidePlot>
          <SideArea>
            <Summary>{side}</Summary>
            {corner}
          </SideArea>
        </SideBySide>
      )}
      {size === 'l' && (
        <>
          <LargePlot>{chart}</LargePlot>
          <LargeFooter>
            <Summary>{side}</Summary>
            {corner}
          </LargeFooter>
        </>
      )}
    </>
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
