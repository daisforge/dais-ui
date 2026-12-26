import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  addNotification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconBellOutline,
  IconCalendarOutline,
  IconCopyOutline,
  IconDone,
  IconDoneCircleFill,
  IconExportOutline,
} from '@ui-kit/icons';
import { textPositive } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  purchaseRowsLong,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Чекбоксы и массовые действия',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, RowId, Record<string, never>>;
type Panel = NonNullable<
  NonNullable<Config['controlBlock']>['massActionPanel']
>;
type Action = Panel['buttons'][number];

const CHECKBOXES = 32;
/** Колонка номеров строк, пока в таблице меньше ста строк */
const NUMBERS = 32;

const noop = () => undefined;

const pick = (...list: [key: string, width: number][]): Column[] =>
  list.map(([key, width]) => ({
    ...(purchaseColumns.find((column) => column.key === key) as Column),
    width,
  }));

const mainColumns = pick(
  ['number', 96],
  ['supplier', 220],
  ['amount', 140],
  ['status', 180],
  ['dueDate', 130],
);

/** Две колонки помещаются в треть страницы */
const shortColumns = pick(['number', 84], ['supplier', 156]);

/** Действия панели. Размер кнопкам не задаём, его подбирает сама панель */
const approve: Action = {
  type: 'button',
  text: 'Согласовать',
  view: 'accent',
  contentLeft: <IconDone size="s" color="inherit" />,
  onClick: noop,
};

const exportRows: Action = {
  type: 'button',
  text: 'Выгрузить',
  view: 'secondary',
  contentLeft: <IconExportOutline size="s" color="inherit" />,
  onClick: noop,
};

const remind: Action = {
  type: 'button',
  text: 'Напомнить',
  view: 'secondary',
  contentLeft: <IconBellOutline size="s" color="inherit" />,
  onClick: noop,
};

const changeDate: Action = {
  type: 'button',
  text: 'Сменить срок',
  view: 'secondary',
  contentLeft: <IconCalendarOutline size="s" color="inherit" />,
  onClick: noop,
};

const copyRows: Action = {
  type: 'button',
  text: 'Создать копии',
  view: 'secondary',
  contentLeft: <IconCopyOutline size="s" color="inherit" />,
  onClick: noop,
};

/** Настройки для строк XS: панель тоже XS, её размер задаётся отдельно */
const smallRows = { showInControl: false, default: 'small' as const };

type ActionTableProps = {
  rows?: PurchaseRow[];
  columns?: Column[];
  /** Строки, отмеченные при открытии страницы */
  checked?: RowId[];
  visibleRows?: number;
  extraWidth?: number;
  maxWidth?: number;
  /** Кнопки зависят от отмеченных строк. Без них панели нет */
  actions?: (
    selected: ReadonlySet<RowId>,
    setSelected: (next: ReadonlySet<RowId>) => void,
  ) => Action[];
  panel?: Partial<Panel>;
  selecting?: Partial<NonNullable<Config['selecting']>>;
  config?: Partial<Config>;
};

/** Реестр с чекбоксами и панелью массовых действий */
const ActionTable = ({
  rows = purchaseRows,
  columns = mainColumns,
  checked = [],
  visibleRows = 10,
  extraWidth = 0,
  maxWidth,
  actions,
  panel,
  selecting,
  config,
}: ActionTableProps) => {
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set(checked));
  const [selected, setSelected] = selectedState;
  const size = fitTable(columns, visibleRows, {
    extraWidth: CHECKBOXES + extraWidth,
  });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { ...size, ...(maxWidth && { maxWidth }) },
        selecting: {
          state: selectedState,
          rowKeyGetter: (row) => row.id,
          ...selecting,
        },
        controlBlock: {
          show: false,
          massActionPanel: actions
            ? { buttons: actions(selected, setSelected), ...panel }
            : { buttons: [], show: false },
        },
        ...config,
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};

