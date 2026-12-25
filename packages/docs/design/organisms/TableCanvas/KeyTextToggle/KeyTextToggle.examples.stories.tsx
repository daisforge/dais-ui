import type { Meta, StoryObj } from '@storybook/react-vite';
import type {
  ColumnConfig,
  GridSelection,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  CompactSelection,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRowWithIds } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRowsWithIds,
  supplierIdOf,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Ячейки/Переключатель Ключ-Текст',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Row = PurchaseRowWithIds;
type Column = ColumnConfig<Row>;
type Config = TableConfig<Row, unknown, string, object>;
type Mode = 'key' | 'text' | 'keyText' | 'textKey';

/** Высота тулз-меню над таблицей */
const TOOLS_MENU = 41;

const base = (key: string, width?: number): Column => ({
  ...(purchaseColumns.find((item) => item.key === key) as unknown as Column),
  width,
});

/** Пара колонок: название и его ID. Без ширины колонка с названием занимает свободное место */
const supplier = (width?: number, own: Partial<Column> = {}): Column => ({
  ...base('supplier', width),
  ...own,
  // Одна в паре колонка с ID тоже занимает свободное место
  keyText: ({ keyText }) => ({
    key: 'supplierId',
    name: 'Контрагент ID',
    width: keyText === 'key' ? undefined : 126,
    sortingType: own.sortingType,
  }),
});

const department = (width?: number, own: Partial<Column> = {}): Column => ({
  ...base('department', width),
  ...own,
  keyText: ({ keyText }) => ({
    key: 'departmentId',
    name: 'Подразделение ID',
    width: keyText === 'key' ? undefined : 150,
  }),
});

/** Режим, в котором открывается таблица */
const mode = (value: Mode, showInControl = true) => ({
  showInControl,
  defaultActiveOption: value,
  controlBlock: {},
  sidebar: {},
});

/** Тулз-меню видно, панели массовых действий нет */
const toolsMenu = { massActionPanel: { buttons: [], show: false } };

const rows = purchaseRowsWithIds.slice(0, 9);

const KeyTextTable = ({
  columnConfig,
  data = rows,
  width,
  height,
  config,
}: {
  columnConfig: readonly Column[];
  data?: Row[];
  width: number;
  height?: number;
  config: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: {
        height: height ?? fitTable([], data.length).height,
        maxWidth: width,
      },
      ...config,
    }}
    columnConfig={columnConfig}
    rows={data}
  />
);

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

const registryColumns = [
  base('number', 90),
  supplier(),
  department(),
  base('amount', 126),
];

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «Ключ-текст»',
  render: () => (
    <KeyTextTable
      columnConfig={registryColumns}
      data={purchaseRowsWithIds}
      width={860}
      height={500}
      config={{
        keyText: true,
        searching: { enabled: true },
        rowSize: { showInControl: true, default: 'medium' },
        controlBlock: toolsMenu,
      }}
    />
  ),
};

const MODES: { label: string; value: Mode }[] = [
  { label: 'Ключ', value: 'key' },
  { label: 'Текст', value: 'text' },
  { label: 'Ключ и текст', value: 'keyText' },
  { label: 'Текст и ключ', value: 'textKey' },
];

export const Modes: Story = {
  name: 'Четыре режима рядом',
  render: () => (
    <Variants
      items={MODES.map(({ label, value }) => ({
        label,
        table: (
          <KeyTextTable
            columnConfig={[supplier(), base('amount', 116)]}
            width={420}
            config={{ keyText: mode(value, false) }}
          />
        ),
      }))}
    />
  ),
};

const ToolsMenuTable = ({ label, width }: { label: string; width: number }) => (
  <div style={{ flex: `0 1 ${width}px`, minWidth: 0 }}>
    <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
    <KeyTextTable
      columnConfig={[base('number', 90), supplier(), base('amount', 116)]}
      width={width}
      height={fitTable([], 9, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: true,
        searching: { enabled: true },
        editing: {
          rowKeyGetter: (row) => row.id,
          onRowsChange: () => undefined,
        },
        rowSize: { showInControl: true, default: 'medium' },
        controlBlock: toolsMenu,
      }}
    />
  </div>
);

export const ButtonWidths: Story = {
  name: 'Кнопка на широком и узком экране',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <ToolsMenuTable
        label="Широкая таблица: иконка, подпись, шеврон"
        width={860}
      />
      <ToolsMenuTable label="Узкая: иконка и шеврон" width={456} />
      <ToolsMenuTable label="Очень узкая: внутри списка «⋮»" width={384} />
    </div>
  ),
};

/** У двух заявок контрагент удалён из справочника: ID остался, названия нет */
const rowsWithoutName = rows.map((row) =>
  row.id === '3' || row.id === '6' ? { ...row, supplier: '' } : row,
);

const NameTable = ({ fallback }: { fallback: boolean }) => (
  <KeyTextTable
    columnConfig={[
      base('number', 90),
      supplier(
        undefined,
        fallback
          ? {
              copyData: (row) => row.supplier || row.supplierId,
              renderCell: ({ row, theme }) => (
                <Canvas.Container
                  direction="row"
                  alignItems="center"
                  padding={{
                    left: theme.cellHorizontalPadding,
                    right: theme.cellHorizontalPadding,
                  }}
                >
                  <Canvas.Text
                    color={
                      row.supplier ? theme.textDark : theme.tokens.textTertiary
                    }
                  >
                    {row.supplier || row.supplierId}
                  </Canvas.Text>
                </Canvas.Container>
              ),
            }
          : {},
      ),
      base('amount', 116),
    ]}
    data={rowsWithoutName}
    width={388}
    config={{ keyText: mode('text', false) }}
  />
);

