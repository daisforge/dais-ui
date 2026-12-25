import type { Meta, StoryObj } from '@storybook/react-vite';
import type {
  ColumnConfig,
  SortColumn,
  SummaryCellInfoGlideInstance,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { useEffect, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  compareDueDate,
  fitTable,
  limitOf,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Строки/Итоговые строки',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
  decorators: [
    // Ширина жирного текста меряется один раз. Если шрифт ещё не загрузился,
    // число встаёт мимо отступа, поэтому сначала ждём шрифт
    (StoryFn) => {
      const [ready, setReady] = useState(false);
      useEffect(() => {
        document.fonts
          .load('600 14px "SB Sans Text"', 'Итого 0123')
          .finally(() => setReady(true));
      }, []);
      return ready ? <StoryFn /> : <div style={{ minHeight: 320 }} />;
    },
  ],
};

export default meta;

type Story = StoryObj;

/** Заявка с лимитом бюджета. Суммы может не быть: у новой строки она ещё не заполнена */
type Row = Omit<PurchaseRow, 'amount'> & {
  amount?: number;
  limit?: number;
  rest?: number;
  used?: number;
};

/** Одна ячейка итоговой строки: тип серым, значение жирным */
type Total = { value: string; type?: string; negative?: boolean };
/** Итоговая строка: ключ колонки и её итог. Нет ключа, ячейка пустая */
type SummaryRow = Partial<Record<string, Total>>;

type Column = ColumnConfig<Row, SummaryRow>;
type Config = TableConfig<Row, SummaryRow, string, { status: string[] }>;

/** Высота строки S, чипов фильтра и пагинации */
const ROW = 32;
const CHIPS = 34;
const PAGINATION = 48;
const CHECKBOXES = 32;
/** Отступ панели массовых действий от верха итоговой строки */
const PANEL_GAP = 24;

const format = (value: number) => value.toLocaleString('ru-RU');

const rows: Row[] = purchaseRows.map((row) => {
  const limit = limitOf(row);
  return {
    ...row,
    limit,
    rest: limit - row.amount,
    used: Math.round((row.amount / limit) * 100),
  };
});

const sum = (data: Row[], key: 'amount' | 'limit' | 'rest') =>
  data.reduce((total, row) => total + (row[key] ?? 0), 0);

const sumTotal = (
  data: Row[],
  key: 'amount' | 'limit' | 'rest',
  type?: string,
): Total => ({ value: format(sum(data, key)), type });

const averageUsed = (data: Row[]) =>
  Math.round(
    data.reduce((total, { used = 0 }) => total + used, 0) / data.length,
  );

const NUMBER_KEYS = new Set(['amount', 'limit', 'rest', 'used']);

/** Рисует итог жирным. Таблица сама жирный не ставит, его задаёт продукт */
const renderSummaryCell = ({
  row,
  column,
  theme,
}: SummaryCellInfoGlideInstance<Row, SummaryRow>) => {
  const total = row[column.key];
  if (!total) return '';
  const isNumber = NUMBER_KEYS.has(column.key);

  return (
    <Canvas.Container
      direction="row"
      alignItems="center"
      justifyContent={isNumber ? 'flex-end' : 'flex-start'}
      gap={6}
      padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
      }}
      style={{ width: '100%' }}
    >
      {total.type ? (
        <Canvas.Text
          font={theme.baseFontStyle}
          color={theme.tokens.textSecondary}
        >
          {total.type}
        </Canvas.Text>
      ) : null}
      <Canvas.Text
        font={theme.baseFontStyle.replace('400', '600')}
        color={total.negative ? theme.tokens.textNegative : theme.textDark}
      >
        {total.value}
      </Canvas.Text>
    </Canvas.Container>
  );
};

const BUDGET_COLUMNS: Column[] = [
  { key: 'limit', name: 'Лимит, ₽', contentFormat: 'number' },
  { key: 'rest', name: 'Остаток, ₽', contentFormat: 'number' },
  { key: 'used', name: 'Использовано, %', contentFormat: 'number' },
];

/** Колонки реестра по ключу и ширине */
const pick = (view: [key: string, width: number][]): Column[] =>
  view.map(([key, width]) => {
    const column = [
      ...(purchaseColumns as unknown as Column[]),
      ...BUDGET_COLUMNS,
    ].find((item) => item.key === key) as Column;
    return { ...column, width, renderSummaryCell };
  });

const mainColumns = pick([
  ['supplier', 220],
  ['number', 100],
  ['amount', 160],
  ['status', 170],
  ['dueDate', 130],
]);

