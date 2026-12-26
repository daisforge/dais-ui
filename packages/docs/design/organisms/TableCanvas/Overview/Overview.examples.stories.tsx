import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  addNotification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import type {
  ColumnConfig,
  SummaryCellInfoGlideInstance,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { TableTabs } from '@ui-kit/components/TableTabs';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconDone,
  IconDoneCircleFill,
  IconDownload,
  IconExportOutline,
} from '@ui-kit/icons';
import { outlineSolidPrimary, textPositive } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';

import type {
  PurchaseRow,
  PurchaseStatus,
  PurchaseTreeRow,
} from '../../../kit/tableDemo';
import {
  compareDueDate,
  compareStatus,
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  purchaseRowsLong,
  purchaseTree,
  purchaseTreeColumns,
  sumOfTree,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Обзор',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
  decorators: [
    // Ширина жирного текста в итоге меряется один раз. Если шрифт ещё не загрузился,
    // сумма встаёт мимо отступа, поэтому сначала ждём шрифт
    (StoryFn) => {
      const [ready, setReady] = useState(false);
      useEffect(() => {
        document.fonts
          .load('600 14px "SB Sans Text"', 'Итого 0123')
          .finally(() => setReady(true));
      }, []);
      return ready ? <StoryFn /> : <div style={{ minHeight: 320 }} />;
    },
  ],
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Filters = { status: PurchaseStatus[] };
type Total = { label?: string; amount?: number };
type Column = ColumnConfig<PurchaseRow, Total>;
type Config = TableConfig<PurchaseRow, Total, RowId, Filters>;
type SortColumn = NonNullable<
  NonNullable<Config['sorting']>['state']
>[0][number];

/** Высота частей таблицы вместе с рамкой */
const TABS = 41;
const TOOLS = 41;
const HEADER = 33;
const ROW = 32;
const PAGINATION = 49;

const PER_PAGE = 20;
const rowKeyGetter = (row: PurchaseRow) => row.id;
const heightOf = (rowsCount: number, extraHeight = 0) =>
  fitTable([], rowsCount, { extraHeight }).height;

/* Реестр заявок с основными функциями */

const COMPARE: Record<string, (a: PurchaseRow, b: PurchaseRow) => number> = {
  number: (a, b) => a.number.localeCompare(b.number),
  supplier: (a, b) => a.supplier.localeCompare(b.supplier, 'ru'),
  amount: (a, b) => a.amount - b.amount,
  status: compareStatus,
  dueDate: compareDueDate,
};

const statusFiltering: Column['filtering'] = {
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
    options: PURCHASE_STATUS_ORDER.map((value) => ({ value, text: value })),
  },
};

