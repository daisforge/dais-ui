import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '@ui-kit/components/Dropdown';
import type {
  ColumnConfig,
  GridSelection,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { CompactSelection, TableCanvas } from '@ui-kit/components/TableCanvas';
import { ToastProvider, useToast } from '@ui-kit/components/Toast';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconDone,
  IconInfoCircleFill,
  IconPinDashOutline,
  IconPinListOutline,
  IconTableColumnPin,
} from '@ui-kit/icons';
import { textInfo } from '@ui-kit/tokens';
import type { ComponentProps, ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Таблица/Закрепление',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, string, object>;

/** Высота тулз-меню */
const TOOLS = 41;
/** Место под горизонтальную прокрутку */
const SCROLLBAR = 14;
/** Полоска с шестерёнкой справа от таблицы */
const SIDEBAR_RAIL = 44;
/** Уже 330 px верхние кнопки панели встают друг под другом */
const SIDEBAR_WIDTH = 330;
/** Номера строк */
const MARKERS = 32;

/** Уже суммы ширин колонок, поэтому таблица прокручивается вбок */
const NARROW = 700;

const tools = { massActionPanel: { buttons: [], show: false } };

const pick = (...keys: string[]): Column[] =>
  keys.map((key) => purchaseColumns.find((c) => c.key === key) as Column);

/** Ставит прокрутку при открытии страницы, чтобы закрепление было видно сразу */
const Scrolled = ({
  left = 0,
  top = 0,
  children,
}: {
  left?: number;
  top?: number;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const scroller = ref.current?.querySelector('.dvn-scroller');
      if (!scroller || scroller.scrollHeight === 0) return;
      scroller.scrollTo(left, top);
      if (scroller.scrollLeft > 0 || scroller.scrollTop > 0) {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [left, top]);

  return <div ref={ref}>{children}</div>;
};

type PinTableProps = {
  data?: PurchaseRow[];
  columnConfig?: Column[];
  visibleRows?: number;
  maxWidth?: number;
  extraHeight?: number;
  pinned?: string[];
  config?: Partial<Config>;
};

/** Реестр заявок с закреплением колонок. Перетаскивание включено только там, где о нём речь */
const PinTable = ({
  data = purchaseRows,
  columnConfig = [...purchaseColumns],
  visibleRows = 9,
  maxWidth = NARROW,
  extraHeight = 0,
  pinned = [],
  config = {},
}: PinTableProps) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      ...config,
      containerStyle: {
        ...fitTable([], visibleRows, { extraHeight: extraHeight + SCROLLBAR }),
        maxWidth,
      },
      columnsControl: {
        enable: true,
        reorderingHeader: false,
        pinnedDefault: pinned,
        ...config.columnsControl,
      },
    }}
    columnConfig={columnConfig}
    rows={data}
  />
);

/** Событие таблицы «ничего не выделено» продукт показывает тостом */
const useNoSelectionToast = (): Config['notifications'] => {
  const { showToast } = useToast();

  return {
    onNotification: ({ type }) => {
      if (type !== 'pin') return;
      showToast({
        text: 'Выберите столбцы для закрепления',
        contentLeft: <IconInfoCircleFill size="xs" color={textInfo} />,
        position: 'top',
        timeout: 4000,
        fade: false,
      });
    },
  };
};

