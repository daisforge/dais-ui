import { mergeRefs } from '@ui-kit/utils';
import {
  Suspense,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  EMPTY_SELECTION,
  sameSelection,
} from '../TableGlide/hooks/selection/gridSelection';
import {
  isUnpagedSort,
  queryChanged,
} from '../TableGlide/hooks/selection/resolveSelectionForView';
import type {
  OverlaySelectionSnapshot,
  SelectionSnapshot,
} from '../TableGlide/hooks/selection/selectionViewTypes';
import {
  ColumnGroupContext,
  ContextProviders,
  type HeaderContextValueTypeInstance,
  RefTableContainerContext,
  RefTableContext,
  RefTableGlobalContainerContext,
  TableResizeObserverProviderWrapper,
} from './contexts';
import { resolveBorders } from './feature-borders/resolveBorders';
import { useBorders } from './feature-borders/useBorders';
import { useClipboard, useFillHandle } from './feature-cell-transfer';
import {
  buildGroupPathByKey,
  useColumnsControl,
  useHiddenColumnsIndicator,
} from './feature-column-control';
import {
  adaptGroupHeaderHandler,
  useLastLvlColumnConfig,
} from './feature-columns-grouping';
import { useContentStateOverlay } from './feature-content-state/useContentStateOverlay';
import { useCloseContextMenuOnRegionChange } from './feature-context-menu';
import { CellReadOnlyEditor, getEditingEnabledState } from './feature-edit';
import { FilterListBlock } from './feature-filtering';
import { useFullScreenState } from './feature-full-screen/useFullScreenState';
import { HeaderMoveDialog } from './feature-header-drag/HeaderMoveDialog';
import {
  createHeaderModel,
  orderHeaderLeaves,
} from './feature-header-drag/model';
import { MoveStatus } from './feature-header-drag/styled';
import {
  HeaderPanelContext,
  useHeaderDrag,
} from './feature-header-drag/useHeaderDrag';
import { useInfinityScroll } from './feature-infinity-scroll/use-infinity-scroll';
import { useColsWithKeyTextMap, useKeyTextState } from './feature-key-text';
import {
  TablePopoverProvider,
  useClosePopoverOnRegionChange,
  useTablePopoverState,
} from './feature-overlays';
import { useRowDetailPanel } from './feature-row-detail';
import { RowDetailHandlerContextProvider } from './feature-row-detail/ctx';
import {
  normalizeRowErrorsConfig,
  useRowErrorsGlideProps,
} from './feature-row-errors';
import { RowInstrumentsCtxProvider } from './feature-row-instruments';
import type { AllRowsMapEntry } from './feature-row-markers/types';
import { getDefuaultRowSize } from './feature-row-size';
import { getSelectionRowKey, useGroupedRows } from './feature-rows-grouping';
import { SelectingContextProvider } from './feature-select-row/selecting-contexts';
import { useCheckboxRowIndexes } from './feature-select-row/useCheckboxRowIndexes';
import { useSelectRow } from './feature-select-row/useSelectRow';
import { TableSidebar } from './feature-sidebar';
import { getCustomSidebarTabs } from './feature-sidebar/getCustomSidebarTabs';
import { useSortedRows } from './feature-sorting';
import { useTableTabsContext } from './feature-tabs';
import {
  flattenSubRowsToMergedLeaves,
  isMergedSubRowsView,
} from './feature-tree/mergedSubRows';
import { SIZE, tableClassNames } from './styles';
import {
  useColumns,
  useContextMenuValues,
  useContextsValues,
  useFilteredRows,
  useFlattenedRows,
  useInlineStyle,
  useIsLoadingTable,
  useOnRowsChange,
  usePrepareTableConfig,
  useRowHeight,
  useRowInstruments,
  useRowsWithSkeletonsOrNot,
  useSearchValues,
  useSidebarState,
  useTableCollapseValues,
} from './table-hooks';
import { useEditedCells } from './table-hooks/useEditedCells';
import { useLeftSidebarState } from './table-hooks/useLeftSidebarValues';
import { type DataEditorRef } from './TableGlideInstance/type';
import { ActiveViewModsType, ObjectForExtending, TableProps } from './types';
import { pasteOnlyKeysWithNotUndefinedValue } from './utils';
import { ControlBlockLazy, TableOrCardsUI } from './widgets';
import { ControlBlockWithoutResize } from './widgets/control-block';
import { ControlBlockStyled } from './widgets/control-block/styled';
import { useFeatureArray } from './widgets/control-block/use-feature-array';

const DISABLED_CELL_TRANSFER_CONFIG = { enabled: false };

export interface Props {
  direction: 'ltr' | 'rtl';
}

