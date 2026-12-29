import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import {
  SegmentGroup,
  SegmentItem,
  SegmentProvider,
} from '@ui-kit/components/Segment';
import type {
  ColumnConfig,
  SortColumn,
  TableConfig,
} from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { TableTabs } from '@ui-kit/components/TableTabs';
import { BodyM, BodyS, H3 } from '@ui-kit/components/Typography';
import {
  outlineSolidPrimary,
  surfaceSolidCard,
  textSecondary,
} from '@ui-kit/tokens';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import { EdgeMeasure } from '../../../kit/EdgeMeasure';
import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  compareDueDate,
  compareStatus,
  fitTable,
  PURCHASE_STATUS_ORDER,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Таблица/Размеры и полноэкранный режим',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Filters = { status: string[] };
type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, string, Filters>;

const TOOLS = 41;
const CHIPS = 34;

const SORTING_TYPE: Record<string, Column['sortingType']> = {
  number: 'stringSort',
  supplier: 'stringSort',
  department: 'stringSort',
  amount: 'numberSort',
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
    options: PURCHASE_STATUS_ORDER.map((status) => ({
      value: status,
      text: status,
    })),
  },
};

const allColumns: Column[] = purchaseColumns.map((column) => ({
  ...column,
  sortingType: SORTING_TYPE[column.key],
  ...(column.key === 'status' && { filtering: statusFiltering }),
}));

/** Пять колонок помещаются на странице без горизонтальной прокрутки */
const mainColumns = allColumns.filter(({ key }) => key !== 'department');

/** «Контрагент» без своей ширины: растягивается на свободное место, в полном экране тоже */
const stretch = (columns: Column[]) =>
  columns.map((column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
  );

/** Тулз-меню без панели массовых действий */
const tools = { massActionPanel: { buttons: [], show: false } };

const sizeButton: Config['rowSize'] = {
  showInControl: true,
  default: 'medium',
};

type RegistryProps = {
  data?: PurchaseRow[];
  columnConfig?: Column[];
  statuses?: string[];
  sorting?: readonly SortColumn[];
  config?: Partial<Config>;
};

/** Реестр заявок с сортировкой, фильтром и поиском. Высоту задаёт пример */
const Registry = ({
  data = purchaseRows,
  columnConfig = mainColumns,
  statuses = [],
  sorting = [],
  config = {},
}: RegistryProps) => {
  const filteringState = useState<Filters>(() => ({ status: statuses }));
  const sortingState = useState(sorting);
  // Без этого ширина, которую изменил пользователь, сбросится в полном экране
  const [widths, setWidths] = useState<Record<string, number>>({});

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        sorting: { state: sortingState },
        filtering: {
          state: filteringState,
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        },
        onColumnResize: (column, width) =>
          setWidths((prev) => ({ ...prev, [String(column.id)]: width })),
        ...config,
      }}
      columnConfig={columnConfig.map((column) => ({
        ...column,
        width: widths[column.key] ?? column.width,
      }))}
      rows={data}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с кнопкой «На весь экран»',
  render: () => (
    <Registry
      columnConfig={stretch(mainColumns)}
      config={{
        containerStyle: fitTable(mainColumns, 11, { extraHeight: TOOLS }),
        controlBlock: tools,
        searching: { enabled: true },
        rowSize: sizeButton,
        fullScreenEnabled: true,
      }}
    />
  ),
};

const AREA = '.rdg-table-center-column';

export const MinHeight: Story = {
  name: 'Минимальная высота рабочей области',
  render: () => (
    <EdgeMeasure
      gaps={[{ a: AREA, ae: 'top', b: AREA, be: 'bottom', aside: true }]}
    >
      <Registry
        data={[]}
        columnConfig={stretch(mainColumns)}
        statuses={['Отклонена']}
        config={{
          // 316 и место под тулз-меню и чипы фильтров
          containerStyle: { height: 316 + 40 + 33, maxWidth: 780 },
          controlBlock: tools,
          searching: { enabled: true },
          fullScreenEnabled: true,
          emptyState: {
            enabled: true,
            size: 'm',
            variant: 'no-content',
            title: 'Заявок пока нет',
            subtitle: 'Здесь вы можете создавать заявки и работать над ними',
          },
        }}
      />
    </EdgeMeasure>
  ),
};

/** Вторая колонка без своей ширины занимает всё свободное место */
const pairColumns: Column[] = mainColumns
  .filter(({ key }) => key === 'number' || key === 'supplier')
  .map((column) => ({
    ...column,
    width: column.key === 'number' ? 90 : undefined,
  }));

const card = {
  padding: 12,
  borderRadius: 12,
  border: `1px solid ${outlineSolidPrimary}`,
  backgroundColor: surfaceSolidCard,
};

