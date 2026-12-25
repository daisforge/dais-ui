import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '@ui-kit/components/IconButton';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import {
  IconDisclosureLeftOutline,
  IconDisclosureRightOutline,
} from '@ui-kit/icons';
import type { ComponentProps } from 'react';
import { useEffect, useMemo, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow, PurchaseStatus } from '../../../kit/tableDemo';
import {
  compareDueDate,
  compareStatus,
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRowsLong,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Таблица/Пагинация и скролл',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string;
type Filters = { status: PurchaseStatus[] };
type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, RowId, Filters>;
type Pagination = NonNullable<Config['pagination']>;
type SortColumn = NonNullable<
  NonNullable<Config['sorting']>['state']
>[0][number];

/** Высота частей таблицы вне строк */
const PAGINATION = 49;
const TOOLS = 40;
const CHIPS = 33;

const PER_PAGE = 20;
/** Строк видно без прокрутки */
const VISIBLE = 10;

/** «Контрагент» занимает всё свободное место, таблица растягивается на ширину страницы */
const columns: Column[] = purchaseColumns
  .filter(({ key }) => key !== 'department')
  .map((column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
  );

const heightOf = (rowsCount: number, extraHeight = 0) => ({
  height: fitTable([], rowsCount, { extraHeight }).height,
});

const Table = ({
  rows,
  columnConfig = columns,
  config,
}: {
  rows: PurchaseRow[];
  columnConfig?: Column[];
  config: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{ ...tableBase, ...config }}
    columnConfig={columnConfig}
    rows={rows}
  />
);

type PagesProps = {
  data?: PurchaseRow[];
  /** Страница, на которой открывается пример */
  start?: number;
  perPage?: number;
  visibleRows?: number;
  extraHeight?: number;
  columnConfig?: Column[];
  /** Когда значение меняется, открывается первая страница */
  resetKey?: string;
  /** Сколько миллисекунд «загружается» страница */
  delay?: number;
  pagination?: Partial<Pagination> | ((page: PageState) => Partial<Pagination>);
  config?: Partial<Config> | ((page: PageState) => Partial<Config>);
};

type PageState = {
  page: number;
  perPage: number;
  pages: number;
  setPage: (page: number) => void;
};

/** Таблица со страницами: режет строки и возвращает к первой странице, когда меняется их число */
const Pages = ({
  data = purchaseRowsLong,
  start = 1,
  perPage: startPerPage = PER_PAGE,
  visibleRows = VISIBLE,
  extraHeight = 0,
  columnConfig,
  resetKey = '',
  delay = 0,
  pagination = {},
  config = {},
}: PagesProps) => {
  const [page, setPage] = useState(start);
  const [perPage, setPerPage] = useState(startPerPage);
  const [isLoading, setIsLoading] = useState(false);
  const [prevKey, setPrevKey] = useState(resetKey);

  if (prevKey !== resetKey) {
    setPrevKey(resetKey);
    setPage(1);
  }

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => setIsLoading(false), delay);
    return () => clearTimeout(timer);
  }, [isLoading, page, delay]);

  const pages = Math.max(1, Math.ceil(data.length / perPage));
  const current = Math.min(page, pages);
  const open = (next: number) => {
    setPage(next);
    setIsLoading(delay > 0);
  };
  const state = { page: current, perPage, pages, setPage: open };

  return (
    <Table
      rows={data.slice((current - 1) * perPage, current * perPage)}
      columnConfig={columnConfig}
      config={{
        containerStyle: heightOf(visibleRows, PAGINATION + extraHeight),
        isLoading: { boolean: isLoading, skeletonRowsCount: visibleRows },
        pagination: {
          count: data.length,
          perPage,
          value: current,
          responsiveSlots: true,
          onChange: (nextPage, nextPerPage, scrollToTop) => {
            if (nextPerPage && nextPerPage !== perPage) {
              setPerPage(nextPerPage);
              open(1);
            } else if (nextPage) {
              open(nextPage);
            }
            scrollToTop();
          },
          ...(typeof pagination === 'function'
            ? pagination(state)
            : pagination),
        },
        ...(typeof config === 'function' ? config(state) : config),
      }}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с пагинацией',
  render: () => <Pages />,
};

/** Стрелки по бокам от номеров добавляет продукт */
const arrows = ({ page, pages, setPage }: PageState): Partial<Pagination> => ({
  leftContent: (
    <IconButton
      size="s"
      view="clear"
      aria-label="Предыдущая страница"
      disabled={page === 1}
      onClick={() => setPage(page - 1)}
    >
      <IconDisclosureLeftOutline />
    </IconButton>
  ),
  rightContent: (
    <IconButton
      size="s"
      view="clear"
      aria-label="Следующая страница"
      disabled={page === pages}
      onClick={() => setPage(page + 1)}
    >
      <IconDisclosureRightOutline />
    </IconButton>
  ),
});

export const Extras: Story = {
  name: 'Стрелки, число страниц и дополнительный текст',
  render: () => (
    <Pages
      start={5}
      visibleRows={9}
      pagination={(state) => ({
        ...arrows(state),
        hasTotalPages: true,
        helperText: 'Всего 300 заявок',
        // Вместе с «Показывать по» всё помещается только от 970 px
        hasPerPage: false,
      })}
    />
  ),
};

export const LastPage: Story = {
  name: 'Последняя страница',
  render: () => <Pages data={purchaseRowsLong.slice(0, 284)} start={15} />,
};

export const PageLoading: Story = {
  name: 'Страница загружается',
  render: () => <Pages delay={1200} />,
};

