import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import type { DropdownItemOption } from '@ui-kit/components/Dropdown';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { EmptyState } from '@ui-kit/components/EmptyState';
import { ModalDF } from '@ui-kit/components/ModalDF';
import {
  addNotification,
  closeNotification,
  NotificationsProvider,
} from '@ui-kit/components/Notification';
import { LineSkeleton } from '@ui-kit/components/Skeleton';
import type {
  ColumnConfig,
  GridSelection,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  CompactSelection,
  TableCanvas,
  useRefTableGlobalContainerContext,
} from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconCopyOutline,
  IconDone,
  IconDotsVerticalOutline,
  IconExportOutline,
  IconLink,
  IconTrashOutline,
} from '@ui-kit/icons';
import { textInfo, textNegative, textSecondary } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow, PurchaseStatus } from '../../../kit/tableDemo';
import {
  commentOf,
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Строки/Работа со строкой по ПКМ',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

/** У новой строки ещё нет суммы, номер заявки она получит при сохранении */
type Row = Omit<PurchaseRow, 'amount'> & { amount?: number };
type Column = ColumnConfig<Row>;
type Config = TableConfig<Row, unknown, string, Record<string, never>>;
type ContextMenu = NonNullable<Config['onCellContextMenuDropdown']>;
type MenuItem = DropdownItemOption;

/** Высота тулз-меню над таблицей */
const TOOLS_MENU = 41;

const DELETE = 'delete';

const pick = (view: [key: string, width: number][]): Column[] =>
  view.map(([key, width]) => ({
    ...(purchaseColumns.find((item) => item.key === key) as unknown as Column),
    width,
  }));

const columns = pick([
  ['number', 96],
  ['supplier', 220],
  ['amount', 140],
  ['status', 180],
  ['dueDate', 130],
]);

const openItem: MenuItem = { value: 'open', label: 'Открыть подробно' };
const copyItem: MenuItem = { value: 'copy', label: 'Копировать номер' };
const deleteItem: MenuItem = {
  value: DELETE,
  label: 'Удалить строку',
  dividerBefore: true,
};
const exportItem: MenuItem = {
  value: 'export',
  label: 'Выгрузить',
  items: ['CSV', 'XLSX', 'PDF'].map((format) => ({
    value: `export-${format}`,
    label: format,
  })),
};

const notify = (title: string) =>
  addNotification({ view: 'positive', title }, 4000);

const copyNumber = ({ number }: { number: string }) => {
  navigator.clipboard?.writeText(number).catch(() => undefined);
  notify(`Номер ${number} скопирован`);
};

const exportRow = (value: string, name: string) =>
  notify(`Здесь начнётся выгрузка ${name} в ${value.replace('export-', '')}`);

let notificationId = 0;

/** Удаление с возможностью вернуть строку */
const notifyDeleted = (title: string, onRestore: () => void) => {
  notificationId += 1;
  const id = `row-menu-${notificationId}`;
  addNotification(
    {
      id,
      view: 'positive',
      layout: 'horizontal',
      title,
      actions: (
        <Button
          text="Восстановить"
          size="xs"
          view="secondary"
          onClick={() => {
            onRestore();
            closeNotification(id);
          }}
        />
      ),
    },
    8000,
  );
};

/** Подсказка появляется над всей строкой пункта, а не только над текстом */
const HintBox = styled.div`
  flex: 1;

  > * {
    display: block;
    width: 100%;
  }
`;

/** Подсказка у недоступного пункта. Меню стоит внутри таблицы, поэтому подсказке нужен её контейнер */
const HintedLabel = ({
  hint,
  children,
}: {
  hint: string;
  children: ReactNode;
}) => {
  const tableRef = useRefTableGlobalContainerContext();
  return (
    <HintBox>
      <Tooltip
        text={hint}
        placement="right"
        trigger="hover"
        usePortal
        hasArrow
        maxWidth="260px"
        zIndex="1100"
        frame={tableRef}
        target={<div>{children}</div>}
      />
    </HintBox>
  );
};

/** Вид пункта рисует продукт: красный цвет и подсказка у меню не готовые */
const renderWith =
  (hintOf?: (value: MenuItem['value']) => string | undefined) =>
  ({ value, label, contentLeft, disabled }: MenuItem) => {
    const hint = disabled ? hintOf?.(value) : undefined;
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: value === DELETE ? textNegative : undefined,
        }}
      >
        {contentLeft}
        {hint ? <HintedLabel hint={hint}>{label}</HintedLabel> : label}
      </div>
    );
  };

