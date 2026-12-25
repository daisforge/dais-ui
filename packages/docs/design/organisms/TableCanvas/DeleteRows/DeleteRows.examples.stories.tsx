import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { ModalDFConfirmation } from '@ui-kit/components/ModalDFConfirmation';
import {
  addNotification,
  closeNotification,
  Notification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { ToastProvider, useToast } from '@ui-kit/components/Toast';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconCopyOutline,
  IconDoneCircleFill,
  IconTableRowAdd,
  IconTrashOutline,
} from '@ui-kit/icons';
import { textNegative, textPositive } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useCallback, useMemo, useState } from 'react';

import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Строки/Удаление строк',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Config = TableConfig<PurchaseRow, unknown, RowId, Record<string, never>>;
type MassButtons = NonNullable<
  NonNullable<Config['controlBlock']>['massActionPanel']
>['buttons'];
type ContextMenu = NonNullable<Config['onCellContextMenuDropdown']>;
type MenuItem = ReturnType<ContextMenu['getDropdownItems']>[number];

/** Высота тулз-меню над таблицей и пагинации под ней */
const TOOLS_MENU = 41;
const PAGINATION = 48;
const CHECKBOXES = 32;

/** По умолчанию уведомление исчезает через 2 секунды, нажать «Восстановить» не успеть */
const RESTORE_TIMEOUT = 8000;

const DELETE = 'delete';

const columns = [
  { key: 'number', width: 96 },
  { key: 'supplier', width: 220 },
  { key: 'amount', width: 140 },
  { key: 'status', width: 180 },
  { key: 'dueDate', width: 130 },
].map(({ key, width }) => ({
  ...(purchaseColumns.find(
    (item) => item.key === key,
  ) as (typeof purchaseColumns)[number]),
  width,
}));

const TABLE_WIDTH = fitTable(columns, 0, { extraWidth: CHECKBOXES }).maxWidth;

const copyItem: MenuItem = {
  value: 'copy',
  label: 'Копировать номер',
  contentLeft: <IconCopyOutline size="xs" color="inherit" />,
};

const copyText = (text: string) => {
  navigator.clipboard?.writeText(text).catch(() => undefined);
};

const deleteItem: MenuItem = {
  value: DELETE,
  label: 'Удалить строку',
  contentLeft: <IconTrashOutline size="xs" color="inherit" />,
  dividerBefore: true,
};

/** Красный цвет пункта задаёт продукт: готового свойства у меню нет */
const renderMenuItem: ContextMenu['renderItem'] = ({
  value,
  label,
  contentLeft,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      color: value === DELETE ? textNegative : undefined,
    }}
  >
    {contentLeft}
    {label}
  </div>
);

const deleteButton = (onClick: () => void): MassButtons[number] => ({
  type: 'button',
  text: 'Удалить',
  view: 'secondary',
  contentLeft: <IconTrashOutline size="s" color="inherit" />,
  onClick,
});

/** 1 заявка, 2 заявки, 5 заявок */
const countRequests = (count: number) => {
  const rest = count % 10;
  const isTeen = count % 100 > 10 && count % 100 < 20;
  if (rest === 1 && !isTeen) return `${count} заявку`;
  if (rest > 1 && rest < 5 && !isTeen) return `${count} заявки`;
  return `${count} заявок`;
};

const doneIcon = <IconDoneCircleFill size="s" color={textPositive} />;

const RestoreButton = ({ onClick }: { onClick: () => void }) => (
  <Button text="Восстановить" size="xs" view="secondary" onClick={onClick} />
);

let notificationId = 0;

const notifyWithRestore = (count: number, onRestore: () => void) => {
  notificationId += 1;
  const id = `delete-rows-${notificationId}`;
  addNotification(
    {
      id,
      view: 'positive',
      layout: 'horizontal',
      icon: doneIcon,
      title: count === 1 ? 'Строка удалена' : `Удалено строк: ${count}`,
      actions: (
        <RestoreButton
          onClick={() => {
            onRestore();
            closeNotification(id);
          }}
        />
      ),
    },
    RESTORE_TIMEOUT,
  );
};

const emptyState: Config['emptyState'] = {
  enabled: true,
  size: 'm',
  variant: 'no-content',
  title: 'Заявок пока нет',
  subtitle: 'Здесь вы можете создавать заявки и работать над ними',
};

