import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { ModalDF } from '@ui-kit/components/ModalDF';
import {
  Canvas,
  type ColumnOrColumnGroupConfig,
  type HeaderDragConfig,
  TableCanvas,
  tableCanvasFonts,
  tableCanvasTheme,
} from '@ui-kit/components/TableCanvas';
import { IconStar } from '@ui-kit/icons';
import React, { useState } from 'react';

const meta = {
  title: 'Organisms/TableCanvas/HeaderDrag',
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;

const rows = [
  'Москва',
  'Казань',
  'Пермь',
  'Самара',
  'Уфа',
  'Омск',
  'Тула',
  'Курск',
].map((city, i) => ({
  city,
  team: ['Север', 'Юг', 'Запад', 'Восток'][i % 4],
  salesPlan: 125 + 8 * i,
  salesFact: 134 + 5 * i,
  costPlan: 80 + 3 * i,
  costFact: 69 + 7 * i,
  score: 91 - i,
  clients: 310 + 21 * i,
  visits: 1260 + i * 95,
}));

type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const dimensions = [
  { key: 'city', name: 'Город', width: 160, resizable: true },
  { key: 'team', name: 'Команда', width: 140, resizable: true },
];
const sales = [
  { key: 'salesPlan', name: 'План продаж', width: 154, resizable: true },
  { key: 'salesFact', name: 'Факт продаж', width: 154, resizable: true },
];
const costs = [
  { key: 'costPlan', name: 'План затрат', width: 154, resizable: true },
  { key: 'costFact', name: 'Факт затрат', width: 154, resizable: true },
];
const audience = [
  { key: 'clients', name: 'Клиенты', width: 136 },
  { key: 'visits', name: 'Визиты', width: 136 },
  { key: 'score', name: 'Оценка', width: 136 },
];
const flat = [...dimensions, ...sales, ...costs];
const groups: Column[] = [
  { key: 'region', name: 'Подразделение', children: dimensions },
  {
    key: 'money',
    name: 'Финансы',
    children: [
      { key: 'sales', name: 'Продажи', children: sales },
      { key: 'costs', name: 'Затраты', children: costs },
    ],
  },
  { key: 'audience', name: 'Аудитория', children: audience },
];

function Demo({
  columns,
  hint,
  config,
  narrow,
}: {
  columns: Column[];
  hint: string;
  config: HeaderDragConfig;
  narrow?: boolean;
}) {
  const [reset, setReset] = useState(0);
  return (
    <div
      style={{
        maxWidth: narrow ? 740 : 1400,
        margin: '16px auto',
        fontFamily: 'SBSans, Arial, sans-serif',
        fontSize: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          marginBottom: 16,
        }}
      >
        <div style={{ flex: 1, lineHeight: 1.5 }}>{hint}</div>
        <Button
          size="xs"
          view="secondary"
          onClick={() => setReset((n) => n + 1)}
        >
          Исходный порядок
        </Button>
      </div>
      <TableCanvas
        key={reset}
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          headerDrag: config,
          resizableColumn: true,
          containerStyle: { height: 410 },
        }}
      />
    </div>
  );
}

export const Columns: StoryObj = {
  name: 'Отдельные колонки',
  render: () => (
    <Demo
      columns={flat}
      config={{}}
      hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены."
    />
  ),
};

