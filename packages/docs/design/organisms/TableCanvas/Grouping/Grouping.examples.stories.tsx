import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '@ui-kit/components/Dropdown';
import type {
  ColumnConfig,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { isGroupRow, TableCanvas } from '@ui-kit/components/TableCanvas';
import { useExpandedRowsContext } from '@ui-kit/components/TableCanvas/contexts';
import { useGetRowsGroupingBtnProps } from '@ui-kit/components/TableCanvas/feature-rows-grouping';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Иерархия и группировка/Группировка',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Filters = { status: string[] };
type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, RowId, Filters>;
type Grouping = NonNullable<Config['rowsGrouping']>;
type ColumnKey = keyof Omit<PurchaseRow, 'id'>;
type Widths = Partial<Record<ColumnKey, number>>;

const formatSum = (value: number) =>
  value.toLocaleString('ru-RU').replace(/\s/g, ' ');

const sumOf = (rows: readonly PurchaseRow[]) =>
  rows.reduce((sum, { amount }) => sum + amount, 0);

/** По этим колонкам можно группировать, название пункта в списке как в шапке */
const GROUP_KEYS: readonly ColumnKey[] = ['department', 'supplier', 'status'];

const columnsOf = (
  widths: Widths,
  groupKeys: readonly ColumnKey[] = GROUP_KEYS,
): Column[] =>
  purchaseColumns
    .filter(({ key }) => widths[key as ColumnKey])
    .map((column) => ({
      ...column,
      width: widths[column.key as ColumnKey],
      ...(groupKeys.includes(column.key as ColumnKey) && {
        rowsGrouping: { columnGroupLabel: String(column.name) },
      }),
      ...(column.key === 'amount' && {
        // Внутри группы таблица не применяет числовой формат колонки, задаём его сами
        renderCell: ({ row }) => formatSum(row.amount),
        // В строке группы копируется её сумма
        copyData: (row) =>
          String(isGroupRow(row) ? sumOf(row.childRows) : row.amount),
        rowsGrouping: {
          groupByColumn: false,
          renderGroupCell: ({ childRows }) => formatSum(sumOf(childRows)),
        },
      }),
    }));

/**
 * Раскрывает нужные группы при открытии примера: сама таблица показывает группы свёрнутыми.
 * Стоит внутри тулз-меню, потому что раскрытие доступно только внутри таблицы, и сразу исчезает.
 */
const Opener = ({
  ids,
  onDone,
}: {
  ids: readonly string[];
  onDone: () => void;
}) => {
  const { setExpandedRowsIds } = useExpandedRowsContext();

  useEffect(() => {
    const timer = setTimeout(() => {
      setExpandedRowsIds?.(new Set(ids));
      onDone();
    }, 0);
    return () => clearTimeout(timer);
  }, [ids, onDone, setExpandedRowsIds]);

  return null;
};

const openerFeature = (ids: readonly string[], onDone: () => void) => ({
  value: 'opener',
  CustomIconRender: () => <Opener ids={ids} onDone={onDone} />,
});

/** Ключ вложенной группы: таблица собирает его из названий всех уровней */
const inside = (...path: string[]) => path.join('-$$$-');

const TOOLS_MENU = 41;
const CHECKBOXES = 32;
const ROW_NUMBERS = 32;

const rowKeyGetter = (row: PurchaseRow) => row.id;

const GroupTable = ({
  widths,
  groupKeys,
  first = [],
  opened,
  rows = purchaseRows,
  rowsCount,
  width,
  extraWidth = 0,
  extraHeight = 0,
  grouping,
  config,
  own,
  order,
}: {
  widths: Widths;
  groupKeys?: readonly ColumnKey[];
  /** Группировка при открытии примера */
  first?: ColumnKey[];
  /** Группы, раскрытые при открытии примера */
  opened?: readonly string[];
  rows?: PurchaseRow[];
  rowsCount: number;
  /** Ширина таблицы без служебных колонок. Колонка «Группировка» занимает всё, что осталось */
  width: number;
  extraWidth?: number;
  extraHeight?: number;
  grouping?: Partial<Grouping>;
  config?: Partial<Config>;
  own?: (column: Column) => Column;
  order?: ColumnKey[];
}) => {
  const groupByState = useState<string[]>(first);
  const [groupBy] = groupByState;
  const [toOpen, setToOpen] = useState(opened);

  const columns = useMemo(() => {
    const list = columnsOf(widths, groupKeys);
    const ordered = order
      ? order.flatMap((key) => list.filter((column) => column.key === key))
      : list;
    return own ? ordered.map(own) : ordered;
  }, [widths, groupKeys, own, order]);

  const rest = columns
    .filter(({ key }) => !groupBy.includes(key))
    .reduce((sum, column) => sum + Number(column.width), 0);

  const controlBlock = useMemo(
    () => ({
      massActionPanel: { buttons: [], show: false },
      ...(toOpen && {
        customFeatures: [openerFeature(toOpen, () => setToOpen(undefined))],
      }),
    }),
    [toOpen],
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        controlBlock,
        containerStyle: {
          ...fitTable([], rowsCount, {
            extraHeight: TOOLS_MENU + extraHeight,
          }),
          maxWidth: width + extraWidth + 2,
        },
        rowsGrouping: {
          rowKeyGetter,
          groupByState,
          groupedColumnProps: { width: width - rest },
          ...grouping,
        },
        ...config,
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};

const WIDE: Widths = {
  number: 95,
  supplier: 170,
  department: 210,
  amount: 120,
  status: 145,
  dueDate: 100,
};
const WIDE_WIDTH = 840;

const BY_DEPARTMENT: ColumnKey[] = ['department'];
const FIRST_OPENED = ['Управление делами'];

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «Группировать»',
  render: () => (
    <GroupTable
      widths={WIDE}
      width={WIDE_WIDTH}
      first={BY_DEPARTMENT}
      opened={FIRST_OPENED}
      rowsCount={11}
    />
  ),
};

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  items,
}: {
  items: { label: string; content: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: 16,
    }}
  >
    {items.map(({ label, content }) => (
      <div key={label}>
        <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
        {content}
      </div>
    ))}
  </div>
);

