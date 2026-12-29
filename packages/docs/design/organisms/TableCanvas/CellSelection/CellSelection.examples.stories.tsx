import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  addNotification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import { SplitView } from '@ui-kit/components/SplitView';
import type {
  CellsSelectionMode,
  ColumnConfig,
  GridSelection,
  TableCanvasEditedCells,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { CompactSelection, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import { Widget } from '@ui-kit/components/Widget';
import type { CSSProperties, ReactNode } from 'react';
import { useMemo, useState } from 'react';

import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Ячейки/Выделение ячеек',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, string, object>;

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

/** Пять колонок помещаются на странице без горизонтальной прокрутки */
const mainColumns = purchaseColumns.filter(({ key }) => key !== 'department');

/** Не меньше 9 строк: ниже 316 px таблица не сжимается, внизу остались бы пустые линии */
const rows = purchaseRows.slice(0, 9);
const manyRows = purchaseRows.slice(0, 12);

type Area = { x: number; y: number; width: number; height: number };

/**
 * Начальное выделение примера. Колонка с номерами строк входит в счёт,
 * поэтому первая колонка с данными это `x: 1`. Последняя область активная.
 *
 * `cell` стоит в колонке номеров: так таблица сама хранит выбор строк. Если поставить
 * его в ячейку с данными, до первого клика она рисуется белой, а не выделенной.
 * Последняя область должна быть больше одной ячейки: иначе она до клика не видна.
 */
const select = (...areas: Area[]): GridSelection => {
  const active = areas[areas.length - 1];

  return {
    current: active && {
      cell: [0, active.y],
      range: active,
      rangeStack: areas.slice(0, -1),
    },
    rows: CompactSelection.empty(),
    columns: CompactSelection.empty(),
  };
};

/** Одна ячейка для режима `cell` */
const selectCell = (x: number, y: number): GridSelection => ({
  ...select(),
  current: {
    cell: [x, y],
    range: { x, y, width: 1, height: 1 },
    rangeStack: [],
  },
});

const SERVICE_WIDTH = 32;

/** Реестр с номерами строк, в котором уже что-то выделено. Дальше выделением управляет пользователь */
const SelectionTable = ({
  initial = select(),
  columnConfig = mainColumns,
  data = rows,
  config,
  serviceColumns = 1,
  mode = 'multi-range-cell',
}: {
  initial?: GridSelection;
  mode?: CellsSelectionMode;
  columnConfig?: readonly Column[];
  data?: PurchaseRow[];
  config?: Partial<Config>;
  serviceColumns?: number;
}) => {
  const selectionState = useState(initial);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, data.length, {
          extraWidth: SERVICE_WIDTH * serviceColumns,
        }),
        rowMarkers: { startIndex: 1 },
        cellsSelection: {
          mode,
          state: selectionState,
          // Иначе таблица заберёт фокус при открытии страницы
          focusOnStateChange: false,
        },
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

/** Несколько маленьких таблиц в ряд, у каждой подпись сверху */
const Variants = ({
  items,
}: {
  items: { label: string; table: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
      gap: 16,
    }}
  >
    {items.map(({ label, table }) => (
      <div key={label}>
        <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
        {table}
      </div>
    ))}
  </div>
);

export const Overview: Story = {
  name: 'Выделение в реестре заявок',
  render: () => (
    <SelectionTable
      data={manyRows}
      initial={select({ x: 2, y: 2, width: 2, height: 4 })}
    />
  ),
};

type TreeRow = {
  id: string;
  title: string;
  amount?: number;
  number?: string;
  children?: TreeRow[];
};

/** Подразделение это родительская строка, внутри его заявки. Сумма у подразделения пустая */
const treeRows: TreeRow[] = [
  ...new Set(manyRows.map((row) => row.department)),
].map((department) => ({
  id: department,
  title: department,
  children: manyRows
    .filter((row) => row.department === department)
    .map(({ id, supplier, amount, number }) => ({
      id,
      title: supplier,
      amount,
      number,
    })),
}));

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 320,
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'number',
    name: 'Заявка',
    width: 130,
    subRow: { parentKeyAsDefault: true },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 150,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
];

const TreeTable = () => {
  const selectionState = useState(() => selectCell(1, 2));
  const expandedIdsState = useState(
    () => new Set<string | number>(['Управление делами', 'Маркетинг']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(treeColumns, 10, {
          extraWidth: SERVICE_WIDTH,
        }),
        rowMarkers: { startIndex: 1 },
        cellsSelection: {
          mode: 'cell',
          state: selectionState,
          focusOnStateChange: false,
        },
        subRows: {
          getSubRows: (row) => row.children,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
      }}
      columnConfig={treeColumns}
      rows={treeRows}
    />
  );
};

export const SingleCell: Story = {
  name: 'Одна ячейка и стрелка иерархии',
  render: () => <TreeTable />,
};

export const OneColumn: Story = {
  name: 'Выделение колонки',
  render: () => (
    <SelectionTable
      initial={select({ x: 3, y: 0, width: 1, height: rows.length })}
    />
  ),
};

export const OneRow: Story = {
  name: 'Выделение строки по номеру',
  render: () => (
    <SelectionTable
      initial={select({ x: 1, y: 2, width: mainColumns.length, height: 1 })}
    />
  ),
};

const CheckboxTable = () => {
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['3', '4', '7']),
  );

  return (
    <SelectionTable
      serviceColumns={2}
      config={{
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
      }}
    />
  );
};