type RegistryProps = {
  data: PurchaseRow[];
  /** Строки, отмеченные чекбоксами при открытии страницы */
  checked?: string[];
  visibleRows?: number;
  extraHeight?: number;
  /** Чем продукт отвечает на удаление */
  onDelete: (
    ids: RowId[],
    api: { remove: () => void; restore: () => void },
  ) => void;
  config?: Partial<Config>;
  /** Какие строки показать, если есть пагинация */
  arrange?: (rows: PurchaseRow[]) => PurchaseRow[];
};

/** Реестр заявок, из которого можно удалить строку: через меню или через чекбоксы */
const Registry = ({
  data,
  checked = [],
  visibleRows = data.length,
  extraHeight = 0,
  onDelete,
  config = {},
  arrange,
}: RegistryProps) => {
  const [rows, setRows] = useState(data);
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set(checked));
  const [selected, setSelected] = selectedState;

  const requestDelete = useCallback(
    (ids: RowId[]) => {
      onDelete(ids, {
        remove: () => {
          setRows((prev) => prev.filter(({ id }) => !ids.includes(id)));
          // Удалённые строки убираем из выбора, остальные отметки остаются
          setSelected(
            (prev) => new Set([...prev].filter((id) => !ids.includes(id))),
          );
        },
        // Возвращаем строки на прежние места
        restore: () =>
          setRows((prev) =>
            data.filter(
              ({ id }) => ids.includes(id) || prev.some((row) => row.id === id),
            ),
          ),
      });
    },
    [data, onDelete, setSelected],
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        emptyState,
        containerStyle: {
          height: fitTable([], visibleRows, { extraHeight }).height,
          maxWidth: TABLE_WIDTH,
        },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        controlBlock: {
          show: false,
          massActionPanel: {
            buttons: [deleteButton(() => requestDelete([...selected]))],
          },
        },
        onCellContextMenuDropdown: {
          type: 'dropdown',
          getDropdownItems: () => [copyItem, deleteItem],
          renderItem: renderMenuItem,
          onItemSelect: ({ value }, { row }) => {
            if (value === DELETE) requestDelete([row.id]);
            else copyText(row.number);
          },
        },
        ...config,
      }}
      columnConfig={columns}
      rows={arrange ? arrange(rows) : rows}
    />
  );
};

const restoreAnswer: RegistryProps['onDelete'] = (ids, { remove, restore }) => {
  remove();
  notifyWithRestore(ids.length, restore);
};

const overviewRows = purchaseRows.slice(0, 12);

export const Overview: Story = {
  name: 'Реестр заявок, из которого можно удалить строки',
  render: () => (
    <NotificationsProvider>
      <Registry
        data={overviewRows}
        checked={['3', '5']}
        onDelete={restoreAnswer}
      />
    </NotificationsProvider>
  ),
};

const shortRows = purchaseRows.slice(0, 10);

const ConfirmTable = () => {
  const [request, setRequest] = useState<{
    count: number;
    remove: () => void;
  }>();
  const count = request?.count ?? 0;
  const close = () => setRequest(undefined);

  return (
    <>
      <Registry
        data={shortRows}
        checked={['2', '6', '7']}
        onDelete={(ids, { remove }) =>
          setRequest({ count: ids.length, remove })
        }
      />
      <ModalDFConfirmation
        view="negative"
        icon={<IconTrashOutline />}
        opened={request !== undefined}
        onClose={close}
        contentContainerProps={{ css: { maxWidth: '432px' } }}
        content={{
          header:
            count === 1
              ? 'Удалить заявку?'
              : `Удалить ${countRequests(count)}?`,
          body:
            count === 1
              ? 'Восстановить её будет невозможно'
              : 'Восстановить их будет невозможно',
          mainButton: {
            text: 'Удалить',
            view: 'negative',
            onClick: () => {
              request?.remove();
              close();
              addNotification(
                {
                  view: 'positive',
                  layout: 'horizontal',
                  icon: doneIcon,
                  title:
                    count === 1 ? 'Заявка удалена' : `Удалено заявок: ${count}`,
                },
                4000,
              );
            },
          },
          secondaryButton: { text: 'Отменить', onClick: close },
        }}
      />
    </>
  );
};

export const ConfirmModal: Story = {
  name: 'Окно подтверждения перед удалением',
  render: () => (
    <NotificationsProvider>
      <ConfirmTable />
    </NotificationsProvider>
  ),
};

const noop = () => undefined;

export const RestoreNotification: Story = {
  name: 'Уведомление с кнопкой «Восстановить»',
  render: () => (
    <div style={{ maxWidth: 460 }}>
      <Notification
        view="positive"
        layout="horizontal"
        icon={doneIcon}
        title="Строка удалена"
        actions={<RestoreButton onClick={noop} />}
      />
    </div>
  ),
};