const renderMenuItem = renderWith();

const formatSum = (value?: number) =>
  value === undefined ? '' : `${value.toLocaleString('ru-RU')} ₽`;

/** Окно, которое открывает пункт «Открыть подробно» */
const RequestModal = ({ row, onClose }: { row?: Row; onClose: () => void }) => (
  <ModalDF opened={row !== undefined} onClose={onClose}>
    <ModalDF.Main>
      <ModalDF.Header title={row?.number} subTitle={row?.supplier} />
      <ModalDF.Content>
        <div style={{ width: 400, display: 'grid', gap: 12 }}>
          {row &&
            (
              [
                ['Подразделение', row.department],
                ['Сумма', formatSum(row.amount)],
                ['Срок', row.dueDate],
                ['Комментарий', commentOf(row as PurchaseRow)],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <BodyS style={{ color: textSecondary }}>{label}</BodyS>
                <BodyS>{value}</BodyS>
              </div>
            ))}
        </div>
      </ModalDF.Content>
    </ModalDF.Main>
  </ModalDF>
);

type MenuTableProps = {
  data: Row[];
  visibleRows?: number;
  getItems: (row: Row, isPinned: boolean) => MenuItem[];
  hintOf?: (value: MenuItem['value']) => string | undefined;
};

/** Реестр заявок с меню по правой кнопке. Все действия выполняет продукт */
const MenuTable = ({
  data,
  visibleRows = data.length,
  getItems,
  hintOf,
}: MenuTableProps) => {
  const [rows, setRows] = useState(data);
  const [opened, setOpened] = useState<Row>();
  const [pinned, setPinned] = useState<readonly string[]>([]);

  // Закреплённые строки стоят первыми и остаются под шапкой при прокрутке
  const shownRows = useMemo(
    () => [
      ...rows.filter(({ id }) => pinned.includes(id)),
      ...rows.filter(({ id }) => !pinned.includes(id)),
    ],
    [rows, pinned],
  );

  const remove = (row: Row) => {
    const before = rows;
    setRows((prev) => prev.filter(({ id }) => id !== row.id));
    // Возвращаем строку на прежнее место, остальные изменения сохраняются
    notifyDeleted('Строка удалена', () =>
      setRows((prev) =>
        before.flatMap((item) =>
          item.id === row.id ? [row] : prev.filter(({ id }) => id === item.id),
        ),
      ),
    );
  };

  const onItemSelect: ContextMenu['onItemSelect'] = (
    { value, items },
    { row },
  ) => {
    const action = String(value);
    if (items?.length) return;
    if (action === 'open') setOpened(row);
    if (action === 'copy') copyNumber(row);
    if (action === 'pin')
      setPinned((prev) =>
        prev.includes(row.id)
          ? prev.filter((id) => id !== row.id)
          : [...prev, row.id],
      );
    if (action === DELETE) remove(row);
    if (action.startsWith('export')) exportRow(action, row.number);
    if (PURCHASE_STATUS_ORDER.includes(action as PurchaseStatus))
      setRows((prev) =>
        prev.map((item) =>
          item.id === row.id
            ? { ...item, status: action as PurchaseStatus }
            : item,
        ),
      );
  };

  return (
    <NotificationsProvider>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(columns, visibleRows),
          stickyRows: (row) => pinned.includes(row.id),
          onCellContextMenuDropdown: {
            type: 'dropdown',
            getDropdownItems: ({ row }) =>
              getItems(row, pinned.includes(row.id)),
            renderItem: renderWith(hintOf),
            onItemSelect,
          },
        }}
        columnConfig={columns}
        rows={shownRows}
      />
      <RequestModal row={opened} onClose={() => setOpened(undefined)} />
    </NotificationsProvider>
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с меню строки по правой кнопке',
  render: () => (
    <MenuTable
      data={purchaseRows}
      visibleRows={12}
      getItems={(_, isPinned) => [
        openItem,
        { ...copyItem, dividerBefore: true },
        exportItem,
        {
          value: 'pin',
          label: isPinned ? 'Открепить строку' : 'Закрепить строку',
          dividerBefore: true,
        },
        deleteItem,
      ]}
    />
  ),
};

/** Меню, которое стоит на странице открытым. В таблице место меню выбирает она сама */
const OpenMenuBox = styled.div`
  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }
`;