export const Checkboxes: Story = {
  name: 'Строки, отмеченные чекбоксом',
  render: () => <CheckboxTable />,
};

const panelColumns = [
  base('number', 90),
  base('supplier', 170),
  base('amount', 120),
];

/** На странице продукта панель высотой с экран, в примере она вровень с таблицей */
const PANEL_HEIGHT = {
  '--page-layout-padding-bottom': `calc(100vh - ${fitTable(panelColumns, rows.length).height}px)`,
} as CSSProperties;

const PanelField = ({ label, value }: { label: string; value: string }) => (
  <div style={{ marginBottom: 12 }}>
    <BodyS style={{ opacity: 0.56 }}>{label}</BodyS>
    <BodyS>{value}</BodyS>
  </div>
);

const RowPanelTable = () => {
  const activeRowState = useState<number | undefined>(2);
  const [activeRow, setActiveRow] = activeRowState;
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['3', '6']),
  );
  const selectionState = useState<GridSelection>(() => selectCell(3, 2));
  const [, setSelection] = selectionState;
  const row = activeRow === undefined ? undefined : rows[activeRow];

  /** Вместе с подсветкой снимаем рамку: иначе повторный клик по той же ячейке не откроет панель */
  const close = () => {
    setActiveRow(undefined);
    setSelection({
      rows: CompactSelection.empty(),
      columns: CompactSelection.empty(),
    });
  };

  return (
    <SplitView
      disableMediaAdaptive
      headerHeight={0}
      style={PANEL_HEIGHT}
      mainContent={
        <SelectionTable
          serviceColumns={2}
          columnConfig={panelColumns}
          config={{
            cellsSelection: {
              mode: 'cell',
              state: selectionState,
              focusOnStateChange: false,
            },
            selecting: {
              state: selectedState,
              rowKeyGetter: (item) => item.id,
            },
            highlightActiveType: 'row',
            highlightActiveRow: { state: activeRowState },
          }}
        />
      }
      sidebar={{
        isOpened: row !== undefined,
        minWidthPx: 300,
        defaultWidthPercent: 38,
        content: row && (
          <Widget containerType="splitView">
            <Widget.Header
              title={row.number}
              onClose={close}
            />
            <Widget.Content>
              <div style={{ padding: 16 }}>
                <PanelField label="Контрагент" value={row.supplier} />
                <PanelField label="Подразделение" value={row.department} />
                <PanelField label="Статус" value={row.status} />
                <PanelField label="Срок" value={row.dueDate} />
              </div>
            </Widget.Content>
          </Widget>
        ),
      }}
    />
  );
};

export const RowWithPanel: Story = {
  name: 'Выбранная строка и панель с деталями',
  render: () => <RowPanelTable />,
};

const smallColumns = [base('number', 80), base('supplier', 150)];

