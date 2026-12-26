import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  TableCanvas,
  useRefTableGlobalContainerContext,
} from '@ui-kit/components/TableCanvas';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { IconArrowBack, IconChevronDown, IconDone } from '@ui-kit/icons';
import { textInfo } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';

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
  title: 'Organisms/TableCanvas/Для дизайнеров/Ячейки/Перенос текста',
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
type CustomFeature = NonNullable<
  NonNullable<Config['controlBlock']>['customFeatures']
>[number];
/** Обрезать троеточием или переносить по словам */
type WrapMode = 'cut' | 'wrap';

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

const LINE_HEIGHT = 1.3;

/** Обрезанный текст стоит по центру, текст целиком по верхнему краю */
const cellBox = (theme: CellTheme, mode: WrapMode) =>
  ({
    direction: 'row',
    alignItems: mode === 'wrap' ? 'flex-start' : 'center',
    padding: {
      left: theme.cellHorizontalPadding,
      right: theme.cellHorizontalPadding,
    },
    style: { width: '100%' },
  }) as const;

/** Длинный текст: в режиме «Обрезать» до `lines` строк, в режиме «Переносить» целиком */
const longText = (value: string, mode: WrapMode, lines = 2) => (
  <Canvas.Text
    wordWrap={mode === 'wrap' || lines > 1}
    maxLines={mode === 'wrap' ? undefined : lines}
    overflow="hidden"
    textOverflow="ellipsis"
    lineHeight={LINE_HEIGHT}
    autoTooltip={{ maxWidth: 320 }}
    style={{ flexGrow: 1 }}
  >
    {value}
  </Canvas.Text>
);

const comment = (width: number, mode: WrapMode, lines?: number): Column => ({
  key: 'comment',
  name: 'Комментарий',
  width,
  copyData: commentOf,
  searching: { valueInRow: commentOf },
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, mode)}>
      {longText(commentOf(row), mode, lines)}
    </Canvas.Container>
  ),
});

/** Короткое значение на одной линии с первой строчкой длинного текста. Номер и срок всегда в одну строку */
const field = (
  key: 'number' | 'supplier' | 'dueDate',
  width: number,
  mode: WrapMode,
): Column => ({
  ...base(key, width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, mode)}>
      {key === 'supplier'
        ? longText(row.supplier, mode)
        : longText(String(row[key]), 'cut', 1)}
    </Canvas.Container>
  ),
});

