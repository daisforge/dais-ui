import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { ROW_SIZE_TOKENS } from '@ui-kit/components/TableGlide/theming/size-tokens';
import { BodyS } from '@ui-kit/components/Typography';
import {
  outlineSolidPrimary,
  surfaceSolidCard,
  textPrimary,
} from '@ui-kit/tokens';
import { useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Ячейки/Размер ячеек',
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
type RowSize = keyof typeof ROW_SIZE_TOKENS;

const HEADER_HEIGHT = 33;
const TOOLS_HEIGHT = 40;
const PAGINATION_HEIGHT = 48;

/** Размеры в дизайне и их имена в коде */
const SIZES: { design: string; code: RowSize }[] = [
  { design: 'XS', code: 'small' },
  { design: 'S', code: 'medium' },
  { design: 'M', code: 'big' },
];

/** Тулз-меню с одной кнопкой: размер строк */
const withSizeButton = {
  controlBlock: { massActionPanel: { buttons: [], show: false } },
  rowSize: { showInControl: true, default: 'medium' as const },
};

const pick = (...keys: string[]) =>
  purchaseColumns.filter((column) => keys.includes(column.key));

/** Те же колонки с другой шириной, в порядке реестра */
const withWidth = (width: Record<string, number>): Column[] =>
  pick(...Object.keys(width)).map((column) => ({
    ...column,
    width: width[column.key],
  }));

type BadgeSizeName = 'xs' | 's';

/** Те же цвета статусов, что в реестре */
const STATUS_VIEW = {
  Черновик: 'default',
  'На согласовании': 'warning',
  Согласована: 'positive',
  Отклонена: 'default',
} as const;

/** Колонка со статусом. Без `getSize` бадж берёт размер таблицы сам */
const badgeColumn = (
  column: Pick<Column, 'key' | 'name' | 'width'>,
  getSize?: (rowSize: RowSize) => BadgeSizeName,
): Column => ({
  ...column,
  copyData: (row) => row.status,
  renderCell: ({ row, theme }) => {
    const view = STATUS_VIEW[row.status];

    return (
      <Canvas.Container
        direction="row"
        alignItems="center"
        padding={{
          left: theme.cellHorizontalPadding,
          right: theme.cellHorizontalPadding,
        }}
      >
        <Canvas.Badge
          text={row.status}
          view={view}
          transparent={view === 'default'}
          size={getSize?.(theme.rowSize)}
        />
      </Canvas.Container>
    );
  },
});

/** Пять колонок помещаются на странице без горизонтальной прокрутки. Бадж в XS на ступень меньше, чтобы не касался границ строки */
const mainColumns = purchaseColumns
  .filter((column) => column.key !== 'department')
  .map((column) =>
    column.key === 'status'
      ? badgeColumn(column, (rowSize) => (rowSize === 'small' ? 'xs' : 's'))
      : column,
  );

const SizeTable = ({
  columnConfig = mainColumns,
  data = purchaseRows,
  size = 'medium',
  height,
  config = {},
}: {
  columnConfig?: readonly Column[];
  data?: PurchaseRow[];
  size?: RowSize;
  height: number;
  config?: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      rowSize: { showInControl: false, default: size },
      containerStyle: { ...fitTable(columnConfig, data.length), height },
      ...config,
    }}
    columnConfig={columnConfig}
    rows={data}
  />
);

/** Страница из 20 строк размера XS видна целиком */
const PAGE_ROWS = 20;

const RegistryTable = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(PAGE_ROWS);
  const data = purchaseRows.slice((page - 1) * perPage, page * perPage);

  return (
    <SizeTable
      data={data}
      height={
        TOOLS_HEIGHT + HEADER_HEIGHT + 20 * PAGE_ROWS + PAGINATION_HEIGHT + 2
      }
      config={{
        ...withSizeButton,
        fullScreenEnabled: true,
        pagination: {
          count: purchaseRows.length,
          perPage,
          value: page,
          onChangePageValue: (next) => next && setPage(next),
          onChange: (next, nextPerPage) => {
            setPage(next ?? 1);
            setPerPage(nextPerPage ?? PAGE_ROWS);
          },
        },
      }}
    />
  );
};

export const Overview: Story = {
  name: 'Размер ячеек в реестре заявок',
  render: () => <RegistryTable />,
};

/** 480 делится на высоту строки XS, S и M: 24, 15 и 10 строк */
const TRIO_HEIGHT = HEADER_HEIGHT + 480 + 2;
const trioColumns = withWidth({ number: 100, amount: 170 });

export const ThreeSizes: Story = {
  name: 'Размеры XS, S и M рядом',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(272px, 1fr))',
        gap: 16,
      }}
    >
      {SIZES.map(({ design, code }) => (
        <div key={code}>
          <BodyS style={{ marginBottom: 8 }}>
            {design}, строка {ROW_SIZE_TOKENS[code].rowHeight} px
          </BodyS>
          <SizeTable
            columnConfig={trioColumns}
            size={code}
            height={TRIO_HEIGHT}
          />
        </div>
      ))}
    </div>
  ),
};

const ZOOM = 3;
const PADDING_COLOR = 'rgba(225, 45, 45, 0.4)';
const TEXT_STYLE: Record<RowSize, { fontSize: number; lineHeight: number }> = {
  small: { fontSize: 10, lineHeight: 12 },
  medium: { fontSize: 14, lineHeight: 18 },
  big: { fontSize: 16, lineHeight: 20 },
};

