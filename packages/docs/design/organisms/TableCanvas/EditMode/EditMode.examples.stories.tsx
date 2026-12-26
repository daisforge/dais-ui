import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { ModalDFConfirmation } from '@ui-kit/components/ModalDFConfirmation';
import type {
  ColumnConfig,
  GridSelection,
  TableCanvasEditedCells,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  CompactSelection,
  SplitIconButton,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconArrowBack,
  IconArrowForward,
  IconInfoCircleOutline,
} from '@ui-kit/icons';
import { textNegative, textTertiary } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import type { PurchaseRow, PurchaseTreeRow } from '../../../kit/tableDemo';
import {
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  purchaseRowsLong,
  purchaseTreeColumns,
  sumOfTree,
  tableBase,
  treeParent,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Режим редактирования',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

/** Пока пользователь правит заявку, суммы в ней может не быть */
type Row = Omit<PurchaseRow, 'amount'> & { amount?: number };
type Column = ColumnConfig<Row>;
type Config = TableConfig<Row, unknown, string, object>;
type Edited = TableCanvasEditedCells<string>;
type FieldKey = 'supplier' | 'department' | 'amount' | 'status';

/** Высота тулз-меню над таблицей */
const TOOLS_MENU = 41;
const REQUIRED = 'Обязательное поле не заполнено';

/** Тулз-меню видно, панели массовых действий нет */
const toolsMenu = { massActionPanel: { buttons: [], show: false } };
const rowKeyGetter = (row: Row) => row.id;
const noop = () => undefined;

const optionsOf = (values: readonly string[]) => ({
  type: 'constant' as const,
  options: values.map((value) => ({ value, text: value })),
});

const FIELDS = {
  supplier: { component: 'inputString' },
  amount: { component: 'inputNumber' },
  department: {
    component: 'select',
    options: optionsOf([
      ...new Set(purchaseRows.map(({ department }) => department)),
    ]),
  },
  status: { component: 'select', options: optionsOf(PURCHASE_STATUS_ORDER) },
} as const;

const base = (key: string, width?: number): Column => ({
  ...(purchaseColumns.find((item) => item.key === key) as unknown as Column),
  width,
});

/** Колонка, которую можно править: текст, число или список */
const field = (key: FieldKey, width?: number): Column => ({
  ...base(key, width),
  editingCell: FIELDS[key],
});

const mainColumns: Column[] = [
  base('number', 96),
  field('supplier', 200),
  field('department', 226),
  field('amount', 140),
  base('status', 180),
];

const narrowColumns: Column[] = [
  base('number', 90),
  field('supplier', 176),
  field('amount', 120),
];

const rows: Row[] = purchaseRows.slice(0, 9);

const editedCells = (cells: [id: string, ...keys: FieldKey[]][]): Edited =>
  new Map(cells.map(([id, ...keys]) => [id, new Set<string>(keys)]));

const heightOf = (count: number, extraHeight = TOOLS_MENU) =>
  fitTable([], count, { extraHeight }).height;

const widthOf = (columns: readonly Column[], extraWidth = 0) =>
  fitTable(columns, 0, { extraWidth }).maxWidth;

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  items,
  min = 388,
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
      <div key={label}>
        <BodyS style={{ marginBottom: 8 }}>{label}</BodyS>
        {table}
      </div>
    ))}
  </div>
);

type RegistryProps = {
  data?: Row[];
  columnConfig?: Column[];
  startInEdit?: boolean;
  config?: Partial<Config>;
};

/** Реестр с кнопками: сохранение длится секунду, «Отменить» возвращает прежние значения */
const Registry = ({
  data = rows,
  columnConfig = mainColumns,
  startInEdit = false,
  config,
}: RegistryProps) => {
  const [current, setCurrent] = useState(data);
  const [saved, setSaved] = useState(data);
  const [isSaving, setIsSaving] = useState(false);
  const enabled = useState(startInEdit);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: heightOf(data.length),
          maxWidth: widthOf(columnConfig),
        },
        controlBlock: toolsMenu,
        ...config,
        editing: {
          enabled,
          rowKeyGetter,
          onRowsChange: setCurrent,
          buttons: {
            save: { isLoading: isSaving, disabled: isSaving },
            cancel: { disabled: isSaving },
          },
          onSave: (close) => {
            setIsSaving(true);
            setTimeout(() => {
              setSaved(current);
              setIsSaving(false);
              close();
            }, 1000);
          },
          onCancel: (close) => {
            setCurrent(saved);
            close();
          },
        },
      }}
      columnConfig={columnConfig}
      rows={current}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с режимом редактирования',
  render: () => <Registry data={purchaseRows.slice(0, 11)} />,
};