const COMPARE: Widths = { number: 85, supplier: 200, amount: 115 };
const COMPARE_WIDTH = 400;
const BY_SUPPLIER: ColumnKey[] = ['supplier'];
const SUPPLIERS_OPENED = ['Бумажный журавль', 'Синий кит'];

export const Compare: Story = {
  name: 'Одни и те же заявки без группировки и с ней',
  render: () => (
    <Variants
      items={[
        {
          label: 'Без группировки',
          content: (
            <GroupTable
              widths={COMPARE}
              width={COMPARE_WIDTH}
              groupKeys={BY_SUPPLIER}
              rowsCount={10}
            />
          ),
        },
        {
          label: 'Сгруппировано по контрагенту',
          content: (
            <GroupTable
              widths={COMPARE}
              width={COMPARE_WIDTH}
              groupKeys={BY_SUPPLIER}
              first={BY_SUPPLIER}
              opened={SUPPLIERS_OPENED}
              rowsCount={10}
            />
          ),
        },
      ]}
    />
  ),
};

const PAIR: Widths = { number: 115, status: 150, amount: 105 };
const PAIR_WIDTH = 370;
const BY_STATUS: ColumnKey[] = ['status'];
const BY_NUMBER: ColumnKey[] = ['number'];
const STATUS_OPENED = ['Согласована'];
const NUMBER_OPENED = ['ЗК-1001', 'ЗК-1002'];

export const PairColumns: Story = {
  name: 'Пара: по каким колонкам группировать',
  render: () => (
    <DocPair
      goodText="Статус повторяется, группы полезны"
      badText="Номер уникален, в группе одна заявка"
      good={
        <GroupTable
          widths={PAIR}
          width={PAIR_WIDTH}
          groupKeys={BY_STATUS}
          first={BY_STATUS}
          opened={STATUS_OPENED}
          rowsCount={10}
        />
      }
      bad={
        <GroupTable
          widths={PAIR}
          width={PAIR_WIDTH}
          groupKeys={BY_NUMBER}
          first={BY_NUMBER}
          opened={NUMBER_OPENED}
          rowsCount={10}
        />
      }
    />
  ),
};

/** Список стоит на странице открытым, под кнопкой */
const OpenListBox = styled.div`
  width: 260px;

  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }

  .reset-groups-btn > div > div {
    justify-content: center;

    > div {
      max-width: fit-content;
    }

    * {
      font-weight: 600;
    }
  }
`;