export const WithShift: Story = {
  name: 'Диапазон ячеек, строк и колонок',
  render: () => (
    <Variants
      items={[
        {
          label: 'Ячейки',
          table: (
            <SelectionTable
              columnConfig={smallColumns}
              initial={select({ x: 2, y: 2, width: 1, height: 4 })}
            />
          ),
        },
        {
          label: 'Строки',
          table: (
            <SelectionTable
              columnConfig={smallColumns}
              initial={select({ x: 1, y: 2, width: 2, height: 4 })}
            />
          ),
        },
        {
          label: 'Колонки',
          table: (
            <SelectionTable
              columnConfig={[base('number', 76), base('supplier', 150)]}
              initial={select({ x: 1, y: 0, width: 2, height: rows.length })}
            />
          ),
        },
      ]}
    />
  ),
};

export const WithCtrl: Story = {
  name: 'Отдельные ячейки через Ctrl',
  render: () => (
    <SelectionTable
      initial={select(
        { x: 2, y: 0, width: 1, height: 1 },
        { x: 5, y: 5, width: 1, height: 1 },
        { x: 3, y: 2, width: 1, height: 2 },
      )}
    />
  ),
};

const CopyTable = () => {
  const [data, setData] = useState(rows);
  const editedCellsState = useState<TableCanvasEditedCells<string>>(
    () => new Map(),
  );
  const columnConfig = useMemo<Column[]>(
    () => [
      base('number', 100),
      {
        ...base('supplier', 200),
        editingCell: { component: 'inputString' },
      },
      { ...base('amount', 150), editingCell: { component: 'inputNumber' } },
    ],
    [],
  );

  return (
    <NotificationsProvider>
      <SelectionTable
        data={data}
        columnConfig={columnConfig}
        initial={select(
          { x: 2, y: 4, width: 1, height: 1 },
          { x: 2, y: 0, width: 1, height: 3 },
        )}
        config={{
          editing: {
            defaultEnabled: true,
            rowKeyGetter: (row) => row.id,
            onRowsChange: setData,
            editedCellsState,
          },
          notifications: {
            onNotification: ({ level, message }) =>
              addNotification({
                view: level === 'error' ? 'negative' : 'warning',
                title: message,
              }),
          },
        }}
      />
    </NotificationsProvider>
  );
};

export const CopyWithGaps: Story = {
  name: 'Копирование ячеек с пропуском',
  render: () => <CopyTable />,
};

export const WholeTable: Story = {
  name: 'Выделение всей таблицы',
  render: () => (
    <SelectionTable
      initial={select({
        x: 1,
        y: 0,
        width: mainColumns.length,
        height: rows.length,
      })}
    />
  ),
};

/** Отклонение от плана в процентах, придумано для примера */
const DEVIATION = [0, -8, 4, 23, -12, 18, 3, -8, 0];
const deviationOf = (row: PurchaseRow) => DEVIATION[Number(row.id) - 1] ?? 0;

const EDITED_AT_START: TableCanvasEditedCells<string> = new Map([
  ['3', new Set(['amount'])],
  ['5', new Set(['amount'])],
  ['8', new Set(['amount'])],
]);

const colorRows = rows.map((row) => ({ ...row, deviation: deviationOf(row) }));

const ColorsTable = () => {
  const [data, setData] = useState<PurchaseRow[]>(colorRows);
  const editedCellsState = useState(EDITED_AT_START);
  const columnConfig = useMemo<Column[]>(
    () => [
      base('number', 90),
      base('supplier', 180),
      { ...base('amount', 140), editingCell: { component: 'inputNumber' } },
      {
        key: 'deviation',
        name: 'Отклонение от плана, %',
        width: 200,
        contentFormat: 'number',
        themeOverride: ({ row, theme }) => {
          const value = deviationOf(row);
          if (value > 10) return { bgCell: theme.bgCellNegative };
          if (value > 0) return { bgCell: theme.bgCellWarning };
          return value < 0 ? { bgCell: theme.bgCellPositive } : undefined;
        },
      },
    ],
    [],
  );

  return (
    <SelectionTable
      data={data}
      columnConfig={columnConfig}
      initial={select({ x: 2, y: 3, width: 3, height: 4 })}
      config={{
        editing: {
          defaultEnabled: true,
          rowKeyGetter: (row) => row.id,
          onRowsChange: setData,
          editedCellsState,
        },
      }}
    />
  );
};

export const OverColors: Story = {
  name: 'Выделение поверх цветных ячеек',
  render: () => <ColorsTable />,
};
