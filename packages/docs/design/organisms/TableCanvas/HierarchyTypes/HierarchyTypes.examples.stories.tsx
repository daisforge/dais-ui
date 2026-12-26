import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import type {
  ColumnConfig,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  TableCanvas,
  useRefTableGlobalContainerContext,
} from '@ui-kit/components/TableCanvas';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { IconChevronDown, IconDone, IconTree } from '@ui-kit/icons';
import { textInfo } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import styled from 'styled-components';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseTreeRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  purchaseTree,
  purchaseTreeColumns,
  sumOfTree,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Иерархия и группировка/Типы иерархии',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
/** Древовидная или табличная иерархия */
type HierarchyType = 'tree' | 'merged';

/** Строка дерева, которая знает название своего уровня: оно нужно колонкам табличного вида */
type LevelRow = Omit<PurchaseTreeRow, 'subRows'> & {
  department?: string;
  supplier?: string;
  number?: string;
  subRows?: LevelRow[];
};

type Column = ColumnConfig<LevelRow>;
type Config = TableConfig<LevelRow, unknown, RowId, Record<string, never>>;
type CustomFeature = NonNullable<
  NonNullable<Config['controlBlock']>['customFeatures']
>[number];

const LEVELS = ['department', 'supplier', 'number'] as const;
/** Уровни, у которых есть вложенные строки: их ячейки объединяются */
const PARENT_LEVELS = ['department', 'supplier'];

const withLevels = (row: PurchaseTreeRow, level = 0): LevelRow => ({
  ...row,
  [LEVELS[level] as string]: row.title,
  subRows: row.subRows?.map((child) => withLevels(child, level + 1)),
});

const levelTree = purchaseTree.map((row) => withLevels(row));

const department = (title: string) =>
  levelTree.find((row) => row.title === title) as LevelRow;

const treeColumn = (key: string, width: number, own: Partial<Column> = {}) =>
  ({
    ...purchaseTreeColumns.find((item) => item.key === key),
    width,
    ...own,
  }) as Column;

const flatColumn = (key: string, width: number, own: Partial<Column> = {}) =>
  ({
    ...purchaseColumns.find((item) => item.key === key),
    width,
    ...own,
  }) as Column;

/** Ширины колонок с уровнями и остальных. Колонка дерева занимает место всех трёх уровней */
type Widths = {
  levels: [number, number, number];
  amount: number;
  status?: number;
  dueDate?: number;
};

const WIDE: Widths = {
  levels: [190, 160, 90],
  amount: 120,
  status: 150,
  dueDate: 110,
};

const columnsOf = (type: HierarchyType, widths: Widths): Column[] => {
  const { levels, amount, status, dueDate } = widths;
  const pick = type === 'tree' ? treeColumn : flatColumn;

  return [
    ...(type === 'tree'
      ? [
          treeColumn(
            'title',
            levels.reduce((sum, width) => sum + width, 0),
          ),
        ]
      : LEVELS.map((key, index) => flatColumn(key, levels[index] as number))),
    pick('amount', amount),
    ...(status ? [pick('status', status)] : []),
    ...(dueDate ? [pick('dueDate', dueDate)] : []),
  ];
};

const getSubRows = (row: LevelRow) => row.subRows;
const rowKeyGetter = (row: LevelRow) => row.id;

const TypeTable = ({
  type,
  widths = WIDE,
  rows = levelTree,
  expanded,
  rowsCount,
  extraWidth,
  extraHeight,
  config,
  columnConfig,
}: {
  type: HierarchyType;
  widths?: Widths;
  rows?: LevelRow[];
  expanded?: [Set<RowId>, (next: never) => void];
  rowsCount: number;
  extraWidth?: number;
  extraHeight?: number;
  config?: Partial<Config>;
  columnConfig?: Column[];
}) => {
  const columns = useMemo(
    () => columnConfig ?? columnsOf(type, widths),
    [type, widths, columnConfig],
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columns, rowsCount, {
          extraWidth,
          extraHeight,
        }),
        subRows: {
          getSubRows,
          rowKeyGetter,
          view: type,
          mergedColumns: PARENT_LEVELS,
          expandedIdsState: expanded as never,
        },
        ...config,
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};

