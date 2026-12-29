import type { Meta, StoryObj } from '@storybook/react-vite';
import type {
  ColumnConfig,
  EditingCellInfo,
  TableCanvasEditedCells,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import {
  Canvas,
  CellEditorCombobox,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import { IconOpenOutline } from '@ui-kit/icons';
import { useMemo, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Ячейки/Отображение контента в ячейке',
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
type CellProps = Parameters<NonNullable<Column['renderCell']>>[0];
type CellTheme = CellProps['theme'];

const DASH = '–';

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

/** Клик по кнопке или ссылке внутри ячейки не выделяет саму ячейку */
const ACTION = {
  selection: 'keep',
  cellClick: 'stop',
  editor: 'never',
} as const;

/** Ряд элементов в ячейке: отступы берутся из размера таблицы */
const rowOf = (theme: CellTheme, options: { right?: boolean } = {}) =>
  ({
    direction: 'row',
    alignItems: 'center',
    justifyContent: options.right ? 'flex-end' : 'flex-start',
    columnGap: 6,
    padding: {
      left: theme.cellHorizontalPadding,
      right: theme.cellHorizontalPadding,
    },
    style: { width: '100%' },
  }) as const;

const text = (value: string, style: object = { flexGrow: 1 }) => (
  <Canvas.Text overflow="hidden" textOverflow="ellipsis" style={style}>
    {value}
  </Canvas.Text>
);

const ContentTable = ({
  columnConfig,
  data,
  height,
  config = {},
  extraWidth = 0,
}: {
  columnConfig: readonly Column[];
  data: PurchaseRow[];
  height?: number;
  config?: Partial<Config>;
  extraWidth?: number;
}) => {
  const fit = fitTable(columnConfig, data.length, { extraWidth });

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { ...fit, height: height ?? fit.height },
        ...config,
      }}
      columnConfig={columnConfig}
      rows={data}
    />
  );
};

/** Строка под таблицей: показывает, что нажатие сработало */
const Clicked = ({ children }: { children: string }) => (
  <BodyS style={{ marginTop: 12 }}>{children}</BodyS>
);

const openButton = (onClick: () => void) => (
  <Canvas.EmbedIconButton
    icon={<IconOpenOutline />}
    view="secondary"
    buttonSize="xs"
    interaction={ACTION}
    onClick={onClick}
  />
);

const noop = () => undefined;

/** Черновик ещё без срока, поэтому в ячейке прочерк */
const draftWithoutDate = (row: PurchaseRow) => row.status === 'Черновик';

const dueDateOrDash: Column = {
  ...base('dueDate'),
  renderCell: ({ row }) => (draftWithoutDate(row) ? DASH : row.dueDate),
};

const numberLink = (view: 'accent' | 'default', width = 100): Column => ({
  ...base('number', width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...rowOf(theme)}>
      <Canvas.Link view={view} interaction={ACTION} onClick={noop}>
        {row.number}
      </Canvas.Link>
    </Canvas.Container>
  ),
});

const overviewColumns: Column[] = [
  numberLink('accent', 110),
  {
    ...base('supplier', 210),
    renderCell: ({ row, theme, hovered }) => (
      <Canvas.Container {...rowOf(theme)}>
        {text(row.supplier)}
        {hovered.cellHover && openButton(noop)}
      </Canvas.Container>
    ),
  },
  base('amount'),
  base('status'),
  dueDateOrDash,
];

export const Overview: Story = {
  name: 'Разный контент в реестре заявок',
  render: () => (
    <ContentTable
      columnConfig={overviewColumns}
      data={purchaseRows.slice(0, 12)}
    />
  ),
};

/** Мелкий текст подписи: Body XXS вместо Body S */
const small = (font: string) => font.replace(/14px|0\.875rem/, '10px');

