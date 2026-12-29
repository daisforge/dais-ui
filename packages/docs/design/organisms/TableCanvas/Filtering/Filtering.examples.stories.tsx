import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { CalendarBaseRange } from '@ui-kit/components/Calendar';
import { Divider } from '@ui-kit/components/Divider';
import type {
  ColumnConfig,
  SortColumn,
  SummaryCellInfoGlideInstance,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  TableCanvas,
  TableFilterSelect,
} from '@ui-kit/components/TableCanvas';
import { TextField } from '@ui-kit/components/TextField';
import { BodyS } from '@ui-kit/components/Typography';
import notFoundImage from '@ui-kit/images/empty-state/not-found-m@3x.webp';
import { shadowDownSoftS, surfaceSolidCard } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useLayoutEffect, useRef, useState } from 'react';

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
  title: 'Organisms/TableCanvas/Для дизайнеров/Колонки/Фильтрация',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Range<T> = { from?: T; to?: T };

type PurchaseFilters = {
  number: string;
  supplier: string[];
  amount: Range<number>;
  status: string[];
  dueDate: Range<Date>;
};

type Column = ColumnConfig<PurchaseRow>;
type Filtering = NonNullable<Column['filtering']>;
type SelectFiltering = Extract<Filtering, { component: 'select' }>;
type CustomFiltering = Extract<Filtering, { component: 'custom' }>;
type Config = TableConfig<PurchaseRow, unknown, string, PurchaseFilters>;

const NO_FILTERS: PurchaseFilters = {
  number: '',
  supplier: [],
  amount: {},
  status: [],
  dueDate: {},
};

const FILTERS_INFO: NonNullable<
  NonNullable<Config['filtering']>['filtersInfo']
> = {
  number: { label: 'Заявка', clearedValue: NO_FILTERS.number },
  supplier: { label: 'Контрагент', clearedValue: NO_FILTERS.supplier },
  amount: { label: 'Сумма', clearedValue: NO_FILTERS.amount },
  status: { label: 'Статус', clearedValue: NO_FILTERS.status },
  dueDate: { label: 'Срок', clearedValue: NO_FILTERS.dueDate },
};

/** Строка с чипами применённых фильтров над шапкой */
const CHIPS_HEIGHT = 34;

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, text: value }));

const SUPPLIERS = [...new Set(purchaseRows.map((row) => row.supplier))].sort(
  (a, b) => a.localeCompare(b, 'ru'),
);

const parseDate = (value: string) => {
  const [day = 1, month = 1, year = 1970] = value.split('.').map(Number);
  return new Date(year, month - 1, day);
};

const formatDate = (date?: Date) => date?.toLocaleDateString('ru-RU') ?? '';
const formatAmount = (amount?: number) =>
  amount === undefined ? '' : `${amount.toLocaleString('ru-RU')} ₽`;

/** Подпись чипа с названием колонки: «Сумма: от 50 000 ₽» */
const rangeLabel = (name: string, from: string, to: string) =>
  `${name}: ${[from && `от ${from}`, to && `до ${to}`].filter(Boolean).join(' ')}`;

const amountLabel = (value: unknown) => {
  const { from, to } = value as Range<number>;
  return rangeLabel('Сумма', formatAmount(from), formatAmount(to));
};

const dueDateLabel = (value: unknown) => {
  const { from, to } = value as Range<Date>;
  return rangeLabel('Срок', formatDate(from), formatDate(to));
};

const isEmptyRange = (value: unknown) => {
  const { from, to } = (value ?? {}) as Range<unknown>;
  return from === undefined && to === undefined;
};

/** Кнопки под содержимым окна фильтра */
const FilterButtons = ({
  cancelText,
  onCancel,
  onApply,
}: {
  cancelText: string;
  onCancel: () => void;
  onApply: () => void;
}) => (
  <Box $css="display: grid; gap: 4px; margin-top: 4px;">
    <Divider />
    <Box $css="display: flex; gap: 4px;">
      <Button
        size="xs"
        stretch
        view="secondary"
        text={cancelText}
        onClick={onCancel}
      />
      <Button
        size="xs"
        stretch
        view="accent"
        text="Применить"
        onClick={onApply}
      />
    </Box>
  </Box>
);

