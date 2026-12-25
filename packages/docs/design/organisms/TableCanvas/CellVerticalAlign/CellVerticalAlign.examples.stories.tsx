import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  commentOf,
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Ячейки/Вертикальное выравнивание',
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
type CellTheme = Parameters<NonNullable<Column['renderCell']>>[0]['theme'];
/** Положение по высоте: верх, центр, низ */
type Vertical = 'flex-start' | 'center' | 'flex-end';

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

const cellBox = (theme: CellTheme, alignItems: Vertical) =>
  ({
    direction: 'row',
    alignItems,
    padding: {
      left: theme.cellHorizontalPadding,
      right: theme.cellHorizontalPadding,
    },
    style: { width: '100%' },
  }) as const;

const LINE_HEIGHT = 1.3;

/** Текстовая колонка с выбранным положением по высоте. Длинный текст виден целиком */
const text = (
  column: Pick<Column, 'key' | 'name' | 'width'>,
  getText: (row: PurchaseRow) => string,
  vertical: Vertical,
): Column => ({
  ...column,
  copyData: getText,
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, vertical)}>
      <Canvas.Text wordWrap lineHeight={LINE_HEIGHT} style={{ flexGrow: 1 }}>
        {getText(row)}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

const comment = (width: number, vertical: Vertical = 'flex-start') =>
  text({ key: 'comment', name: 'Комментарий', width }, commentOf, vertical);

const field = (
  key: 'number' | 'supplier' | 'department' | 'dueDate',
  width: number,
  vertical: Vertical = 'flex-start',
) =>
  text(
    { key, name: base(key).name, width },
    (row) => String(row[key]),
    vertical,
  );

/** Сумма справа, положение по высоте задано так же, как у текста */
const amount = (width: number, vertical: Vertical = 'flex-start'): Column => ({
  ...base('amount', width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, vertical)} justifyContent="flex-end">
      <Canvas.Text lineHeight={LINE_HEIGHT}>
        {row.amount.toLocaleString('ru-RU')}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

const STATUS_VIEW = {
  Черновик: { view: 'default', transparent: true },
  'На согласовании': { view: 'warning', transparent: false },
  Согласована: { view: 'positive', transparent: false },
  Отклонена: { view: 'default', transparent: true },
} as const;

/** Бадж статуса на линии первой строчки текста */
const status = (width: number, vertical: Vertical = 'flex-start'): Column => ({
  ...base('status', width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, vertical)}>
      <Canvas.Badge text={row.status} {...STATUS_VIEW[row.status]} size="s" />
    </Canvas.Container>
  ),
});