const listColumns = columnsOf(WIDE);

const OpenList = () => {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const portal = useMemo(() => ({ current: box }), [box]);
  const [groupBy, setGroupBy] = useState<string[]>(['department', 'status']);

  // Тот же список, что открывает кнопка в таблице
  const { rowsGroupingButtonProps } = useGetRowsGroupingBtnProps<
    Filters,
    PurchaseRow,
    RowId,
    unknown
  >({
    tableConfig: {
      rowsGrouping: { rowKeyGetter, groupByState: [groupBy, setGroupBy] },
    },
    rowSize: 'medium',
    isActivatedRowsGrouping: true,
    columnConfig: listColumns,
    groupedCols: groupBy,
    setGroupedCols: setGroupBy,
  });
  const { dropdown } = rowsGroupingButtonProps as {
    dropdown: React.ComponentProps<typeof Dropdown>;
  };

  return (
    <OpenListBox ref={setBox}>
      {box && (
        <Dropdown
          {...dropdown}
          alwaysOpened
          size="s"
          listWidth="260px"
          portal={portal}
        >
          <span />
        </Dropdown>
      )}
    </OpenListBox>
  );
};

export const List: Story = {
  name: 'Список колонок кнопки «Группировать»',
  render: () => <OpenList />,
};

const LEVELS: Widths = {
  number: 76,
  department: 210,
  status: 145,
  amount: 100,
};
const LEVELS_WIDTH = 400;
const LEVEL_KEYS: ColumnKey[] = ['department', 'status'];
const DEPARTMENT_FIRST: ColumnKey[] = ['department', 'status'];
const STATUS_FIRST: ColumnKey[] = ['status', 'department'];
const DEPARTMENT_OPENED = [
  'Управление делами',
  inside('Управление делами', 'Согласована'),
];
const STATUS_FIRST_OPENED = [
  'На согласовании',
  inside('На согласовании', 'Управление делами'),
];

export const Levels: Story = {
  name: 'Порядок выбора задаёт порядок уровней',
  render: () => (
    <Variants
      items={[
        {
          label: 'Сначала подразделение, потом статус',
          content: (
            <GroupTable
              widths={LEVELS}
              width={LEVELS_WIDTH}
              groupKeys={LEVEL_KEYS}
              first={DEPARTMENT_FIRST}
              opened={DEPARTMENT_OPENED}
              rowsCount={10}
            />
          ),
        },
        {
          label: 'Сначала статус, потом подразделение',
          content: (
            <GroupTable
              widths={LEVELS}
              width={LEVELS_WIDTH}
              groupKeys={LEVEL_KEYS}
              first={STATUS_FIRST}
              opened={STATUS_FIRST_OPENED}
              rowsCount={10}
            />
          ),
        },
      ]}
    />
  ),
};

const CONFIRM = { groupButton: { applyMode: 'confirm' as const } };

export const Confirm: Story = {
  name: 'Группировка по кнопке «Применить»',
  render: () => (
    <GroupTable
      widths={WIDE}
      width={WIDE_WIDTH}
      rowsCount={10}
      grouping={CONFIRM}
    />
  ),
};

/** Число заявок в группе стоит в колонке «Заявка», сумма в колонке «Сумма» */
const withCount = (column: Column): Column =>
  column.key === 'number'
    ? {
        ...column,
        rowsGrouping: {
          groupByColumn: false,
          renderGroupCell: ({ childRows }) => `${childRows.length} шт.`,
        },
      }
    : column;

const TOTALS_OPENED = ['Управление делами', 'Служба ИТ'];

export const GroupTotals: Story = {
  name: 'Число заявок и сумма в строке группы',
  render: () => (
    <GroupTable
      widths={WIDE}
      width={WIDE_WIDTH}
      first={DEPARTMENT_FIRST}
      opened={TOTALS_OPENED}
      rowsCount={11}
      own={withCount}
    />
  ),
};

const MERGED = { view: 'merged' as const };
const DEPARTMENT_AND_SUPPLIER: ColumnKey[] = ['department', 'supplier'];
/** Колонки, по которым группируют, стоят первыми */
const MERGED_ORDER: ColumnKey[] = [
  'department',
  'supplier',
  'number',
  'amount',
  'status',
  'dueDate',
];

