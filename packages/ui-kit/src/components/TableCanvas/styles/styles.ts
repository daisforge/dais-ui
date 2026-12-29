import { onDarkOverlayBlur, textSecondary, textTertiary } from '@ui-kit/tokens';
import styled, {
  css,
  CSSObject,
  type DefaultTheme,
  type StyledComponent,
} from 'styled-components';

import { FULL_SCREEN } from '../feature-full-screen/constants';
import { PaginationSize } from '../feature-pagination/types';
import {
  ROW_I_COL_CLASS,
  ROW_I_HEADER_COL_CLASS,
} from '../feature-row-instruments/constants';
import {
  ActiveTheme,
  AppearanceVariant,
  HighlightActiveType,
} from '../TableGlideInstance/type';
import { ActiveViewModsType } from '../types';
import {
  getReservedTableHeight,
  HEIGHT_CONTROL_BLOCK,
  HEIGHT_TABLE_DEFAULT,
  MIN_CONTENT_HEIGHT,
} from './getReservedTableHeight';
import {
  COLORS,
  DURATION,
  outerBorderColor,
  SIZE,
  TABLE_BORDER_RADIUS,
} from './styles.constants';
import { containerAttrs, containerLegacyCss } from './TableCanvasContainer';

const transitions = ({ maxHeight }: { maxHeight?: number } = {}) => css`
  transition:
    grid-template-rows ${DURATION}s ease,
    max-height ${maxHeight ?? DURATION}s linear,
    border-radius ${DURATION + 0.2}s ease,
    border-color ${DURATION + 0.2}s ease;
`;

/**
 * @deprecated Задайте `border-radius` через `className` или `style` —
 * значение скругления в `TABLE_BORDER_RADIUS`. Будет удалён в следующей
 * major-версии.
 */
export const tableBorderRadius = (
  borderTopLeftRadiusRounded: boolean | undefined,
  borderTopRightRadiusRounded: boolean | undefined,
  borderBottomLeftRadiusRounded: boolean | undefined,
  borderBottomRightRadiusRounded: boolean | undefined,
) => {
  const topLeftRadius = borderTopLeftRadiusRounded ? TABLE_BORDER_RADIUS : 0;
  const topRightRadius = borderTopRightRadiusRounded ? TABLE_BORDER_RADIUS : 0;
  const bottomLeftRadius = borderBottomLeftRadiusRounded
    ? TABLE_BORDER_RADIUS
    : 0;
  const bottomRightRadius = borderBottomRightRadiusRounded
    ? TABLE_BORDER_RADIUS
    : 0;

  return css`
    border-radius: ${topLeftRadius}px ${topRightRadius}px ${bottomRightRadius}px
      ${bottomLeftRadius}px;
  `;
};

// Линии-разделители треков скролла идут той же переменной, что внешние рамки:
// в «чистом» виде они тоже гаснут.
/**
 * @deprecated Используйте класс `tableCanvasUtilityClassNames.scrollbar`. Будет удалён в следующей major-версии.
 */
export const scrollbarStyles = css`
  &::-webkit-scrollbar {
    width: 16px;
    height: 16px;
    background-color: ${COLORS.white};

    &-track {
      margin: 0px;
      &:hover {
        margin: 0px;
      }
      &:vertical {
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
        border-top-right-radius: inherit;
        border-bottom-right-radius: inherit;
        border-left: 1px solid ${outerBorderColor};
      }
      &:horizontal {
        border-top-right-radius: 0px;
        border-top-left-radius: 0px;

        border-bottom-left-radius: inherit;
        border-bottom-right-radius: inherit;
        border-top: 1px solid ${outerBorderColor};
      }
    }

    &-thumb {
      background-color: ${() => textTertiary};
      background-clip: content-box;
      cursor: pointer;
      &:hover {
        background-color: ${() => textSecondary};
      }

      &:vertical {
        border-left: 4px solid transparent;
        border-right: 3px solid transparent;

        border-top-left-radius: 7px; // 10
        border-bottom-left-radius: 7px; // 10

        border-top-right-radius: 6.25px; //9.25
        border-bottom-right-radius: 6.25px; //9.25
      }
      &:horizontal {
        border-top: 4px solid transparent;
        border-bottom: 3px solid transparent;

        border-top-left-radius: 7px; // 10
        border-top-right-radius: 7px; // 10

        border-bottom-left-radius: 6.25px; //9.25
        border-bottom-right-radius: 6.25px; //9.25
      }
    }

    &-corner {
      border-left: 1px solid ${outerBorderColor};
      background-color: ${COLORS.white};
    }
  }
`;