const ToolsTable = (props: PinTableProps) => {
  const notifications = useNoSelectionToast();

  return (
    <PinTable
      extraHeight={TOOLS}
      {...props}
      config={{
        controlBlock: tools,
        searching: { enabled: true },
        notifications,
        ...props.config,
      }}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с закреплёнными колонками',
  render: () => (
    <ToastProvider>
      <ToolsTable pinned={['number', 'supplier']} visibleRows={10} />
    </ToastProvider>
  ),
};

const pairColumns = pick('supplier', 'amount', 'status', 'dueDate');

export const PairPinned: Story = {
  name: 'Пара: закреплена колонка, по которой узнают строку',
  render: () => (
    <DocPair
      goodText="Видно, чья это заявка"
      badText="Название уехало"
      good={
        <Scrolled left={170}>
          <PinTable columnConfig={pairColumns} pinned={['supplier']} />
        </Scrolled>
      }
      bad={
        <Scrolled left={170}>
          <PinTable columnConfig={pairColumns} />
        </Scrolled>
      }
    />
  ),
};

const wideColumns = pick(
  'number',
  'supplier',
  'amount',
  'status',
  'dueDate',
).map((column) =>
  column.key === 'supplier' ? { ...column, width: 160 } : column,
);

export const PairTooMany: Story = {
  name: 'Пара: сколько колонок закреплять',
  render: () => (
    <DocPair
      goodText="Есть место для прокрутки"
      badText="Закреплённые заняли всё"
      good={
        <Scrolled left={290}>
          <PinTable
            columnConfig={wideColumns}
            pinned={['number']}
            maxWidth={400}
          />
        </Scrolled>
      }
      bad={
        <Scrolled left={290}>
          <PinTable
            columnConfig={wideColumns}
            pinned={['number', 'supplier', 'amount']}
            maxWidth={400}
          />
        </Scrolled>
      }
    />
  ),
};

/**
 * «Контрагент» без своей ширины. Если ширина задана у всех колонок, таблица
 * с `unstickyHeader: true` с первой отрисовки шапку не отпускает.
 */
const headerColumns: Column[] = pick('number', 'supplier', 'amount').map(
  (column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
);

export const Header: Story = {
  name: 'Шапка закреплена и шапка уезжает',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 16,
      }}
    >
      {[false, true].map((unsticky) => (
        <div key={String(unsticky)}>
          <BodyS style={{ marginBottom: 8 }}>
            {unsticky ? 'Шапка уезжает' : 'Шапка закреплена'}
          </BodyS>
          <Scrolled top={110}>
            <PinTable
              columnConfig={headerColumns}
              maxWidth={432}
              config={{ unstickyHeader: unsticky }}
            />
          </Scrolled>
        </div>
      ))}
    </div>
  ),
};

export const PinButton: Story = {
  name: 'Кнопка закрепления в тулз-меню',
  render: () => (
    <ToastProvider>
      <ToolsTable />
    </ToastProvider>
  ),
};

/** Меню стоит открытым на странице, а не всплывает поверх неё */
const OpenMenuBox = styled.div`
  width: 240px;

  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }
`;

type MenuItems = ComponentProps<typeof Dropdown>['items'];

const OpenMenu = ({ text, items }: { text: string; items: MenuItems }) => {
  // Меню рисуется внутри этого блока, поэтому ждёт, пока блок появится
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const portal = useMemo(() => ({ current: box }), [box]);

  return (
    <div>
      <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
      <OpenMenuBox ref={setBox}>
        {box && (
          <Dropdown
            alwaysOpened
            size="s"
            items={items}
            listWidth="240px"
            portal={portal}
          >
            <span />
          </Dropdown>
        )}
      </OpenMenuBox>
    </div>
  );
};

const nativeItems: MenuItems = [
  {
    value: 'reset',
    label: 'Открепить всё',
    contentLeft: <IconPinDashOutline size="s" color="inherit" />,
    dividerAfter: true,
  },
  {
    value: 'columns',
    label: 'Закрепить столбцы',
    contentLeft: <IconTableColumnPin size="s" color="inherit" />,
  },
];

export const Menu: Story = {
  name: 'Пункты меню закрепления',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
      <OpenMenu text="Готовые пункты" items={nativeItems} />
      <OpenMenu
        text="С пунктами продукта"
        items={[
          ...nativeItems,
          {
            value: 'rows',
            label: 'Закрепить строки',
            contentLeft: <IconPinListOutline size="s" color="inherit" />,
            dividerAfter: true,
          },
          {
            value: 'header',
            label: 'Закрепить шапку',
            contentLeft: <IconDone size="s" color={textInfo} />,
          },
        ]}
      />
    </div>
  ),
};

