import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  SegmentGroup,
  SegmentItem,
  SegmentProvider,
} from '@ui-kit/components/Segment';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { SplitIconButton, TableCanvas } from '@ui-kit/components/TableCanvas';
import { TableTabs } from '@ui-kit/components/TableTabs';
import { ToastProvider, useToast } from '@ui-kit/components/Toast';
import { BodyS } from '@ui-kit/components/Typography';
import type { IconProps } from '@ui-kit/icons';
import {
  IconArrowBack,
  IconArrowForward,
  IconCubeOutline,
  IconDone,
  IconDownload,
  IconFullscreenOn,
  IconKeyOutline,
  IconPinOutline,
  IconRefresh,
  IconRowHeightOutline,
  IconStarOutline,
  IconTableColumnAdd,
  IconTableRowAdd,
  IconTree,
  IconUploadOutline,
} from '@ui-kit/icons';
import { textInfo } from '@ui-kit/tokens';
import type { ComponentType, ReactNode } from 'react';
import { useState } from 'react';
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
  title:
    'Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Тулз-меню',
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
type ControlBlock = NonNullable<Config['controlBlock']>;
type Feature = NonNullable<ControlBlock['customFeatures']>[number];
type TextButton = NonNullable<ControlBlock['rightSideInner']>[number];
type Icon = ComponentType<IconProps>;

const TITLE = 'Заявки на закупку';
/** Высота тулз-меню S вместе с рамкой */
const TOOLS = 41;

const heightOf = (rows: number, extraHeight: number) =>
  fitTable([], rows, { extraHeight }).height;

const noop = () => undefined;
const rowKeyGetter = (row: PurchaseRow) => row.id;

const total = `Всего ${purchaseRows
  .reduce((sum, { amount }) => sum + amount, 0)
  .toLocaleString('ru-RU')} ₽`;

/** Пять колонок помещаются без прокрутки. «Контрагент» занимает свободное место */
const mainColumns: Column[] = purchaseColumns
  .filter(({ key }) => key !== 'department')
  .map((column) => ({
    ...column,
    ...(column.key === 'supplier' && { width: undefined }),
    ...(column.key === 'amount' && {
      editingCell: { component: 'inputNumber' as const },
    }),
  }));

/** Панели массовых действий на этой странице нет */
const tools = { massActionPanel: { buttons: [], show: false } };

const sizeButton: Config['rowSize'] = {
  showInControl: true,
  default: 'medium',
};

const upload: TextButton = {
  text: 'Загрузить',
  tooltipText: 'Загрузить',
  contentLeft: <IconUploadOutline color="inherit" />,
  dropdownIconRender: () => <IconUploadOutline size="xs" color="inherit" />,
};
const download: TextButton = {
  text: 'Выгрузить',
  tooltipText: 'Выгрузить',
  contentLeft: <IconDownload color="inherit" />,
  dropdownIconRender: () => <IconDownload size="xs" color="inherit" />,
};

const own: Feature = {
  value: 'own',
  label: 'Своя кнопка продукта',
  Icon: IconStarOutline,
  onClick: noop,
};
const refresh: Feature = {
  value: 'refresh',
  label: 'Обновить',
  Icon: IconRefresh,
  onClick: noop,
};
const addColumn: Feature = {
  value: 'add-column',
  label: 'Добавить столбец',
  Icon: IconTableColumnAdd,
  onClick: noop,
  dividerLeft: true,
};
const addRow: Feature = {
  value: 'add-row',
  label: 'Добавить строку',
  Icon: IconTableRowAdd,
  onClick: noop,
};

const checked = (isChecked: boolean) => (
  <span
    style={{
      display: 'inline-flex',
      visibility: isChecked ? 'visible' : 'hidden',
    }}
  >
    <IconDone size="s" color={textInfo} />
  </span>
);

type ModeProps = {
  hint: string;
  ButtonIcon: Icon;
  modes: [string, string];
  isSmall: boolean;
};

