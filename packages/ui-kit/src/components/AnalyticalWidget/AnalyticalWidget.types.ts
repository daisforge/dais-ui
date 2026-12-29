import type { CSSProperties, ReactNode } from 'react';
import { CSSObject, FlattenSimpleInterpolation } from 'styled-components';

export type AnalyticalWidgetSize = 'l' | 'm' | 's';

export type AnalyticalWidgetClasses = {
  /**
   * Кастомный класс для root элемента
   */
  root?: string;
  /**
   * Кастомный класс для topSlot элемента
   */
  topSlot?: string;
  /**
   * Кастомный класс для middleSlot элемента
   */
  middleSlot?: string;
  /**
   * Кастомный класс для contentSlot элемента
   */
  contentSlot?: string;
};

export type AnalyticalWidgetProps = {
  /**
   * Размер виджета
   */
  size: AnalyticalWidgetSize;
  /**
   * Добавление или удаление скролла у contentSlot
   */
  scrollable?: boolean;
  /**
   * ReactNode для шапки
   */
  headerSlot?: ReactNode;
  /**
   * ReactNode (в основном для фильтров)
   */
  topSlot?: ReactNode;
  /**
   * ReactNode (в основном для табов. Отображается только в режиме l)
   */
  middleSlot?: ReactNode;
  /**
   * ReactNode с контентом
   */
  contentSlot: ReactNode;
  /**
   * Кастомные классы для слотов и самого компонента
   */
  classes?: AnalyticalWidgetClasses;
  /**
   * Инлайн-стили корневого элемента виджета
   */
  style?: CSSProperties;
  /**
   * Кастомные стили styled-components для основного контейнера виджета
   * @deprecated Используйте `classes.root` или `style`. Будет удалён в следующей major-версии.
   */
  $css?: string | CSSObject | FlattenSimpleInterpolation;
};
