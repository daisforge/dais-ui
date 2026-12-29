import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { ModalDF } from '@ui-kit/components/ModalDF';
import {
  addNotification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import { PageTitle } from '@ui-kit/components/PageTitle';
import type {
  ColumnConfig,
  GridSelection,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  CompactSelection,
  TableCanvas,
  useRefTableGlobalContainerContext,
} from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { AddRowsIconButtonWithPopover } from '@ui-kit/components/TableContract/ui/AddRowsIconButtonWithPopover';
import { TextField } from '@ui-kit/components/TextField';
import { ToastProvider, useToast } from '@ui-kit/components/Toast';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { IconTableRowAdd, IconUploadOutline } from '@ui-kit/icons';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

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
  title: 'Organisms/TableCanvas/Для дизайнеров/Строки/Добавление строк',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

/** У новой строки ещё нет суммы, а номер заявки она получит при сохранении */
type Row = Omit<PurchaseRow, 'amount'> & { amount?: number; isNew?: boolean };
type Filters = { status: string[] };
type Column = ColumnConfig<Row>;
type Config = TableConfig<Row, unknown, string, Filters>;
type CustomFeature = NonNullable<
  NonNullable<Config['controlBlock']>['customFeatures']
>[number];
type RequiredKey = 'supplier' | 'department' | 'amount';

/** Высота тулз-меню над таблицей и строки с чипами фильтров */
const TOOLS_MENU = 41;
const CHIPS = 34;

const ADD_ROW = 'Добавить строку';
const REQUIRED = 'Обязательное поле не заполнено';

const newRow = (id: string, own: Partial<Row> = {}): Row => ({
  id,
  number: '',
  supplier: '',
  department: '',
  amount: undefined,
  status: 'Черновик',
  dueDate: '',
  isNew: true,
  ...own,
});

const isEmptyRow = (row: Row) =>
  !row.supplier && !row.department && row.amount === undefined;

const isBlank = (value: unknown) =>
  value === undefined || value === null || value === '';

const lastNumber = (rows: readonly Row[]) =>
  Math.max(...rows.map(({ number }) => Number(number.split('-')[1] ?? 0)));

const departments = [...new Set(purchaseRows.map((row) => row.department))].map(
  (value) => ({ value, text: value }),
);

const base = (key: string, width?: number): Column => ({
  ...(purchaseColumns.find((item) => item.key === key) as unknown as Column),
  width,
});

const selectCell = (x: number, y: number): GridSelection => ({
  current: {
    cell: [x, y],
    range: { x, y, width: 1, height: 1 },
    rangeStack: [],
  },
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
});

/** Тулз-меню видно, панели массовых действий нет */
const toolsMenu = { massActionPanel: { buttons: [], show: false } };

const addRowFeature = (addRows: (count: number) => void): CustomFeature => ({
  value: 'add-row',
  label: ADD_ROW,
  Icon: IconTableRowAdd,
  onClick: () => addRows(1),
  canBeCompressedInToolsMenu: false,
});

type RegistryProps = {
  data: Row[];
  /** Какие колонки показать и их ширина. Без ширины колонка занимает свободное место */
  view?: [key: string, width?: number][];
  width?: number;
  /** Сколько строк видно без прокрутки */
  visibleRows?: number;
  extraHeight?: number;
  required?: readonly RequiredKey[];
  startInEdit?: boolean;
  /** Пользователь уже нажал «Сохранить», ошибки видны */
  checked?: boolean;
  /** Активная ячейка при открытии страницы */
  active?: [x: number, y: number];
  /** Кнопка в тулз-меню. По умолчанию добавляет одну строку */
  feature?: (addRows: (count: number) => void, count: number) => CustomFeature;
  /** Порядок и отбор строк, которыми управляет продукт */
  arrange?: (rows: Row[]) => Row[];
  columnExtra?: Partial<Record<string, Partial<Column>>>;
  config?: Partial<Config>;
  onSaved?: (added: Row[]) => void;
};

const NO_REQUIRED: readonly RequiredKey[] = [];
const DEFAULT_VIEW: [string, number?][] = [
  ['number', 96],
  ['supplier', 200],
  ['department', 226],
  ['amount', 140],
  ['status', 180],
];
const NARROW_VIEW: [string, number?][] = [
  ['number', 90],
  ['supplier'],
  ['amount', 120],
];

/** Реестр заявок, в который можно добавить строку: кнопка, ввод, проверка, сохранение и отмена */
const Registry = ({
  data,
  view = DEFAULT_VIEW,
  width = 844,
  visibleRows = data.length,
  extraHeight = TOOLS_MENU,
  required = NO_REQUIRED,
  startInEdit = true,
  checked = false,
  active,
  feature = addRowFeature,
  arrange,
  columnExtra,
  config = {},
  onSaved,
}: RegistryProps) => {
  const tableRef = useRef<DataEditorRef>(null);
  const lastId = useRef(data.length);
  const [rows, setRows] = useState(data);
  const [saved, setSaved] = useState(() => data.filter((row) => !row.isNew));
  const [showErrors, setShowErrors] = useState(checked);
  const enabledState = useState(startInEdit);
  const [isEditing] = enabledState;
  const selectionState = useState<GridSelection>(() =>
    active ? selectCell(...active) : selectCell(-1, -1),
  );

  const addRows = useCallback((count: number) => {
    const added = Array.from({ length: count }, () => {
      lastId.current += 1;
      return newRow(`new-${lastId.current}`);
    });
    setRows((prev) => [...prev, ...added]);
    // Таблица прокрутится к первой новой строке и откроет поле в первой редактируемой ячейке
    tableRef.current?.appendRow(1);
  }, []);

  const hasError = useCallback(
    (row: Row, key: RequiredKey) => required.includes(key) && isBlank(row[key]),
    [required],
  );

  const columnConfig = useMemo<Column[]>(
    () =>
      view.map(([key, columnWidth]) => {
        const column = { ...base(key, columnWidth), ...columnExtra?.[key] };
        const error = {
          value: (row: Row) => showErrors && hasError(row, key as RequiredKey),
          tooltip: () => REQUIRED,
        };
        if (key === 'supplier')
          return {
            ...column,
            editingCell: { component: 'inputString' as const, error },
          };
        if (key === 'amount')
          return {
            ...column,
            editingCell: { component: 'inputNumber' as const, error },
          };
        if (key === 'department')
          return {
            ...column,
            editingCell: {
              component: 'select' as const,
              options: { type: 'constant' as const, options: departments },
              error,
            },
          };
        return column;
      }),
    [view, columnExtra, showErrors, hasError],
  );

  const customFeatures = useMemo(
    () => (isEditing ? [feature(addRows, rows.length)] : []),
    [isEditing, feature, addRows, rows.length],
  );

  const save = (close: () => void) => {
    // Без обязательных колонок пустая строка не сохраняется
    const kept = rows.filter(
      (row) => required.length > 0 || !row.isNew || !isEmptyRow(row),
    );
    if (kept.some((row) => required.some((key) => hasError(row, key)))) {
      setShowErrors(true);
      return;
    }
    let number = lastNumber(kept);
    const added: Row[] = [];
    const next = kept.map((row) => {
      if (!row.isNew) return row;
      number += 1;
      const result = { ...row, number: `ЗК-${number}`, isNew: false };
      added.push(result);
      return result;
    });
    setRows(next);
    setSaved(next);
    setShowErrors(false);
    close();
    if (added.length) onSaved?.(added);
  };

  return (
    <TableCanvas
      refTable={tableRef}
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: fitTable([], visibleRows, { extraHeight }).height,
          maxWidth: width,
        },
        controlBlock: { ...toolsMenu, customFeatures },
        cellsSelection: {
          mode: 'cell',
          state: selectionState,
          // Иначе таблица заберёт фокус при открытии страницы
          focusOnStateChange: false,
        },
        ...config,
        editing: {
          enabled: enabledState,
          rowKeyGetter: (row) => row.id,
          onRowsChange: (changed) =>
            setRows((prev) =>
              prev.map((row) => changed.find(({ id }) => id === row.id) ?? row),
            ),
          onSave: save,
          onCancel: (close) => {
            setRows(saved);
            setShowErrors(false);
            close();
          },
        },
      }}
      columnConfig={columnConfig}
      rows={arrange ? arrange(rows) : rows}
    />
  );
};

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