/** Схема ячейки в трёхкратном увеличении, отступы берутся из библиотеки */
const CellScheme = ({ design, code }: { design: string; code: RowSize }) => {
  const {
    rowHeight,
    cellHorizontalPadding: side,
    cellVerticalPadding: edge,
  } = ROW_SIZE_TOKENS[code];
  const { fontSize, lineHeight } = TEXT_STYLE[code];

  return (
    <div>
      <BodyS style={{ marginBottom: 8 }}>
        {design}
        <br />
        бока {side} px, верх и низ {edge} px
      </BodyS>
      <div
        style={{
          display: 'inline-block',
          boxSizing: 'border-box',
          height: rowHeight * ZOOM,
          padding: `${edge * ZOOM}px ${side * ZOOM}px`,
          backgroundColor: PADDING_COLOR,
          outline: `1px solid ${outlineSolidPrimary}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            backgroundColor: surfaceSolidCard,
            color: textPrimary,
            fontFamily: '"SB Sans Text", sans-serif',
            fontSize: fontSize * ZOOM,
            lineHeight: `${lineHeight * ZOOM}px`,
          }}
        >
          ЗК-1001
        </div>
      </div>
    </div>
  );
};

export const Paddings: Story = {
  name: 'Отступы в ячейке',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: 32,
      }}
    >
      {SIZES.map((size) => (
        <CellScheme key={size.code} {...size} />
      ))}
    </div>
  ),
};

const ROWS_IN_EXAMPLE = 10;
const exampleHeight = TOOLS_HEIGHT + HEADER_HEIGHT + 32 * ROWS_IN_EXAMPLE + 2;

export const BadgeSize: Story = {
  name: 'Размер баджа при смене размера ячейки',
  render: () => (
    <SizeTable
      columnConfig={[
        ...withWidth({ number: 110, supplier: 190 }),
        badgeColumn({
          key: 'auto',
          name: 'Бадж по размеру таблицы',
          width: 230,
        }),
        badgeColumn(
          { key: 'fixed', name: 'Бадж всегда S', width: 190 },
          () => 's',
        ),
      ]}
      height={exampleHeight}
      config={withSizeButton}
    />
  ),
};

const growColumns = [
  ...withWidth({ number: 80, supplier: 140 }),
  badgeColumn({ key: 'status', name: 'Статус', width: 140 }, () => 's'),
];

export const PairRowGrows: Story = {
  name: 'Пара: строка растёт под контент',
  render: () => (
    <DocPair
      goodText="Строка выросла до 28 px"
      badText="Бадж упирается в границы"
      good={
        <SizeTable
          columnConfig={growColumns}
          size="small"
          height={HEADER_HEIGHT + 28 * 10 + 2}
          config={{ rowHeight: 'auto' }}
        />
      }
      bad={
        <SizeTable
          columnConfig={growColumns}
          size="small"
          height={HEADER_HEIGHT + 28 * 10 + 2}
        />
      }
    />
  ),
};

export const PairColumnWidth: Story = {
  name: 'Пара: ширина колонок для размера M',
  render: () => (
    <DocPair
      goodText="Ширина подобрана по размеру M"
      badText="Ширина подобрана по размеру S"
      good={
        <SizeTable
          columnConfig={withWidth({ number: 100, amount: 120, dueDate: 125 })}
          size="big"
          height={HEADER_HEIGHT + 48 * 6 + 2}
        />
      }
      bad={
        <SizeTable
          columnConfig={withWidth({ number: 70, amount: 80, dueDate: 90 })}
          size="big"
          height={HEADER_HEIGHT + 48 * 6 + 2}
        />
      }
    />
  ),
};

type TreeRow = {
  id: string;
  title: string;
  amount: number;
  number?: string;
  children?: TreeRow[];
};

const treeRows: TreeRow[] = [
  ...new Set(purchaseRows.map((row) => row.department)),
].map((department) => {
  const children = purchaseRows
    .filter((row) => row.department === department)
    .map(({ id, supplier, amount, number }) => ({
      id,
      title: supplier,
      amount,
      number,
    }));

  return {
    id: department,
    title: department,
    amount: children.reduce((sum, row) => sum + row.amount, 0),
    children,
  };
});

const treeColumns: ColumnConfig<TreeRow>[] = [
  {
    key: 'title',
    name: 'Подразделение / Контрагент',
    width: 320,
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'number',
    name: 'Заявка',
    width: 130,
    subRow: { parentKeyAsDefault: true },
  },
  {
    key: 'amount',
    name: 'Сумма, ₽',
    width: 150,
    contentFormat: 'number',
    subRow: { parentKeyAsDefault: true, contentFormat: 'number' },
  },
];

/** Ширина колонки чекбоксов зависит от размера строки */
const CHECKBOX_WIDTH: Record<RowSize, number> = {
  small: 24,
  medium: 32,
  big: 48,
};

const ChangesTable = () => {
  const rowSizeState = useState<RowSize>('medium');
  const selectedState = useState<ReadonlySet<string | number>>(() => new Set());
  const expandedIdsState = useState(
    () => new Set<string | number>(['Управление делами', 'Служба ИТ']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        controlBlock: withSizeButton.controlBlock,
        rowSize: { state: rowSizeState, showInControl: true },
        containerStyle: {
          ...fitTable(treeColumns, 0, {
            extraWidth: CHECKBOX_WIDTH[rowSizeState[0]],
          }),
          height: exampleHeight,
        },
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        subRows: {
          getSubRows: (row) => row.children,
          rowKeyGetter: (row) => row.id,
          expandedIdsState,
        },
        onCellContextMenuDropdown: {
          type: 'dropdown',
          getDropdownItems: () => [
            { value: 'open', label: 'Открыть заявку' },
            { value: 'copy', label: 'Копировать номер' },
            { value: 'delete', label: 'Удалить' },
          ],
        },
      }}
      columnConfig={treeColumns}
      rows={treeRows}
    />
  );
};

export const WhatChanges: Story = {
  name: 'Что меняется вместе с размером ячейки',
  render: () => <ChangesTable />,
};
