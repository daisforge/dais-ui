import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { ROW_SIZE_TOKENS } from '@ui-kit/components/TableGlide/theming/size-tokens';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseTreeRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseTree,
  purchaseTreeColumns,
  sumOfTree,
  tableBase,
  treeParent,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Иерархия и группировка/Вложенность и иерархия',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Column = ColumnConfig<PurchaseTreeRow>;
type Config = TableConfig<
  PurchaseTreeRow,
  unknown,
  RowId,
  Record<string, never>
>;
type RowSize = keyof typeof ROW_SIZE_TOKENS;

/** Высота тулз-меню над таблицей, ширина чекбоксов и номеров строк */
const TOOLS_MENU = 41;
const CHECKBOXES = 32;
const ROW_NUMBERS = 48;

const LOADING_TIME = 1500;

const toolsMenu = { massActionPanel: { buttons: [], show: false } };

const treeOf = (expandedIdsState?: [Set<RowId>, (next: never) => void]) =>
  ({
    getSubRows: (row) => row.subRows,
    rowKeyGetter: (row) => row.id,
    expandedIdsState: expandedIdsState as never,
  }) satisfies Config['subRows'];

const column = (key: string, own: Partial<Column> = {}): Column =>
  ({
    ...purchaseTreeColumns.find((item) => item.key === key),
    ...own,
  }) as Column;

const department = (title: string) =>
  purchaseTree.find((row) => row.title === title) as PurchaseTreeRow;

/** Подразделение, внутри сразу заявки, без уровня контрагентов */
const shortBranch = (title: string): PurchaseTreeRow =>
  treeParent(
    title,
    (department(title).subRows ?? [])
      .flatMap(({ subRows = [] }) => subRows)
      .sort((a, b) => Number(a.id) - Number(b.id)),
  );

const TreeTable = ({
  columnConfig = purchaseTreeColumns,
  data = purchaseTree,
  expanded = [],
  rowsCount,
  extraWidth,
  extraHeight,
  config,
}: {
  columnConfig?: readonly Column[];
  data?: PurchaseTreeRow[];
  expanded?: RowId[];
  rowsCount: number;
  extraWidth?: number;
  extraHeight?: number;
  config?: Partial<Config>;
}) => {
  const expandedIdsState = useState(() => new Set<RowId>(expanded));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, rowsCount, {
          extraWidth,
          extraHeight,
        }),
        subRows: treeOf(expandedIdsState),
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с иерархией',
  render: () => (
    <TreeTable
      expanded={['Управление делами', 'Бумажный журавль', 'Служба ИТ']}
      rowsCount={13}
    />
  ),
};

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  items,
}: {
  items: { text: string; table: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(272px, 1fr))',
      gap: 16,
    }}
  >
    {items.map(({ text, table }) => (
      <div key={text}>
        <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
        {table}
      </div>
    ))}
  </div>
);

/** Шаг отступа берётся из библиотеки: renders/styleConstants.ts, SUBROW_LVL_INDENT */
const SIZES: { design: string; code: RowSize; step: number; rows: number }[] = [
  { design: 'M', code: 'big', step: 50, rows: 10 },
  { design: 'S', code: 'medium', step: 36, rows: 15 },
  { design: 'XS', code: 'small', step: 28, rows: 24 },
];

const INDENT_COLOR = 'rgba(124, 58, 237, 0.16)';
const HEADER = 33;

/** Четыре уровня: все подразделения, подразделение, контрагент, заявка */
const fourLevels = [
  treeParent('Все подразделения', [
    department('Служба ИТ'),
    ...purchaseTree.filter(({ title }) => title !== 'Служба ИТ'),
  ]),
];

const flatten = (
  rows: readonly PurchaseTreeRow[],
  level = 0,
): { id: string; level: number }[] =>
  rows.flatMap(({ id, subRows = [] }) => [
    { id, level },
    ...flatten(subRows, level + 1),
  ]);

/** Первые строки раскрытого дерева, чтобы таблица любого размера заняла одну высоту без прокрутки */
const firstRows = (rows: readonly PurchaseTreeRow[], count: number) => {
  const visible = new Set(
    flatten(rows)
      .slice(0, count)
      .map(({ id }) => id),
  );
  const cut = (items: readonly PurchaseTreeRow[]): PurchaseTreeRow[] =>
    items
      .filter(({ id }) => visible.has(id))
      .map((row) =>
        row.subRows ? { ...row, subRows: cut(row.subRows) } : row,
      );

  return cut(rows);
};

