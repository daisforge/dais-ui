import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { mCls } from '@ui-kit/utils';
import React from 'react';

import { useRowContext } from '../contexts';
import styles from './CellExpand.module.css';
import {
  getTreeButtonBox,
  IconTreeCollapsed,
  IconTreeExpanded,
} from './tree-disclosure-icons';

type TreeButtonCssVariables = Record<`--tree-button-${string}`, string>;

interface CellExpanderFormatterProps {
  tabIndex: number | undefined;
  expanded: boolean;
  onCellExpand: () => void;
  className: string;
}

export function CellExpandFormatter({
  tabIndex,
  expanded,
  onCellExpand,
  className,
}: CellExpanderFormatterProps) {
  const { rowSize } = useRowContext();
  const { squareSize, layoutWidth, gapToText } = getTreeButtonBox(rowSize);
  const cssVariables: TreeButtonCssVariables = {
    '--tree-button-layout-width': `${layoutWidth}px`,
    '--tree-button-square-size': `${squareSize}px`,
    '--tree-button-gap': `${gapToText}px`,
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onCellExpand();
    }
  };

  return (
    // Фокус и нажатия ловит вложенная кнопка EmbedIconButton, обёртка только
    // слушает всплывающие события. Роль обёртке не добавляем: DOM и
    // доступность остаются как у sc-версии.
    // eslint-disable-next-line jsx-a11y-x/no-static-element-interactions
    <div
      className={mCls(styles.cellExpand, className)}
      style={{ ...cssVariables }}
      onClick={onCellExpand}
      onKeyDown={handleKeyDown}
    >
      <EmbedIconButton tabIndex={tabIndex} view="secondary" stretching="auto">
        {expanded ? (
          <IconTreeExpanded size={rowSize} />
        ) : (
          <IconTreeCollapsed size={rowSize} />
        )}
      </EmbedIconButton>
    </div>
  );
}