const OpenMenu = ({
  items,
  width = 210,
}: {
  items: MenuItem[];
  width?: number;
}) => {
  // Меню рисуется внутри этого блока, поэтому ждёт, пока блок появится
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const portal = useMemo(() => ({ current: box }), [box]);
  return (
    <OpenMenuBox ref={setBox} style={{ width }}>
      {box && (
        <Dropdown
          alwaysOpened
          size="s"
          items={items}
          listWidth={`${width}px`}
          portal={portal}
          renderItem={renderMenuItem}
        >
          <span />
        </Dropdown>
      )}
    </OpenMenuBox>
  );
};

const Menus = ({
  items,
}: {
  items: { label?: string; menu: MenuItem[] }[];
}) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, padding: 8 }}>
    {items.map(({ label, menu }) => (
      <div key={label ?? 'menu'}>
        {label && <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>}
        <OpenMenu items={menu} />
      </div>
    ))}
  </div>
);

const selectCell = (x: number, y: number): GridSelection => ({
  current: {
    cell: [x, y],
    range: { x, y, width: 1, height: 1 },
    rangeStack: [],
  },
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
});

const narrowRows = purchaseRows.slice(0, 9) as Row[];

const kebabColumn: Column = {
  key: 'actions',
  name: '',
  width: 40,
  renderCell: ({ theme }) => (
    <Canvas.Container justifyContent="center" alignItems="center">
      <Canvas.Icon
        icon={<IconDotsVerticalOutline />}
        size={16}
        color={theme.textDark}
      />
    </Canvas.Container>
  ),
};

const NarrowTable = ({
  columnConfig,
  selection = selectCell(-1, -1),
}: {
  columnConfig: Column[];
  selection?: GridSelection;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: fitTable(columnConfig, narrowRows.length),
      cellsSelection: {
        mode: 'cell',
        state: useState(selection),
        // Иначе таблица заберёт фокус при открытии страницы
        focusOnStateChange: false,
      },
    }}
    columnConfig={columnConfig}
    rows={narrowRows}
  />
);

export const PairColumn: Story = {
  name: 'Пара: меню по правой кнопке и старая колонка действий',
  render: () => (
    <DocPair
      goodText="Действия в меню по правой кнопке"
      badText="Отдельная колонка действий"
      good={
        <div style={{ position: 'relative', pointerEvents: 'none' }}>
          <NarrowTable
            columnConfig={pick([
              ['number', 90],
              ['supplier', 170],
              ['amount', 110],
            ])}
            selection={selectCell(1, 2)}
          />
          <div style={{ position: 'absolute', left: 130, top: 133 }}>
            <OpenMenu
              width={180}
              items={[
                openItem,
                { ...copyItem, dividerBefore: true },
                { value: 'export', label: 'Выгрузить' },
                deleteItem,
              ]}
            />
          </div>
        </div>
      }
      bad={
        <NarrowTable
          columnConfig={[
            kebabColumn,
            ...pick([
              ['number', 84],
              ['supplier', 160],
              ['amount', 96],
            ]),
          ]}
        />
      }
    />
  ),
};

export const Groups: Story = {
  name: 'Порядок групп в меню',
  render: () => (
    <Menus
      items={[
        {
          menu: [
            openItem,
            { value: 'edit', label: 'Редактировать', dividerBefore: true },
            { value: 'duplicate', label: 'Дублировать' },
            { value: 'above', label: 'Добавить выше' },
            { value: 'below', label: 'Добавить ниже' },
            { value: 'link', label: 'Копировать ссылку', dividerBefore: true },
            { value: 'export', label: 'Выгрузить' },
            { value: 'pin', label: 'Закрепить строку', dividerBefore: true },
            deleteItem,
          ],
        },
      ]}
    />
  ),
};

/** Пустое место вместо иконки, чтобы текст стоял ровно */
const emptyIcon = <span style={{ width: 16, flexShrink: 0 }} />;

const iconMenu = (icons: Partial<Record<string, ReactNode>>): MenuItem[] =>
  [
    copyItem,
    { value: 'link', label: 'Копировать ссылку' },
    { value: 'export', label: 'Выгрузить' },
    deleteItem,
  ].map((item) => ({ ...item, contentLeft: icons[item.value] }));

const trashIcon = <IconTrashOutline size="xs" color="inherit" />;
const copyIcon = <IconCopyOutline size="xs" color="inherit" />;