export function TableCanvas<
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  HeaderContextValueType extends ObjectForExtending,
  RowContextValueType extends ObjectForExtending,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>({
  tableConfig: tableConfigExternal = {},
  columnConfig: colsOrGroupColsConfig,
  rows,
  // topSummaryRows,
  bottomSummaryRows,
  headerContextValue,
  rowContextValue,
  refTable,
  refTableContainer: refTableContainerExternal, // внешний ref (может быть RefObject или callback)
}: TableProps<
  FilterStateType,
  RowIdType,
  HeaderContextValueType,
  RowContextValueType,
  RowType,
  SummaryRowType
>) {
  // ----------------------------------------------------------------
  const refTableGlobalContainer = useRef<HTMLDivElement | null>(null);
  // Внутренний ref (остаётся MutableRefObject)
  const refTableContainerInternal = useRef<HTMLDivElement | null>(null);
  // Объединяем refs (стабилизируем через useMemo)
  const refTableContainerCombined = useMemo(
    () => mergeRefs(refTableContainerInternal, refTableContainerExternal),
    [refTableContainerExternal],
  );

  const refTableX = useRef<DataEditorRef>(null);
  // Ref для передачи flattened rows в колонку row-markers.
  // Обходит циклическую зависимость: useColumns → useSortedRows -> ... -> useFlattenedRows.
  // renderCell в row-marker-column читает .current в момент рендера ячейки.
  const flattenedRowsRef = useRef<readonly RowType[]>([]);
  const allRowsMapRef = useRef<Map<
    string | number,
    AllRowsMapEntry<RowType>
  > | null>(null);

  // ------------------------------------------------  preparing TableConfig ------------------------------------------------
  const { tableConfig } = usePrepareTableConfig({
    tableConfigExternal,
    flattenedRowsRef,
  });
  // ------------------------------------------------  get last lvl of columnConfig ------------------------------------------------
  const columnConfigWithGroupsInfo = useLastLvlColumnConfig<
    RowType,
    SummaryRowType
  >(colsOrGroupColsConfig);
  const dragConfig = tableConfig.headerDrag;
  const externalDrop = !!dragConfig?.onDrop;
  const { columnConfig, columnsGroupingIsActive, allGroupsMap } =
    columnConfigWithGroupsInfo;
  const onGroupHeaderClicked = useMemo(
    () =>
      adaptGroupHeaderHandler(tableConfig.onGroupHeaderClicked, allGroupsMap),
    [tableConfig.onGroupHeaderClicked, allGroupsMap],
  );
  const onGroupHeaderContextMenu = useMemo(
    () =>
      adaptGroupHeaderHandler(
        tableConfig.onGroupHeaderContextMenu,
        allGroupsMap,
      ),
    [tableConfig.onGroupHeaderContextMenu, allGroupsMap],
  );

  // ------------------------------------------------  isLoadingTable ------------------------------------------------
  const { isLoadingTable, skeletonRowsCount } = useIsLoadingTable({
    tableConfig,
  });
  // ------------------------------------------------  fullScreen mode (поднят сюда для useGlideContainerPortal) --------
  const {
    state: [fullScreened, setFullScreened],
    fullScreenPortal,
  } = useFullScreenState(tableConfig.fullScreenEnabled);

  // ------------------------------------------------  infinityScroll ------------------------------------------------
  const {
    handleInfinityScrollRegionChange,
    infinityScrollHasMore,
    infinityScrollActiveInConfig,
    isHaveActiveInfinityScroll,
  } = useInfinityScroll({
    tableConfig,
    rows,
  });

  // ------------------------------------------------ pagination --------------------------------------------------------
  const { pagination } = tableConfig;
  const paginationActiveInConfig = !!pagination;
  const [paginationHeight, setPaginationHeight] = useState(0);
  // ------------------------------------------------ keyText -----------------------------------------
  const tableConfigKeyTextBoolean = !!tableConfig.keyText;
  const { keyText, setKeyText } = useKeyTextState(tableConfig.keyText);
  const colsWithKeyTextMap = useColsWithKeyTextMap({
    keyText,
    columnConfig,
    tableConfigKeyTextBoolean,
  });

  // ------------------------------------------------ rowInstruments -----------------------------------------
  const { showRowInstruments, setShowRowInstruments, getRowDropdownConfig } =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    useRowInstruments((tableConfig as any)?.rowInstruments);
  // ------------------------------------------------ selecting rows -----------------------------------------
  // В merged-виде subRows входные rows — это ДЕРЕВО (узлы-предки). Selecting и
  // summary (select-all) должны работать на ОТОБРАЖАЕМЫХ листьях (как в flat/
  // grouping), поэтому заранее разворачиваем дерево в листья для фичи выделения.
  const selectingRows = useMemo(() => {
    const sr = tableConfig?.subRows;
    if (isMergedSubRowsView(sr) && sr?.getSubRows && sr?.mergedColumns) {
      return flattenSubRowsToMergedLeaves(
        rows,
        sr.getSubRows,
        sr.mergedColumns,
      );
    }
    return rows;
  }, [rows, tableConfig?.subRows]);

  const {
    selectingRowsIsActive,
    setSelectingRowsIsActive,
    selectedRows,
    setSelectedRows,
    selectingRowConfig,
    flattenedRowsArrAndMap,
    isSelectingRowCounterVisible,
    setIsSelectingRowCounterVisible,
    isSelectingRowLabelVisible,
    setIsSelectingRowLabelVisible,
    controlBlock: selectRowDomMetadataControlBlock,
    sidebar: selectRowDomMetadataSidebar,
  } = useSelectRow({ tableConfig, rows: selectingRows });

  // ------------------------------------------------ columns control (pinning, hiding, reorderingConfig) -----------------------------------------
  const {
    columnsControlConfig,
    columnsControlEnable,
    reorderInHeaderIsActive,
    reorderIsActive,
    pinnedCols,
    setPinnedCols,
    hiddenCols,
    setHiddenCols,
    openControlModal,
    setOpenControlModal,
    onUnpinColumn,
    getColumnPinningDisabled,
  } = useColumnsControl({
    tableConfigColumnsControl:
      tableConfig.headerDrag && tableConfig.columnsControl
        ? {
            ...tableConfig.columnsControl,
            ...(externalDrop ||
            dragConfig?.resolveDrag ||
            dragConfig?.resolveTarget
              ? { reorderingAside: false }
              : {}),
            reorderingHeader: false,
          }
        : tableConfig.columnsControl,
    tableConfigKeyTextBoolean,
    colsWithKeyTextMap,
    columnsGroupingIsActive,
  });

  // ------------------------------------------------ editing -----------------------------------------
  const innerState = useState(
    !!tableConfig.editing && !!tableConfig?.editing?.defaultEnabled,
  );

  const [editModeEnabled, setEditModeEnabled] = getEditingEnabledState(
    tableConfig.editing?.enabled,
    innerState,
  );

  // Ошибки строки (рамка на всю строку, сводка для столбца-индикатора).
  const { isErrorRow, collectRowErrors } = useRowErrorsGlideProps({
    rowErrorsConfig: normalizeRowErrorsConfig(tableConfig.editing?.rowErrors),
    editModeEnabled: !!editModeEnabled,
    isLoadingTable,
  });

  // ------------------------------------------------ filter popover  -----------------------------------------
  const tablePopoverValue = useTablePopoverState();

  // Закрываем поповер фильтра при изменении региона (по оси X)
  const handlePopoverRegionChange =
    useClosePopoverOnRegionChange(tablePopoverValue);

  // ------------------------------------------------ rowSize -----------------------------------------

  /**
   * rowSize - в первую очередь влияет на padding ячеек  и  размеры инпутов, селектов и тд.
   *
   * Также в зависимости от rowSize - устанавливается размер высоты строк.
   * Но если передан tableConfig.rowHeight, tableConfig.rowHeight - будет приоритетнее
   *
   * Контролируемый режим: tableConfig.rowSize.state - размер хранит потребитель (переключатель вне таблицы).
   * */
  const innerRowSizeState = useState<SIZE>(() =>
    getDefuaultRowSize(tableConfig.rowSize),
  );
  const [rowSize, setRowSize] = tableConfig.rowSize?.state ?? innerRowSizeState;

  // ------------------------------------------------ columns reConfig -----------------------------------------
  const stickyHeaderKeys = useMemo(() => {
    const sticky = tableConfig.stickyColumns;
    if (!dragConfig || !sticky) return [];
    return columnConfig
      .filter((col) =>
        typeof sticky === 'function' ? sticky(col) : sticky.includes(col.key),
      )
      .map((col) => col.key);
  }, [columnConfig, tableConfig.stickyColumns, dragConfig]);
  const initialHeaderOrder = externalDrop
    ? undefined
    : (tableConfig.columnsControl?.orderDefault ??
      tableConfig.columnsControl?.orderForReset);
  const canDragHeader = useMemo(
    () =>
      !dragConfig || dragConfig.enabled === false
        ? undefined
        : createHeaderModel(
            orderHeaderLeaves(columnConfig, initialHeaderOrder),
            dragConfig,
            colsWithKeyTextMap,
            [...pinnedCols, ...stickyHeaderKeys],
          ).canDrag,
    [
      columnConfig,
      dragConfig,
      colsWithKeyTextMap,
      pinnedCols,
      stickyHeaderKeys,
      initialHeaderOrder,
    ],
  );
  const {
    columns,
    reorderedColumns,
    displayedColumns,
    renderColKeys,
    columnsOrder,
    getDefaultColumnsOrder,
    getResetColumnsOrder,
    setColumnsOrder,
    onColumnsReorder,
  } = useColumns({
    tableConfig,
    columnConfig,
    selectingRowsIsActive,
    isLoadingTable,
    pinnedCols,
    hiddenCols,
    reorderIsActive: dragConfig ? !externalDrop : reorderIsActive,
    reorderInHeaderIsActive,
    canDragHeader,
    showRowInstruments,
    keyText,
    tableConfigKeyTextBoolean,
    colsWithKeyTextMap,
    editModeEnabled,
    tablePopoverValue,
    onUnpinColumn,
    getColumnPinningDisabled,
    rowsRef: flattenedRowsRef,
    allRowsMapRef,
    rowSize,
  });

  const headerDrag = useHeaderDrag(
    columnConfig,
    dragConfig,
    columnsOrder,
    setColumnsOrder,
    colsWithKeyTextMap,
    pinnedCols,
    isLoadingTable,
    stickyHeaderKeys,
    hiddenCols,
  );
  // const { columnsWithParentGroups } = useGetAllLvlColumnsConfig(
  //   reorderedColumns,
  //   allColsFlattened,
  //   columnsGroupingIsActive
  // );

  // ------------------------------------------------ hidden columns indicator -----------------------------------------
  // Карта «ключ листа -> путь групп» по исходному дереву конфигурации: нужна для
  // высоты полосы индикатора в сгруппированной шапке.
  const groupPathByKey = useMemo(
    () => buildGroupPathByKey(colsOrGroupColsConfig),
    [colsOrGroupColsConfig],
  );

  const { hiddenColumnsIndicator, onHiddenColumnsIndicatorClicked } =
    useHiddenColumnsIndicator({
      enabled:
        !!columnsControlConfig.hiding &&
        (columnsControlConfig.hiddenColumnsIndicator ?? true),
      // columnsOrder пуст до первого эффекта useReorderDragable, на этот случай
      // берём полный порядок по умолчанию, иначе индикатор не считался бы.
      fullColumnsOrder: columnsOrder.length
        ? columnsOrder
        : getDefaultColumnsOrder(),
      hiddenCols,
      pinnedCols,
      setHiddenCols,
      renderColKeys,
      groupPathByKey,
      colsWithKeyTextMap,
      tableConfigKeyTextBoolean,
      onExpand: columnsControlConfig.onHiddenColumnsIndicatorExpand,
    });

  // ------------------------------------------------ borders -----------------------------------------
  // «Чистый» вид выключает линии сетки; явный tableConfig.borders сильнее.
  const appearanceVariant = tableConfig.appearance?.variant ?? 'default';
  const effectiveBorders = useMemo(
    () => resolveBorders(appearanceVariant, tableConfig.borders),
    [appearanceVariant, tableConfig.borders],
  );
  const {
    verticalBorder: bordersVerticalBorder,
    horizontalBorder: bordersHorizontalBorder,
    getCellBorder: bordersGetCellBorder,
  } = useBorders({
    borders: effectiveBorders,
    reorderedColumns,
    rowsRef: flattenedRowsRef,
  });

  // ------------------------------------------------ view type -----------------------------------------
  const view = tableConfig.view ?? { type: 'rows' };
  const [activeView, setActiveView] = useState<ActiveViewModsType>(() => {
    if (view.type === 'both-types') {
      return view.default ?? 'rows';
    }
    return view.type;
  });

  // ------------------------------------------------ summaryRowsIsActive -----------------------------------------
  const [summaryRowsIsActive, setSummaryRowsIsActive] = useState(
    !!tableConfig.summaryRows?.showDefault,
  );

  // ------------------------------------------------ searching ------------------------------------------------

  const searchContextVal = useSearchValues({ tableConfig });
  const {
    enabled: searchingActiveInConfig,
    searchQuery,
    internalLocalValue: searchQueryLocalValue,
    showSearchBlock,
    setShowSearchBlock,
    placeholder: placeholderSearchBlock,
    isManualSearching,
  } = searchContextVal;
  // ------------------------------------------------ contextMenu ------------------------------------------------
  const contextMenuCtxVal = useContextMenuValues({
    tableConfig,
    popover: tablePopoverValue,
  });

  // Закрываем контекстное меню при вертикальном скролле таблицы (по оси Y)
  const handleContextMenuRegionChange =
    useCloseContextMenuOnRegionChange(contextMenuCtxVal);

  // Композитный обработчик смены видимого региона: закрытие поповера (X),
  // закрытие контекстного меню (Y), подгрузка данных при infinity scroll и потребитель.
  const onVisibleRegionChangedExternal = tableConfig.onVisibleRegionChanged;
  const handleVisibleRegionChange = useCallback<
    NonNullable<typeof handlePopoverRegionChange>
  >(
    (...args) => {
      handlePopoverRegionChange(...args);
      handleContextMenuRegionChange(...args);
      if (isHaveActiveInfinityScroll) {
        handleInfinityScrollRegionChange(...args);
      }
      onVisibleRegionChangedExternal?.(...args);
    },
    [
      handlePopoverRegionChange,
      handleContextMenuRegionChange,
      handleInfinityScrollRegionChange,
      isHaveActiveInfinityScroll,
      onVisibleRegionChangedExternal,
    ],
  );

  // ------------------------------------------------ sidebars ------------------------------------------------
  const rightSidebarContextVal = useSidebarState({
    tableConfig,
    refTableContainer: refTableContainerInternal,
  });
  const leftSidebarContextVal = useLeftSidebarState(
    tableConfig.leftSidebarConfig,
    refTableContainerInternal,
  );
  const leftSidebarTabs = useMemo(
    () => getCustomSidebarTabs(tableConfig.leftSidebarConfig),
    [tableConfig.leftSidebarConfig],
  );
  const hasLeftSidebar =
    (tableConfig.leftSidebarConfig?.enabled ?? true) &&
    leftSidebarTabs.some((tab) => tab.showInSidebar);
  const hasBottomSheet =
    activeView === 'rows' &&
    !!tableConfig.bottomSheetConfig &&
    tableConfig.bottomSheetConfig.enabled !== false;

  // ------------------------------------------------ collapsing table ------------------------------------------------
  const tableCollapseContextVal = useTableCollapseValues({ tableConfig });

  // ------------------------------------------------ filtering ------------------------------------------------
  const {
    filters,
    setFilters,
    filteredRows,
    filtersAreVisible,
    clearedFiltersValue,
  } = useFilteredRows({
    rows,
    tableConfig,
    columnConfig,
    infinityScrollActiveInConfig,
    paginationActiveInConfig,
    searchingActiveInConfig,
    searchQuery,
    isManualSearching,
  });

  // ------------------------------------------------ sorting ------------------------------------------------
  const {
    sortColumns,
    setSortColumns,
    sortedRows,
    sortIsVisible,
    setSortIsVisible,
  } = useSortedRows({
    rows: filteredRows,
    columns,
    hiddenCols,
    tableConfig,
    infinityScrollActiveInConfig,
    paginationActiveInConfig,
  });

  // ------------------------------------------------ groupedRows ---------------------------------------------------
  const {
    groupedRows,
    groupedCols,
    setGroupedCols,
    rowsGroupingIsActiveInConfig,
    isRowsGroupingCounterVisible,
    setIsRowsGroupingCounterVisible,
    isRowsGroupingLabelVisible,
    setIsRowsGroupingLabelVisible,
  } = useGroupedRows({
    tableConfig,
    rows: sortedRows,
  });
  // ------------------------------------------------ treeView ---------------------------------------------------

  const {
    flattenedRows,
    expandedRowsIdsStateAndSetter,
    isExpandedAllRows,
    allRowsMap,
    toggleExpandAllButton,
  } = useFlattenedRows({
    rows: groupedRows as RowType[],
    tableConfig,
    groupedCols,
  });

  // Обновляем ref — renderCell в row-marker-column прочитает актуальные данные
  flattenedRowsRef.current = flattenedRows;
  allRowsMapRef.current = allRowsMap;

  const selectionHistory = useRef<SelectionSnapshot<RowType>>();
  const overlayRecordKey =
    tableConfig.editing?.rowKeyGetter ??
    tableConfig.selecting?.rowKeyGetter ??
    tableConfig.subRows?.rowKeyGetter ??
    tableConfig.mergeCells?.rowKeyGetter;
  const selectionRecordKey =
    tableConfig.cellsSelection?.rowKeyGetter ??
    overlayRecordKey ??
    tableConfig.rowsGrouping?.rowKeyGetter;
  const treeGrouping =
    !!tableConfig.rowsGrouping && tableConfig.rowsGrouping.view !== 'merged';
  const selectionRowKey = useMemo(
    () => getSelectionRowKey(selectionRecordKey, treeGrouping),
    [selectionRecordKey, treeGrouping],
  );
  const overlayRowKey = useMemo(
    () => getSelectionRowKey(overlayRecordKey, treeGrouping),
    [overlayRecordKey, treeGrouping],
  );
  const selectionCriteria = useMemo(
    () => ({ filters, searchQuery, groupedCols }),
    [filters, searchQuery, groupedCols],
  );

  // ------------------------------------------------ changing rows ------------------------------------------------
  const { isCellEdited, markEditedCells, clearSession } = useEditedCells(
    !!tableConfig.editing && !!editModeEnabled,
    tableConfig.editing?.rowKeyGetter,
    tableConfig.editing?.editedCellsState,
  );
  const { onRowsChangeLastVersion } = useOnRowsChange({
    markEditedCells,
    tableConfig,
    rows,
    flattenedRowsRef,
  });

  // ------------------------------------------------ cell transfer (copy/paste/fill) ------------------------------------------------
  // Скелетоны скрывают выделение. До ответа сервера перенос данных недоступен.
  const cellTransferConfig = isLoadingTable
    ? DISABLED_CELL_TRANSFER_CONFIG
    : tableConfig.cellTransfer;
  const { onGridSelectionChange: cellTransferOnSelectionChange } = useClipboard(
    {
      editModeEnabled: !!editModeEnabled,
      cellTransferConfig,
      rowContextValue: rowContextValue as ObjectForExtending | undefined,
      headerContextValue: headerContextValue as ObjectForExtending | undefined,
      columns: displayedColumns as unknown as Parameters<
        typeof useClipboard
      >[0]['columns'],
      flattenedRows,
      containerRef: refTableGlobalContainer,
      onRowsChange: onRowsChangeLastVersion as unknown as Parameters<
        typeof useClipboard
      >[0]['onRowsChange'],
      onNotification: tableConfig.notifications?.onNotification,
    },
  );

  // ------------------------------------------------ fill handle ------------------------------------------------
  const { fillHandleProps, onSelectionChangeForFill } = useFillHandle({
    editModeEnabled: !!editModeEnabled,
    cellTransferConfig,
    columns: displayedColumns as unknown as Parameters<
      typeof useFillHandle
    >[0]['columns'],
    flattenedRows,
    rowContextValue: rowContextValue as ObjectForExtending | undefined,
    headerContextValue: headerContextValue as ObjectForExtending | undefined,
    onRowsChange: onRowsChangeLastVersion as unknown as Parameters<
      typeof useFillHandle
    >[0]['onRowsChange'],
    onNotification: tableConfig.notifications?.onNotification,
  });

  const lastEmittedSelection = useRef(EMPTY_SELECTION);

  // Выделение сменили из кода (cellsSelection.state), а не мышью.
  // Копирование, вставка и протяжка заполнения узнают о нём, а onChange
  // потребителя не зовётся: это не действие пользователя.
  const syncInternalSelection = useCallback(
    (selection: Parameters<typeof cellTransferOnSelectionChange>[0]) => {
      lastEmittedSelection.current = selection;
      cellTransferOnSelectionChange(selection);
      onSelectionChangeForFill(selection);
    },
    [cellTransferOnSelectionChange, onSelectionChangeForFill],
  );

  // Объединяем onGridSelectionChange от cellTransfer, fill handle и потребителя
  const onCellsSelectionChange = tableConfig.cellsSelection?.onChange;
  const combinedOnGridSelectionChange = useCallback(
    (selection: Parameters<typeof cellTransferOnSelectionChange>[0]) => {
      syncInternalSelection(selection);
      onCellsSelectionChange?.(selection);
    },
    [syncInternalSelection, onCellsSelectionChange],
  );

  // ------------------------------------------------  data-grid props ------------------------------------------------
  const {
    containerCss,
    style,
    // FIXME
    // onFill,
    // onCopy,
    // onPaste,
    // onCellClick: onCellClickExternal,
    // onCellDoubleClick,
    // onCellContextMenu,
    // onCellKeyDown,
    // onSelectedCellChange,
    onColumnResize,
    // enableVirtualization,
    //
    // onScroll: onScrollExternal,
    // rowClass: rowClassExternal,
    // "data-testid"
    // headerRowHeight,
  } = tableConfig;
  const hasRenderableHeaders = reorderedColumns.length > 0;

  // ------------------------------------------------  onCellClick ------------------------------------------------
  // const onCellClick = useOnCellClick({ onCellClickExternal });

  // ------------------------------------------------  rowClass ------------------------------------------------
  // const { rowClass } = useRowClass({
  //   rowClassExternal,
  //   tableConfigSubRowsBoolean: !!tableConfig.subRows,
  //   tableConfigRowDetailBoolean: !!tableConfig.rowDetailPanel,
  // });

  // ------------------------------------------------ row detail ------------------------------------------------
  const {
    rowsWithExpDetails,
    rowDetailContextValue,
    rowDetailIsActiveInConfig,
  } = useRowDetailPanel({
    // FIXME
    // tableConfigRowDetail: tableConfig.rowDetailPanel,
    tableConfigRowDetail: undefined,
    rows: flattenedRows,
  });

  // ------------------------------------------------  rows with skeletons or not ------------------------------------------------
  const { rowsWithSkeletonsOrNot } = useRowsWithSkeletonsOrNot({
    isLoadingTable,
    infinityScrollActiveInConfig,
    infinityScrollHasMore,
    skeletonRowsCount,
    rows: rowsWithExpDetails,
  });
  // Проекция чекбокс-домена (ключи) в позиционные row-индексы glide — оба
  // набора собираются в одном хуке (см. useCheckboxRowIndexes).
  const { checkboxSelectedRowIndexes, checkboxVisibleRowIndexes } =
    useCheckboxRowIndexes({
      rows: rowsWithExpDetails,
      rowKeyGetter: tableConfig.selecting?.rowKeyGetter,
      selectedRows,
      selectingRowConfig,
      flattenedRowsArrAndMap,
      setSelectedRows,
      isRowsGroupingActive:
        rowsGroupingIsActiveInConfig && !!groupedCols?.length,
    });

  // Колбэк смены подсвеченной строки: связывает controlled-сеттер (state[1]) и
  // пользовательский onChange в одну функцию, чтобы не держать тернарник прямо
  // в пропсах грида. undefined, если highlightActiveRow не сконфигурирован.
  const handleHighlightActiveRowChange = useMemo(() => {
    const highlightConfig = tableConfig.highlightActiveRow;
    if (!highlightConfig) return undefined;

    return (index: number | undefined, row?: RowType) => {
      highlightConfig.state?.[1]?.(index);
      highlightConfig.onChange?.({ index, row });
    };
  }, [tableConfig.highlightActiveRow]);

  // ------------------------------------------------ table in TableTabs ------------------------------------------------
  const { isInTabs: isTableInTabs } = useTableTabsContext();

  const enableAdaptiveCompress =
    tableConfig.controlBlock?.enableAdaptiveCompress ?? true;

  // Ключи выделенных колонок (объединённые: одиночный/Shift/Ctrl/select-all).
  // Источник для нативного экшена «Закрепить столбцы» в контрл-блоке.
  const [selectedColumnKeys, setSelectedColumnKeys] = useState<string[]>([]);

  // Follow: после пина/анпина перевыделяем эти ключи на новых позициях.
  const [pendingSelectKeys, setPendingSelectKeys] = useState<string[] | null>(
    null,
  );

  const replacesGrid =
    tableConfig.loadingOverlay?.active &&
    tableConfig.loadingOverlay.mode !== 'cover';
  const page = pagination?.value;
  const perPage = pagination?.perPage;
  const selectionRevision = tableConfig.cellsSelection?.dataRevision;
  const resetOnViewChange =
    tableConfig.cellsSelection?.resetOnViewChange ?? false;
  const selectionQuery = useMemo(
    () => ({
      criteria: selectionCriteria,
      sortColumns,
      page,
      perPage,
      revision: selectionRevision,
    }),
    [selectionCriteria, sortColumns, page, perPage, selectionRevision],
  );
  const [externalSelection, setExternalSelection] =
    tableConfig.cellsSelection?.state ?? [];

  const highlightState = tableConfig.highlightActiveRow?.state;
  const externalActiveRow = highlightState?.[0];
  const highlightControlled = highlightState !== undefined;
  const lastOverlaySelection = useRef<
    OverlaySelectionSnapshot & { controlledActiveRow?: number }
  >();
  // При возврате грида снимок попадает в его пропсы во время рендера,
  // до очистки родительского ref в layout-эффекте.
  const lastHiddenSelection = lastOverlaySelection.current;
  // При replace грид размонтирован. Ключи из шапки отличают выбор колонки
  // от диапазона ячеек той же высоты. Сверяемся с последним видимым запросом.
  const snapshotBeforeOverlay = selectionHistory.current;
  const headerSelection =
    (replacesGrid || lastHiddenSelection) &&
    resetOnViewChange &&
    selectedColumnKeys.length > 0 &&
    snapshotBeforeOverlay &&
    !lastHiddenSelection?.explicit &&
    (!externalSelection ||
      (snapshotBeforeOverlay.controlled &&
        sameSelection(externalSelection, snapshotBeforeOverlay.controlled))) &&
    // Загрузка может начаться в эффекте, когда грид уже принял сортировку.
    (!queryChanged(snapshotBeforeOverlay.view, selectionQuery) ||
      isUnpagedSort(snapshotBeforeOverlay.view, selectionQuery))
      ? lastEmittedSelection.current
      : undefined;
  const beforeOverlayClosed =
    !replacesGrid && lastHiddenSelection
      ? {
          ...lastHiddenSelection,
          headerSelection,
          uncontrolledSelection:
            externalSelection === undefined
              ? lastEmittedSelection.current
              : undefined,
        }
      : undefined;

  // Заменяющий оверлей размонтирует грид. Пока он скрыт, сравниваем запросы
  // отдельно от истории отрисованной таблицы и сообщаем о сбросе сами.
  useLayoutEffect(() => {
    if (!replacesGrid) {
      lastOverlaySelection.current = undefined;
      return;
    }
    const lastHidden = lastOverlaySelection.current;
    const snapshot = selectionHistory.current;
    const previous =
      lastHidden ??
      (snapshot && { query: snapshot.view, controlled: snapshot.controlled });
    const changedQuery = !!(
      resetOnViewChange &&
      previous &&
      queryChanged(previous.query, selectionQuery)
    );
    const explicit = !!(
      externalSelection &&
      (!previous?.controlled ||
        !sameSelection(externalSelection, previous.controlled))
    );
    const previousActiveRow = lastHidden
      ? lastHidden.activeRow
      : snapshot?.activeRow;
    const activeRowChangedExternally =
      highlightControlled &&
      externalActiveRow !==
        (lastHidden ? lastHidden.controlledActiveRow : snapshot?.activeRow);
    const activeRow = activeRowChangedExternally
      ? externalActiveRow
      : previousActiveRow;
    // При наличии ключа дождёмся данных, с которыми грид вернётся из-под оверлея.
    const clearActiveRow =
      changedQuery &&
      !activeRowChangedExternally &&
      activeRow !== undefined &&
      (!snapshot?.view.rowKey ||
        snapshot.view.revision !== selectionQuery.revision);
    lastOverlaySelection.current = {
      query: selectionQuery,
      controlled: externalSelection,
      explicit: explicit || (!changedQuery && !!lastHidden?.explicit),
      activeRow: clearActiveRow ? undefined : activeRow,
      explicitActiveRow:
        activeRowChangedExternally ||
        (!changedQuery && !!lastHidden?.explicitActiveRow),
      // Если владелец стейта удерживает прежнее значение, повторно не очищаем.
      controlledActiveRow: externalActiveRow,
    };
    if (!changedQuery) return;

    if (clearActiveRow) handleHighlightActiveRowChange?.(undefined);

    setPendingSelectKeys(null);
    if (headerSelection) return;
    setSelectedColumnKeys((keys) => (keys.length ? [] : keys));
    if (explicit) return;
    if (
      sameSelection(externalSelection ?? EMPTY_SELECTION, EMPTY_SELECTION) &&
      sameSelection(lastEmittedSelection.current, EMPTY_SELECTION)
    ) {
      return;
    }
    if (externalSelection) {
      lastOverlaySelection.current.controlled = EMPTY_SELECTION;
    }
    setExternalSelection?.(EMPTY_SELECTION);
    combinedOnGridSelectionChange(EMPTY_SELECTION);
  }, [
    replacesGrid,
    headerSelection,
    selectionQuery,
    resetOnViewChange,
    externalSelection,
    setExternalSelection,
    combinedOnGridSelectionChange,
    externalActiveRow,
    highlightControlled,
    handleHighlightActiveRowChange,
  ]);

  // ------------------------------------------------ all activated features lists ------------------------------------------------
  const featuresObj = useFeatureArray({
    tableConfig,
    activeView,
    setActiveView,
    summaryRowsIsActive,
    setSummaryRowsIsActive,
    selectingRowsIsActive,
    setSelectingRowsIsActive,
    rowSize,
    setRowSize,
    clearedFiltersValue,
    columnsControlEnable:
      columnsControlEnable &&
      !externalDrop &&
      (!dragConfig ||
        !!(
          columnsControlConfig.hiding ||
          columnsControlConfig.pinning ||
          columnsControlConfig.reorderingAside
        )),
    fullScreened,
    setFullScreened,
    showRowInstruments,
    setShowRowInstruments,
    keyText,
    setKeyText,
    rowsGroupingIsActiveInConfig,
    groupedCols,
    setGroupedCols,
    columnConfig,
    editModeEnabled,
    setEditModeEnabled,
    clearEditedCells: clearSession,
    showSearchBlock,
    setShowSearchBlock,
    searchQueryLocalValue,
    placeholderSearchBlock,
    // ControlBlock props
    openControlModal,
    setOpenControlModal,
    setColumnsOrder,
    columnsOrder,
    pinnedCols,
    setPinnedCols,
    hiddenCols,
    setHiddenCols,
    getResetColumnsOrder,
    columnsControlConfig,
    colsWithKeyTextMap,
    tableConfigKeyTextBoolean,
    enableAdaptiveCompress,
    selectedColumnKeys,
    setPendingSelectKeys,
  });

  // ------------------------------------------------ controlBlock ------------------------------------------------
  const {
    controlBlock = {
      show: true,
      leftSideDropdownProps: {},
      rightSideDropdownProps: {},
    },
  } = tableConfig;

  const isHaveCustomButtons =
    !!controlBlock.leftSideInner?.length || !!controlBlock.rightSideInner;

  const isHaveControlBlock =
    (controlBlock.show ?? true) &&
    (!!featuresObj.isHaveSomeFeature || isHaveCustomButtons);

  const borderLeftTopRadiusRounded =
    !isTableInTabs &&
    !isHaveControlBlock &&
    !filtersAreVisible &&
    !hasLeftSidebar;
  const borderRightTopRadiusRounded =
    !isTableInTabs &&
    !isHaveControlBlock &&
    !filtersAreVisible &&
    !featuresObj.isHaveSomeFeatureInSidebar;
  const borderLeftBottomRadiusRounded =
    !paginationActiveInConfig && !hasLeftSidebar && !hasBottomSheet;
  const borderRightBottomRadiusRounded =
    !paginationActiveInConfig &&
    !featuresObj.isHaveSomeFeatureInSidebar &&
    !hasBottomSheet;

  const errorStateConfig = tableConfig.errorState;
  const emptyStateConfig = tableConfig.emptyState;
  const { contentStateOverlay } = useContentStateOverlay({
    borderLeftBottomRadiusRounded,
    borderLeftTopRadiusRounded,
    borderRightBottomRadiusRounded,
    borderRightTopRadiusRounded,
    errorStateConfig,
    emptyStateConfig,
    hasRenderableHeaders,
    isLoadingTable,
    rowsLength: rowsWithExpDetails.length,
  });

  // ------------------------------------------------ inline style props ------------------------------------------------
  // вычисляется высота таблицы, обновляется ширина таблицы при изменении колонок и др.
  const {
    // styleMemo,
    containerStyleResult,
    tableAndSidebarContainerHeightStyle,
  } = useInlineStyle({
    style,
    tableConfig,
    reorderedColumns,
    filtersAreVisible,
    controlBlockIsHave: isHaveControlBlock,
    isSearchingBellow: false,
    fullScreened,
    paginationActiveInConfig,
    paginationCustomSize: pagination?.['size'],
    tableCollapsingValue: tableCollapseContextVal,
    paginationHeight,
    refTableContainer: refTableContainerInternal,
    collapseButtonPlacement: tableConfig.collapsing?.collapseButtonPlacement,
    hasBottomSheet,
  });

  // ------------------------------------------------ rows height ------------------------------------------------

  const { resultRowHeight } = useRowHeight({
    rowDetailIsActiveInConfig,
    rowSize,
    tableConfig,
  });
  // ------------------------------------------------ no rows fallback ------------------------------------------------
  // const { noRowsFallback } = tableConfig;
  // const isCustomNoRowsFallback = typeof noRowsFallback === 'object';

  // ------------------------------------------------ contextValues --------------------------------------------------------
  const { headerContextValueTotal, rowContextValueTotal } = useContextsValues({
    filters,
    setFilters,
    sortColumns,
    setSortColumns,
    sortIsVisible,
    setSortIsVisible,
    rowSize,
    setRowSize,
    tableConfig,
    isExpandedAllRows,
    toggleExpandAllButton,
    headerContextValue,
    rowContextValue,
    setActiveView,
    activeView,
  });

  // для совместимости с типом провайдера
  const HeaderCtxVal =
    headerContextValueTotal as HeaderContextValueTypeInstance<ObjectForExtending>;

  // Merged ref для DataEditor — glideCallbackRef убран из цепочки,
  // поиск DOM-элементов теперь через useEffect + MutationObserver в useGlideElements
  const stableDataEditorRef = useMemo(
    () => mergeRefs(refTable, refTableX),
    [refTable],
  );

  return (
    <RefTableGlobalContainerContext.Provider value={refTableGlobalContainer}>
      <RefTableContainerContext.Provider value={refTableContainerInternal}>
        <RefTableContext.Provider value={refTableX}>
          {dragConfig && (
            <MoveStatus role="status" aria-atomic="true">
              {headerDrag.announcement}
            </MoveStatus>
          )}
          {headerDrag.keyboard && (
            <HeaderMoveDialog
              {...headerDrag.keyboard}
              custom={!!dragConfig?.resolveTarget}
              columns={columnConfig}
              groups={allGroupsMap}
            />
          )}
          <ContextProviders
            headerCtxV={HeaderCtxVal}
            rowCtxV={rowContextValueTotal}
            expandedRowCtxV={expandedRowsIdsStateAndSetter}
            searchCtxV={searchContextVal}
            contextMenuCtxV={contextMenuCtxVal}
            rightSidebarCtxV={rightSidebarContextVal}
            leftSidebarCtxV={{
              ...leftSidebarContextVal,
              isOpen: hasLeftSidebar && leftSidebarContextVal.isOpen,
            }}
            tableCollapseCtxV={tableCollapseContextVal}
          >
            <TablePopoverProvider value={tablePopoverValue}>
              <RowInstrumentsCtxProvider value={getRowDropdownConfig}>
                <ColumnGroupContext.Provider
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  value={columnConfigWithGroupsInfo as any}
                >
                  <SelectingContextProvider
                    {...{
                      selectingRowConfig,
                      rows: selectingRows,
                      flattenedRowsArrAndMap,
                      selectedRows,
                      setSelectedRows,
                      rowKeyGetter: tableConfig?.selecting?.rowKeyGetter,
                      rowsGroupingIsActive:
                        rowsGroupingIsActiveInConfig && !!groupedCols?.length,
                      isRowsGroupingCounterVisible,
                      setIsRowsGroupingCounterVisible,
                      setIsRowsGroupingLabelVisible,
                      isRowsGroupingLabelVisible,
                      isSelectingRowCounterVisible,
                      setIsSelectingRowCounterVisible,
                      isSelectingRowLabelVisible,
                      setIsSelectingRowLabelVisible,
                      controlBlock: selectRowDomMetadataControlBlock,
                      sidebar: selectRowDomMetadataSidebar,
                    }}
                  >
                    <RowDetailHandlerContextProvider
                      value={rowDetailContextValue}
                    >
                      {/* ------------------------------ Table ------------------------------ */}
                      <TableResizeObserverProviderWrapper
                        refTableContainer={refTableGlobalContainer}
                      >
                        <TableOrCardsUI
                          containerProps={{
                            controlBlock: (
                              <div className={tableClassNames.rootControlBlock}>
                                {enableAdaptiveCompress ? (
                                  <Suspense
                                    fallback={
                                      isHaveControlBlock ? (
                                        <ControlBlockStyled
                                          $isVisibleSearching={false}
                                          $activeView="rows"
                                          $borderTopRounded={
                                            !isTableInTabs || fullScreened
                                          }
                                          $placeholderSearchBlock={
                                            placeholderSearchBlock
                                          }
                                          $calculatedSearchQuery=""
                                          $collapsedTable={
                                            tableCollapseContextVal.isCollapsed
                                          }
                                        >
                                          <p>Загрузка панели управления...</p>
                                        </ControlBlockStyled>
                                      ) : null
                                    }
                                  >
                                    <ControlBlockLazy
                                      isHaveControlBlock={isHaveControlBlock}
                                      leftSideInner={
                                        controlBlock?.leftSideInner
                                      }
                                      rightSideInner={
                                        controlBlock?.rightSideInner
                                      }
                                      activeView={activeView}
                                      featuresObj={featuresObj}
                                      $borderTopRounded={
                                        !isTableInTabs || fullScreened
                                      }
                                      editModeEnabled={editModeEnabled}
                                      editModeLeftSlot={
                                        tableConfig.editing?.editModeLeftSlot
                                      }
                                      fullScreened={fullScreened}
                                      controlBlockLeftSideDropdownProps={
                                        controlBlock.leftSideDropdownProps
                                      }
                                      controlBlockRightSideDropdownProps={
                                        controlBlock.rightSideDropdownProps
                                      }
                                      collapseButtonPlacement={
                                        tableCollapseContextVal.collapseButtonPlacement
                                      }
                                      controlBlockSize={controlBlock?.size}
                                    />
                                  </Suspense>
                                ) : (
                                  <ControlBlockWithoutResize
                                    isHaveControlBlock={isHaveControlBlock}
                                    leftSideInner={controlBlock?.leftSideInner}
                                    rightSideInner={
                                      controlBlock?.rightSideInner
                                    }
                                    activeView={activeView}
                                    featuresObj={featuresObj}
                                    $borderTopRounded={
                                      !isTableInTabs || fullScreened
                                    }
                                    collapseButtonPlacement={
                                      tableCollapseContextVal.collapseButtonPlacement
                                    }
                                    controlBlockSize={controlBlock?.size}
                                  />
                                )}
                                <Suspense fallback={null}>
                                  <FilterListBlock
                                    isOpened={
                                      filtersAreVisible &&
                                      !tableCollapseContextVal.isCollapsed // при collapse таблицы не видна строка фильтров
                                    }
                                    isTableCollapsed={
                                      tableCollapseContextVal.isCollapsed
                                    }
                                    activeView={activeView}
                                    {...{
                                      tableConfig,
                                      columnConfig,
                                      headerContextValue,
                                    }}
                                    $borderLeftTopRadiusRounded={
                                      !isTableInTabs && !isHaveControlBlock
                                    }
                                    $borderRightTopRadiusRounded={
                                      !isTableInTabs && !isHaveControlBlock
                                    }
                                  />
                                </Suspense>
                              </div>
                            ),
                            leftSidebarBlock: hasLeftSidebar ? (
                              <TableSidebar
                                side="left"
                                sidebarState={leftSidebarContextVal}
                                $borderRightBottomRadiusRounded={
                                  !paginationActiveInConfig
                                }
                                $borderRightTopRadiusRounded={
                                  !isTableInTabs &&
                                  !isHaveControlBlock &&
                                  !filtersAreVisible
                                }
                                activeTabId={
                                  leftSidebarTabs.find(
                                    (tab) => tab.showInSidebar,
                                  )?.id ?? null
                                }
                                sidebarTabs={leftSidebarTabs}
                                defaultActiveTabId={
                                  tableConfig.leftSidebarConfig
                                    ?.defaultActiveTabId
                                }
                                activeTabState={
                                  tableConfig.leftSidebarConfig?.activeTabState
                                }
                                onActiveTabChange={
                                  tableConfig.leftSidebarConfig
                                    ?.onActiveTabChange
                                }
                              />
                            ) : null,
                            bottomSheetConfig: hasBottomSheet
                              ? tableConfig.bottomSheetConfig
                              : undefined,
                            rightSidebarWidth: tableConfig.sidebarConfig?.width,
                            rightSidebarBlock:
                              (tableConfig.sidebarConfig?.enabled ?? true) &&
                              featuresObj.isHaveSomeFeatureInSidebar ? (
                                <HeaderPanelContext.Provider
                                  value={headerDrag.panel}
                                >
                                  <TableSidebar
                                    sidebarState={{
                                      ...rightSidebarContextVal,
                                      width:
                                        rightSidebarContextVal.effectiveWidth,
                                    }}
                                    preserveMinimumWidth={!hasLeftSidebar}
                                    $borderRightBottomRadiusRounded={
                                      !paginationActiveInConfig
                                    }
                                    $borderRightTopRadiusRounded={
                                      !isTableInTabs &&
                                      !isHaveControlBlock &&
                                      !filtersAreVisible
                                    }
                                    activeTabId={featuresObj.activeSidebarTabId}
                                    sidebarTabs={featuresObj.sidebarTabs}
                                    defaultActiveTabId={
                                      tableConfig.sidebarConfig
                                        ?.defaultActiveTabId
                                    }
                                    activeTabState={
                                      tableConfig.sidebarConfig?.activeTabState
                                    }
                                    onActiveTabChange={
                                      tableConfig.sidebarConfig
                                        ?.onActiveTabChange
                                    }
                                  />
                                </HeaderPanelContext.Provider>
                              ) : null,
                            refTableGlobalContainer,
                            refTableContainer: refTableContainerCombined,
                            $tableAndSidebarContainerHeightStyle:
                              tableAndSidebarContainerHeightStyle,
                            viewProp: { activeView, view },
                            containerId: tableConfig.containerId,
                            $borderLeftTopRadiusRounded:
                              borderLeftTopRadiusRounded,
                            $borderRightTopRadiusRounded:
                              borderRightTopRadiusRounded,
                            $borderLeftBottomRadiusRounded:
                              borderLeftBottomRadiusRounded,
                            $borderRightBottomRadiusRounded:
                              borderRightBottomRadiusRounded,
                            $columnsGroupingIsActive: columnsGroupingIsActive,
                            $containerStyle: containerStyleResult,
                            $containerCss: containerCss,
                            $fullScreened: fullScreened,
                            fullScreenPortal,
                            $css: tableConfig.css,
                            $highlightActiveType:
                              tableConfig.highlightActiveType ?? 'disabled',
                            $appearanceVariant: appearanceVariant,
                            collapseButtonPlacement:
                              tableCollapseContextVal.collapseButtonPlacement,
                            isHaveSomeFeatureInSidebar:
                              featuresObj.isHaveSomeFeatureInSidebar,
                            collapseButtonAboveRightSlot:
                              tableCollapseContextVal.collapseButtonAboveRightSlot,
                            controlBlockSize: controlBlock?.size,
                            $borderTopRounded: !isTableInTabs || fullScreened,
                          }}
                          dataGridProps={{
                            refTable: stableDataEditorRef,

                            rows: rowsWithSkeletonsOrNot,

                            // rowSize and height
                            rowSize,
                            ...(resultRowHeight && {
                              rowHeight: resultRowHeight,
                            }),
                            maxAutoRowHeight:
                              tableConfig.maxAutoRowHeight ?? undefined,
                            headerHeight: tableConfig.headerRowHeight ?? 33,
                            groupHeaderRowHeight:
                              tableConfig.groupHeaderRowHeight ?? undefined,

                            ...(tableConfig.editing &&
                              !isLoadingTable && {
                                onRowsChange: onRowsChangeLastVersion,
                                isCellEdited,
                              }),
                            isErrorRow,
                            collectRowErrors,

                            // --------- clipboard (copy support) + fill handle (source cell tracking)
                            // Канал для copy/paste (selectionRef) — отдельно от
                            // controlled gridSelection.
                            onSelectionEmit: combinedOnGridSelectionChange,
                            onSelectionSync: syncInternalSelection,
                            selectionView: {
                              history: selectionHistory,
                              ...selectionQuery,
                              resetOnViewChange,
                              expandedRows: expandedRowsIdsStateAndSetter[0],
                              summaryCount: summaryRowsIsActive
                                ? (bottomSummaryRows?.length ?? 0)
                                : 0,
                              rows: rowsWithExpDetails,
                              placeholderCount:
                                rowsWithSkeletonsOrNot.length -
                                rowsWithExpDetails.length,
                              loading: isLoadingTable,
                              beforeOverlayClosed,
                              rowKey: selectionRowKey,
                            },

                            // Ключи выделенных колонок наверх → контрл-блок
                            // (нативный экшен «Закрепить столбцы»).
                            onColumnSelectionChange: setSelectedColumnKeys,

                            // Follow: перевыделение после пина/анпина.
                            pendingColumnSelectionKeys: pendingSelectKeys,
                            onColumnSelectionApplied: () =>
                              setPendingSelectKeys(null),

                            // --------- внешний (controlled) контроль выделения
                            gridSelection:
                              tableConfig.cellsSelection?.state?.[0],
                            onGridSelectionChange:
                              tableConfig.cellsSelection?.state?.[1],
                            highlightActiveRow: externalActiveRow,
                            highlightActiveRowControlled: highlightControlled,
                            onHighlightActiveRowChange:
                              handleHighlightActiveRowChange,

                            // glide требует для чтения source range
                            getCellsForSelection: true as const,
                            // --------- fill handle (drag-to-fill)
                            ...(fillHandleProps && {
                              fillHandle: fillHandleProps.fillHandle,
                              allowedFillDirections:
                                fillHandleProps.allowedFillDirections,
                              onFillPattern: fillHandleProps.onFillPattern,
                            }),

                            // --------- columns
                            columns: reorderedColumns,
                            experimental: isLoadingTable
                              ? undefined
                              : headerDrag.experimental,

                            ...(reorderInHeaderIsActive && {
                              onColumnsReorder,
                            }),

                            // --------- summaryRows
                            ...(summaryRowsIsActive &&
                              !isLoadingTable && {
                                // topSummaryRows,
                                bottomSummaryRows,
                              }),
                            ...(contentStateOverlay && {
                              contentStateOverlay,
                            }),
                            CellReadOnlyEditor,

                            // FIXME
                            // ...(noRowsFallback && {
                            //   renderers: {
                            //     noRowsFallback: isCustomNoRowsFallback ? (
                            //       noRowsFallback.custom
                            //     ) : (
                            //       <NoRowsFallback />
                            //     ),
                            //   },
                            // }),

                            // rowClass,
                            // style: styleMemo,
                            // onScroll,
                            // onCellClick,
                            // some data-grid props
                            ...pasteOnlyKeysWithNotUndefinedValue({
                              // 'data-testid': tableConfig['data-testid'],
                              // summaryRowHeight,
                              // onFill,
                              // onCopy,
                              // onPaste,
                              // onCellDoubleClick,
                              // onCellContextMenu,
                              // onCellKeyDown,
                              // onSelectedCellChange,
                              onColumnResize, // Для TableGlideInstance
                              onVisibleRegionChanged: handleVisibleRegionChange, // Для TableGlideInstance
                              // enableVirtualization,
                              onCellClicked: tableConfig.onCellClicked,
                              onItemHovered: tableConfig.onItemHovered,
                              onGroupHeaderClicked,
                              onGroupHeaderContextMenu,
                              unstickyHeader: tableConfig.unstickyHeader,
                              stickyColumnsConfig: tableConfig.stickyColumns,
                              stickyRowsConfig: tableConfig.stickyRows,
                              minColumnWidth: tableConfig.minColumnWidth,
                              maxColumnWidth: tableConfig.maxColumnWidth,
                              maxColumnAutoWidth:
                                tableConfig.maxColumnAutoWidth,
                              resizableColumn: tableConfig.resizableColumn,
                              spanGroupHeader:
                                tableConfig.columnsGrouping?.squashEmptyCells ??
                                true,
                              spanShallowGroups:
                                tableConfig.columnsGrouping?.squashEmptyCells ??
                                true,
                              spanAlign:
                                tableConfig.columnsGrouping
                                  ?.squashedHeaderAlign,
                              hiddenColumnsIndicator,
                              onHiddenColumnsIndicatorClicked,
                              verticalBorder: bordersVerticalBorder,
                              horizontalBorder: bordersHorizontalBorder,
                              getCellBorder: bordersGetCellBorder,
                              editorOverlayPortal:
                                tableConfig.editorOverlayPortal,
                              checkboxSelectedRowIndexes,
                              checkboxVisibleRowIndexes,
                              enableColumnSelection:
                                tableConfig.cellsSelection
                                  ?.enableColumnSelection ?? true,
                              enableRowSelection:
                                tableConfig.cellsSelection
                                  ?.enableRowSelection ?? true,
                              enableSelectAll:
                                tableConfig.cellsSelection?.enableSelectAll ??
                                true,
                              outlineEachRange:
                                tableConfig.cellsSelection?.outlineEachRange ??
                                true,
                              cellsSelectionMode:
                                tableConfig.cellsSelection?.mode ??
                                'range-cell',
                              focusOnStateChange:
                                tableConfig.cellsSelection
                                  ?.focusOnStateChange ?? true,
                              hoverEffects: tableConfig.hoverEffects,
                              appearance: tableConfig.appearance,
                              enableLowDprHairline:
                                tableConfig.enableLowDprHairline,
                            }),
                          }}
                          pagination={pagination}
                          setPaginationHeight={setPaginationHeight}
                          loadingOverlayConfig={tableConfig.loadingOverlay}
                          containerStyle={tableConfig.containerStyle}
                          tooltip={tableConfig.tooltip}
                          popover={tableConfig.popover}
                          dropdown={tableConfig.dropdown}
                          rowKeyGetter={overlayRowKey}
                          massActionPanel={
                            tableConfig?.controlBlock?.massActionPanel
                          }
                          fullScreened={fullScreened}
                        />
                      </TableResizeObserverProviderWrapper>
                    </RowDetailHandlerContextProvider>
                  </SelectingContextProvider>
                </ColumnGroupContext.Provider>
              </RowInstrumentsCtxProvider>
            </TablePopoverProvider>
          </ContextProviders>
        </RefTableContext.Provider>
      </RefTableContainerContext.Provider>
    </RefTableGlobalContainerContext.Provider>
  );
}