export const Modes: Story = {
  name: 'Просмотр и редактирование',
  render: () => (
    <Variants
      items={[
        {
          label: 'Просмотр',
          table: <Registry columnConfig={narrowColumns} />,
        },
        {
          label: 'Редактирование',
          table: <Registry columnConfig={narrowColumns} startInEdit />,
        },
      ]}
    />
  ),
};

/** Всегда в режиме редактирования. Голубую отметку снимает продукт, когда значение отправлено */
const AutosaveTable = () => {
  const [current, setCurrent] = useState(rows);
  const editedCellsState = useState<Edited>(() => new Map());
  const [edited, setEdited] = editedCellsState;

  useEffect(() => {
    if (!edited.size) return undefined;
    const timer = setTimeout(() => setEdited(new Map()), 1500);
    return () => clearTimeout(timer);
  }, [edited, setEdited]);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: heightOf(rows.length),
          maxWidth: widthOf(mainColumns),
        },
        controlBlock: toolsMenu,
        searching: { enabled: true },
        fullScreenEnabled: true,
        rowSize: { showInControl: true, default: 'medium' },
        editing: {
          enabled: true,
          rowKeyGetter,
          onRowsChange: setCurrent,
          editedCellsState,
        },
      }}
      columnConfig={mainColumns}
      rows={current}
    />
  );
};

export const Autosave: Story = {
  name: 'Автосохранение: таблица без кнопок',
  render: () => <AutosaveTable />,
};

/** Сумма в третьей заявке уже изменена, но ещё не сохранена */
const changedRows = rows.map((row) =>
  row.id === '3' ? { ...row, amount: 120000 } : row,
);
const CHANGED = editedCells([['3', 'amount']]);
const NOT_CHANGED: Edited = new Map();

const isSame = (a: Row[], b: Row[]) =>
  a.every((row, i) =>
    (['supplier', 'department', 'amount'] as const).every(
      (key) => row[key] === b[i]?.[key],
    ),
  );

const ExitTable = () => {
  const [current, setCurrent] = useState(changedRows);
  const [saved, setSaved] = useState(rows);
  const [isOpen, setIsOpen] = useState(true);
  const [isAsking, setIsAsking] = useState(false);
  const enabled = useState(true);
  const [, setEnabled] = enabled;
  const editedCellsState = useState(CHANGED);
  const [, setEdited] = editedCellsState;

  const save = () => setSaved(current);
  const leave = () => {
    setIsAsking(false);
    setEdited(NOT_CHANGED);
    setEnabled(false);
    setIsOpen(false);
  };

  return (
    <div style={{ maxWidth: widthOf(mainColumns) }}>
      <div style={{ marginBottom: 12 }}>
        <Button
          size="s"
          view="secondary"
          text={isOpen ? 'Закрыть реестр' : 'Открыть реестр'}
          onClick={() => {
            if (!isOpen) setIsOpen(true);
            else if (isSame(current, saved)) leave();
            else setIsAsking(true);
          }}
        />
      </div>
      <div style={{ height: heightOf(rows.length) }}>
        {isOpen && (
          <TableCanvas
            tableConfig={{
              ...tableBase,
              containerStyle: { height: heightOf(rows.length) },
              controlBlock: toolsMenu,
              editing: {
                enabled,
                rowKeyGetter,
                onRowsChange: setCurrent,
                editedCellsState,
                onSave: (close) => {
                  save();
                  close();
                },
                onCancel: (close) => {
                  setCurrent(saved);
                  close();
                },
              },
            }}
            columnConfig={mainColumns}
            rows={current}
          />
        )}
      </div>
      <ModalDFConfirmation
        view="info"
        icon={<IconInfoCircleOutline />}
        opened={isAsking}
        onClose={() => setIsAsking(false)}
        contentContainerProps={{ css: { maxWidth: '456px' } }}
        content={{
          header: 'Сохранить изменения перед выходом?',
          body: 'У вас есть несохранённые данные. При выходе без сохранения восстановить их будет невозможно',
          mainButton: {
            text: 'Сохранить',
            onClick: () => {
              save();
              leave();
            },
          },
          secondaryButton: {
            text: 'Выйти без сохранения',
            onClick: () => {
              setCurrent(saved);
              leave();
            },
          },
        }}
      />
    </div>
  );
};

