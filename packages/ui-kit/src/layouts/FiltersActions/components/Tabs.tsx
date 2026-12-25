import {
  TabItem,
  type TabItemProps,
  Tabs,
  type TabsProps,
} from '@ui-kit/components/Tabs';
import type { ReactElement } from 'react';
import styled, { CSSObject } from 'styled-components';

import styles from './Tabs.module.css';

export type FiltersActionsTabsProps = TabsProps & {
  /**
   * Кастомные стили
   * @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии.
   */
  $css?: CSSObject | TemplateStringsArray;
};

export type FiltersActionsTabItemProps = TabItemProps & {
  /**
   * Кастомные стили
   * @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии.
   */
  $css?: CSSObject | TemplateStringsArray;
};

// Tabs в sdds-finai объявлен функцией, которая возвращает глобальный
// JSX.Element, а его нет в @types/react 19. styled(Tabs) копирует этот тип в
// .d.ts пакета, и у потребителя на React 19 ошибка оказывается у нас. Тип
// пропсов — именно параметр Tabs: экспортируемый TabsProps с ним несовместим,
// а с другим типом TypeScript разворачивает пропсы в .d.ts в плоский список
// HTML-атрибутов из @types/react сборки.
const TabsBase: (props: Parameters<typeof Tabs>[0]) => ReactElement = Tabs;

// Стили — в Tabs.module.css. Обёртка на styled-components остаётся ради
// публичного типа StyledComponent и устаревшего $css до major-версии. $css —
// в `&&&`: он должен перекрывать удвоенный класс модуля
export const FiltersActionsTabs = styled(TabsBase).attrs((props) => ({
  size: 'xs' as typeof props.size,
  view: 'filled' as typeof props.view,
  ...props,
  // Класс модуля — после спреда, иначе его перезапишет className из props.
  // className потребителя styled-components добавит к итоговому сам
  className: styles.tabs,
}))<{
  /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
  $css?: CSSObject | TemplateStringsArray;
}>`
  &&& {
    ${({ $css }) => $css}
  }
`;
export const FiltersActionsTabItem = styled(TabItem).attrs((props) => ({
  size: 's' as typeof props.size,
  view: 'default' as typeof props.view,
  ...props,
}))<{
  /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
  $css?: CSSObject | TemplateStringsArray;
}>`
  & {
    ${({ $css }) => $css}
  }
`;