/** Иконка со стрелкой: клик по иконке меняет режим, стрелка открывает список */
const ModeButton = ({ hint, ButtonIcon, modes, isSmall }: ModeProps) => {
  const [mode, setMode] = useState(modes[0]);

  return (
    <SplitIconButton
      icon={<ButtonIcon size={isSmall ? 'xs' : 's'} color="inherit" />}
      iconTooltip={hint}
      size={isSmall ? 's' : 'm'}
      onIconClick={() =>
        setMode((prev) => (prev === modes[0] ? modes[1] : modes[0]))
      }
      items={modes.map((label) => ({
        value: label,
        label,
        contentLeft: checked(label === mode),
      }))}
      onItemSelect={({ value }) => setMode(String(value))}
    />
  );
};

const modeFeature = (
  value: string,
  { hint, ButtonIcon, ...props }: ModeProps,
): Feature => ({
  value,
  CustomIconRender: () => (
    <ModeButton hint={hint} ButtonIcon={ButtonIcon} {...props} />
  ),
  details: {
    type: 'select',
    label: hint,
    icon: <ButtonIcon size="s" color="inherit" />,
    value: props.modes[0],
    options: props.modes.map((label) => ({ value: label, label })),
    onChange: noop,
  },
});

const wrapOf = (isSmall: boolean) =>
  modeFeature('wrap', {
    hint: 'Перенос текста в ячейках',
    ButtonIcon: IconArrowBack,
    modes: ['Обрезать текст', 'Переносить по словам'],
    isSmall,
  });
const treeOf = (isSmall: boolean) =>
  modeFeature('tree', {
    hint: 'Тип иерархии',
    ButtonIcon: IconTree,
    modes: ['Древовидная иерархия', 'Табличная иерархия'],
    isSmall,
  });

const wrap = wrapOf(false);
const wrapSmall = wrapOf(true);
const treeSmall = treeOf(true);

type StripProps = {
  size?: 'm' | 'xs';
  width?: number;
  /** Кнопки с подписью, слева направо */
  buttons?: TextButton[];
  /** Кнопки-иконки продукта, слева направо */
  icons?: Feature[];
  keyText?: boolean;
  grouping?: boolean;
  search?: boolean;
  pin?: boolean;
  system?: boolean;
  config?: Partial<Config>;
};

const stripColumns: Column[] = purchaseColumns.map((column) => ({
  ...column,
  ...(['department', 'status'].includes(column.key) && {
    rowsGrouping: { columnGroupLabel: String(column.name) },
  }),
}));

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

/** Одно тулз-меню: таблица под ним свёрнута, кнопки настоящие */
const Strip = ({
  size = 'm',
  width,
  buttons = [],
  icons = [],
  keyText = false,
  grouping = false,
  search = false,
  pin = false,
  system = true,
  config = {},
}: StripProps) => {
  const groupByState = useState<string[]>([]);
  const fullScreen = useState(false);

  return (
    <StripBox style={{ maxWidth: width }}>
      <TableCanvas
        tableConfig={{
          ...tableBase,
          rowSize: system ? sizeButton : tableBase.rowSize,
          fullScreenEnabled: system && { state: fullScreen },
          containerStyle: { height: 'auto' },
          searching: { enabled: search },
          columnsControl: { enable: pin },
          ...(keyText && {
            keyText: { showInControl: true, controlBlock: {}, sidebar: {} },
          }),
          ...(grouping && { rowsGrouping: { rowKeyGetter, groupByState } }),
          controlBlock: {
            ...tools,
            size,
            rightSideInner: buttons,
            // В настройке порядок справа налево
            customFeatures: [...icons].reverse(),
          },
          ...config,
          collapsing: {
            collapsedState: [!fullScreen[0], noop],
            ...config.collapsing,
          },
        }}
        columnConfig={stripColumns}
        rows={purchaseRows}
      />
    </StripBox>
  );
};

const Captioned = ({
  text,
  children,
}: {
  text: string;
  children: ReactNode;
}) => (
  <div>
    <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
    {children}
  </div>
);