const toNumber = (value: string) => {
  const digits = value.replace(/\D/g, '');
  return digits ? Number(digits) : undefined;
};

/** Диапазон сумм: значение попадает в таблицу по кнопке «Применить» */
const AmountFilter = ({
  value,
  onApply,
}: {
  value: Range<number>;
  onApply: (value: Range<number>) => void;
}) => {
  const [draft, setDraft] = useState(value);
  const field = (key: 'from' | 'to', placeholder: string) => (
    <TextField
      size="xs"
      placeholder={placeholder}
      value={draft[key]?.toLocaleString('ru-RU') ?? ''}
      onChange={(event) =>
        setDraft({ ...draft, [key]: toNumber(event.target.value) })
      }
    />
  );

  return (
    <Box $css="width: 240px; padding: 6px;">
      <Box $css="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px;">
        {field('from', 'От')}
        {field('to', 'До')}
      </Box>
      <FilterButtons
        cancelText="Сбросить"
        onCancel={() => onApply({})}
        onApply={() => onApply(draft)}
      />
    </Box>
  );
};

const statusFiltering: SelectFiltering = {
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
    options: toOptions(PURCHASE_STATUS_ORDER),
  },
};

const supplierFiltering: SelectFiltering = {
  ...statusFiltering,
  keyInFilterState: 'supplier',
  valueInRow: (row) => row.supplier,
  selectOptions: { type: 'constant', options: toOptions(SUPPLIERS) },
};

const amountFiltering: CustomFiltering = {
  component: 'custom',
  keyInFilterState: 'amount',
  valueInRow: (row) => row.amount,
  filter: (value, amount) => {
    const { from = 0, to = Infinity } = (value ?? {}) as Range<number>;
    return Number(amount) >= from && Number(amount) <= to;
  },
  compareWithClearedValue: (_, value) => isEmptyRange(value),
  customRender: ({ headerContextState, setPopoverIsOpen }) => (
    <AmountFilter
      value={(headerContextState.filters?.amount ?? {}) as Range<number>}
      onApply={(amount) => {
        headerContextState.setFilters?.((prev) => ({ ...prev, amount }));
        setPopoverIsOpen(false);
      }}
    />
  ),
};

const dueDateFiltering: CustomFiltering = {
  component: 'custom',
  keyInFilterState: 'dueDate',
  valueInRow: (row) => row.dueDate,
  filter: (value, dueDate) => {
    const { from, to } = (value ?? {}) as Range<Date>;
    const date = parseDate(String(dueDate));
    return (!from || date >= from) && (!to || date <= to);
  },
  compareWithClearedValue: (_, value) => isEmptyRange(value),
  customRender: ({ headerContextState, setPopoverIsOpen }) => {
    const { from, to } = (headerContextState.filters?.dueDate ??
      {}) as Range<Date>;
    return (
      <CalendarBaseRange
        size="s"
        value={[from, to]}
        onChangeValue={([start, end]) => {
          if (!start || !end) {
            return;
          }

          headerContextState.setFilters?.((prev) => ({
            ...prev,
            dueDate: { from: start, to: end },
          }));
          setPopoverIsOpen(false);
        }}
      />
    );
  },
};

const FILTERING: Record<string, Filtering> = {
  number: {
    component: 'input',
    keyInFilterState: 'number',
    valueInRow: (row) => row.number,
    filter: 'includes',
  },
  supplier: supplierFiltering,
  amount: amountFiltering,
  status: statusFiltering,
  dueDate: dueDateFiltering,
};

const SORTING_TYPE: Record<string, Column['sortingType']> = {
  number: 'stringSort',
  supplier: 'stringSort',
  amount: 'numberSort',
  status: compareStatus,
  dueDate: compareDueDate,
};

const columns: Column[] = purchaseColumns.map((column) => ({
  ...column,
  filtering: FILTERING[column.key],
}));

const pick = (...keys: string[]) =>
  columns.filter((column) => keys.includes(column.key));

/** Пять колонок помещаются на странице без горизонтальной прокрутки */
const mainColumns = columns.filter((column) => column.key !== 'department');