export const ExitWithoutSaving: Story = {
  name: 'Окно при выходе без сохранения',
  render: () => <ExitTable />,
};

/* Отмена и возврат действий: только сводная, логику целиком делает продукт */

const treeRows = ['Управление делами', 'Служба ИТ', 'Маркетинг'].map(
  (department) =>
    treeParent(
      department,
      purchaseRows
        .filter((row) => row.department === department)
        .slice(0, 4)
        .map(({ id, number, amount, status, dueDate }) => ({
          id,
          title: number,
          amount,
          status,
          dueDate,
        })),
    ),
);

const treeColumns = purchaseTreeColumns
  .filter(({ key }) => key !== 'status')
  .map((column): ColumnConfig<PurchaseTreeRow> => {
    if (column.key === 'title')
      return { ...column, name: 'Подразделение / Заявка' };
    if (column.key === 'amount')
      return {
        ...column,
        subRow: {
          keyOfColumnInSubRow: 'amount',
          contentFormat: 'number',
          editingCell: { component: 'inputNumber' },
        },
      };
    return column;
  });

type Step = {
  id: string;
  title: string;
  before?: number;
  after?: number;
};

/** Поменять сумму заявки и пересчитать подразделение */
const withAmount = (
  tree: PurchaseTreeRow[],
  id: string,
  amount?: number,
): PurchaseTreeRow[] =>
  tree.map((parent) => {
    if (!parent.subRows?.some((row) => row.id === id)) return parent;
    const subRows = parent.subRows.map((row) =>
      row.id === id ? { ...row, amount } : row,
    );
    return { ...parent, subRows, amount: sumOfTree(subRows) };
  });

const replay = (steps: readonly Step[]) =>
  steps.reduce((tree, { id, after }) => withAmount(tree, id, after), treeRows);

const requests = treeRows.flatMap(({ subRows }) => subRows ?? []);
const [firstRequest, secondRequest] = requests;

/** Две правки уже сделаны, чтобы кнопки сразу работали */
const STEPS: Step[] = [
  { request: firstRequest, after: 200000 },
  { request: secondRequest, after: 51000 },
].map(({ request, after }) => ({
  id: request?.id ?? '',
  title: request?.title ?? '',
  before: request?.amount,
  after,
}));

const HistoryButton = ({
  hint,
  allText,
  steps,
  Icon,
  onSelect,
}: {
  hint: string;
  allText: string;
  steps: Step[];
  Icon: typeof IconArrowBack;
  /** Сколько действий отменить или вернуть */
  onSelect: (count: number) => void;
}) => (
  <SplitIconButton
    icon={<Icon size="xs" color={steps.length ? 'inherit' : textTertiary} />}
    iconTooltip={hint}
    size="s"
    onIconClick={() => steps.length && onSelect(1)}
    items={
      steps.length
        ? [
            { value: String(steps.length), label: allText },
            ...steps.map(({ title }, i) => ({
              value: `step-${i + 1}`,
              label: `Изменение суммы, ${title}`,
              dividerBefore: i === 0,
            })),
          ]
        : [{ value: 'none', label: 'Действий нет', disabled: true }]
    }
    onItemSelect={({ value }) => {
      const count = Number(String(value).replace('step-', ''));
      if (count) onSelect(count);
    }}
  />
);