const twoLines = (
  theme: CellTheme,
  main: string,
  note: string,
  notePlace: 'top' | 'bottom',
) => {
  const mainText = <Canvas.Text>{main}</Canvas.Text>;
  const noteText = (
    <Canvas.Text
      font={small(theme.baseFontStyle)}
      color={theme.tokens.textSecondary}
    >
      {note}
    </Canvas.Text>
  );

  return (
    <Canvas.Container
      direction="column"
      justifyContent="center"
      rowGap={2}
      padding={{
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding,
        top: theme.cellVerticalPadding,
        bottom: theme.cellVerticalPadding,
      }}
    >
      {notePlace === 'top' ? noteText : mainText}
      {notePlace === 'top' ? mainText : noteText}
    </Canvas.Container>
  );
};

const TEXT_ROW = 46;

export const TextWithNote: Story = {
  name: 'Текст с подписью сверху и снизу',
  render: () => (
    <ContentTable
      columnConfig={[
        { ...base('supplier', 220), name: 'Простой текст' },
        {
          key: 'label',
          name: 'Подпись сверху',
          width: 240,
          renderCell: ({ row, theme }) =>
            twoLines(theme, row.supplier, row.department, 'top'),
        },
        {
          key: 'subtitle',
          name: 'Подпись снизу',
          width: 240,
          renderCell: ({ row, theme }) =>
            twoLines(theme, row.supplier, `Срок ${row.dueDate}`, 'bottom'),
        },
      ]}
      data={purchaseRows.slice(0, 7)}
      height={33 + TEXT_ROW * 7 + 2}
      config={{ rowHeight: TEXT_ROW }}
    />
  ),
};

/** Без `xmlns` таблица не нарисует свою иконку */
const DotIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="8"
    height="8"
    viewBox="0 0 8 8"
    fill="none"
  >
    <circle cx="4" cy="4" r="4" fill="currentColor" />
  </svg>
);

const dot = (color: string) => (
  <Canvas.Icon icon={<DotIcon />} size={8} color={color} />
);

const statusDot = (theme: CellTheme, status: PurchaseRow['status']) => {
  if (status === 'Согласована') return dot(theme.tokens.textPositive);
  if (status === 'На согласовании') return dot(theme.tokens.textWarning);
  return dot(theme.tokens.textTertiary);
};

const formatAmount = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value);

const BadgeChipTable = () => {
  const [clicked, setClicked] = useState<string>();
  const columnConfig = useMemo<Column[]>(
    () => [
      { ...base('status', 170), name: 'Бадж' },
      {
        key: 'chip',
        name: 'Чип',
        width: 220,
        copyData: (row) => row.department,
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme)}>
            <Canvas.Button
              view="secondary"
              size="xs"
              interaction={ACTION}
              onClick={() => setClicked(`${row.department}, ${row.number}`)}
            >
              {row.department}
            </Canvas.Button>
          </Canvas.Container>
        ),
      },
      {
        key: 'dotLeft',
        name: 'Индикатор у текста',
        width: 190,
        copyData: (row) => row.status,
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme)}>
            {statusDot(theme, row.status)}
            {text(row.status)}
          </Canvas.Container>
        ),
      },
      {
        key: 'dotRight',
        name: 'Индикатор у числа',
        width: 170,
        copyData: (row) => String(row.amount),
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme, { right: true })}>
            <Canvas.Text>{formatAmount(row.amount)}</Canvas.Text>
            {statusDot(theme, row.status)}
          </Canvas.Container>
        ),
      },
    ],
    [],
  );

  return (
    <>
      <ContentTable
        columnConfig={columnConfig}
        data={purchaseRows.slice(0, 9)}
      />
      <Clicked>
        {clicked ? `Нажат чип: ${clicked}` : 'Нажмите на чип в таблице'}
      </Clicked>
    </>
  );
};

export const BadgeChipIndicator: Story = {
  name: 'Бадж, чип и индикатор',
  render: () => <BadgeChipTable />,
};

