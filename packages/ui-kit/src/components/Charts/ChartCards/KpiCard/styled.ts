import {
  ChartPeriodBadge,
  chartTitleCss,
} from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import { ChartCardFrame } from '@ui-kit/components/Charts/shared/styles/ChartCardFrame';
import { chartPointerFocus } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { s } from '@ui-kit/constants';
import {
  bodyM,
  bodyMBold,
  bodyMMedium,
  bodyS,
  bodySBold,
  onDarkTextPrimary,
  textPrimary,
  textSecondary,
  textXS,
} from '@ui-kit/tokens';
import styled, { css } from 'styled-components';

export const colorMix = (color: string, percent: number) =>
  `color-mix(in oklch, ${color} ${Math.round(percent)}%, transparent)`;

export const kpiCardWidth = 250;
export const kpiCardHeight = (compact: boolean) => (compact ? 120 : 250);

/** Круглая кнопка в шапке XS. Её высота задаёт первую строку шапки. */
const compactOpenSize = 28;
/** Межстрочный интервал заголовка XS, токен bodySBold. */
const compactTitleLine = 18;
/** Высота бейджа периода из ChartCardHeading, s.x12. */
const periodBadgeHeight = 24;

export const Card = styled(ChartCardFrame).attrs<{ $color: string }>(
  ({ $color }) => ({ $cardAccent: $color, $glowSpace: 'oklch' }),
)<{
  $compact: boolean;
  $hasPeriodSelect: boolean;
  $color: string;
}>`
  ${chartPointerFocus}
  ${css(bodyM)}
  display: flex;
  flex-direction: column;
  width: ${kpiCardWidth}px;
  --chart-card-height: ${({ $compact }) => kpiCardHeight($compact)}px;
  height: ${({ $compact }) => kpiCardHeight($compact)}px;
  padding: ${({ $compact }) => ($compact ? s.x6 : s.x8)} ${s.x8};
  color: ${textPrimary};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({ $hasPeriodSelect }) =>
    $hasPeriodSelect ? 'visible' : 'hidden'};

  ${({ $compact }) =>
    $compact &&
    css`
      justify-content: space-between;
      gap: ${s.x3};
    `}
`;

// Место под заголовок в две строки заложено всегда: число в S стоит на одной
// высоте, сколько бы строк ни занял заголовок. В XS кнопка, бейдж и первая
// строка заголовка стоят по центру первой строки шапки высотой с кнопку, поэтому
// кнопка не выступает над полем карточки, а бейдж не съезжает ко второй строке.
export const Header = styled.header<{ $compact?: boolean }>`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${s.x4};
  min-height: ${({ $compact }) => ($compact ? `${compactOpenSize}px` : s.x20)};
`;

export const CompactPeriodBadge = styled(ChartPeriodBadge)`
  margin-top: ${(compactOpenSize - periodBadgeHeight) / 2}px;
`;

/** Селект периода и заполнитель заголовка по центру первой строки шапки XS. */
export const CompactHeaderSlot = styled.div<{ $grow?: boolean }>`
  display: flex;
  flex: ${({ $grow }) => ($grow ? '1 1 0' : 'none')};
  align-items: center;
  min-width: 0;
  height: ${compactOpenSize}px;
`;

export const Title = styled.h4<{ $compact?: boolean }>`
  ${({ $compact }) => css($compact ? bodySBold : bodyMBold)}
  ${chartTitleCss}
  margin-inline-end: auto;
  letter-spacing: normal;
`;

export const CompactTitle = styled(Title).attrs({ $compact: true })`
  margin-top: ${(compactOpenSize - compactTitleLine) / 2}px;
`;

export const Caption = styled.p`
  ${css(textXS)}
  margin: 0;
  color: ${textSecondary};
  letter-spacing: normal;
`;

// Пустая подпись держит свою строку, чтобы число в S не поднималось без неё.
export const Subtitle = styled(Caption)`
  margin-top: calc(${s.x4} + ${s.x1});

  &:empty::before {
    content: '\\00a0';
  }
`;

export const CompactSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${s.x4};
`;

export const SummaryText = styled.div`
  flex: 1 1 auto;
  min-width: 0;

  ${Caption} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const ValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${s.x4};
