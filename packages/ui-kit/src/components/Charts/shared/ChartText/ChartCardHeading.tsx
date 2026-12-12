import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import { TypographyWithWordTooltip } from '@ui-kit/components/Typography/TypographyWithAutoTooltip';
import { s } from '@ui-kit/constants';
import {
  surfaceTransparentSecondary,
  textPrimary,
  textXS,
} from '@ui-kit/tokens';
import type { ElementType } from 'react';
import styled, { css } from 'styled-components';

import { TruncatedText } from './TruncatedText';

export const chartTitleCss = css`
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
`;

interface ChartCardTitleProps extends Pick<
  ChartCardBaseProps,
  'titleLines' | 'titleTooltipProps'
> {
  /** Элемент заголовка со шрифтом карточки и стилями chartTitleCss. */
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
      variant="BodyM"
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

const Badge = styled.span`
  ${textXS}
  box-sizing: border-box;
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 50%;
  height: ${s.x12};
  padding: 0 calc(${s.x4} + ${s.x1});
  border-radius: 999px;
  background: ${surfaceTransparentSecondary};
  color: ${textPrimary};
  letter-spacing: normal;
  white-space: nowrap;
`;

const BadgeText = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/** Бейдж периода в шапке, один на все карточки: 24 px, обрезка с подсказкой ДС. */
export function ChartPeriodBadge({
  period,
  className,
}: {
  period: string;
  className?: string;
}) {
  return (
    <Badge className={className}>
      <TruncatedText as={BadgeText} text={period} />
    </Badge>
  );
}