const ButtonsTable = () => {
  const [clicked, setClicked] = useState<string>();
  const columnConfig = useMemo<Column[]>(() => {
    const open = (row: PurchaseRow) => () => setClicked(row.supplier);

    return [
      {
        ...base('supplier', 230),
        name: 'Кнопка видна всегда',
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme)}>
            {text(row.supplier)}
            {openButton(open(row))}
          </Canvas.Container>
        ),
      },
      {
        ...base('department', 250),
        name: 'Кнопка при наведении',
        renderCell: ({ row, theme, hovered }) => (
          <Canvas.Container {...rowOf(theme)}>
            {text(row.department)}
            {hovered.cellHover && openButton(open(row))}
          </Canvas.Container>
        ),
      },
      {
        key: 'open',
        name: 'Своя колонка',
        width: 120,
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme)}>
            <Canvas.IconButton
              icon={<IconOpenOutline />}
              view="secondary"
              buttonSize="s"
              interaction={ACTION}
              onClick={open(row)}
            />
          </Canvas.Container>
        ),
      },
    ];
  }, []);

  return (
    <>
      <ContentTable
        columnConfig={columnConfig}
        data={purchaseRows.slice(0, 7)}
        height={33 + 48 * 7 + 2}
        config={{ rowSize: { showInControl: false, default: 'big' } }}
      />
      <Clicked>
        {clicked
          ? `Открыта карточка: ${clicked}`
          : 'Нажмите на кнопку в таблице'}
      </Clicked>
    </>
  );
};

export const LinkButtons: Story = {
  name: 'Текст и кнопка-ссылка',
  render: () => <ButtonsTable />,
};

const PAIR_ROWS = purchaseRows.slice(0, 9);

export const PairLink: Story = {
  name: 'Пара: ссылка в ячейке',
  render: () => (
    <DocPair
      goodText="Подчёркивание при наведении"
      badText="Подчёркнуты все ссылки"
      good={
        <ContentTable
          columnConfig={[numberLink('accent'), base('supplier', 160)]}
          data={PAIR_ROWS}
        />
      }
      bad={
        <ContentTable
          columnConfig={[numberLink('default'), base('supplier', 160)]}
          data={PAIR_ROWS}
        />
      }
    />
  ),
};

const LONG_COMMENTS = [
  'Поставка бумаги и канцелярии на первый квартал. Доставка двумя партиями, первая до середины февраля, вторая в начале марта. Приёмку ведёт склад, акты подписывает руководитель подразделения',
  'Согласовано без замечаний',
  'Нужно уточнить количество мест и список участников. После этого заявку можно отправить на согласование. Если участников станет больше тридцати, потребуется второй зал и новый расчёт',
  'Повторная закупка по прошлогоднему договору',
  'Отклонена: бюджет подразделения на этот месяц исчерпан. Заявку можно подать ещё раз в следующем месяце, приложив новое коммерческое предложение и обоснование цены от двух поставщиков',
  'Ждём ответ контрагента',
];

const commentOf = (row: PurchaseRow) => LONG_COMMENTS[Number(row.id) - 1] ?? '';

/** Длиннее этого текст не помещается в две строки колонки */
const TWO_LINES_LENGTH = 100;

/** Шапка, три высокие строки, три обычные. Развёрнутый комментарий добавляет две строчки, 37 px */
const SHOW_FULL_HEIGHT = 33 + 73 * 3 + 33 * 3 + 2;

