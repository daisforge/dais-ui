import { Box } from '@ui-kit/components/Box';
import React, { CSSProperties, FC, ReactNode } from 'react';

import { useTableCollapse } from '../contexts';
import { ActiveViewModsType, ControlBlockSize } from '../types';
import {
  getControlBlockHeight,
  getControlBlockSizeMap,
} from '../widgets/control-block/control-block.constants';
import styles from './CollapseBlockAbove.module.css';
import { CollapseTableButton } from './CollapseTableButton';

type CssVariables = Record<`--${string}`, string>;

export type CollapseBlockAboveProps = {
  activeView: ActiveViewModsType;
  $borderTopRounded: boolean;
  rightSlot?: ReactNode;
  size?: ControlBlockSize;
};

/**
 * Блок сверху контрол-блока. Рендерит кнопку коллапсинга и/или заголовок.
 * Используется когда collapseButtonPlacement = 'above'
 */
export const CollapseBlockAbove: FC<CollapseBlockAboveProps> = ({
  activeView,
  $borderTopRounded,
  rightSlot,
  size = 'm',
}) => {
  const { isCollapsed, enableCollapse, titleText, titleRender } =
    useTableCollapse();

  const hasTitle = !!(titleText || titleRender);
  const height = getControlBlockHeight(size);
  const sizeMap = getControlBlockSizeMap(size);

  if (!enableCollapse && !hasTitle) return null;

  // Высота зависит от размера контрол-блока и задана в его константах: правило
  // модуля читает её из переменной, чтобы не дублировать таблицу размеров в CSS
  const heightVariable: CssVariables = {
    '--table-collapse-block-height': `${height}px`,
  };
  const style: CSSProperties = { ...heightVariable };

  return (
    <Box
      className={styles.root}
      data-view={activeView}
      data-border-top-rounded={$borderTopRounded || undefined}
      data-collapsed={isCollapsed || undefined}
      style={style}
    >
      {enableCollapse ? (
        <CollapseTableButton
          buttonSize={sizeMap.collapsingButton}
          iconSize={sizeMap.collapsingIcon}
        />
      ) : (
        titleRender || (
          <div className={styles.title} data-size={size}>
            {titleText}
          </div>
        )
      )}
      {rightSlot && rightSlot}
    </Box>
  );
};