const IndentTable = ({ code, step, rows }: (typeof SIZES)[number]) => {
  const data = useMemo(() => firstRows(fourLevels, rows), [rows]);
  const levels = flatten(data);
  const { rowHeight, cellHorizontalPadding } = ROW_SIZE_TOKENS[code];
  const columnConfig = [
    column('title', {
      name: 'Название',
      width: 270,
      subRow: {
        isColumnWithArrow: true,
        parentKeyAsDefault: true,
        hideHeaderExpandAllArrow: true,
      },
    }),
  ];
  const [expanded, setExpanded] = useState(
    () => new Set<RowId>(levels.map(({ id }) => id)),
  );
  // Отступы нарисованы поверх, поэтому показаны, пока все строки раскрыты
  const isAllExpanded = levels.every(({ id }) => expanded.has(id));

  return (
    <div style={{ position: 'relative' }}>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          rowSize: { showInControl: false, default: code },
          containerStyle: { ...fitTable(columnConfig, 15) },
          subRows: treeOf([expanded, setExpanded as never]),
        }}
        columnConfig={columnConfig}
        rows={data}
      />
      {isAllExpanded &&
        levels.map(({ id, level }, index) => (
          <div
            key={id}
            style={{
              position: 'absolute',
              left: 1,
              top: HEADER + 1 + rowHeight * index,
              width: cellHorizontalPadding + step * level,
              height: rowHeight - 1,
              backgroundColor: INDENT_COLOR,
              pointerEvents: 'none',
            }}
          />
        ))}
    </div>
  );
};

export const Indents: Story = {
  name: 'Четыре уровня и отступы в размерах M, S и XS',
  render: () => (
    <Variants
      items={SIZES.map((size) => ({
        text: `${size.design}, шаг ${size.step} px`,
        table: <IndentTable {...size} />,
      }))}
    />
  ),
};

const bySupplier = purchaseTree.flatMap(({ subRows = [] }) => subRows);

const shortTitle = (width: number, own: Partial<Column> = {}) =>
  column('title', { name: 'Контрагент / Заявка', width, ...own });

const EXPANDED_PAIR = ['Бумажный журавль', 'Медный чайник'];

export const PairFirstColumn: Story = {
  name: 'Место колонки с уровнями',
  render: () => (
    <DocPair
      goodText="Уровни в первой колонке"
      badText="Уровни в середине таблицы"
      good={
        <TreeTable
          data={bySupplier}
          expanded={EXPANDED_PAIR}
          rowsCount={9}
          columnConfig={[
            shortTitle(210),
            column('amount', { width: 86, name: 'Сумма' }),
            column('dueDate', { width: 90 }),
          ]}
        />
      }
      bad={
        <TreeTable
          data={bySupplier}
          expanded={EXPANDED_PAIR}
          rowsCount={9}
          columnConfig={[
            column('dueDate', { width: 90 }),
            shortTitle(210),
            column('amount', { width: 86, name: 'Сумма' }),
          ]}
        />
      }
    />
  ),
};

const expandColumns = [
  shortTitle(180, { name: 'Контрагент' }),
  column('amount', { width: 90, name: 'Сумма' }),
];

export const ExpandAll: Story = {
  name: 'Кнопка «Раскрыть все» в шапке',
  render: () => (
    <Variants
      items={[
        { text: 'Всё свёрнуто', expanded: [] },
        { text: 'Раскрыта часть', expanded: ['Бумажный журавль'] },
        {
          text: 'Всё раскрыто',
          expanded: flatten(bySupplier).map(({ id }) => id),
        },
      ].map(({ text, expanded }) => ({
        text,
        table: (
          <TreeTable
            data={bySupplier}
            columnConfig={expandColumns}
            expanded={expanded}
            rowsCount={10}
          />
        ),
      }))}
    />
  ),
};

export const Numbers: Story = {
  name: 'Номера строк по уровням',
  render: () => (
    <TreeTable
      expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']}
      rowsCount={12}
      extraWidth={ROW_NUMBERS}
      config={{
        rowMarkers: {
          size: 'm',
          getRowMarker: ({ siblingPath }) =>
            siblingPath.map((index) => index + 1).join('.'),
        },
      }}
    />
  ),
};

const idsOf = (...titles: string[]) =>
  flatten(
    purchaseTree
      .flatMap((row) => [row, ...(row.subRows ?? [])])
      .filter(({ title }) => titles.includes(title)),
  ).map(({ id }) => id);

