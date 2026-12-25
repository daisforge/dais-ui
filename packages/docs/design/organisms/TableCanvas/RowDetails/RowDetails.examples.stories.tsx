import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@ui-kit/components/Badge';
import { Button } from '@ui-kit/components/Button';
import { IconButton } from '@ui-kit/components/IconButton';
import { ModalDF } from '@ui-kit/components/ModalDF';
import { SplitView } from '@ui-kit/components/SplitView';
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
import { Widget } from '@ui-kit/components/Widget';
import { IconChevronLeft, IconChevronRight } from '@ui-kit/icons';
import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  commentOf,
  fitTable,
  purchaseColumns,
  purchaseRows,
  statusBadgeOf,
  supplierIdOf,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Строки/Раскрытие деталей строки',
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

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

/** Не меньше 9 строк: ниже 316 px таблица не сжимается, внизу остались бы пустые линии */
const rows = purchaseRows.slice(0, 10);

/** Первые четыре колонки видны целиком рядом с открытой панелью, срок уходит под прокрутку */
const mainColumns: Column[] = [
  base('number', 88),
  base('supplier', 150),
  base('amount', 112),
  base('status', 140),
  base('dueDate', 110),
];

const formatSum = (value: number) => `${value.toLocaleString('ru-RU')} ₽`;

/** Рамка на ячейке строки. Чекбоксы и номера строк входят в счёт колонок */
const selectCell = (x: number, y: number): GridSelection => ({
  current: {
    cell: [x, y],
    range: { x, y, width: 1, height: 1 },
    rangeStack: [],
  },
  rows: CompactSelection.empty(),
  columns: CompactSelection.empty(),
});

const NO_SELECTION: GridSelection = {
  rows: CompactSelection.empty(),
  columns: CompactSelection.empty(),
};

/** Какая строка открыта: подсветка строки, рамка на нажатой ячейке и закрытие */
const useOpenRow = (index?: number, column = 0) => {
  const activeRowState = useState(index);
  const selectionState = useState(() =>
    index === undefined ? NO_SELECTION : selectCell(column, index),
  );
  const [activeRow, setActiveRow] = activeRowState;
  const [, setSelection] = selectionState;

  return {
    activeRow,
    activeRowState,
    setActiveRow,
    open: (next: number) => {
      setActiveRow(next);
      setSelection(selectCell(column, next));
    },
    /** Вместе с подсветкой снимаем рамку: иначе повторный клик по той же ячейке не откроет детали */
    close: () => {
      setActiveRow(undefined);
      setSelection(NO_SELECTION);
    },
    cellsSelection: {
      mode: 'cell' as const,
      state: selectionState,
      // Иначе таблица заберёт фокус при открытии страницы
      focusOnStateChange: false,
    },
  };
};

const Field = ({ label, value }: { label: string; value: ReactNode }) => (
  <div style={{ marginBottom: 16 }}>
    <BodyS style={{ opacity: 0.56, marginBottom: 2 }}>{label}</BodyS>
    <BodyS>{value}</BodyS>
  </div>
);

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div style={{ marginBottom: 24 }}>
    <BodyS style={{ fontWeight: 600, marginBottom: 12 }}>{title}</BodyS>
    {children}
  </div>
);

/** Свойство `badge` в шапке карточки и окна рисует бадж одним цветом, поэтому статус стоит рядом */
const StatusBadge = ({ row }: { row: PurchaseRow }) => (
  <Badge {...statusBadgeOf(row.status)} />
);

/** Черновик ещё никто не смотрел */
const approvalOf = (row: PurchaseRow, status: PurchaseRow['status']) =>
  row.status === 'Черновик' ? 'Не отправлена' : status;

/** Подробности заявки, которых нет в таблице */
const RequestDetails = ({
  row,
  full = false,
}: {
  row: PurchaseRow;
  full?: boolean;
}) => (
  <>
    <Section title="О закупке">
      <Field label="Комментарий" value={commentOf(row)} />
      <Field label="Подразделение" value={row.department} />
      <Field label="Договор" value={`Д-2027-${Number(row.id) + 88}`} />
    </Section>
    {full && (
      <>
        <Section title="Документы">
          <Field label="Счёт" value={`Счёт ${row.number}.pdf`} />
          <Field
            label="Спецификация"
            value={`Спецификация ${row.number}.xlsx`}
          />
          <Field label="Расчёт цены" value={`Расчёт ${row.number}.xlsx`} />
        </Section>
        <Section title="Согласование">
          <Field
            label="Руководитель подразделения"
            value={approvalOf(row, 'Согласована')}
          />
          <Field label="Бухгалтерия" value={approvalOf(row, 'Согласована')} />
          <Field
            label="Управление закупок"
            value={approvalOf(row, row.status)}
          />
        </Section>
      </>
    )}
  </>
);