const amount = (width: number, mode: WrapMode): Column => ({
  ...base('amount', width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme, mode)} justifyContent="flex-end">
      <Canvas.Text lineHeight={LINE_HEIGHT}>
        {row.amount.toLocaleString('ru-RU')}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

const TextTable = ({
  columnConfig,
  data = purchaseRows,
  height,
  config = {},
}: {
  columnConfig: readonly Column[];
  data?: PurchaseRow[];
  height?: number;
  config?: Partial<Config>;
}) => {
  const fit = fitTable(columnConfig, data.length);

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
  minWidth,
  items,
}: {
  minWidth: number;
  items: { label: string; table: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`,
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

/** Высота примеров, где строки растут под текст */
const TALL = 33 + 32 * 12 + 2;

const MODES: { value: WrapMode; label: string }[] = [
  { value: 'cut', label: 'Обрезать текст' },
  { value: 'wrap', label: 'Переносить по словам' },
];

const HINT = 'Перенос текста в ячейках';

const modeItems = (mode: WrapMode) =>
  MODES.map(({ value, label }) => ({
    value,
    label,
    contentLeft: (
      <span
        style={{
          display: 'inline-flex',
          visibility: value === mode ? 'visible' : 'hidden',
        }}
      >
        <IconDone size="s" color={textInfo} />
      </span>
    ),
  }));

type WrapButtonProps = {
  mode: WrapMode;
  setMode: (mode: WrapMode) => void;
  color?: string;
};

/** Одна кнопка: иконка, шеврон и меню с режимами */
const WrapButton = ({ mode, setMode, color = 'inherit' }: WrapButtonProps) => {
  const tableRef = useRefTableGlobalContainerContext();

  return (
    <Dropdown
      size="s"
      items={modeItems(mode)}
      listWidth="240px"
      portal={tableRef}
      onItemSelect={(item) => setMode(item.value as WrapMode)}
    >
      <Tooltip
        text={HINT}
        placement="top"
        trigger="hover"
        usePortal
        hasArrow
        frame={tableRef}
        target={
          <EmbedIconButton
            size="m"
            aria-label={HINT}
            style={{ width: 56, height: 40, color }}
          >
            <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <IconArrowBack size="s" color="inherit" />
              <IconChevronDown size="xs" color="inherit" />
            </span>
          </EmbedIconButton>
        }
      />
    </Dropdown>
  );
};

/** Кнопка в тулз-меню. На узком экране она уходит в общий список, его пункты задаёт `details` */
const wrapFeature = (props: WrapButtonProps): CustomFeature => ({
  value: 'text-wrap',
  CustomIconRender: () => <WrapButton {...props} />,
  details: {
    type: 'select',
    label: 'Перенос текста',
    icon: <IconArrowBack size="s" color="inherit" />,
    value: props.mode,
    options: modeItems(props.mode),
    onChange: (value) => props.setMode(value as WrapMode),
  },
});

const RegistryTable = () => {
  const [mode, setMode] = useState<WrapMode>('cut');
  const columnConfig = useMemo(
    () => [
      field('number', 104, mode),
      field('supplier', 180, mode),
      comment(310, mode),
      amount(130, mode),
      field('dueDate', 122, mode),
    ],
    [mode],
  );
  const customFeatures = useMemo(
    () => [wrapFeature({ mode, setMode })],
    [mode],
  );

  return (
    <TextTable
      columnConfig={columnConfig}
      height={500}
      config={{
        searching: { enabled: true },
        rowSize: { showInControl: true, default: 'medium' },
        controlBlock: {
          massActionPanel: { buttons: [], show: false },
          customFeatures,
        },
      }}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «Перенос текста»',
  render: () => <RegistryTable />,
};

const ButtonTable = ({ color }: { color?: string }) => {
  const [mode, setMode] = useState<WrapMode>('wrap');
  const columnConfig = useMemo(
    () => [field('number', 90, mode), comment(290, mode)],
    [mode],
  );
  const customFeatures = useMemo(
    () => [wrapFeature({ mode, setMode, color })],
    [mode, color],
  );

  return (
    <TextTable
      columnConfig={columnConfig}
      height={330}
      config={{
        controlBlock: {
          massActionPanel: { buttons: [], show: false },
          customFeatures,
        },
      }}
    />
  );
};

export const PairButton: Story = {
  name: 'Пара: цвет кнопки не меняется',
  render: () => (
    <DocPair
      goodText="Кнопка обычного цвета"
      badText="Кнопка подсвечена"
      good={<ButtonTable />}
      bad={<ButtonTable color={textInfo} />}
    />
  ),
};

export const Modes: Story = {
  name: 'Режимы рядом: обрезать и переносить',
  render: () => (
    <Variants
      minWidth={388}
      items={(
        [
          ['Обрезать текст', 'cut'],
          ['Переносить по словам', 'wrap'],
        ] as const
      ).map(([label, mode]) => ({
        label,
        table: (
          <TextTable
            columnConfig={[field('number', 90, mode), comment(290, mode)]}
            height={TALL}
          />
        ),
      }))}
    />
  ),
};

export const CutLines: Story = {
  name: 'Режим «Обрезать»: две строки или одна',
  render: () => (
    <Variants
      minWidth={388}
      items={[
        { label: 'До двух строк, рекомендуем', lines: 2 },
        { label: 'Одна строка, высота всех строк одинаковая', lines: 1 },
      ].map(({ label, lines }) => ({
        label,
        table: (
          <TextTable
            columnConfig={[
              field('number', 90, 'cut'),
              comment(290, 'cut', lines),
            ]}
            height={TALL}
          />
        ),
      }))}
    />
  ),
};

export const WrapSizes: Story = {
  name: 'Режим «Переносить» в размерах XS, S и M',
  render: () => (
    <Variants
      minWidth={272}
      items={(
        [
          ['XS', 'small', 64],
          ['S', 'medium', 84],
          ['M', 'big', 104],
        ] as const
      ).map(([label, size, numberWidth]) => ({
        label,
        table: (
          <TextTable
            columnConfig={[
              field('number', numberWidth, 'wrap'),
              comment(270 - numberWidth, 'wrap'),
            ]}
            height={TALL}
            config={{ rowSize: { showInControl: false, default: size } }}
          />
        ),
      }))}
    />
  ),
};

/** Первая фраза комментария: помещается в две соседние ячейки */
const subjectOf = (row: PurchaseRow) => commentOf(row).split('. ')[0] ?? '';
/** В примере срок назначен только согласованным заявкам, у остальных ячейка пустая */
const termOf = (row: PurchaseRow) =>
  row.status === 'Согласована' ? row.dueDate : '';

const overlapRows = purchaseRows.slice(0, 12);

const overlapColumns: Column[] = [
  field('number', 90, 'cut'),
  {
    key: 'subject',
    name: 'Комментарий',
    width: 250,
    copyData: subjectOf,
    renderCell: ({ row, theme }) => (
      <Canvas.Container {...cellBox(theme, 'cut')}>
        {longText(subjectOf(row), 'cut', 1)}
      </Canvas.Container>
    ),
  },
  {
    key: 'term',
    name: 'Срок',
    width: 200,
    renderCell: ({ row, theme }) => (
      <Canvas.Container {...cellBox(theme, 'cut')}>
        {longText(termOf(row), 'cut', 1)}
      </Canvas.Container>
    ),
  },
  amount(130, 'cut'),
];

/** Готового режима в библиотеке нет, в примере текст занимает пустую ячейку через объединение */
const overlapRegions = overlapRows
  .filter((row) => !termOf(row) && subjectOf(row).length > 32)
  .map((row) => ({ rowKeys: [row.id], colKeys: ['subject', 'term'] }));

export const Overlap: Story = {
  name: 'Режим «Перекрывать соседние ячейки»',
  render: () => (
    <TextTable
      columnConfig={overlapColumns}
      data={overlapRows}
      config={{
        rowHeight: undefined,
        mergeCells: {
          mergedCellsRegions: overlapRegions,
          rowKeyGetter: (row) => row.id,
        },
      }}
    />
  ),
};

type TreeRow = {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  children?: TreeRow[];
};

const TREE_DEPARTMENTS = ['Управление персоналом', 'Управление делами'];

const treeRows: TreeRow[] = TREE_DEPARTMENTS.map((department) => {
  const children = purchaseRows
    .filter((row) => row.department === department)
    .slice(0, 2)
    .map((row) => ({
      id: row.id,
      title: `${row.number}. ${subjectOf(row)}`,
      amount: row.amount,
      dueDate: row.dueDate,
    }));

  return {
    id: department,
    title: `${department}: закупки на первое полугодие`,
    amount: children.reduce((sum, row) => sum + row.amount, 0),
    dueDate: '',
    children,
  };
});

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение и заявка',
    width: 240,
    renderCell: ({ row }) => longText(row.title, 'cut'),
    subRow: {
      isColumnWithArrow: true,
      renderSubRowCell: ({ row }) => longText(row.title, 'cut'),
    },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 130,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
  {
    key: 'dueDate',
    name: 'Срок',
    width: 120,
    subRow: { parentKeyAsDefault: true },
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
        containerStyle: fitTable(treeColumns, 6, { extraHeight: 114 }),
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
  name: 'Перенос в колонке с уровнями',
  render: () => <TreeTable />,
};

/** Третий круг заявок: найденных строк хватает, чтобы заполнить таблицу */
const searchRows = [
  ...purchaseRows,
  ...purchaseRows.slice(0, 12).map((row, index) => ({
    ...row,
    id: String(purchaseRows.length + index + 1),
    number: `ЗК-${1001 + purchaseRows.length + index}`,
  })),
];

export const WithSearch: Story = {
  name: 'Поиск находит слово в обрезанной части текста',
  render: () => (
    <TextTable
      columnConfig={[
        field('number', 90, 'cut'),
        field('supplier', 160, 'cut'),
        comment(330, 'cut'),
        amount(130, 'cut'),
        field('dueDate', 110, 'cut'),
      ]}
      data={searchRows}
      height={33 + 51 * 6 + 2}
      config={{
        searching: { enabled: true, defaultSearchQuery: 'прилож' },
        controlBlock: { massActionPanel: { buttons: [], show: false } },
      }}
    />
  ),
};