/** Две карточки на странице: в верхней под таблицу оставлена область высотой `height` */
const CardWithTable = ({ height }: { height: number }) => (
  <div style={{ display: 'grid', gap: 12, height: 430, alignContent: 'start' }}>
    <div style={card}>
      <div style={{ height }}>
        <Registry
          columnConfig={pairColumns}
          config={{ containerStyle: { height: '100%' } }}
        />
      </div>
    </div>
    <div style={card}>
      <BodyS>Лимит на квартал: 7 500 000 ₽</BodyS>
    </div>
  </div>
);

export const PairMinHeight: Story = {
  name: 'Пара: место под таблицу',
  render: () => (
    <DocPair
      goodText="Места хватает"
      badText="Место ниже минимума"
      good={<CardWithTable height={fitTable([], 9).height} />}
      bad={<CardWithTable height={200} />}
    />
  ),
};

const HEIGHTS = [
  { label: 'Низкий экран', value: 480 },
  { label: 'Высокий экран', value: 640 },
];

/** Вся высота под заголовком достаётся таблице */
const PageHeight = () => {
  const [height, setHeight] = useState(480);

  return (
    <>
      <SegmentProvider defaultSelected={['480']}>
        <SegmentGroup hasBackground size="s" style={{ marginBottom: 16 }}>
          {HEIGHTS.map(({ label, value }) => (
            <SegmentItem
              key={value}
              view="secondary"
              size="s"
              value={String(value)}
              label={label}
              customHandleSelect={() => setHeight(value)}
            />
          ))}
        </SegmentGroup>
      </SegmentProvider>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          height,
          padding: 16,
          borderRadius: 12,
          border: `1px solid ${outlineSolidPrimary}`,
          backgroundColor: surfaceSolidCard,
        }}
      >
        <H3>Заявки на закупку</H3>
        <div style={{ flex: 1, minHeight: 0 }}>
          <Registry
            columnConfig={stretch(mainColumns)}
            config={{
              containerStyle: { height: '100%' },
              controlBlock: tools,
              searching: { enabled: true },
              fullScreenEnabled: true,
            }}
          />
        </div>
      </div>
    </>
  );
};

export const FillHeight: Story = {
  name: 'Таблица на всю доступную высоту',
  render: () => <PageHeight />,
};

/** Текущая ширина колонок строкой над таблицей: тяните границу, числа меняются */
const WidthTable = () => {
  const columnConfig: Column[] = mainColumns
    .filter(({ key }) => ['number', 'supplier', 'amount'].includes(key))
    .map((column) => ({
      ...column,
      ...(column.key === 'number' && {
        width: 120,
        minWidth: 90,
        maxWidth: 200,
      }),
      ...(column.key === 'supplier' && { width: 400 }),
    }));
  const [widths, setWidths] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      columnConfig.map(({ key, width }) => [key, Number(width)]),
    ),
  );

  return (
    <>
      <BodyS style={{ marginBottom: 12 }}>
        {columnConfig
          .map(({ key, name }) => `${String(name)}: ${widths[key]} px`)
          .join(' · ')}
      </BodyS>
      <Registry
        data={purchaseRows.slice(0, 9)}
        columnConfig={columnConfig}
        config={{
          // Внизу место под горизонтальную прокрутку
          containerStyle: { height: fitTable([], 9).height + 14 },
          onColumnResize: (column, width) =>
            setWidths((prev) => ({
              ...prev,
              [String(column.id)]: Math.round(width),
            })),
        }}
      />
    </>
  );
};

export const ColumnWidth: Story = {
  name: 'Минимальная и максимальная ширина колонки',
  render: () => <WidthTable />,
};

const ID =
  'organisms-tablecanvas-для-дизайнеров-таблица-размеры-и-полноэкранный-режим';

/** Страница продукта для примера в окне */
const ProductPage = () => {
  const [tab, setTab] = useState('all');

  return (
    <div style={{ padding: 32 }}>
      <H3 style={{ marginBottom: 8 }}>Заявки на закупку</H3>
      <BodyM style={{ marginBottom: 24, color: textSecondary }}>
        Реестр заявок всех подразделений
      </BodyM>
      <TableTabs
        activeTabIdState={[tab, setTab]}
        tabs={[
          { tabId: 'all', label: 'Все заявки' },
          { tabId: 'mine', label: 'Мои заявки' },
        ]}
      >
        <TableTabs.TabPanel tabId="all">
          <Registry
            columnConfig={stretch(allColumns)}
            statuses={['На согласовании', 'Согласована']}
            config={{
              containerStyle: { height: 420 },
              controlBlock: tools,
              searching: { enabled: true },
              rowSize: sizeButton,
              fullScreenEnabled: { defaultOpened: true },
            }}
          />
        </TableTabs.TabPanel>
        <TableTabs.TabPanel tabId="mine">
          <BodyM style={{ padding: 16 }}>Своих заявок пока нет</BodyM>
        </TableTabs.TabPanel>
      </TableTabs>
      <BodyM style={{ marginTop: 24, height: 600 }}>
        Обновлено сегодня в 10:30
      </BodyM>
    </div>
  );
};