export const Groups: StoryObj<HeaderDragConfig> = {
  name: 'Группы и уровни шапки',
  args: {
    preview: 'branch',
    indicator: 'level',
    previewScale: 0.85,
    dimming: 0.6,
    startDelayMs: 200,
  },
  argTypes: {
    preview: { control: 'radio', options: ['branch', 'header'] },
    indicator: { control: 'radio', options: ['level', 'branch', 'header'] },
    previewScale: { control: { type: 'range', min: 0.25, max: 1, step: 0.05 } },
    dimming: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
  render: (args) => (
    <Demo
      columns={groups}
      config={args}
      hint="Потяните «Оценку» за иконку и вставьте между планом и фактом затрат. Над ней останется «Аудитория». За иконку группы можно перенести весь блок."
    />
  ),
};

export const Rules: StoryObj = {
  name: 'Разрешённые места',
  render: () => (
    <Demo
      columns={flat}
      config={{
        disabledKeys: ['city'],
        rules: { team: { after: ['costFact'], before: ['salesPlan'] } },
      }}
      hint="У «Города» нет иконки переноса. Возьмите «Команду» за иконку и поставьте после «Факта затрат» или верните перед «Планом продаж»."
    />
  ),
};

export const Scroll: StoryObj = {
  name: 'Прокрутка у края',
  render: () => (
    <Demo
      narrow
      columns={[...flat, ...audience]}
      config={{ autoScroll: true }}
      hint="Возьмите «Город» за иконку и удерживайте указатель у правой границы внутри таблицы. Дождитесь «Оценки» и перенесите за неё. Слева можно прокрутить обратно."
    />
  ),
};

const customColumns: Column[] = [
  {
    key: 'audience',
    name: (
      <Canvas.Container direction="row" alignItems="center" gap={6}>
        <Canvas.Icon
          icon={<IconStar />}
          size={16}
          color={tableCanvasTheme.accentColor}
          style={{ flexShrink: 0 }}
        />
        <Canvas.Text
          font={tableCanvasFonts.bodyXSBold}
          overflow="hidden"
          textOverflow="ellipsis"
          autoTooltip={{ placement: 'top' }}
        >
          Аудитория
        </Canvas.Text>
      </Canvas.Container>
    ),
    children: [
      { key: 'region', name: 'Команда', children: dimensions },
      {
        key: 'activity',
        name: 'Активность',
        children: [
          { key: 'clients', name: 'Клиенты', width: 140 },
          { key: 'visits', name: 'Визиты', width: 140 },
          {
            key: 'score',
            name: 'Оценка',
            width: 160,
            renderHeaderCell: ({ theme }) => (
              <Canvas.Container direction="row" alignItems="center" gap={4}>
                <Canvas.Icon
                  icon={<IconStar />}
                  color={theme.accentColor}
                  size={16}
                  style={{ flexShrink: 0 }}
                />
                <Canvas.Text
                  font={theme.headerFontStyle}
                  color={theme.accentColor}
                  overflow="hidden"
                  textOverflow="ellipsis"
                  autoTooltip={{ placement: 'top' }}
                >
                  Оценка
                </Canvas.Text>
              </Canvas.Container>
            ),
          },
        ],
      },
    ],
  },
  { key: 'sales', name: 'Продажи', children: sales },
];

function PreviewDemo({ modal = false }: { modal?: boolean }) {
  const [opened, setOpened] = useState(false);
  const [fullScreened, setFullScreened] = useState(false);
  const table = (
    <TableCanvas
      rows={rows}
      columnConfig={customColumns}
      tableConfig={{
        headerDrag: {},
        fullScreenEnabled: {
          state: [fullScreened, setFullScreened],
          showInControl: fullScreened,
        },
        containerStyle: { height: 350 },
      }}
    />
  );
  return (
    <div
      style={{
        maxWidth: 570,
        margin: '16px auto',
        fontFamily: 'Arial, sans-serif',
        lineHeight: 1.5,
      }}
    >
      <p>
        Потяните «Аудиторию» за шесть точек. В превью видны обе подгруппы и
        звезда рядом с «Оценкой» за правой границей таблицы.
      </p>
      {modal ? (
        <>
          <Button onClick={() => setOpened(true)}>
            Открыть таблицу в модальном окне
          </Button>
          <ModalDF opened={opened} onClose={() => setOpened(false)}>
            <ModalDF.Main>
              <ModalDF.Header title="Показатели аудитории" />
              <ModalDF.Content>
                <div style={{ width: 'min(570px, 70vw)' }}>
                  <Button
                    size="xs"
                    view="secondary"
                    onClick={() => setFullScreened(true)}
                  >
                    На весь экран
                  </Button>
                  {table}
                </div>
              </ModalDF.Content>
            </ModalDF.Main>
          </ModalDF>
        </>
      ) : (
        <>
          <Button
            size="xs"
            view="secondary"
            onClick={() => setFullScreened(true)}
          >
            На весь экран
          </Button>
          {table}
        </>
      )}
    </div>
  );
}

export const FullPreview: StoryObj = {
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />,
};

export const ModalPreview: StoryObj = {
  name: 'Модальное окно и полный экран',
  render: () => <PreviewDemo modal />,
};

function SharedOrder({ confirm = false }: { confirm?: boolean }) {
  const [last, setLast] = useState(
    'Перенесите «План продаж» перед «Городом» и сравните порядок справа.',
  );
  const [version, setVersion] = useState(0);
  return (
    <div style={{ font: '14px Arial, sans-serif', margin: 16 }}>
      <p>
        Меняйте порядок в шапке или в списке справа. «Город» нельзя взять.
        «Команда» может встать только после факта затрат или перед планом
        продаж.
      </p>
      <Button
        size="xs"
        view="secondary"
        onClick={() => {
          setLast('Восстановлен исходный порядок');
          setVersion((n) => n + 1);
        }}
      >
        Исходный порядок
      </Button>
      <p aria-live="polite">{last}</p>
      <TableCanvas
        key={version}
        rows={rows}
        columnConfig={groups}
        tableConfig={{
          containerStyle: { height: 560 },
          columnsControl: {
            enable: true,
            applyMode: confirm ? 'confirm' : 'instant',
          },
          sidebarConfig: {
            defaultOpen: true,
            defaultTabs: [{ id: 'tableSettings', showInSidebar: false }],
          },
          headerDrag: {
            disabledKeys: ['city'],
            rules: { team: { before: ['salesPlan'], after: ['costFact'] } },
            onMove: ({ origin, nextOrder }) =>
              setLast(
                `${origin === 'header' ? 'Шапка' : 'Панель'} · ${nextOrder.join(
                  ' → ',
                )}`,
              ),
          },
        }}
      />
    </div>
  );
}

export const Sidebar: StoryObj<{ confirm: boolean }> = {
  name: 'Общий порядок с правой панелью',
  args: { confirm: false },
  render: (args) => (
    <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
  ),
};

export const PartialGroup: StoryObj<{ selection: 'plan' | 'both' | 'edges' }> =
  {
    name: 'Часть группы и условная вставка',
    args: { selection: 'plan' },
    argTypes: {
      selection: { control: 'radio', options: ['plan', 'both', 'edges'] },
    },
    render: ({ selection }) => (
      <Demo
        key={selection}
        columns={groups}
        hint="Возьмите «Продажи» и перенесите за «Затраты». В режиме plan уедет только план, в both — оба столбца. В edges возьмите «Аудиторию» и перенесите перед «Финансами» только «Клиентов» и «Оценку»."
        config={{
          resolveDrag: (source) => {
            if (source.key === 'sales' && selection === 'plan')
              return ['salesPlan'];
            if (source.key === 'audience' && selection === 'edges')
              return ['clients', 'score'];
            return source.leafKeys;
          },
          resolveTarget: ({ item, candidate }) => {
            if (!candidate) return null;
            if (item.source.key === 'sales' && candidate.header.key !== 'costs')
              return null;
            return {
              ...candidate,
              indicator: item.source.kind === 'group' ? 'branch' : 'level',
            };
          },
        }}
      />
    ),
  };

const salesBranch: Column = { key: 'sales', name: 'Продажи', children: sales };
const costBranch: Column = { key: 'costs', name: 'Затраты', children: costs };
type Destination = 'money' | 'root' | 'activity';
function reportColumns(place: Destination): Column[] {
  return [
    {
      key: 'money',
      name: 'Финансы',
      children: place === 'money' ? [salesBranch, costBranch] : [costBranch],
    },
    ...(place === 'root' ? [salesBranch] : []),
    {
      key: 'audience',
      name: 'Аудитория',
      children: [
        {
          key: 'activity',
          name: 'Активность',
          children: [
            ...audience,
            ...(place === 'activity' ? [salesBranch] : []),
          ],
        },
      ],
    },
  ];
}

function ReportDemo({ headerOnly }: { headerOnly: boolean }) {
  const [place, setPlace] = useState<Destination>('money');
  const [pending, setPending] = useState<Destination>();
  const names = {
    money: 'вернуть в «Финансы»',
    root: 'поднять в корень перед «Аудиторией»',
    activity: 'вложить в «Активность»',
  };
  const columns = React.useMemo(() => reportColumns(place), [place]);
  return (
    <div style={{ font: '14px Arial, sans-serif', margin: 16 }}>
      <p>
        Тяните «Продажи» на «Аудиторию», чтобы поднять группу в корень, или
        внутрь «Активности», чтобы опустить на третий уровень. Для возврата
        наведите на «Финансы».
      </p>
      <p>
        {headerOnly
          ? 'Берём только заголовок. После подтверждения приложение перенесёт уровень и заново привяжет его дочерние показатели.'
          : 'Берём всю ветвь. Линия означает вставку перед группой, рамка — внутрь.'}
      </p>
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          containerStyle: { height: 410 },
          columnsControl: { enable: true },
          sidebarConfig: {
            customTabs: [
              {
                id: 'report',
                label: 'Отчёт',
                title: 'Отчёт',
                icon: <IconStar />,
                showInSidebar: true,
                content: (
                  <p>
                    Порядком управляет приложение. Вкладка «Столбцы» скрыта.
                  </p>
                ),
              },
            ],
          },
          headerDrag: {
            enabled: !pending,
            canDrag: (key) => key === 'sales',
            resolveDrag: (source) => (headerOnly ? 'header' : source.leafKeys),
            resolveTarget: ({ hover }) => {
              if (hover.key === 'audience' && place !== 'root')
                return { header: hover, side: 'before', indicator: 'branch' };
              if (
                (hover.key === 'activity' || hover.key === 'money') &&
                hover.key !== place
              )
                return { header: hover, side: 'inside' };
              return null;
            },
            onDrop: ({ target }) => {
              const key = target.header.key;
              if (key === 'audience') setPending('root');
              else if (key === 'activity' || key === 'money') setPending(key);
            },
          },
        }}
      />
      {pending && (
        <div
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          <span>«Продажи» — {names[pending]}?</span>
          <Button
            size="xs"
            onClick={() => {
              setPlace(pending);
              setPending(undefined);
            }}
          >
            Применить
          </Button>
          <Button
            size="xs"
            view="secondary"
            onClick={() => setPending(undefined)}
          >
            Отмена
          </Button>
        </div>
      )}
    </div>
  );
}
export const ExternalDrop: StoryObj<{ headerOnly: boolean }> = {
  name: 'Смена уровня с подтверждением',
  args: { headerOnly: false },
  render: (args) => <ReportDemo headerOnly={args.headerOnly} />,
};
