import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { EmptyState } from '@ui-kit/components/EmptyState';
import { PageTitle } from '@ui-kit/components/PageTitle';
import {
  SegmentGroup,
  SegmentItem,
  SegmentProvider,
} from '@ui-kit/components/Segment';
import type { ColumnConfig, TableConfig } from '@ui-kit/components/TableCanvas';
import { TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS } from '@ui-kit/components/Typography';
import noAccessImage from '@ui-kit/images/empty-state/no-access-m@3x.webp';
import noContentImage from '@ui-kit/images/empty-state/no-content-m@3x.webp';
import notFoundImage from '@ui-kit/images/empty-state/not-found-m@3x.webp';
import errorImage from '@ui-kit/images/error-page/unidentified-m@3x.webp';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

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
    'Organisms/TableCanvas/Для дизайнеров/Состояния/Пустое состояние, ошибки и загрузка',
  tags: ['!autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: { canvas: { sourceState: 'none' } },
  },
};

export default meta;

type Story = StoryObj;

type Column = ColumnConfig<PurchaseRow>;
type Config = TableConfig<
  PurchaseRow,
  unknown,
  string,
  Record<string, unknown>
>;
type EmptyConfig = NonNullable<Config['emptyState']>;
type ErrorConfig = NonNullable<Config['errorState']>;

/** Высота тулз-меню S */
const TOOLS = 40;
/** Строк S видно в примерах на всю ширину */
const VISIBLE = 11;

const pick = (...keys: string[]): Column[] =>
  keys.map(
    (key) => purchaseColumns.find((column) => column.key === key) as Column,
  );

/** «Контрагент» занимает свободное место, таблица растягивается на ширину страницы */
const stretch = (columns: Column[]) =>
  columns.map((column) =>
    column.key === 'supplier' ? { ...column, width: undefined } : column,
  );

const mainColumns = stretch(
  pick('number', 'supplier', 'amount', 'status', 'dueDate'),
);
/** Две колонки для половины и трети страницы */
const narrowColumns = stretch(pick('number', 'supplier')).map((column) =>
  column.key === 'number' ? { ...column, width: 96 } : column,
);

const heightOf = (rowsCount: number, extraHeight = TOOLS) => ({
  height: fitTable([], rowsCount, { extraHeight }).height,
});

/** Реестр с тулз-меню: поиск, размер строк, полный экран */
const StateTable = ({
  rows = [],
  columns = mainColumns,
  config,
}: {
  rows?: PurchaseRow[];
  columns?: Column[];
  config?: Partial<Config>;
}) => (
  <TableCanvas
    tableConfig={{
      ...tableBase,
      containerStyle: heightOf(VISIBLE),
      controlBlock: { massActionPanel: { buttons: [], show: false } },
      searching: { enabled: true },
      rowSize: { showInControl: true, default: 'medium' },
      fullScreenEnabled: true,
      ...config,
    }}
    columnConfig={columns}
    rows={rows}
  />
);

/** Таблица без тулз-меню для узких примеров */
const PlainTable = ({
  rowsCount = 9,
  config,
}: {
  rowsCount?: number;
  config?: Partial<Config>;
}) => (
  <StateTable
    columns={narrowColumns}
    config={{
      ...tableBase,
      searching: undefined,
      fullScreenEnabled: false,
      containerStyle: heightOf(rowsCount, 0),
      ...config,
    }}
  />
);

/**
 * Storybook не раздаёт картинки пустых состояний, вместо каждой видна «Нет записей».
 * Подставляем нужную из библиотеки. В продукте достаточно `variant`.
 */
const picture = (src: string) => `img { content: url("${src}"); }`;

const NO_ROWS: EmptyConfig = {
  enabled: true,
  size: 'm',
  variant: 'no-content',
  title: 'Заявок пока нет',
  subtitle: 'Здесь вы можете создавать заявки и работать над ними',
};

const NO_RESULTS: EmptyConfig = {
  enabled: true,
  size: 'm',
  variant: 'not-found',
  $css: picture(notFoundImage),
};

const LOAD_ERROR: ErrorConfig = {
  enabled: true,
  size: 'm',
  unknownStatus: {
    title: 'Не удалось загрузить таблицу',
    description: 'Обновите страницу или попробуйте зайти позже',
    button: { label: 'Обновить', view: 'secondary' },
  },
};

/** Заглушек столько, сколько строк видно, чтобы под ними не осталось пустой сетки */
const SKELETON: Config['isLoading'] = {
  boolean: true,
  skeletonRowsCount: VISIBLE,
};

/** Имитация запроса: `load()` включает загрузку на полторы секунды */
const useRequest = (onDone: () => void) => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => {
      setIsLoading(false);
      onDone();
    }, 1500);
    return () => clearTimeout(timer);
  }, [isLoading, onDone]);

  return { isLoading, load: () => setIsLoading(true) };
};