/** Карточка заявки в панели Split-view */
const RequestCard = ({
  row,
  onClose,
  footer,
}: {
  row: PurchaseRow;
  onClose: () => void;
  footer?: ReactNode;
}) => (
  <Widget containerType="splitView">
    <Widget.Header
      title={row.number}
      titleRightSlot={<StatusBadge row={row} />}
      onClose={onClose}
    />
    <Widget.Content>
      <RequestDetails row={row} />
    </Widget.Content>
    {footer && <Widget.Footer rightBlock={footer} />}
  </Widget>
);

/** Высота примера: на странице продукта панель высотой с экран, здесь она вровень с таблицей */
const panelHeight = (height: number) =>
  ({
    '--page-layout-padding-bottom': `calc(100vh - ${height}px)`,
  }) as CSSProperties;

const frameOf = (rowsCount: number, extraHeight = 0) =>
  fitTable([], rowsCount, { extraHeight }).height;

/** Таблица слева, панель с деталями справа */
const WithPanel = ({
  height,
  table,
  panel,
  isOpened,
  isFullScreened,
}: {
  height: number;
  table: ReactNode;
  panel: ReactNode;
  isOpened: boolean;
  isFullScreened?: boolean;
}) => (
  <SplitView
    headerHeight={0}
    style={panelHeight(height)}
    mainContent={table}
    sidebar={{
      isOpened,
      isFullScreened,
      minWidthPx: 320,
      defaultWidthPercent: 38,
      content: panel,
    }}
  />
);

const RegistryWithPanel = () => {
  const [data, setData] = useState(rows);
  const opened = useOpenRow(5, 1);
  const { activeRow } = opened;
  const row = activeRow === undefined ? undefined : data[activeRow];
  const height = frameOf(rows.length);

  const decide = (status: PurchaseRow['status']) =>
    setData((prev) =>
      prev.map((item) => (item.id === row?.id ? { ...item, status } : item)),
    );

  return (
    <WithPanel
      height={height}
      isOpened={row !== undefined}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height },
            cellsSelection: opened.cellsSelection,
            highlightActiveType: 'row',
            highlightActiveRow: { state: opened.activeRowState },
          }}
          columnConfig={mainColumns}
          rows={data}
        />
      }
      panel={
        row && (
          <RequestCard
            key={row.id}
            row={row}
            onClose={opened.close}
            footer={
              row.status === 'На согласовании' && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button
                    text="Отклонить"
                    size="xs"
                    view="secondary"
                    onClick={() => decide('Отклонена')}
                  />
                  <Button
                    text="Согласовать"
                    size="xs"
                    view="accent"
                    onClick={() => decide('Согласована')}
                  />
                </div>
              )
            }
          />
        )
      }
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок и панель с деталями',
  render: () => <RegistryWithPanel />,
};

type TreeRow = {
  id: string;
  title: string;
  amount: number;
  request?: PurchaseRow;
  children?: TreeRow[];
};

const treeRows: TreeRow[] = [
  ...new Set(purchaseRows.slice(0, 12).map((row) => row.department)),
].map((department) => {
  const requests = purchaseRows
    .slice(0, 12)
    .filter((row) => row.department === department);

  return {
    id: department,
    title: department,
    amount: requests.reduce((sum, row) => sum + row.amount, 0),
    children: requests.map((request) => ({
      id: request.id,
      title: request.supplier,
      amount: request.amount,
      request,
    })),
  };
});

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 300,
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 140,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
];