const REQUIRED_KEYS: readonly RequiredKey[] = ['supplier', 'amount'];

const overviewRows = [...purchaseRows.slice(0, 10), newRow('11')];

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «Добавить строку»',
  render: () => (
    <Registry
      data={overviewRows}
      visibleRows={12}
      active={[1, 10]}
      required={REQUIRED_KEYS}
    />
  ),
};

const shortRows: Row[] = purchaseRows.slice(0, 9);
const withNewRows = (count: number): Row[] => [
  ...shortRows.slice(0, 9 - count),
  ...Array.from({ length: count }, (_, i) => newRow(String(10 - count + i))),
];
const oneAdded = withNewRows(1);
const threeAdded = withNewRows(3);

export const ButtonModes: Story = {
  name: 'Кнопка в просмотре и в режиме редактирования',
  render: () => (
    <Variants
      items={[
        {
          label: 'Просмотр: кнопки нет',
          table: (
            <Registry
              data={shortRows}
              view={NARROW_VIEW}
              width={420}
              startInEdit={false}
            />
          ),
        },
        {
          label: 'Редактирование: кнопка справа в тулз-меню',
          table: <Registry data={shortRows} view={NARROW_VIEW} width={420} />,
        },
      ]}
    />
  ),
};

const countFeature = (addRows: (count: number) => void): CustomFeature => ({
  value: 'add-rows',
  CustomIconRender: () => (
    <AddRowsIconButtonWithPopover
      onSubmit={(count) => count > 0 && addRows(count)}
    />
  ),
  canBeCompressedInToolsMenu: false,
});