/** Переключатель над примером */
const Switcher = <T extends string>({
  items,
  children,
}: {
  items: readonly { value: T; label: string }[];
  children: (value: T) => ReactNode;
}) => {
  const [active, setActive] = useState<T>(items[0]?.value as T);

  return (
    <>
      <SegmentProvider defaultSelected={[active]}>
        <SegmentGroup hasBackground size="s" style={{ marginBottom: 16 }}>
          {items.map(({ value, label }) => (
            <SegmentItem
              key={value}
              view="secondary"
              size="s"
              value={value}
              label={label}
              customHandleSelect={() => setActive(value)}
            />
          ))}
        </SegmentGroup>
      </SegmentProvider>
      {children(active)}
    </>
  );
};

const STATES = [
  { value: 'empty', label: 'Записей нет' },
  { value: 'search', label: 'Поиск без результата' },
  { value: 'skeleton', label: 'Скелетон' },
  { value: 'loader', label: 'Лоадер' },
  { value: 'error', label: 'Ошибка' },
] as const;

const STATE_CONFIG: Record<
  (typeof STATES)[number]['value'],
  Partial<Config>
> = {
  empty: { emptyState: NO_ROWS },
  search: {
    emptyState: NO_RESULTS,
    searching: { enabled: true, defaultSearchQuery: 'карандаш' },
  },
  skeleton: { isLoading: SKELETON },
  loader: { loadingOverlay: { active: true } },
  error: { errorState: LOAD_ERROR },
};

export const Overview: Story = {
  name: 'Пять состояний реестра заявок',
  render: () => (
    <Switcher items={STATES}>
      {(state) => (
        <StateTable
          key={state}
          rows={state === 'search' ? purchaseRows : []}
          config={STATE_CONFIG[state]}
        />
      )}
    </Switcher>
  ),
};

const NoResultsTable = () => {
  const searchQueryState = useState('карандаш');

  return (
    <StateTable
      rows={purchaseRows}
      config={{
        searching: { enabled: true, searchQueryState },
        emptyState: {
          ...NO_RESULTS,
          buttons: [
            {
              type: 'button',
              props: {
                text: 'Сбросить поиск',
                view: 'secondary',
                onClick: () => searchQueryState[1](''),
              },
            },
          ],
        },
      }}
    />
  );
};

export const NoResults: Story = {
  name: 'Поиск ничего не нашёл',
  render: () => <NoResultsTable />,
};

/** Заголовок страницы. Кнопка создания появляется в нём вместе с первой записью */
const Header = ({ onCreate }: { onCreate?: () => void }) => (
  <div style={{ minHeight: 40, marginBottom: 16 }}>
    <PageTitle
      title="Заявки на закупку"
      rightSlot={
        onCreate && (
          <Button size="s" view="accent" onClick={onCreate}>
            Создать заявку
          </Button>
        )
      }
    />
  </div>
);

/** Каждое нажатие добавляет заявку, форму создания пример пропускает */
const useCreated = () => {
  const [count, setCount] = useState(0);
  return {
    rows: purchaseRows.slice(0, count),
    create: () => setCount((prev) => prev + 1),
  };
};

const FirstRowPage = () => {
  const { rows, create } = useCreated();

  return (
    <>
      <Header onCreate={rows.length ? create : undefined} />
      <StateTable
        rows={rows}
        config={{
          emptyState: {
            ...NO_ROWS,
            buttons: [
              {
                type: 'button',
                props: {
                  text: 'Создать заявку',
                  view: 'secondary',
                  onClick: create,
                },
              },
            ],
          },
        }}
      />
    </>
  );
};

export const NoRecords: Story = {
  name: 'Записей ещё нет',
  render: () => <FirstRowPage />,
};

const EmptyPage = () => {
  const { rows, create } = useCreated();

  return (
    <>
      <Header onCreate={rows.length ? create : undefined} />
      {rows.length ? (
        <StateTable rows={rows} />
      ) : (
        <div style={{ padding: '24px 0' }}>
          <EmptyState
            size="l"
            centered
            variant="no-content"
            title={NO_ROWS.title}
            subtitle={NO_ROWS.subtitle}
            buttons={[
              {
                type: 'button',
                props: {
                  text: 'Создать заявку',
                  view: 'accent',
                  onClick: create,
                },
              },
            ]}
          />
        </div>
      )}
    </>
  );
};

export const OnlyContent: Story = {
  name: 'На странице нет ничего, кроме таблицы',
  render: () => <EmptyPage />,
};

export const PairEnabled: Story = {
  name: 'Пара: пустое состояние и пустая сетка',
  render: () => (
    <DocPair
      goodText="Понятно, что заявок нет"
      badText="Непонятно, что случилось"
      good={<PlainTable config={{ emptyState: { ...NO_ROWS, size: 's' } }} />}
      bad={<PlainTable />}
    />
  ),
};