const HINT = 'Тип иерархии';

const TYPES: { value: HierarchyType; label: string }[] = [
  { value: 'tree', label: 'Древовидная иерархия' },
  { value: 'merged', label: 'Табличная иерархия' },
];

const typeItems = (type: HierarchyType) =>
  TYPES.map(({ value, label }) => ({
    value,
    label,
    contentLeft: (
      <span
        style={{
          display: 'inline-flex',
          visibility: value === type ? 'visible' : 'hidden',
        }}
      >
        <IconDone size="s" color={textInfo} />
      </span>
    ),
  }));

type TypeButtonProps = {
  type: HierarchyType;
  setType: (type: HierarchyType) => void;
};

const ButtonFace = () => (
  <EmbedIconButton
    size="m"
    aria-label={HINT}
    style={{ width: 56, height: 40, color: 'inherit' }}
  >
    <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <IconTree size="s" color="inherit" />
      <IconChevronDown size="xs" color="inherit" />
    </span>
  </EmbedIconButton>
);

/** Одна кнопка: иконка, шеврон и меню с двумя типами */
const TypeButton = ({ type, setType }: TypeButtonProps) => {
  const tableRef = useRefTableGlobalContainerContext();

  return (
    <Dropdown
      size="s"
      items={typeItems(type)}
      listWidth="240px"
      portal={tableRef}
      onItemSelect={(item) => setType(item.value as HierarchyType)}
    >
      <Tooltip
        text={HINT}
        placement="top"
        trigger="hover"
        usePortal
        hasArrow
        frame={tableRef}
        target={<ButtonFace />}
      />
    </Dropdown>
  );
};

/** На узком экране кнопка уходит в общий список, его пункты задаёт `details` */
const typeFeature = (props: TypeButtonProps): CustomFeature => ({
  value: 'hierarchy-type',
  CustomIconRender: () => <TypeButton {...props} />,
  details: {
    type: 'select',
    label: HINT,
    icon: <IconTree size="s" color="inherit" />,
    value: props.type,
    options: typeItems(props.type),
    onChange: (value) => props.setType(value as HierarchyType),
  },
});

/** Высота тулз-меню и пагинации, ширина чекбоксов и номеров строк */
const TOOLS_MENU = 41;
const CHECKBOXES = 32;
const ROW_NUMBERS = 32;

const useTypeButton = (first: HierarchyType = 'tree') => {
  const [type, setType] = useState(first);
  const controlBlock = useMemo(
    () => ({
      massActionPanel: { buttons: [], show: false },
      customFeatures: [typeFeature({ type, setType })],
    }),
    [type],
  );

  return { type, controlBlock };
};

const FIRST_EXPANDED = ['Управление делами', 'Бумажный журавль', 'Служба ИТ'];

const useExpanded = (ids: RowId[] = FIRST_EXPANDED) =>
  useState(() => new Set<RowId>(ids));

