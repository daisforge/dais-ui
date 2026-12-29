import { Box } from '@ui-kit/components/Box';
import type { CSSProperties } from 'react';
import styled, { CSSObject } from 'styled-components';

/*
 * Статические стили — в ListOfFilters.module.css. chipStyle и extraCss —
 * публичные пропы с произвольным CSS от потребителя: статически их не собрать,
 * поэтому их применяют тонкие обёртки на styled-components.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован, а CSS из пропса должен
 * перекрывать стили модуля, как в sc-версии, где он шёл в том же правиле
 * последним
 */

/** Чип поля в compact: chipStyle */
export const Pill = styled.div<{ $chipStyle?: CSSObject }>`
  && {
    ${({ $chipStyle }) => $chipStyle}
  }
`;

/** Контейнер списка: extraCss. Остаётся Box ради класса Box-root в DOM */
export const Container = styled(Box)<{ $extraCss?: CSSProperties }>`
  && {
    ${({ $extraCss }) =>
      // Копия с литеральным типом: у CSSProperties нет индексной сигнатуры
      // CSSObject, а sc принимает тот же объект, как раньше в $css Box
      ({ ...$extraCss })}
  }
`;
