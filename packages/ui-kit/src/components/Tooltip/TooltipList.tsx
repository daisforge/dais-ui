import type { TooltipProps } from '@salutejs/sdds-finai/css';
import { Tooltip } from '@salutejs/sdds-finai/css';
import React, { FC } from 'react';

import styles from './TooltipList.module.css';

const TooltipContent: FC<{ groupLabel?: string; items: string[] }> = ({
  groupLabel,
  items,
}) => (
  <div className={styles.content}>
    <span>{groupLabel}</span>
    <ul>
      {items.map((item, index) => (
        // eslint-disable-next-line @eslint-react/no-array-index-key
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  </div>
);

export type TooltipListProps = Omit<TooltipProps, 'text' | 'children'> & {
  groupLabel?: string;
  items: string[];
  children: React.ReactNode;
  /**
   * Растягивает внутренние обёртки Tooltip (popover-target, popover-wrapper) на 100% ширины родителя.
   * Используйте при размещении TooltipList внутри Popover-контента (например, FiltersActions.FiltersButtonWithPopover),
   * чтобы дочерний элемент (Combobox и т.д.) занимал всю доступную ширину.
   */
  fullWidth?: boolean;
};

export const TooltipList: FC<TooltipListProps> = ({
  groupLabel,
  items,
  children,
  fullWidth,
  ...tooltipProps
}) => {
  // Флаг, определяющий нужно ли показывать тултип (если есть элементы)
  const hasItemsToShow = items.length > 0;

  const tooltip = (
    <Tooltip
      usePortal
      size="s"
      mouseEnterDelay={500}
      {...tooltipProps}
      // Принудительно скрываем тултип, если нет элементов, перебивая пропсы
      trigger={hasItemsToShow ? (tooltipProps['trigger'] ?? 'hover') : 'none'}
      text={
        hasItemsToShow ? (
          <TooltipContent groupLabel={groupLabel} items={items} />
        ) : null
      }
      opened={hasItemsToShow ? tooltipProps['opened'] : false}
    >
      {children}
    </Tooltip>
  );

  if (fullWidth) {
    return <div className={styles.fullWidth}>{tooltip}</div>;
  }

  return tooltip;
};
