import { Box } from '@ui-kit/components/Box';
import {
  Typography,
  TypographyWithAutoTooltipProps,
} from '@ui-kit/components/Typography';
import type { UsefulKnowledgeOptions } from '@ui-kit/types';
import { ComponentProps, ReactNode } from 'react';

export type BlockTitleSlotSizesProps = {
  /**
   * Размер иконки рядом с заголовком
   */
  titleIconSize: 's' | 'xs';
  /**
   * Размер Badge рядом с заголовком
   */
  titleBadgeSize: 'm' | 's';
  /**
   * Размер кнопок в правом слоте
   */
  buttonSize: 's' | 'xs';
  /**
   * Размер иконок внутри кнопок в правом слоте
   */
  actionIconSize: 's' | 'xs';
};

export type BlockTitleAdaptiveSlot =
  | ReactNode
  | ((props: BlockTitleSlotSizesProps) => ReactNode);

export type BlockTitleProps = {
  /**
   * Текст заголовка
   */
  title?: string;
  /**
   * Размер заголовка
   */
  titleSize?: ComponentProps<typeof Typography>['variant'];
  /**
   * Пропсы тултипа, которым оборачивается обрезанный `title`.
   *
   * @remarks
   * Тултип показывается автоматически, когда `title` не помещается в две строки.
   * По умолчанию ширина тултипа не ограничена, из-за чего длинный заголовок
   * растягивается в одну строку — ограничьте её через `maxWidth`.
   *
   * @example
   * ```tsx
   * <BlockTitle
   *   title="Очень длинный заголовок"
   *   titleTooltipProps={{ maxWidth: '300px', placement: 'auto-start' }}
   * />
   * ```
   */
  titleTooltipProps?: TypographyWithAutoTooltipProps<'H2'>['tooltipProps'];
  /**
   * Иконка слева от заголовка (обычно используется иконка)
   */
  titleLeftSlot?: BlockTitleAdaptiveSlot;
  /**
   * Иконка справа от заголовка (обычно используется иконка)
   */
  titleRightSlot?: BlockTitleAdaptiveSlot;
  /**
   * Текст Заголовка
   */
  description?: string;
  /**
   * Слот для верхней части
   */
  topSlot?: BlockTitleAdaptiveSlot;
  /**
   * Слот для правой части
   */
  rightSlot?: BlockTitleAdaptiveSlot;
  /**
   * Настройки кнопки «Полезно знать». Кнопка появляется слева от действий
   * после подтверждения наличия контента. Требуется EventBusProvider.
   * Приложение управляет компактным видом через compact.
   */
  usefulKnowledge?: UsefulKnowledgeOptions;
  /**
   * Отключает принудительный адаптив компонента на viewport <= 1280px.
   *
   * @deprecated Используйте только в крайних случаях, когда команда временно не готова адаптировать вёрстку под 1280px.
   *
   * @remarks
   * При `true` компонент использует desktop-размеры для слотов и кнопки назад даже на viewport <= 1280px.
   * Это временный escape hatch, не основной сценарий использования.
   *
   * @default false
   */
  disableMediaAdaptive?: boolean;
  /**
   * Передача props в контейнер
   */
  containerProps?: ComponentProps<typeof Box>;
  /**
   * Callback при клике на кнопку со стрелкой назад слева от заголовка
   */
  onBackButtonClick?: () => void;
};
