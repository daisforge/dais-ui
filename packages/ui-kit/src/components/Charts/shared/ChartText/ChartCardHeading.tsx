import { s } from '@ui-kit/constants';
import {
  surfaceTransparentSecondary,
  textPrimary,
  textXS,
} from '@ui-kit/tokens';
import type { ElementType } from 'react';
import styled, { css } from 'styled-components';

import { TruncatedText } from './TruncatedText';

/**
 * Заголовок карточки до двух строк, многоточие только в конце второй. Слова
 * не рвутся: заголовок занимает всё место рядом с бейджем периода, но не уже
 * своего самого длинного слова, а бейдж в этом случае уступает и обрезается
 * с подсказкой.
 */
export const chartTitleCss = css`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  flex: 1 1 0;
  min-width: min-content;
  margin: 0;
  overflow: hidden;
  overflow-wrap: break-word;
  white-space: normal;
`;

interface ChartCardTitleProps {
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
}: ChartCardTitleProps) {
  return (
    <TruncatedText
      as={as}
      id={id}
      className={className}
      text={text}
      tooltip={fullText}
      lines={2}
    />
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
