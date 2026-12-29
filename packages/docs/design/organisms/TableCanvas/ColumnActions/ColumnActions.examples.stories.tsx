import type { Meta, StoryObj } from '@storybook/react-vite';
import type {
  ColumnConfig,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { useState } from 'react';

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
  title: 'Organisms/TableCanvas/Для дизайнеров/Колонки/Действия с колонками',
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

/** Полоска с шестерёнкой справа от таблицы */
const SIDEBAR_RAIL = 44;
/** Уже 330 px верхние кнопки панели встают друг под другом */
const SIDEBAR_WIDTH = 330;

/** Панель справа открывает сразу «Настройки столбцов», без вкладки фильтров */
const columnsSidebar = {
  enabled: true,
  width: SIDEBAR_WIDTH,
  defaultTabs: [
    { id: 'tableSettings' as const, showInSidebar: false },
    { id: 'filtering' as const, showInSidebar: false },
  ],
};

/** Без номера заявку не узнать, скрыть его нельзя */
const REQUIRED_KEYS = ['number'];

const rows = purchaseRows.slice(0, 9);
/** Чтобы в открытой панели помещался список колонок */
const manyRows = purchaseRows.slice(0, 14);

const pick = (...keys: string[]) =>
  purchaseColumns.filter((column) => keys.includes(column.key));

/** Пять колонок помещаются на странице без горизонтальной прокрутки */
const mainColumns = purchaseColumns.filter(
  (column) => column.key !== 'department',
);

/** Сортировка у суммы и фильтр у статуса, чтобы в шапке были все действия */
const withHeaderIcons = (columns: readonly Column[]): Column[] =>
  columns.map((column) => {
    if (column.key === 'amount') {
      return { ...column, sortingType: 'numberSort' };
    }

    if (column.key === 'number' || column.key === 'supplier') {
      return { ...column, sortingType: 'stringSort' };
    }

    if (column.key !== 'status') {
      return column;
    }

    return {
      ...column,
      sortingType: (a, b) =>
        PURCHASE_STATUS_ORDER.indexOf(a.status) -
        PURCHASE_STATUS_ORDER.indexOf(b.status),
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
    };
  });

/** Таблица с сортировкой, фильтром и нужными странице настройками колонок */
const ColumnsTable = ({
  data = rows,
  columnConfig = mainColumns,
  config = {},
  extraWidth = 0,
}: {
  data?: PurchaseRow[];
  columnConfig?: readonly Column[];
  config?: Partial<Config>;
  extraWidth?: number;
}) => {
  const sortingState = useState<readonly SortColumn[]>([]);
  const filteringState = useState<StatusFilter>({ status: [] });
  const hiddenKeys = config.columnsControl?.hiddenDefault ?? [];
  const visibleColumns = columnConfig.filter(
    ({ key }) => !hiddenKeys.includes(key),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(visibleColumns, data.length, { extraWidth }),
        sorting: { state: sortingState },
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

/** Меню по правой кнопке: пункты и их действия задаёт продукт */
const HeaderMenuTable = () => {
  const [hidden, setHidden] = useState<string[]>([]);
  const sortingState = useState<readonly SortColumn[]>([]);
  const [, setSorting] = sortingState;
  const columnConfig = withHeaderIcons(mainColumns).map((column) => ({
    ...column,
    filtering: undefined,
  }));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, rows.length),
        sorting: { state: sortingState },
        columnsControl: {
          enable: true,
          reorderingHeader: false,
          hiddenState: [hidden, setHidden],
          disableHiding: REQUIRED_KEYS,
        },
        onHeaderContextMenuDropdown: {
          type: 'dropdown',
          getDropdownItems: ({ column }) => [
            ...(columnConfig.find(({ key }) => key === column.key)?.sortingType
              ? [
                  { value: 'ASC', label: 'Сортировать по возрастанию' },
                  { value: 'DESC', label: 'Сортировать по убыванию' },
                ]
              : []),
            ...(REQUIRED_KEYS.includes(column.key)
              ? []
              : [{ value: 'hide', label: 'Скрыть колонку' }]),
          ],
          onItemSelect: (item, { column }) => {
            if (item.value === 'hide') {
              setHidden((prev) => [...prev, column.key]);
            } else {
              setSorting([
                {
                  columnKey: column.key,
                  direction: item.value as SortColumn['direction'],
                },
              ]);
            }
          },
        },
      }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
};

export const Overview: Story = {
  name: 'Действия с колонками в реестре заявок',
  render: () => (
    <ColumnsTable
      data={manyRows}
      columnConfig={withHeaderIcons(purchaseColumns)}
      config={{
        rightSidebarConfig: columnsSidebar,
        columnsControl: {
          enable: true,
          hiddenDefault: ['department'],
          disableHiding: REQUIRED_KEYS,
        },
      }}
      extraWidth={SIDEBAR_RAIL}
    />
  ),
};

export const Resize: Story = {
  name: 'Изменение ширины',
  render: () => <ColumnsTable />,
};

export const MinWidth: Story = {
  name: 'Пара: минимальная ширина',
  render: () => {
    const columns = withHeaderIcons(pick('number', 'supplier', 'amount'));
    const readable: Record<string, number> = {
      number: 90,
      supplier: 150,
      amount: 110,
    };

    return (
      <DocPair
        goodText="Названия и значения читаются"
        badText="Колонки сжаты до предела"
        good={
          <ColumnsTable
            columnConfig={columns.map((column) => ({
              ...column,
              width: readable[column.key],
              minWidth: readable[column.key],
            }))}
          />
        }
        bad={
          <ColumnsTable
            columnConfig={columns.map((column) => ({
              ...column,
              width: column.sortingType ? 66 : 36,
            }))}
          />
        }
      />
    );
  },
};

export const LongName: Story = {
  name: 'Длинное название колонки',
  render: () => (
    <ColumnsTable
      columnConfig={withHeaderIcons(
        pick('number', 'supplier', 'amount', 'status'),
      ).map((column) =>
        column.key === 'amount'
          ? { ...column, name: 'Сумма заявки с учётом доставки, ₽', width: 170 }
          : column,
      )}
    />
  ),
};

export const Reorder: Story = {
  name: 'Перетаскивание колонок',
  render: () => <ColumnsTable config={{ columnsControl: { enable: true } }} />,
};

const LimitsTable = () => {
  const selectedState = useState<ReadonlySet<string>>(() => new Set());

  return (
    <ColumnsTable
      config={{
        columnsControl: {
          enable: true,
          pinnedDefault: ['number', 'supplier'],
        },
        rowMarkers: { startIndex: 1 },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
      }}
      // Номера строк и чекбоксы, по 32 px
      extraWidth={64}
    />
  );
};

export const ReorderLimits: Story = {
  name: 'Ограничения перетаскивания',
  render: () => <LimitsTable />,
};

export const HideFromMenu: Story = {
  name: 'Скрыть колонку через меню',
  render: () => <HeaderMenuTable />,
};

export const HideFromSidebar: Story = {
  name: 'Скрыть и показать колонки в панели',
  render: () => (
    <ColumnsTable
      data={manyRows}
      columnConfig={pick('number', 'supplier', 'amount', 'status')}
      extraWidth={SIDEBAR_RAIL + SIDEBAR_WIDTH}
      config={{
        columnsControl: {
          enable: true,
          hiddenDefault: ['amount'],
          disableHiding: REQUIRED_KEYS,
        },
        rightSidebarConfig: { ...columnsSidebar, defaultOpen: true },
      }}
    />
  ),
};

export const HiddenIndicator: Story = {
  name: 'Линия на месте скрытых колонок',
  render: () => (
    <ColumnsTable
      columnConfig={purchaseColumns}
      config={{
        columnsControl: {
          enable: true,
          reorderingHeader: false,
          hiddenDefault: ['department', 'amount'],
        },
      }}
    />
  ),
};