const FilteredTable = ({
  data = purchaseRows,
  columnConfig = mainColumns,
  initial = {},
  visibleRows = 9,
  hasChips = true,
  extraWidth = 0,
  config = {},
  filtering = {},
}: {
  data?: PurchaseRow[];
  columnConfig?: Column[];
  initial?: Partial<PurchaseFilters>;
  /** Сколько строк видно без прокрутки */
  visibleRows?: number;
  hasChips?: boolean;
  extraWidth?: number;
  config?: Partial<Config>;
  filtering?: Partial<NonNullable<Config['filtering']>>;
}) => {
  const filteringState = useState<PurchaseFilters>(() => ({
    ...NO_FILTERS,
    ...initial,
  }));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, visibleRows, {
          extraHeight: hasChips ? CHIPS_HEIGHT : 0,
          extraWidth,
        }),
        ...config,
        filtering: {
          state: filteringState,
          filtersInfo: FILTERS_INFO,
          chipOptions: {
            amount: { renderLabel: amountLabel },
            dueDate: { renderLabel: dueDateLabel },
          },
          ...filtering,
        },
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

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

const OverviewTable = () => {
  const sortingState = useState<readonly SortColumn[]>([]);

  return (
    <FilteredTable
      columnConfig={mainColumns.map((column) => ({
        ...column,
        sortingType: SORTING_TYPE[column.key],
      }))}
      visibleRows={10}
      initial={{
        status: ['Черновик', 'На согласовании'],
        amount: { from: 50000 },
      }}
      config={{ sorting: { state: sortingState } }}
    />
  );
};

export const Overview: Story = {
  name: 'Фильтры в реестре заявок',
  render: () => <OverviewTable />,
};

export const HeaderIcon: Story = {
  name: 'Иконка фильтра в шапке',
  render: () => (
    <Sides>
      <Side text="Фильтр не выбран: иконка при наведении">
        <FilteredTable
          columnConfig={pick('number', 'status')}
          visibleRows={10}
          hasChips={false}
          data={purchaseRows.slice(0, 10)}
        />
      </Side>
      <Side text="Фильтр работает: иконка видна всегда">
        <FilteredTable
          columnConfig={pick('number', 'status')}
          initial={{ status: ['Согласована'] }}
        />
      </Side>
    </Sides>
  ),
};

/**
 * Окно фильтра без таблицы, чтобы его было видно сразу. Поле поиска при появлении
 * забирает фокус, и страница прокрутилась бы к примеру, поэтому первые полсекунды
 * содержимое не принимает фокус.
 */
const FilterWindow = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) {
      return undefined;
    }

    element.inert = true;
    const timer = setTimeout(() => {
      element.inert = false;
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        width: 240,
        padding: 2,
        borderRadius: 8,
        backgroundColor: surfaceSolidCard,
        boxShadow: shadowDownSoftS,
      }}
    >
      {children}
    </div>
  );
};

const ListWindow = ({
  options,
  initial = [],
  withButtons = false,
}: {
  options: readonly string[];
  initial?: string[];
  withButtons?: boolean;
}) => {
  const [value, setValue] = useState(initial);

  return (
    <FilterWindow>
      <TableFilterSelect
        mode="multiple"
        size="medium"
        value={value}
        onChange={setValue}
        options={toOptions(options)}
        listMaxHeight="280px"
        listControls={withButtons ? 'slots' : 'default'}
        beforeList={
          withButtons
            ? ({ search, selectAll }) => (
                <>
                  {search}
                  {selectAll}
                </>
              )
            : undefined
        }
        afterList={
          withButtons ? (
            <FilterButtons
              cancelText="Отменить"
              onCancel={() => setValue(initial)}
              onApply={() => undefined}
            />
          ) : undefined
        }
      />
    </FilterWindow>
  );
};

const SingleWindow = ({ options }: { options: readonly string[] }) => {
  const [value, setValue] = useState(options[0] ?? '');

  return (
    <FilterWindow>
      <TableFilterSelect
        mode="single"
        size="medium"
        value={value}
        onChange={setValue}
        options={toOptions(options)}
      />
    </FilterWindow>
  );
};

