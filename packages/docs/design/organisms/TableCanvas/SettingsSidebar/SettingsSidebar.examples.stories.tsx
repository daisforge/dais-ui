import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radiobox, RadioGroup } from '@ui-kit/components/Radiobox';
import {
  SegmentGroup,
  SegmentItem,
  SegmentProvider,
} from '@ui-kit/components/Segment';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import { IconBuildingsOutline, IconCoinRubleOutline } from '@ui-kit/icons';
import { textSecondary } from '@ui-kit/tokens';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  commentOf,
  fitTable,
  limitOf,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  purchaseRowsLong,
  purchaseRowsWithIds,
  supplierIdOf,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Правый сайдбар',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;
type StatusFilter = { status: string[] };
type Config = TableConfig<PurchaseRow, unknown, string, StatusFilter>;
type Sidebar = NonNullable<Config['rightSidebarConfig']>;

/** Без номера заявку не узнать, скрыть его нельзя */
const REQUIRED_KEYS = ['number'];

/** В открытой панели помещаются шесть колонок без прокрутки списка */
const VISIBLE_ROWS = 16;

/** Уже 330 px кнопки «Открепить все» и «Сбросить порядок» встают друг под другом */
const NARROW = 330;

const pick = (...keys: string[]) =>
  purchaseColumns.filter((column) => keys.includes(column.key));

const columnsControl = { enable: true, disableHiding: REQUIRED_KEYS };

/** Реестр с открытой панелью настроек */
const SidebarTable = ({
  columnConfig = purchaseColumns,
  rows = purchaseRows,
  visibleRows = VISIBLE_ROWS,
  sidebar,
  config,
}: {
  columnConfig?: readonly Column[];
  rows?: PurchaseRow[];
  visibleRows?: number;
  sidebar?: Partial<Sidebar>;
  config?: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: { height: fitTable([], visibleRows).height },
      columnsControl,
      rightSidebarConfig: { enabled: true, defaultOpen: true, ...sidebar },
      ...config,
    }}
    columnConfig={columnConfig}
    rows={rows}
  />
);

export const Overview: Story = {
  name: 'Реестр с открытым сайдбаром',
  render: () => (
    <SidebarTable
      config={{
        columnsControl: { ...columnsControl, hiddenDefault: ['department'] },
      }}
    />
  ),
};

export const OpenClose: Story = {
  name: 'Открыть и закрыть сайдбар',
  render: () => <SidebarTable sidebar={{ defaultOpen: false }} />,
};

const WIDTHS = [
  { value: '400', label: '400 px', width: 400 },
  { value: '330', label: '330 px', width: NARROW },
  { value: '45%', label: '45% ширины', width: '45%' },
];

const WidthTable = () => {
  const [width, setWidth] = useState<number | string>(400);

  return (
    <SegmentProvider defaultSelected={['400']}>
      <SegmentGroup hasBackground size="s" style={{ marginBottom: 16 }}>
        {WIDTHS.map((item) => (
          <SegmentItem
            key={item.value}
            view="secondary"
            size="s"
            value={item.value}
            label={item.label}
            customHandleSelect={() => setWidth(item.width)}
          />
        ))}
      </SegmentGroup>
      <SidebarTable sidebar={{ width }} />
    </SegmentProvider>
  );
};

export const Width: Story = {
  name: 'Ширина сайдбара',
  render: () => <WidthTable />,
};

/** Одиннадцать колонок: от десяти в панели появляется поиск */
const manyColumns: Column[] = [
  ...pick('number', 'supplier'),
  {
    key: 'supplierId',
    name: 'ID контрагента',
    width: 140,
    renderCell: ({ row }) => supplierIdOf(row.supplier),
    copyData: (row) => supplierIdOf(row.supplier),
  },
  ...pick('department'),
  { key: 'departmentId', name: 'ID подразделения', width: 160 },
  ...pick('amount'),
  {
    key: 'limit',
    name: 'Лимит, ₽',
    width: 130,
    contentFormat: 'number',
  },
  {
    key: 'rest',
    name: 'Остаток, ₽',
    width: 130,
    contentFormat: 'number',
  },
  ...pick('status', 'dueDate'),
  { key: 'comment', name: 'Комментарий', width: 260 },
];

const manyRows = purchaseRowsWithIds.map((row) => ({
  ...row,
  limit: limitOf(row),
  rest: limitOf(row) - row.amount,
  comment: commentOf(row),
}));

export const Anatomy: Story = {
  name: 'Из чего состоит панель',
  render: () => (
    <SidebarTable
      columnConfig={manyColumns}
      rows={manyRows}
      config={{
        columnsControl: {
          ...columnsControl,
          pinnedDefault: ['number'],
          hiddenDefault: ['supplierId', 'departmentId', 'limit'],
        },
      }}
    />
  ),
};

export const Order: Story = {
  name: 'Порядок колонок в панели',
  render: () => (
    <SidebarTable
      config={{
        columnsControl: {
          ...columnsControl,
          pinnedDefault: ['number', 'supplier'],
        },
      }}
    />
  ),
};

export const Instant: Story = {
  name: 'Панель без кнопок',
  render: () => (
    <SidebarTable
      config={{ columnsControl: { ...columnsControl, applyMode: 'instant' } }}
    />
  ),
};

const totalAmount = purchaseRows.reduce((sum, { amount }) => sum + amount, 0);

