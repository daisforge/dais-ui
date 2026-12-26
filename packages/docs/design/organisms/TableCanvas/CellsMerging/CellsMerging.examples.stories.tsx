import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import type {
  ColumnConfig,
  ColumnOrColumnGroupConfig,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  limitOf,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  statusBadgeOf,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Ячейки/Объединение ячеек',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Row = PurchaseRow & { limit: number; departmentLimit: number };
type Column = ColumnConfig<Row>;
type Columns = ColumnOrColumnGroupConfig<Row>[];
type Config = TableConfig<Row, unknown, string, { status: string[] }>;

const withLimit = purchaseRows.map((row) => ({ ...row, limit: limitOf(row) }));

const departmentLimitOf = (department: string) =>
  withLimit
    .filter((row) => row.department === department)
    .reduce((sum, { limit }) => sum + limit, 0);

/** Реестр, в котором заявки одного подразделения и одного контрагента стоят рядом */
const byDepartment: Row[] = withLimit
  .map((row) => ({
    ...row,
    departmentLimit: departmentLimitOf(row.department),
  }))
  .sort(
    (a, b) =>
      a.department.localeCompare(b.department, 'ru') ||
      a.supplier.localeCompare(b.supplier, 'ru') ||
      Number(a.id) - Number(b.id),
  );

/** Тот же реестр в порядке номеров: подразделения вперемешку */
const byNumber = [...byDepartment].sort((a, b) => Number(a.id) - Number(b.id));

/** Одна заявка на контрагента: в каждом подразделении две или три строки */
const short = byDepartment.filter((row) => Number(row.id) <= 12);

const LIMIT: Column = {
  key: 'limit',
  name: 'Лимит, ₽',
  contentFormat: 'number',
};

/** Бадж по верхнему краю, на одной линии с подписями соседних объединённых ячеек */
const STATUS_TOP: Column = {
  key: 'status',
  name: 'Статус',
  copyData: (row) => row.status,
  renderCell: ({ row, theme }) => (
    <Canvas.Container
      direction="row"
      alignItems="flex-start"
      padding={{
        top: 4,
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
      }}
    >
      <Canvas.Badge {...statusBadgeOf(row.status)} />
    </Canvas.Container>
  ),
};

const base = (key: string, width: number, extra?: Partial<Column>): Column => ({
  ...(key === 'limit'
    ? LIMIT
    : (purchaseColumns.find((item) => item.key === key) as unknown as Column)),
  width,
  ...extra,
});

const widthOf = (columns: Columns): number =>
  columns.reduce(
    (sum, column) =>
      sum +
      ('children' in column
        ? widthOf([...column.children] as Columns)
        : Number(column.width)),
    0,
  );

/** Колонка со служебными данными слева: чекбокс или номер */
const SERVICE_WIDTH = 32;

const MergeTable = ({
  columnConfig,
  data = short,
  rowsCount = data.length,
  merge,
  config,
  extraWidth = 0,
  extraHeight = 0,
}: {
  columnConfig: Columns;
  data?: Row[];
  rowsCount?: number;
  merge?: Config['mergeCells'];
  config?: Partial<Config>;
  extraWidth?: number;
  extraHeight?: number;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: fitTable([{ width: widthOf(columnConfig) }], rowsCount, {
        extraWidth,
        extraHeight,
      }),
      mergeCells: merge,
      ...config,
    }}
    columnConfig={columnConfig}
    rows={data}
  />
);

/** Несколько таблиц в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  items,
}: {
  items: { label: string; table: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(388px, 1fr))',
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

/** Второй этаж шапки */
const HEADER_ROW = 32;

const headerColumns: Columns = [
  base('number', 90),
  base('supplier', 170),
  {
    key: 'budget',
    name: 'Бюджет',
    children: [base('amount', 110), base('limit', 110)],
  },
  {
    key: 'approval',
    name: 'Согласование',
    children: [base('status', 150), base('dueDate', 110)],
  },
];

const DEPARTMENT: Config['mergeCells'] = { mergeByCellValues: ['department'] };