const RegistryTable = ({
  columnConfig = mainColumns,
  data = rows.slice(0, 9),
  summary = [
    { supplier: { value: 'Итого' }, amount: sumTotal(data, 'amount') },
  ],
  visibleRows = data.length,
  extraWidth = 0,
  extraHeight = 0,
  maxWidth,
  config = {},
}: {
  columnConfig?: Column[];
  data?: Row[];
  summary?: SummaryRow[];
  /** Сколько строк с данными видно без прокрутки */
  visibleRows?: number;
  extraWidth?: number;
  extraHeight?: number;
  maxWidth?: number;
  config?: Partial<Config>;
}) => {
  const fit = fitTable(columnConfig, visibleRows + summary.length, {
    extraWidth,
    extraHeight,
  });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { ...fit, maxWidth: maxWidth ?? fit.maxWidth },
        summaryRows: { showDefault: true, showInControl: false },
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
      bottomSummaryRows={summary}
    />
  );
};

const sortableColumns = mainColumns.map((column) => {
  const sortingType = {
    supplier: 'stringSort' as const,
    number: 'stringSort' as const,
    amount: 'numberSort' as const,
    dueDate: compareDueDate as unknown as Column['sortingType'],
  }[column.key];
  return sortingType ? { ...column, sortingType } : column;
}) as Column[];

const OverviewTable = () => {
  const sortingState = useState<readonly SortColumn[]>([
    { columnKey: 'amount', direction: 'DESC' },
  ]);

  return (
    <RegistryTable
      columnConfig={sortableColumns}
      data={rows}
      visibleRows={11}
      config={{ sorting: { state: sortingState } }}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с итоговой строкой внизу',
  render: () => <OverviewTable />,
};

const agreed = rows.filter(({ status }) => status === 'Согласована');

export const SeveralRows: Story = {
  name: 'Две итоговые строки',
  render: () => (
    <RegistryTable
      data={rows}
      visibleRows={9}
      summary={[
        {
          supplier: { value: 'Итого по согласованным' },
          amount: sumTotal(agreed, 'amount'),
        },
        {
          supplier: { value: 'Итого по всем заявкам' },
          amount: sumTotal(rows, 'amount'),
        },
      ]}
    />
  ),
};

const SUBTOTAL = 'subtotal-';
const isSubtotal = ({ id }: Row) => id.startsWith(SUBTOTAL);

/** Промежуточный итог это обычная строка, продукт ставит её перед заявками подразделения */
const rowsWithSubtotals = [
  ...new Set(rows.map(({ department }) => department)),
].flatMap((department) => {
  const own = rows.filter((row) => row.department === department);
  return [
    {
      ...own[0],
      id: SUBTOTAL + department,
      supplier: department,
      number: '',
      amount: sum(own, 'amount'),
    } as Row,
    ...own,
  ];
});

const subtotalColumns = pick([
  ['supplier', 260],
  ['number', 120],
  ['amount', 180],
]).map((column) => ({
  ...column,
  renderCell: ({
    row,
    theme,
  }: Parameters<NonNullable<Column['renderCell']>>[0]) => {
    const value = row[column.key as 'supplier' | 'number' | 'amount'] ?? '';
    return (
      <Canvas.Container
        direction="row"
        alignItems="center"
        justifyContent={column.key === 'amount' ? 'flex-end' : 'flex-start'}
        padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding,
        }}
        style={{ width: '100%' }}
      >
        <Canvas.Text
          font={
            isSubtotal(row)
              ? theme.baseFontStyle.replace('400', '600')
              : theme.baseFontStyle
          }
          color={theme.textDark}
        >
          {typeof value === 'number' ? format(value) : value}
        </Canvas.Text>
      </Canvas.Container>
    );
  },
})) as Column[];

export const Subtotals: Story = {
  name: 'Промежуточные итоги прилипают под шапкой',
  render: () => (
    <RegistryTable
      columnConfig={subtotalColumns}
      data={rowsWithSubtotals}
      visibleRows={13}
      summary={[
        { supplier: { value: 'Итого' }, amount: sumTotal(rows, 'amount') },
      ]}
      config={{ stickyRows: isSubtotal }}
    />
  ),
};

const pinnedColumns = pick([
  ['supplier', 180],
  ['number', 120],
  ['status', 180],
  ['limit', 150],
  ['amount', 150],
  ['rest', 150],
]);

export const PinnedLabel: Story = {
  name: 'Подпись «Итого» в закреплённой колонке',
  render: () => (
    <RegistryTable
      columnConfig={pinnedColumns}
      maxWidth={700}
      summary={[
        {
          supplier: { value: 'Итого' },
          limit: sumTotal(rows.slice(0, 9), 'limit'),
          amount: sumTotal(rows.slice(0, 9), 'amount'),
          rest: sumTotal(rows.slice(0, 9), 'rest'),
        },
      ]}
      config={{
        columnsControl: {
          enable: true,
          reorderingHeader: false,
          pinnedDefault: ['supplier'],
        },
      }}
    />
  ),
};