const HistoryTable = () => {
  const [done, setDone] = useState(STEPS);
  const [undone, setUndone] = useState<Step[]>([]);
  const enabled = useState(true);
  const expandedIdsState = useState(
    () => new Set<string | number>(treeRows.map(({ id }) => id)),
  );
  const saved = useRef<Step[]>([]);

  const undo = (count: number) => {
    setUndone([...undone, ...done.slice(-count).reverse()]);
    setDone(done.slice(0, -count));
  };
  const redo = (count: number) => {
    setDone([...done, ...undone.slice(-count).reverse()]);
    setUndone(undone.slice(0, -count));
  };

  const session = done.slice(saved.current.length);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        rowSize: { showInControl: false, default: 'small' },
        containerStyle: {
          // Тулз-меню XS и шапка по 33 px, 14 строк по 20 px
          height: 33 + 33 + 20 * 14 + 2,
          maxWidth: widthOf(treeColumns as unknown as Column[]),
        },
        controlBlock: { ...toolsMenu, size: 'xs' },
        subRows: {
          getSubRows: (row) => row.subRows,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
        editing: {
          enabled,
          rowKeyGetter: (row) => row.id,
          deepCloneRows: true,
          editedCellsState: [
            new Map(session.map(({ id }) => [id, new Set(['amount'])])),
            noop,
          ],
          onRowsChange: (changed) => {
            const now = replay(done).flatMap(({ subRows }) => subRows ?? []);
            const steps = changed
              .flatMap(({ subRows }) => subRows ?? [])
              .flatMap(({ id, title, amount }) => {
                const before = now.find((row) => row.id === id)?.amount;
                return before === amount
                  ? []
                  : [{ id, title, before, after: amount }];
              });
            setDone([...done, ...steps]);
            setUndone([]);
          },
          onSave: (close) => {
            saved.current = done;
            setUndone([]);
            close();
          },
          onCancel: (close) => {
            setDone(saved.current);
            setUndone([]);
            close();
          },
          editModeLeftSlot: (
            <div style={{ display: 'flex' }}>
              <HistoryButton
                hint="Отменить действие"
                allText="Отменить все изменения"
                steps={[...session].reverse()}
                Icon={IconArrowBack}
                onSelect={undo}
              />
              <HistoryButton
                hint="Вернуть действие"
                allText="Вернуть все изменения"
                steps={[...undone].reverse()}
                Icon={IconArrowForward}
                onSelect={redo}
              />
            </div>
          ),
        },
      }}
      columnConfig={treeColumns}
      rows={replay(done)}
    />
  );
};

export const UndoRedo: Story = {
  name: 'Сводная: отменить и вернуть действие',
  render: () => <HistoryTable />,
};

/* Что можно менять и как показать ошибку */

const APPROVED = 'Согласована';
const colorRows: Row[] = rows.map((row) => {
  if (row.id === '3') return { ...row, amount: 120000 };
  if (row.id === '5') return { ...row, department: 'Маркетинг' };
  return row;
});

const ColorsTable = () => {
  const [current, setCurrent] = useState(colorRows);
  const editedCellsState = useState(() =>
    editedCells([
      ['3', 'amount'],
      ['5', 'department'],
    ]),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(mainColumns, rows.length),
        editing: {
          enabled: true,
          rowKeyGetter,
          rowEditable: (row) => row.status !== APPROVED,
          onRowsChange: setCurrent,
          editedCellsState,
        },
      }}
      columnConfig={mainColumns}
      rows={current}
    />
  );
};

export const Colors: Story = {
  name: 'Жёлтые, голубые и белые ячейки',
  render: () => <ColorsTable />,
};

const isBlank = (value: unknown) =>
  value === undefined || value === null || String(value).trim() === '';

/** Название с точкой: готового признака в таблице нет, это своя шапка колонки */
const withDot = (column: Column): Column => ({
  ...column,
  renderHeaderCell: ({ theme }) => (
    <Canvas.Container
      direction="row"
      alignItems="center"
      columnGap={4}
      padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
      }}
    >
      <Canvas.Text font={theme.headerFontStyle} color={theme.textHeader}>
        {String(column.name)}
      </Canvas.Text>
      <Canvas.Icon
        color={textNegative}
        icon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
          >
            <circle cx="3" cy="5" r="3" fill="currentColor" />
          </svg>
        }
      />
    </Canvas.Container>
  ),
});

const emptyRows: Row[] = rows.map((row) => {
  if (row.id === '2') return { ...row, supplier: '', amount: undefined };
  if (row.id === '6') return { ...row, amount: undefined };
  return row;
});