export const ClickVariants: Story = {
  name: 'Что происходит по клику: одна строка или окошко с количеством',
  render: () => (
    <Variants
      items={[
        {
          label: 'Сразу одна строка',
          table: (
            <Registry
              data={oneAdded}
              view={NARROW_VIEW}
              width={420}
              active={[1, 8]}
            />
          ),
        },
        {
          label: 'Окошко с количеством: добавлены три строки',
          table: (
            <Registry
              data={threeAdded}
              view={NARROW_VIEW}
              width={420}
              active={[1, 6]}
              feature={countFeature}
            />
          ),
        },
      ]}
    />
  ),
};

const LIMIT = 10;

const LimitedButton = ({
  isFull,
  onClick,
}: {
  isFull: boolean;
  onClick: () => void;
}) => {
  const containerRef = useRefTableGlobalContainerContext();

  return (
    <Tooltip
      text={isFull ? `В реестре может быть не больше ${LIMIT} заявок` : ADD_ROW}
      placement="bottom"
      trigger="hover"
      usePortal
      hasArrow
      frame={containerRef}
      target={
        <span style={{ display: 'flex' }}>
          <EmbedIconButton
            size="m"
            aria-label={ADD_ROW}
            disabled={isFull}
            onClick={onClick}
            style={{ width: 40, height: 40 }}
          >
            <IconTableRowAdd size="s" color="inherit" />
          </EmbedIconButton>
        </span>
      }
    />
  );
};

const limitFeature = (
  addRows: (count: number) => void,
  count: number,
): CustomFeature => ({
  value: 'add-row-limited',
  CustomIconRender: () => (
    <LimitedButton isFull={count >= LIMIT} onClick={() => addRows(1)} />
  ),
  canBeCompressedInToolsMenu: false,
});