const ToastTable = () => {
  const { showToast } = useToast();

  return (
    <Registry
      data={shortRows}
      checked={['3', '8']}
      onDelete={(_, { remove }) => {
        remove();
        showToast({
          text: 'Удалено',
          view: 'positive',
          contentLeft: <IconDoneCircleFill size="xs" color={textPositive} />,
          position: 'top',
          timeout: 3000,
          fade: false,
        });
      }}
    />
  );
};

export const ToastInfo: Story = {
  name: 'Тост «Удалено» без кнопки',
  render: () => (
    <ToastProvider>
      <ToastTable />
    </ToastProvider>
  ),
};

type TreeRow = {
  id: string;
  title: string;
  number: string;
  amount: number;
  children?: TreeRow[];
};

const sumOf = (rows: TreeRow[]) =>
  rows.reduce((sum, { amount }) => sum + amount, 0);

const parentRow = (title: string, children: TreeRow[]): TreeRow => ({
  id: title,
  title,
  number: '',
  amount: sumOf(children),
  children,
});

const departmentRow = (department: string) =>
  parentRow(
    department,
    purchaseRows
      .slice(0, 12)
      .filter((row) => row.department === department)
      .map(({ id, supplier, number, amount }) => ({
        id,
        title: supplier,
        number,
        amount,
      })),
  );

const treeRows: TreeRow[] = [
  parentRow('Все подразделения', [
    departmentRow('Управление делами'),
    departmentRow('Маркетинг'),
    departmentRow('Бухгалтерия'),
    departmentRow('Служба ИТ'),
  ]),
];

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 400,
    subRow: { isColumnWithArrow: true, keyOfColumnInSubRow: 'title' },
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
    subRow: { keyOfColumnInSubRow: 'amount', contentFormat: 'number' },
  },
];

const countNested = ({ children = [] }: TreeRow): number =>
  children.reduce((sum, child) => sum + 1 + countNested(child), 0);

/** Удаляет строку со всей веткой и пересчитывает суммы родителей на всех уровнях выше */
const withoutRow = (rows: TreeRow[], id: string): TreeRow[] =>
  rows
    .filter((row) => row.id !== id)
    .map((row) => {
      if (!row.children) return row;
      const children = withoutRow(row.children, id);
      return { ...row, children, amount: sumOf(children) };
    });

const TreeTable = () => {
  const [rows, setRows] = useState(treeRows);
  const [target, setTarget] = useState<TreeRow>();
  const expandedIdsState = useState(
    () =>
      new Set<RowId>(['Все подразделения', 'Управление делами', 'Маркетинг']),
  );
  const nested = target ? countNested(target) : 0;
  const close = () => setTarget(undefined);

  return (
    <>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(treeColumns, 10),
          subRows: {
            getSubRows: (row) => row.children,
            rowKeyGetter: (row) => row.id,
            expandedIdsState,
          },
          onCellContextMenuDropdown: {
            type: 'dropdown',
            // Верхнюю строку удалить нельзя, меню на ней не открывается
            getDropdownItems: ({ row }) =>
              row.id === 'Все подразделения'
                ? []
                : [{ ...copyItem, label: 'Копировать название' }, deleteItem],
            renderItem: renderMenuItem,
            onItemSelect: ({ value }, { row }) =>
              value === DELETE ? setTarget(row) : copyText(row.title),
          },
        }}
        columnConfig={treeColumns}
        rows={rows}
      />
      <ModalDFConfirmation
        view="negative"
        icon={<IconTrashOutline />}
        opened={target !== undefined}
        onClose={close}
        contentContainerProps={{ css: { maxWidth: '432px' } }}
        content={{
          header: nested ? 'Удалить строку с вложенными?' : 'Удалить строку?',
          body: nested
            ? `«${target?.title}», вложенных строк: ${nested}. Восстановить их будет невозможно`
            : `«${target?.title}». Восстановить её будет невозможно`,
          mainButton: {
            text: 'Удалить',
            view: 'negative',
            onClick: () => {
              if (target) setRows((prev) => withoutRow(prev, target.id));
              close();
              addNotification(
                {
                  view: 'positive',
                  layout: 'horizontal',
                  icon: doneIcon,
                  title: nested
                    ? `Удалено строк: ${nested + 1}`
                    : 'Строка удалена',
                },
                4000,
              );
            },
          },
          secondaryButton: { text: 'Отменить', onClick: close },
        }}
      />
    </>
  );
};