const TreeWithPanel = () => {
  const opened = useOpenRow(2);
  const { activeRow } = opened;
  const [node, setNode] = useState<TreeRow | undefined>(
    () => treeRows[0]?.children?.[1],
  );
  const expandedIdsState = useState(
    () => new Set<string | number>(['Управление делами', 'Маркетинг']),
  );
  const height = frameOf(10);

  return (
    <WithPanel
      height={height}
      isOpened={activeRow !== undefined}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height },
            cellsSelection: {
              ...opened.cellsSelection,
              resetOnViewChange: true,
            },
            highlightActiveType: 'row',
            highlightActiveRow: {
              state: opened.activeRowState,
              onChange: ({ row }) => row && setNode(row),
            },
            subRows: {
              getSubRows: (row) => row.children,
              rowKeyGetter: (row) => row.id,
              expandedIdsState,
            },
          }}
          columnConfig={treeColumns}
          rows={treeRows}
        />
      }
      panel={
        node && (
          <Widget key={node.id} containerType="splitView">
            <Widget.Header
              title={node.title}
              subTitle={node.request?.number}
              titleRightSlot={
                node.request && <StatusBadge row={node.request} />
              }
              onClose={opened.close}
            />
            <Widget.Content>
              {node.request ? (
                <RequestDetails row={node.request} />
              ) : (
                <Section title="Подразделение">
                  <Field
                    label="На согласовании"
                    value={
                      node.children?.filter(
                        ({ request }) => request?.status === 'На согласовании',
                      ).length
                    }
                  />
                  <Field label="Всего заявок" value={node.children?.length} />
                </Section>
              )}
            </Widget.Content>
          </Widget>
        )
      }
    />
  );
};

export const TreeAndDetails: Story = {
  name: 'Иерархия и панель с деталями вместе',
  render: () => <TreeWithPanel />,
};

/** Клик по ссылке остаётся внутри неё: строка не выбирается, панель не открывается */
const LINK_ONLY = {
  selection: 'keep',
  cellClick: 'stop',
  editor: 'never',
} as const;

const LinkAndPanel = () => {
  const opened = useOpenRow(1);
  const { activeRow } = opened;
  const [supplier, setSupplier] = useState<string>();
  const row = activeRow === undefined ? undefined : rows[activeRow];
  const height = frameOf(rows.length);
  const requests = purchaseRows.filter((item) => item.supplier === supplier);

  const columnConfig: Column[] = [
    base('number', 100),
    {
      ...base('supplier', 180),
      renderCell: ({ row: { supplier: name }, theme }) => (
        <Canvas.Container
          direction="row"
          alignItems="center"
          padding={{
            left: theme.cellHorizontalPadding,
            right: theme.cellHorizontalPadding,
          }}
        >
          <Canvas.Link
            view="accent"
            interaction={LINK_ONLY}
            onClick={() => setSupplier(name)}
          >
            {name}
          </Canvas.Link>
        </Canvas.Container>
      ),
    },
    base('amount', 130),
    base('dueDate', 120),
  ];

  return (
    <>
      <WithPanel
        height={height}
        isOpened={row !== undefined}
        table={
          <TableCanvas
            tableConfig={{
              ...tableBase,
              containerStyle: { height },
              cellsSelection: opened.cellsSelection,
              highlightActiveType: 'row',
              highlightActiveRow: { state: opened.activeRowState },
            }}
            columnConfig={columnConfig}
            rows={rows}
          />
        }
        panel={
          row && <RequestCard key={row.id} row={row} onClose={opened.close} />
        }
      />
      <ModalDF
        opened={supplier !== undefined}
        onClose={() => setSupplier(undefined)}
      >
        <ModalDF.Main>
          <ModalDF.Header title={supplier} subTitle="Контрагент" />
          <ModalDF.Content>
            <div style={{ minWidth: 360 }}>
              <Field label="ID" value={supplierIdOf(supplier ?? '')} />
              <Field label="Заявок" value={requests.length} />
              <Field
                label="На сумму"
                value={formatSum(
                  requests.reduce((sum, { amount }) => sum + amount, 0),
                )}
              />
            </div>
          </ModalDF.Content>
        </ModalDF.Main>
      </ModalDF>
    </>
  );
};

export const LinkInCell: Story = {
  name: 'Ссылка в ячейке и панель с деталями',
  render: () => <LinkAndPanel />,
};

const noop = () => undefined;

/** Высота тулз-меню над таблицей */
const TOOLS_MENU = 40;

