import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import type { ReactNode } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  commentOf,
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Ячейки/Расположение текста в ячейке',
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
type CellTheme = Parameters<NonNullable<Column['renderCell']>>[0]['theme'];
type Side = 'flex-start' | 'center' | 'flex-end';

const base = (key: string, width?: number): Column => {
  const column = purchaseColumns.find((item) => item.key === key) as Column;
  return width ? { ...column, width } : column;
};

const cellBox = (theme: CellTheme, justifyContent: Side = 'flex-start') =>
  ({
    direction: 'row',
    alignItems: 'center',
    justifyContent,
    padding: {
      left: theme.cellHorizontalPadding,
      right: theme.cellHorizontalPadding,
    },
    style: { width: '100%' },
  }) as const;

/** Колонка с длинным текстом: сколько строк показать до троеточия. Без `lines` виден весь текст */
const longText = (
  column: Pick<Column, 'key' | 'name' | 'width'>,
  getText: (row: PurchaseRow) => string,
  lines?: number,
): Column => ({
  ...column,
  copyData: getText,
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme)}>
      <Canvas.Text
        wordWrap={lines !== 1}
        maxLines={lines}
        overflow="hidden"
        textOverflow="ellipsis"
        lineHeight={1.3}
        autoTooltip={{ maxWidth: 320 }}
        style={{ flexGrow: 1 }}
      >
        {getText(row)}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

const comment = (width: number, lines?: number, name = 'Комментарий') =>
  longText({ key: 'comment', name, width }, commentOf, lines);

/**
 * Номер заявки по верхнему краю высокой строки, на одной линии с первой строчкой текста.
 * Верхний отступ с `rowHeight: 'auto'` таблица добавляет сама.
 */
const topNumber = (width: number): Column => ({
  ...base('number', width),
  renderCell: ({ row, theme }) => (
    <Canvas.Container {...cellBox(theme)} alignItems="flex-start">
      <Canvas.Text lineHeight={1.3}>{row.number}</Canvas.Text>
    </Canvas.Container>
  ),
});

