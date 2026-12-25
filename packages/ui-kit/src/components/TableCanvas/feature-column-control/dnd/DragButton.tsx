import { Box } from '@ui-kit/components/Box';
import { IconDrag } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import React from 'react';

import styles from '../ColumnsControl.module.css';

export const DragButton = ({
  onMouseEnter,
  onMouseLeave,
  itemIsDragging,
  itemIsHovered,
}: {
  itemIsDragging: boolean;
  itemIsHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) => (
  // В sc-версии в $css был `mr: '8px'` — это не CSS-свойство, браузер его
  // отбрасывал, отступа справа у ручки не было. Вид сохраняем без отступа
  <Box
    className={mCls('drag-button', styles.dragButton)}
    data-dragging={itemIsDragging || undefined}
    data-hovered={itemIsHovered || undefined}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    <IconDrag color="inherit" />
  </Box>
);