export const Limit: Story = {
  name: 'Достигнут лимит строк',
  render: () => (
    <Registry data={purchaseRows.slice(0, LIMIT)} feature={limitFeature} />
  ),
};

/** Заголовок страницы с кнопкой создания, как над любым реестром */
const PageHeader = ({ onCreate }: { onCreate: () => void }) => (
  <PageTitle
    title="Заявки на закупку"
    rightSlot={
      <Button size="s" view="accent" onClick={onCreate}>
        Создать заявку
      </Button>
    }
  />
);

const viewColumns = DEFAULT_VIEW.map(([key, width]) => base(key, width));

const CreateTable = () => {
  const tableRef = useRef<DataEditorRef>(null);
  const [rows, setRows] = useState<Row[]>(() => purchaseRows.slice(0, 9));
  const [opened, setOpened] = useState(false);
  const [supplier, setSupplier] = useState('');
  const [amount, setAmount] = useState('');
  const sum = Number(amount.replace(/\s/g, '').replace(',', '.'));
  const isReady = supplier.trim() !== '' && sum > 0;

  // Новая запись в конце таблицы, прокручиваем к ней
  useEffect(() => {
    if (rows.length > 9) tableRef.current?.scrollTo(0, rows.length - 1);
  }, [rows.length]);

  const close = () => {
    setOpened(false);
    setSupplier('');
    setAmount('');
  };

  const create = () => {
    const number = `ЗК-${lastNumber(rows) + 1}`;
    setRows((prev) => [
      ...prev,
      {
        ...newRow(String(prev.length + 1), { number, supplier, amount: sum }),
        department: 'Управление делами',
        isNew: false,
      },
    ]);
    close();
    addNotification({
      view: 'positive',
      title: `Заявка ${number} создана`,
    });
  };

  return (
    <div style={{ maxWidth: 844 }}>
      <div style={{ marginBottom: 16 }}>
        <PageHeader onCreate={() => setOpened(true)} />
      </div>
      <TableCanvas
        refTable={tableRef}
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(viewColumns, 9),
        }}
        columnConfig={viewColumns}
        rows={rows}
      />
      <ModalDF opened={opened} onClose={close}>
        <ModalDF.Main>
          <ModalDF.Header title="Новая заявка" />
          <ModalDF.Content>
            <div style={{ display: 'grid', gap: 24, minWidth: 420 }}>
              <TextField
                label="Контрагент"
                value={supplier}
                onChange={(event) => setSupplier(event.target.value)}
              />
              <TextField
                label="Сумма, ₽"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </div>
          </ModalDF.Content>
          <ModalDF.Footer
            rightBlock={
              <div style={{ display: 'flex', gap: 8 }}>
                <Button
                  text="Отменить"
                  size="s"
                  view="secondary"
                  onClick={close}
                />
                <Button
                  text="Создать"
                  size="s"
                  view="accent"
                  disabled={!isReady}
                  onClick={create}
                />
              </div>
            }
          />
        </ModalDF.Main>
      </ModalDF>
    </div>
  );
};

export const CreateForm: Story = {
  name: 'Новая запись через форму',
  render: () => (
    <NotificationsProvider>
      <CreateTable />
    </NotificationsProvider>
  ),
};

const narrowColumns = NARROW_VIEW.map(([key, width]) => base(key, width));
const noop = () => undefined;

export const PairButtonPlace: Story = {
  name: 'Пара: где стоит кнопка создания',
  render: () => (
    <DocPair
      goodText="Кнопка на странице над таблицей"
      badText="Кнопка внутри тулз-меню"
      good={
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              height: TOOLS_MENU,
            }}
          >
            <Button size="xs" view="accent" text="Создать заявку" />
          </div>
          <TableCanvas
            tableConfig={{
              ...tableBase,
              containerStyle: { height: fitTable([], 9).height },
            }}
            columnConfig={narrowColumns}
            rows={shortRows}
          />
        </>
      }
      bad={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: {
              height: fitTable([], 9, { extraHeight: TOOLS_MENU }).height,
            },
            controlBlock: {
              ...toolsMenu,
              rightSideInner: [
                { text: 'Создать заявку', view: 'accent', onClick: noop },
              ],
            },
          }}
          columnConfig={narrowColumns}
          rows={shortRows}
        />
      }
    />
  ),
};

