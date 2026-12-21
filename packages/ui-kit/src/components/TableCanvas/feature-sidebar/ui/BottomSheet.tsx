import { mCls } from '@ui-kit/utils';
import React, { type CSSProperties } from 'react';

import type { BottomSheetConfig } from '../../types';
import {
  BOTTOM_SHEET_AVAILABLE_HEIGHT,
  DEFAULT_BOTTOM_SHEET_HEIGHT,
  toCssSize,
} from '../constants';
import styles from './BottomSheet.module.css';

export const BottomSheet = ({
  height = DEFAULT_BOTTOM_SHEET_HEIGHT,
  minHeight = DEFAULT_BOTTOM_SHEET_HEIGHT,
  maxHeight,
  content,
  roundLeft = false,
  roundRight = false,
}: BottomSheetConfig & { roundLeft?: boolean; roundRight?: boolean }) => {
  const maximumHeight =
    maxHeight === undefined
      ? BOTTOM_SHEET_AVAILABLE_HEIGHT
      : `min(${toCssSize(maxHeight)}, ${BOTTOM_SHEET_AVAILABLE_HEIGHT})`;
  const minimumHeight = `min(${toCssSize(minHeight)}, ${maximumHeight})`;
  const autoHeight = height === 'auto';
  return (
    <div
      className={mCls(styles.bottomSheet, 'rdg-table-bottom-sheet')}
      data-round-left={roundLeft || undefined}
      data-round-right={roundRight || undefined}
      data-auto-height={autoHeight || undefined}
      style={
        {
          '--rdg-bottom-sheet-height': autoHeight
            ? 'auto'
            : `clamp(${minimumHeight}, ${toCssSize(height)}, ${maximumHeight})`,
          '--rdg-bottom-sheet-min-height': minimumHeight,
          '--rdg-bottom-sheet-max-height': maximumHeight,
        } as CSSProperties
      }
    >
      {content}
    </div>
  );
};