export const WithTree: Story = {
  name: 'Удаление строки со всеми вложенными',
  render: () => (
    <NotificationsProvider>
      <TreeTable />
    </NotificationsProvider>
  ),
};

/** Таблицы друг под другом с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  items,
}: {
  items: { label: string; table: ReactNode }[];
}) => (
  <div style={{ display: 'grid', gap: 16 }}>
    {items.map(({ label, table }) => (
      <div key={label}>
        <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
        {table}
      </div>
    ))}
  </div>
);

const nineRows = purchaseRows.slice(0, 9);
const NO_ROWS: PurchaseRow[] = [];

const EmptyTable = () => {
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set());

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columns, 9, {
          extraWidth: CHECKBOXES,
          extraHeight: TOOLS_MENU,
        }),
        emptyState,
        searching: { enabled: true },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        controlBlock: { massActionPanel: { buttons: [], show: false } },
      }}
      columnConfig={columns}
      rows={NO_ROWS}
    />
  );
};

export const AllDeleted: Story = {
  name: 'Удалены все строки таблицы',
  render: () => <EmptyTable />,
};

const PER_PAGE = 10;

const PagedTable = () => {
  const [page, setPage] = useState(3);
  const [total, setTotal] = useState(purchaseRows.length);

  const arrange = useCallback(
    (rows: PurchaseRow[]) => rows.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    [page],
  );

  const config = useMemo<Partial<Config>>(
    () => ({
      pagination: {
        count: total,
        perPage: PER_PAGE,
        value: page,
        hasPerPage: false,
        hasQuickJump: false,
        onChangePageValue: (next) => next && setPage(next),
      },
    }),
    [page, total],
  );

  return (
    <Registry
      data={purchaseRows}
      checked={['21', '22', '23', '24']}
      visibleRows={PER_PAGE}
      extraHeight={PAGINATION}
      arrange={arrange}
      config={config}
      onDelete={(ids, { remove, restore }) => {
        const next = total - ids.length;
        remove();
        setTotal(next);
        // Страница опустела, открываем предыдущую
        setPage(Math.min(page, Math.max(1, Math.ceil(next / PER_PAGE))));
        notifyWithRestore(ids.length, () => {
          restore();
          setTotal((prev) => prev + ids.length);
          setPage(page);
        });
      }}
    />
  );
};

export const LastPage: Story = {
  name: 'Удалены все строки на последней странице',
  render: () => (
    <NotificationsProvider>
      <PagedTable />
    </NotificationsProvider>
  ),
};

const editableColumns = columns.map((column) =>
  column.key === 'supplier'
    ? { ...column, editingCell: { component: 'inputString' as const } }
    : column,
);

const RoleTable = ({ canEdit }: { canEdit: boolean }) => {
  const [rows, setRows] = useState(nineRows);
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set(['2', '4']));
  const enabledState = useState(false);
  const [isEditing] = enabledState;

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columns, 9, {
          extraWidth: CHECKBOXES,
          extraHeight: TOOLS_MENU,
        }),
        searching: { enabled: true },
        editing: canEdit
          ? {
              enabled: enabledState,
              rowKeyGetter: (row) => row.id,
              onRowsChange: (changed) =>
                setRows((prev) =>
                  prev.map(
                    (row) => changed.find(({ id }) => id === row.id) ?? row,
                  ),
                ),
              onSave: (close) => close(),
              onCancel: (close) => {
                setRows(nineRows);
                close();
              },
            }
          : undefined,
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        controlBlock: {
          customFeatures: isEditing
            ? [
                {
                  value: 'add-row',
                  label: 'Добавить строку',
                  Icon: IconTableRowAdd,
                  onClick: noop,
                  canBeCompressedInToolsMenu: false,
                },
              ]
            : [],
          massActionPanel: {
            buttons: [
              {
                type: 'button',
                text: 'Выгрузить',
                view: 'secondary',
                onClick: noop,
              },
              ...(canEdit ? [deleteButton(noop)] : []),
            ],
          },
        },
      }}
      columnConfig={canEdit ? editableColumns : columns}
      rows={rows}
    />
  );
};

export const Permissions: Story = {
  name: 'Кнопки у редактора и у пользователя с правом только на просмотр',
  render: () => (
    <Variants
      items={[
        { label: 'Редактор', table: <RoleTable canEdit /> },
        { label: 'Только просмотр', table: <RoleTable canEdit={false} /> },
      ]}
    />
  ),
};
