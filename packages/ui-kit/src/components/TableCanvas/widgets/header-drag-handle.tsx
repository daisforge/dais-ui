import { HEADER_TOOLTIP_DRAG_ID } from '@ui-kit/components/TableCanvasSharedConstants';
import { Canvas, fontStyles } from '@ui-kit/components/TableGlide';
import { IconDrag } from '@ui-kit/icons';
import type { ReactElement } from 'react';

import {
  HEADER_LEFT_ICONS_CONFIG,
  type RowSize,
} from '../renders/rowIconConfig';

/** Обычный клик по ручке не должен запускать выделение заголовка. */
export function renderHeaderDragHandle(size: RowSize) {
  const { squareSize, iconSize } = HEADER_LEFT_ICONS_CONFIG[size];
  // При прокрутке видимая часть группы может стать уже отступов и кнопки.
  // Фиксируем и ширину области захвата, и её место в ряду до текста.
  return (
    <Canvas.Container
      interaction={{ selection: 'keep', cellClick: 'stop' }}
      style={{ width: squareSize, flexShrink: 0 }}
    >
      <Canvas.EmbedIconButton
        buttonSize="xs"
        view="secondary"
        overrideSquareSize={squareSize}
        overrideIconSize={iconSize}
        icon={<IconDrag />}
        id={HEADER_TOOLTIP_DRAG_ID}
        tooltip="Перетащить колонку"
        portalHoverEnabled
        style={{ flexShrink: 0 }}
      />
    </Canvas.Container>
  );
}

/** У групп и собственных заголовков нет стандартного блока кнопок фильтра и сортировки. */
export function renderHeaderWithHandle(
  content: ReactElement | string,
  size: RowSize,
  padding: number,
  color: string,
) {
  return (
    <Canvas.Container
      alignItems="center"
      padding={{ left: padding, right: padding }}
      gap={HEADER_LEFT_ICONS_CONFIG[size].gapToText}
      style={{ width: '100%' }}
    >
      {renderHeaderDragHandle(size)}
      {typeof content === 'string' ? (
        <Canvas.Text
          font={fontStyles.bodyXSBold}
          color={color}
          textOverflow="ellipsis"
          overflow="hidden"
          autoTooltip={{ placement: 'top' }}
          style={{ flexGrow: 1, flexShrink: 1 }}
        >
          {content}
        </Canvas.Text>
      ) : (
        <Canvas.Container
          style={{ flexGrow: 1, flexShrink: 1 }}
          alignItems="center"
        >
          {content}
        </Canvas.Container>
      )}
    </Canvas.Container>
  );
}