const CheckboxTable = () => {
  const state = useState<ReadonlySet<RowId>>(
    () => new Set<RowId>(idsOf('Медный чайник', 'Маркетинг')),
  );

  return (
    <TreeTable
      expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']}
      rowsCount={12}
      extraWidth={CHECKBOXES}
      config={{
        selecting: {
          state,
          rowKeyGetter: (row) => row.id,
          selectingRules: { levels: 'all' },
        },
      }}
    />
  );
};

export const Checkboxes: Story = {
  name: 'Чекбоксы в иерархии',
  render: () => <CheckboxTable />,
};

const searchTree = ['Управление делами', 'Служба ИТ', 'Маркетинг'].map(
  department,
);

const has = (row: PurchaseTreeRow, query: string) =>
  row.title.toLowerCase().includes(query);

/** Подходящие строки вместе с родителями. У найденного родителя остаются все вложенные */
const search = (
  rows: readonly PurchaseTreeRow[],
  query: string,
): PurchaseTreeRow[] =>
  rows.flatMap((row) => {
    if (has(row, query)) return [row];
    const subRows = search(row.subRows ?? [], query);
    return subRows.length
      ? [{ ...row, subRows, amount: sumOfTree(subRows) }]
      : [];
  });

/** Родители, внутри которых есть найденные строки */
const parentsOfFound = (
  rows: readonly PurchaseTreeRow[],
  query: string,
): RowId[] =>
  rows.flatMap((row) => {
    const inside = search(row.subRows ?? [], query);
    return inside.length ? [row.id, ...parentsOfFound(inside, query)] : [];
  });

const FIRST_QUERY = 'ЗК-102';

const SearchTable = () => {
  const queryState = useState(FIRST_QUERY);
  const query = queryState[0].trim().toLowerCase();
  // Раскрытие до поиска хранится отдельно и возвращается после сброса
  const usual = useState(
    () => new Set<RowId>(['Управление делами', 'Служба ИТ']),
  );
  const found = useState(
    () => new Set(parentsOfFound(searchTree, FIRST_QUERY.toLowerCase())),
  );
  const [, setFound] = found;

  useEffect(() => {
    if (query) setFound(new Set(parentsOfFound(searchTree, query)));
  }, [query, setFound]);

  const rows = useMemo(
    () => (query ? search(searchTree, query) : searchTree),
    [query],
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(purchaseTreeColumns, 9, {
          extraHeight: TOOLS_MENU,
        }),
        controlBlock: toolsMenu,
        searching: {
          enabled: true,
          manualSearching: true,
          searchQueryState: queryState,
        },
        subRows: treeOf(query ? found : usual),
      }}
      columnConfig={purchaseTreeColumns}
      rows={rows}
    />
  );
};

export const Search: Story = {
  name: 'Поиск в иерархии',
  render: () => <SearchTable />,
};

type TotalsRow = PurchaseTreeRow & {
  count?: number;
  average?: number;
};

const leavesOf = ({ subRows, ...row }: PurchaseTreeRow): PurchaseTreeRow[] =>
  subRows ? subRows.flatMap(leavesOf) : [row];

const withTotals = (row: PurchaseTreeRow): TotalsRow => {
  if (!row.subRows) return row;
  const leaves = leavesOf(row);

  return {
    ...row,
    subRows: row.subRows.map(withTotals),
    count: leaves.length,
    average: Math.round(sumOfTree(leaves) / leaves.length),
  };
};

const totalsRows = purchaseTree.map(withTotals);

const numberColumn = (
  key: 'count' | 'amount' | 'average',
  name: string,
  width: number,
) =>
  column('amount', {
    key,
    name,
    width,
    copyData: (row) => String((row as TotalsRow)[key] ?? ''),
  });

export const Totals: Story = {
  name: 'Суммы и другие итоги в родительских строках',
  render: () => (
    <TreeTable
      data={totalsRows}
      columnConfig={[
        column('title', { width: 310 }),
        numberColumn('count', 'Заявок', 90),
        numberColumn('amount', 'Сумма, ₽', 130),
        numberColumn('average', 'Средняя, ₽', 130),
        column('status', { width: 160 }),
      ]}
      expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']}
      rowsCount={12}
    />
  ),
};

const amountColumn = (editable = false) =>
  column('amount', {
    width: 160,
    subRow: {
      keyOfColumnInSubRow: 'amount',
      contentFormat: 'number',
      ...(editable && { editingCell: { component: 'inputNumber' } }),
    } as Column['subRow'],
  });