`;

// У единицы свой межстрочный: с межстрочным числа мелкий шрифт выступает
// под базовую линию и раздувает строку числа на несколько пикселей.
export const Unit = styled.span<{ $large?: boolean; $percent: boolean }>`
  ${({ $large }) => css($large ? bodyM : bodyS)}
  margin-left: ${({ $percent }) => ($percent ? '1px' : '5px')};
  color: ${textSecondary};
  letter-spacing: normal;
`;

export const Value = styled.div<{ $size: number; $lineHeight: number }>`
  position: relative;
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({ $size }) => $size}px;
  line-height: ${({ $lineHeight }) => $lineHeight}px;
`;

export const NoData = styled.div<{ $compact?: boolean }>`
  ${css(bodyM)}
  color: ${textSecondary};
  letter-spacing: normal;
  ${({ $compact }) => ($compact ? 'line-height: 34px;' : 'text-align: center;')}
`;

export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`;

export const Footer = styled.footer`
  ${css(textXS)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${s.x6};
  padding-top: ${s.x4};
  color: ${textSecondary};
  letter-spacing: normal;
`;

const button = css`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`;

export const Open = styled.button<{
  $compact: boolean;
  $color: string;
  $glow: number;
}>`
  ${button}
  display: grid;
  place-items: center;
  width: ${({ $compact }) => ($compact ? compactOpenSize : 32)}px;
  height: ${({ $compact }) => ($compact ? compactOpenSize : 32)}px;
  border-radius: 50%;
  color: ${({ $compact, $color }) => ($compact ? $color : onDarkTextPrimary)};
  background: ${({ $compact, $color }) =>
    $compact ? colorMix($color, 16) : $color};
  box-shadow: ${({ $compact, $color, $glow }) =>
    !$compact && $glow > 0
      ? `0 ${4 * $glow}px ${20 * $glow}px ${colorMix($color, 75 * $glow)}`
      : 'none'};
`;

export const ArrowIcon = styled.svg<{ $up: boolean }>`
  flex: none;
  align-self: center;
  transform: ${({ $up }) => ($up ? 'none' : 'scaleY(-1)')};
`;

// Базовую линию задаёт текст, а не стрелка: так процент стоит на одной линии
// с подписью сравнения и с числом.
export const Percent = styled.span<{ $color: string; $large?: boolean }>`
  ${({ $large }) => $large && css(bodyS)}
  color: ${({ $color }) => $color};
  display: inline-flex;
  align-items: baseline;
  gap: ${s.x1};
  letter-spacing: normal;
`;

export const PlanPercent = styled.span<{ $color: string }>`
  ${css(bodyMMedium)}
  margin-left: auto;
  color: ${({ $color }) => $color};
  letter-spacing: normal;
`;

// Стрелка над единицей: по горизонтали остаётся там, где начинается единица,
// по вертикали встаёт к верхнему краю цифр, а единица стоит на базовой линии числа.
export const DifferenceArrow = styled.span<{ $color: string; $top: string }>`
  position: absolute;
  top: ${({ $top }) => $top};
  line-height: 0;
  color: ${({ $color }) => $color};
`;

export const DifferenceRow = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: ${s.x3};
  color: ${({ $color }) => $color};
  white-space: nowrap;
`;

export const DifferenceUnit = styled.span`
  ${css(bodyS)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`;

export const DifferenceCaption = styled(Caption)`
  margin-top: ${s.x2};
`;

export const Emphasis = styled.b<{ $color: string }>`
  color: ${({ $color }) => $color};
  font-weight: 500;
`;

export const Plot = styled.div<{ $padding?: number; $height?: number }>`
  flex: none;
  margin: ${({ $padding = 0 }) => -$padding}px;
  height: ${({ $height }) => ($height == null ? 'auto' : `${$height}px`)};
`;

// Прозрачный запас под свечение может доходить до нижней строки.
export const TrendPlot = styled(Plot)`
  pointer-events: none;
`;

export const ChartStop = styled.stop<{ $color: string }>`
  stop-color: ${({ $color }) => $color};
`;

export const CompareRows = styled.div`
  display: grid;
  gap: calc(${s.x4} + ${s.x1});
`;

export const CompareLabel = styled.div`
  ${css(textXS)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${s.x2};
  color: ${textSecondary};
  letter-spacing: normal;
`;

export const ComparePlot = styled.div`
  margin: -1px 0;
`;
