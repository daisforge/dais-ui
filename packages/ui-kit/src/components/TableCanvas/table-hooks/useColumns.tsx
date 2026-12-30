/* eslint-disable no-nested-ternary */

import { SIZE } from '@ui-kit/components/TableCanvas';
import { useCallback, useMemo, useRef } from 'react';

import type { CellInfo } from '../../TableGlide';
import { hideRowServiceKeysHandler } from '../data/hideServiceKeysHanlder';
import { frozenFirst } from '../feature-column-control/columnsRenderOrder';
import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { isServiceEditableColumn } from '../feature-edit';
import { isEditableCell } from '../feature-edit/typeGuards';
import {
  getCompactFilterReset,
  getFilterColumnKey,
} from '../feature-filtering/utils';
import type { HeaderDragConfig } from '../feature-header-drag/types';
import { useHeaderDrag } from '../feature-header-drag/useHeaderDrag';
import { useStableColumnKeys } from '../feature-header-drag/useStableColumnKeys';
import { SKELETON_ROW_KEY } from '../feature-infinity-scroll';
import { getColsWithKeyText } from '../feature-key-text';
import type { KeyText, KeyTextMap } from '../feature-key-text/types';
import { getFilterAnchor, TablePopoverContextValue } from '../feature-overlays';
import {
  useColumnOrder,
  useOrderedColumns,
} from '../feature-reorder-columns/useReorderDragable';
import {
  getDetailPanelColSpanFunc,
  isDetailPanelRow,
} from '../feature-row-detail/handlers';
import {
  createRowErrorsColumn,
  type GetRowErrorsTooltip,
  normalizeRowErrorsConfig,
  ROW_ERRORS_COLUMN_KEY,
  ROW_ERRORS_TOOLTIP_DEFAULT_TEXT,
} from '../feature-row-errors';
import { ROW_I_COLUMN_KEY, RowIColumn } from '../feature-row-instruments';
import {
  createRowMarkerColumn,
  ROW_MARKER_COLUMN_KEY,
} from '../feature-row-markers';
import type { AllRowsMapEntry } from '../feature-row-markers/types';
import {
  getColsAfterRowsGrouping,
  KEY_GROUPED_COL,
} from '../feature-rows-grouping';
import {
  createGroupPathValue,
  createTopGroupOrdinalGetter,
} from '../feature-rows-grouping/mergedView';
import { isGroupRow } from '../feature-rows-grouping/typeGuards';
import {
  CHECKBOX_COLUMN_KEY,
  createCheckboxColumn,
} from '../feature-select-row';
import { getHasArrow, getTreeIdAndLvlOfRow } from '../feature-tree/handlers';
import { getAlignment } from '../renders/formatCell/getAlignment';
import { RenderCellGlide } from '../renders/renderCellGlide';
import { RenderEditCell } from '../renders/renderEditCell';
import { Canvas, CanvasEvent } from '../TableGlideInstance';
import { ColumnConfig, ObjectForExtending } from '../types';
import { ColumnConfigInternal } from '../types/column-config-internal.type';
import type { MergedCellsAlign } from '../types/merged-cells.type';
import { TableConfig } from '../types/table-config.type';
import { calculateMinColumnWidth } from '../utils';
import { renderFilterSortHeader } from '../widgets/filter-sort-header';
import { renderHeaderWithHandle } from '../widgets/header-drag-handle';
import { createLazyRowSpan } from './createLazyRowSpan';
import { createMergeByValueRowSpan } from './createMergeByValueRowSpan';
import { createMergedRegionsResolver } from './createMergedRegionsResolver';
import {
  getOwnRenderCellByKey,
  getSubRowHasOwnRenderCell,
} from './getOwnRenderCellByKey';
import { resolveMergedView } from './resolveMergedView';