const SKELETON_ROWS = 6;
const ROW_M = 48;

export const Skeleton: Story = {
  name: 'Скелетон',
  render: () => (
    <StateTable
      config={{
        rowSize: { showInControl: true, default: 'big' },
        containerStyle: heightOf(0, TOOLS + ROW_M * SKELETON_ROWS),
        isLoading: { boolean: true, skeletonRowsCount: SKELETON_ROWS },
      }}
    />
  ),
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

const Columns = ({ min, children }: { min: number; children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
      gap: 16,
      alignItems: 'start',
    }}
  >
    {children}
  </div>
);

export const Loader: Story = {
  name: 'Лоадер вместо таблицы',
  render: () => (
    <Columns min={320}>
      <Captioned text="Только заголовок">
        <PlainTable config={{ loadingOverlay: { active: true } }} />
      </Captioned>
      <Captioned text="С подзаголовком">
        <PlainTable
          config={{
            loadingOverlay: {
              active: true,
              subtitle:
                'Данные обрабатываются, обычно это занимает не более 10 секунд',
              showSubtitleDelay: 0,
            },
          }}
        />
      </Captioned>
    </Columns>
  ),
};

const COVER = [
  { value: 'updating', label: 'Обновляется' },
  { value: 'ready', label: 'Готово' },
] as const;

export const Cover: Story = {
  name: 'Лоадер поверх открытой таблицы',
  render: () => (
    <Switcher items={COVER}>
      {(state) => (
        <StateTable
          rows={purchaseRows}
          config={{
            loadingOverlay: {
              mode: 'cover',
              active: state === 'updating',
              subtitle: 'Обычно это занимает не более 10 секунд',
              showSubtitleDelay: 0,
            },
          }}
        />
      )}
    </Switcher>
  ),
};

const ErrorTable = () => {
  const [rows, setRows] = useState<PurchaseRow[]>([]);
  const { isLoading, load } = useRequest(
    // Функция одна на всё время жизни примера, иначе таймер начнётся заново
    useState(() => () => setRows(purchaseRows))[0],
  );

  return (
    <StateTable
      rows={rows}
      config={{
        isLoading: { boolean: isLoading, skeletonRowsCount: VISIBLE },
        errorState: {
          ...LOAD_ERROR,
          enabled: !rows.length,
          buttonHandler: load,
        },
      }}
    />
  );
};

export const LoadError: Story = {
  name: 'Таблица не загрузилась',
  render: () => <ErrorTable />,
};

export const PairError: Story = {
  name: 'Пара: ошибка и пустое состояние',
  render: () => (
    <DocPair
      goodText="Понятно, что данные не загрузились"
      badText="Кажется, что заявок нет"
      good={
        <PlainTable config={{ errorState: { ...LOAD_ERROR, size: 's' } }} />
      }
      bad={<PlainTable config={{ emptyState: { ...NO_ROWS, size: 's' } }} />}
    />
  ),
};

const sized = (size: 's' | 'm' | 'l'): EmptyConfig => ({
  ...NO_ROWS,
  size,
  buttons: [
    {
      type: 'button',
      props: { text: 'Создать заявку', view: 'secondary' },
    },
  ],
});

export const Sizes: Story = {
  name: 'Размеры S, M и L',
  render: () => (
    <Columns min={240}>
      <Captioned text="Низкая таблица, S">
        <PlainTable config={{ emptyState: sized('s') }} />
      </Captioned>
      <Captioned text="Обычная таблица, M">
        <PlainTable rowsCount={13} config={{ emptyState: sized('m') }} />
      </Captioned>
      <Captioned text="Во весь экран, L">
        <PlainTable rowsCount={20} config={{ emptyState: sized('l') }} />
      </Captioned>
    </Columns>
  ),
};

export const PairSize: Story = {
  name: 'Пара: размер в низкой таблице',
  render: () => (
    <DocPair
      goodText="S помещается целиком"
      badText="M обрезан, нужно прокручивать"
      good={<PlainTable config={{ emptyState: sized('s') }} />}
      bad={<PlainTable config={{ emptyState: sized('m') }} />}
    />
  ),
};

const PICTURES = [
  { src: noContentImage, text: 'Записей нет' },
  { src: notFoundImage, text: 'Поиск или фильтр без результата' },
  { src: noAccessImage, text: 'Нет доступа к данным' },
  { src: errorImage, text: 'Ошибка загрузки' },
];

export const Pictures: Story = {
  name: 'Картинки для таблицы',
  render: () => (
    <Columns min={170}>
      {PICTURES.map(({ src, text }) => (
        <div key={text} style={{ textAlign: 'center' }}>
          <img
            src={src}
            alt=""
            width={170}
            height={150}
            style={{ objectFit: 'contain' }}
          />
          <BodyS style={{ marginTop: 12 }}>{text}</BodyS>
        </div>
      ))}
    </Columns>
  ),
};