const dozen = rows.slice(0, 12);

export const Types: Story = {
  name: 'Разные типы итогов в одной строке',
  render: () => (
    <RegistryTable
      columnConfig={pick([
        ['number', 84],
        ['supplier', 160],
        ['limit', 176],
        ['amount', 150],
        ['rest', 156],
        ['used', 130],
      ])}
      data={dozen}
      summary={[
        {
          number: { value: 'Итого' },
          supplier: {
            type: 'Уникальных',
            value: String(new Set(dozen.map(({ supplier }) => supplier)).size),
          },
          limit: {
            type: 'Максимум',
            value: format(Math.max(...dozen.map(({ limit = 0 }) => limit))),
          },
          amount: sumTotal(dozen, 'amount', 'Сумма'),
          rest: sumTotal(dozen, 'rest', 'Формула'),
          used: { type: 'Среднее', value: String(averageUsed(dozen)) },
        },
      ]}
    />
  ),
};

const PairTable = ({ withTypes }: { withTypes: boolean }) => {
  const data = rows.slice(0, 9);
  return (
    <RegistryTable
      columnConfig={pick([
        ['number', 80],
        ['amount', 150],
        ['used', 130],
      ])}
      data={data}
      summary={[
        {
          number: { value: 'Итого' },
          amount: sumTotal(data, 'amount', withTypes ? 'Сумма' : undefined),
          used: {
            value: String(averageUsed(data)),
            type: withTypes ? 'Среднее' : undefined,
          },
        },
      ]}
    />
  );
};

export const PairTypes: Story = {
  name: 'Тип итога подписан и не подписан',
  render: () => (
    <DocPair
      goodText="Типы в колонках разные, каждый подписан"
      badText="Непонятно, что сложили, а что усреднили"
      good={<PairTable withTypes />}
      bad={<PairTable withTypes={false} />}
    />
  ),
};

export const SettingsPanel: Story = {
  name: 'Переключатель «Итоговые строки» в правом сайдбаре',
  render: () => (
    <RegistryTable
      columnConfig={pick([
        ['supplier', 200],
        ['number', 100],
        ['amount', 160],
      ])}
      data={rows}
      visibleRows={11}
      maxWidth={828}
      config={{
        summaryRows: { showDefault: true, showInControl: true },
        rightSidebarConfig: { enabled: true, width: 320, defaultOpen: true },
      }}
    />
  ),
};

const filterColumns = mainColumns.map((column) =>
  column.key === 'status'
    ? {
        ...column,
        filtering: {
          component: 'select' as const,
          keyInFilterState: 'status',
          valueInRow: (row: Row) => row.status,
          filter: {
            typeOfValue: 'multiple' as const,
            filteringType: (
              selected: string[] | undefined,
              status: string | number,
            ) => !selected?.length || selected.includes(String(status)),
          },
          selectOptions: {
            type: 'constant' as const,
            options: PURCHASE_STATUS_ORDER.map((value) => ({
              value,
              text: value,
            })),
          },
        },
      }
    : column,
) as Column[];