const byAmount = (a: Row, b: Row) => (a.amount ?? 0) - (b.amount ?? 0);

/** Новая заявка уже заполнена, но ещё не сохранена */
const filledRow = newRow('new-1', {
  supplier: 'Горный ручей',
  department: 'Управление персоналом',
  amount: 150000,
});

const sortedRows: Row[] = [
  ...purchaseRows.slice(0, 10).sort(byAmount),
  filledRow,
];

const SORTED_COLUMN = { amount: { sortingType: 'numberSort' as const } };

const SortedTable = () => {
  const sortingState = useState<readonly SortColumn[]>(() => [
    { columnKey: 'amount', direction: 'ASC' },
  ]);
  const [[sort]] = sortingState;

  // Порядок считает продукт: сохранённые строки по сортировке, новые внизу
  const arrange = useCallback(
    (rows: Row[]) => {
      const saved = rows.filter((row) => !row.isNew);
      if (sort)
        saved.sort((a, b) =>
          sort.direction === 'ASC' ? byAmount(a, b) : byAmount(b, a),
        );
      return [...saved, ...rows.filter((row) => row.isNew)];
    },
    [sort],
  );

  return (
    <Registry
      data={sortedRows}
      active={[1, 10]}
      arrange={arrange}
      columnExtra={SORTED_COLUMN}
      config={{ sorting: { state: sortingState, manualSorting: true } }}
    />
  );
};

export const WithSorting: Story = {
  name: 'Новая строка в отсортированной таблице',
  render: () => <SortedTable />,
};

const FILTERED_COLUMN: Partial<Record<string, Partial<Column>>> = {
  status: {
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
        options: PURCHASE_STATUS_ORDER.map((value) => ({ value, text: value })),
      },
    },
  },
};

const filteredRows: Row[] = [...purchaseRows, filledRow];