const TextTable = ({
  columnConfig,
  data = purchaseRows.slice(0, 9),
  height,
  config = {},
}: {
  columnConfig: readonly Column[];
  data?: PurchaseRow[];
  height?: number;
  config?: Partial<Config>;
}) => {
  const fit = fitTable(columnConfig, data.length);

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

/** Высота примеров, где строки растут под текст */
const TALL = 33 + 32 * 12 + 2;

export const Overview: Story = {
  name: 'Расположение текста и чисел в реестре заявок',
  render: () => (
    <TextTable
      columnConfig={[
        base('number', 100),
        base('supplier', 160),
        comment(330, 2),
        base('amount', 130),
        base('dueDate', 110),
      ]}
      height={33 + 51 * 6 + 33 * 3 + 2}
      config={{ rowHeight: 'auto' }}
    />
  ),
};

/** Таблицы в ряд с подписями, это варианты, а не «можно» и «нельзя» */
const Variants = ({
  minWidth,
  items,
}: {
  minWidth: number;
  items: { label: string; table: ReactNode }[];
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`,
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

export const HeightModes: Story = {
  name: 'Высота ячейки: фиксированная и по тексту',
  render: () => (
    <Variants
      minWidth={388}
      items={[
        {
          label: 'Фиксированная высота, S',
          table: (
            <TextTable
              columnConfig={[base('number', 90), comment(290, 1)]}
              data={purchaseRows}
              height={TALL}
            />
          ),
        },
        {
          label: 'Высота растёт под текст',
          table: (
            <TextTable
              columnConfig={[topNumber(90), comment(290)]}
              data={purchaseRows}
              height={TALL}
              config={{ rowHeight: 'auto' }}
            />
          ),
        },
      ]}
    />
  ),
};

export const LinesCount: Story = {
  name: 'Одна, две и три строки до троеточия',
  render: () => (
    <Variants
      minWidth={272}
      items={[
        { label: '1 строка', lines: 1 },
        { label: '2 строки, рекомендуем', lines: 2 },
        { label: '3 строки', lines: 3 },
      ].map(({ label, lines }) => ({
        label,
        table: (
          <TextTable
            columnConfig={[
              lines > 2 ? topNumber(80) : base('number', 80),
              comment(190, lines),
            ]}
            data={purchaseRows}
            height={TALL}
            config={{ rowHeight: 'auto' }}
          />
        ),
      }))}
    />
  ),
};

export const PairEllipsis: Story = {
  name: 'Пара: троеточие у обрезанного текста',
  render: () => (
    <DocPair
      goodText="Троеточие и тултип"
      badText="Текст срезан краем ячейки"
      good={<TextTable columnConfig={[base('number', 90), comment(290, 1)]} />}
      bad={
        <TextTable
          columnConfig={[
            base('number', 90),
            {
              key: 'comment',
              name: 'Комментарий',
              width: 290,
              renderCell: ({ row }) => commentOf(row),
            },
          ]}
        />
      }
    />
  ),
};

/** Придуманные значения без пробелов: одинаковые при каждом открытии страницы */
const hexOf = (row: PurchaseRow, length: number) => {
  let seed = Number(row.id) * 7919;
  return Array.from({ length }, () => {
    seed = (seed * 48271) % 2147483647;
    return (seed % 16).toString(16);
  }).join('');
};

const documentId = (row: PurchaseRow) =>
  hexOf(row, 32).replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-');

export const LongIds: Story = {
  name: 'Длинные ID и хеш без пробелов',
  render: () => (
    <TextTable
      columnConfig={[
        base('number', 100),
        longText(
          { key: 'documentId', name: 'ID документа', width: 180 },
          documentId,
          1,
        ),
        longText(
          { key: 'hash', name: 'Хеш файла', width: 250 },
          (row) => hexOf(row, 64),
          2,
        ),
        base('amount', 130),
      ]}
      data={purchaseRows.slice(0, 7)}
      height={33 + 51 * 7 + 2}
      config={{ rowHeight: 'auto' }}
    />
  ),
};

const MIXED: Side[] = ['flex-start', 'center', 'flex-end'];

export const PairOneAlign: Story = {
  name: 'Пара: одно выравнивание в колонке',
  render: () => (
    <DocPair
      goodText="Вся колонка по левому краю"
      badText="В колонке разное выравнивание"
      good={
        <TextTable
          columnConfig={[base('number', 110), base('supplier', 250)]}
        />
      }
      bad={
        <TextTable
          columnConfig={[
            base('number', 110),
            {
              ...base('supplier', 250),
              renderCell: ({ row, theme }) => (
                <Canvas.Container
                  {...cellBox(theme, MIXED[Number(row.id) % MIXED.length])}
                >
                  <Canvas.Text>{row.supplier}</Canvas.Text>
                </Canvas.Container>
              ),
            },
          ]}
        />
      }
    />
  ),
};

export const VerticalAlign: Story = {
  name: 'Высокая строка: по центру и по верхнему краю',
  render: () => (
    <Variants
      minWidth={388}
      items={[
        { label: 'По центру', column: base('number', 90) },
        { label: 'По верхнему краю', column: topNumber(90) },
      ].map(({ label, column }) => ({
        label,
        table: (
          <TextTable
            columnConfig={[column, comment(230, 3)]}
            data={purchaseRows}
            height={TALL}
            config={{ rowHeight: 'auto' }}
          />
        ),
      }))}
    />
  ),
};

/** Копейки в каждой строке, чтобы разряды стояли друг под другом */
const MONEY = {
  type: 'number',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
} as const;

/** К сумме добавлены копейки: у целых чисел запятая не видна */
const withKopecks = purchaseRows.map((row, index) => ({
  ...row,
  amount: row.amount + (index % 3) * 0.25,
}));

export const PairAmounts: Story = {
  name: 'Пара: суммы по правому краю',
  render: () => (
    <DocPair
      goodText="Суммы по правому краю"
      badText="Суммы по левому краю"
      good={
        <TextTable
          columnConfig={[
            base('supplier', 200),
            { ...base('amount', 160), contentFormat: MONEY },
          ]}
          data={withKopecks.slice(0, 9)}
        />
      }
      bad={
        <TextTable
          columnConfig={[
            base('supplier', 200),
            {
              ...base('amount', 160),
              contentFormat: { ...MONEY, alignContent: 'left' },
            },
          ]}
          data={withKopecks.slice(0, 9)}
        />
      }
    />
  ),
};

/** Номер документа хранится числом, но это идентификатор */
const documentNumber = (row: PurchaseRow) => 204500 + Number(row.id) * 137;
const withDocuments = purchaseRows
  .slice(0, 9)
  .map((row) => ({ ...row, document: documentNumber(row) }));

export const PairIdentifiers: Story = {
  name: 'Пара: идентификаторы по левому краю',
  render: () => (
    <DocPair
      goodText="Номер слева, цифры подряд"
      badText="Номер выглядит как сумма"
      good={
        <TextTable
          columnConfig={[
            { key: 'document', name: '№ документа', width: 130 },
            base('dueDate', 110),
            base('amount', 130),
          ]}
          data={withDocuments}
        />
      }
      bad={
        <TextTable
          columnConfig={[
            {
              key: 'document',
              name: '№ документа',
              width: 130,
              contentFormat: 'number',
            },
            base('dueDate', 110),
            base('amount', 130),
          ]}
          data={withDocuments}
        />
      }
    />
  ),
};

/** Остаток по заявке: придуманная доля суммы */
const withRest = purchaseRows
  .slice(0, 9)
  .map((row, index) => ({ ...row, rest: (row.amount * (index % 4)) / 4 }));

const rightHeader = (column: Column): Column => ({
  ...column,
  renderHeaderCell: ({ theme }) => (
    <Canvas.Container {...cellBox(theme, 'flex-end')}>
      <Canvas.Text font={theme.headerFontStyle} color={theme.textHeader}>
        {String(column.name)}
      </Canvas.Text>
    </Canvas.Container>
  ),
});

const headerColumns: Column[] = [
  base('amount', 140),
  { key: 'rest', name: 'Остаток, ₽', width: 140, contentFormat: 'number' },
];

export const PairHeaders: Story = {
  name: 'Пара: заголовки колонок по левому краю',
  render: () => (
    <DocPair
      goodText="Заголовок слева, суммы справа"
      badText="Заголовок справа"
      good={
        <TextTable
          columnConfig={[base('number', 90), ...headerColumns]}
          data={withRest}
        />
      }
      bad={
        <TextTable
          columnConfig={[base('number', 90), ...headerColumns.map(rightHeader)]}
          data={withRest}
        />
      }
    />
  ),
};
