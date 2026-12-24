import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardAction } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { CardSkeletonBlock } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import {
  ChartCardTitle,
  ChartPeriodBadge,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { s } from '@ui-kit/constants';
import { type ReactNode, useState } from 'react';

import { getTrendTone, type TrendBetter } from '../model/tone';
import {
  CompactDetail,
  CompactFooter,
  CompactPlot,
  CompactSpacer,
  CompactSummary,
  Corner,
  Header,
  LargeFooter,
  LargePlot,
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
  better,
  target,
  valueDigits,
  children,
}: {
  value: number;
  better: TrendBetter;
  target?: boolean;
  /** Точность показанного отклонения от плана, см. getTrendTone. */
  valueDigits?: number;
  children: ReactNode;
}) {
  const tone = getTrendTone(value, better, target, valueDigits);
  return (
    <ToneText data-tone={tone} $positive={tone && tone === 'positive'}>
      {children}
    </ToneText>
  );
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
  // Процент слитно и тем же кеглем, как в остальных карточках: «96,2%», а не «96,2 %»
  const percent = unit?.trim() === '%';
  return (
    <Value $size={size}>
      {value}
      {percent && '%'}
      {unit && !percent && <span>{unit}</span>}
    </Value>
  );
}

export function CardHeading({
  title,
  fullTitle,
  titleLines,
  titleTooltipProps,
  period,
  headerSelect,
  loading,
}: {
  title?: string;
  fullTitle?: string;
  period?: string | number;
  headerSelect?: ChartPeriodSelectProps;
  loading?: boolean;
} & Pick<ChartCardBaseProps, 'titleLines' | 'titleTooltipProps'>) {
  if (title === undefined && !headerSelect && period === undefined && !loading)
    return null;

  return (
    <Header>
      {title !== undefined && (
        <ChartCardTitle
          as={Title}
          text={title}
          fullText={fullTitle}
          titleLines={titleLines}
          titleTooltipProps={titleTooltipProps}
        />
      )}
      {title === undefined && loading && (
        <CardSkeletonBlock
          data-chart-placeholder="header-title"
          width="55%"
          height={s.x10}
        />
      )}
      {title === undefined && !loading && <span />}
      {headerSelect ? (
        <ChartPeriodSelect {...headerSelect} />
      ) : (
        period !== undefined &&
        period !== '' && <ChartPeriodBadge period={String(period)} />
      )}
    </Header>
  );
}

interface LayoutProps {
  size: TrendCardSize;
  action?: ChartCardAction;
  chart: ReactNode;
  num: string;
  unit?: string;
  cap: ReactNode;
  side: ReactNode;
}

export function Layout({
  size,
  action,
  chart,
  num,
  unit,
  cap,
  side,
}: LayoutProps) {
  return (
    <CardLayoutBody
      size={size}
      chart={chart}
      compactSummary={
        <>
          <Big value={num} unit={unit} size={32} />
          <CompactCaption cap={cap} />
        </>
      }
      side={side}
      corner={<Corner action={action} />}
    />
  );
}

/** Строка под числом в S. Если не поместилась и в две строки, раскрывается подсказкой ДС. */
function CompactCaption({ cap }: { cap: ReactNode }) {
  const popup = useChartTextTooltip<HTMLDivElement>(cap, { lines: 2 });
  return (
    <CompactDetail
      ref={popup.ref}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      {cap}
      {popup.tooltip}
    </CompactDetail>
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
