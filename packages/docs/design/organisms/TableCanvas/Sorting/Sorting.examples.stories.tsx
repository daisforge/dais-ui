import type { Meta, StoryObj } from '@storybook/react-vite';
import type {
  ColumnConfig,
  SortColumn,
  SummaryCellInfoGlideInstance,
} from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  compareDueDate,
  compareStatus,
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Колонки/Сортировка',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;

/** Правило сортировки для каждой колонки реестра */
const SORTING_TYPE: Record<string, Column['sortingType']> = {
  number: 'stringSort',
  supplier: 'stringSort',
  department: 'stringSort',
  amount: 'numberSort',
  status: compareStatus,
  dueDate: compareDueDate,
};

const columns = purchaseColumns.map((column) => ({
  ...column,
  sortingType: SORTING_TYPE[column.key],
}));

const pick = (...keys: string[]) =>
  columns.filter((column) => keys.includes(column.key));

/** Пять колонок помещаются на странице без горизонтальной прокрутки */
const mainColumns = columns.filter((column) => column.key !== 'department');

/** Не меньше 9 строк: ниже 316 px таблица не сжимается, внизу остались бы пустые линии */
const rows = purchaseRows.slice(0, 9);
const manyRows = purchaseRows.slice(0, 12);

const sortBy = (
  columnKey: string,
  direction: SortColumn['direction'] = 'ASC',
): readonly SortColumn[] => [{ columnKey, direction }];

const SortedTable = ({
  data = rows,
  columnConfig = mainColumns,
  initial = [],
}: {
  data?: PurchaseRow[];
  columnConfig?: Column[];
  initial?: readonly SortColumn[];
}) => {
  const sortingState = useState(initial);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, data.length),
        sorting: { state: sortingState },
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

/** Несколько маленьких таблиц в ряд, у каждой подпись сверху */
const Side = ({ text, children }: { text: string; children: ReactNode }) => (
  <div>
    <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
    {children}
  </div>
);

const Sides = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
      gap: 16,
    }}
  >
    {children}
  </div>
);

export const Overview: Story = {
  name: 'Сортировка в реестре заявок',
  render: () => <SortedTable data={manyRows} initial={sortBy('dueDate')} />,
};

export const Cycle: Story = {
  name: 'Три состояния сортировки',
  render: () => {
    // Узкая первая колонка, чтобы три таблицы встали в ряд
    const columnConfig = pick('number', 'supplier').map((column) =>
      column.key === 'number' ? { ...column, width: 80 } : column,
    );

    return (
      <Sides>
        <Side text="Без сортировки">
          <SortedTable columnConfig={columnConfig} />
        </Side>
        <Side text="По возрастанию">
          <SortedTable
            columnConfig={columnConfig}
            initial={sortBy('supplier')}
          />
        </Side>
        <Side text="По убыванию">
          <SortedTable
            columnConfig={columnConfig}
            initial={sortBy('supplier', 'DESC')}
          />
        </Side>
      </Sides>
    );
  },
};

export const Numbers: Story = {
  name: 'Числа',
  render: () => (
    <SortedTable
      columnConfig={pick('number', 'supplier', 'amount')}
      initial={sortBy('amount')}
    />
  ),
};

export const Text: Story = {
  name: 'Текст и одинаковые значения',
  render: () => (
    <SortedTable
      columnConfig={pick('number', 'supplier', 'department')}
      initial={sortBy('department')}
    />
  ),
};

export const PairDates: Story = {
  name: 'Пара: даты',
  render: () => (
    <DocPair
      goodText="Даты идут по времени"
      badText="Даты сортируются как текст"
      good={
        <SortedTable
          columnConfig={pick('number', 'dueDate')}
          initial={sortBy('dueDate')}
        />
      }
      bad={
        <SortedTable
          columnConfig={pick('number', 'dueDate').map((column) => ({
            ...column,
            sortingType: 'stringSort' as const,
          }))}
          initial={sortBy('dueDate')}
        />
      }
    />
  ),
};

export const Statuses: Story = {
  name: 'Статусы',
  render: () => (
    <SortedTable
      columnConfig={pick('number', 'supplier', 'status')}
      initial={sortBy('status')}
    />
  ),
};

/** Те же заявки, у двух сумма ещё не заполнена */
const rowsWithEmpty = rows.map((row) =>
  row.id === '2' || row.id === '4'
    ? { ...row, amount: undefined as unknown as number }
    : row,
);

export const EmptyValues: Story = {
  name: 'Пустые значения',
  render: () => (
    <Sides>
      <Side text="По возрастанию">
        <SortedTable
          data={rowsWithEmpty}
          columnConfig={pick('number', 'amount')}
          initial={sortBy('amount')}
        />
      </Side>
      <Side text="По убыванию">
        <SortedTable
          data={rowsWithEmpty}
          columnConfig={pick('number', 'amount')}
          initial={sortBy('amount', 'DESC')}
        />
      </Side>
    </Sides>
  ),
};

/* Сортировка в сценариях таблицы */

type PurchaseFilters = { status: string[] };