export const Numbers: Story = {
  name: 'Номера строк идут подряд',
  render: () => (
    <Pages
      start={2}
      config={({ page, perPage }) => ({
        rowMarkers: { startIndex: (page - 1) * perPage + 1 },
      })}
    />
  ),
};

const filterColumns: Column[] = columns.map((column) => {
  if (column.key === 'number') return { ...column, sortingType: 'stringSort' };
  if (column.key === 'supplier')
    return { ...column, sortingType: 'stringSort' };
  if (column.key === 'amount') return { ...column, sortingType: 'numberSort' };
  if (column.key === 'dueDate')
    return { ...column, sortingType: compareDueDate };
  return {
    ...column,
    sortingType: compareStatus,
    filtering: {
      component: 'select',
      keyInFilterState: 'status',
      valueInRow: (row: PurchaseRow) => row.status,
      filter: {
        typeOfValue: 'multiple',
        filteringType: (selected: string[], status: string) =>
          !selected?.length || selected.includes(status),
      },
      selectOptions: {
        type: 'constant',
        options: PURCHASE_STATUS_ORDER.map((value) => ({ value, text: value })),
      },
    },
  } as Column;
});

const COMPARE: Record<string, (a: PurchaseRow, b: PurchaseRow) => number> = {
  number: (a, b) => a.number.localeCompare(b.number),
  supplier: (a, b) => a.supplier.localeCompare(b.supplier, 'ru'),
  amount: (a, b) => a.amount - b.amount,
  status: compareStatus,
  dueDate: compareDueDate,
};

/** Поиск, фильтр и сортировка по всем строкам, потом деление на страницы. Так это делает продукт */
const QueryTable = () => {
  const [query, setQuery] = useState('');
  const filteringState = useState<Filters>(() => ({ status: ['Согласована'] }));
  const sortingState = useState<readonly SortColumn[]>([]);
  const [{ status }] = filteringState;
  const [sort] = sortingState[0];

  const data = useMemo(() => {
    const text = query.trim().toLowerCase();
    const found = purchaseRowsLong.filter(
      (row) =>
        (!status.length || status.includes(row.status)) &&
        [row.number, row.supplier, row.status, row.dueDate, row.amount].some(
          (value) => String(value).toLowerCase().includes(text),
        ),
    );
    const compare = sort && COMPARE[sort.columnKey];
    if (!compare) return found;
    const sign = sort.direction === 'ASC' ? 1 : -1;
    return found.sort((a, b) => sign * compare(a, b));
  }, [query, status, sort]);

  return (
    <Pages
      // Новый набор строк открывается с первой страницы
      resetKey={JSON.stringify([status, query, sort])}
      data={data}
      columnConfig={filterColumns}
      extraHeight={TOOLS + CHIPS}
      config={{
        controlBlock: { massActionPanel: { buttons: [], show: false } },
        searching: {
          enabled: true,
          manualSearching: true,
          searchQueryState: [query, setQuery],
        },
        sorting: { state: sortingState, manualSorting: true },
        filtering: {
          state: filteringState,
          manualFiltering: true,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
    />
  );
};

export const WithQuery: Story = {
  name: 'Поиск, фильтр и сортировка по всем страницам',
  render: () => <QueryTable />,
};

const SelectingTable = () => {
  const selectedState = useState<ReadonlySet<RowId>>(
    () => new Set(['2', '3', '22']),
  );

  return (
    <Pages
      config={{
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        controlBlock: {
          show: false,
          massActionPanel: {
            buttons: [
              { type: 'button', text: 'Согласовать', view: 'secondary' },
            ],
          },
        },
      }}
    />
  );
};

export const WithSelecting: Story = {
  name: 'Выбор строк на разных страницах',
  render: () => <SelectingTable />,
};

const narrowColumns: Column[] = columns
  .filter(({ key }) => key === 'number' || key === 'supplier')
  .map((column) =>
    column.key === 'number' ? { ...column, width: 96 } : column,
  );

const narrow: ComponentProps<typeof Pages> = {
  columnConfig: narrowColumns,
  visibleRows: 9,
  start: 5,
};

export const PairNarrow: Story = {
  name: 'Пагинация в узкой таблице',
  render: () => (
    <DocPair
      goodText="Пагинация подстраивается под ширину"
      badText="Пагинация вылезает за рамку"
      good={<Pages {...narrow} />}
      bad={<Pages {...narrow} pagination={{ responsiveSlots: false }} />}
    />
  ),
};

const PORTION = 30;

/** Следующая порция приходит через секунду, всего 120 заявок */
const InfiniteTable = ({ total = 120 }: { total?: number }) => {
  const [count, setCount] = useState(PORTION);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => {
      setCount((prev) => Math.min(prev + PORTION, total));
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [isLoading, total]);

  return (
    <Table
      rows={purchaseRowsLong.slice(0, count)}
      config={{
        containerStyle: heightOf(VISIBLE),
        rowMarkers: { startIndex: 1 },
        infinityScroll: {
          isLoading,
          hasMore: count < total,
          onTrigger: () => setIsLoading(true),
        },
      }}
    />
  );
};

export const Infinite: Story = {
  name: 'Бесконечная прокрутка',
  render: () => <InfiniteTable />,
};

export const InfiniteLoading: Story = {
  name: 'Заглушки под загруженными строками',
  render: () => (
    <Table
      rows={purchaseRowsLong.slice(0, 6)}
      config={{
        containerStyle: heightOf(11),
        infinityScroll: {
          isLoading: true,
          hasMore: true,
          onTrigger: () => undefined,
        },
      }}
    />
  ),
};
