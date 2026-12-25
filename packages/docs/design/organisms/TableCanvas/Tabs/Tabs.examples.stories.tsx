import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Counter } from '@ui-kit/components/Counter';
import {
  SegmentGroup,
  SegmentItem,
  SegmentProvider,
} from '@ui-kit/components/Segment';
import { RectSkeleton } from '@ui-kit/components/Skeleton';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { TableTabs } from '@ui-kit/components/TableTabs';
import { BodyS, H3 } from '@ui-kit/components/Typography';
import {
  IconClockCircleOutline,
  IconDoneCircleOutline,
  IconEditOutline,
  IconFileStackOutline,
} from '@ui-kit/icons';
import { outlineSolidPrimary, surfaceSolidCard } from '@ui-kit/tokens';
import type { ComponentProps, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import { DocPair } from '../../../kit/DocPair';
import type { PurchaseRow, PurchaseStatus } from '../../../kit/tableDemo';
import {
  fitTable,
  purchaseColumns,
  purchaseRows,
  tableBase,
} from '../../../kit/tableDemo';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Для дизайнеров/Таблица/Табы над таблицей',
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
type Config = TableConfig<PurchaseRow, unknown, RowId, Record<string, never>>;
type Tabs = ComponentProps<typeof TableTabs<string>>['tabs'];

/** Раздел таблицы: какие статусы в него входят. Без `statuses` в разделе все заявки */
type Section = { id: string; label: string; statuses?: PurchaseStatus[] };

const ALL: Section = { id: 'all', label: 'Все' };
const DRAFT: Section = {
  id: 'draft',
  label: 'Черновики',
  statuses: ['Черновик'],
};
const REVIEW: Section = {
  id: 'review',
  label: 'На согласовании',
  statuses: ['На согласовании'],
};
const APPROVED: Section = {
  id: 'approved',
  label: 'Согласованные',
  statuses: ['Согласована'],
};
const REJECTED: Section = {
  id: 'rejected',
  label: 'Отклонённые',
  statuses: ['Отклонена'],
};

/** По ходу заявки, «Все» первым */
const BY_STATUS = [ALL, DRAFT, REVIEW, APPROVED, REJECTED];

/** Те же заявки крупными разделами */
const BY_STAGE: Section[] = [
  ALL,
  {
    id: 'active',
    label: 'В работе',
    statuses: ['Черновик', 'На согласовании'],
  },
  { id: 'closed', label: 'Закрытые', statuses: ['Согласована', 'Отклонена'] },
];

const rowsOf = ({ statuses }: Section, rows = purchaseRows) =>
  statuses ? rows.filter(({ status }) => statuses.includes(status)) : rows;

const sumOf = (rows: PurchaseRow[]) =>
  `Сумма: ${rows
    .reduce((sum, { amount }) => sum + amount, 0)
    .toLocaleString('ru-RU')} ₽`;

const columnsOf = (...keys: string[]): Column[] =>
  purchaseColumns.filter(({ key }) => keys.includes(key));

/** «Контрагент» без своей ширины занимает всё свободное место */
const stretch = (columns: Column[]) =>
  columns.map((column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
  );

/** «Статус» нужен, пока в разделе несколько статусов. Если статус один, он понятен из таба */
const fullColumns = ({ statuses }: Section) =>
  columnsOf(
    'number',
    'supplier',
    statuses?.length === 1 ? 'department' : 'status',
    'amount',
    'dueDate',
  );

const stretchColumns = (section: Section) => stretch(fullColumns(section));

const count = (value: number, view: 'accent' | 'negative' = 'accent') => (
  <Counter size="xs" view={view} count={value} maxCount={99} />
);

/** Высота одинаковая во всех табах, чтобы страница не прыгала */
const TOOLS = 41;
const { height: TABLE_HEIGHT } = fitTable([], 9);

const toolsConfig: Partial<Config> = {
  containerStyle: { height: TABLE_HEIGHT + TOOLS },
  controlBlock: { massActionPanel: { buttons: [], show: false } },
  searching: { enabled: true },
  rowSize: { showInControl: true, default: 'medium' },
};

const Registry = ({
  rows,
  columns,
  config,
}: {
  rows: PurchaseRow[];
  columns: Column[];
  config?: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: { height: TABLE_HEIGHT },
      ...config,
    }}
    columnConfig={columns}
    rows={rows}
  />
);

type SectionsProps = {
  sections: Section[];
  active?: string;
  /** Колонки раздела. По умолчанию одни и те же */
  columns: Column[] | ((section: Section) => Column[]);
  config?: Partial<Config> | ((section: Section) => Partial<Config>);
  rows?: (section: Section) => PurchaseRow[];
  right?: (section: Section) => ReactNode;
  /** Что стоит в табе справа от названия */
  tab?: (rows: PurchaseRow[], section: Section) => { contentRight: ReactNode };
  keepTables?: boolean;
};

/** Таблица с табами: у каждого раздела своя таблица */
const Sections = ({
  sections,
  active = sections[0]?.id ?? '',
  columns,
  config,
  rows = rowsOf,
  right,
  tab,
  keepTables = false,
}: SectionsProps) => {
  const [activeId, setActiveId] = useState(active);
  const current = sections.find(({ id }) => id === activeId);

  return (
    <TableTabs
      activeTabIdState={[activeId, setActiveId]}
      rightSlot={current && right?.(current)}
      tabs={sections.map((section) => ({
        tabId: section.id,
        label: section.label,
        ...tab?.(rows(section), section),
      }))}
    >
      {sections.map((section) => (
        <TableTabs.TabPanel
          key={section.id}
          tabId={section.id}
          unmountOnClose={!keepTables}
        >
          <Registry
            rows={rows(section)}
            columns={typeof columns === 'function' ? columns(section) : columns}
            config={typeof config === 'function' ? config(section) : config}
          />
        </TableTabs.TabPanel>
      ))}
    </TableTabs>
  );
};

const Width = ({ max, children }: { max: number; children: ReactNode }) => (
  <div style={{ maxWidth: max }}>{children}</div>
);

const withCount = (rows: PurchaseRow[]) => ({
  contentRight: count(rows.length),
});

export const Overview: Story = {
  name: 'Реестр заявок с табами по статусу',
  render: () => (
    <Width max={860}>
      <Sections
        sections={BY_STATUS}
        columns={stretchColumns}
        config={toolsConfig}
        tab={withCount}
      />
    </Width>
  ),
};

const shortColumns = stretch(columnsOf('number', 'supplier', 'amount'));

/** Короткий набор для разделов, где статусов несколько */
const stageColumns = stretch(columnsOf('number', 'supplier', 'status'));

const card = {
  padding: 16,
  borderRadius: 12,
  border: `1px solid ${outlineSolidPrimary}`,
  backgroundColor: surfaceSolidCard,
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
  gap: 16,
};

export const Placement: Story = {
  name: 'Табы под заголовком и вместо заголовка',
  render: () => (
    <div style={grid}>
      <div>
        <BodyS style={{ marginBottom: 8 }}>Под заголовком</BodyS>
        <div style={card}>
          <H3 style={{ marginBottom: 12 }}>Заявки на закупку</H3>
          <Sections
            sections={BY_STAGE}
            columns={stageColumns}
            config={toolsConfig}
          />
        </div>
      </div>
      <div>
        <BodyS style={{ marginBottom: 8 }}>Вместо заголовка</BodyS>
        <div style={card}>
          <Sections
            sections={BY_STAGE}
            columns={stageColumns}
            config={toolsConfig}
          />
        </div>
      </div>
    </div>
  ),
};

/** Два раздела: в узкой паре остаётся место для суммы */
const TWO_SECTIONS = [DRAFT, REJECTED];

export const PairSlot: Story = {
  name: 'Пара: место справа от табов',
  render: () => (
    <DocPair
      goodText="Справа число по табу"
      badText="Справа главная кнопка"
      good={
        <Sections
          sections={TWO_SECTIONS}
          columns={shortColumns}
          right={(section) => <BodyS>{sumOf(rowsOf(section))}</BodyS>}
        />
      }
      bad={
        <Sections
          sections={TWO_SECTIONS}
          columns={shortColumns}
          right={() => <Button size="xs" view="accent" text="Добавить" />}
        />
      }
    />
  ),
};

/** Ряд табов без таблицы: показывает только устройство таба */
const Strip = ({ size, tabs }: { size?: 's' | 'xs'; tabs: Tabs }) => {
  const [active, setActive] = useState(tabs[0]?.tabId ?? '');

  return (
    <div style={{ borderBottom: `1px solid ${outlineSolidPrimary}` }}>
      <TableTabs
        size={size}
        tabs={tabs}
        activeTabIdState={[active, setActive]}
      />
    </div>
  );
};

const Labeled = ({ text, children }: { text: string; children: ReactNode }) => (
  <div>
    <BodyS style={{ marginBottom: 8 }}>{text}</BodyS>
    {children}
  </div>
);

export const Anatomy: Story = {
  name: 'Из чего состоит таб',
  render: () => (
    <Width max={640}>
      <div style={{ display: 'grid', gap: 24 }}>
        <Labeled text="Только текст">
          <Strip
            tabs={[
              { tabId: 'in', label: 'Входящие' },
              { tabId: 'out', label: 'Исходящие' },
            ]}
          />
        </Labeled>
        <Labeled text="Текст и счётчик">
          <Strip
            tabs={[
              { tabId: 'all', label: 'Все', contentRight: count(245) },
              { tabId: 'active', label: 'Активные', contentRight: count(189) },
              { tabId: 'archive', label: 'Архив', contentRight: count(56) },
            ]}
          />
        </Labeled>
        <Labeled text="Иконка, текст и счётчик">
          <Strip
            tabs={[
              {
                tabId: 'all',
                label: 'Все',
                contentLeft: <IconFileStackOutline size="s" color="inherit" />,
                contentRight: count(24),
              },
              {
                tabId: 'draft',
                label: 'Черновики',
                contentLeft: <IconEditOutline size="s" color="inherit" />,
                contentRight: count(6),
              },
              {
                tabId: 'review',
                label: 'На согласовании',
                contentLeft: (
                  <IconClockCircleOutline size="s" color="inherit" />
                ),
                contentRight: count(6),
              },
              {
                tabId: 'approved',
                label: 'Согласованные',
                contentLeft: <IconDoneCircleOutline size="s" color="inherit" />,
                contentRight: count(10),
              },
            ]}
          />
        </Labeled>
        <Labeled text="Красный счётчик">
          <Strip
            tabs={[
              { tabId: 'all', label: 'Все', contentRight: count(245) },
              { tabId: 'intime', label: 'В срок', contentRight: count(237) },
              {
                tabId: 'late',
                label: 'Просроченные',
                contentRight: count(8, 'negative'),
              },
            ]}
          />
        </Labeled>
        <Labeled text="Недоступный таб">
          <Strip
            tabs={[
              { tabId: 'plan', label: 'План' },
              { tabId: 'fact', label: 'Факт', disabled: true },
            ]}
          />
        </Labeled>
      </div>
    </Width>
  ),
};

const sizeTabs: Tabs = BY_STAGE.map((section) => ({
  tabId: section.id,
  label: section.label,
  ...withCount(rowsOf(section)),
}));

export const Sizes: Story = {
  name: 'Размеры табов',
  render: () => (
    <div style={grid}>
      <Labeled text="S">
        <Strip tabs={sizeTabs} />
      </Labeled>
      <Labeled text="XS">
        <Strip size="xs" tabs={sizeTabs} />
      </Labeled>
    </div>
  ),
};

const textTabs = (...labels: string[]): Tabs =>
  labels.map((label) => ({ tabId: label, label }));

export const PairCount: Story = {
  name: 'Пара: сколько табов',
  render: () => (
    <DocPair
      goodText="Несколько крупных разделов"
      badText="Много мелких разделов"
      good={<Strip tabs={textTabs('Все', 'В работе', 'Закрытые')} />}
      bad={
        <Strip
          tabs={textTabs(
            'Все',
            'Черновики',
            'На проверке',
            'На согласовании',
            'На доработке',
            'Согласованные',
            'Отклонённые',
            'Архив',
          )}
        />
      }
    />
  ),
};

const threeTabs = [ALL, REVIEW, APPROVED];

export const Loading: Story = {
  name: 'Таб загружается',
  render: () => (
    <Width max={780}>
      <Sections
        sections={threeTabs}
        active={APPROVED.id}
        columns={stretchColumns}
        config={(section) => ({
          ...toolsConfig,
          isLoading: { boolean: section === APPROVED, skeletonRowsCount: 6 },
        })}
      />
    </Width>
  ),
};

const ARCHIVE: Section = { id: 'archive', label: 'Архив', statuses: [] };

export const EmptyTab: Story = {
  name: 'Пустой таб',
  render: () => (
    <Width max={780}>
      <Sections
        sections={[...BY_STAGE, ARCHIVE]}
        active={ARCHIVE.id}
        columns={stretchColumns}
        config={{
          ...toolsConfig,
          emptyState: {
            enabled: true,
            size: 'm',
            variant: 'no-content',
            title: 'Нет архивных заявок',
            subtitle: 'Здесь появятся заявки, закрытые больше года назад',
          },
        }}
        tab={withCount}
      />
    </Width>
  ),
};

const RESET = 'reset';
const KEEP = 'keep';

/** Перетащите колонку или введите слово в поиск, смените таб и вернитесь */
const SwitchingTable = () => {
  const [mode, setMode] = useState(RESET);

  return (
    <Width max={780}>
      <SegmentProvider defaultSelected={[RESET]}>
        <SegmentGroup hasBackground size="s" style={{ marginBottom: 16 }}>
          {[
            { value: RESET, label: 'Таблица открывается заново' },
            { value: KEEP, label: 'Таблица сохраняется' },
          ].map(({ value, label }) => (
            <SegmentItem
              key={value}
              view="secondary"
              size="s"
              value={value}
              label={label}
              customHandleSelect={() => setMode(value)}
            />
          ))}
        </SegmentGroup>
      </SegmentProvider>
      <Sections
        key={mode}
        sections={[ALL, APPROVED]}
        columns={fullColumns}
        config={{
          ...toolsConfig,
          columnsControl: { enable: true },
        }}
        keepTables={mode === KEEP}
      />
    </Width>
  );
};

export const Switching: Story = {
  name: 'Что остаётся после смены таба',
  render: () => <SwitchingTable />,
};

const RECOUNT_MS = 1500;

/** Счётчики пересчитываются после массового действия */
const CountersTable = () => {
  const [rows, setRows] = useState(purchaseRows);
  const [counting, setCounting] = useState(false);
  const selectedState = useState<ReadonlySet<RowId>>(() => new Set(['3', '8']));
  const [selected, setSelected] = selectedState;
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const sendToReview = () => {
    setCounting(true);
    timer.current = setTimeout(() => {
      setRows((prev) =>
        prev.map((row) =>
          selected.has(row.id) ? { ...row, status: 'На согласовании' } : row,
        ),
      );
      setSelected(new Set());
      setCounting(false);
    }, RECOUNT_MS);
  };

  return (
    <Width max={780}>
      <Sections
        sections={[ALL, DRAFT, REVIEW]}
        active={DRAFT.id}
        columns={stretchColumns}
        rows={(section) => rowsOf(section, rows)}
        config={(section) => ({
          controlBlock: {
            show: false,
            massActionPanel: {
              buttons:
                section === DRAFT
                  ? [
                      {
                        type: 'button',
                        text: 'На согласование',
                        view: 'secondary',
                        onClick: sendToReview,
                      },
                    ]
                  : [],
              ...(section !== DRAFT && { show: false }),
            },
          },
          ...(section === DRAFT && {
            selecting: {
              state: selectedState,
              rowKeyGetter: (row: PurchaseRow) => row.id,
            },
          }),
        })}
        tab={(sectionRows, section) =>
          counting && section !== ALL
            ? {
                contentRight: (
                  <RectSkeleton width={20} height={16} roundness={250} />
                ),
              }
            : withCount(sectionRows)
        }
      />
    </Width>
  );
};

export const Counters: Story = {
  name: 'Счётчики после массового действия',
  render: () => <CountersTable />,
};

export const PairNarrow: Story = {
  name: 'Пара: табы на узком экране',
  render: () => (
    <DocPair
      goodText="Только табы, есть стрелки"
      badText="Показатели обрезают табы"
      good={
        <Sections
          sections={BY_STATUS}
          active={REVIEW.id}
          columns={shortColumns}
          tab={withCount}
        />
      }
      bad={
        <Sections
          sections={BY_STATUS}
          active={REVIEW.id}
          columns={shortColumns}
          tab={withCount}
          right={(section) => <BodyS>{sumOf(rowsOf(section))}</BodyS>}
        />
      }
    />
  ),
};

export const PairDuplicate: Story = {
  name: 'Пара: табы и колонка «Статус»',
  render: () => (
    <DocPair
      goodText="Статус виден в табе"
      badText="Колонка повторяет таб"
      good={
        <Sections
          sections={threeTabs}
          active={APPROVED.id}
          columns={(section) => (section === ALL ? stageColumns : shortColumns)}
        />
      }
      bad={
        <Sections
          sections={threeTabs}
          active={APPROVED.id}
          columns={stretch(columnsOf('number', 'supplier', 'status'))}
        />
      }
    />
  ),
};
