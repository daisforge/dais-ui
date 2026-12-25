import { Box } from '@ui-kit/components/Box';
import { TextFieldSearch } from '@ui-kit/components/TextField';
import styled, { FlattenSimpleInterpolation } from 'styled-components';

import { type SIZE } from '../../styles';
import styles from './combobox.module.css';
import { LIST_DEFAULT_MAX_HEIGHT } from './constants';

/*
 * Стили — в combobox.module.css. Обёртки на styled-components остаются ради
 * публичных экспортов TableFilterSelect* с типом StyledComponent и
 * устаревшего $css до major-версии. Служебные $-пропсы превращаются в
 * data-атрибуты и CSS-переменные.
 *
 * Второй аргумент .attrs — пустой тип новых пропсов: иначе attrs добавил бы
 * className и data-атрибуты в тип StyledComponent, и публичный тип изменился
 * бы. Класс из attrs styled-components склеивает с className потребителя.
 * Типы пропсов записаны литералами, а не алиасами: так .d.ts и отчёт API
 * остаются прежними.
 */

type CssVariables = Record<`--${string}`, string>;

// Пустой тип новых пропсов attrs сохраняет публичный тип (см. выше)
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type NoNewProps = {};

export const StyledTotalListItemContainer = styled(Box).attrs<
  { $listIsNonEmpty: boolean; $beforeList: boolean },
  NoNewProps
>(({ $listIsNonEmpty, $beforeList }) => ({
  className: styles.totalContainer,
  'data-list-non-empty': $listIsNonEmpty ? '' : undefined,
  'data-before-list': $beforeList ? '' : undefined,
}))<{
  $listIsNonEmpty: boolean;
  $beforeList: boolean;
}>``;

export const StyledList = styled.ul.attrs<{ $maxHeight?: string }, NoNewProps>(
  ({ $maxHeight, style }) => {
    const cssVariables: CssVariables = {
      '--table-filter-list-max-height': $maxHeight || LIST_DEFAULT_MAX_HEIGHT,
    };
    return { className: styles.list, style: { ...style, ...cssVariables } };
  },
)<{ $maxHeight?: string }>``;

// $css — в `&&`: он должен перекрывать стили модуля, как в sc-версии
export const StyledListItem = styled.li.attrs<
  { $size?: SIZE; $selected?: boolean },
  NoNewProps
>(({ $size = 'medium', $selected }) => ({
  className: styles.listItem,
  'data-size': $size,
  'data-selected': $selected ? '' : undefined,
}))<{
  /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
  $css?: FlattenSimpleInterpolation;
  $size?: SIZE;
  $selected?: boolean;
}>`
  && {
    ${({ $css }) => $css}
  }
`;

export const StyledSearchBlockFilter = styled(TextFieldSearch).attrs<
  NoNewProps,
  NoNewProps
>({ className: styles.searchTextfield })``;