const FilteredTable = () => {
  const { showToast } = useToast();
  const filteringState = useState<Filters>(() => ({ status: ['Согласована'] }));
  const [{ status }] = filteringState;

  // Отбор считает продукт: новая строка видна, пока её не сохранили
  const arrange = useCallback(
    (rows: Row[]) =>
      rows.filter(
        (row) => row.isNew || !status.length || status.includes(row.status),
      ),
    [status],
  );

  return (
    <Registry
      data={filteredRows}
      visibleRows={11}
      extraHeight={TOOLS_MENU + CHIPS}
      active={[1, 10]}
      arrange={arrange}
      columnExtra={FILTERED_COLUMN}
      config={{
        filtering: {
          state: filteringState,
          manualFiltering: true,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
      }}
      onSaved={(added) => {
        if (
          status.length &&
          added.some((row) => !status.includes(row.status))
        ) {
          showToast({
            text: 'Строка добавлена, но скрыта фильтром',
            position: 'top',
            timeout: 5000,
            fade: false,
          });
        }
      }}
    />
  );
};

export const WithFilter: Story = {
  name: 'Новая строка в таблице с фильтром',
  render: () => (
    <ToastProvider>
      <FilteredTable />
    </ToastProvider>
  ),
};

const NO_KEYS: readonly RequiredKey[] = [];

const requiredRows: Row[] = [
  ...purchaseRows.slice(0, 8),
  newRow('9', { department: 'Маркетинг', amount: 64000 }),
];

export const RequiredField: Story = {
  name: 'Обязательная ячейка новой строки не заполнена',
  render: () => (
    <Registry data={requiredRows} required={REQUIRED_KEYS} checked />
  ),
};

export const EmptyRow: Story = {
  name: 'Пустая строка до и после сохранения',
  render: () => (
    <Variants
      items={[
        {
          label: 'До сохранения: новая строка осталась пустой',
          table: (
            <Registry
              data={oneAdded}
              view={NARROW_VIEW}
              width={420}
              required={NO_KEYS}
            />
          ),
        },
        {
          label: 'После сохранения: пустой строки нет',
          table: (
            <Registry
              data={shortRows.slice(0, 8)}
              view={NARROW_VIEW}
              width={420}
              visibleRows={9}
              required={NO_KEYS}
              startInEdit={false}
            />
          ),
        },
      ]}
    />
  ),
};

type TreeRow = {
  id: string;
  title: string;
  number: string;
  amount?: number;
  children?: TreeRow[];
};

const sumOf = (rows: TreeRow[]) =>
  rows.reduce((sum, row) => sum + (row.amount ?? 0), 0);

const departmentRow = (department: string, added: TreeRow[] = []): TreeRow => {
  const children = purchaseRows
    .slice(0, 12)
    .filter((row) => row.department === department)
    .map(({ id, supplier, number, amount }) => ({
      id,
      title: supplier,
      number,
      amount,
    }))
    .concat(added as never[]);

  return {
    id: department,
    title: department,
    number: '',
    amount: sumOf(children),
    children,
  };
};

const emptyChild = (id: string): TreeRow => ({
  id,
  title: '',
  number: '',
  amount: undefined,
});

const treeRows: TreeRow[] = [
  departmentRow('Маркетинг', [emptyChild('new-1')]),
  departmentRow('Управление делами'),
  departmentRow('Бухгалтерия'),
  departmentRow('Служба ИТ'),
  departmentRow('Управление персоналом'),
];

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 420,
    editingCell: { component: 'inputString' },
    subRow: {
      isColumnWithArrow: true,
      keyOfColumnInSubRow: 'title',
      editingCell: { component: 'inputString' },
    },
  },
  {
    key: 'number',
    name: 'Заявка',
    width: 160,
    subRow: { parentKeyAsDefault: true },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 200,
    contentFormat: 'number',
    subRow: {
      keyOfColumnInSubRow: 'amount',
      contentFormat: 'number',
      editingCell: { component: 'inputNumber' },
    },
  },
];

/** Пустая строка не сохраняется */
const withoutEmpty = (rows: TreeRow[]): TreeRow[] =>
  rows
    .filter((row) => row.title || row.amount || row.children?.length)
    .map((row) =>
      row.children ? { ...row, children: withoutEmpty(row.children) } : row,
    );

const SAVED_TREE = withoutEmpty(treeRows);