const FilterTable = () => {
  const filteringState = useState({ status: ['Согласована'] });
  const [{ status }] = filteringState;
  // Итог считает продукт по тем же строкам, которые оставил фильтр
  const filtered = rows.filter(
    (row) => !status.length || status.includes(row.status),
  );

  return (
    <RegistryTable
      columnConfig={filterColumns}
      data={rows}
      visibleRows={10}
      extraHeight={CHIPS}
      summary={[
        { supplier: { value: 'Итого' }, amount: sumTotal(filtered, 'amount') },
      ]}
      config={{
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
    />
  );
};

export const WithFilter: Story = {
  name: 'Итог по отфильтрованным строкам',
  render: () => <FilterTable />,
};

const PER_PAGE = 10;

const PagedTable = () => {
  const [page, setPage] = useState(1);

  return (
    <RegistryTable
      data={rows.slice((page - 1) * PER_PAGE, page * PER_PAGE)}
      visibleRows={PER_PAGE}
      extraHeight={PAGINATION}
      summary={[
        { supplier: { value: 'Итого' }, amount: sumTotal(rows, 'amount') },
      ]}
      config={{
        pagination: {
          count: rows.length,
          perPage: PER_PAGE,
          value: page,
          hasPerPage: false,
          hasQuickJump: false,
          onChangePageValue: (next) => next && setPage(next),
        },
      }}
    />
  );
};

export const WithPagination: Story = {
  name: 'Итог по всем страницам',
  render: () => <PagedTable />,
};

const editColumns = mainColumns
  .filter(({ key }) => key !== 'status')
  .map((column) => {
    if (column.key === 'supplier')
      return { ...column, editingCell: { component: 'inputString' as const } };
    if (column.key === 'amount')
      return { ...column, editingCell: { component: 'inputNumber' as const } };
    return column;
  }) as Column[];

const newRow: Row = {
  id: 'new',
  number: '',
  supplier: '',
  department: '',
  status: 'Черновик',
  dueDate: '',
};

const EditTable = () => {
  const [data, setData] = useState<Row[]>(() => [...rows.slice(0, 9), newRow]);

  return (
    <RegistryTable
      columnConfig={editColumns}
      data={data}
      config={{
        editing: {
          defaultEnabled: true,
          showButtons: false,
          rowKeyGetter: (row) => row.id,
          onRowsChange: (next) => setData([...next]),
        },
      }}
    />
  );
};

export const WithEditing: Story = {
  name: 'Итог пересчитывается при правке суммы',
  render: () => <EditTable />,
};

const SelectedTable = () => {
  const data = rows.slice(0, 12);
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['2', '5']),
  );
  const [selected] = selectedState;
  const chosen = data.filter(({ id }) => selected.has(id));

  return (
    <RegistryTable
      data={data}
      extraWidth={CHECKBOXES}
      summary={[
        chosen.length
          ? {
              supplier: { value: `Итого по выбранным (${chosen.length})` },
              amount: sumTotal(chosen, 'amount'),
            }
          : { supplier: { value: 'Итого' }, amount: sumTotal(data, 'amount') },
      ]}
      config={{
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        controlBlock: {
          show: false,
          massActionPanel: {
            bottom: PANEL_GAP + ROW,
            buttons: [
              { type: 'button', text: 'Согласовать', view: 'secondary' },
              { type: 'button', text: 'Скачать', view: 'secondary' },
            ],
          },
        },
      }}
    />
  );
};

export const WithSelected: Story = {
  name: 'Итого по выбранным строкам и панель над итогом',
  render: () => <SelectedTable />,
};

type TreeRow = {
  id: string;
  title: string;
  number: string;
  amount: number;
  children?: TreeRow[];
};

const departmentRow = (department: string): TreeRow => {
  const own = purchaseRows
    .slice(0, 12)
    .filter((row) => row.department === department);
  return {
    id: department,
    title: department,
    number: '',
    amount: own.reduce((total, { amount }) => total + amount, 0),
    children: own.map(({ id, supplier, number, amount }) => ({
      id,
      title: supplier,
      number,
      amount,
    })),
  };
};

const treeRows = [
  'Управление делами',
  'Служба ИТ',
  'Бухгалтерия',
  'Маркетинг',
  'Управление персоналом',
].map(departmentRow);

const treeColumns = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 340,
    subRow: { isColumnWithArrow: true, keyOfColumnInSubRow: 'title' },
    renderSummaryCell,
  },
  {
    key: 'number',
    name: 'Заявка',
    width: 140,
    subRow: { parentKeyAsDefault: true },
    renderSummaryCell,
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 200,
    contentFormat: 'number',
    subRow: { keyOfColumnInSubRow: 'amount', contentFormat: 'number' },
    renderSummaryCell,
  },
] as unknown as ColumnConfig<TreeRow, SummaryRow>[];

const TreeTable = () => {
  const expandedIdsState = useState(
    () => new Set<string | number>(['Управление делами', 'Служба ИТ']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(treeColumns, 12),
        summaryRows: { showDefault: true, showInControl: false },
        subRows: {
          getSubRows: (row) => row.children,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
      }}
      columnConfig={treeColumns}
      rows={treeRows}
      bottomSummaryRows={[
        {
          title: { value: 'Итого' },
          // Складываем только верхний уровень, вложенные уже внутри своих родителей
          amount: {
            value: format(
              treeRows.reduce((total, { amount }) => total + amount, 0),
            ),
          },
        },
      ]}
    />
  );
};

export const WithTree: Story = {
  name: 'Итог таблицы и суммы родительских строк',
  render: () => <TreeTable />,
};

export const Format: Story = {
  name: 'Отрицательный итог красным',
  render: () => (
    <RegistryTable
      columnConfig={pick([
        ['supplier', 200],
        ['limit', 160],
        ['amount', 160],
        ['rest', 160],
      ])}
      data={dozen}
      summary={[
        {
          supplier: { value: 'Итого' },
          limit: sumTotal(dozen, 'limit'),
          amount: sumTotal(dozen, 'amount'),
          rest: {
            ...sumTotal(dozen, 'rest'),
            negative: sum(dozen, 'rest') < 0,
          },
        },
      ]}
    />
  ),
};
