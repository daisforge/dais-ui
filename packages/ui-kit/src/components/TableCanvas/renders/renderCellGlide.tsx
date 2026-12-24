import { Canvas } from '../../TableGlide';
import { DEFAULT_EDIT_CELL_PLACEHOLDER } from '../constants';
import { resolveSubRowKey } from '../feature-cell-transfer/utils/resolveSubRowKey';
import {
  SKELETON_CELLS_KEY,
  SKELETON_ROW_KEY,
  SkeletonCells,
} from '../feature-infinity-scroll';
import type { KeyText } from '../feature-key-text/types';
import { ExpandDetailButton } from '../feature-row-detail/ExpandDetailButton';
import { rowIsHaveDetailPanel } from '../feature-row-detail/handlers';
import { RowDetailConfig } from '../feature-row-detail/types';
import { ROW_ERRORS_COLUMN_KEY } from '../feature-row-errors';
import { ROW_I_COLUMN_KEY } from '../feature-row-instruments';
import { ROW_MARKER_COLUMN_KEY } from '../feature-row-markers';
import { isGroupRow } from '../feature-rows-grouping/typeGuards';
import { CHECKBOX_COLUMN_KEY } from '../feature-select-row';
import { SUBROWS_KEY } from '../feature-tree/constants';
import { getHasArrow, getTreeIdAndLvlOfRow } from '../feature-tree/handlers';
import {
  getTreeButtonBox,
  IconTreeCollapsed,
  IconTreeExpanded,
} from '../feature-tree/tree-disclosure-icons';
import {
  CanvasContent,
  CellContent,
  CellInfoGlideInstance,
  createTextCellGlide,
  isCanvasContent,
  isCanvasEl,
  isCanvasString,
  isGlideGridCellObj,
} from '../TableGlideInstance';
import { ContentFormat } from '../TableGlideInstance/type';
import { ColumnConfig, ObjectForExtending, TableConfig } from '../types';
import { FormattedContent } from './formatCell';
import { RowSize, TREE_BUTTON_GAP } from './rowIconConfig';
import {
  DEFAULT_CELL_PADDING_INLINE,
  getPaddingLeftFinal,
} from './styleConstants';
import {
  type CellPlaceholder,
  isSelectEditingCell,
  PLACEHOLDER_ALIGN_ITEMS,
  PLACEHOLDER_JUSTIFY_CONTENT,
  withSelectIcon,
} from './withSelectIcon';

const getTreeButton = (
  expanded: boolean,
  toggleExpand: () => void,
  rowSize: RowSize = 'big',
) => {
  const { squareSize, layoutWidth } = getTreeButtonBox(rowSize);
  const Icon = expanded ? IconTreeExpanded : IconTreeCollapsed;

  return (
    <Canvas.EmbedIconButton
      icon={<Icon size={rowSize} />}
      view="secondary"
      interaction={{
        selection: 'keep',
        cellClick: 'stop',
        editor: 'never',
        contextMenu: 'keep-selection',
      }}
      // buttonSize="xs"
      // Иконка занимает весь квадрат: глиф прижат к его левому краю,
      // размер глифа задан во viewBox (см. tree-disclosure-icons).
      // В раскладке кнопка уже квадрата на убранную пустоту слева — справа
      // от глифа места столько же, сколько у исходной иконки
      overrideSquareSize={squareSize}
      overrideIconSize={squareSize}
      overrideWidth={layoutWidth}
      onClick={toggleExpand}
      style={{
        flexShrink: 0,
      }}
    />
  );
};

type CellPaddingInline =
  | number
  | {
      left?: number;
      right?: number;
    };

const resolveCellPaddingInline = (
  paddingInline: CellPaddingInline = DEFAULT_CELL_PADDING_INLINE,
) => {
  if (typeof paddingInline === 'number') {
    return {
      left: paddingInline,
      right: paddingInline,
    };
  }

  return {
    left: paddingInline.left ?? DEFAULT_CELL_PADDING_INLINE,
    right: paddingInline.right ?? DEFAULT_CELL_PADDING_INLINE,
  };
};