/** «Контрагент» занимает свободное место. Без «Подразделения» всё помещается без прокрутки */
const baseColumns = purchaseColumns
  .filter(({ key }) => key !== 'department')
  .map((column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
  ) as Column[];

const registryColumns: Column[] = baseColumns.map((column) => ({
  ...column,
  sortingType: COMPARE[column.key],
  ...(column.key === 'status' && { filtering: statusFiltering }),
  ...(column.key === 'amount' && {
    editingCell: { component: 'inputNumber' as const },
  }),
}));

type Section = { id: string; label: string; statuses?: PurchaseStatus[] };

const SECTIONS: Section[] = [
  { id: 'all', label: 'Все' },
  {
    id: 'active',
    label: 'В работе',
    statuses: ['Черновик', 'На согласовании'],
  },
  { id: 'closed', label: 'Закрытые', statuses: ['Согласована', 'Отклонена'] },
];

/** Поиск, фильтр и сортировка по всем заявкам, потом деление на страницы. С пагинацией это делает продукт */
const findRows = (
  rows: PurchaseRow[],
  query: string,
  { status }: Filters,
  sort?: SortColumn,
) => {
  const text = query.trim().toLowerCase();
  const found = rows.filter(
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
};

const notify = (title: string) =>
  addNotification(
    {
      view: 'positive',
      layout: 'horizontal',
      icon: <IconDoneCircleFill size="s" color={textPositive} />,
      title,
    },
    4000,
  );

type RegistryProps = {
  rows: PurchaseRow[];
  onChange: (changed: ReadonlyMap<RowId, PurchaseRow>) => void;
};

const Registry = ({ rows, onChange }: RegistryProps) => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(PER_PAGE);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({ status: [] });
  const [sorting, setSorting] = useState<readonly SortColumn[]>([]);
  const [selected, setSelected] = useState<ReadonlySet<RowId>>(
    () => new Set<RowId>(),
  );
  const editingState = useState(false);
  /** Правки до «Сохранить» */
  const [draft, setDraft] = useState<ReadonlyMap<RowId, PurchaseRow>>(
    () => new Map<RowId, PurchaseRow>(),
  );
  const [isEditing] = editingState;

  // Новый набор строк открывается с первой страницы
  const queryKey = JSON.stringify([query, filters, sorting]);
  const [prevKey, setPrevKey] = useState(queryKey);
  if (prevKey !== queryKey) {
    setPrevKey(queryKey);
    setPage(1);
  }

  const found = useMemo(
    () => findRows(rows, query, filters, sorting[0]),
    [rows, query, filters, sorting],
  );
  const current = Math.min(
    page,
    Math.max(1, Math.ceil(found.length / perPage)),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { height: heightOf(10, TOOLS + PAGINATION) },
        rowSize: { showInControl: true, default: 'medium' },
        fullScreenEnabled: true,
        columnsControl: { enable: true, disableHiding: ['number'] },
        rightSidebarConfig: {
          enabled: true,
          defaultTabs: [
            { id: 'tableSettings', showInSidebar: false },
            { id: 'filtering', showInSidebar: false },
          ],
        },
        searching: {
          enabled: true,
          manualSearching: true,
          searchQueryState: [query, setQuery],
        },
        sorting: { state: [sorting, setSorting], manualSorting: true },
        filtering: {
          state: [filters, setFilters],
          manualFiltering: true,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
        selecting: { state: [selected, setSelected], rowKeyGetter },
        editing: {
          enabled: editingState,
          rowKeyGetter,
          onRowsChange: (changed) =>
            setDraft(
              (prev) =>
                new Map([
                  ...prev,
                  ...changed.map((row) => [row.id, row] as const),
                ]),
            ),
          onSave: (close) => {
            onChange(draft);
            setDraft(new Map());
            close();
          },
          onCancel: (close) => {
            setDraft(new Map());
            close();
          },
        },
        controlBlock: {
          rightSideInner: isEditing
            ? []
            : [
                {
                  text: 'Выгрузить',
                  tooltipText: 'Выгрузить',
                  contentLeft: <IconDownload color="inherit" />,
                  dropdownIconRender: () => (
                    <IconDownload size="xs" color="inherit" />
                  ),
                  onClick: () => notify('Файл с заявками готовится'),
                },
              ],
          massActionPanel: {
            // Пока идёт правка, действия с отмеченными строками спрятаны
            ...(isEditing && { show: false }),
            buttons: [
              {
                type: 'button',
                text: 'Выгрузить',
                view: 'secondary',
                contentLeft: <IconExportOutline size="s" color="inherit" />,
                onClick: () => notify(`Выгружено заявок: ${selected.size}`),
              },
              {
                type: 'button',
                text: 'Согласовать',
                view: 'accent',
                contentLeft: <IconDone size="s" color="inherit" />,
                onClick: () => {
                  onChange(
                    new Map(
                      rows
                        .filter(({ id }) => selected.has(id))
                        .map((row) => [
                          row.id,
                          { ...row, status: 'Согласована' },
                        ]),
                    ),
                  );
                  setSelected(new Set());
                  notify(`Согласовано заявок: ${selected.size}`);
                },
              },
            ],
          },
        },
        pagination: {
          count: found.length,
          perPage,
          value: current,
          responsiveSlots: true,
          onChange: (nextPage, nextPerPage, scrollToTop) => {
            if (nextPerPage && nextPerPage !== perPage) {
              setPerPage(nextPerPage);
              setPage(1);
            } else if (nextPage) {
              setPage(nextPage);
            }
            scrollToTop();
          },
        },
      }}
      columnConfig={registryColumns}
      rows={found
        .slice((current - 1) * perPage, current * perPage)
        .map((row) => draft.get(row.id) ?? row)}
    />
  );
};