const editTree = [
  'Маркетинг',
  'Управление делами',
  'Бухгалтерия',
  'Служба ИТ',
  'Управление персоналом',
].map(shortBranch);

const editColumns = [
  column('title', { name: 'Подразделение / Заявка' }),
  amountColumn(true),
  column('status'),
];

const EditTable = () => {
  const [rows, setRows] = useState(editTree);
  const [saved, setSaved] = useState(editTree);
  const enabled = useState(true);

  return (
    <TreeTable
      data={rows}
      columnConfig={editColumns}
      expanded={['Маркетинг']}
      rowsCount={9}
      extraHeight={TOOLS_MENU}
      config={{
        controlBlock: toolsMenu,
        editing: {
          enabled,
          subRowsKey: 'subRows',
          deepCloneRows: true,
          rowKeyGetter: (row) => row.id,
          // Сумму родителя пересчитывает продукт
          onRowsChange: (changed) =>
            setRows(
              changed.map((row) => ({
                ...row,
                amount: sumOfTree(row.subRows ?? []),
              })),
            ),
          onSave: (close) => {
            setSaved(rows);
            close();
          },
          onCancel: (close) => {
            setRows(saved);
            close();
          },
        },
      }}
    />
  );
};

export const Editing: Story = {
  name: 'Редактирование вложенных строк',
  render: () => <EditTable />,
};

type BranchState = 'closed' | 'loading' | 'error' | 'ready';

type LoadRow = PurchaseTreeRow & {
  kind?: 'skeleton' | 'error' | 'more';
  parent?: string;
  text?: string;
};

const DEPARTMENTS = purchaseTree.map(({ title }) => title);

/** Пока заявок нет, внутри родителя лежат служебные строки: без них у родителя не будет стрелки */
const branchOf = (title: string, state: BranchState): LoadRow => {
  const ready = shortBranch(title);
  if (state === 'ready') return ready;
  if (state === 'error') {
    return {
      ...ready,
      subRows: [
        { id: `${title}-error`, title: '', kind: 'error', parent: title },
      ] as LoadRow[],
    };
  }
  return {
    ...ready,
    subRows: [0, 1, 2].map((index): LoadRow => ({
      id: `${title}-${index}`,
      title: '',
      kind: 'skeleton',
    })),
  };
};

const FIRST_STATES: Record<string, BranchState> = {
  'Управление делами': 'ready',
  'Служба ИТ': 'loading',
  'Управление персоналом': 'error',
  Бухгалтерия: 'closed',
  Маркетинг: 'closed',
};

const skeleton = (width: number) => (
  <Canvas.Skeleton width={width} height={16} roundness={8} />
);

const LoadingTable = () => {
  const [states, setStates] = useState(FIRST_STATES);
  const [expanded, setExpanded] = useState(
    () =>
      new Set<RowId>([
        'Управление делами',
        'Служба ИТ',
        'Управление персоналом',
      ]),
  );

  const load = (title: string) => {
    setStates((prev) => ({ ...prev, [title]: 'loading' }));
    setTimeout(
      () => setStates((prev) => ({ ...prev, [title]: 'ready' })),
      LOADING_TIME,
    );
  };

  const onExpand = (next: Set<RowId> | ((prev: Set<RowId>) => Set<RowId>)) => {
    const ids = typeof next === 'function' ? next(expanded) : next;
    DEPARTMENTS.filter(
      (title) => ids.has(title) && states[title] === 'closed',
    ).forEach(load);
    setExpanded(ids);
  };

  const rows = useMemo(
    () =>
      DEPARTMENTS.map((title) => branchOf(title, states[title] ?? 'closed')),
    [states],
  );

  const skeletonOr = (
    key: 'amount' | 'dueDate',
    justifyContent: 'flex-end' | 'flex-start',
    textOf: (row: PurchaseTreeRow) => string,
  ): Column =>
    column(key, {
      width: 160,
      subRow: {
        keyOfColumnInSubRow: key,
        renderSubRowCell: ({ row }) =>
          (row as LoadRow).kind === 'skeleton' ? (
            <Canvas.Container
              alignItems="center"
              justifyContent={justifyContent}
              style={{ width: '100%' }}
            >
              {skeleton(80)}
            </Canvas.Container>
          ) : (
            <Canvas.Container
              alignItems="center"
              justifyContent={justifyContent}
              style={{ width: '100%' }}
            >
              <Canvas.Text>{textOf(row as PurchaseTreeRow)}</Canvas.Text>
            </Canvas.Container>
          ),
      },
    });

  const columnConfig: Column[] = [
    column('title', {
      name: 'Подразделение / Заявка',
      subRow: {
        isColumnWithArrow: true,
        keyOfColumnInSubRow: 'title',
        renderSubRowCell: ({ row, theme }) => {
          const { kind, parent = '', title } = row as LoadRow;
          if (kind === 'skeleton') return skeleton(180);
          if (kind !== 'error') return title;

          return (
            <Canvas.Container
              direction="row"
              alignItems="center"
              columnGap={12}
            >
              <Canvas.Text color={theme.tokens.textNegative}>
                Не удалось загрузить данные
              </Canvas.Text>
              <Canvas.Link view="accent" onClick={() => load(parent)}>
                Повторить
              </Canvas.Link>
            </Canvas.Container>
          );
        },
      },
    }),
    skeletonOr('amount', 'flex-end', ({ amount = 0 }) =>
      amount.toLocaleString('ru-RU'),
    ),
    skeletonOr('dueDate', 'flex-start', ({ dueDate = '' }) => dueDate),
  ];

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, 15),
        subRows: treeOf([expanded, onExpand as never]),
        // Сообщение об ошибке занимает всю ширину строки
        mergeCells: {
          rowKeyGetter: (row) => row.id,
          mergedCellsRegions: DEPARTMENTS.filter(
            (title) => states[title] === 'error',
          ).map((title) => ({
            rowKeys: [`${title}-error`],
            colKeys: ['title', 'amount', 'dueDate'],
          })),
        },
      }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
};