/** Пункты «Закрепить строки» и «Закрепить шапку» и их действия задаёт продукт */
const ProductMenuTable = () => {
  const [headerPinned, setHeaderPinned] = useState(true);
  const [pinnedRows, setPinnedRows] = useState<string[]>([]);
  const [selection, setSelection] = useState<GridSelection>(() => ({
    current: undefined,
    rows: CompactSelection.fromSingleSelection([1, 3]),
    columns: CompactSelection.empty(),
  }));
  const selectedIds = selection.rows
    .toArray()
    .flatMap((index) => purchaseRows[index]?.id ?? []);
  const canUnpin =
    selectedIds.length > 0 &&
    selectedIds.every((id) => pinnedRows.includes(id));

  return (
    <ToolsTable
      visibleRows={10}
      config={{
        unstickyHeader: !headerPinned,
        stickyRows: ({ id }) => pinnedRows.includes(id),
        rowMarkers: { startIndex: 1 },
        cellsSelection: {
          state: [selection, setSelection],
          focusOnStateChange: false,
        },
        controlBlock: {
          ...tools,
          pinningMenu: {
            items: [
              {
                value: 'pin-rows',
                label: canUnpin ? 'Открепить строки' : 'Закрепить строки',
                icon: <IconPinListOutline size="s" color="inherit" />,
                order: 300,
                disabled: selectedIds.length === 0,
                dividerAfter: true,
                onClick: () =>
                  setPinnedRows((prev) =>
                    canUnpin
                      ? prev.filter((id) => !selectedIds.includes(id))
                      : [...new Set([...prev, ...selectedIds])],
                  ),
              },
              {
                value: 'pin-header',
                label: 'Закрепить шапку',
                icon: (
                  <span
                    style={{
                      display: 'inline-flex',
                      visibility: headerPinned ? 'visible' : 'hidden',
                    }}
                  >
                    <IconDone size="s" color={textInfo} />
                  </span>
                ),
                order: 400,
                onClick: () => setHeaderPinned((prev) => !prev),
              },
            ],
          },
        },
      }}
    />
  );
};

export const ProductMenu: Story = {
  name: 'Свои пункты: закрепить строки и шапку',
  render: () => (
    <ToastProvider>
      <ProductMenuTable />
    </ToastProvider>
  ),
};

/** Панель справа открывает сразу «Настройки столбцов» */
const columnsSidebar: Config['rightSidebarConfig'] = {
  enabled: true,
  width: SIDEBAR_WIDTH,
  defaultOpen: true,
  defaultTabs: [
    { id: 'tableSettings', showInSidebar: false },
    { id: 'filtering', showInSidebar: false },
  ],
};

export const Sidebar: Story = {
  name: 'Закрепление в панели «Настройки столбцов»',
  render: () => (
    <PinTable
      columnConfig={pick('number', 'supplier', 'amount', 'status', 'dueDate')}
      visibleRows={13}
      maxWidth={560 + SIDEBAR_RAIL + SIDEBAR_WIDTH}
      pinned={['number']}
      config={{ rightSidebarConfig: columnsSidebar }}
    />
  ),
};

export const Locked: Story = {
  name: 'Колонка, которую нельзя открепить',
  render: () => (
    <ToastProvider>
      <ToolsTable
        pinned={['number', 'supplier']}
        config={{
          columnsControl: { enable: true, disablePinning: ['number'] },
        }}
      />
    </ToastProvider>
  ),
};

export const Reorder: Story = {
  name: 'Перетаскивание закреплённых колонок',
  render: () => (
    <PinTable
      pinned={['number', 'supplier']}
      config={{ columnsControl: { enable: true, reorderingHeader: true } }}
    />
  ),
};

export const StickyColumn: Story = {
  name: 'Липкая колонка «Сумма»',
  render: () => (
    <PinTable
      columnConfig={pick(
        'number',
        'supplier',
        'amount',
        'department',
        'status',
        'dueDate',
      )}
      maxWidth={560 + MARKERS}
      config={{
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: false },
        stickyColumns: ['amount'],
      }}
    />
  ),
};