const RegistryTable = () => {
  const { type, controlBlock } = useTypeButton();
  // Раскрытие хранится рядом с таблицей и не пропадает при переключении
  const expanded = useExpanded();

  return (
    <TypeTable
      type={type}
      expanded={expanded}
      rowsCount={13}
      extraHeight={TOOLS_MENU}
      config={{ controlBlock }}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «Тип иерархии»',
  render: () => <RegistryTable />,
};

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  minWidth,
  items,
}: {
  minWidth: number;
  items: { label: string; content: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`,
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

const NARROW: Widths = { levels: [112, 150, 72], amount: 90 };

const compareRows = ['Служба ИТ', 'Маркетинг', 'Бухгалтерия'].map(department);

const CompareTree = () => (
  <TypeTable
    type="tree"
    widths={NARROW}
    rows={compareRows}
    expanded={useExpanded([
      'Служба ИТ',
      'Синий кит',
      'Белый парус',
      'Маркетинг',
      'Бухгалтерия',
    ])}
    rowsCount={14}
  />
);

export const Compare: Story = {
  name: 'Одни и те же заявки в двух типах иерархии',
  render: () => (
    <Variants
      minWidth={400}
      items={[
        { label: 'Древовидная иерархия', content: <CompareTree /> },
        {
          label: 'Табличная иерархия',
          content: (
            <TypeTable
              type="merged"
              widths={NARROW}
              rows={compareRows}
              rowsCount={14}
            />
          ),
        },
      ]}
    />
  ),
};

export const Tabular: Story = {
  name: 'Табличная иерархия',
  render: () => <TypeTable type="merged" rowsCount={11} />,
};

/** Уже остальных: слева ещё номера и чекбоксы */
const WITH_CHECKBOXES: Widths = {
  levels: [180, 155, 84],
  amount: 110,
  status: 146,
  dueDate: 100,
};

const SelectTable = () => {
  const state = useState<ReadonlySet<RowId>>(
    () => new Set<RowId>(['1', '13', '4', '16', '8', '20']),
  );

  return (
    <TypeTable
      type="merged"
      widths={WITH_CHECKBOXES}
      rowsCount={12}
      extraWidth={ROW_NUMBERS + CHECKBOXES}
      config={{
        rowMarkers: { startIndex: 1 },
        selecting: { state, rowKeyGetter },
      }}
    />
  );
};

export const Checkboxes: Story = {
  name: 'Чекбоксы и номера в табличной иерархии',
  render: () => <SelectTable />,
};

/** «Итого» это обычная строка внутри подразделения, её добавляет продукт */
const withTotalRow = (row: LevelRow): LevelRow => ({
  ...row,
  subRows: [
    ...(row.subRows ?? []),
    {
      id: `${row.id}-total`,
      title: 'Итого',
      supplier: 'Итого',
      number: '',
      amount: row.amount,
      status: '',
      dueDate: '',
    },
  ],
});

const totalRows = levelTree.map(withTotalRow);

const TOTAL_WIDTHS: Widths = {
  levels: [210, 190, 110],
  amount: 140,
  dueDate: 120,
};

export const Totals: Story = {
  name: 'Итоги подразделений в табличной иерархии',
  render: () => (
    <TypeTable
      type="merged"
      rows={totalRows}
      widths={TOTAL_WIDTHS}
      rowsCount={12}
    />
  ),
};

/** Меню стоит на странице открытым, под кнопкой */
const OpenMenuBox = styled.div`
  width: 240px;

  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }
`;

const OpenMenu = () => {
  // Меню рисуется внутри этого блока, поэтому ждёт, пока блок появится
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const portal = useMemo(() => ({ current: box }), [box]);

  return (
    <div>
      <ButtonFace />
      <OpenMenuBox ref={setBox}>
        {box && (
          <Dropdown
            alwaysOpened
            size="s"
            items={typeItems('tree')}
            listWidth="240px"
            portal={portal}
          >
            <span />
          </Dropdown>
        )}
      </OpenMenuBox>
    </div>
  );
};

export const Button: Story = {
  name: 'Меню кнопки «Тип иерархии»',
  render: () => <OpenMenu />,
};

const pairColumns = [
  flatColumn('number', 90),
  flatColumn('supplier', 170),
  flatColumn('amount', 110),
];

const flatRows = purchaseRows.map(
  ({ id, number, supplier, amount }): LevelRow => ({
    id,
    title: number,
    number,
    supplier,
    amount,
  }),
);

const FlatWithButton = () => {
  const { controlBlock } = useTypeButton();

  return (
    <TypeTable
      type="tree"
      columnConfig={pairColumns}
      rows={flatRows}
      rowsCount={9}
      extraHeight={TOOLS_MENU}
      config={{ controlBlock, searching: { enabled: true } }}
    />
  );
};

export const PairFlat: Story = {
  name: 'Пара: в плоской таблице кнопки нет',
  render: () => (
    <DocPair
      goodText="В плоской таблице кнопки нет"
      badText="Кнопка есть, но менять нечего"
      good={
        <TypeTable
          type="tree"
          columnConfig={pairColumns}
          rows={flatRows}
          rowsCount={9}
          extraHeight={TOOLS_MENU}
          config={{
            controlBlock: { massActionPanel: { buttons: [], show: false } },
            searching: { enabled: true },
          }}
        />
      }
      bad={<FlatWithButton />}
    />
  ),
};

/** Подходящие строки вместе с родителями. У найденного родителя остаются все вложенные */
const search = (rows: readonly LevelRow[], query: string): LevelRow[] =>
  rows.flatMap((row) => {
    if (row.title.toLowerCase().includes(query)) return [row];
    const subRows = search(row.subRows ?? [], query);
    return subRows.length
      ? [
          {
            ...row,
            subRows,
            amount: sumOfTree(subRows as PurchaseTreeRow[]),
          },
        ]
      : [];
  });

/** Родители, внутри которых есть найденные строки: при поиске они раскрыты */
const parentsOfFound = (rows: readonly LevelRow[], query: string): RowId[] =>
  rows.flatMap((row) => {
    const inside = search(row.subRows ?? [], query);
    return inside.length ? [row.id, ...parentsOfFound(inside, query)] : [];
  });

/** Сортировка по сумме внутри каждого родителя, поэтому ветки не распадаются */
const sortTree = (
  rows: readonly LevelRow[],
  [sort]: readonly SortColumn[],
): LevelRow[] => {
  const sign = sort?.direction === 'DESC' ? -1 : 1;
  const compare = (a: LevelRow, b: LevelRow) =>
    sort ? ((a.amount ?? 0) - (b.amount ?? 0)) * sign : 0;

  return [...rows]
    .sort(compare)
    .map((row) =>
      row.subRows
        ? { ...row, subRows: sortTree(row.subRows, sort ? [sort] : []) }
        : row,
    );
};

const PER_PAGE = 3;
const PAGINATION = 49;

const SwitchTable = () => {
  const { type, controlBlock } = useTypeButton('merged');
  const expanded = useExpanded([
    'Служба ИТ',
    'Белый парус',
    'Маркетинг',
    'Кленовый лист',
  ]);
  // На время поиска раскрытие своё, прежнее возвращается после сброса
  const expandedInSearch = useExpanded([]);
  const [, setExpandedInSearch] = expandedInSearch;
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<readonly SortColumn[]>([
    { columnKey: 'amount', direction: 'DESC' },
  ]);
  const [page, setPage] = useState(1);

  const found = useMemo(() => {
    const text = query.trim().toLowerCase();
    return sortTree(text ? search(levelTree, text) : levelTree, sort);
  }, [query, sort]);

  const rows = useMemo(
    () => found.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    [found, page],
  );

  const columnConfig = useMemo(
    () =>
      columnsOf(type, WIDE).map((column) =>
        column.key === 'amount'
          ? { ...column, sortingType: 'numberSort' as const }
          : column,
      ),
    [type],
  );

  return (
    <TypeTable
      // С пагинацией без key кнопка «Раскрыть все» в дереве может не сработать:
      // список строк для неё не пересчитывается при смене типа
      key={type}
      type={type}
      expanded={query.trim() ? expandedInSearch : expanded}
      rows={rows}
      columnConfig={columnConfig}
      rowsCount={12}
      extraHeight={TOOLS_MENU + PAGINATION}
      config={{
        controlBlock,
        searching: {
          enabled: true,
          manualSearching: true,
          searchQueryState: [
            query,
            (next: string) => {
              setQuery(next);
              setExpandedInSearch(
                new Set(parentsOfFound(levelTree, next.trim().toLowerCase())),
              );
              setPage(1);
            },
          ] as never,
        },
        sorting: { state: [sort, setSort], manualSorting: true },
        pagination: {
          count: found.length,
          perPage: PER_PAGE,
          hasPerPage: false,
          value: page,
          onChange: (next) => {
            if (typeof next === 'number') setPage(next);
          },
        },
      }}
    />
  );
};

export const Switching: Story = {
  name: 'Поиск, сортировка и пагинация при переключении',
  render: () => <SwitchTable />,
};