export const Icons: Story = {
  name: 'Иконки в пунктах меню, три варианта',
  render: () => (
    <Menus
      items={[
        { label: 'Без иконок', menu: iconMenu({}) },
        {
          label: 'Иконки у всех пунктов',
          menu: iconMenu({
            copy: copyIcon,
            link: <IconLink size="xs" color="inherit" />,
            export: <IconExportOutline size="xs" color="inherit" />,
            [DELETE]: trashIcon,
          }),
        },
        {
          label: 'Иконки у главных пунктов',
          menu: iconMenu({
            copy: copyIcon,
            link: emptyIcon,
            export: emptyIcon,
            [DELETE]: trashIcon,
          }),
        },
      ]}
    />
  ),
};

const shortRows = purchaseRows.slice(0, 10);

export const Disabled: Story = {
  name: 'Недоступный пункт с подсказкой',
  render: () => (
    <MenuTable
      data={shortRows}
      hintOf={() => 'Выгрузить можно после согласования'}
      getItems={({ status }) => [
        openItem,
        ...(status === 'Согласована'
          ? []
          : [
              {
                value: 'Согласована',
                label: 'Согласовать',
                dividerBefore: true,
              },
            ]),
        { ...copyItem, dividerBefore: true },
        status === 'Согласована'
          ? exportItem
          : { value: 'export', label: 'Выгрузить', disabled: true },
      ]}
    />
  ),
};

const checkIcon = (
  <span style={{ display: 'flex', flexShrink: 0 }}>
    <IconDone size="xs" color={textInfo} />
  </span>
);

const statusItems = (current?: PurchaseStatus): MenuItem[] =>
  PURCHASE_STATUS_ORDER.map((status) => ({
    value: status,
    label: status,
    contentLeft: status === current ? checkIcon : emptyIcon,
  }));

export const SingleChoice: Story = {
  name: 'Выбор одного значения с галочкой',
  render: () => (
    <Menus
      items={[
        { label: 'Значение выбрано', menu: statusItems('На согласовании') },
        { label: 'Пока ничего не выбрано', menu: statusItems() },
      ]}
    />
  ),
};

export const Submenu: Story = {
  name: 'Подменю в меню строки',
  render: () => (
    <MenuTable
      data={shortRows}
      getItems={({ status }) => [
        openItem,
        {
          value: 'status',
          label: 'Изменить статус',
          dividerBefore: true,
          items: statusItems(status),
        },
        { ...copyItem, dividerBefore: true },
        exportItem,
        deleteItem,
      ]}
    />
  ),
};

type TreeRow = {
  id: string;
  title: string;
  number: string;
  amount: number;
  source?: PurchaseRow;
  children?: TreeRow[];
};

const sumOf = (rows: TreeRow[]) =>
  rows.reduce((sum, { amount }) => sum + amount, 0);

const treeRows: TreeRow[] = [
  'Управление делами',
  'Маркетинг',
  'Служба ИТ',
  'Бухгалтерия',
].map((department) => {
  const children = purchaseRows
    .slice(0, 12)
    .filter((row) => row.department === department)
    .map((row) => ({
      id: row.id,
      title: row.supplier,
      number: row.number,
      amount: row.amount,
      source: row,
    }));
  return {
    id: department,
    title: department,
    number: '',
    amount: sumOf(children),
    children,
  };
});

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

const withSums = (rows: TreeRow[]) =>
  rows.map((row) => ({ ...row, amount: sumOf(row.children ?? []) }));

