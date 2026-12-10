import {
  chartBodyHeight,
  ellipsis,
  partButton,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import {
  Totals,
  wideCompositionPlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { br, s } from '@ui-kit/constants';
import { textAccent, textPrimary, textSecondary, textXS } from '@ui-kit/tokens';
import { Rectangle } from 'recharts';
import styled from 'styled-components';

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const ActiveNote = styled.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${s.x6};
  overflow-wrap: break-word;

  b {
    color: ${textAccent};
    font-weight: 600;
  }
`;

export const Strip = styled.div`
  flex-shrink: 0;
  margin-top: ${s.x0};
`;

export const Shape = styled(Rectangle)`
  transition: fill 160ms ease-out;
`;

/** Строка легенды S и зазор между строками, px. */
const legendRow = 16;
const legendGap = 2;
/**
 * Высота над легендой S, px: число 38, строка пояснения 16, полоса 22
 * вплотную к строке пояснения и отступ легенды 4. Строка пояснения считается
 * всегда, чтобы выбор части не перестраивал легенду, а полоса стояла на одной
 * высоте во всех карточках при любом числе частей.
 */
const aboveLegendHeight = 38 + 16 + 22 + 4;

/** Одна колонка легенды S, если все части помещаются по высоте, иначе две. */
export const legendColumns = (count: number, bodyHeight: number) =>
  count * (legendRow + legendGap) - legendGap <= bodyHeight - aboveLegendHeight
    ? 1
    : 2;

/**
 * Зазор между строками легенды S, px. Добавку высоты растянутой карточки
 * получают зазоры, строки и полоса остаются прежними. Зазор растёт, только
 * пока легенда помещается по высоте.
 */
export function legendRowGap(count: number, bodyHeight: number) {
  const columns = legendColumns(count, bodyHeight);
  const rows = Math.ceil(count / columns);
  if (rows < 2) return legendGap;
  const height = rows * (legendRow + legendGap) - legendGap;
  // Под легендой в две колонки оставлено поле под стрелку, s.x16.
  const arrowRoom = columns === 2 ? 32 : 0;
  const spare = bodyHeight - aboveLegendHeight - arrowRoom - height;
  const extra = Math.min(bodyHeight - chartBodyHeight, spare);
  return legendGap + Math.max(0, Math.floor(extra / rows));
}

// Легенда S по сетке: название слева, доля справа столбцом. Одна колонка,
// если все части помещаются по высоте, иначе две. Место под стрелку
// оставлено, только когда стрелка есть: справа у одной колонки, снизу у двух.
export const Dots = styled.div<{
  $arrow?: boolean;
  $columns?: 1 | 2;
  $rowGap?: number;
}>`
  display: grid;
  grid-template-columns: repeat(
    ${({ $columns = 2 }) => $columns},
    minmax(0, 1fr)
  );
  align-content: start;
  min-height: 0;
  gap: ${({ $rowGap = legendGap }) => $rowGap}px ${s.x6};
  /* Легенда чуть дальше от полосы, чем полоса от числа: это подписи, а не график. */
  margin-top: ${s.x2};
  margin-right: ${({ $arrow = true, $columns = 2 }) =>
    $arrow && $columns === 1 ? s.x20 : 0};
  margin-bottom: ${({ $arrow = true, $columns = 2 }) =>
    $arrow && $columns === 2 ? s.x16 : 0};
  overflow: auto;
`;

export const Dot = styled.button<{ $active: boolean }>`
  ${partButton}
  display: flex;
  align-items: center;
  gap: ${s.x3};
  min-width: 0;
  border-radius: ${br.xxs};
  font-size: 12px;
  line-height: ${legendRow}px;
  color: ${({ $active }) => ($active ? textPrimary : textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  b {
    flex: none;
    margin-left: auto;
    color: ${({ $active }) => ($active ? textAccent : textPrimary)};
    font-weight: 600;
  }
`;

export const Name = styled.span`
  ${ellipsis}
`;

export const columnNameWidth = 104;
export const amountWidth = 34;
export const rowHeight = 28;

/**
 * Шаг строк полос M, px. Добавку высоты растянутой карточки делят между
 * строками поровну: полосы и текст прежние, растут промежутки.
 */
export const rowPitch = (count: number, bodyHeight: number) =>
  rowHeight +
  Math.floor(Math.max(0, bodyHeight - chartBodyHeight) / Math.max(1, count));

/** Блок итога M начинается вровень с первой строкой полос. */
export const WideTotals = styled(Totals)<{ $offset: number }>`
  padding-top: ${({ $offset }) => $offset}px;
`;

export const ChartColumn = styled.div<{ $width?: number }>`
  display: flex;
  flex: 0 0 ${({ $width = wideCompositionPlotWidth }) => $width}px;
  flex-direction: column;
  justify-content: center;
`;

export const ListPlot = styled.div`
  position: relative;
  overflow: auto;
`;

export const RowButtons = styled.div`
  position: absolute;
  inset: 0;
`;

export const RowButton = styled.button<{
  $active: boolean;
  $shareWidth: number;
  $height: number;
}>`
  ${partButton}
  ${textXS}
  letter-spacing: normal;
  line-height: 1.3;
  position: relative;
  display: grid;
  width: 100%;
  height: ${({ $height }) => $height}px;
  grid-template-columns:
    ${columnNameWidth}px minmax(0, 1fr)
    ${({ $shareWidth }) => $shareWidth + 8}px ${amountWidth}px;
  align-items: center;
  border-radius: ${br.xxs};

  > span:first-child {
    padding-right: ${s.x2};
    color: ${({ $active }) => ($active ? textPrimary : textSecondary)};
    font-weight: ${({ $active }) => ($active ? 600 : 400)};
  }

  b {
    grid-column: 3;
    color: ${({ $active }) => ($active ? textAccent : textPrimary)};
    font-weight: 600;
    text-align: right;
  }

  /* last-of-type: подсказка ДС кладёт в строку свой слой последним потомком. */
  > span:last-of-type {
    grid-column: 4;
    color: ${textSecondary};
    text-align: right;
  }
`;