export const Overview: Story = {
  name: 'Объединённые ячейки в строках и в шапке',
  render: () => {
    const columnConfig: Columns = [
      base('department', 195),
      ...headerColumns.filter((column) => column.key !== 'number'),
    ];

    return (
      <MergeTable
        columnConfig={columnConfig}
        merge={DEPARTMENT}
        extraHeight={HEADER_ROW}
      />
    );
  },
};

/* Способы */

const pairColumns = [
  base('department', 180),
  base('number', 90),
  base('amount', 110),
];

export const PairNeighbors: Story = {
  name: 'Пара: одинаковые значения рядом',
  render: () => (
    <DocPair
      goodText="Строки одного подразделения стоят рядом"
      badText="Подразделения вперемешку, объединять нечего"
      good={
        <MergeTable
          columnConfig={pairColumns}
          data={short.slice(0, 10)}
          merge={DEPARTMENT}
        />
      }
      bad={
        <MergeTable
          columnConfig={pairColumns}
          data={byNumber.slice(0, 10)}
          merge={DEPARTMENT}
        />
      }
    />
  ),
};

const statusColumns = [
  base('department', 130),
  { ...STATUS_TOP, width: 160 },
  base('number', 90),
];

export const PairSameNames: Story = {
  name: 'Пара: одинаковые статусы в разных подразделениях',
  render: () => (
    <DocPair
      goodText="Статусы объединены внутри своего подразделения"
      badText="Один статус накрыл два подразделения"
      good={
        <MergeTable
          columnConfig={statusColumns}
          data={byDepartment.slice(0, 10)}
          merge={{
            mergeByCellValues: [
              'department',
              {
                colKey: 'status',
                value: (row) => `${row.department}/${row.status}`,
              },
            ],
          }}
        />
      }
      bad={
        <MergeTable
          columnConfig={statusColumns}
          data={byDepartment.slice(0, 10)}
          merge={{ mergeByCellValues: ['department', 'status'] }}
        />
      }
    />
  ),
};

/**
 * Заголовок раздела это обычная строка. Название подразделения лежит во всех её ячейках:
 * таблица показывает левую, а после перестановки колонок левой может стать любая.
 */
const sectionOf = (row: Row): Row => ({
  ...row,
  id: `section-${row.department}`,
  number: row.department,
  supplier: row.department,
  amount: row.department as unknown as number,
  dueDate: row.department,
});

const sectionRows: Row[] = short
  .slice(0, 10)
  .flatMap((row, i, rows) =>
    row.department === rows[i - 1]?.department ? [row] : [sectionOf(row), row],
  );

const isSection = ({ id }: Row) => id.startsWith('section');

const sectionColumns = [
  base('number', 120, {
    // По умолчанию текст обычный, жирный у заголовка раздела задаёт продукт
    renderCell: ({ row, theme }) =>
      isSection(row) ? (
        <Canvas.Container
          alignItems="center"
          padding={{ left: theme.cellHorizontalPadding }}
        >
          <Canvas.Text
            font={theme.baseFontStyle.replace('400', '600')}
            color={theme.textDark}
          >
            {row.department}
          </Canvas.Text>
        </Canvas.Container>
      ) : (
        row.number
      ),
  }),
  base('supplier', 240, { sortingType: 'stringSort' }),
  base('amount', 160, { sortingType: 'numberSort' }),
  base('dueDate', 140),
];

const SECTIONS: Config['mergeCells'] = {
  rowKeyGetter: (row) => row.id,
  mergedCellsRegions: sectionRows.filter(isSection).map(({ id }) => ({
    rowKeys: [id],
    colKeys: sectionColumns.map(({ key }) => key),
  })),
};

export const SectionRows: Story = {
  name: 'Заголовки разделов на всю ширину',
  render: () => (
    <MergeTable
      columnConfig={sectionColumns}
      data={sectionRows}
      merge={SECTIONS}
    />
  ),
};

/** Разделы стоят на местах, продукт сортирует только заявки внутри каждого */
const sortInSections = (sort?: SortColumn): Row[] => {
  if (!sort) return sectionRows;
  const { columnKey, direction } = sort;
  const sign = direction === 'ASC' ? 1 : -1;
  const compare = (a: Row, b: Row) =>
    columnKey === 'amount'
      ? a.amount - b.amount
      : a.supplier.localeCompare(b.supplier, 'ru');

  return sectionRows
    .filter(isSection)
    .flatMap((section) => [
      section,
      ...sectionRows
        .filter(
          (row) => !isSection(row) && row.department === section.department,
        )
        .sort((a, b) => sign * compare(a, b)),
    ]);
};

