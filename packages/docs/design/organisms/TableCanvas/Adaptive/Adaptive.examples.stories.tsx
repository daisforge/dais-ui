import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from '@ui-kit/components/Slider';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import {
  IconBellOutline,
  IconCalendarOutline,
  IconDone,
  IconDownload,
  IconExportOutline,
  IconRefresh,
  IconTableRowAdd,
} from '@ui-kit/icons';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { useState } from 'react';
import styled from 'styled-components';

import type { PurchaseRow } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  purchaseRowsLong,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title:
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Адаптив таблицы',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type RowId = string | number;
type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<PurchaseRow, unknown, RowId, object>;
type ControlBlock = NonNullable<Config['controlBlock']>;
type Feature = NonNullable<ControlBlock['customFeatures']>[number];
type TextButton = NonNullable<ControlBlock['rightSideInner']>[number];
type Panel = NonNullable<ControlBlock['massActionPanel']>;
type Action = Panel['buttons'][number];
type Pagination = NonNullable<Config['pagination']>;

/** Высота частей таблицы вне строк */
const TOOLS = 41;
const PAGINATION = 49;
const PER_PAGE = 20;

const noop = () => undefined;
const rowKeyGetter = (row: PurchaseRow) => row.id;

const pick = (...list: [key: string, width: number][]): Column[] =>
  list.map(([key, width]) => ({
    ...(purchaseColumns.find((column) => column.key === key) as Column),
    width,
  }));

const mainColumns = pick(
  ['number', 110],
  ['supplier', 246],
  ['amount', 150],
  ['status', 190],
  ['dueDate', 130],
);

const sizeButton: Config['rowSize'] = {
  showInControl: true,
  default: 'medium',
};

const download: TextButton = {
  text: 'Выгрузить',
  tooltipText: 'Выгрузить',
  contentLeft: <IconDownload color="inherit" />,
  // В списке под тремя точками размер иконки зависит от размера строк
  dropdownIconRender: ({ rowSize }) => (
    <IconDownload size={rowSize === 'big' ? 's' : 'xs'} color="inherit" />
  ),
};
const refresh: Feature = {
  value: 'refresh',
  label: 'Обновить',
  Icon: IconRefresh,
  onClick: noop,
};
const addRow: Feature = {
  value: 'add-row',
  label: 'Добавить строку',
  Icon: IconTableRowAdd,
  onClick: noop,
  canBeCompressedInToolsMenu: false,
};

const exportRows: Action = {
  type: 'button',
  text: 'Выгрузить',
  view: 'secondary',
  contentLeft: <IconExportOutline size="s" color="inherit" />,
  onClick: noop,
};
const remind: Action = {
  type: 'button',
  text: 'Напомнить',
  view: 'secondary',
  contentLeft: <IconBellOutline size="s" color="inherit" />,
  onClick: noop,
};
const approve: Action = {
  type: 'button',
  text: 'Согласовать',
  view: 'accent',
  contentLeft: <IconDone size="s" color="inherit" />,
  onClick: noop,
};

const changeDate: Action = {
  type: 'button',
  text: 'Сменить срок',
  view: 'secondary',
  contentLeft: <IconCalendarOutline size="s" color="inherit" />,
  onClick: noop,
};

/** Больше на странице не помещается, на 320 px сворачивается всё, что может */
const MAX_WIDTH = 860;
const MIN_WIDTH = 320;

/** Ползунок ширины над примером */
const Resizer = ({
  start = MAX_WIDTH,
  children,
}: {
  start?: number;
  children: ReactNode;
}) => {
  const [width, setWidth] = useState(start);

  return (
    <div>
      <div style={{ maxWidth: 360, marginBottom: 16 }}>
        <Slider
          size="s"
          min={MIN_WIDTH}
          max={MAX_WIDTH}
          value={width}
          onChange={setWidth}
          label={`Ширина таблицы ${width} px`}
        />
      </div>
      <div style={{ maxWidth: width }}>{children}</div>
    </div>
  );
};

/** Страницы и поиск по всем заявкам: с пагинацией это делает продукт */
const usePages = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(PER_PAGE);
  const [query, setQuery] = useState('');

  const text = query.trim().toLowerCase();
  const found = purchaseRowsLong.filter((row) =>
    [row.number, row.supplier, row.status, row.dueDate, row.amount].some(
      (value) => String(value).toLowerCase().includes(text),
    ),
  );

  const config: Pagination = {
    count: found.length,
    perPage,
    value: page,
    responsiveSlots: true,
    onChange: (nextPage, nextPerPage, scrollToTop) => {
      if (nextPerPage && nextPerPage !== perPage) {
        setPerPage(nextPerPage);
        setPage(1);
      } else if (nextPage) {
        setPage(nextPage);
      }
      scrollToTop();
    },
  };

  return {
    config,
    rows: found.slice((page - 1) * perPage, page * perPage),
    query: [
      query,
      (next: SetStateAction<string>) => {
        setQuery(next);
        setPage(1);
      },
    ] as [string, Dispatch<SetStateAction<string>>],
  };
};

const FullTable = () => {
  const pagination = usePages();
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set(['2', '3']));

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: fitTable([], 10, { extraHeight: TOOLS + PAGINATION }).height,
        },
        rowSize: sizeButton,
        fullScreenEnabled: true,
        columnsControl: { enable: true, pinnedDefault: ['number'] },
        keyText: { showInControl: true, controlBlock: {}, sidebar: {} },
        selecting: { state: selectedState, rowKeyGetter },
        pagination: pagination.config,
        controlBlock: {
          rightSideInner: [download],
          customFeatures: [refresh],
          massActionPanel: { buttons: [exportRows, remind, approve] },
        },
        searching: {
          enabled: true,
          manualSearching: true,
          searchQueryState: pagination.query,
        },
      }}
      columnConfig={mainColumns}
      rows={pagination.rows}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с ползунком ширины',
  render: () => (
    <Resizer>
      <FullTable />
    </Resizer>
  ),
};