const RequiredTable = () => {
  const [current, setCurrent] = useState(emptyRows);
  const [saved, setSaved] = useState(emptyRows);
  const [showErrors, setShowErrors] = useState(true);
  const enabled = useState(true);

  const columnConfig: Column[] = mainColumns.map((column) => {
    const { key } = column;
    if (key !== 'supplier' && key !== 'amount') return column;
    return {
      ...withDot(column),
      editingCell: {
        ...FIELDS[key],
        error: {
          value: (row) => showErrors && isBlank(row[key]),
          tooltip: () => REQUIRED,
        },
      },
    };
  });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: heightOf(rows.length),
          // Слева колонка с иконкой ошибки
          maxWidth: widthOf(mainColumns, 32),
        },
        controlBlock: toolsMenu,
        editing: {
          enabled,
          rowKeyGetter,
          onRowsChange: setCurrent,
          rowErrors: true,
          onSave: (close) => {
            if (
              current.some(
                (row) => isBlank(row.supplier) || isBlank(row.amount),
              )
            ) {
              setShowErrors(true);
              return;
            }
            setSaved(current);
            setShowErrors(false);
            close();
          },
          onCancel: (close) => {
            setCurrent(saved);
            setShowErrors(false);
            close();
          },
        },
      }}
      columnConfig={columnConfig}
      rows={current}
    />
  );
};

export const RequiredColumns: Story = {
  name: 'Обязательные колонки после нажатия «Сохранить»',
  render: () => <RequiredTable />,
};

/* Поля в ячейках */

type PlainProps = {
  columnConfig: Column[];
  data?: Row[];
  config?: Partial<Config>;
  containerStyle?: Config['containerStyle'];
};

/** Таблица сразу в режиме редактирования, без тулз-меню */
const PlainTable = ({
  columnConfig,
  data = rows,
  config,
  containerStyle = fitTable(columnConfig, data.length),
}: PlainProps) => {
  const [current, setCurrent] = useState(data);

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle,
        ...config,
        editing: { enabled: true, rowKeyGetter, onRowsChange: setCurrent },
      }}
      columnConfig={columnConfig}
      rows={current}
    />
  );
};

const sizeColumns: Column[] = [field('department', 156), field('amount', 114)];

/** Подразделения с коротким названием: в размере M длинное не поместится */
const shortNames = purchaseRowsLong.filter(({ department }) =>
  ['Служба ИТ', 'Маркетинг'].includes(department),
);

export const FieldSizes: Story = {
  name: 'Поля в ячейках XS, S и M',
  render: () => (
    <Variants
      min={260}
      items={(
        [
          ['XS, строка 20 px', 'small', 15, 20],
          ['S, строка 32 px', 'medium', 9, 32],
          ['M, строка 48 px', 'big', 6, 48],
        ] as const
      ).map(([label, size, count, rowHeight]) => ({
        label,
        table: (
          <PlainTable
            columnConfig={sizeColumns}
            data={shortNames.slice(0, count)}
            containerStyle={{
              height: 33 + rowHeight * count + 2,
              maxWidth: widthOf(sizeColumns),
            }}
            config={{ rowSize: { showInControl: false, default: size } }}
          />
        ),
      }))}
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

const FillTable = () => {
  const selectionState = useState(() => selectCell(2, 1));

  return (
    <PlainTable
      columnConfig={mainColumns}
      config={{
        cellsSelection: {
          state: selectionState,
          // Иначе таблица заберёт фокус при открытии страницы
          focusOnStateChange: false,
        },
      }}
    />
  );
};

export const FillHandle: Story = {
  name: 'Протяжка значения за угол ячейки',
  render: () => <FillTable />,
};

export const CustomContent: Story = {
  name: 'Свой контент в режиме редактирования',
  render: () => (
    <Variants
      items={[
        {
          label: 'По умолчанию: статус только для просмотра',
          table: (
            <PlainTable
              columnConfig={[
                base('number', 90),
                field('amount', 120),
                base('status', 176),
              ]}
            />
          ),
        },
        {
          label: 'С настройкой: статус выбирают из списка',
          table: (
            <PlainTable
              columnConfig={[
                base('number', 90),
                field('amount', 120),
                field('status', 176),
              ]}
            />
          ),
        },
      ]}
    />
  ),
};
