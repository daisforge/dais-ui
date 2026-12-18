import { ChipGroup } from '@ui-kit/components/ChipGroup';
import styled from 'styled-components';

/*
 * Стили группы — в AnalyticalWidgetChipsGroup.module.css. Обёртка остаётся на
 * styled-components только ради публичного типа: AnalyticalWidgetChipsGroupProps
 * описан через React.ComponentProps<typeof StyledChipGroup> (в него входят `as`,
 * `forwardedAs`, `theme`), и тип не меняется до major-версии. Шаблон пустой:
 * правил styled-components у обёртки нет. Класс модуля передаёт компонент, а не
 * .attrs(): attrs изменил бы тип StyledComponent в отчёте API.
 *
 * Приведение ChipGroup — как в sc-версии: от него зависит тот же публичный тип
 * (ChipGroup с RefAttributes<HTMLDivElement>).
 */
export const StyledChipGroup = styled(
  ChipGroup as React.ForwardRefExoticComponent<
    React.ComponentProps<typeof ChipGroup> & React.RefAttributes<HTMLDivElement>
  >,
)``;