const Stack = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'grid', gap: 20, gridTemplateColumns: '100%' }}>
    {children}
  </div>
);

/** Правка суммы, «Сохранить» и «Отменить» работают, во время правки часть кнопок скрыта */
const useEditing = () => {
  const enabled = useState(false);
  const [rows, setRows] = useState(purchaseRows);
  const [saved, setSaved] = useState(purchaseRows);

  const editing: Config['editing'] = {
    enabled,
    rowKeyGetter,
    onRowsChange: (changed) =>
      setRows((prev) =>
        prev.map((row) => changed.find(({ id }) => id === row.id) ?? row),
      ),
    onSave: (close) => {
      setSaved(rows);
      close();
    },
    onCancel: (close) => {
      setRows(saved);
      close();
    },
  };

  return { rows, editing, isEditing: enabled[0] };
};

const RegistryTable = () => {
  const { rows, editing, isEditing } = useEditing();
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  const reload = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1200);
  };

  return (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: { height: heightOf(10, TOOLS) },
        rowSize: sizeButton,
        fullScreenEnabled: true,
        searching: { enabled: true },
        columnsControl: { enable: true, reorderingHeader: false },
        isLoading,
        editing,
        controlBlock: {
          ...tools,
          rightSideInner: isEditing
            ? []
            : [
                {
                  ...download,
                  onClick: () =>
                    showToast({
                      text: 'Файл с заявками готовится',
                      position: 'top',
                      timeout: 3000,
                      fade: false,
                    }),
                },
              ],
          customFeatures: isEditing ? [] : [{ ...refresh, onClick: reload }],
        },
      }}
      columnConfig={mainColumns}
      rows={rows}
    />
  );
};

export const Overview: Story = {
  name: 'Реестр заявок с тулз-меню',
  render: () => (
    <ToastProvider>
      <div style={{ maxWidth: 860 }}>
        <RegistryTable />
      </div>
    </ToastProvider>
  ),
};

/** Отмена и возврат действия: в таблице их нет, продукт ставит свои */
const UndoRedo = () => (
  <div style={{ display: 'flex' }}>
    {[
      { hint: 'Отменить действие', HintIcon: IconArrowBack },
      { hint: 'Вернуть действие', HintIcon: IconArrowForward },
    ].map(({ hint, HintIcon }) => (
      <SplitIconButton
        key={hint}
        icon={<HintIcon size="xs" color="inherit" />}
        iconTooltip={hint}
        size="s"
        onIconClick={noop}
        items={[{ value: 'last', label: 'Изменение суммы, ЗК-1003' }]}
        onItemSelect={noop}
      />
    ))}
  </div>
);

const EditStrip = ({
  isOn,
  isPivot = false,
}: {
  isOn: boolean;
  isPivot?: boolean;
}) => {
  const enabled = useState(isOn);

  return (
    <Strip
      size={isPivot ? 'xs' : 'm'}
      search
      config={{
        editing: {
          enabled,
          rowKeyGetter,
          onRowsChange: noop,
          ...(isPivot && { editModeLeftSlot: <UndoRedo /> }),
        },
      }}
    />
  );
};

export const Editing: Story = {
  name: 'Левая часть: просмотр и редактирование',
  render: () => (
    <Stack>
      <Captioned text="Плоская таблица, просмотр">
        <EditStrip isOn={false} />
      </Captioned>
      <Captioned text="Плоская таблица, редактирование">
        <EditStrip isOn />
      </Captioned>
      <Captioned text="Сводная таблица, редактирование">
        <EditStrip isOn isPivot />
      </Captioned>
    </Stack>
  ),
};