const TreeTable = () => {
  const tableRef = useRef<DataEditorRef>(null);
  const lastId = useRef(1);
  const [rows, setRows] = useState(treeRows);
  const [saved, setSaved] = useState(SAVED_TREE);
  const enabledState = useState(true);
  const [isEditing] = enabledState;
  const expandedIdsState = useState(
    () => new Set<string | number>(['Маркетинг', 'Управление делами']),
  );
  const [expanded, setExpanded] = expandedIdsState;
  const selectionState = useState(() => selectCell(0, 3));
  const [, setSelection] = selectionState;
  const focusId = useRef<string>();

  // Прокрутить к новой строке и сделать её первую ячейку активной
  useEffect(() => {
    if (!focusId.current) return;
    const visible = rows.flatMap((row) => [
      row.id,
      ...(expanded.has(row.id)
        ? (row.children ?? []).map((child) => child.id)
        : []),
    ]);
    const index = visible.indexOf(focusId.current);
    if (index < 0) return;
    focusId.current = undefined;
    setSelection(selectCell(0, index));
    tableRef.current?.scrollTo(0, index);
    tableRef.current?.focus();
  }, [rows, expanded, setSelection]);

  const nextId = () => {
    lastId.current += 1;
    return `new-${lastId.current}`;
  };

  const addChild = (
    parentId: string,
    toIndex?: (children: TreeRow[]) => number,
  ) => {
    const id = nextId();
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== parentId) return row;
        const children = [...(row.children ?? [])];
        children.splice(
          toIndex?.(children) ?? children.length,
          0,
          emptyChild(id),
        );
        return { ...row, children };
      }),
    );
    setExpanded((prev) => new Set([...prev, parentId]));
    focusId.current = id;
  };

  const addParent = () => {
    const id = nextId();
    setRows((prev) => [...prev, { ...emptyChild(id), children: [] }]);
    focusId.current = id;
  };

  return (
    <TableCanvas
      refTable={tableRef}
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(treeColumns, 11, { extraHeight: TOOLS_MENU }),
        controlBlock: {
          ...toolsMenu,
          customFeatures: isEditing ? [addRowFeature(addParent) as never] : [],
        },
        cellsSelection: {
          mode: 'cell',
          state: selectionState,
          focusOnStateChange: false,
        },
        subRows: {
          getSubRows: (row) => row.children,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
        editing: {
          enabled: enabledState,
          onSave: (close) => {
            const next = withoutEmpty(rows);
            setRows(next);
            setSaved(next);
            close();
          },
          onCancel: (close) => {
            setRows(saved);
            close();
          },
          subRowsKey: 'children',
          deepCloneRows: true,
          rowKeyGetter: (row) => row.id,
          // Сумму родителя пересчитывает продукт
          onRowsChange: (changed) =>
            setRows(
              changed.map((row) =>
                row.children?.length
                  ? { ...row, amount: sumOf(row.children) }
                  : row,
              ),
            ),
        },
        onCellContextMenuDropdown: isEditing
          ? {
              type: 'dropdown',
              getDropdownItems: ({ row }) =>
                rows.some(({ id }) => id === row.id)
                  ? [{ value: 'child', label: 'Добавить дочернюю строку' }]
                  : [
                      { value: 'above', label: 'Добавить выше' },
                      { value: 'below', label: 'Добавить ниже' },
                    ],
              onItemSelect: ({ value }, { row }) => {
                if (value === 'child') {
                  addChild(row.id);
                  return;
                }
                const parent = rows.find(({ children }) =>
                  children?.some(({ id }) => id === row.id),
                );
                if (!parent) return;
                addChild(
                  parent.id,
                  (children) =>
                    children.findIndex(({ id }) => id === row.id) +
                    (value === 'below' ? 1 : 0),
                );
              },
            }
          : undefined,
      }}
      columnConfig={treeColumns}
      rows={rows}
    />
  );
};

export const WithTree: Story = {
  name: 'Добавление строк в иерархии по правой кнопке',
  render: () => <TreeTable />,
};

const PORTION = 3;

const ImportTable = () => {
  const tableRef = useRef<DataEditorRef>(null);
  const [count, setCount] = useState(9);

  useEffect(() => {
    if (count > 9) tableRef.current?.scrollTo(0, count - 1);
  }, [count]);

  return (
    <TableCanvas
      refTable={tableRef}
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(viewColumns, 10, { extraHeight: TOOLS_MENU }),
        searching: { enabled: true },
        controlBlock: {
          ...toolsMenu,
          rightSideInner: [
            {
              text: 'Загрузить',
              contentLeft: <IconUploadOutline size="xs" color="inherit" />,
              disabled: count >= purchaseRows.length,
              onClick: () => {
                setCount((prev) => prev + PORTION);
                addNotification({
                  view: 'positive',
                  title: `Добавлено строк: ${PORTION}`,
                });
              },
            },
          ],
        },
      }}
      columnConfig={viewColumns}
      rows={purchaseRows.slice(0, count) as Row[]}
    />
  );
};

export const Import: Story = {
  name: 'Кнопка «Загрузить» в тулз-меню',
  render: () => (
    <NotificationsProvider>
      <ImportTable />
    </NotificationsProvider>
  ),
};