const GeneralTable = () => {
  const selectedState = useState<ReadonlySet<string>>(() => new Set(['2']));
  const columnConfig: Column[] = pick('number', 'supplier', 'amount').map(
    (column) => ({
      ...column,
      renderSummaryCell: ({ theme }) => {
        const text = {
          number: 'Итого',
          amount: totalAmount.toLocaleString('ru-RU'),
        }[column.key];

        return text ? (
          <Canvas.Container
            direction="row"
            alignItems="center"
            justifyContent={column.key === 'amount' ? 'flex-end' : 'flex-start'}
            padding={{
              left: theme.cellHorizontalPadding,
              right: theme.cellHorizontalPadding,
            }}
          >
            <Canvas.Text>{text}</Canvas.Text>
          </Canvas.Container>
        ) : (
          ''
        );
      },
    }),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { height: fitTable([], 10).height },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        summaryRows: { showDefault: true, showInControl: true },
        columnsControl,
        rightSidebarConfig: { enabled: true, defaultOpen: true },
      }}
      columnConfig={columnConfig}
      rows={purchaseRows}
      bottomSummaryRows={[{ id: 'total' }]}
    />
  );
};

export const GeneralTab: Story = {
  name: 'Вкладка «Общие»',
  render: () => <GeneralTable />,
};

const FilterTable = ({ filters }: { filters: boolean }) => {
  const filteringState = useState<StatusFilter>({ status: [] });
  const columnConfig: Column[] = pick('number', 'status', 'supplier').map(
    (column) =>
      column.key === 'status'
        ? {
            ...column,
            width: 180,
            filtering: {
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
                options: PURCHASE_STATUS_ORDER.map((status) => ({
                  value: status,
                  text: status,
                })),
              },
            },
          }
        : column,
  );

  return (
    <SidebarTable
      columnConfig={columnConfig}
      visibleRows={11}
      sidebar={{
        width: NARROW,
        defaultTabs: [{ id: 'filtering', showInSidebar: filters }],
      }}
      config={{
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
    />
  );
};

export const NoFilters: Story = {
  name: 'Пара: фильтры в шапке, а не в сайдбаре',
  render: () => (
    // Уже 576 px пара встаёт друг под другом: рядом таблице с панелью тесно
    <div style={{ maxWidth: 572 }}>
      <DocPair
        goodText="Фильтр в шапке колонки, в сайдбаре только столбцы"
        badText="Фильтры ещё и в сайдбаре"
        good={<FilterTable filters={false} />}
        bad={<FilterTable filters />}
      />
    </div>
  ),
};

const UNITS = [
  { value: 'rub', label: 'Рубли', name: 'Сумма, ₽', divider: 1 },
  {
    value: 'thousand',
    label: 'Тысячи рублей',
    name: 'Сумма, тыс. ₽',
    divider: 1000,
  },
  {
    value: 'million',
    label: 'Миллионы рублей',
    name: 'Сумма, млн ₽',
    divider: 1000000,
  },
];

const CustomTabTable = () => {
  const [unit, setUnit] = useState('thousand');
  const { name, divider } = UNITS.find(({ value }) => value === unit) ?? {
    name: 'Сумма, ₽',
    divider: 1,
  };
  const columnConfig = pick('number', 'supplier', 'amount', 'status').map(
    (column) => (column.key === 'amount' ? { ...column, name } : column),
  );
  const rows = purchaseRows.map((row) => ({
    ...row,
    amount: row.amount / divider,
  }));

  return (
    <SidebarTable
      columnConfig={columnConfig}
      rows={rows}
      visibleRows={10}
      sidebar={{
        width: NARROW,
        defaultActiveTabId: 'units',
        customTabs: [
          {
            id: 'units',
            label: 'Единицы сумм',
            title: 'Единицы сумм',
            icon: <IconCoinRubleOutline size="s" color="inherit" />,
            content: (
              <>
                <BodyS color={textSecondary} style={{ marginBottom: 16 }}>
                  В чём показывать суммы в таблице
                </BodyS>
                <RadioGroup aria-label="Единицы сумм">
                  {UNITS.map(({ value, label }) => (
                    <Radiobox
                      key={value}
                      name="units"
                      size="s"
                      value={value}
                      label={label}
                      checked={unit === value}
                      onChange={() => setUnit(value)}
                      style={{ marginBottom: 12 }}
                    />
                  ))}
                </RadioGroup>
              </>
            ),
          },
        ],
      }}
    />
  );
};

export const CustomTab: Story = {
  name: 'Своя вкладка продукта',
  render: () => <CustomTabTable />,
};

/** Полоска вкладок у края панели */
const TABS_WIDTH = 44;
const LEFT_WIDTH = 240;
const leftColumns = pick('number', 'supplier', 'amount', 'dueDate');
const departments = [...new Set(purchaseRows.map((row) => row.department))];

const LeftTable = () => {
  const [department, setDepartment] = useState(departments[0]);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(leftColumns, 10, {
          extraWidth: LEFT_WIDTH + TABS_WIDTH,
        }),
        leftSidebarConfig: {
          width: LEFT_WIDTH,
          defaultOpen: true,
          customTabs: [
            {
              id: 'departments',
              label: 'Подразделения',
              icon: <IconBuildingsOutline size="s" color="inherit" />,
              content: (
                <RadioGroup aria-label="Подразделения">
                  {departments.map((item) => (
                    <Radiobox
                      key={item}
                      name="departments"
                      size="s"
                      value={item}
                      label={item}
                      checked={item === department}
                      onChange={() => setDepartment(item)}
                      style={{ marginBottom: 12 }}
                    />
                  ))}
                </RadioGroup>
              ),
            },
          ],
        },
      }}
      columnConfig={leftColumns}
      rows={purchaseRowsLong.filter((row) => row.department === department)}
    />
  );
};

export const LeftPanel: Story = {
  name: 'Панель слева',
  render: () => <LeftTable />,
};
