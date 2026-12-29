import { Box } from '@ui-kit/components/Box';
import type { MassActionsSize } from '@ui-kit/components/MassActions';
import type { InternalSelectionViewProps } from '@ui-kit/components/TableGlide/hooks/selection/selectionViewTypes';
import { useActiveTheme } from '@ui-kit/utils';
import React, { ReactNode, Ref, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { CSSObject, CSSProperties } from 'styled-components';

import type { TableDropdownConfigProps } from '../components/TableDropdown/types';
import {
  DEFAULT_MAX_COLUMN_WIDTH,
  DEFAULT_MIN_COLUMN_WIDTH,
} from '../constants';
import { useContextMenu, useTableCollapse } from '../contexts';
import {
  CollapseBlockAbove,
  CollapseTableWrapper,
} from '../feature-collapse-table';
import { ContextMenu } from '../feature-context-menu';
import { TableCoverOverlay } from '../feature-loading-overlay/TableCoverOverlay';
import { TableLoadingOverlay } from '../feature-loading-overlay/TableLoadingOverlay';
import type { LoadingOverlayConfig } from '../feature-loading-overlay/types';
import { CanvasOverlayListener, PopoverInTable } from '../feature-overlays';
import { TablePagination } from '../feature-pagination';
import type { PaginationProps } from '../feature-pagination/types';
import { RowInstrumentsOverlay } from '../feature-row-instruments/RowInstrumentsOverlay';
import type { RowInstrumentsConfig } from '../feature-row-instruments/types';
import { BottomSheet } from '../feature-sidebar/ui/BottomSheet';
import { CanvasTooltipOverlay } from '../feature-tooltip';
import { ContainerStyled, SIZES, tableClassNames as cls } from '../styles';
import {
  type AppearanceVariant,
  type ColumnOrColumnGroupGlideInstance,
  type DataEditorRef,
  type HighlightActiveType,
  type TableGlideInstanceProps,
} from '../TableGlideInstance';
import { TableGlideInstance } from '../TableGlideInstance/TableGlideInstance';
import type {
  ActiveViewModsType,
  BottomSheetConfig,
  ControlBlockSize,
  Key,
  ObjectForExtending,
  TableConfigDropdown,
  TableConfigPopover,
  TableConfigTooltip,
  View,
  ViewMods,
} from '../types';
import { MassActionButtonProps, MassActions } from './mass-actions';

function activeViewIs<T extends 'cards' | 'rows'>(
  checkType: T,
  viewState: 'cards' | 'rows',
  _view: View,
): _view is ViewMods[T] {
  return checkType === viewState;
}

export const TableOrCardsUI = <
  RowType extends ObjectForExtending,
  SummRowType,
  // FIXME
  _K extends Key = Key,
>({
  containerProps: {
    viewProp: { activeView, view },
    controlBlock,
    containerId,
    rightSidebarBlock,
    rightSidebarWidth,
    leftSidebarBlock,
    bottomSheetConfig,
    refTableGlobalContainer,
    refTableContainer,
    $borderLeftTopRadiusRounded,
    $borderRightTopRadiusRounded,
    $borderLeftBottomRadiusRounded,
    $borderRightBottomRadiusRounded,
    $containerStyle,
    $columnsGroupingIsActive,
    $containerCss,
    $css,
    $fullScreened,
    fullScreenPortal,
    $tableAndSidebarContainerHeightStyle,
    $highlightActiveType,
    $appearanceVariant,
    collapseButtonPlacement,
    collapseButtonAboveRightSlot,
    $borderTopRounded,
    isHaveSomeFeatureInSidebar,
    controlBlockSize,
  },

  dataGridProps: {
    className,
    rowSize,
    refTable,
    onCellContextMenu,
    CellReadOnlyEditor,
    ...restDataGridProps
  },
  pagination,
  setPaginationHeight,
  loadingOverlayConfig,
  containerStyle,
  massActionPanel,
  tooltip,
  popover,
  dropdown,
  rowInstruments,
  treeGrouping = false,
  rowKeyGetter,
  fullScreened,
}: {
  containerProps: {
    viewProp: {
      activeView: ActiveViewModsType;
      view: View;
    };
    controlBlock: ReactNode;
    rightSidebarBlock: ReactNode;
    rightSidebarWidth?: string | number;
    leftSidebarBlock?: ReactNode;
    bottomSheetConfig?: BottomSheetConfig;
    containerId: string | undefined;
    refTableGlobalContainer: React.MutableRefObject<HTMLDivElement | null>;
    refTableContainer: React.Ref<HTMLDivElement>;

    $borderLeftTopRadiusRounded: boolean | undefined;
    $borderRightTopRadiusRounded: boolean | undefined;
    $borderRightBottomRadiusRounded: boolean | undefined;
    $borderLeftBottomRadiusRounded: boolean | undefined;
    $columnsGroupingIsActive: boolean;
    $containerStyle: CSSProperties | undefined;
    $containerCss: string | CSSObject | undefined;
    $css: string | CSSObject | undefined;
    $fullScreened: boolean;
    fullScreenPortal: Element | DocumentFragment | false;
    $tableAndSidebarContainerHeightStyle: CSSProperties;
    $highlightActiveType: HighlightActiveType;
    $appearanceVariant: AppearanceVariant;
    collapseButtonPlacement?: 'inside' | 'above';
    collapseButtonAboveRightSlot?: ReactNode;
    controlBlockSize?: ControlBlockSize;
    $borderTopRounded: boolean;
    isHaveSomeFeatureInSidebar: boolean | undefined;
  };
  dataGridProps: {
    rowSize: keyof typeof SIZES;
    refTable: Ref<DataEditorRef> | undefined;
  } & Omit<TableGlideInstanceProps<RowType, SummRowType>, 'columns'> &
    InternalSelectionViewProps<RowType> & {
      columns: readonly ColumnOrColumnGroupGlideInstance<
        RowType,
        SummRowType
      >[];
      onColumnResize?: TableGlideInstanceProps<
        RowType,
        SummRowType
      >['onColumnResize']; // Для TableGlideInstance
      onVisibleRegionChanged?: TableGlideInstanceProps<
        RowType,
        SummRowType
      >['onVisibleRegionChanged']; // Для TableGlideInstance
    };
  pagination: PaginationProps | undefined;
  setPaginationHeight: React.Dispatch<React.SetStateAction<number>>;
  loadingOverlayConfig?: LoadingOverlayConfig;
  containerStyle?: CSSProperties | undefined;
  massActionPanel?: {
    buttons: MassActionButtonProps[];
    collapsedDropdownProps?: TableDropdownConfigProps;
    bottom?: number;
    show?: boolean;
    size?: MassActionsSize;
  };
  tooltip?: TableConfigTooltip;
  popover?: TableConfigPopover<RowType>;
  dropdown?: TableConfigDropdown<RowType>;
  rowInstruments?: RowInstrumentsConfig<RowType>;
  treeGrouping?: boolean;
  /** По ключу строки поповеры проверяют, какая строка находится под якорем. */
  rowKeyGetter?: (row: RowType) => Key;
  fullScreened?: boolean;
}) => {
  const tooltipCustomEnabled = tooltip?.enabled ?? false;
  const {
    openHeaderContextMenu,
    enableHeaderContextMenu,
    enableCellContextMenu,
    openCellContextMenu,
  } = useContextMenu();
  const isCardViewActive = activeViewIs('cards', activeView, view);
  const isRowsViewActive = !isCardViewActive;
  const fullScreenedCls = $fullScreened ? cls.tableContainerFullScreened : '';
  const { isCollapsed: collapsedState, enableCollapse } = useTableCollapse();
  // Сохранённое состояние не скрывает таблицу, если возможность collapse отключена.
  const isCollapsed = enableCollapse && collapsedState;

  const activeTheme = useActiveTheme();

  const collapsedStyles = useMemo(
    () => ({
      maxHeight: 0,
      opacity: 0,
      overflow: 'hidden',
    }),
    [],
  );

  const isCoverOverlay = loadingOverlayConfig?.mode === 'cover';
  const isCoverOverlayActive =
    isCoverOverlay && (loadingOverlayConfig?.active ?? true);

  const isNeedRenderContextMenu =
    enableHeaderContextMenu || enableCellContextMenu;

  const JSX = (
    <ContainerStyled
      ref={refTableGlobalContainer}
      id={containerId}
      className={`${cls.tableContainer} ${fullScreenedCls} ${activeView}-view-container-all`}
      $activeView={activeView}
      $isHaveRowHeightAnimation
      $borderRightTopRadiusRounded={$borderRightTopRadiusRounded}
      $borderLeftTopRadiusRounded={$borderLeftTopRadiusRounded}
      $borderLeftBottomRadiusRounded={$borderLeftBottomRadiusRounded}
      $borderRightBottomRadiusRounded={$borderRightBottomRadiusRounded}
      $rowHeight={rowSize}
      // container css, style
      $fullScreened={$fullScreened}
      $columnsGroupingIsActive={$columnsGroupingIsActive}
      $containerCss={$containerCss}
      style={$containerStyle}
      // table css ( table style передается напрямую в DataGrid)
      $css={$css}
      $highlightActiveType={$highlightActiveType}
      $appearanceVariant={$appearanceVariant}
      $isCollapsed={isCollapsed}
      $isEnabledCollapse={enableCollapse}
      $activeTheme={activeTheme}
      $isCoverOverlayActive={isCoverOverlayActive}
    >
      {loadingOverlayConfig?.active && !isCoverOverlay ? (
        <TableLoadingOverlay
          loadingOverlayConfig={loadingOverlayConfig}
          containerStyle={containerStyle}
          borderTopRounded={$borderTopRounded}
        />
      ) : (
        <>
          {/* Блок коллапсинга / заголовка сверху */}
          {collapseButtonPlacement === 'above' && (
            <CollapseBlockAbove
              activeView={activeView}
              $borderTopRounded={$borderTopRounded}
              rightSlot={collapseButtonAboveRightSlot}
              size={controlBlockSize}
            />
          )}
          <CollapseTableWrapper>{controlBlock}</CollapseTableWrapper>
          {isCardViewActive && (
            <Box
              className={`${cls.table} ${cls.tableCardsViewContainer}`}
              style={{
                ...(isCollapsed && collapsedStyles),
              }}
            >
              {view.typeCardsRender}
            </Box>
          )}
          {/* Сохраняем состояние скрытой области. aria-hidden исключает чтение скринридером, inert — фокус и взаимодействие. */}
          {isRowsViewActive && (
            <Box
              className={cls.tableSidebarLayout}
              aria-hidden={isCollapsed}
              {...(isCollapsed ? { inert: '' } : {})}
              style={{
                ...$tableAndSidebarContainerHeightStyle,
                ...(isCollapsed && { maxHeight: 0, overflow: 'hidden' }),
              }}
            >
              {leftSidebarBlock}
              {/* Постоянная колонка сохраняет canvas при включении и отключении нижней панели. */}
              <div
                className={cls.tableCenterColumn}
                data-has-bottom-sheet={!!bottomSheetConfig}
              >
                <TableGlideInstance<RowType, SummRowType>
                  className={className}
                  onRowsChange={restDataGridProps.onRowsChange}
                  columns={restDataGridProps.columns}
                  rows={restDataGridProps.rows}
                  rowSize={rowSize}
                  onColumnResize={restDataGridProps.onColumnResize}
                  onVisibleRegionChanged={
                    restDataGridProps.onVisibleRegionChanged
                  }
                  highlightActiveType={$highlightActiveType}
                  enableLowDprHairline={restDataGridProps.enableLowDprHairline}
                  headerHeight={restDataGridProps.headerHeight}
                  groupHeaderRowHeight={restDataGridProps.groupHeaderRowHeight}
                  rowHeight={restDataGridProps.rowHeight}
                  maxAutoRowHeight={restDataGridProps.maxAutoRowHeight}
                  bottomSummaryRows={restDataGridProps.bottomSummaryRows}
                  refTable={refTable}
                  portalEventTargetRef={refTableGlobalContainer}
                  onColumnsReorder={restDataGridProps?.onColumnsReorder}
                  unstickyHeader={restDataGridProps?.unstickyHeader}
                  stickyColumnsConfig={restDataGridProps.stickyColumnsConfig}
                  stickyRowsConfig={restDataGridProps.stickyRowsConfig}
                  spanGroupHeader={restDataGridProps.spanGroupHeader}
                  spanShallowGroups={restDataGridProps.spanShallowGroups}
                  spanAlign={restDataGridProps.spanAlign}
                  hiddenColumnsIndicator={
                    restDataGridProps.hiddenColumnsIndicator
                  }
                  onHiddenColumnsIndicatorClicked={
                    restDataGridProps.onHiddenColumnsIndicatorClicked
                  }
                  verticalBorder={restDataGridProps.verticalBorder}
                  horizontalBorder={restDataGridProps.horizontalBorder}
                  getCellBorder={restDataGridProps.getCellBorder}
                  minColumnWidth={
                    restDataGridProps.minColumnWidth ?? DEFAULT_MIN_COLUMN_WIDTH
                  }
                  maxColumnWidth={
                    restDataGridProps.maxColumnWidth ?? DEFAULT_MAX_COLUMN_WIDTH
                  }
                  maxColumnAutoWidth={restDataGridProps.maxColumnAutoWidth}
                  resizableColumn={restDataGridProps.resizableColumn}
                  checkboxSelectedRowIndexes={
                    restDataGridProps.checkboxSelectedRowIndexes
                  }
                  checkboxVisibleRowIndexes={
                    restDataGridProps.checkboxVisibleRowIndexes
                  }
                  enableColumnSelection={
                    restDataGridProps.enableColumnSelection
                  }
                  enableRowSelection={restDataGridProps.enableRowSelection}
                  enableSelectAll={restDataGridProps.enableSelectAll}
                  outlineEachRange={restDataGridProps.outlineEachRange}
                  cellsSelectionMode={restDataGridProps.cellsSelectionMode}
                  focusOnStateChange={restDataGridProps.focusOnStateChange}
                  hoverEffects={restDataGridProps.hoverEffects}
                  appearance={restDataGridProps.appearance}
                  isErrorRow={restDataGridProps.isErrorRow}
                  isCellEdited={restDataGridProps.isCellEdited}
                  collectRowErrors={restDataGridProps.collectRowErrors}
                  getCellsForSelection={restDataGridProps.getCellsForSelection}
                  onGridSelectionChange={
                    restDataGridProps.onGridSelectionChange
                  }
                  onSelectionEmit={restDataGridProps.onSelectionEmit}
                  onSelectionSync={restDataGridProps.onSelectionSync}
                  selectionView={restDataGridProps.selectionView}
                  onColumnSelectionChange={
                    restDataGridProps.onColumnSelectionChange
                  }
                  pendingColumnSelectionKeys={
                    restDataGridProps.pendingColumnSelectionKeys
                  }
                  onColumnSelectionApplied={
                    restDataGridProps.onColumnSelectionApplied
                  }
                  gridSelection={restDataGridProps.gridSelection}
                  highlightActiveRow={restDataGridProps.highlightActiveRow}
                  highlightActiveRowControlled={
                    restDataGridProps.highlightActiveRowControlled
                  }
                  onHighlightActiveRowChange={
                    restDataGridProps.onHighlightActiveRowChange
                  }
                  fillHandle={restDataGridProps.fillHandle}
                  allowedFillDirections={
                    restDataGridProps.allowedFillDirections
                  }
                  onFillPattern={restDataGridProps.onFillPattern}
                  contentStateOverlay={restDataGridProps.contentStateOverlay}
                  onCellClicked={restDataGridProps.onCellClicked}
                  onItemHovered={restDataGridProps.onItemHovered}
                  onGroupHeaderClicked={restDataGridProps.onGroupHeaderClicked}
                  onGroupHeaderContextMenu={
                    restDataGridProps.onGroupHeaderContextMenu
                  }
                  editorOverlayPortal={restDataGridProps.editorOverlayPortal}
                  fullScreened={fullScreened}
                  CellReadOnlyEditor={CellReadOnlyEditor}
                  containerProps={{
                    className: cls.tableSidebarTableContainer,
                    ref: refTableContainer,
                  }}
                  containerSlot={
                    massActionPanel?.show !== false && (
                      <MassActions
                        buttons={massActionPanel?.buttons}
                        isHaveSomeFeatureInSidebar={isHaveSomeFeatureInSidebar}
                        rightSidebarWidth={rightSidebarWidth}
                        collapsedDropdownProps={
                          massActionPanel?.collapsedDropdownProps
                        }
                        bottom={massActionPanel?.bottom}
                        forceShow={massActionPanel?.show === true}
                        size={massActionPanel?.size}
                      />
                    )
                  }
                  renderOverlayFeatures={({
                    containerElement,
                    renderInContainer,
                    rowOverlay,
                  }) => (
                    <>
                      {renderInContainer(
                        <PopoverInTable containerEl={containerElement} />,
                      )}
                      {/* Меню остаётся рядом с сеткой: .gdg-table обрезает окна по границе грида. */}
                      {rowInstruments &&
                        rowOverlay &&
                        !isCollapsed &&
                        !isCoverOverlayActive && (
                          <RowInstrumentsOverlay
                            {...rowOverlay}
                            container={containerElement}
                            config={rowInstruments}
                            treeGrouping={treeGrouping}
                            rows={restDataGridProps.rows}
                            hasStickyRows={!!restDataGridProps.stickyRowsConfig}
                            summaryRowCount={
                              restDataGridProps.bottomSummaryRows?.length ?? 0
                            }
                          />
                        )}
                      {renderInContainer(
                        <CanvasOverlayListener
                          containerRef={refTableGlobalContainer}
                          config={popover}
                          dropdownConfig={dropdown}
                          rows={restDataGridProps.rows}
                          rowKeyGetter={rowKeyGetter}
                        />,
                      )}
                      {renderInContainer(
                        <CanvasTooltipOverlay
                          containerRef={refTableGlobalContainer}
                          customEnabled={tooltipCustomEnabled}
                          mouseEnterDelay={tooltip?.mouseEnterDelay}
                          mouseLeaveDelay={tooltip?.mouseLeaveDelay}
                          minWidth={tooltip?.minWidth}
                          maxWidth={tooltip?.maxWidth}
                        />,
                      )}
                      {isNeedRenderContextMenu &&
                        renderInContainer(
                          <ContextMenu containerEl={containerElement} />,
                        )}
                    </>
                  )}
                  {...(enableHeaderContextMenu && {
                    onHeaderContextMenu: (colIndex, event, tableInfo) => {
                      openHeaderContextMenu?.(colIndex, event, tableInfo);
                    },
                  })}
                  {...(enableCellContextMenu && {
                    onCellContextMenu: (cell, event, tableInfo) => {
                      openCellContextMenu?.(cell, event, tableInfo);
                    },
                  })}
                />
                {bottomSheetConfig && (
                  <BottomSheet
                    {...bottomSheetConfig}
                    roundLeft={!pagination && !leftSidebarBlock}
                    roundRight={!pagination && !rightSidebarBlock}
                  />
                )}
              </div>
              {rightSidebarBlock}
            </Box>
          )}
          {pagination && (
            <TablePagination
              {...pagination}
              isCollapsed={isCollapsed}
              enableCollapse={enableCollapse}
              setPaginationHeight={setPaginationHeight}
            />
          )}
        </>
      )}
      {isCoverOverlay && (
        <TableCoverOverlay loadingOverlayConfig={loadingOverlayConfig} />
      )}
    </ContainerStyled>
  );

  if ($fullScreened && fullScreenPortal) {
    return createPortal(JSX, fullScreenPortal);
  }
  return JSX;
};
