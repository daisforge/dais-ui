import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import { TypographyWithWordTooltip } from '@ui-kit/components/Typography/TypographyWithAutoTooltip';
import { mCls } from '@ui-kit/utils';
import type { ElementType } from 'react';

import styles from './ChartCardHeading.module.css';
import { TruncatedText } from './TruncatedText';

/**
 * Класс заголовка карточки: занимает свободное место строки шапки и не
 * распирает её. Карточка передаёт его в className у ChartCardTitle вместе с
 * классом своего шрифта; свои отступы заголовка она задаёт правилом `.x.x`.
 */
export const chartTitleClassName: string = styles.title;

interface ChartCardTitleProps extends Pick<
  ChartCardBaseProps,
  'titleLines' | 'titleTooltipProps'
> {
  /** Элемент заголовка со шрифтом карточки. Класс базы — chartTitleClassName в className. */
  as: ElementType;
  /** Показанный заголовок, в S это shortTitle, если он задан. */
  text: string;
  /** Полный заголовок для подсказки, когда показанный обрезан. */
  fullText?: string;
  id?: string;
  className?: string;
}

export function ChartCardTitle({
  as,
  text,
  fullText = text,
  id,
  className,
  titleLines = 2,
  titleTooltipProps,
}: ChartCardTitleProps) {
  const { text: tooltip = fullText, ...tooltipProps } = titleTooltipProps ?? {};
  const lines =
    Number.isInteger(titleLines) && titleLines >= 1 ? titleLines : 2;

  return (
    <TypographyWithWordTooltip
      textComponent={as}
      id={id}
      className={className}
      tooltipText={tooltip}
      tooltipProps={{
        ...tooltipProps,
        maxWidth: 'min(320px, calc(100vw - 24px))',
      }}
      lines={lines}
    >
      {withNonBreakingSpaces(text)}
    </TypographyWithWordTooltip>
  );
}

/** Бейдж периода в шапке, один на все карточки: 24 px, обрезка с подсказкой ДС. */
export function ChartPeriodBadge({
  period,
  className,
}: {
  period: string;
  className?: string;
}) {
  return (
    <span className={mCls(styles.badge, className)}>
      <TruncatedText className={styles.badgeText} text={period} />
    </span>
  );
}