/**
 * @deprecated Стили колонки инструментов строки в DOM react-data-grid
 * (`.rdg-*`): TableCanvas рисует таблицу на canvas, и в нём эти селекторы
 * ничего не находят. Внутренний экспорт, будет удалён в следующей
 * major-версии.
 */
export const rowIColumnStyles = css`
  & .${ROW_I_HEADER_COL_CLASS} {
    border-inline-end: 0px solid ${COLORS.border} !important;
  }
  &
    .${ROW_I_COL_CLASS},
    &
    .rdg-header-row
    .${ROW_I_COL_CLASS},
    .rdg-row
    .${ROW_I_COL_CLASS},
    &
    .rdg-summary-row
    .${ROW_I_COL_CLASS} {
    display: flex;
    justify-content: center;
    align-items: center;

    border-inline-end: 1px solid ${COLORS.border};
  }

  // отключаем divider  у колонки перед rowInstruments column
  & .rdg-header-row .rdg-cell:has(+ .${ROW_I_HEADER_COL_CLASS}) {
    &::after {
      display: none;
    }
  }
`;
/**
 * @deprecated Используйте класс `tableCanvasUtilityClassNames.fullScreen`. Будет удалён в следующей major-версии.
 */
export const fullScreenStyles = css`
  position: fixed;
  z-index: 9000; // как у модальных окон sdds
  top: 0;
  left: 0;
  margin: ${FULL_SCREEN.MARGIN};
  width: ${FULL_SCREEN.WIDTH_TABLE_CONTAINER};
  max-width: ${FULL_SCREEN.WIDTH_TABLE_CONTAINER};
  min-width: ${FULL_SCREEN.WIDTH_TABLE_CONTAINER};
  height: ${FULL_SCREEN.HEIGHT_TABLE_CONTAINER};
  max-height: ${FULL_SCREEN.HEIGHT_TABLE_CONTAINER};
  min-height: ${FULL_SCREEN.HEIGHT_TABLE_CONTAINER};
  padding: 8px;
  background-color: ${COLORS.white};
  border-radius: 16px;

  box-shadow: 0px 0px 0px ${FULL_SCREEN.BOX_SHADOW} ${() => onDarkOverlayBlur};

  // ::before - используется как overlay
  &::before {
    content: '';
    position: absolute;
    z-index: -1;

    top: -${FULL_SCREEN.MARGIN};
    left: -${FULL_SCREEN.MARGIN};
    width: 100dvw;
    height: 100dvh;
  }

  & > .rdg {
    ${() => transitions({ maxHeight: 0 })};
  }
`;

type ContainerStyledProps = {
  $activeView: ActiveViewModsType;
  $isHaveRowHeightAnimation: boolean | undefined;
  $columnsGroupingIsActive: boolean;
  $borderLeftTopRadiusRounded: boolean | undefined;
  $borderRightTopRadiusRounded: boolean | undefined;
  $borderLeftBottomRadiusRounded: boolean | undefined;
  $borderRightBottomRadiusRounded: boolean | undefined;
  $fullScreened: boolean;
  $rowHeight: SIZE;
  $containerCss?: string | CSSObject;
  $css?: string | CSSObject;
  $isCollapsed?: boolean;
  $isEnabledCollapse?: boolean;
  $highlightActiveType: HighlightActiveType;
  $activeTheme: ActiveTheme;
  $appearanceVariant: AppearanceVariant;
  $isCoverOverlayActive?: boolean;
};

/**
 * @deprecated Контейнер TableCanvas больше не использует этот компонент.
 * Будет удалён в следующей major-версии.
 *
 * Тонкая обёртка над статическими стилями контейнера TableCanvas с прежним
 * типом. `$rowHeight`, `$isHaveRowHeightAnimation`, `$columnsGroupingIsActive`
 * и `$highlightActiveType` больше ни на что не влияют: они задавали стили
 * react-data-grid (`.rdg`), а TableCanvas рисует таблицу на canvas
 */
export const ContainerStyled: StyledComponent<
  'div',
  DefaultTheme,
  ContainerStyledProps