/** Тема Storybook в окно не передаётся, поэтому у страницы два примера: светлый и тёмный */
export const PageOpened: Story = {
  name: 'Страница с открытым полным экраном',
  parameters: { layout: 'fullscreen', forcedTheme: 'FinAI:light' },
  render: () => <ProductPage />,
};

export const PageOpenedDark: Story = {
  name: 'Страница с открытым полным экраном, тёмная тема',
  parameters: { layout: 'fullscreen', forcedTheme: 'FinAI:dark' },
  render: () => <ProductPage />,
};

const FRAME = { width: 1280, height: 720 };

/** Пример в отдельном окне: полный экран занимает его, а не всю страницу документации */
const PageFrame = ({ dark }: { dark: boolean }) => {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useLayoutEffect(() => {
    const root = box.current;

    if (!root) {
      return undefined;
    }

    const observer = new ResizeObserver(() =>
      setScale(Math.min(1, root.clientWidth / FRAME.width)),
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={box}
      style={{
        position: 'relative',
        height: FRAME.height * scale,
        maxWidth: FRAME.width,
        overflow: 'hidden',
      }}
    >
      <iframe
        title="Страница с таблицей на весь экран"
        src={`iframe.html?id=${encodeURIComponent(`${ID}--page-opened${dark ? '-dark' : ''}`)}&viewMode=story`}
        width={FRAME.width}
        height={FRAME.height}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          border: 0,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
        }}
      />
    </div>
  );
};

export const FullScreen: Story = {
  name: 'Таблица на весь экран поверх страницы',
  render: (_, { globals }) => (
    <PageFrame dark={String(globals.theme).endsWith(':dark')} />
  ),
};

/** Без фильтра в шапке: Esc закрывает и его список, а здесь показываем только полный экран */
const plainColumns = stretch(
  mainColumns.map((column) => ({
    ...column,
    filtering: undefined,
    sortingType: undefined,
  })),
);

/** Свой способ открыть и закрыть: кнопка продукта и клавиша Esc */
const OwnControls = () => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!opened) {
      return undefined;
    }

    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpened(false);
      }
    };

    // `true`: ловим Esc раньше таблицы. С выделенной ячейкой она забирает его себе.
    // Если в таблице есть списки или ввод, сначала проверьте, что они закрыты
    window.addEventListener('keydown', close, true);

    return () => window.removeEventListener('keydown', close, true);
  }, [opened]);

  return (
    <>
      <Button
        size="s"
        view="secondary"
        text="Развернуть таблицу"
        onClick={() => setOpened(true)}
        style={{ marginBottom: 12 }}
      />
      <Registry
        columnConfig={plainColumns}
        config={{
          containerStyle: fitTable(mainColumns, 9),
          controlBlock: { ...tools, show: opened },
          fullScreenEnabled: {
            state: [opened, setOpened],
            showInControl: opened,
          },
        }}
      />
    </>
  );
};

export const OwnButton: Story = {
  name: 'Своя кнопка и закрытие по Esc',
  render: () => <OwnControls />,
};

/** Фильтр, сортировка и отмеченные строки уже стоят, чтобы было что сохранять */
const TunedTable = () => {
  const selectedState = useState<ReadonlySet<string>>(
    () => new Set(['2', '6']),
  );

  return (
    <Registry
      columnConfig={stretch(mainColumns)}
      statuses={['На согласовании', 'Согласована']}
      sorting={[{ columnKey: 'dueDate', direction: 'ASC' }]}
      config={{
        containerStyle: fitTable(mainColumns, 11, {
          extraHeight: TOOLS + CHIPS,
          extraWidth: 32,
        }),
        controlBlock: tools,
        searching: { enabled: true },
        rowSize: sizeButton,
        fullScreenEnabled: true,
        selecting: { state: selectedState, rowKeyGetter: (row) => row.id },
        columnsControl: {
          enable: true,
          pinning: true,
          pinnedDefault: ['number'],
        },
      }}
    />
  );
};

export const KeepSettings: Story = {
  name: 'Настройки таблицы в полном экране',
  render: () => <TunedTable />,
};