export const Merged: Story = {
  name: 'Группы объединёнными ячейками',
  render: () => (
    <GroupTable
      widths={WIDE}
      width={WIDE_WIDTH}
      first={DEPARTMENT_AND_SUPPLIER}
      rowsCount={12}
      grouping={MERGED}
      order={MERGED_ORDER}
    />
  ),
};

/** Три вида пустого значения, которые приходят из данных */
const EMPTY = ['', null, undefined] as unknown as string[];

const withEmpty = purchaseRows
  .slice(0, 12)
  .map((row, index) =>
    index % 3 === 0
      ? { ...row, department: EMPTY[(index / 3) % 3] as string }
      : row,
  );

const withEmptyLabel = withEmpty.map((row) => ({
  ...row,
  department: row.department || 'Не определено',
}));

const EMPTY_WIDTHS: Widths = { number: 85, department: 200, amount: 105 };
const EMPTY_LABEL_OPENED = ['Не определено', 'Бухгалтерия'];
const EMPTY_RAW_OPENED = ['', 'null', 'undefined'];

export const PairEmpty: Story = {
  name: 'Пара: строки без значения',
  render: () => (
    <DocPair
      goodText="Одна группа с понятным названием"
      badText="Три группы вместо одной"
      good={
        <GroupTable
          widths={EMPTY_WIDTHS}
          width={390}
          groupKeys={BY_DEPARTMENT}
          first={BY_DEPARTMENT}
          opened={EMPTY_LABEL_OPENED}
          rows={withEmptyLabel}
          rowsCount={11}
        />
      }
      bad={
        <GroupTable
          widths={EMPTY_WIDTHS}
          width={390}
          groupKeys={BY_DEPARTMENT}
          first={BY_DEPARTMENT}
          opened={EMPTY_RAW_OPENED}
          rows={withEmpty}
          rowsCount={11}
        />
      }
    />
  ),
};

const statusFiltering: Column['filtering'] = {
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
    options: PURCHASE_STATUS_ORDER.map((value) => ({ value, text: value })),
  },
};

const FIND_COLUMNS: Record<string, Partial<Column>> = {
  supplier: { sortingType: 'stringSort' },
  amount: { sortingType: 'numberSort' },
  status: { filtering: statusFiltering },
};

const withSortAndFilter = (column: Column): Column => ({
  ...column,
  ...FIND_COLUMNS[column.key],
});

const NO_FILTERS: Filters = { status: [] };
const FIND_OPENED = ['Служба ИТ', 'Маркетинг'];
/** Строка с применённым фильтром над шапкой */
const CHIPS = 32;

const FindTable = () => {
  const sort = useState<readonly SortColumn[]>([
    { columnKey: 'amount', direction: 'DESC' },
  ]);
  const filters = useState<Filters>({
    status: ['На согласовании', 'Согласована'],
  });

  return (
    <GroupTable
      widths={WIDE}
      width={WIDE_WIDTH}
      first={BY_DEPARTMENT}
      opened={FIND_OPENED}
      rowsCount={13}
      extraHeight={CHIPS}
      own={withSortAndFilter}
      config={{
        searching: { enabled: true },
        sorting: { state: sort },
        filtering: {
          state: filters,
          filtersInfo: {
            status: { label: 'Статус', clearedValue: NO_FILTERS.status },
          },
        },
      }}
    />
  );
};

export const FindInGroups: Story = {
  name: 'Поиск, фильтр и сортировка в группах',
  render: () => <FindTable />,
};

const WITH_CHECKBOXES: Widths = {
  number: 100,
  department: 210,
  supplier: 190,
  amount: 130,
  status: 150,
};

const SelectTable = () => {
  const state = useState<ReadonlySet<RowId>>(
    () => new Set<RowId>(['1', '4', '8', '13', '16', '20', '2']),
  );

  return (
    <GroupTable
      widths={WITH_CHECKBOXES}
      width={780}
      extraWidth={ROW_NUMBERS + CHECKBOXES}
      first={BY_DEPARTMENT}
      opened={['Управление делами', 'Служба ИТ']}
      rowsCount={13}
      config={{
        rowMarkers: { startIndex: 1 },
        selecting: { state, rowKeyGetter },
      }}
    />
  );
};

export const Checkboxes: Story = {
  name: 'Чекбоксы и номера в группах',
  render: () => <SelectTable />,
};
