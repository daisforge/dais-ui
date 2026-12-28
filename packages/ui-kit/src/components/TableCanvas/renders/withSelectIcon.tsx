import { IconDisclosureDownOutline } from '@ui-kit/icons';

import { Canvas } from '../../TableGlide';
import { CanvasContent, isCanvasString } from '../TableGlideInstance';
import type { Editing, ObjectForExtending } from '../types';
import type { RowSize } from './rowIconConfig';
import { getSelectArrowBox } from './rowIconConfig';

type SelectCellVisual = {
  rowSize: RowSize;
  cellPaddingInline: number;
  cellVerticalPadding: number;
  // Куда прижать триггер (текст со стрелкой) в объединённом блоке. Пусто = ячейка не объединена.
  mergedVerticalAlign?: 'top' | 'center' | 'bottom';
  mergedHorizontalAlign?: 'left' | 'center' | 'right';
};

export type CellPlaceholder = {
  text: string;
  color: string;
  horizontalAlign?: 'left' | 'center' | 'right';
  verticalAlign?: 'top' | 'center' | 'bottom';
  verticalPadding?: number;
};

const PLACEHOLDER_JUSTIFY_CONTENT = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
} as const;

const PLACEHOLDER_ALIGN_ITEMS = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end',
} as const;

export const renderPlaceholder = (
  placeholder: CellPlaceholder,
  padding?: { left: number; right: number },
) => {
  const verticalPadding =
    placeholder.verticalAlign === 'top' ||
    placeholder.verticalAlign === 'bottom'
      ? (placeholder.verticalPadding ?? 0)
      : 0;

  return (
    <Canvas.Container
      justifyContent={
        PLACEHOLDER_JUSTIFY_CONTENT[placeholder.horizontalAlign ?? 'left']
      }
      alignItems={
        PLACEHOLDER_ALIGN_ITEMS[placeholder.verticalAlign ?? 'center']
      }
      padding={{ ...padding, top: verticalPadding, bottom: verticalPadding }}
      style={
        padding
          ? { width: '100%', height: '100%' }
          : { flexGrow: 1, flexShrink: 1, height: '100%' }
      }
    >
      <Canvas.Text
        color={placeholder.color}
        overflow="hidden"
        textOverflow="ellipsis"
        autoTooltip
      >
        {placeholder.text}
      </Canvas.Text>
    </Canvas.Container>
  );
};
const openSelectEditorInteraction = {
  editor: 'open-on-click',
} as const;

// Верх / центр / низ блока -> justifyContent внешней колонки (двигает триггер).
const SELECT_CONTENT_VERTICAL_ALIGN = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end',
} as const;

// Лево / центр / право -> justifyContent зоны текста внутри триггера.
const SELECT_CONTENT_HORIZONTAL_ALIGN = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
} as const;

// Одна иконка на всех размерах строки, размер берётся из getSelectArrowBox.
const SelectArrowIcon = IconDisclosureDownOutline;

/** Ячейка с селектом: встроенный select или кастомный редактор с showSelectIcon. */
export const isSelectEditingCell = <R extends ObjectForExtending, SR>(
  editingCell: Editing<R, SR> | null | undefined,
): boolean =>
  !!editingCell &&
  (editingCell.component === 'select' ||
    ('showSelectIcon' in editingCell && editingCell.showSelectIcon === true));

export const withSelectIcon = (
  content: CanvasContent,
  {
    isSelect,
    editModeEnabled,
    textInCanvasText,
    visual,
    placeholder,
  }: {
    isSelect: boolean;
    editModeEnabled: boolean;
    textInCanvasText?: 'textInCanvasText';
    visual: SelectCellVisual;
    placeholder?: CellPlaceholder;
  },
): CanvasContent => {
  const isEmptyContent = isCanvasString(content) && content === '';

  if (isSelect) {
    const changedContent = isCanvasString(content) ? (
      <Canvas.Text
        overflow="hidden"
        textOverflow="ellipsis"
        autoTooltip
        color={isEmptyContent ? placeholder?.color : undefined}
      >
        {isEmptyContent ? (placeholder?.text ?? content) : content}
      </Canvas.Text>
    ) : (
      content
    );

    const {
      rowSize,
      cellPaddingInline,
      cellVerticalPadding,
      mergedVerticalAlign,
      mergedHorizontalAlign,
    } = visual;
    const { squareSize, iconSize, gapToText } = getSelectArrowBox(rowSize);

    // Отступы темы нужны, только когда текст прижат к верху или низу объединённой ячейки.
    // При центрировании они мешают: в низкой строке кнопка выше места между
    // отступами, и раскладка прижимает её к верху вместо центра.
    const insetFromEdges =
      mergedVerticalAlign === 'top' || mergedVerticalAlign === 'bottom';

    // Внешняя колонка на всю высоту блока: justifyContent двигает триггер
    // вверх/центр/вниз.
    return (
      <Canvas.Container
        direction="column"
        justifyContent={
          mergedVerticalAlign
            ? SELECT_CONTENT_VERTICAL_ALIGN[mergedVerticalAlign]
            : 'center'
        }
        padding={
          insetFromEdges
            ? { top: cellVerticalPadding, bottom: cellVerticalPadding }
            : undefined
        }
        style={{ width: '100%', height: '100%' }}
      >
        {/* Триггер: текст и шеврон одной строкой, едут вместе. Шеврон справа
            резервирует место, поэтому текст под него не залезает. */}
        <Canvas.Container
          alignItems="center"
          gap={gapToText}
          padding={{ right: cellPaddingInline }}
          style={{ width: '100%' }}
        >
          <Canvas.Container
            justifyContent={
              mergedHorizontalAlign
                ? SELECT_CONTENT_HORIZONTAL_ALIGN[mergedHorizontalAlign]
                : undefined
            }
            style={{ flexGrow: 1, flexShrink: 1 }}
          >
            {changedContent}
          </Canvas.Container>

          {editModeEnabled && (
            <Canvas.EmbedIconButton
              icon={<SelectArrowIcon />}
              view="secondary"
              interaction={openSelectEditorInteraction}
              overrideSquareSize={squareSize}
              overrideIconSize={iconSize}
              style={{ cursor: 'pointer', flexShrink: 0 }}
            />
          )}
        </Canvas.Container>
      </Canvas.Container>
    );
  }

  if (textInCanvasText && isCanvasString(content)) {
    if (isEmptyContent && placeholder) {
      return renderPlaceholder(placeholder);
    }

    return <Canvas.Text>{content}</Canvas.Text>;
  }

  return content;
};
