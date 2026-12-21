import { mCls } from '@ui-kit/utils';

import { ROW_SIZE_TOKENS } from '../../TableGlide/theming/size-tokens';
import type { SIZE } from '../styles';
import styles from './CellEditor.module.css';

export type CellFieldGeometry = {
  rowSize: SIZE;
  cellWidth: number;
  cellHeight: number;
  paddingInline?: number | undefined;
  paddingBlock?: number | undefined;
  disableLeftOffset?: boolean | undefined;
};

export type FieldVerticalAlign = 'top' | 'center' | 'bottom';

/** Переменные геометрии редактора; их читает CellEditor.module.css. */
export type CellEditorCssVariables = Record<`--cell-editor-${string}`, string>;

/** Класс размера строки у поля SDDS: шрифт и стрелка селекта. */
export const CELL_FIELD_SIZE_CLASS: Record<SIZE, string> = {
  small: styles.sizeSmall,
  medium: styles.sizeMedium,
  big: styles.sizeBig,
};

/** Высота поля: одна строка по размеру строк, даже если ячейка выше. */
export const getFieldHeight = (rowSize: SIZE, cellHeight: number) =>
  Math.min(cellHeight, ROW_SIZE_TOKENS[rowSize].rowHeight + 1);

/**
 * Отступы поля такие же, как у ячейки.
 * Берутся из темы, а если редактор их не получил, из токенов размера строки.
 */
export const resolveCellFieldPadding = ({
  rowSize,
  paddingInline,
  paddingBlock,
}: Pick<CellFieldGeometry, 'rowSize' | 'paddingInline' | 'paddingBlock'>) => ({
  inline: paddingInline ?? ROW_SIZE_TOKENS[rowSize].cellHorizontalPadding,
  block: paddingBlock ?? ROW_SIZE_TOKENS[rowSize].cellVerticalPadding,
});

/**
 * Переменные обёртки поля (FieldBox): ширина и высота ячейки, высота поля и
 * отступы. Поле SDDS внутри получает их по наследованию.
 */
export const getCellFieldVariables = (
  geometry: CellFieldGeometry,
): CellEditorCssVariables => {
  const { inline, block } = resolveCellFieldPadding(geometry);
  const { rowSize, cellWidth, cellHeight } = geometry;
  return {
    '--cell-editor-width': `${cellWidth}px`,
    '--cell-editor-cell-height': `${cellHeight}px`,
    '--cell-editor-field-height': `${getFieldHeight(rowSize, cellHeight)}px`,
    '--cell-editor-padding-block': `${block}px`,
    '--cell-editor-padding-inline': `${inline}px`,
  };
};

/**
 * Поле ввода выглядит как ячейка в просмотре.
 * Высота, отступы и шрифт как у ячейки, без скруглений, тени и своего фона.
 * Касается TextField SDDS внутри Combobox и NumberFormat.
 * Рамку и фон рисует оверлей редактора, ширину задаёт FieldBox.
 * `selectArrow` — стрелка селекта того же размера и на том же месте, что на
 * canvas.
 */
export const getCellFieldClassName = ({
  rowSize,
  disableLeftOffset,
  selectArrow,
}: Pick<CellFieldGeometry, 'rowSize' | 'disableLeftOffset'> & {
  selectArrow?: boolean;
}) =>
  mCls(
    styles.field,
    CELL_FIELD_SIZE_CLASS[rowSize],
    disableLeftOffset && styles.noLeftOffset,
    selectArrow && styles.selectArrow,
  );