const notifyDone = (title: string) =>
  addNotification(
    {
      view: 'positive',
      layout: 'horizontal',
      icon: <IconDoneCircleFill size="s" color={textPositive} />,
      title,
    },
    4000,
  );

const RegistryTable = () => {
  const [rows, setRows] = useState(purchaseRows);

  return (
    <ActionTable
      rows={rows}
      checked={['1', '6', '9']}
      visibleRows={12}
      extraWidth={NUMBERS}
      config={{ rowMarkers: { startIndex: 1 } }}
      actions={(selected, setSelected) => [
        {
          ...exportRows,
          // Отметки остаются: с теми же строками можно сделать что-то ещё
          onClick: () => notifyDone(`Выгружено заявок: ${selected.size}`),
        },
        {
          ...approve,
          onClick: () => {
            setRows((prev) =>
              prev.map((row) =>
                selected.has(row.id) ? { ...row, status: 'Согласована' } : row,
              ),
            );
            setSelected(new Set());
            notifyDone(`Согласовано заявок: ${selected.size}`);
          },
        },
      ]}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с чекбоксами и панелью массовых действий',
  render: () => (
    <NotificationsProvider>
      <RegistryTable />
    </NotificationsProvider>
  ),
};

/** Варианты в ряд с подписями, это не «можно» и «нельзя» */
const Variants = ({
  items,
  min = 240,
}: {
  items: { label: string; table: ReactNode }[];
  min?: number;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
      gap: 16,
    }}
  >
    {items.map(({ label, table }) => (
      <div key={label} style={{ minWidth: 0 }}>
        <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
        {table}
      </div>
    ))}
  </div>
);

const nineRows = purchaseRows.slice(0, 9);
const idsOf = (rows: PurchaseRow[]) => rows.map(({ id }) => id);

export const HeaderCheckbox: Story = {
  name: 'Три состояния чекбокса в шапке',
  render: () => (
    <Variants
      items={[
        { label: 'Ничего не выбрано', checked: [] },
        { label: 'Выбрана часть строк', checked: ['2', '3', '5'] },
        { label: 'Выбраны все строки', checked: idsOf(nineRows) },
      ].map(({ label, checked }) => ({
        label,
        table: (
          <ActionTable
            rows={nineRows}
            columns={shortColumns}
            checked={checked}
            visibleRows={9}
          />
        ),
      }))}
    />
  ),
};

const isRejected = ({ status }: PurchaseRow) => status === 'Отклонена';

export const DisabledRows: Story = {
  name: 'Строки, которые нельзя выбрать',
  render: () => (
    <ActionTable
      rows={purchaseRows.slice(0, 10)}
      checked={['1']}
      actions={() => [remind]}
      selecting={{
        rowCheckboxDisabled: isRejected,
        // По умолчанию чекбокс в шапке отмечает и недоступные строки
        summaryChecked: {
          checked: ({ getAllRowsInfo }) =>
            getAllRowsInfo().notDisabledAndNotHiddenAreSelected,
          indeterminate: ({ checkedAll, selectedRowsIds }) =>
            !checkedAll && selectedRowsIds.size > 0,
          getCountOfChecked: ({ selectedRowsIds }) => selectedRowsIds.size,
          onChange: ({
            checkedAll,
            clearButtonClicked,
            getAllRowsInfo,
            setSelectedRowsIds,
          }) =>
            setSelectedRowsIds(
              new Set(
                checkedAll || clearButtonClicked
                  ? []
                  : getAllRowsInfo().notDisabledAndNotHidden,
              ),
            ),
        },
      }}
    />
  ),
};

/** Без иконок на панель помещается больше кнопок */
const textOnly = (action: Action): Action => ({
  ...action,
  contentLeft: undefined,
});

/** Половина страницы: панель XS с одной акцентной кнопкой сюда помещается */
const pairColumns = pick(['number', 80], ['supplier', 160], ['amount', 110]);