export const ListWindows: Story = {
  name: 'Окно фильтра со списком',
  render: () => (
    <Sides>
      <Side text="Несколько значений">
        <ListWindow
          options={PURCHASE_STATUS_ORDER}
          initial={['Черновик', 'На согласовании']}
        />
      </Side>
      <Side text="С кнопками">
        <ListWindow
          options={PURCHASE_STATUS_ORDER}
          initial={['Согласована']}
          withButtons
        />
      </Side>
      <Side text="Одно значение">
        <SingleWindow options={['Все статусы', ...PURCHASE_STATUS_ORDER]} />
      </Side>
    </Sides>
  ),
};

const EMPTY_OPTION = 'Пустые ячейки';

/** На чипе с пустыми ячейками видно, в какой колонке они пустые */
const supplierLabel = (value: unknown) => {
  const [first = '', ...rest] = value as string[];
  if (rest.length) {
    return 'Контрагент';
  }

  return first === EMPTY_OPTION ? 'Контрагент: пустые ячейки' : first;
};

/** Черновики и часть заявок на согласовании: контрагент ещё не выбран */
const rowsWithEmpty = purchaseRows.map((row, index) =>
  row.status === 'Черновик' || (index > 11 && row.status === 'На согласовании')
    ? { ...row, supplier: '' }
    : row,
);

export const EmptyCells: Story = {
  name: 'Фильтр по пустым ячейкам',
  render: () => (
    <FilteredTable
      data={rowsWithEmpty}
      columnConfig={mainColumns.map((column) =>
        column.key === 'supplier'
          ? {
              ...column,
              filtering: {
                ...supplierFiltering,
                valueInRow: (row) => row.supplier || EMPTY_OPTION,
                selectOptions: {
                  type: 'constant',
                  options: toOptions([EMPTY_OPTION, ...SUPPLIERS]),
                },
              },
            }
          : column,
      )}
      initial={{ supplier: [EMPTY_OPTION] }}
      filtering={{ chipOptions: { supplier: { renderLabel: supplierLabel } } }}
    />
  ),
};

/* Чипы */

export const Chips: Story = {
  name: 'Чипы применённых фильтров',
  render: () => (
    <FilteredTable
      initial={{
        supplier: [
          'Синий кит',
          'Белый парус',
          'Кленовый лист',
          'Зелёный мост',
          'Горный ручей',
          'Медный чайник',
        ],
        amount: { to: 1500000 },
        dueDate: { from: new Date(2027, 0, 1), to: new Date(2028, 5, 30) },
      }}
    />
  ),
};

export const ChipsScroll: Story = {
  name: 'Много чипов в узкой таблице',
  render: () => (
    <FilteredTable
      initial={{
        number: 'ЗК-10',
        status: ['Черновик', 'На согласовании', 'Согласована'],
        amount: { to: 1500000 },
        dueDate: { from: new Date(2027, 0, 1), to: new Date(2028, 5, 30) },
      }}
      config={{
        containerStyle: {
          ...fitTable(mainColumns, 9, { extraHeight: CHIPS_HEIGHT }),
          maxWidth: 480,
        },
      }}
    />
  ),
};

export const PairChipLabel: Story = {
  name: 'Пара: подпись чипа',
  render: () => {
    const table = (label: string) => (
      <FilteredTable
        columnConfig={pick('number', 'amount')}
        initial={{ amount: { from: 100000 } }}
        filtering={{ chipOptions: { amount: { renderLabel: () => label } } }}
      />
    );

    return (
      <DocPair
        goodText="Видно, что отобрано"
        badText="Число без названия"
        good={table('Сумма: от 100 000 ₽')}
        bad={table('100000')}
      />
    );
  },
};

/* Фильтры в сценариях таблицы */

/**
 * Storybook не раздаёт картинки пустых состояний, вместо каждой видна «Нет записей».
 * Подставляем лупу из библиотеки. В продукте достаточно `variant`.
 */
const NOT_FOUND_PICTURE = `img { content: url("${notFoundImage}"); }`;