const TreeTable = () => {
  const [rows, setRows] = useState(treeRows);
  const [opened, setOpened] = useState<Row>();
  const expandedIdsState = useState(
    () => new Set<string | number>(['Управление делами', 'Служба ИТ']),
  );
  const [expanded, setExpanded] = expandedIdsState;

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const remove = (row: TreeRow) => {
    const parentId = rows.find(({ children }) =>
      children?.some(({ id }) => id === row.id),
    )?.id;
    const siblings = rows.find(({ id }) => id === parentId)?.children ?? rows;
    const index = siblings.findIndex(({ id }) => id === row.id);
    const insert = (list: TreeRow[]) => [
      ...list.slice(0, index),
      row,
      ...list.slice(index),
    ];

    setRows((prev) =>
      withSums(
        prev
          .filter(({ id }) => id !== row.id)
          .map((parent) => ({
            ...parent,
            children: parent.children?.filter(({ id }) => id !== row.id),
          })),
      ),
    );
    notifyDeleted(
      row.children ? 'Строка и вложенные удалены' : 'Строка удалена',
      () =>
        setRows((prev) =>
          withSums(
            parentId
              ? prev.map((parent) =>
                  parent.id === parentId
                    ? { ...parent, children: insert(parent.children ?? []) }
                    : parent,
                )
              : insert(prev),
          ),
        ),
    );
  };

  const move = (row: TreeRow, target: string) => {
    setRows((prev) =>
      withSums(
        prev.map((parent) => {
          const rest = (parent.children ?? []).filter(
            ({ id }) => id !== row.id,
          );
          return {
            ...parent,
            children: parent.id === target ? [...rest, row] : rest,
          };
        }),
      ),
    );
    setExpanded((prev) => new Set([...prev, target]));
  };

  const parentItems = (row: TreeRow): MenuItem[] => [
    {
      value: 'toggle',
      label: expanded.has(row.id) ? 'Свернуть ветку' : 'Развернуть ветку',
    },
    {
      ...deleteItem,
      label: `Удалить вместе с вложенными (${row.children?.length ?? 0})`,
    },
  ];

  const childItems = (row: TreeRow): MenuItem[] => [
    openItem,
    {
      value: 'move',
      label: 'Переместить в',
      dividerBefore: true,
      items: rows
        .filter(({ children }) => !children?.some(({ id }) => id === row.id))
        .map(({ id }) => ({ value: `move-${id}`, label: id })),
    },
    { ...copyItem, dividerBefore: true },
    deleteItem,
  ];

  return (
    <NotificationsProvider>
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
            getDropdownItems: ({ row }) =>
              row.children ? parentItems(row) : childItems(row),
            renderItem: renderMenuItem,
            onItemSelect: ({ value }, { row }) => {
              const action = String(value);
              if (action === 'toggle') toggle(row.id);
              if (action === 'open') setOpened(row.source);
              if (action === 'copy') copyNumber(row);
              if (action === DELETE) remove(row);
              if (action.startsWith('move-'))
                move(row, action.replace('move-', ''));
            },
          },
        }}
        columnConfig={treeColumns}
        rows={rows}
      />
      <RequestModal row={opened} onClose={() => setOpened(undefined)} />
    </NotificationsProvider>
  );
};

export const Tree: Story = {
  name: 'Меню родительской и дочерней строки',
  render: () => <TreeTable />,
};

const editColumns: Column[] = columns.map((column) => {
  if (column.key === 'supplier')
    return { ...column, editingCell: { component: 'inputString' as const } };
  if (column.key === 'amount')
    return { ...column, editingCell: { component: 'inputNumber' as const } };
  return column;
});

const EditTable = () => {
  const tableRef = useRef<DataEditorRef>(null);
  const lastId = useRef(0);
  const focusIndex = useRef<number>();
  const [rows, setRows] = useState<Row[]>(shortRows);
  const [saved, setSaved] = useState<Row[]>(shortRows);
  const [opened, setOpened] = useState<Row>();
  const enabledState = useState(false);
  const [isEditing] = enabledState;
  const selectionState = useState(() => selectCell(-1, -1));
  const [, setSelection] = selectionState;

  // Новая строка сразу становится активной
  useEffect(() => {
    if (focusIndex.current === undefined) return;
    const index = focusIndex.current;
    focusIndex.current = undefined;
    setSelection(selectCell(1, index));
    tableRef.current?.scrollTo(0, index);
    tableRef.current?.focus();
  }, [rows, setSelection]);

  const insert = (row: Row, shift: number, own: Partial<Row>) => {
    lastId.current += 1;
    const index = rows.findIndex(({ id }) => id === row.id) + shift;
    const added: Row = {
      id: `new-${lastId.current}`,
      supplier: '',
      department: '',
      dueDate: '',
      ...own,
      number: '',
      status: 'Черновик',
    };
    setRows([...rows.slice(0, index), added, ...rows.slice(index)]);
    focusIndex.current = index;
  };

  return (
    <NotificationsProvider>
      <TableCanvas
        refTable={tableRef}
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(columns, shortRows.length, {
            extraHeight: TOOLS_MENU,
          }),
          controlBlock: { massActionPanel: { buttons: [], show: false } },
          cellsSelection: {
            mode: 'cell',
            state: selectionState,
            // Иначе таблица заберёт фокус при открытии страницы
            focusOnStateChange: false,
          },
          editing: {
            enabled: enabledState,
            rowKeyGetter: (row) => row.id,
            onRowsChange: (changed) => setRows([...changed]),
            onSave: (close) => {
              // Пустая строка не сохраняется, новая получает номер
              let number = Math.max(
                ...rows.map((row) => Number(row.number.split('-')[1] ?? 0)),
              );
              const next = rows
                .filter((row) => row.number || row.supplier || row.amount)
                .map((row) => {
                  if (row.number) return row;
                  number += 1;
                  return { ...row, number: `ЗК-${number}` };
                });
              setRows(next);
              setSaved(next);
              close();
            },
            onCancel: (close) => {
              setRows(saved);
              close();
            },
          },
          onCellContextMenuDropdown: {
            type: 'dropdown',
            getDropdownItems: ({ row }) =>
              isEditing
                ? [
                    { value: 'duplicate', label: 'Дублировать' },
                    { value: 'above', label: 'Добавить выше' },
                    { value: 'below', label: 'Добавить ниже' },
                    deleteItem,
                  ]
                : [
                    openItem,
                    { ...copyItem, disabled: !row.number, dividerBefore: true },
                    exportItem,
                  ],
            renderItem: renderMenuItem,
            onItemSelect: ({ value, items }, { row }) => {
              const action = String(value);
              if (items?.length) return;
              if (action === 'open') setOpened(row);
              if (action === 'copy') copyNumber(row);
              if (action === 'duplicate') insert(row, 1, row);
              if (action === 'above') insert(row, 0, {});
              if (action === 'below') insert(row, 1, {});
              if (action === DELETE)
                setRows(rows.filter(({ id }) => id !== row.id));
              if (action.startsWith('export')) exportRow(action, row.number);
            },
          },
        }}
        columnConfig={editColumns}
        rows={rows}
      />
      <RequestModal row={opened} onClose={() => setOpened(undefined)} />
    </NotificationsProvider>
  );
};

