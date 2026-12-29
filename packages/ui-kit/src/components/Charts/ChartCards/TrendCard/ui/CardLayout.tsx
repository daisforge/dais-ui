import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import {
  type ChartCardAction,
  ChartCardArrow,
} from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { CardSkeletonBlock } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { ChartPeriodSelect } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/ChartPeriodSelect';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';
import {
  ChartCardTitle,
  ChartPeriodBadge,
  chartTitleClassName,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { s } from '@ui-kit/constants';
import { mCls } from '@ui-kit/utils';
import { type ReactNode, useState } from 'react';

import { getTrendTone, type TrendBetter } from '../model/tone';
import styles from '../TrendCard.module.css';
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

type CssVariables = Record<`--${string}`, string>;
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
    <span className={styles.tone} data-tone={tone}>
      {children}
    </span>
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
  const valueStyle: CssVariables = { '--trend-value-size': `${size}px` };
  return (
    <div className={styles.value} style={valueStyle}>
      {value}
      {percent && '%'}
      {unit && !percent && <span>{unit}</span>}
    </div>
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
    <header className={styles.header}>
      {title !== undefined && (
        <ChartCardTitle
          as="h4"
          className={mCls(chartTitleClassName, styles.title)}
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
    </header>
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

/** Подпись сводки под числом и над ним. */
export function Caption({ children }: { children: ReactNode }) {
  return <div className={styles.caption}>{children}</div>;
}

/** Мелкая строка пояснения в сводке; final — итог с отступом сверху. */
export function Detail({
  final,
  children,
}: {
  final?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={mCls(styles.detail, final && styles.finalDetail)}>
      {children}
    </div>
  );
}

/** Подпись выбранного ряда в одну строку, для TruncatedText as. */
export const summaryLabelClassName = mCls(styles.caption, styles.ellipsis);

/** Круглая кнопка действия цвета акцента. */
export function Corner({ action }: { action?: ChartCardAction }) {
  return <ChartCardArrow action={action} className={styles.corner} />;
}

/** Строка под числом в S. Если не поместилась и в две строки, раскрывается подсказкой ДС. */
function CompactCaption({ cap }: { cap: ReactNode }) {
  const popup = useChartTextTooltip<HTMLDivElement>(cap, { lines: 2 });
  return (
    <div
      className={mCls(styles.detail, styles.compactDetail)}
      ref={popup.ref}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      {cap}
      {popup.tooltip}
    </div>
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
          <div className={styles.compactPlot}>{chart}</div>
          <div className={styles.compactSpacer} />
          <div className={styles.compactFooter}>
            <div className={styles.compactSummary}>{compactSummary}</div>
            {corner}
          </div>
        </>
      )}
      {size === 'm' && (
        <div className={styles.sideBySide}>
          <div className={styles.sidePlot}>{chart}</div>
          <div className={styles.sideArea}>
            <div className={styles.summary}>{side}</div>
            {corner}
          </div>
        </div>
      )}
      {size === 'l' && (
        <>
          <div className={styles.largePlot}>{chart}</div>
          <div className={styles.largeFooter}>
            <div className={styles.summary}>{side}</div>
            {corner}
          </div>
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
