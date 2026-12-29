import { Box } from '@ui-kit/components/Box';
import { mCls } from '@ui-kit/utils';
import { type CSSProperties, type ReactNode, useEffect } from 'react';

import { useRowContext } from '../contexts';
import { resolveSubRowKey } from '../feature-cell-transfer/utils/resolveSubRowKey';
import {
  CellEditorComboboxInternal,
  CellEditorNumberFormatInternal,
  CellEditorTextAreaInternal,
} from '../feature-edit';
import { MIN_EDITOR_FIELD_WIDTH } from '../feature-edit/utils';
import type { KeyText } from '../feature-key-text/types';
import { ExpandDetailButtonComponent } from '../feature-row-detail';
import { useRowDetailHandlerContext } from '../feature-row-detail/ctx';
import { rowIsHaveDetailPanel } from '../feature-row-detail/handlers';
import { RowDetailConfig } from '../feature-row-detail/types';
import { ChevronTreeBtn } from '../feature-tree';
import { SUBROWS_KEY } from '../feature-tree/constants';
import { getHasArrow, getTreeIdAndLvlOfRow } from '../feature-tree/handlers';
import { getTreeButtonBox } from '../feature-tree/tree-disclosure-icons';
import { type SIZE, SIZES } from '../styles';
import {
  ColumnConfig,
  EditingCellInfo,
  ObjectForExtending,
  RenderRowCustomEditCell,
  TableConfig,
} from '../types';
import type { ColumnConfigInternal } from '../types/column-config-internal.type';
import { CLASS, CSS_VARIABLES } from './constants';
import styles from './RenderEditCell.module.css';
import { getPaddingLeftFinal, getSubRowLvlIndent } from './styleConstants';

/** Кнопка деталей строки: IconButton размера s (40px) и отступ слева 8px. */
const DETAIL_BUTTON_WIDTH = 48;

/**
 * Ширина редактора: как у ячейки, но так, чтобы полю осталось не меньше
 * MIN_EDITOR_FIELD_WIDTH. Высота ячейки нужна шеврону и кнопке деталей.
 */
const getEditorBoxStyle = (
  { cellWidth, cellHeight }: { cellWidth: number; cellHeight: number },
  occupiedWidth: number,
) =>
  ({
    width: Math.max(cellWidth, occupiedWidth + MIN_EDITOR_FIELD_WIDTH),
    [CSS_VARIABLES.editorCellHeight]: `${cellHeight}px`,
  }) as CSSProperties;

/**
 * Обёртка для кастомных редакторов (`editingCell.component` в виде функции).
 *
 * При входе в редактирование «перезаписью» (набор символа на выделенной
 * ячейке) Glide передаёт введённый символ как `initialValue`, но для кастомных
 * ячеек НЕ триггерит onChange. Из-за этого черновик строки оставался старым и
 * одиночный ввод не сохранялся (две цифры и более сохранялись, т.к. второй
 * символ уже триггерил onChange). Засеиваем значение в `onRowChange` один раз
 * на маунте — чтобы авторам кастомных редакторов не нужно было делать это
 * руками. Встроенные редакторы (inputString/inputNumber) делают то же самое
 * внутри себя.
 */
function CustomEditCellSeed<
  RowType extends ObjectForExtending,
  SummaryRowType,