const EditWithPanel = () => {
  const [data, setData] = useState(rows);
  const [saved, setSaved] = useState(rows);
  const enabledState = useState(true);
  const [isEditing] = enabledState;
  const opened = useOpenRow(3);
  const { activeRow, setActiveRow } = opened;
  const row = activeRow === undefined ? undefined : data[activeRow];
  const height = frameOf(9, TOOLS_MENU);

  return (
    <WithPanel
      height={height}
      isOpened={row !== undefined}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            controlBlock: { massActionPanel: { buttons: [], show: false } },
            containerStyle: { height },
            cellsSelection: opened.cellsSelection,
            highlightActiveType: 'row',
            // Строку выбирает продукт в onCellClicked: там известна колонка
            highlightActiveRow: { state: [activeRow, noop] },
            onCellClicked: ([, index], { column }) => {
              if (isEditing && column.key === 'amount') return;
              setActiveRow(index);
            },
            editing: {
              enabled: enabledState,
              rowKeyGetter: (item) => item.id,
              onRowsChange: setData,
              onSave: (close) => {
                setSaved(data);
                close();
              },
              onCancel: (close) => {
                setData(saved);
                close();
              },
            },
          }}
          columnConfig={[
            base('number', 86),
            base('supplier', 150),
            {
              ...base('amount', 130),
              editingCell: { component: 'inputNumber' },
            },
            base('dueDate', 120),
          ]}
          rows={data}
        />
      }
      panel={
        row && <RequestCard key={row.id} row={row} onClose={opened.close} />
      }
    />
  );
};

export const EditMode: Story = {
  name: 'Панель с деталями в режиме редактирования',
  render: () => <EditWithPanel />,
};

const PinnedWithPanel = () => {
  const opened = useOpenRow(4, 1);
  const { activeRow } = opened;
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['2', '3']),
  );
  const row = activeRow === undefined ? undefined : rows[activeRow];
  const height = frameOf(rows.length);
  const config: Partial<Config> = {
    selecting: { state: selectedState, rowKeyGetter: (item) => item.id },
    columnsControl: {
      enable: true,
      reorderingHeader: false,
      pinnedDefault: ['number'],
    },
  };

  return (
    <WithPanel
      height={height}
      isOpened={row !== undefined}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height },
            cellsSelection: opened.cellsSelection,
            highlightActiveType: 'row',
            highlightActiveRow: { state: opened.activeRowState },
            ...config,
          }}
          columnConfig={[
            base('number', 110),
            base('supplier', 200),
            base('amount', 140),
            base('status', 170),
            base('dueDate', 120),
          ]}
          rows={rows}
        />
      }
      panel={
        row && <RequestCard key={row.id} row={row} onClose={opened.close} />
      }
    />
  );
};

export const PinnedColumn: Story = {
  name: 'Закреплённая колонка и чекбоксы рядом с панелью',
  render: () => <PinnedWithPanel />,
};

const TableWithModal = () => {
  const opened = useOpenRow();
  const { activeRow } = opened;
  const row = activeRow === undefined ? undefined : rows[activeRow];

  return (
    <>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: fitTable(mainColumns, rows.length),
          cellsSelection: opened.cellsSelection,
          highlightActiveType: 'row',
          highlightActiveRow: { state: opened.activeRowState },
        }}
        columnConfig={mainColumns}
        rows={rows}
      />
      <ModalDF opened={row !== undefined} onClose={opened.close}>
        <ModalDF.Main>
          <ModalDF.Header
            title={
              row && (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {row.number}
                  <StatusBadge row={row} />
                </span>
              )
            }
          />
          <ModalDF.Content>
            <div style={{ width: 440 }}>
              {row && <RequestDetails row={row} />}
            </div>
          </ModalDF.Content>
          <ModalDF.Footer
            rightBlock={
              <Button
                text="Закрыть"
                size="s"
                view="secondary"
                onClick={opened.close}
              />
            }
          />
        </ModalDF.Main>
      </ModalDF>
    </>
  );
};

export const InModal: Story = {
  name: 'Детали строки в модальном окне',
  render: () => <TableWithModal />,
};

const cardRow = rows[0] as PurchaseRow;

const Card = ({ children }: { children: ReactNode }) => (
  <Widget style={{ height: 300 }}>
    <Widget.Header
      title={cardRow.number}
      titleRightSlot={<StatusBadge row={cardRow} />}
    />
    <Widget.Content>{children}</Widget.Content>
  </Widget>
);

