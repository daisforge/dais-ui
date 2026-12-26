import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import notFoundImage from '@ui-kit/images/empty-state/not-found-m@3x.webp';
import type { ReactNode } from 'react';
import { useCallback, useMemo, useState } from 'react';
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
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Поиск в таблице',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<
  PurchaseRow,
  unknown,
  string,
  Record<string, unknown>
>;

/** Высота тулз-меню S вместе с рамкой */
const TOOLS = 41;
/** Строка чипов под тулз-меню */
const CHIPS = 34;

/** Панели массовых действий на этой странице нет */
const tools = { massActionPanel: { buttons: [], show: false } };

const pick = (...keys: string[]): Column[] =>
  keys.map(
    (key) => purchaseColumns.find((column) => column.key === key) as Column,
  );

const mainColumns = pick('number', 'supplier', 'amount', 'status', 'dueDate');

const SearchTable = ({
  columns = mainColumns,
  rows = purchaseRows,
  visibleRows = 10,
  extraHeight = 0,
  query,
  searching,
  config,
}: {
  columns?: readonly Column[];
  rows?: PurchaseRow[];
  visibleRows?: number;
  extraHeight?: number;
  /** Запрос, с которым открывается пример */
  query?: string;
  searching?: Partial<Config['searching']>;
  config?: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: fitTable(columns, visibleRows, {
        extraHeight: TOOLS + extraHeight,
      }),
      controlBlock: tools,
      searching: { enabled: true, defaultSearchQuery: query, ...searching },
      ...config,
    }}
    columnConfig={columns}
    rows={rows}
  />
);

export const Overview: Story = {
  name: 'Реестр заявок с поиском',
  render: () => (
    <SearchTable
      query="согласована"
      config={{
        rowSize: { showInControl: true, default: 'medium' },
        fullScreenEnabled: true,
      }}
    />
  ),
};

/** Таблица под полем скрыта: в примере нужно только само поле */
const FieldBox = styled.div`
  max-width: 560px;

  > * {
    min-height: 0 !important;
  }

  .rdg-table-sidebar-layout {
    display: none !important;
  }
`;

const Field = ({ text, query }: { text: string; query?: string }) => (
  <div>
    <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
    <FieldBox>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: { height: 'auto' },
          controlBlock: tools,
          rowSize: { showInControl: true, default: 'medium' },
          fullScreenEnabled: true,
          searching: { enabled: true, defaultSearchQuery: query },
        }}
        columnConfig={mainColumns}
        rows={purchaseRows}
      />
    </FieldBox>
  </div>
);

export const FieldStates: Story = {
  name: 'Поле поиска: пустое, с коротким и длинным запросом',
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <Field text="Пустое поле" />
      <Field text="Короткий запрос" query="кит" />
      <Field text="Длинный запрос" query="серебряный дождь" />
    </div>
  ),
};

export const PartOfWord: Story = {
  name: 'Поиск по части номера',
  render: () => <SearchTable query="зк-101" />,
};

/** Сумма в поиске в двух видах: 1250000 и 1 250 000. Пробел в числе заменён на обычный */
const amountAsShown: Column = {
  ...(pick('amount')[0] as Column),
  searching: {
    valueInRow: ({ amount }) =>
      `${amount} ${amount.toLocaleString('ru-RU').replace(/\s/g, ' ')}`,
  },
};

/** Три колонки помещаются в половину страницы */
const pairColumns = (amount: Column): Column[] => [
  ...pick('number'),
  { ...(pick('supplier')[0] as Column), width: 140 },
  amount,
];

/**
 * Storybook не раздаёт картинки пустых состояний, вместо каждой видна «Нет записей».
 * Подставляем лупу из библиотеки. В продукте достаточно `variant`.
 */
const NOT_FOUND_PICTURE = `img { content: url("${notFoundImage}"); }`;

const emptyState: Config['emptyState'] = {
  enabled: true,
  size: 's',
  variant: 'not-found',
  $css: NOT_FOUND_PICTURE,
};