> = styled.div.attrs(containerAttrs)<ContainerStyledProps>`
  ${containerLegacyCss}
`;

export {
  HEIGHT_CONTROL_BLOCK,
  HEIGHT_FILTERLIST_BLOCK,
  HEIGHT_TABLE_DEFAULT,
  MIN_CONTENT_HEIGHT,
} from './getReservedTableHeight';

const getHeightOfTable = (
  tableContainerHeight: string | number | undefined,
  isHaveControlBlock: boolean | undefined,
  filtersAreVisible: boolean,
  paginationActiveInConfig: boolean,
  paginationHeight: number,
  paginationCustomSize: PaginationSize | undefined,
  isSearchingBellow: boolean,
  isCollapsed: boolean,
  collapseButtonPlacement: 'inside' | 'above' = 'inside',
  // Реальная высота контрл-блока. Для m/s это 40, для xs 32. Раньше тут
  // всегда брали HEIGHT_CONTROL_BLOCK (40), из-за чего в xs таблица
  // недосчитывала 8px на каждый блок и часть оставалась не свёрнутой.
  controlBlockHeight: number = HEIGHT_CONTROL_BLOCK,
  minContentHeight: number = MIN_CONTENT_HEIGHT,
) => {
  // Если таблица свернута - высота 0 (кроме controlBlock)
  if (isCollapsed) {
    return '0px';
  }

  const initialHeight = tableContainerHeight ?? HEIGHT_TABLE_DEFAULT;

  // Гарантируем минимальную высоту контентной части
  const height =
    typeof initialHeight === 'number' && initialHeight < minContentHeight
      ? minContentHeight
      : initialHeight;

  if (typeof height === 'number' || typeof height === 'string') {
    const heightConverted = typeof height === 'number' ? `${height}px` : height;

    // Вычитаем элементы вне рабочей области из высоты внешнего контейнера.
    const reservedHeight = getReservedTableHeight({
      isHaveControlBlock,
      controlBlockHeight,
      collapseButtonPlacement,
      filtersAreVisible,
      isSearchingBellow,
      paginationActiveInConfig,
      paginationHeight,
      paginationCustomSize,
    });

    return `max(${minContentHeight}px, calc(${heightConverted} - ${reservedHeight}px))`;
  }
  return undefined;
};

export const getTableHeightStyles = (
  tableContainerHeight: string | number | undefined,
  tableContainerMaxHeight: string | number | undefined,
  isHaveControlBlock: boolean | undefined,
  filtersAreVisible: boolean,
  fullScreened: boolean,
  paginationActiveInConfig: boolean,
  paginationHeight: number,
  paginationCustomSize: PaginationSize | undefined,
  isSearchingBellow: boolean,
  isCollapsed: boolean,
  collapseButtonPlacement: 'inside' | 'above' = 'inside',
  // Реальная высота контрл-блока (m/s = 40, xs = 32), прокидывается в
  // расчёт высоты таблицы
  controlBlockHeight: number = HEIGHT_CONTROL_BLOCK,
  // При нижнем слоте минимум canvas задаётся внутри центральной колонки.
  // Общая рабочая область должна помещаться в контейнер вместе с пагинацией.
  minContentHeight: number = MIN_CONTENT_HEIGHT,
) => {
  if (fullScreened) {
    const height = getHeightOfTable(
      FULL_SCREEN.HEIGHT_TABLE,
      isHaveControlBlock,
      filtersAreVisible,
      paginationActiveInConfig,
      paginationHeight,
      paginationCustomSize,
      isSearchingBellow,
      isCollapsed,
      collapseButtonPlacement,
      controlBlockHeight,
      minContentHeight,
    );
    return {
      height,
      maxHeight: height,
    };
  }
  const getH = (h: typeof tableContainerHeight) =>
    getHeightOfTable(
      h,
      isHaveControlBlock,
      filtersAreVisible,
      paginationActiveInConfig,
      paginationHeight,
      paginationCustomSize,
      isSearchingBellow,
      isCollapsed,
      collapseButtonPlacement,
      controlBlockHeight,
      minContentHeight,
    );

  const height = getH(tableContainerHeight);

  const maxHeight =
    tableContainerMaxHeight === undefined
      ? height
      : getH(tableContainerMaxHeight);

  return {
    height,
    maxHeight,
  };
};