export const EditMode: Story = {
  name: 'Меню строки в просмотре и в режиме редактирования',
  render: () => <EditTable />,
};

const SKELETONS: MenuItem[] = [0, 1, 2].map((index) => ({
  value: `skeleton-${index}`,
  label: '',
}));

const SkeletonItem = () => (
  <div style={{ width: 160 }}>
    <LineSkeleton size="bodyS" view="lighter" />
  </div>
);

/** На этой заявке первая загрузка меню срывается */
const FAILED_ID = '2';

const LoadingTable = () => {
  const failed = useRef(false);
  const lastRequest = useRef(0);
  const [menu, setMenu] = useState<{
    status: 'loading' | 'ready' | 'error';
    row?: Row;
  }>({ status: 'ready' });

  const load = (row: Row) => {
    lastRequest.current += 1;
    const request = lastRequest.current;
    const willFail = row.id === FAILED_ID && !failed.current;
    if (willFail) failed.current = true;
    setMenu({ status: 'loading', row });
    setTimeout(() => {
      // Показываем ответ только на последний запрос
      if (request !== lastRequest.current) return;
      setMenu({ status: willFail ? 'error' : 'ready', row });
    }, 1200);
  };

  return (
    <NotificationsProvider>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(columns, shortRows.length),
          onCellContextMenuDropdown: {
            type: 'dropdown',
            listWidth: '240px',
            closeOnSelect: menu.status !== 'loading',
            onOpen: ({ row }) => load(row),
            getDropdownItems: () => {
              if (menu.status === 'loading') return SKELETONS;
              return menu.status === 'error' ? [] : [copyItem, exportItem];
            },
            renderItem:
              menu.status === 'loading'
                ? () => <SkeletonItem />
                : renderMenuItem,
            beforeList: menu.status === 'error' && (
              <div style={{ padding: 8 }}>
                <EmptyState
                  size="s"
                  variant="no-content"
                  title="Не удалось загрузить меню"
                  buttons={[
                    {
                      type: 'button',
                      props: {
                        text: 'Обновить',
                        view: 'secondary',
                        onClick: () => menu.row && load(menu.row),
                      },
                    },
                  ]}
                />
              </div>
            ),
            onItemSelect: ({ value, items }, { row }) => {
              if (items?.length || menu.status === 'loading') return;
              if (value === 'copy') copyNumber(row);
              else exportRow(String(value), row.number);
            },
          },
        }}
        columnConfig={columns}
        rows={shortRows as Row[]}
      />
    </NotificationsProvider>
  );
};

export const Loading: Story = {
  name: 'Загрузка пунктов меню с сервера',
  render: () => <LoadingTable />,
};