export const PairCard: Story = {
  name: 'Пара: что показать в карточке',
  render: () => (
    <DocPair
      goodText="Подробности, которых нет в таблице"
      badText="Повтор колонок таблицы"
      good={
        <Card>
          <RequestDetails row={cardRow} />
        </Card>
      }
      bad={
        <Card>
          <Field label="Контрагент" value={cardRow.supplier} />
          <Field label="Сумма" value={formatSum(cardRow.amount)} />
          <Field label="Срок" value={cardRow.dueDate} />
        </Card>
      }
    />
  ),
};

const ArrowsWithPanel = () => {
  const opened = useOpenRow(1);
  const { activeRow } = opened;
  const [isFullScreened, setFullScreened] = useState(false);
  const row = activeRow === undefined ? undefined : rows[activeRow];
  const height = frameOf(rows.length);

  return (
    <WithPanel
      height={height}
      isOpened={row !== undefined}
      isFullScreened={isFullScreened}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height },
            cellsSelection: opened.cellsSelection,
            highlightActiveType: 'row',
            highlightActiveRow: { state: opened.activeRowState },
          }}
          columnConfig={mainColumns}
          rows={rows}
        />
      }
      panel={
        row &&
        activeRow !== undefined && (
          <Widget
            // Новая запись открывается с начала, а не с места прокрутки прошлой
            key={row.id}
            containerType={isFullScreened ? 'modal' : 'splitView'}
          >
            <Widget.Header
              title={row.number}
              fullScreened={isFullScreened}
              toggleFullScreened={() => setFullScreened((prev) => !prev)}
              onClose={() => {
                setFullScreened(false);
                opened.close();
              }}
              rightBlock={
                <div style={{ display: 'flex', gap: 8 }}>
                  <IconButton
                    view="secondary"
                    size="xs"
                    aria-label="Предыдущая заявка"
                    disabled={activeRow === 0}
                    onClick={() => opened.open(activeRow - 1)}
                  >
                    <IconChevronLeft size="xs" />
                  </IconButton>
                  <IconButton
                    view="secondary"
                    size="xs"
                    aria-label="Следующая заявка"
                    disabled={activeRow === rows.length - 1}
                    onClick={() => opened.open(activeRow + 1)}
                  >
                    <IconChevronRight size="xs" />
                  </IconButton>
                </div>
              }
            />
            <Widget.Content>
              <RequestDetails row={row} full />
            </Widget.Content>
          </Widget>
        )
      }
    />
  );
};

export const Arrows: Story = {
  name: 'Переключение строк стрелками в шапке панели',
  render: () => <ArrowsWithPanel />,
};

const sortedColumns: Column[] = mainColumns.map((column) => {
  if (column.key === 'amount') return { ...column, sortingType: 'numberSort' };
  return column.key === 'supplier'
    ? { ...column, sortingType: 'stringSort' }
    : column;
});

const SortedWithPanel = () => {
  const opened = useOpenRow(5, 1);
  const [row, setRow] = useState<PurchaseRow | undefined>(rows[5]);
  const sortingState = useState<readonly SortColumn[]>([]);
  const height = frameOf(rows.length);

  return (
    <WithPanel
      height={height}
      isOpened={row !== undefined}
      table={
        <TableCanvas
          tableConfig={{
            ...tableBase,
            containerStyle: { height },
            sorting: { state: sortingState },
            cellsSelection: {
              ...opened.cellsSelection,
              // Выбор переезжает за записью, а не остаётся на месте в таблице
              resetOnViewChange: true,
              rowKeyGetter: (item) => item.id,
            },
            highlightActiveType: 'row',
            highlightActiveRow: {
              state: opened.activeRowState,
              onChange: ({ row: next }) => setRow(next),
            },
          }}
          columnConfig={sortedColumns}
          rows={rows}
        />
      }
      panel={
        row && (
          <RequestCard
            key={row.id}
            row={row}
            onClose={() => {
              opened.close();
              setRow(undefined);
            }}
          />
        )
      }
    />
  );
};

export const AfterSorting: Story = {
  name: 'Открытая запись после сортировки',
  render: () => <SortedWithPanel />,
};