const RegistryWithTabs = () => {
  const [rows, setRows] = useState(purchaseRowsLong);
  const activeState = useState('all');

  return (
    <TableTabs
      activeTabIdState={activeState}
      tabs={SECTIONS.map(({ id, label }) => ({ tabId: id, label }))}
    >
      {SECTIONS.map(({ id, statuses }) => (
        <TableTabs.TabPanel key={id} tabId={id}>
          <Registry
            rows={
              statuses
                ? rows.filter(({ status }) => statuses.includes(status))
                : rows
            }
            onChange={(changed) =>
              setRows((prev) => prev.map((row) => changed.get(row.id) ?? row))
            }
          />
        </TableTabs.TabPanel>
      ))}
    </TableTabs>
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с основными функциями таблицы',
  render: () => (
    <NotificationsProvider>
      <RegistryWithTabs />
    </NotificationsProvider>
  ),
};

/* Плоская и сводная */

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

/** Итог жирным: подпись слева, сумма справа. Жирный шрифт задаёт продукт */
const renderTotal = <Row extends object>({
  row,
  column,
  theme,
}: SummaryCellInfoGlideInstance<Row, Total>) => {
  const isAmount = column.key === 'amount';
  const text = isAmount ? row.amount?.toLocaleString('ru-RU') : row.label;
  const isLabel = column.key === 'title' || column.key === 'number';
  if (!text || (!isAmount && !isLabel)) return '';

  return (
    <Canvas.Container
      direction="row"
      alignItems="center"
      justifyContent={isAmount ? 'flex-end' : 'flex-start'}
      padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
      }}
      style={{ width: '100%' }}
    >
      <Canvas.Text
        font={theme.baseFontStyle.replace('400', '600')}
        color={theme.textDark}
      >
        {text}
      </Canvas.Text>
    </Canvas.Container>
  );
};

/** Обе таблицы одной высоты: 10 строк S занимают столько же, сколько 16 строк XS */
const PAIR_HEIGHT = heightOf(10);

const flatColumns = purchaseColumns
  .filter(({ key }) => ['number', 'supplier', 'amount'].includes(key))
  .map((column) => ({
    ...column,
    width: { number: 90, supplier: undefined, amount: 120 }[column.key],
  }));

const pivotColumns: ColumnConfig<PurchaseTreeRow, Total>[] = (
  purchaseTreeColumns as ColumnConfig<PurchaseTreeRow, Total>[]
)
  .filter(({ key }) => key === 'title' || key === 'amount')
  .map((column) => ({
    ...column,
    name:
      column.key === 'title'
        ? 'Подразделение / Контрагент / Заявка'
        : column.name,
    width: column.key === 'title' ? undefined : 120,
    renderSummaryCell: renderTotal,
  }));

const PivotTable = () => {
  const expandedIdsState = useState(
    () =>
      new Set<RowId>([
        'Управление делами',
        'Бумажный журавль',
        'Служба ИТ',
        'Синий кит',
      ]),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { height: PAIR_HEIGHT },
        rowSize: { showInControl: false, default: 'small' },
        subRows: {
          getSubRows: (row) => row.subRows,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
        summaryRows: { showDefault: true, showInControl: false },
      }}
      columnConfig={pivotColumns}
      bottomSummaryRows={[{ label: 'Итого', amount: sumOfTree(purchaseTree) }]}
      rows={purchaseTree}
    />
  );
};