const AlignTable = ({
  columnConfig,
  data = purchaseRows,
  height,
  extraWidth = 0,
  config = {},
}: {
  columnConfig: readonly Column[];
  data?: PurchaseRow[];
  height?: number;
  extraWidth?: number;
  config?: Partial<Config>;
}) => {
  const fit = fitTable(columnConfig, data.length, { extraWidth });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        rowHeight: 'auto',
        containerStyle: { ...fit, height: height ?? fit.height },
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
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

export const Overview: Story = {
  name: 'Реестр заявок с комментариями, контент по верхнему краю',
  render: () => (
    <AlignTable
      columnConfig={[
        field('number', 80),
        field('supplier', 150),
        comment(300),
        amount(100),
        status(128),
        field('dueDate', 95),
      ]}
      height={440}
    />
  ),
};

/** Одинаковая высота строк, чтобы было видно только положение контента */
const POSITION_ROW = 64;

const inFixedRow = (column: Column, vertical: Vertical): Column => ({
  ...column,
  renderCell: ({ row, theme }) => (
    <Canvas.Container
      {...cellBox(theme, vertical)}
      padding={{
        top: theme.cellVerticalPadding,
        bottom: theme.cellVerticalPadding,
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
      }}
    >
      <Canvas.Text lineHeight={LINE_HEIGHT}>
        {String(row[column.key as keyof PurchaseRow])}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

export const Positions: Story = {
  name: 'Два положения контента: по центру и по верхнему краю',
  render: () => (
    <Variants
      items={(
        [
          ['По центру, так стоит по умолчанию', 'center'],
          ['По верхнему краю', 'flex-start'],
        ] as const
      ).map(([label, vertical]) => ({
        label,
        table: (
          <AlignTable
            columnConfig={[
              inFixedRow(base('number', 100), vertical),
              inFixedRow(base('supplier', 160), vertical),
              inFixedRow(base('dueDate', 120), vertical),
            ]}
            data={purchaseRows.slice(0, 5)}
            height={33 + POSITION_ROW * 5 + 2}
            config={{ rowHeight: POSITION_ROW }}
          />
        ),
      }))}
    />
  ),
};

export const PairBottom: Story = {
  name: 'Пара: контент у нижнего края',
  render: () => (
    <DocPair
      goodText="Номер и статус видны сразу"
      badText="Номер и статус нижней заявки не видны"
      good={
        <AlignTable
          columnConfig={[field('number', 78), comment(160), status(140)]}
          height={330}
        />
      }
      bad={
        <AlignTable
          columnConfig={[
            field('number', 78, 'flex-end'),
            comment(160, 'flex-end'),
            status(140, 'flex-end'),
          ]}
          height={330}
        />
      }
    />
  ),
};

export const CenterOneLine: Story = {
  name: 'По центру: все значения в одну строчку',
  render: () => (
    <AlignTable
      columnConfig={purchaseColumns.filter(({ key }) => key !== 'department')}
      data={purchaseRows.slice(0, 9)}
      config={{ rowHeight: undefined }}
    />
  ),
};

export const PairTop: Story = {
  name: 'Пара: длинный текст и короткие значения рядом',
  render: () => (
    <DocPair
      goodText="Все значения на линии первой строчки"
      badText="Короткие значения прыгают по высоте"
      good={
        <AlignTable
          columnConfig={[field('number', 78), comment(160), status(140)]}
          height={440}
        />
      }
      bad={
        <AlignTable
          columnConfig={[
            field('number', 78, 'center'),
            comment(160, 'center'),
            status(140, 'center'),
          ]}
          height={440}
        />
      }
    />
  ),
};

export const PairWholeTable: Story = {
  name: 'Пара: одно выравнивание для всей таблицы',
  render: () => (
    <DocPair
      goodText="Вся таблица по верхнему краю"
      badText="Сумма по центру, остальное по верхнему краю"
      good={
        <AlignTable
          columnConfig={[field('number', 78), comment(180), amount(110)]}
          height={440}
        />
      }
      bad={
        <AlignTable
          columnConfig={[
            field('number', 78),
            comment(180),
            amount(110, 'center'),
          ]}
          height={440}
        />
      }
    />
  ),
};

const ServiceCellsTable = () => {
  const selectedState = useState<ReadonlySet<string>>(() => new Set(['1']));

  return (
    <AlignTable
      columnConfig={[
        field('number', 90),
        field('supplier', 160),
        comment(260),
        status(160),
      ]}
      height={433}
      extraWidth={64}
      config={{
        rowMarkers: { startIndex: 1 },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
      }}
    />
  );
};

export const ServiceCells: Story = {
  name: 'Чекбокс и номер строки в высокой строке',
  render: () => <ServiceCellsTable />,
};

type TreeRow = {
  id: string;
  title: string;
  comment: string;
  amount: number;
  children?: TreeRow[];
};

const TREE_DEPARTMENTS = ['Управление персоналом', 'Управление делами'];

const treeRows: TreeRow[] = TREE_DEPARTMENTS.map((department) => {
  const children = purchaseRows
    .filter((row) => row.department === department)
    .slice(0, 3)
    .map((row) => ({
      id: row.id,
      title: row.supplier,
      comment: commentOf(row),
      amount: row.amount,
    }));

  return {
    id: department,
    title: department,
    comment: '',
    amount: children.reduce((sum, row) => sum + row.amount, 0),
    children,
  };
});

/** Текст до двух строк с троеточием: так вся таблица остаётся по центру */
const twoLines = (value: string) => (
  <Canvas.Text
    wordWrap
    maxLines={2}
    overflow="hidden"
    textOverflow="ellipsis"
    lineHeight={LINE_HEIGHT}
    autoTooltip={{ maxWidth: 320 }}
    style={{ flexGrow: 1 }}
  >
    {value}
  </Canvas.Text>
);

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение',
    width: 192,
    renderCell: ({ row }) => twoLines(row.title),
    subRow: {
      isColumnWithArrow: true,
      renderSubRowCell: ({ row }) => twoLines(row.title),
    },
  },
  {
    key: 'comment',
    name: 'Комментарий',
    width: 330,
    renderCell: ({ row }) => twoLines(row.comment),
    subRow: { renderSubRowCell: ({ row }) => twoLines(row.comment) },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 130,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
];

const TreeTable = () => {
  const expandedIdsState = useState(
    () => new Set<string | number>(TREE_DEPARTMENTS),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        rowHeight: 'auto',
        containerStyle: fitTable(treeColumns, 8, { extraHeight: 103 }),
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
  name: 'Стрелка раскрытия в колонке с уровнями',
  render: () => <TreeTable />,
};

const byDepartment = [...purchaseRows].sort((a, b) =>
  a.department.localeCompare(b.department, 'ru'),
);

export const MergedCells: Story = {
  name: 'Объединённые ячейки: подпись по верхнему краю блока',
  render: () => (
    <AlignTable
      columnConfig={[
        base('department', 210),
        base('number', 110),
        base('supplier', 190),
        base('amount', 130),
      ]}
      data={byDepartment}
      height={33 + 32 * 10 + 2}
      config={{
        rowHeight: undefined,
        mergeCells: { mergeByCellValues: ['department'] },
      }}
    />
  ),
};