const ShowFullTable = () => {
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set());
  const columnConfig = useMemo<Column[]>(() => {
    const toggle = (id: string) => () =>
      setOpened((previous) => {
        const next = new Set(previous);
        if (!next.delete(id)) next.add(id);
        return next;
      });

    return [
      base('number', 100),
      base('supplier', 170),
      {
        key: 'comment',
        name: 'Комментарий',
        width: 420,
        copyData: (row) => commentOf(row),
        renderCell: ({ row, theme }) => {
          const comment = commentOf(row);
          const isLong = comment.length > TWO_LINES_LENGTH;
          const isOpen = opened.has(row.id);

          return (
            <Canvas.Container
              direction="column"
              justifyContent="center"
              rowGap={4}
              padding={{
                left: theme.cellHorizontalPadding,
                right: theme.cellHorizontalPadding,
              }}
              style={{ width: '100%' }}
            >
              <Canvas.Text
                wordWrap
                lineHeight={1.3}
                overflow="hidden"
                textOverflow="ellipsis"
                maxLines={isOpen ? undefined : 2}
              >
                {comment}
              </Canvas.Text>
              {isLong && (
                <Canvas.Link
                  view="accent"
                  interaction={ACTION}
                  onClick={toggle(row.id)}
                >
                  {isOpen ? 'Свернуть' : 'Показать полностью'}
                </Canvas.Link>
              )}
            </Canvas.Container>
          );
        },
      },
    ];
  }, [opened]);

  return (
    <ContentTable
      columnConfig={columnConfig}
      data={purchaseRows.slice(0, LONG_COMMENTS.length)}
      height={SHOW_FULL_HEIGHT + 37 * opened.size}
      config={{ rowHeight: 'auto' }}
    />
  );
};

export const ShowFull: Story = {
  name: 'Длинный текст: «Показать полностью»',
  render: () => <ShowFullTable />,
};

export const PairEmpty: Story = {
  name: 'Пара: пустая ячейка',
  render: () => (
    <DocPair
      goodText="Прочерк: данных нет"
      badText="Пусто: непонятно почему"
      good={
        <ContentTable
          columnConfig={[base('supplier', 160), dueDateOrDash]}
          data={PAIR_ROWS}
        />
      }
      bad={
        <ContentTable
          columnConfig={[
            base('supplier', 160),
            {
              ...base('dueDate'),
              renderCell: ({ row }) =>
                draftWithoutDate(row) ? '' : row.dueDate,
            },
          ]}
          data={PAIR_ROWS}
        />
      }
    />
  ),
};

/** Отклонение от плана в процентах, придумано для примера */
const DEVIATION = [0, -8, 4, 0, 23, 3, -12, 0, 18, 0];
const deviationOf = (row: PurchaseRow) => DEVIATION[Number(row.id) - 1] ?? 0;

const cellColor = (theme: CellTheme, value: number) => {
  if (value > 10) return theme.bgCellNegative;
  if (value > 0) return theme.bgCellWarning;
  return value < 0 ? theme.bgCellPositive : undefined;
};

export const CellColors: Story = {
  name: 'Цвет ячейки: предупреждение, успех, вне диапазона',
  render: () => (
    <ContentTable
      columnConfig={[
        base('number', 100),
        base('supplier'),
        base('amount'),
        {
          key: 'deviation',
          name: 'Отклонение от плана, %',
          width: 200,
          contentFormat: 'number',
          themeOverride: ({ row, theme }) => {
            const bgCell = cellColor(theme, deviationOf(row));
            return bgCell ? { bgCell } : undefined;
          },
        },
      ]}
      data={purchaseRows
        .slice(0, 10)
        .map((row) => ({ ...row, deviation: deviationOf(row) }))}
    />
  ),
};

const QUANTITY = [4, 5, 2, 10, 4, 5, 10, 2, 5];

export const CustomContent: Story = {
  name: 'Свой контент: формула в ячейке',
  render: () => (
    <ContentTable
      columnConfig={[
        base('number', 100),
        base('supplier', 170),
        {
          key: 'formula',
          name: 'Количество × цена',
          width: 220,
          renderCell: ({ row, theme }) => {
            const quantity = QUANTITY[Number(row.id) - 1] ?? 1;
            const part = (value: number) => (
              <Canvas.Badge text={formatAmount(value)} transparent size="s" />
            );

            return (
              <Canvas.Container {...rowOf(theme)}>
                {part(quantity)}
                <Canvas.Text>×</Canvas.Text>
                {part(row.amount / quantity)}
              </Canvas.Container>
            );
          },
        },
        base('amount'),
      ]}
      data={purchaseRows.slice(0, 9)}
    />
  ),
};