const NothingFoundTable = () => {
  const filteringState = useState<PurchaseFilters>(() => ({
    ...NO_FILTERS,
    supplier: ['Тихая гавань'],
    status: ['Согласована'],
  }));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(mainColumns, 9, { extraHeight: CHIPS_HEIGHT }),
        filtering: { state: filteringState, filtersInfo: FILTERS_INFO },
        emptyState: {
          enabled: true,
          size: 'm',
          variant: 'not-found',
          $css: NOT_FOUND_PICTURE,
          buttons: [
            {
              type: 'button',
              props: {
                text: 'Сбросить фильтры',
                view: 'secondary',
                onClick: () => filteringState[1](NO_FILTERS),
              },
            },
          ],
        },
      }}
      columnConfig={mainColumns}
      rows={purchaseRows}
    />
  );
};

export const NothingFound: Story = {
  name: 'Фильтр ничего не нашёл',
  render: () => <NothingFoundTable />,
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

/** Итог считает продукт по строкам, которые прошли те же фильтры */
const getSummary = (filters: PurchaseFilters): Summary => ({
  number: 'Итого',
  amount: purchaseRows
    .filter((row) =>
      mainColumns.every(({ key, filtering }) => {
        const value = filters[key as keyof PurchaseFilters];
        if (filtering?.component === 'custom') {
          return filtering.filter?.(value, filtering.valueInRow?.(row)) ?? true;
        }

        const cell = String(filtering?.valueInRow?.(row) ?? '');
        return Array.isArray(value)
          ? !value.length || value.includes(cell)
          : cell.toLowerCase().includes(String(value).toLowerCase());
      }),
    )
    .reduce((sum, row) => sum + row.amount, 0),
});

const SummaryTable = () => {
  const filteringState = useState<PurchaseFilters>(() => ({
    ...NO_FILTERS,
    status: ['Согласована'],
  }));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(mainColumns, 11, {
          extraHeight: CHIPS_HEIGHT,
        }),
        filtering: {
          state: filteringState,
          filtersInfo: FILTERS_INFO,
          chipOptions: {
            amount: { renderLabel: amountLabel },
            dueDate: { renderLabel: dueDateLabel },
          },
        },
        summaryRows: { showDefault: true, showInControl: false },
      }}
      columnConfig={summaryColumns}
      bottomSummaryRows={[getSummary(filteringState[0])]}
      rows={purchaseRows}
    />
  );
};

export const WithSummary: Story = {
  name: 'Фильтр с итоговой строкой',
  render: () => <SummaryTable />,
};

type TreeRow = {
  id: string;
  title: string;
  amount: number;
  status?: string;
  children?: TreeRow[];
};

const treeRows: TreeRow[] = [
  ...new Set(purchaseRows.map((row) => row.department)),
].map((department) => {
  const children = purchaseRows
    .filter((row) => row.department === department)
    .map(({ id, supplier, amount, status }) => ({
      id,
      title: supplier,
      amount,
      status,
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
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'status',
    name: 'Статус',
    width: 170,
    filtering: {
      ...(statusFiltering as unknown as Extract<
        NonNullable<ColumnConfig<TreeRow>['filtering']>,
        { component: 'select' }
      >),
      valueInRow: (row) => row.status ?? '',
    },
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
  const filteringState = useState<{ status: string[] }>({
    status: ['На согласовании'],
  });
  const expandedIdsState = useState(
    () => new Set<string | number>(treeRows.map((row) => row.id)),
  );
  const { status } = filteringState[0];
  // Отбор по дочерним строкам делает продукт, таблица получает готовые строки
  const visibleRows = status.length
    ? treeRows
        .map((row) => {
          const children = (row.children ?? []).filter((child) =>
            status.includes(child.status ?? ''),
          );
          return {
            ...row,
            children,
            amount: children.reduce((sum, child) => sum + child.amount, 0),
          };
        })
        .filter((row) => row.children.length)
    : treeRows;

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(treeColumns, 9, { extraHeight: CHIPS_HEIGHT }),
        filtering: {
          state: filteringState,
          manualFiltering: true,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
        subRows: {
          getSubRows: (row) => row.children,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
      }}
      columnConfig={treeColumns}
      rows={visibleRows}
    />
  );
};

export const WithTree: Story = {
  name: 'Фильтр в иерархии',
  render: () => <TreeTable />,
};