export const PairFallback: Story = {
  name: 'Пара: у записи нет названия',
  render: () => (
    <DocPair
      goodText="Вместо названия серый ID"
      badText="Пустая ячейка"
      good={<NameTable fallback />}
      bad={<NameTable fallback={false} />}
    />
  ),
};

const SortedTable = ({ value, by }: { value: Mode; by: string }) => {
  const sortingState = useState<readonly SortColumn[]>(() => [
    { columnKey: by, direction: 'ASC' },
  ]);

  return (
    <KeyTextTable
      columnConfig={[
        supplier(undefined, { sortingType: 'stringSort' }),
        base('amount', 116),
      ]}
      width={420}
      height={fitTable([], 9, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: mode(value),
        sorting: { state: sortingState },
        controlBlock: toolsMenu,
      }}
    />
  );
};

export const Sorting: Story = {
  name: 'Сортировка по ключу и по тексту',
  render: () => (
    <Variants
      items={[
        {
          label: 'Режим «Ключ», сортировка по ID',
          table: <SortedTable value="key" by="supplierId" />,
        },
        {
          label: 'Режим «Текст», сортировка по названию',
          table: <SortedTable value="text" by="supplier" />,
        },
      ]}
    />
  ),
};

/** Третий круг заявок: найденных строк хватает, чтобы заполнить таблицу */
const searchRows = [
  ...purchaseRowsWithIds,
  ...purchaseRowsWithIds.slice(0, 12).map((row, index) => ({
    ...row,
    id: String(purchaseRowsWithIds.length + index + 1),
    number: `ЗК-${1001 + purchaseRowsWithIds.length + index}`,
  })),
];

export const SearchByKey: Story = {
  name: 'Поиск по ID, когда видно только название',
  render: () => (
    <KeyTextTable
      columnConfig={[
        base('number', 90),
        supplier(undefined, {
          searching: {
            valueInRow: (row) => `${row.supplier} ${row.supplierId}`,
          },
        }),
        department(undefined, {
          searching: {
            valueInRow: (row) => `${row.department} ${row.departmentId}`,
          },
        }),
        base('amount', 126),
      ]}
      data={searchRows}
      width={860}
      height={fitTable([], 9, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: true,
        searching: { enabled: true, defaultSearchQuery: '5021' },
        controlBlock: toolsMenu,
      }}
    />
  ),
};

const selectCell = (x: number, y: number): GridSelection => ({
  current: {
    cell: [x, y],
    range: { x, y, width: 1, height: 1 },
    rangeStack: [],
  },
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
});

const CopyTable = () => {
  const selectionState = useState(() => selectCell(1, 2));

  return (
    <KeyTextTable
      columnConfig={[base('number', 90), supplier(), base('amount', 126)]}
      width={600}
      height={fitTable([], 9, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: mode('keyText'),
        controlBlock: toolsMenu,
        cellsSelection: {
          mode: 'cell',
          state: selectionState,
          focusOnStateChange: false,
        },
        onCellContextMenuDropdown: {
          type: 'dropdown',
          getDropdownItems: ({ column }) => [
            { value: 'cell', label: 'Копировать ячейку' },
            ...(column.key === 'supplier'
              ? [{ value: 'id', label: 'Копировать ID контрагента' }]
              : []),
          ],
          onItemSelect: (item, { column, row }) => {
            const value =
              item.value === 'id'
                ? row.supplierId
                : row[column.key as keyof Row];
            navigator.clipboard.writeText(String(value));
          },
        },
      }}
    />
  );
};

export const CopyMenu: Story = {
  name: 'Копирование ключа и текста',
  render: () => <CopyTable />,
};

const supplierOptions = [
  ...new Set(purchaseRowsWithIds.map((row) => row.supplier)),
].map((name) => ({ value: name, text: name }));

const EditTable = () => {
  const [data, setData] = useState(rows);
  const columnConfig = useMemo(
    () => [
      base('number', 90),
      supplier(undefined, {
        editingCell: {
          component: 'select',
          options: { type: 'constant', options: supplierOptions },
        },
      }),
      base('amount', 126),
    ],
    [],
  );

  return (
    <KeyTextTable
      columnConfig={columnConfig}
      data={data}
      width={600}
      height={fitTable([], 9, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: mode('keyText'),
        controlBlock: toolsMenu,
        editing: {
          defaultEnabled: true,
          showButtons: false,
          rowKeyGetter: (row) => row.id,
          // ID меняется вместе с контрагентом
          onRowsChange: (next) =>
            setData(
              next.map((row) => ({
                ...row,
                supplierId: supplierIdOf(row.supplier),
              })),
            ),
        },
      }}
    />
  );
};

export const EditText: Story = {
  name: 'Правка названия меняет ID',
  render: () => <EditTable />,
};

export const SettingsPanel: Story = {
  name: 'Режим и пара колонок в правом сайдбаре',
  render: () => (
    <KeyTextTable
      columnConfig={[base('number', 90), supplier(), base('amount', 126)]}
      width={860}
      data={purchaseRowsWithIds.slice(0, 14)}
      height={fitTable([], 14, { extraHeight: TOOLS_MENU }).height}
      config={{
        keyText: mode('keyText'),
        controlBlock: toolsMenu,
        columnsControl: { enable: true, reorderingHeader: false },
        rightSidebarConfig: { enabled: true, width: 320, defaultOpen: true },
      }}
    />
  ),
};