const LEGEND: { title: string; items: [Icon, string][] }[] = [
  {
    title: 'С подписью',
    items: [
      [IconUploadOutline, 'Загрузить'],
      [IconDownload, 'Выгрузить'],
      [IconKeyOutline, 'Ключ-текст'],
      [IconCubeOutline, 'Группировать'],
    ],
  },
  {
    title: 'Данные',
    items: [
      [IconStarOutline, 'Своя кнопка'],
      [IconRefresh, 'Обновить'],
      [IconArrowBack, 'Перенос текста'],
    ],
  },
  {
    title: 'Строки и столбцы',
    items: [
      [IconTableColumnAdd, 'Добавить столбец'],
      [IconTableRowAdd, 'Добавить строку'],
      [IconTree, 'Тип иерархии'],
      [IconPinOutline, 'Закрепить'],
    ],
  },
  {
    title: 'Вид',
    items: [
      [IconRowHeightOutline, 'Размер строки'],
      [IconFullscreenOn, 'На весь экран'],
    ],
  },
];

export const Order: Story = {
  name: 'Порядок кнопок справа и их названия',
  render: () => (
    <Stack>
      <Captioned text="Плоская таблица">
        <Strip
          buttons={[upload, download]}
          keyText
          grouping
          icons={[own, refresh, wrap, { ...addRow, dividerLeft: true }]}
          pin
        />
      </Captioned>
      <Captioned text="Сводная таблица">
        <Strip
          size="xs"
          buttons={[upload, download]}
          keyText
          grouping
          icons={[own, wrapSmall, addColumn, addRow, treeSmall]}
          pin
        />
      </Captioned>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 20,
        }}
      >
        {LEGEND.map(({ title, items }) => (
          <div
            key={title}
            style={{ display: 'grid', gap: 10, alignContent: 'start' }}
          >
            <BodyS bold>{title}</BodyS>
            {items.map(([ItemIcon, name]) => (
              <div
                key={name}
                style={{ display: 'flex', gap: 10, alignItems: 'center' }}
              >
                <ItemIcon size="s" color="inherit" />
                <BodyS>{name}</BodyS>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Stack>
  ),
};

export const PairExtra: Story = {
  name: 'Пара: только нужные кнопки',
  render: () => (
    <DocPair
      goodText="Подписи видны"
      badText="Подписям не хватило места"
      good={<Strip buttons={[download]} grouping icons={[refresh]} />}
      bad={
        <Strip
          buttons={[upload, download]}
          keyText
          grouping
          icons={[own, refresh, wrap]}
        />
      }
    />
  ),
};

/** Набор кнопок зависит от режима. «Ключ-текст», размер и полный экран остаются */
const HideStrip = ({ startsEditing }: { startsEditing: boolean }) => {
  const enabled = useState(startsEditing);
  const [isEditing] = enabled;

  return (
    <Strip
      buttons={isEditing ? [] : [upload, download]}
      icons={isEditing ? [addRow] : [refresh]}
      keyText
      grouping={!isEditing}
      pin={!isEditing}
      config={{ editing: { enabled, rowKeyGetter, onRowsChange: noop } }}
    />
  );
};

export const HideOnEdit: Story = {
  name: 'Кнопки в просмотре и в редактировании',
  render: () => (
    <Stack>
      <Captioned text="Просмотр">
        <HideStrip startsEditing={false} />
      </Captioned>
      <Captioned text="Редактирование">
        <HideStrip startsEditing />
      </Captioned>
    </Stack>
  ),
};

export const Titles: Story = {
  name: 'Где стоит заголовок таблицы',
  render: () => (
    <Stack>
      <Captioned text="Над тулз-меню">
        <Strip
          search
          buttons={[download]}
          config={{
            collapsing: {
              titleText: TITLE,
              collapseButtonPlacement: 'above',
              collapseButtonAboveRightSlot: <BodyS>{total}</BodyS>,
            },
          }}
        />
      </Captioned>
      <Captioned text="Внутри тулз-меню">
        <Strip
          search
          buttons={[download]}
          config={{ collapsing: { titleText: TITLE } }}
        />
      </Captioned>
    </Stack>
  ),
};

type Place = 'tabs' | 'above' | 'inside';

/** С чего открывается пример */
const PLACE: Place = 'above';

const PLACES: { value: Place; label: string }[] = [
  { value: 'above', label: 'Над тулз-меню' },
  { value: 'tabs', label: 'Над табами' },
  { value: 'inside', label: 'Внутри тулз-меню' },
];

const TABS = [
  { tabId: 'all', label: 'Все' },
  { tabId: 'Черновик', label: 'Черновики' },
  { tabId: 'Согласована', label: 'Согласованные' },
];

const CollapsingTable = ({ place }: { place: Place }) => {
  const collapsedState = useState(false);
  const [tabId, setTabId] = useState('all');
  const [isCollapsed] = collapsedState;

  const table = (
    <TableCanvas
      tableConfig={{
        ...tableBase,
        containerStyle: {
          height: heightOf(9, place === 'above' ? TOOLS * 2 : TOOLS),
        },
        rowSize: sizeButton,
        searching: { enabled: true },
        controlBlock: {
          ...tools,
          rightSideInner: [download],
          // Вместе с таблицей тулз-меню само не сворачивается
          show: place !== 'above' || !isCollapsed,
        },
        ...(place !== 'tabs' && {
          collapsing: {
            enableCollapse: true,
            collapsedState,
            collapseText: TITLE,
            expandText: TITLE,
            collapseButtonPlacement: place,
            collapseButtonAboveRightSlot: <BodyS>{total}</BodyS>,
          },
        }),
      }}
      columnConfig={mainColumns}
      rows={purchaseRows.filter(
        ({ status }) => tabId === 'all' || status === tabId,
      )}
    />
  );

  if (place !== 'tabs') return table;

  return (
    <TableTabs
      tabs={TABS}
      activeTabIdState={[tabId, setTabId]}
      collapsing={{
        enabled: true,
        collapsedState,
        collapseText: TITLE,
        expandText: TITLE,
        rightSlot: <BodyS>{total}</BodyS>,
      }}
    >
      {TABS.map((tab) => (
        <TableTabs.TabPanel key={tab.tabId} tabId={tab.tabId}>
          {table}
        </TableTabs.TabPanel>
      ))}
    </TableTabs>
  );
};

const CollapsingSwitch = () => {
  const [place, setPlace] = useState<Place>(PLACE);

  return (
    <div style={{ maxWidth: 860 }}>
      <SegmentProvider defaultSelected={[PLACE]}>
        <SegmentGroup hasBackground size="s" style={{ marginBottom: 16 }}>
          {PLACES.map(({ value, label }) => (
            <SegmentItem
              key={value}
              view="secondary"
              size="s"
              value={value}
              label={label}
              customHandleSelect={() => setPlace(value)}
            />
          ))}
        </SegmentGroup>
      </SegmentProvider>
      <CollapsingTable key={place} place={place} />
    </div>
  );
};

export const Collapsing: Story = {
  name: 'Сворачивание таблицы',
  render: () => <CollapsingSwitch />,
};

export const Sizes: Story = {
  name: 'Размеры S и XS',
  render: () => (
    <Stack>
      <Captioned text="Плоская таблица, S">
        <Strip search buttons={[download]} icons={[refresh]} pin />
      </Captioned>
      <Captioned text="Сводная таблица, XS">
        <Strip size="xs" search buttons={[download]} icons={[treeSmall]} pin />
      </Captioned>
    </Stack>
  ),
};

const WIDTHS: [string, number][] = [
  ['Всё помещается', 760],
  ['Подписей нет, остались иконки', 600],
  ['Лишнее в списке под тремя точками', 400],
];

export const Narrow: Story = {
  name: 'Тулз-меню на узком экране',
  render: () => (
    <Stack>
      {WIDTHS.map(([text, width]) => (
        <Captioned key={text} text={text}>
          <Strip
            width={width}
            search
            buttons={[download]}
            keyText
            icons={[refresh]}
            pin
          />
        </Captioned>
      ))}
    </Stack>
  ),
};