const PairTable = ({ actions }: { actions: Action[] }) => (
  <ActionTable
    rows={purchaseRows}
    columns={pairColumns}
    checked={['1', '2']}
    actions={() => actions}
    panel={{ size: 'xs' }}
    config={{
      rowSize: smallRows,
      containerStyle: { height: 320, maxWidth: 376 },
    }}
  />
);

export const PairAccent: Story = {
  name: 'Пара: одна акцентная кнопка и две',
  render: () => (
    <DocPair
      goodText="Одна акцентная кнопка"
      badText="Две акцентные кнопки"
      good={<PairTable actions={[exportRows, approve].map(textOnly)} />}
      bad={
        <PairTable
          actions={[
            { ...textOnly(exportRows), view: 'accent' } as Action,
            textOnly(approve),
          ]}
        />
      }
    />
  ),
};

/** Пять и более действий: лишние продукт сам кладёт в «Ещё» */
const more: Action = {
  type: 'button',
  text: 'Ещё',
  view: 'secondary',
  dropdown: {
    placement: 'top',
    closeOnSelect: true,
    items: [
      { value: 'copy', label: 'Создать копии' },
      { value: 'print', label: 'Напечатать' },
    ],
  },
};

const wideColumns = pick(
  ['number', 100],
  ['supplier', 230],
  ['amount', 160],
  ['status', 190],
  ['dueDate', 150],
);

export const MoreActions: Story = {
  name: 'Больше четырёх действий, кнопка «Ещё»',
  render: () => (
    <ActionTable
      columns={wideColumns}
      checked={['1', '2', '3']}
      actions={() => [
        textOnly(exportRows),
        { ...textOnly(changeDate), text: 'Отложить' } as Action,
        { ...textOnly(remind), text: 'Вернуть' } as Action,
        more,
        textOnly(approve),
      ]}
    />
  ),
};

export const NarrowTable: Story = {
  name: 'Кнопки, которые не поместились',
  render: () => (
    <ActionTable
      checked={['1', '2', '3']}
      maxWidth={680}
      actions={() => [exportRows, remind, changeDate, approve]}
    />
  ),
};

const isDraft = ({ status }: PurchaseRow) => status === 'Черновик';

export const DisabledAction: Story = {
  name: 'Недоступная кнопка с подсказкой',
  render: () => (
    <ActionTable
      checked={['1', '3']}
      actions={(selected) => {
        const hasDraft = purchaseRows.some(
          (row) => selected.has(row.id) && isDraft(row),
        );
        return [
          exportRows,
          {
            ...approve,
            disabled: hasDraft,
            disabledTooltipProps: {
              text: 'Среди выбранных есть черновики',
              placement: 'top',
            },
          },
        ];
      }}
    />
  ),
};

export const WithSidebar: Story = {
  name: 'Свёрнутая панель при открытом сайдбаре',
  render: () => (
    <ActionTable
      checked={['1', '2', '3']}
      maxWidth={875}
      actions={() => [exportRows, approve]}
      config={{
        rightSidebarConfig: {
          enabled: true,
          width: 330,
          defaultOpen: true,
          defaultTabs: [
            { id: 'tableSettings', showInSidebar: false },
            { id: 'filtering', showInSidebar: false },
          ],
        },
        columnsControl: { enable: true },
      }}
    />
  ),
};

export const SizeXS: Story = {
  name: 'Панель для строк размера XS',
  render: () => (
    <ActionTable
      rows={purchaseRowsLong}
      checked={idsOf(purchaseRowsLong)}
      actions={() => [
        exportRows,
        remind,
        { ...copyRows, text: 'Копировать' },
        approve,
      ]}
      panel={{ size: 'xs' }}
      // Без ограничения счётчик показал бы 300
      selecting={{ summaryCounterMaxCount: 99 }}
      config={{ rowSize: smallRows }}
    />
  ),
};