export const useColumns = <
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  columnConfig,
  tableConfig,
  dragConfig,
  selectingRowsIsActive,
  isLoadingTable,
  pinnedCols,
  hiddenCols,
  reorderIsActive,
  reorderInHeaderIsActive,
  showRowInstruments,
  keyText,
  tableConfigKeyTextBoolean,
  colsWithKeyTextMap,
  editModeEnabled,
  tablePopoverValue,
  onUnpinColumn,
  getColumnPinningDisabled,
  rowsRef,
  allRowsMapRef,
  rowSize,
}: {
  columnConfig: readonly (ColumnConfig<RowType, SummaryRowType> & {
    [COLUMN_GROUPS_SYMBOL]?: readonly string[];
  })[];
  dragConfig?: HeaderDragConfig;
  tableConfig: TableConfig<
    RowType,
    SummaryRowType,
    RowIdType,
    FilterStateType
    // SubRowType
  >;
  selectingRowsIsActive: boolean;
  isLoadingTable: boolean;
  pinnedCols: string[];
  hiddenCols: string[];
  reorderIsActive: boolean;
  reorderInHeaderIsActive: boolean;
  showRowInstruments: boolean;
  keyText: KeyText;
  tableConfigKeyTextBoolean: boolean;
  colsWithKeyTextMap: KeyTextMap;
  editModeEnabled: boolean;
  /**
   * Значение контекста поповера для создан. onOpenFilter callback
   */
  tablePopoverValue: TablePopoverContextValue;
  /** Открепление колонки по клику на пин-иконку в шапке. */
  onUnpinColumn: (key: string) => void;
  /** Закрепление колонки менять нельзя (disablePinning с учётом пар key/text). */
  getColumnPinningDisabled: (key: string) => boolean;
  rowsRef: React.MutableRefObject<readonly RowType[]>;
  allRowsMapRef: React.MutableRefObject<Map<
    string | number,
    AllRowsMapEntry<RowType>
  > | null>;
  rowSize: SIZE;
}) => {
  type ColumnX = ColumnConfigInternal<RowType, SummaryRowType>;
  const getColumnIsService = (
    column: ColumnConfig<RowType, SummaryRowType> | ColumnX,
  ) => 'isServiceColumn' in column && column.isServiceColumn === true;

  // -------------- onOpenFilter callback -----------------
  // Берём только open, он не меняется. Весь контекст меняется при каждом
  // открытии окна, а от onOpenFilter зависят колонки: их смена перерисовала
  // бы всю таблицу.
  const { open: openTablePopover } = tablePopoverValue;
  const onOpenFilter = useCallback(
    (
      columnConfig: ColumnConfig<RowType, SummaryRowType>,
      event: CanvasEvent,
    ) => {
      openTablePopover({
        ...getFilterAnchor(event),
        contentType: 'filter',
        contentData: {
          columnConfig,
        },
        // Передаем ID колонки для отслеживания ресайза
        sourceKey: columnConfig.key,
      });
    },
    [openTablePopover],
  );

  const hasHeaderDrag = !!dragConfig;
  const tableConfigFiltering = !!tableConfig.filtering;
  // Шапка читает настройки при отрисовке; новый литерал filtering не меняет колонки Glide.
  const filteringRef = useRef(tableConfig.filtering);
  filteringRef.current = tableConfig.filtering;
  const tableConfigSorting = !!tableConfig.sorting;
  const emptyCellPlaceholder = tableConfig.editing?.emptyCellPlaceholder;
  const tableConfigEditing = editModeEnabled;

  const tableConfigRowsGroupingBoolean = !!tableConfig.rowsGrouping;

  const tableConfigSubRows = !!tableConfig.subRows;
  // FIXME
  // Перед включением панели деталей: currIndex и indexZeroColKey в сборке
  // столбцов считаются по всем столбцам, включая скрытые, и colSpan панели
  // начнёт их учитывать. Их нужно будет брать из видимых столбцов.
  const tableConfigRowDetailBoolean = false; // !!tableConfig.rowDetailPanel;

  const groupedCols = (tableConfig.rowsGrouping ?? {})?.groupByState?.[0];
  // Вид со слиянием (группировка или subRows): блоки по уровням рисует
  // внутреннее объединение по ключу пути, а колонки остаются на своих местах.
  const mergedView = resolveMergedView(tableConfig);
  const rowsGroupingMergedView = mergedView?.kind === 'grouping';
  const mergedKeys = mergedView?.keys;
  const anyMergedView = mergedView !== null;
  // Создание колонки с нумерацией строк
  const rowMarkersIsActive = !!tableConfig.rowMarkers;
  const rowMarkerStartIndex = tableConfig.rowMarkers?.startIndex ?? 1;

  // Столбец-индикатор ошибок строки: появляется вместе с режимом правки,
  // если задан editing.rowErrors (без indicatorColumn: false).
  const rowErrorsConfig = normalizeRowErrorsConfig(
    tableConfig.editing?.rowErrors,
  );
  const rowErrorsIsActive =
    editModeEnabled &&
    !!rowErrorsConfig &&
    rowErrorsConfig.indicatorColumn !== false;
  const rowErrorsTooltipExternal = rowErrorsConfig?.tooltip;

  const {
    onColumnsReorder,
    setColumnsOrder,
    columnsOrder,
    getDefaultColumnsOrder,
    getResetColumnsOrder,
  } = useColumnOrder({
    externalOrder: !!dragConfig?.onDrop,
    preservePairPosition: !!dragConfig,
    reorderIsActive,
    tableConfigColumnsControl: tableConfig.columnsControl,
    columnConfig,
    rowMarkersIsActive,
    selectingRowsIsActive,
    rowErrorsIsActive,
    rowsGroupingIsActive: tableConfigRowsGroupingBoolean,
    showRowInstruments,
    tableConfigKeyTextBoolean,
    keyText,
    colsWithKeyTextMap,
    pinnedCols,
  });

  const { keyNames, headerColumns } = useMemo(() => {
    if (!hasHeaderDrag || !tableConfigKeyTextBoolean)
      return { headerColumns: columnConfig };
    const names = new Map<string, unknown>();
    const columns: ColumnConfig<RowType, SummaryRowType>[] = [];
    for (const col of columnConfig) {
      columns.push(col);
      if (!col.keyText) continue;
      const keyCol =
        typeof col.keyText === 'function'
          ? col.keyText({ keyText })
          : col.keyText;
      names.set(keyCol.key, keyCol.name);
      columns.push(keyCol);
    }
    return { keyNames: names, headerColumns: columns };
  }, [columnConfig, hasHeaderDrag, tableConfigKeyTextBoolean, keyText]);

  const { stickyColumns } = tableConfig;
  const stickyArray = useStableColumnKeys(
    typeof stickyColumns === 'function' ? undefined : stickyColumns,
  );
  const sticky =
    typeof stickyColumns === 'function' ? stickyColumns : stickyArray;
  const stickyKeys = useMemo(() => {
    if (!hasHeaderDrag || !sticky) return undefined;
    // Учитываем только ключи колонок, даже если в массив попал ключ группы.
    const selected = typeof sticky === 'function' ? sticky : new Set(sticky);
    const keys: string[] = [];
    for (const col of headerColumns) {
      if (
        typeof selected === 'function' ? selected(col) : selected.has(col.key)
      )
        keys.push(col.key);
    }
    return keys;
  }, [hasHeaderDrag, headerColumns, sticky]);
  // Новый предикат может вернуть те же ключи. Для шапки и Glide важен результат.
  const stickyHeaderKeys = useStableColumnKeys(stickyKeys);
  // В режиме дерева исходные поля заменяются одной служебной колонкой
  // до раскрытия пар. В merged исходные колонки остаются на экране.
  const hiddenHeaderKeys = useMemo(() => {
    if (!hasHeaderDrag || rowsGroupingMergedView || !groupedCols?.length)
      return hiddenCols;
    const removed = new Set(hiddenCols);
    const grouped = new Set(groupedCols);
    for (const { key } of columnConfig) {
      if (!grouped.has(key)) continue;
      removed.add(key);
      const pair = colsWithKeyTextMap.get(key);
      if (pair) removed.add(pair.keyKey);
    }
    return [...removed];
  }, [
    hasHeaderDrag,
    rowsGroupingMergedView,
    groupedCols,
    columnConfig,
    hiddenCols,
    colsWithKeyTextMap,
  ]);
  const { loadingOverlay } = tableConfig;
  const overlayActive =
    loadingOverlay?.active ?? loadingOverlay?.mode === 'cover';
  const headerDrag = useHeaderDrag({
    columns: columnConfig,
    config: dragConfig,
    order: columnsOrder,
    setOrder: setColumnsOrder,
    pairs: colsWithKeyTextMap,
    pinned: pinnedCols,
    loading: isLoadingTable || overlayActive,
    sticky: stickyHeaderKeys,
    hidden: hiddenHeaderKeys,
    keyText,
    keyNames,
    onReorderingHeader: tableConfig.columnsControl?.onReorderingHeader,
  });
  const canDragHeader = headerDrag.experimental?.headerDrag?.canDrag;
  // Итоговый порядок ключей колонок (после перестановки, закрепления и скрытия).
  // Нужен, чтобы во время отрисовки перевести объединения, заданные снаружи, в
  // индексы. Обновляется ниже, после reorderedColumns.
  const renderColKeysRef = useRef<readonly string[]>([]);
  const allColumns = useMemo((): readonly ColumnX[] => {
    const colsAfterRowsGroupingCheck = getColsAfterRowsGrouping({
      rowsGroupingIsActiveInConfig: tableConfigRowsGroupingBoolean,
      groupByArr: groupedCols ?? [],
      columnConfig,
      tableConfigGroupedColumnProps:
        tableConfig.rowsGrouping?.groupedColumnProps,
      pinnedCols,
      mergedView: rowsGroupingMergedView,
    });
    const ownRenderCellByKey = getOwnRenderCellByKey(
      columnConfig,
      tableConfig.rowsGrouping?.groupedColumnProps?.renderCell,
    );
    // Группировка вернула новые колонки со своей отрисовкой.
    const columnsRegrouped = colsAfterRowsGroupingCheck !== columnConfig;

    const checkboxColumn = selectingRowsIsActive
      ? (createCheckboxColumn({
          rowSize,
        }) as ColumnX)
      : null;

    // Тултип индикатора: своя функция потребителя, иначе «Ошибок в строке: N»
    // для поячеечных ошибок и без тултипа для ошибки всей строки.
    const getRowErrorsTooltip: GetRowErrorsTooltip = (row, rowErrors) => {
      if (rowErrorsTooltipExternal) {
        const { lvl } = getTreeIdAndLvlOfRow(row as RowType);
        return rowErrorsTooltipExternal({
          row: hideRowServiceKeysHandler(row as RowType),
          treeLevel: lvl,
          ...rowErrors,
        });
      }
      return rowErrors.isErrorRow
        ? null
        : `${ROW_ERRORS_TOOLTIP_DEFAULT_TEXT}: ${rowErrors.errorCellsCount}`;
    };
    const rowErrorsColumn = rowErrorsIsActive
      ? (createRowErrorsColumn({
          rowSize,
          getTooltip: getRowErrorsTooltip,
        }) as ColumnX)
      : null;

    const rowMarkerColumn = rowMarkersIsActive
      ? (createRowMarkerColumn({
          startIndex: rowMarkerStartIndex,
          width: tableConfig.rowMarkers?.width,
          size: tableConfig.rowMarkers?.size,
          rowsRef,
          rowSize,
          // Группировка со слиянием: по умолчанию нумеруем строки номером
          // группы верхнего уровня. Свой getRowMarker имеет приоритет.
          getRowMarker:
            tableConfig.rowMarkers?.getRowMarker ??
            (anyMergedView && mergedKeys
              ? createTopGroupOrdinalGetter(mergedKeys[0] as string, rowsRef)
              : undefined),
          allRowsMapRef,
          rowKeyGetter: tableConfig.subRows?.rowKeyGetter,
        }) as ColumnX)
      : null;
    const colsAfterSelectingCheck = [
      ...(rowMarkersIsActive ? [rowMarkerColumn as ColumnX] : []),
      ...(selectingRowsIsActive ? [checkboxColumn as ColumnX] : []),
      ...(rowErrorsColumn ? [rowErrorsColumn] : []),
      ...(showRowInstruments ? [RowIColumn as ColumnX] : []),
      ...colsAfterRowsGroupingCheck,
    ];

    const colsAfterKeyTextCheck = tableConfigKeyTextBoolean
      ? getColsWithKeyText(colsAfterSelectingCheck, keyText, hasHeaderDrag)
      : colsAfterSelectingCheck;

    const pinnedColsSet = new Set(pinnedCols);

    // mergeCells.mergeByCellValues: для каждой колонки — функция, дающая значение
    // ячейки. По нему автоматически объединяются соседние строки с одинаковым
    // значением (см. createMergeByValueRowSpan).
    const mergeByValue = new Map<string, (row: RowType) => unknown>();
    (tableConfig.mergeCells?.mergeByCellValues ?? []).forEach((item) => {
      if (typeof item === 'string') {
        mergeByValue.set(item, (row) => (row as ObjectForExtending)[item]);
      } else {
        mergeByValue.set(item.colKey, item.value);
      }
    });

    // Группировка со слиянием: каждый уровень объединяется по ключу пути (блок
    // роли обрывается на границе отдела), а служебные колонки (нумерация,
    // чекбокс) объединяются по верхнему уровню. Эти записи важнее пользовательских.
    // Столбец ошибок не сливаем: индикатор относится к конкретной строке.
    if (anyMergedView && mergedKeys) {
      mergedKeys.forEach((colKey, depth) => {
        mergeByValue.set(
          colKey,
          createGroupPathValue<RowType>(mergedKeys, depth),
        );
      });
      const topValue = createGroupPathValue<RowType>(mergedKeys, 0);
      mergeByValue.set(ROW_MARKER_COLUMN_KEY, topValue);
      mergeByValue.set(CHECKBOX_COLUMN_KEY, topValue);
    }

    // mergeCells.mergedCellsRegions: список блоков, заданных снаружи (ключи строк
    // и колонок). Resolver сам считает colSpan/rowSpan, беря итоговый порядок
    // колонок из renderColKeysRef (устойчив к перестановке, закреплению, скрытию).
    const mergedRegions = tableConfig.mergeCells?.mergedCellsRegions;
    const mergeRowKeyGetter = tableConfig.mergeCells?.rowKeyGetter;
    const regionsResolver =
      mergedRegions && mergedRegions.length > 0 && mergeRowKeyGetter
        ? createMergedRegionsResolver(
            mergedRegions,
            renderColKeysRef,
            rowsRef,
            mergeRowKeyGetter,
          )
        : null;

    // Кэш очищенной строки для проверок ошибок. Обход ошибок идёт по строке
    // через все колонки с правилом подряд, поэтому одной записи достаточно:
    // строка клонируется один раз на строку, а не на каждую колонку.
    let errorRowCacheSource: RowType | undefined;
    let errorRowCacheValue: { lvl: number; clearRow: RowType } | undefined;
    const getErrorRowContext = (row: RowType) => {
      if (errorRowCacheSource !== row || !errorRowCacheValue) {
        errorRowCacheSource = row;
        errorRowCacheValue = {
          lvl: getTreeIdAndLvlOfRow(row).lvl,
          clearRow: hideRowServiceKeysHandler(row),
        };
      }
      return errorRowCacheValue;
    };

    return colsAfterKeyTextCheck.map((el, currIndex, arr) => {
      const columnIsPinned = pinnedColsSet.has(el.key);
      const showDragHandle =
        !columnIsPinned && canDragHeader?.(el.key) === true;

      const indexZeroColKey = arr[0]?.key;

      const reorderForColIsActive =
        (reorderInHeaderIsActive || showDragHandle) &&
        !getColumnIsService(el) &&
        !(el.key === KEY_GROUPED_COL) &&
        !(el.key === ROW_MARKER_COLUMN_KEY);

      const subRowIsActiveAndColumnWithArrow =
        tableConfigSubRows &&
        getHasArrow(el.subRow?.isColumnWithArrow, keyText);

      // Группировка со слиянием: по группирующим колонкам сортировать нельзя
      // (как в дереве, где их убирают из сортируемых). Включается пропом. В шапке
      // такую колонку показываем без sortingType, чтобы не рисовалась стрелка.
      const stripGroupColumnSort =
        rowsGroupingMergedView &&
        !!tableConfig.rowsGrouping?.disableGroupColumnsSort &&
        !!groupedCols?.includes(el.key);
      const elHeader = stripGroupColumnSort
        ? { ...el, sortingType: undefined }
        : el;

      const isHaveFiltering = !!el.filtering;
      const isHaveSorting = !stripGroupColumnSort && !!el.sortingType;

      const editable: ColumnX['editable'] = (row) => {
        if (groupedCols?.length && !rowsGroupingMergedView && isGroupRow(row)) {
          return false;
        }

        if (isServiceEditableColumn(el)) {
          return true;
        }

        if (!tableConfigEditing || isLoadingTable) {
          return false;
        }

        if (tableConfigRowDetailBoolean && isDetailPanelRow(row)) {
          // TODO  режим редактирования detailPanel  - выключен и убран из типов, если будет потребность, нужно доработать
          // return isEditableDetailPanel(row);
          return false;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((row as any)?.[SKELETON_ROW_KEY]) {
          return false;
        }

        const tableConfigSubrowsActivated = tableConfigSubRows;

        const rowEditable = tableConfig?.editing?.rowEditable;

        const elEditing = el.editingCell;

        // если  subRow НЕ активированы, то смотрим только на конфиг родительской строки
        if (!tableConfigSubrowsActivated) {
          return isEditableCell(elEditing, row, rowEditable);
        }
        const { lvl } = getTreeIdAndLvlOfRow(row);

        // если lvl === 0, то смотрим только на конфиг родительской строки
        if (lvl === 0) {
          return isEditableCell(elEditing, row, rowEditable);
        }

        // если lvl !== 0, то смотрим только на конфиг дочерних строк
        const subRowEditing = el.subRow?.editingCell;
        return isEditableCell(subRowEditing, row, rowEditable);
      };

      let renderHeaderCell: typeof el.renderHeaderCell;
      (() => {
        if (el.key === CHECKBOX_COLUMN_KEY) {
          renderHeaderCell = el.renderHeaderCell;
          return;
        }
        if (el.key === ROW_MARKER_COLUMN_KEY) {
          renderHeaderCell = el.renderHeaderCell;
          return;
        }
        if (el.key === ROW_ERRORS_COLUMN_KEY) {
          renderHeaderCell = el.renderHeaderCell;
          return;
        }
        if (el.key === ROW_I_COLUMN_KEY) {
          renderHeaderCell = el.renderHeaderCell;
          return;
        }

        const customHeader = el.renderHeaderCell;
        if (customHeader) {
          renderHeaderCell =
            showDragHandle && reorderForColIsActive
              ? (props) =>
                  renderHeaderWithHandle(
                    customHeader(props),
                    props.theme.rowSize,
                    props.theme.cellHorizontalPadding,
                    props.theme.textHeader,
                  )
              : customHeader;
          return;
        }

        if (
          (!tableConfigFiltering &&
            !tableConfigSorting &&
            !reorderInHeaderIsActive &&
            !showDragHandle &&
            !columnIsPinned &&
            !subRowIsActiveAndColumnWithArrow) ||
          (!el.filtering &&
            !elHeader.sortingType &&
            !reorderInHeaderIsActive &&
            !showDragHandle &&
            !columnIsPinned &&
            !subRowIsActiveAndColumnWithArrow)
        ) {
          if (typeof el.name === 'string') {
            // обработается glide-ом правильно
            return;
          }

          renderHeaderCell = ({ theme }) => (
            <Canvas.Container
              padding={{
                left: theme.cellHorizontalPadding,
                right: theme.cellHorizontalPadding,
              }}
              style={{ width: '100%' }}
              alignItems="center"
            >
              {el.name}
            </Canvas.Container>
          );
          return;
        }

        renderHeaderCell = (p) =>
          renderFilterSortHeader({
            columnConfig: elHeader,
            tableConfigSorting,
            tableConfigFiltering,
            compactReset:
              filteringRef.current?.chipPresentation !== 'legacy' &&
              elHeader.filtering
                ? getCompactFilterReset(
                    getFilterColumnKey(elHeader),
                    elHeader,
                    filteringRef.current,
                  )
                : undefined,
            columnIsPinned,
            columnPinningDisabled: getColumnPinningDisabled(el.key),
            reorderInHeaderIsActive: reorderForColIsActive,
            subRowIsActiveAndColumnWithArrow,
            renderHeaderCellProps: p,
            onOpenFilter,
            onUnpinColumn,
          });
      })();

      const renderCell: typeof el.renderCell = (renderCellProps) =>
        RenderCellGlide<FilterStateType, RowIdType, RowType, SummaryRowType>({
          renderCellProps,
          column: el,
          tableConfigSubRows: tableConfig.subRows,
          // FIXME
          tableConfigRowDetailPanel: undefined, // tableConfig.rowDetailPanel,
          // currIndex,
          // indexZeroColKey,
          keyText,
          emptyCellPlaceholder,
          editModeEnabled: editable(renderCellProps.row),
        });

      // isErrorCell навешиваем только в режиме правки и только на колонки с
      // правилом ошибки: колонка с этой функцией участвует в обходе строк при
      // пересчёте error-регионов и сводки по строкам.
      const errorValueLvl0 = el.editingCell?.error?.value;
      const errorValueSub = el.subRow?.editingCell?.error?.value;
      const isErrorCell: ColumnX['isErrorCell'] =
        !tableConfigEditing ||
        isLoadingTable ||
        getColumnIsService(el) ||
        (!errorValueLvl0 && !errorValueSub)
          ? undefined
          : (row) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              if ((row as any)?.[SKELETON_ROW_KEY]) {
                return false;
              }

              const { lvl, clearRow } = getErrorRowContext(row);

              return !!(lvl === 0
                ? errorValueLvl0?.(clearRow, lvl)
                : errorValueSub?.(clearRow, lvl));
            };

      // Тултип ошибки вызывается только при наведении на ячейку с ошибкой
      // (см. useItemHoveredHandler), поэтому вешаем его лишь когда он задан
      // хотя бы для одного уровня.
      const errorTooltipLvl0 = el.editingCell?.error?.tooltip;
      const errorTooltipSub = el.subRow?.editingCell?.error?.tooltip;
      const errorCellTooltip: ColumnX['errorCellTooltip'] =
        !isErrorCell || (!errorTooltipLvl0 && !errorTooltipSub)
          ? undefined
          : (row) => {
              const { lvl, clearRow } = getErrorRowContext(row);

              return lvl === 0
                ? errorTooltipLvl0?.(clearRow, lvl)
                : errorTooltipSub?.(clearRow, lvl);
            };

      const renderEditCell: ColumnX['renderEditCell'] = (() => {
        if (isServiceEditableColumn(el)) {
          return el.renderEditCell;
        }

        if (!tableConfigEditing || isLoadingTable) {
          return undefined;
        }

        return (renderEditCellProps) => (
          <RenderEditCell
            emptyCellPlaceholder={emptyCellPlaceholder}
            editingCellInfo={renderEditCellProps}
            column={el}
            tableConfigSubRows={tableConfig.subRows}
            tableConfigRowDetailPanel={undefined}
            currIndex={currIndex}
            indexZeroColKey={indexZeroColKey}
            keyText={keyText}
          />
        );
      })();
      // && el.resizable - теперь нет точечной настройки для колонки
      const resizable = getColumnIsService(el)
        ? false
        : tableConfig.resizableColumn;

      // Объединение ячеек тела задаётся только через tableConfig.mergeCells.
      // Приоритет: mergedCellsRegions, затем mergeByCellValues, затем lazyRowSpan. Задавать
      // colSpan/rowSpan прямо на колонке внешний API больше не даёт (см.
      // DefaultOmittedKeys). Resolver вешаем на все колонки региона: какая из них
      // верхняя-левая ячейка блока, он определяет во время отрисовки.
      const isRegionCol = regionsResolver?.regionCols.has(el.key) ?? false;
      const mergeByValueOf = mergeByValue.get(el.key);

      let colSpan;
      let rowSpan;
      if (isRegionCol && regionsResolver) {
        colSpan = regionsResolver.colSpan(el.key);
        rowSpan = regionsResolver.rowSpan(el.key);
      } else {
        // colSpan задаёт только служебная detail-panel (снаружи columnColSpan
        // нет); rowSpan — из mergeByCellValues, иначе из lazyRowSpan.
        colSpan = tableConfigRowDetailBoolean
          ? getDetailPanelColSpanFunc<RowType, SummaryRowType>({
              indexZeroColKey,
              currIndex,
              arr,
              columnColSpan: undefined,
            })
          : undefined;
        const lazyRowSpan = tableConfig.mergeCells?.lazyRowSpan;
        if (mergeByValueOf) {
          rowSpan = createMergeByValueRowSpan(mergeByValueOf, rowsRef);
        } else if (lazyRowSpan && !getColumnIsService(el)) {
          rowSpan = createLazyRowSpan(lazyRowSpan, el.key, rowsRef);
        }
      }

      // Выравнивание контента в блоках. Приоритет: сначала регион, потом колонка,
      // потом значение по умолчанию.
      const mergedViewAlign =
        anyMergedView &&
        (mergedKeys?.includes(el.key) || getColumnIsService(el))
          ? mergedView?.kind === 'grouping'
            ? tableConfig.rowsGrouping?.mergedCellsAlign
            : undefined
          : undefined;
      const columnAlign =
        el.mergedCellsAlign ??
        mergedViewAlign ??
        tableConfig.mergeCells?.mergedCellsAlign;
      // Выравнивание колонки может быть функцией по данным строки — вычисляем из
      // неё конкретное значение для ячейки (для верхней-левой ячейки блока).
      const resolveColumnAlign = (
        cellInfo: CellInfo<RowType, SummaryRowType>,
      ): MergedCellsAlign | undefined =>
        typeof columnAlign === 'function'
          ? columnAlign(cellInfo.row)
          : columnAlign;

      let spanAlign: ColumnX['spanAlign'];
      if (isRegionCol && regionsResolver) {
        const regionAlignOf = regionsResolver.align(el.key);
        spanAlign = columnAlign
          ? (cellInfo: CellInfo<RowType, SummaryRowType>) =>
              regionAlignOf(cellInfo) ?? resolveColumnAlign(cellInfo)
          : regionAlignOf;
      } else if (rowSpan !== undefined) {
        spanAlign =
          typeof columnAlign === 'function' ? resolveColumnAlign : columnAlign;
      }
      // Строка без пары в колонке, объединённой по значениям, для таблицы не блок,
      // но по горизонтали встаёт как блоки колонки. Выравнивание функцией по строке
      // сюда не попадает.
      const singleRowHorizontal =
        mergeByValueOf &&
        !isRegionCol &&
        !getColumnIsService(el) &&
        typeof columnAlign === 'object'
          ? columnAlign.horizontal
          : undefined;

      const userThemeOverride = el.themeOverride;
      const columnThemeOverride = userThemeOverride
        ? (cellInfo: Parameters<typeof userThemeOverride>[0]) => {
            const { lvl } = getTreeIdAndLvlOfRow(cellInfo.row);
            return userThemeOverride(cellInfo, lvl);
          }
        : undefined;

      return {
        ...el,
        // useSortedRows смотрит на sortingType — убираем его у группирующих
        // колонок, чтобы вид со слиянием по ним не сортировался (как в дереве).
        ...(stripGroupColumnSort && { sortingType: undefined }),
        contentAlign: singleRowHorizontal ?? getAlignment(el.contentFormat),
        renderHeaderCell,
        columnThemeOverride,
        // Минимальная ширина колонки: чтобы в шапке всегда помещались иконки,
        // буква названия с многоточием и кнопки.
        //
        // Подробнее: берём большее из minWidth колонки и автоматического
        // минимума по содержимому шапки. Свой minWidth может только поднять
        // границу, но не опустить её ниже автоматической. У служебных колонок
        // шапка пустая, их ширина задана точно: автоминимум к ним не
        // применяем, иначе minWidth станет больше maxWidth и колонка с
        // фиксированной шириной (чекбокс, индикатор ошибок) перестанет
        // распознаваться как нересайзная.
        minWidth: getColumnIsService(el)
          ? el.minWidth
          : Math.max(
              el.minWidth ?? 0,
              calculateMinColumnWidth({
                rowSize,
                isHaveFiltering,
                isHaveSorting,
                columnIsPinned,
                subRowIsActiveAndColumnWithArrow,
                reorderForColIsActive,
              }),
            ),
        ...(el.maxAutoWidth !== undefined && {
          maxAutoWidth: el.maxAutoWidth,
        }),

        renderCell,
        hasOwnRenderCell:
          ownRenderCellByKey.get(el.key) ?? el.renderCell !== undefined,
        subRowHasOwnRenderCell: getSubRowHasOwnRenderCell({
          columnsRegrouped,
          ownRenderCellByKey,
          key: el.key,
          renderSubRowCell: el.subRow?.renderSubRowCell,
        }),
        editable,
        isErrorCell,
        errorCellTooltip,
        renderEditCell,
        resizable,
        draggable: reorderInHeaderIsActive && reorderForColIsActive,
        // TODO
        // cellClass,
        ...(columnIsPinned && { frozen: true }),
        ...(colSpan && { colSpan }),
        ...(rowSpan && { rowSpan }),
        ...(spanAlign && { spanAlign }),
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    columnConfig,
    tableConfig.resizableColumn,
    // mergeCells: в зависимости берём отдельно ссылки на массивы. rowKeyGetter
    // сюда намеренно не входит — это стабильная функция (см. JSDoc в table-config).
    tableConfig.mergeCells?.mergeByCellValues,
    tableConfig.mergeCells?.mergedCellsRegions,
    tableConfig.mergeCells?.lazyRowSpan,

    selectingRowsIsActive,
    rowMarkerStartIndex,
    rowErrorsIsActive,
    rowErrorsTooltipExternal,
    isLoadingTable,
    /* tableConfig.subRows, - убрал, чтобы убрать перерендеры.
         Заменил на boolean - tableConfigSubRows.
         в целом любая версия данного пропса (при разных рендерах) должна оставаться равной любой другой версии.
         */
    tableConfigSubRows,
    emptyCellPlaceholder,
    tableConfigEditing,
    tableConfigFiltering,
    tableConfigSorting,
    tableConfigRowDetailBoolean,
    tableConfigRowsGroupingBoolean,
    rowsGroupingMergedView,
    mergedKeys,
    anyMergedView,
    tableConfig.rowsGrouping?.disableGroupColumnsSort,
    reorderInHeaderIsActive,
    canDragHeader,
    hasHeaderDrag,
    groupedCols,
    pinnedCols,
    showRowInstruments,
    keyText,
    tableConfigKeyTextBoolean,
    onOpenFilter,
    onUnpinColumn,
    getColumnPinningDisabled,
    rowSize,
  ]);

  // Скрытие только отфильтровывает готовые столбцы: объекты остаются прежними,
  // и смена скрытых не пересобирает столбцы и не пересортировывает строки.
  const columns = useMemo(() => {
    if (!hiddenCols.length) return allColumns;
    const hiddenColsSet = new Set(hiddenCols);
    return allColumns.filter((c) => !hiddenColsSet.has(c.key));
  }, [allColumns, hiddenCols]);

  const reorderedColumns = useOrderedColumns(
    columns,
    columnsOrder,
    reorderIsActive,
  );

  // Итоговый видимый порядок ключей колонок — по нему во время отрисовки
  // переводятся объединения, заданные снаружи (createMergedRegionsResolver
  // сравнивает ref по ссылке). Оборачиваем в useMemo: ссылка на массив меняется
  // только при реальной смене порядка колонок, иначе кэш resolver пересобирался
  // бы на каждый перерендер (наведение, выделение). Закреплённые колонки glide
  // сдвигает в начало (columnsGlide в TableGlideInstance) — повторяем этот
  // порядок здесь, иначе при закреплении ширина блока считается по старым
  // индексам и объединение вылезает за массив колонок.
  const displayedColumns = useMemo(
    () => frozenFirst(reorderedColumns, (c) => !!c.frozen),
    [reorderedColumns],
  );
  const renderColKeys = useMemo(
    () => displayedColumns.map((column) => column.key),
    [displayedColumns],
  );
  renderColKeysRef.current = renderColKeys;

  return {
    headerDrag,
    // Проверяем предикат на исходном описании один раз. После вычисления
    // minWidth и рендереров он мог бы вернуть другой ответ для той же колонки.
    stickyColumnsConfig:
      hasHeaderDrag && typeof sticky === 'function' ? stickyHeaderKeys : sticky,
    columns,
    reorderedColumns,
    displayedColumns,
    renderColKeys,
    columnsOrder,
    getDefaultColumnsOrder,
    getResetColumnsOrder,
    setColumnsOrder,
    onColumnsReorder,
  };
};