const toOptions = (values: string[]) =>
  [...new Set(values)].map((value) => ({ value, text: value }));

const departments = toOptions(purchaseRows.map((row) => row.department));

const CITIES = ['Москва', 'Самара', 'Казань', 'Пермь', 'Томск'];
const cityItems = CITIES.map((city) => ({ value: city, label: city }));

type EditRow = PurchaseRow & { cities: string[] };

const editRows: EditRow[] = purchaseRows.slice(0, 10).map((row, i) => ({
  ...row,
  supplier: i === 3 ? '' : row.supplier,
  department: i === 5 ? '' : row.department,
  cities:
    [['Москва', 'Самара'], ['Казань'], CITIES.slice(0, 4), []][i % 4] ?? [],
}));

const placeholder = (theme: CellTheme, value: string, hint: string) => (
  <Canvas.Text
    overflow="hidden"
    textOverflow="ellipsis"
    color={value ? theme.textDark : theme.tokens.textTertiary}
  >
    {value || hint}
  </Canvas.Text>
);

const CitiesEditor = ({
  info: { row, cellWidth, cellHeight, onRowChange, theme },
}: {
  info: EditingCellInfo<EditRow>;
}) => (
  <CellEditorCombobox
    multiple
    autoFocusType="autoFocus"
    cellWidth={cellWidth}
    cellHeight={cellHeight}
    paddingInline={theme.cellHorizontalPadding}
    items={cityItems}
    value={row.cities}
    placeholder="Выберите значение"
    onChange={(value: unknown) =>
      onRowChange({ ...row, cities: value as string[] })
    }
  />
);

const EDITED_AT_START: TableCanvasEditedCells<string> = new Map([
  ['2', new Set(['amount'])],
  ['7', new Set(['supplier'])],
]);

const EditTable = () => {
  const [rows, setRows] = useState(editRows);
  const editedCellsState = useState(EDITED_AT_START);
  const columnConfig = useMemo<ColumnConfig<EditRow>[]>(
    () => [
      { key: 'number', name: 'Заявка', width: 90 },
      {
        key: 'supplier',
        name: 'Контрагент',
        width: 180,
        editingCell: {
          component: 'inputString',
          inputProps: { placeholder: 'Введите значение' },
        },
        renderCell: ({ row, theme }) => (
          <Canvas.Container {...rowOf(theme)}>
            {placeholder(theme, row.supplier, 'Введите значение')}
          </Canvas.Container>
        ),
      },
      {
        key: 'department',
        name: 'Подразделение',
        width: 220,
        editingCell: {
          component: 'select',
          options: { type: 'constant', options: departments },
          selectProps: { placeholder: 'Выберите значение' },
        },
        renderCell: ({ row, theme }) =>
          placeholder(theme, row.department, 'Выберите значение'),
      },
      {
        key: 'cities',
        name: 'Города поставки',
        width: 220,
        copyData: (row) => row.cities.join(', '),
        editingCell: {
          component: (info) => <CitiesEditor info={info} />,
          showSelectIcon: true,
        },
        renderCell: ({ row, theme }) => {
          const { cities } = row;
          if (!cities.length)
            return placeholder(theme, '', 'Выберите значение');
          const chips =
            cities.length > 2 ? [`Выбрано ${cities.length}`] : cities;

          return (
            <Canvas.Container direction="row" alignItems="center" columnGap={4}>
              {chips.map((chip) => (
                <Canvas.Badge key={chip} text={chip} transparent size="s" />
              ))}
            </Canvas.Container>
          );
        },
      },
      {
        key: 'amount',
        name: 'Сумма, ₽',
        width: 130,
        contentFormat: 'number',
        editingCell: { component: 'inputNumber' },
      },
    ],
    [],
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: fitTable(columnConfig, rows.length),
        editing: {
          defaultEnabled: true,
          rowKeyGetter: (row) => row.id,
          onRowsChange: setRows,
          editedCellsState,
        },
      }}
      columnConfig={columnConfig}
      rows={rows}
    />
  );
};