export const Loading: Story = {
  name: 'Загрузка вложенных строк и ошибка',
  render: () => <LoadingTable />,
};

const PORTION = 3;

const MoreTable = () => {
  const [shown, setShown] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState<string>();
  const expandedIdsState = useState(
    () => new Set<RowId>(['Управление делами', 'Служба ИТ']),
  );

  const rows = useMemo(
    () =>
      DEPARTMENTS.map((title): LoadRow => {
        const branch = shortBranch(title);
        const all = branch.subRows ?? [];
        const count = shown[title] ?? PORTION;
        if (count >= all.length) return branch;
        const more: LoadRow = {
          id: `${title}-more`,
          title: `Показать ещё ${Math.min(PORTION, all.length - count)}`,
          text: `Показано ${count} из ${all.length}`,
          kind: 'more',
          parent: title,
        };
        return { ...branch, subRows: [...all.slice(0, count), more] };
      }),
    [shown],
  );

  const showMore = (title: string) => {
    setLoading(title);
    setTimeout(() => {
      setShown((prev) => ({
        ...prev,
        [title]: (prev[title] ?? PORTION) + PORTION,
      }));
      setLoading(undefined);
    }, LOADING_TIME / 2);
  };

  const columnConfig: Column[] = [
    column('title', {
      name: 'Подразделение / Заявка',
      subRow: {
        isColumnWithArrow: true,
        keyOfColumnInSubRow: 'title',
        renderSubRowCell: ({ row, theme }) => {
          const { kind, parent = '', title, text } = row as LoadRow;
          if (kind !== 'more') return title;

          return (
            <Canvas.Container
              direction="row"
              alignItems="center"
              columnGap={16}
            >
              {loading === parent ? (
                <Canvas.Text color={theme.textMedium}>Загрузка…</Canvas.Text>
              ) : (
                <Canvas.Link view="accent" onClick={() => showMore(parent)}>
                  {title}
                </Canvas.Link>
              )}
              <Canvas.Text color={theme.textMedium}>{text ?? ''}</Canvas.Text>
            </Canvas.Container>
          );
        },
      },
    }),
    amountColumn(),
    column('dueDate', { width: 150 }),
  ];

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, 13),
        subRows: treeOf(expandedIdsState),
        mergeCells: {
          rowKeyGetter: (row) => row.id,
          mergedCellsRegions: DEPARTMENTS.map((title) => ({
            rowKeys: [`${title}-more`],
            colKeys: ['title', 'amount', 'dueDate'],
          })),
        },
      }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
};

export const ShowMore: Story = {
  name: '«Показать ещё» внутри родителя',
  render: () => <MoreTable />,
};

export const Pinned: Story = {
  name: 'Закреплённая колонка с уровнями',
  render: () => (
    <TreeTable
      expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']}
      rowsCount={11}
      config={{
        containerStyle: { ...fitTable([], 11), maxWidth: 560 },
        columnsControl: {
          enable: true,
          reorderingHeader: false,
          pinnedDefault: ['title'],
        },
      }}
    />
  ),
};