export const PairAmount: Story = {
  name: 'Поиск суммы с пробелами',
  render: () => (
    <DocPair
      goodText="Сумма ищется так, как показана"
      badText="Такая сумма есть, но поиск её не находит"
      good={
        <SearchTable
          visibleRows={9}
          columns={pairColumns(amountAsShown)}
          query="1 250 000"
          config={{ emptyState }}
        />
      }
      bad={
        <SearchTable
          visibleRows={9}
          columns={pairColumns(pick('amount')[0] as Column)}
          query="1 250 000"
          config={{ emptyState }}
        />
      }
    />
  ),
};

const Captioned = ({
  text,
  children,
}: {
  text: string;
  children: ReactNode;
}) => (
  <div style={{ minWidth: 0 }}>
    <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
    {children}
  </div>
);

export const SearchColumns: Story = {
  name: 'Поиск по всем колонкам и по выбранным',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
      }}
    >
      <Captioned text="По всем колонкам">
        <SearchTable
          columns={pick('number', 'amount', 'dueDate')}
          visibleRows={9}
          query="12"
        />
      </Captioned>
      <Captioned text="Только по номеру заявки">
        <SearchTable
          columns={pick('number', 'amount', 'dueDate').map((column) => ({
            ...column,
            ...(column.key !== 'number' && {
              searching: { valueInRow: () => '' },
            }),
          }))}
          visibleRows={9}
          query="12"
        />
      </Captioned>
    </div>
  ),
};

export const ByEnter: Story = {
  name: 'Поиск по Enter',
  render: () => (
    <SearchTable
      searching={{
        searchOnType: false,
        placeholder: 'Введите запрос и нажмите Enter',
      }}
    />
  ),
};

/** Поле с подсказками само сужается под текст и обрезает его, поэтому ширина задана */
const HistoryBox = styled.div`
  .rdg-control-block-search {
    min-width: 336px !important;
  }
`;

const HistoryTable = () => {
  const [history, setHistory] = useState([
    'Согласована',
    'Синий кит',
    'ЗК-1015',
    'Черновик',
  ]);
  const remember = useCallback((value: string) => {
    const query = value.trim();
    // Короткие обрывки запроса в историю не попадают
    if (query.length < 3) return;
    setHistory((prev) =>
      [query, ...prev.filter((item) => item !== query)].slice(0, 5),
    );
  }, []);
  const suggestions = useMemo(
    () => history.map((label) => ({ label })),
    [history],
  );

  return (
    <HistoryBox>
      <SearchTable
        searching={{
          searchOnType: false,
          placeholder: 'Введите запрос и нажмите Enter',
          onChange: remember,
          autocomplete: {
            suggestions,
            threshold: 0,
            listMaxHeight: '240px',
            listWidth: '320px',
          },
        }}
      />
    </HistoryBox>
  );
};

export const History: Story = {
  name: 'История запросов в поиске',
  render: () => <HistoryTable />,
};

export const NothingFound: Story = {
  name: 'Поиск ничего не нашёл',
  render: () => (
    <SearchTable
      query="деревянный мост"
      config={{ emptyState: { ...emptyState, size: 'm' } }}
    />
  ),
};

const filterColumns: Column[] = mainColumns.map((column) =>
  column.key === 'status'
    ? ({
        ...column,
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
            options: PURCHASE_STATUS_ORDER.map((value) => ({
              value,
              text: value,
            })),
          },
        },
      } as Column)
    : column,
);

const FilterTable = () => {
  const state = useState<Record<string, unknown>>(() => ({
    status: ['На согласовании', 'Черновик'],
  }));

  return (
    <SearchTable
      columns={filterColumns}
      extraHeight={CHIPS}
      query="2027"
      config={{
        filtering: {
          state,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
    />
  );
};

export const WithFilter: Story = {
  name: 'Поиск вместе с фильтром',
  render: () => <FilterTable />,
};