export const EditMode: Story = {
  name: 'Ячейки в режиме редактирования',
  render: () => <EditTable />,
};

const LIMIT = 1000000;
const REQUIRED = 'Обязательное поле не заполнено';

const errorRows = (emptySupplier: number[]) =>
  purchaseRows.slice(0, 9).map((row, i) => ({
    ...row,
    supplier: emptySupplier.includes(i) ? '' : row.supplier,
    amount: row.amount > 2000000 ? 780000 : row.amount,
  }));

const ErrorsTable = ({
  data,
  rowErrors,
  extraWidth = 0,
}: {
  data: PurchaseRow[];
  rowErrors?: NonNullable<Config['editing']>['rowErrors'];
  extraWidth?: number;
}) => {
  const [rows, setRows] = useState(data);
  const columnConfig = useMemo<Column[]>(
    () => [
      base('number', 90),
      {
        ...base('supplier', 200),
        editingCell: {
          component: 'inputString',
          error: {
            value: (row) => row.supplier.trim() === '',
            tooltip: () => REQUIRED,
          },
        },
      },
      {
        ...base('amount', 140),
        editingCell: {
          component: 'inputNumber',
          error: {
            value: (row) => row.amount > LIMIT,
            tooltip: () => `Сумма больше лимита ${formatAmount(LIMIT)} ₽`,
          },
        },
      },
      {
        ...base('department', 220),
        editingCell: {
          component: 'select',
          options: { type: 'constant', options: departments },
        },
      },
    ],
    [],
  );

  return (
    <ContentTable
      columnConfig={columnConfig}
      data={rows}
      extraWidth={extraWidth}
      config={{
        editing: {
          defaultEnabled: true,
          rowKeyGetter: (row) => row.id,
          onRowsChange: setRows,
          rowErrors,
        },
      }}
    />
  );
};

export const ErrorInCell: Story = {
  name: 'Ошибка в одной ячейке',
  render: () => <ErrorsTable data={errorRows([5])} />,
};

export const ErrorInRow: Story = {
  name: 'Ошибки в строке и ошибка всей строки',
  render: () => (
    <ErrorsTable
      data={errorRows([1, 5])}
      extraWidth={32}
      rowErrors={{
        isErrorRow: (row) => row.status === 'Отклонена',
        tooltip: ({ isErrorRow, errorCellsCount }) =>
          isErrorRow
            ? 'Заявка с таким номером уже есть'
            : `Ошибок в строке: ${errorCellsCount}`,
      }}
    />
  ),
};

export const PairUnits: Story = {
  name: 'Пара: единица измерения',
  render: () => (
    <DocPair
      goodText="Единица в заголовке колонки"
      badText="Единица в каждой ячейке"
      good={
        <ContentTable
          columnConfig={[base('supplier', 160), base('amount')]}
          data={PAIR_ROWS}
        />
      }
      bad={
        <ContentTable
          columnConfig={[
            base('supplier', 160),
            {
              ...base('amount'),
              name: 'Сумма',
              contentFormat: undefined,
              renderCell: ({ row, theme }) => (
                <Canvas.Container {...rowOf(theme, { right: true })}>
                  <Canvas.Text>{`${formatAmount(row.amount)} ₽`}</Canvas.Text>
                </Canvas.Container>
              ),
            },
          ]}
          data={PAIR_ROWS}
        />
      }
    />
  ),
};