/** Таблица под тулз-меню скрыта, списки кнопок открываются поверх страницы */
const StripBox = styled.div`
  > * {
    min-height: 0 !important;
    overflow: visible !important;
  }

  .rdg-table-sidebar-layout {
    height: 0 !important;
    min-height: 0 !important;
    overflow: visible !important;
  }

  /* Подсказки кнопок рисуются внутри области таблицы, поэтому прячем только саму сетку */
  .gdg-table {
    display: none !important;
  }

  [role='button'][aria-expanded] {
    cursor: default !important;
  }
`;

type StripProps = {
  text: string;
  width: number;
  isEditing?: boolean;
};

/** Одно тулз-меню заданной ширины, таблица под ним скрыта */
const Strip = ({ text, width, isEditing = false }: StripProps) => {
  const enabled = useState(isEditing);

  return (
    <div>
      <BodyS style={{ marginBottom: 8 }}>{`${width} px. ${text}`}</BodyS>
      <StripBox style={{ maxWidth: width }}>
        <TableCanvas
          tableConfig={{
            ...tableBase,
            rowSize: sizeButton,
            fullScreenEnabled: true,
            containerStyle: { height: 'auto' },
            searching: { enabled: true },
            columnsControl: { enable: true },
            keyText: { showInControl: true, controlBlock: {}, sidebar: {} },
            editing: {
              enabled,
              rowKeyGetter,
              onRowsChange: noop,
              onSave: (close) => close(),
              onCancel: (close) => close(),
            },
            controlBlock: {
              massActionPanel: { buttons: [], show: false },
              // Во время правки «Выгрузить» и «Обновить» скрыты
              rightSideInner: enabled[0] ? [] : [download],
              customFeatures: [enabled[0] ? addRow : refresh],
            },
            collapsing: { collapsedState: [true, noop] },
          }}
          columnConfig={purchaseColumns}
          rows={purchaseRows}
        />
      </StripBox>
    </div>
  );
};

const Stack = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'grid', gap: 20, gridTemplateColumns: '100%' }}>
    {children}
  </div>
);

export const ToolsSteps: Story = {
  name: 'Как сворачивается тулз-меню',
  render: () => (
    <Stack>
      <Strip width={840} text="Помещается всё" />
      <Strip width={740} text="Справа остались иконки" />
      <Strip width={620} text="«Редактировать» тоже без подписи" />
      <Strip width={560} text="Часть кнопок под тремя точками" />
      <Strip width={440} text="Остальные кнопки тоже под тремя точками" />
    </Stack>
  ),
};

export const ToolsEditing: Story = {
  name: 'Тулз-меню при редактировании',
  render: () => (
    <Stack>
      <Strip isEditing width={860} text="Помещается всё" />
      <Strip
        isEditing
        width={740}
        text="«Отменить» и «Сохранить» без подписей"
      />
      <Strip isEditing width={520} text="Часть кнопок под тремя точками" />
    </Stack>
  ),
};

export const Columns: Story = {
  name: 'Колонки в узкой таблице',
  render: () => (
    <Resizer start={520}>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          containerStyle: { height: fitTable([], 9).height },
          columnsControl: { enable: true, pinnedDefault: ['number'] },
        }}
        columnConfig={mainColumns}
        rows={purchaseRows}
      />
    </Resizer>
  ),
};

const PagesTable = () => {
  const { rows, config } = usePages();

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: fitTable([], 9, { extraHeight: PAGINATION }).height,
        },
        pagination: config,
      }}
      columnConfig={mainColumns}
      rows={rows}
    />
  );
};

export const PaginationWidth: Story = {
  name: 'Пагинация при разной ширине',
  render: () => (
    <Resizer start={620}>
      <PagesTable />
    </Resizer>
  ),
};

/** Реестр с отмеченными строками и панелью массовых действий */
const ActionsTable = ({
  actions,
  config,
}: {
  actions: Action[];
  config?: Partial<Config>;
}) => {
  const selectedState = useState<ReadonlySet<RowId>>(
    () => new Set(['1', '2', '3']),
  );

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { height: fitTable([], 10).height },
        selecting: { state: selectedState, rowKeyGetter },
        controlBlock: { show: false, massActionPanel: { buttons: actions } },
        ...config,
      }}
      columnConfig={mainColumns}
      rows={purchaseRows}
    />
  );
};

export const SidebarNarrow: Story = {
  name: 'Открытый сайдбар в узкой таблице',
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <ActionsTable
        actions={[exportRows, approve]}
        config={{
          containerStyle: { height: fitTable([], 15).height },
          columnsControl: { enable: true, pinnedDefault: ['number'] },
          rightSidebarConfig: {
            enabled: true,
            width: 330,
            defaultOpen: true,
            defaultTabs: [
              { id: 'tableSettings', showInSidebar: false },
              { id: 'filtering', showInSidebar: false },
            ],
          },
        }}
      />
    </div>
  ),
};

export const MassActionsWidth: Story = {
  name: 'Панель массовых действий при разной ширине',
  render: () => (
    <Resizer start={680}>
      <ActionsTable actions={[exportRows, remind, changeDate, approve]} />
    </Resizer>
  ),
};