const renderCenteredContainerWithPadding = (
  children: CanvasContent,
  paddingInline: CellPaddingInline = DEFAULT_CELL_PADDING_INLINE,
) => {
  const padding = resolveCellPaddingInline(paddingInline);

  return (
    <Canvas.Container
      style={{ width: '100%' }}
      alignContent="center"
      padding={padding}
    >
      {children}
    </Canvas.Container>
  );
};

const renderCellInWrapper = (
  children: CanvasContent,
  paddingInline: CellPaddingInline = DEFAULT_CELL_PADDING_INLINE,
  placeholder?: CellPlaceholder,
) => {
  // return createTextCellGlide('LOADING CELL1');
  if (isCanvasString(children)) {
    if (placeholder && children === '') {
      const padding = resolveCellPaddingInline(paddingInline);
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
          padding={{
            ...padding,
            top: verticalPadding,
            bottom: verticalPadding,
          }}
          style={{ width: '100%', height: '100%' }}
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
    }
    return createTextCellGlide(children);
  }
  if (isCanvasEl(children)) {
    return renderCenteredContainerWithPadding(children, paddingInline);
  }

  return createTextCellGlide(children ? `${children}` : '');
};

export const RenderCellGlide = <
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  renderCellProps,
  column,
  tableConfigSubRows,
  // currIndex,
  // indexZeroColKey,
  tableConfigRowDetailPanel,
  editModeEnabled: editModeEnabledProp,
  keyText,
}: {
  renderCellProps: CellInfoGlideInstance<RowType, SummaryRowType>;
  column: ColumnConfig<RowType, SummaryRowType>;
  tableConfigSubRows: TableConfig<
    RowType,
    SummaryRowType,
    RowIdType,
    FilterStateType
  >[typeof SUBROWS_KEY];

  tableConfigRowDetailPanel: RowDetailConfig<RowType> | undefined;
  // currIndex: number;
  // indexZeroColKey: string | undefined;
  keyText: KeyText;
  editModeEnabled: boolean;
}): CellContent => {
  // const {
  //   row,
  //   tabIndex,
  //   onRowChange,
  //   column: { idx },
  //   rowIdx,
  // } = renderCellProps;
  const {
    row,
    ctxs: { expandedRowsCtx },
    theme,
  } = renderCellProps;
  // Строки группировки не редактируются: placeholder и шеврон select им не нужны.
  const editModeEnabled = editModeEnabledProp && !isGroupRow(row);
  const {
    expandedRowsIds,
    setExpandedRowsIds,
    handleExpandRowDetail,
    expandButtonColumnKey,
  } = expandedRowsCtx;

  const isSelectColumn =
    editModeEnabled && isSelectEditingCell(column?.editingCell);
  const rowSize = theme.rowSize ?? 'big';
  const cellPaddingInline =
    theme.cellHorizontalPadding ?? DEFAULT_CELL_PADDING_INLINE;
  // Select в объединённой ячейке встаёт по выравниванию блока по высоте. Блоку
  // в несколько строк таблица по умолчанию ставит верх, у блока в одну строку
  // без настройки и у обычной ячейки значения нет.
  const { __mergedCell: mergedCell } = renderCellProps;
  const mergedVerticalAlign =
    isSelectColumn && mergedCell ? mergedCell.align?.vertical : undefined;
  const mergedHorizontalAlign =
    isSelectColumn && mergedCell
      ? (mergedCell.align?.horizontal ?? 'left')
      : undefined;
  const { cellVerticalPadding } = theme;
  const getPlaceholderText = (
    editingCell:
      | ColumnConfig<RowType, SummaryRowType>['editingCell']
      | NonNullable<
          ColumnConfig<RowType, SummaryRowType>['subRow']
        >['editingCell'],
  ) => {
    if (!editingCell) return DEFAULT_EDIT_CELL_PLACEHOLDER;
    if ('inputProps' in editingCell) {
      return (
        editingCell.inputProps?.placeholder ?? DEFAULT_EDIT_CELL_PLACEHOLDER
      );
    }
    if ('selectProps' in editingCell) {
      return (
        editingCell.selectProps?.placeholder ?? DEFAULT_EDIT_CELL_PLACEHOLDER
      );
    }
    return DEFAULT_EDIT_CELL_PLACEHOLDER;
  };
  const getCellPlaceholder = (
    content: CellContent,
    editingCell:
      | ColumnConfig<RowType, SummaryRowType>['editingCell']
      | NonNullable<
          ColumnConfig<RowType, SummaryRowType>['subRow']
        >['editingCell'],
  ): CellPlaceholder | undefined => {
    const placeholderText = getPlaceholderText(editingCell);
    if (
      !editModeEnabled ||
      !isCanvasString(content) ||
      content !== '' ||
      placeholderText === ''
    ) {
      return undefined;
    }

    const columnAlign = renderCellProps.column?.contentAlign ?? 'left';
    const horizontalAlign = mergedCell
      ? (mergedCell.align?.horizontal ?? columnAlign)
      : columnAlign;
    const verticalAlign = mergedCell
      ? (mergedCell.align?.vertical ?? 'center')
      : 'center';

    return {
      text: placeholderText,
      color: theme.tokens.textSecondary,
      horizontalAlign,
      verticalAlign,
      verticalPadding: cellVerticalPadding,
    };
  };
  const selectCellVisual = {
    rowSize,
    cellPaddingInline,
    cellVerticalPadding,
    mergedVerticalAlign,
    mergedHorizontalAlign,
  };
  // Правый padding wrapper-а отдаём триггеру: chevron лежит внутри hit-bounds
  // своего canvas-parent, а не выводится за него.
  const getSelectAwareWrapperPadding = (select: boolean): CellPaddingInline =>
    select ? { left: cellPaddingInline, right: 0 } : cellPaddingInline;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if ((row as any)?.[SKELETON_ROW_KEY]) {
    return (
      <Canvas.Container padding={cellPaddingInline} alignItems="center">
        <Canvas.Skeleton
          roundness={8}
          lighter
          style={{ flexGrow: 1, alignSelf: 'stretch' }}
        />
      </Canvas.Container>
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const skeletonCells = (row as any)?.[SKELETON_CELLS_KEY] as
    SkeletonCells | undefined;

  if (skeletonCells && skeletonCells.has(column.key)) {
    return createTextCellGlide('LOADING CELL');
  }
  if (column.key === CHECKBOX_COLUMN_KEY && column.renderCell) {
    return column.renderCell(renderCellProps);
  }
  if (column.key === ROW_MARKER_COLUMN_KEY && column.renderCell) {
    return column.renderCell(renderCellProps);
  }
  if (column.key === ROW_ERRORS_COLUMN_KEY && column.renderCell) {
    return column.renderCell(renderCellProps);
  }

  const defaultLvl0Raw = (
    column.renderCell
      ? column.renderCell(renderCellProps)
      : FormattedContent(row?.[column.key], column.contentFormat)
  ) as CellContent | null | undefined;
  const defaultLvl0RenderElement: CellContent =
    editModeEnabled && (defaultLvl0Raw === null || defaultLvl0Raw === undefined)
      ? ''
      : (defaultLvl0Raw as CellContent);
  const isCustomRenderCell = !!column.renderCell;
  const defaultPlaceholder = getCellPlaceholder(
    defaultLvl0RenderElement,
    column.editingCell,
  );

  if (isGlideGridCellObj(defaultLvl0RenderElement)) {
    return defaultLvl0RenderElement;
  }

  const effectivePadding = cellPaddingInline;

  const tableConfigSubrowsActivated = !!tableConfigSubRows;
  const tableConfigRowDetailActivated = !!tableConfigRowDetailPanel;

  // ------------------------------- DEFAULT (NO SUBROWS & NO ROWDETAIL) -------------------------------
  if (!tableConfigSubrowsActivated && !tableConfigRowDetailActivated) {
    if (
      isCustomRenderCell &&
      isCanvasEl(defaultLvl0RenderElement) &&
      !isSelectColumn
    ) {
      return defaultLvl0RenderElement;
    }

    return renderCellInWrapper(
      withSelectIcon(defaultLvl0RenderElement, {
        isSelect: isSelectColumn,
        editModeEnabled,
        visual: selectCellVisual,
        placeholder: defaultPlaceholder,
      }),
      getSelectAwareWrapperPadding(isSelectColumn),
      defaultPlaceholder,
    );
  }
  const cellIsHaveDetailExpandButton = () =>
    rowIsHaveDetailPanel(row) && column.key === expandButtonColumnKey;
  // ------------------------------- DEFAULT (NO SUBROWS & HAVE ROWDETAIL) ----------------------------------------------------
  if (!tableConfigSubrowsActivated && tableConfigRowDetailActivated) {
    if (!cellIsHaveDetailExpandButton()) {
      return renderCellInWrapper(
        withSelectIcon(defaultLvl0RenderElement, {
          isSelect: isSelectColumn,
          editModeEnabled,
          visual: selectCellVisual,
          placeholder: defaultPlaceholder,
        }),
        getSelectAwareWrapperPadding(isSelectColumn),
        defaultPlaceholder,
      );
    }
    return renderCenteredContainerWithPadding(
      <>
        {withSelectIcon(defaultLvl0RenderElement, {
          isSelect: isSelectColumn,
          editModeEnabled,
          textInCanvasText: 'textInCanvasText',
          visual: selectCellVisual,
          placeholder: defaultPlaceholder,
        })}
        {ExpandDetailButton({ row, handleExpandRowDetail })}
      </>,
      effectivePadding,
    );
  }
  // ----------------------------------------------------------------------------------------------------------------------------
  const rowExpandId = tableConfigSubRows?.rowKeyGetter?.(row) ?? 'trololo';

  const expanded = !!expandedRowsIds?.has(rowExpandId);
  const toggleExpand = () => {
    setExpandedRowsIds?.((prev) => {
      const copy = new Set(prev);
      if (expanded) {
        copy.delete(rowExpandId);
      } else {
        copy.add(rowExpandId);
      }
      return copy;
    });
    return undefined;
  };

  const { lvl } = getTreeIdAndLvlOfRow(row);
  const columnHasArrow = getHasArrow(column.subRow?.isColumnWithArrow, keyText);
  const columnHasExpandButton = cellIsHaveDetailExpandButton();
  // ------------------------------- LVL 0 RENDER ---------------------------------------
  if (lvl === 0) {
    if (!columnHasArrow && !columnHasExpandButton) {
      return renderCellInWrapper(
        withSelectIcon(defaultLvl0RenderElement, {
          isSelect: isSelectColumn,
          editModeEnabled,
          visual: selectCellVisual,
          placeholder: defaultPlaceholder,
        }),
        getSelectAwareWrapperPadding(isSelectColumn),
        defaultPlaceholder,
      );
    }

    const subRows = tableConfigSubRows?.getSubRows?.(row);

    const hasChildren = tableConfigSubrowsActivated && !!subRows?.length;

    const hasChildrenAndArrow = columnHasArrow && hasChildren;
    const hasExpandDetailButton =
      tableConfigRowDetailActivated && cellIsHaveDetailExpandButton();

    if (!columnHasArrow && !hasExpandDetailButton) {
      return renderCellInWrapper(
        withSelectIcon(defaultLvl0RenderElement, {
          isSelect: isSelectColumn,
          editModeEnabled,
          visual: selectCellVisual,
          placeholder: defaultPlaceholder,
        }),
        getSelectAwareWrapperPadding(isSelectColumn),
        defaultPlaceholder,
      );
    }
    if (!columnHasArrow && hasExpandDetailButton) {
      return renderCenteredContainerWithPadding(
        <>
          {withSelectIcon(defaultLvl0RenderElement, {
            isSelect: isSelectColumn,
            editModeEnabled,
            textInCanvasText: 'textInCanvasText',
            visual: selectCellVisual,
            placeholder: defaultPlaceholder,
          })}
          {ExpandDetailButton({ row, handleExpandRowDetail })}
        </>,
        effectivePadding,
      );
    }

    const treeGap = hasChildrenAndArrow ? TREE_BUTTON_GAP[rowSize] : 8;

    return (
      <Canvas.Container
        direction="row"
        alignItems="center"
        columnGap={treeGap}
        padding={{
          left: getPaddingLeftFinal(effectivePadding, lvl, rowSize, false),
        }}
      >
        {hasChildrenAndArrow &&
          getTreeButton(expanded, toggleExpand, theme.rowSize)}
        {withSelectIcon(defaultLvl0RenderElement, {
          isSelect: isSelectColumn,
          editModeEnabled,
          textInCanvasText: 'textInCanvasText',
          visual: selectCellVisual,
          placeholder: defaultPlaceholder,
        })}
        {hasExpandDetailButton &&
          ExpandDetailButton({ row, handleExpandRowDetail })}
      </Canvas.Container>
    );
    // return  createTextCellWithSubRowArrowGlide({
    //   depth: lvl,
    //   text: defaultLvl0RenderElement,
    //   isOpen: expanded,
    //   onClickOpener: toggleExpand,
    // });
  }
  // ------------------------------------------------------------------------------------

  // ------------------------------- SUBROWS RENDER -------------------------------------

  const defaultLvlNot0Raw = (() => {
    if (column.key === CHECKBOX_COLUMN_KEY && column.renderCell) {
      // return column.renderCell(renderCellProps);
      return 'CHECKBOX CELL';
    }
    if (column.key === ROW_I_COLUMN_KEY && column.renderCell) {
      // return column.renderCell(renderCellProps);
      return 'ROW_I_COLUMN_KEY CELL';
    }
    if (column.key === ROW_MARKER_COLUMN_KEY && column.renderCell) {
      return column.renderCell(renderCellProps);
    }
    if (column.key === ROW_ERRORS_COLUMN_KEY && column.renderCell) {
      return column.renderCell(renderCellProps);
    }

    if (column.subRow?.renderSubRowCell) {
      // FIXME
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return column.subRow.renderSubRowCell(renderCellProps as any, lvl);
    }

    const getContentFormat = (): ContentFormat | undefined =>
      column.subRow?.contentFormat ?? column.contentFormat;

    const field = resolveSubRowKey(column, lvl);
    return field === undefined
      ? ''
      : FormattedContent(row?.[field], getContentFormat());
  })() as CellContent | null | undefined;
  const defaultLvlNot0RenderElement: CellContent =
    editModeEnabled &&
    (defaultLvlNot0Raw === null || defaultLvlNot0Raw === undefined)
      ? ''
      : (defaultLvlNot0Raw as CellContent);
  if (!isCanvasContent(defaultLvlNot0RenderElement)) {
    return defaultLvlNot0RenderElement;
  }
  const isSubRowSelectColumn = isSelectEditingCell(column.subRow?.editingCell);
  const subRowPlaceholder = getCellPlaceholder(
    defaultLvlNot0RenderElement,
    column.subRow?.editingCell,
  );

  const subRows = tableConfigSubRows?.getSubRows?.(row);

  const hasChildren = tableConfigSubrowsActivated && !!subRows?.length;

  const hasChildrenAndArrow = columnHasArrow && hasChildren;

  if (!columnHasArrow && !columnHasExpandButton) {
    return renderCellInWrapper(
      withSelectIcon(defaultLvlNot0RenderElement, {
        isSelect: isSubRowSelectColumn,
        editModeEnabled,
        visual: selectCellVisual,
        placeholder: subRowPlaceholder,
      }),
      getSelectAwareWrapperPadding(isSubRowSelectColumn),
      subRowPlaceholder,
    );
  }

  if (!columnHasArrow && columnHasExpandButton) {
    return renderCenteredContainerWithPadding(
      <>
        {withSelectIcon(defaultLvlNot0RenderElement, {
          isSelect: isSubRowSelectColumn,
          editModeEnabled,
          textInCanvasText: 'textInCanvasText',
          visual: selectCellVisual,
          placeholder: subRowPlaceholder,
        })}
        {ExpandDetailButton({ row, handleExpandRowDetail })}
      </>,
      effectivePadding,
    );
  }
  const treeGapSub = hasChildrenAndArrow ? TREE_BUTTON_GAP[rowSize] : 8;

  return (
    <Canvas.Container
      direction="row"
      alignItems="center"
      columnGap={treeGapSub}
      padding={{
        left: getPaddingLeftFinal(effectivePadding, lvl, rowSize, false),
      }}
    >
      {hasChildrenAndArrow &&
        getTreeButton(expanded, toggleExpand, theme.rowSize)}
      {withSelectIcon(defaultLvlNot0RenderElement, {
        isSelect: isSubRowSelectColumn,
        editModeEnabled,
        textInCanvasText: 'textInCanvasText',
        visual: selectCellVisual,
        placeholder: subRowPlaceholder,
      })}
      {columnHasExpandButton &&
        ExpandDetailButton({ row, handleExpandRowDetail })}
    </Canvas.Container>
  );
};