export const FlatAndPivot: Story = {
  name: 'Плоская и сводная таблица',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 24,
      }}
    >
      <Captioned text="Плоская: список заявок">
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height: PAIR_HEIGHT },
          }}
          columnConfig={flatColumns}
          rows={purchaseRows}
        />
      </Captioned>
      <Captioned text="Сводная: суммы по подразделениям">
        <PivotTable />
      </Captioned>
    </div>
  ),
};

/* Из чего состоит таблица */

/** Вместе с итогом это 9 строк: меньше таблица не сжимается */
const PARTS_ROWS = 8;

/** Названия частей и их высота, сверху вниз */
const PARTS: [name: string, height: number][] = [
  ['Табы', TABS],
  ['Тулз-меню', TOOLS],
  ['Шапка', HEADER],
  ['Строки и ячейки', ROW * PARTS_ROWS],
  ['Итоговая строка', ROW],
  ['Пагинация', PAGINATION],
];

const partsColumns = baseColumns
  .filter(({ key }) => key !== 'dueDate')
  .map((column) => ({ ...column, renderSummaryCell: renderTotal }));

const PartsTable = () => {
  const activeState = useState('all');
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set<RowId>());
  const [page, setPage] = useState(1);

  return (
    <TableTabs
      activeTabIdState={activeState}
      tabs={SECTIONS.map(({ id, label }) => ({ tabId: id, label }))}
    >
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: {
            height: heightOf(PARTS_ROWS + 1, TOOLS + PAGINATION),
          },
          controlBlock: { massActionPanel: { buttons: [], show: false } },
          searching: { enabled: true },
          fullScreenEnabled: true,
          columnsControl: { enable: true },
          rightSidebarConfig: {
            enabled: true,
            defaultTabs: [
              { id: 'tableSettings', showInSidebar: false },
              { id: 'filtering', showInSidebar: false },
            ],
          },
          selecting: { state: selectedState, rowKeyGetter },
          summaryRows: { showDefault: true, showInControl: false },
          pagination: {
            count: purchaseRowsLong.length,
            perPage: PER_PAGE,
            value: page,
            responsiveSlots: true,
            onChangePageValue: (next) => next && setPage(next),
          },
        }}
        columnConfig={partsColumns}
        bottomSummaryRows={[
          {
            label: 'Итого',
            amount: purchaseRowsLong.reduce(
              (sum, { amount }) => sum + amount,
              0,
            ),
          },
        ]}
        rows={purchaseRowsLong.slice((page - 1) * PER_PAGE, page * PER_PAGE)}
      />
    </TableTabs>
  );
};

/** Подпись части: текст и линия во всю её высоту, слева или справа от таблицы */
const PartLabel = ({
  name,
  height,
  isRight = false,
}: {
  name: string;
  height: number;
  isRight?: boolean;
}) => (
  <div style={{ height, padding: '3px 0', boxSizing: 'border-box' }}>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: isRight ? 'flex-start' : 'flex-end',
        height: '100%',
        [isRight ? 'paddingLeft' : 'paddingRight']: 8,
        [isRight ? 'borderLeft' : 'borderRight']:
          `2px solid ${outlineSolidPrimary}`,
        textAlign: isRight ? 'left' : 'right',
      }}
    >
      <BodyS>{name}</BodyS>
    </div>
  </div>
);

export const Parts: Story = {
  name: 'Из чего состоит таблица',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '124px minmax(0, 1fr) 72px',
        columnGap: 8,
      }}
    >
      <div>
        {PARTS.map(([name, height]) => (
          <PartLabel key={name} name={name} height={height} />
        ))}
      </div>
      <PartsTable />
      <div style={{ paddingTop: TABS + TOOLS }}>
        <PartLabel
          isRight
          name="Правый сайдбар"
          height={HEADER + ROW * (PARTS_ROWS + 1)}
        />
      </div>
    </div>
  ),
};