const SectionSortTable = () => {
  const sortingState = useState<readonly SortColumn[]>([
    { columnKey: 'amount', direction: 'DESC' },
  ]);
  const [[sort]] = sortingState;
  const data = useMemo(() => sortInSections(sort), [sort]);

  return (
    <MergeTable
      columnConfig={sectionColumns}
      data={data}
      merge={SECTIONS}
      config={{ sorting: { state: sortingState, manualSorting: true } }}
    />
  );
};

export const SectionSorting: Story = {
  name: 'Сортировка внутри разделов',
  render: () => <SectionSortTable />,
};

/** У трёх черновиков сумму и срок ещё не согласовали, во всех шести ячейках один текст */
const UNKNOWN = 'Уточняется у контрагента';
const DRAFTS = ['3', '8', '11'];

const blockRows: Row[] = [
  ...byNumber.filter(({ id }) => DRAFTS.includes(id)),
  ...byNumber.filter(({ id }) => !DRAFTS.includes(id)).slice(0, 6),
].map((row) => {
  const isDraft = DRAFTS.includes(row.id);
  // В колонке и числа, и текст, поэтому сумма уже записана строкой
  const amount = isDraft ? UNKNOWN : row.amount.toLocaleString('ru-RU');
  return {
    ...row,
    amount: amount as unknown as number,
    dueDate: isDraft ? UNKNOWN : row.dueDate,
  };
});

const blockColumns = [
  base('number', 90),
  base('supplier', 180),
  base('status', 160),
  base('amount', 205, {
    contentFormat: { alignContent: 'right' },
  }),
  base('dueDate', 205),
];

const BlockTable = () => {
  const [isMerged, setIsMerged] = useState(true);

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <Button
          size="s"
          view="secondary"
          text={isMerged ? 'Разъединить' : 'Объединить'}
          onClick={() => setIsMerged((prev) => !prev)}
        />
      </div>
      <MergeTable
        columnConfig={blockColumns}
        data={blockRows}
        merge={{
          rowKeyGetter: (row) => row.id,
          mergedCellsRegions: isMerged
            ? [
                {
                  rowKeys: DRAFTS,
                  colKeys: ['amount', 'dueDate'],
                  // В блоке текст, поэтому слева, хотя колонка с суммой справа
                  mergedCellsAlign: { horizontal: 'left' },
                },
              ]
            : [],
        }}
      />
    </div>
  );
};

export const Block: Story = {
  name: 'Одна ячейка на несколько строк и колонок',
  render: () => <BlockTable />,
};

/* Шапка */

export const Header: Story = {
  name: 'Общее название над колонками',
  render: () => (
    <MergeTable
      columnConfig={headerColumns}
      data={byNumber.slice(0, 9)}
      extraHeight={HEADER_ROW}
    />
  ),
};

/* Выравнивание */

export const Align: Story = {
  name: 'Подписи в объединённых ячейках',
  render: () => (
    <MergeTable
      columnConfig={[
        base('department', 210),
        {
          key: 'departmentLimit',
          name: 'Лимит подразделения, ₽',
          width: 220,
          contentFormat: 'number',
        },
        base('number', 100),
        base('supplier', 180),
        base('amount', 130),
      ]}
      data={byDepartment}
      rowsCount={10}
      merge={{
        mergeByCellValues: [
          'department',
          { colKey: 'departmentLimit', value: (row) => row.department },
        ],
      }}
    />
  ),
};

/* Подсветка */

const BY_SUPPLIER: Config['mergeCells'] = {
  mergeByCellValues: [
    'department',
    {
      colKey: 'supplier',
      value: (row) => `${row.department}/${row.supplier}`,
    },
  ],
};

const levelColumns = [
  base('department', 210),
  base('supplier', 190),
  base('number', 110),
  base('amount', 130),
  base('dueDate', 120),
];