const columnsWithFilter: Column[] = mainColumns.map((column) =>
  column.key === 'status'
    ? {
        ...column,
        filtering: {
          component: 'select',
          keyInFilterState: 'status',
          valueInRow: (row) => row.status,
          filter: {
            typeOfValue: 'multiple',
            filteringType: (selected, status) =>
              !selected?.length || selected.includes(status),
          },
          selectOptions: {
            type: 'constant',
            options: PURCHASE_STATUS_ORDER.map((status) => ({
              value: status,
              text: status,
            })),
          },
        },
      }
    : column,
);

const FilteredTable = () => {
  const sortingState = useState(() => sortBy('status'));
  const filteringState = useState<PurchaseFilters>({
    status: ['Черновик', 'На согласовании'],
  });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        // Сверху строка с применёнными фильтрами
        containerStyle: fitTable(mainColumns, 9, { extraHeight: 34 }),
        sorting: { state: sortingState },
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
      columnConfig={columnsWithFilter}
      rows={purchaseRows.slice(0, 18)}
    />
  );
};

export const WithFilter: Story = {
  name: 'Сортировка с фильтром',
  render: () => <FilteredTable />,
};

type Summary = { number: string; amount: number };

const summaryColumns: ColumnConfig<PurchaseRow, Summary>[] = mainColumns.map(
  (column) => ({
    ...(column as ColumnConfig<PurchaseRow, Summary>),
    renderSummaryCell: ({
      row,
      theme,
    }: SummaryCellInfoGlideInstance<PurchaseRow, Summary>) => {
      if (column.key === 'number') {
        return row.number;
      }

      if (column.key !== 'amount') {
        return '';
      }

      return (
        <Canvas.Container
          alignItems="center"
          justifyContent="flex-end"
          padding={{
            left: theme.cellHorizontalPadding,
            right: theme.cellHorizontalPadding,
          }}
          style={{ width: '100%' }}
        >
          <Canvas.Text font={theme.baseFontStyle} color={theme.textDark}>
            {row.amount.toLocaleString('ru-RU')}
          </Canvas.Text>
        </Canvas.Container>
      );
    },
  }),
);

const SummaryTable = () => {
  const data = purchaseRows.slice(0, 8);
  const sortingState = useState(() => sortBy('amount', 'DESC'));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(mainColumns, data.length + 1),
        sorting: { state: sortingState },
        summaryRows: { showDefault: true, showInControl: false },
      }}
      columnConfig={summaryColumns}
      bottomSummaryRows={[
        {
          number: 'Итого',
          amount: data.reduce((sum, row) => sum + row.amount, 0),
        },
      ]}
      rows={data}
    />
  );
};

export const WithSummary: Story = {
  name: 'Сортировка с итоговой строкой',
  render: () => <SummaryTable />,
};

const SelectingTable = () => {
  const sortingState = useState(() => sortBy('supplier'));
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['2', '5']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        // Слева колонка с чекбоксами
        containerStyle: fitTable(mainColumns, rows.length, { extraWidth: 32 }),
        sorting: { state: sortingState },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
      }}
      columnConfig={mainColumns}
      rows={rows}
    />
  );
};

export const WithSelecting: Story = {
  name: 'Сортировка и выбранные чекбоксы',
  render: () => <SelectingTable />,
};

type TreeRow = {
  id: string;
  title: string;
  amount: number;
  number?: string;
  children?: TreeRow[];
};

/** Подразделение это родительская строка с суммой, внутри его заявки по порядку номеров */
const treeRows: TreeRow[] = [
  ...new Set(manyRows.map((row) => row.department)),
].map((department) => {
  const children = manyRows
    .filter((row) => row.department === department)
    .map(({ id, supplier, amount, number }) => ({
      id,
      title: supplier,
      amount,
      number,
    }));

  return {
    id: department,
    title: department,
    amount: children.reduce((sum, row) => sum + row.amount, 0),
    children,
  };
});

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 320,
    sortingType: 'stringSort',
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
    sortingType: 'numberSort',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
];

const TreeTable = () => {
  const sortingState = useState(() => sortBy('amount'));
  const expandedIdsState = useState(
    () => new Set<string | number>(['Маркетинг', 'Управление делами']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(treeColumns, 10),
        sorting: { state: sortingState },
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

export const WithTree: Story = {
  name: 'Сортировка в иерархии',
  render: () => <TreeTable />,
};

const groupedColumns = pick('department', 'number', 'supplier', 'amount').sort(
  (a, b) => Number(b.key === 'department') - Number(a.key === 'department'),
);

const GroupedTable = () => {
  const sortingState = useState(() => sortBy('amount'));
  const groupByState = useState(['department']);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(groupedColumns, rows.length),
        sorting: { state: sortingState },
        rowsGrouping: {
          view: 'merged',
          groupByState,
          rowKeyGetter: (row) => row.id,
          showInControl: false,
        },
      }}
      columnConfig={groupedColumns}
      rows={rows}
    />
  );
};

export const WithGrouping: Story = {
  name: 'Сортировка с группировкой',
  render: () => <GroupedTable />,
};