>({
  info,
  render,
  lvl,
  disableLeftOffset,
}: {
  info: EditingCellInfo<RowType, SummaryRowType>;
  render: RenderRowCustomEditCell<RowType, SummaryRowType>;
  lvl: number;
  disableLeftOffset: boolean;
}) {
  const { initialValue, row, column, onRowChange } = info;

  useEffect(() => {
    if (initialValue === undefined || initialValue === null) return;
    const str = String(initialValue);
    if (str.trim() === '') return;
    const seeded = Number.isNaN(Number(str)) ? str : Number(str);
    onRowChange({ ...row, [column.key]: seeded });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{render(info, lvl, disableLeftOffset)}</>;
}

/**
 * Отступ уровня дерева в редакторе: тот же шаг, что и в canvas-рендере, чтобы
 * редактор не смещал контент. В колонке с шевроном к нему добавляется
 * горизонтальный отступ ячейки.
 */
const getSubRowPaddingLeft = (
  lvl: number,
  rowSize: SIZE,
  columnHasArrow: boolean | undefined,
) =>
  `calc(${getSubRowLvlIndent(lvl, rowSize)}px + ${
    columnHasArrow ? SIZES[rowSize].cell['padding-inline'] : '0px'
  })`;

/** Ячейка с кнопкой деталей строки: поле слева, кнопка справа. */
const CellContainer = ({
  style,
  children,
}: {
  style: CSSProperties;
  children: ReactNode;
}) => (
  <Box
    className={mCls(
      styles.container,
      styles.withDetailButton,
      CLASS.editableCellWithExpandButton,
    )}
    style={style}
  >
    {children}
  </Box>
);

/** Ячейка дерева: отступ уровня, шеврон, поле и кнопка деталей. */
const SubRowContainer = ({
  style,
  lvl,
  rowSize,
  columnHasArrow,
  children,
}: {
  style: CSSProperties;
  lvl: number;
  rowSize: SIZE;
  columnHasArrow: boolean | undefined;
  children: ReactNode;
}) => (
  <div
    className={mCls(
      styles.container,
      styles.subRow,
      CLASS.editableCellWithExpandButton,
    )}
    style={{
      ...style,
      [CSS_VARIABLES.subrowContainerPaddingLeft]: getSubRowPaddingLeft(
        lvl,
        rowSize,
        columnHasArrow,
      ),
    }}
  >
    {children}
  </div>
);

// Ширина редактора с шевроном или кнопкой деталей задана явно (getEditorWidth).
// Иначе оверлей Glide растёт по содержимому и выходит за колонку.
export const RenderEditCell = <
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  emptyCellPlaceholder,
  editingCellInfo,
  column,
  tableConfigSubRows,
  tableConfigRowDetailPanel,
  keyText,
}: {
  emptyCellPlaceholder?: boolean | string;
  editingCellInfo: EditingCellInfo<RowType, SummaryRowType>;
  column: ColumnConfig<RowType, SummaryRowType>;
  tableConfigSubRows: TableConfig<
    RowType,
    SummaryRowType,
    RowIdType,
    FilterStateType
  >[typeof SUBROWS_KEY];
  tableConfigRowDetailPanel: RowDetailConfig<RowType> | undefined;
  currIndex: number;
  indexZeroColKey: string | undefined;
  keyText: KeyText;
}) => {
  const { row } = editingCellInfo;

  const { handleExpandRowDetail, expandButtonColumnKey } =
    useRowDetailHandlerContext();

  const { rowSize } = useRowContext();
  // TODO  режим редактирования detailPanel  - выключен и убран из типов, если будет потребность, нужно доработать
  // if (isDetailPanelRow(row)) {
  //     const { isEmptyCell } = isEmptyDetailPanelCell(
  //         row,
  //         currIndex,
  //         indexZeroColKey
  //     );

  //     if (isEmptyCell) {
  //         return null;
  //     }
  //     const rowData = getDetailPanelRowData(row);
  //     const RenderFunc = getDetailPanelEdtingRender(row);

  //     if (!RenderFunc) {
  //         return null;
  //     }

  //     return <RenderFunc {...{ row: rowData, onRowChange, onClose }} />;
  // }

  const defaultLvl0RenderElement = (
    disableLeftOffsetStr?: 'disableLeftOffset',
  ) => {
    const disableLeftOffset = !!disableLeftOffsetStr;
    if (!column.editingCell) {
      return undefined;
    }
    if (column.editingCell.component === 'inputString') {
      return (
        <CellEditorTextAreaInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...editingCellInfo}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }
    if (column.editingCell.component === 'inputNumber') {
      return (
        <CellEditorNumberFormatInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...editingCellInfo}
          formatOptions={column?.contentFormat}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }
    if (column.editingCell.component === 'select') {
      return (
        <CellEditorComboboxInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...editingCellInfo}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }

    return (
      <CustomEditCellSeed
        info={editingCellInfo}
        render={column.editingCell.component}
        lvl={0}
        disableLeftOffset={disableLeftOffset}
      />
    );
  };

  const tableConfigSubrowsActivated = !!tableConfigSubRows;
  const tableConfigRowDetailActivated = !!tableConfigRowDetailPanel;

  // ------------------------------- DEFAULT (NO SUBROWS & NO ROWDETAIL) -------------------------------
  if (!tableConfigSubrowsActivated && !tableConfigRowDetailActivated) {
    return defaultLvl0RenderElement();
  }

  const cellIsHaveDetailExpandButton = () =>
    rowIsHaveDetailPanel(row) && column.key === expandButtonColumnKey;
  // ------------------------------- DEFAULT (NO SUBROWS & HAVE ROWDETAIL)----------------------------------------------------
  if (!tableConfigSubrowsActivated && tableConfigRowDetailActivated) {
    if (!cellIsHaveDetailExpandButton()) {
      return defaultLvl0RenderElement();
    }

    return (
      <CellContainer
        style={getEditorBoxStyle(editingCellInfo, DETAIL_BUTTON_WIDTH)}
      >
        {defaultLvl0RenderElement()}

        <ExpandDetailButtonComponent
          className={CLASS.expandDetailButton}
          row={row}
          handleExpandRowDetail={handleExpandRowDetail}
        />
      </CellContainer>
    );
  }
  // ----------------------------------------------------------------------------------------------------------------------------
  const { lvl } = getTreeIdAndLvlOfRow(row);

  const columnHasArrow = getHasArrow(column.subRow?.isColumnWithArrow, keyText);
  const columnHasExpandButton = cellIsHaveDetailExpandButton();

  /** Сколько места в древовидной ячейке занято до поля и после него. */
  const getTreeOccupiedWidth = (
    hasChevron: boolean,
    hasDetailButton: boolean,
  ) => {
    const { layoutWidth, gapToText } = getTreeButtonBox(rowSize);
    return (
      getPaddingLeftFinal(0, lvl, rowSize, { columnHasArrow, rowSize }) +
      (hasChevron ? layoutWidth + gapToText : 0) +
      (hasDetailButton ? DETAIL_BUTTON_WIDTH : 0)
    );
  };

  // ------------------------------- LVL 0 RENDER ---------------------------------------
  if (lvl === 0) {
    if (!columnHasArrow && !columnHasExpandButton) {
      return defaultLvl0RenderElement();
    }
    const subRows = tableConfigSubRows?.getSubRows?.(row);

    const hasChildren = tableConfigSubrowsActivated && !!subRows?.length;
    const hasChildrenAndArrow = columnHasArrow && hasChildren;

    const hasExpandDetailButton =
      tableConfigRowDetailActivated && cellIsHaveDetailExpandButton();

    if (!columnHasArrow && !hasExpandDetailButton) {
      return defaultLvl0RenderElement();
    }

    if (!columnHasArrow && hasExpandDetailButton) {
      return (
        <CellContainer
          style={getEditorBoxStyle(editingCellInfo, DETAIL_BUTTON_WIDTH)}
        >
          {defaultLvl0RenderElement()}

          <ExpandDetailButtonComponent
            className={CLASS.expandDetailButton}
            row={row}
            handleExpandRowDetail={handleExpandRowDetail}
          />
        </CellContainer>
      );
    }
    return (
      <SubRowContainer
        style={getEditorBoxStyle(
          editingCellInfo,
          getTreeOccupiedWidth(hasChildrenAndArrow, hasExpandDetailButton),
        )}
        lvl={lvl}
        rowSize={rowSize}
        columnHasArrow={columnHasArrow}
      >
        {hasChildrenAndArrow && (
          <ChevronTreeBtn
            tabIndex={undefined}
            className={CLASS.expandTreeButton}
            row={row}
            tableConfigSubRows={tableConfigSubRows}
          />
        )}
        {defaultLvl0RenderElement('disableLeftOffset')}
        {hasExpandDetailButton && (
          <ExpandDetailButtonComponent
            className={CLASS.expandDetailButton}
            row={row}
            handleExpandRowDetail={handleExpandRowDetail}
          />
        )}
      </SubRowContainer>
    );
  }
  // ------------------------------------------------------------------------------------

  // ------------------------------- SUBROWS RENDER -------------------------------------

  const defaultLvlNot0RenderElement = (
    disableLeftOffsetStr?: 'disableLeftOffset',
  ) => {
    const disableLeftOffset = !!disableLeftOffsetStr;

    if (!column.subRow) {
      return undefined;
    }
    if (!column.subRow.editingCell) {
      return undefined;
    }
    const { column: parentColumn, ...restRenderEditCellProps } =
      editingCellInfo;
    // Колонку для редактора собрала таблица, в ней есть внутренние признаки.
    // В пропе column лежит колонка из настроек, без них.
    const { subRowHasOwnRenderCell } = parentColumn as ColumnConfigInternal<
      RowType,
      SummaryRowType
    >;

    const columnFinal: typeof column & { hasOwnRenderCell: boolean } = {
      ...parentColumn,
      key: String(resolveSubRowKey(column, lvl) ?? ''),
      // для subRow переопределяем editingCell
      editingCell: column.subRow.editingCell,
      // Ячейку подстроки рисует renderSubRowCell, а не renderCell колонки.
      hasOwnRenderCell: subRowHasOwnRenderCell === true,
    };

    const renderSubRowEditCellProps = {
      ...restRenderEditCellProps,

      column: columnFinal as typeof parentColumn,
    };

    if (column.subRow.editingCell.component === 'inputString') {
      return (
        <CellEditorTextAreaInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...renderSubRowEditCellProps}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }
    if (column.subRow.editingCell.component === 'inputNumber') {
      return (
        <CellEditorNumberFormatInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...renderSubRowEditCellProps}
          formatOptions={column?.contentFormat}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }
    if (column.subRow.editingCell.component === 'select') {
      return (
        <CellEditorComboboxInternal
          emptyCellPlaceholder={emptyCellPlaceholder}
          {...renderSubRowEditCellProps}
          disableLeftOffset={disableLeftOffset}
        />
      );
    }
    return (
      <CustomEditCellSeed
        info={renderSubRowEditCellProps}
        render={column.subRow.editingCell.component}
        lvl={lvl}
        disableLeftOffset={disableLeftOffset}
      />
    );
  };

  const subRows = tableConfigSubRows?.getSubRows?.(row);

  const hasChildren = tableConfigSubrowsActivated && !!subRows?.length;

  const hasChildrenAndArrow = columnHasArrow && hasChildren;

  if (!columnHasArrow && !columnHasExpandButton) {
    return defaultLvlNot0RenderElement();
  }

  if (!columnHasArrow && columnHasExpandButton) {
    return (
      <CellContainer
        style={getEditorBoxStyle(editingCellInfo, DETAIL_BUTTON_WIDTH)}
      >
        {defaultLvlNot0RenderElement()}

        <ExpandDetailButtonComponent
          className={CLASS.expandDetailButton}
          row={row}
          handleExpandRowDetail={handleExpandRowDetail}
        />
      </CellContainer>
    );
  }

  return (
    <SubRowContainer
      style={getEditorBoxStyle(
        editingCellInfo,
        getTreeOccupiedWidth(hasChildrenAndArrow, columnHasExpandButton),
      )}
      lvl={lvl}
      rowSize={rowSize}
      columnHasArrow={columnHasArrow}
    >
      {hasChildrenAndArrow && (
        <ChevronTreeBtn
          className={CLASS.expandTreeButton}
          tabIndex={undefined}
          row={row}
          tableConfigSubRows={tableConfigSubRows}
        />
      )}
      {defaultLvlNot0RenderElement('disableLeftOffset')}
      {columnHasExpandButton && (
        <ExpandDetailButtonComponent
          className={CLASS.expandDetailButton}
          row={row}
          handleExpandRowDetail={handleExpandRowDetail}
        />
      )}
    </SubRowContainer>
  );
};