export const Highlight: Story = {
  name: 'Подсветка при наведении и выделении',
  render: () => (
    <MergeTable
      columnConfig={levelColumns}
      data={byDepartment.slice(0, 14)}
      merge={BY_SUPPLIER}
      config={{
        rowMarkers: { startIndex: 1 },
        cellsSelection: { mode: 'multi-range-cell' },
      }}
      extraWidth={SERVICE_WIDTH}
    />
  ),
};

const CheckboxTable = () => {
  const selectedState = useState<ReadonlySet<string>>(() => new Set(['7']));

  return (
    <MergeTable
      columnConfig={levelColumns}
      data={byDepartment.slice(0, 14)}
      merge={BY_SUPPLIER}
      config={{
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
      }}
      extraWidth={SERVICE_WIDTH}
    />
  );
};

export const Checkboxes: Story = {
  name: 'Чекбоксы и объединённые ячейки',
  render: () => <CheckboxTable />,
};

/* Сортировка, фильтр, правка */

const sortColumns = [
  base('department', 190, { sortingType: 'stringSort' }),
  base('number', 85),
  base('amount', 120, { sortingType: 'numberSort' }),
];

const SortTable = ({ by }: { by: string }) => {
  const sortingState = useState<readonly SortColumn[]>([
    { columnKey: by, direction: 'ASC' },
  ]);

  return (
    <MergeTable
      columnConfig={sortColumns}
      merge={DEPARTMENT}
      config={{ sorting: { state: sortingState } }}
    />
  );
};

export const Sorting: Story = {
  name: 'Сортировка объединённых ячеек',
  render: () => (
    <Variants
      items={[
        {
          label: 'По подразделению: каждое в одной ячейке',
          table: <SortTable by="department" />,
        },
        {
          label: 'По сумме: часть подразделений разошлась',
          table: <SortTable by="amount" />,
        },
      ]}
    />
  ),
};

const optionsOf = (values: readonly string[]) => ({
  type: 'constant' as const,
  options: values.map((value) => ({ value, text: value })),
});

const FilterTable = () => {
  const filteringState = useState<{ status: string[] }>({
    status: ['Согласована', 'На согласовании'],
  });

  return (
    <MergeTable
      columnConfig={[
        base('department', 210),
        base('number', 110),
        base('supplier', 190),
        base('amount', 130),
        base('status', 180, {
          filtering: {
            component: 'select',
            keyInFilterState: 'status',
            valueInRow: (row) => row.status,
            filter: {
              typeOfValue: 'multiple',
              filteringType: (selected, status) =>
                !selected?.length || selected.includes(status),
            },
            selectOptions: optionsOf(PURCHASE_STATUS_ORDER),
          },
        }),
      ]}
      data={byDepartment.filter(({ id }) => Number(id) <= 13)}
      rowsCount={9}
      merge={DEPARTMENT}
      config={{
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
      extraHeight={34}
    />
  );
};

export const Filtering: Story = {
  name: 'Фильтр и объединённые ячейки',
  render: () => <FilterTable />,
};

const editColumns = [
  base('department', 240, {
    editingCell: {
      component: 'select',
      options: optionsOf([
        ...new Set(byDepartment.map(({ department }) => department)),
      ]),
    },
  }),
  base('number', 110),
  base('supplier', 190, { editingCell: { component: 'inputString' } }),
  base('amount', 140, { editingCell: { component: 'inputNumber' } }),
];

const EditTable = () => {
  const [saved, setSaved] = useState(short);
  const [current, setCurrent] = useState(short);

  return (
    <MergeTable
      columnConfig={editColumns}
      data={current}
      merge={DEPARTMENT}
      config={{
        controlBlock: { massActionPanel: { buttons: [], show: false } },
        editing: {
          defaultEnabled: true,
          rowKeyGetter: (row) => row.id,
          onRowsChange: setCurrent,
          onSave: (close) => {
            setSaved(current);
            close();
          },
          onCancel: (close) => {
            setCurrent(saved);
            close();
          },
        },
      }}
      extraHeight={41}
    />
  );
};

export const Editing: Story = {
  name: 'Правка объединённой ячейки',
  render: () => <EditTable />,
};
