import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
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
import { expect, fireEvent, waitFor } from 'storybook/test';

import { PivotDemo } from './PivotDemo';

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
  data = rows,
}: {
  data?: typeof rows;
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
        rows={data}
        columnConfig={columns}
        tableConfig={{
          columnsControl: {
            enable: true,
            hiding: false,
            pinning: false,
            reorderingAside: false,
            reorderingHeader: config,
          },
          resizableColumn: true,
          containerStyle: { height: 410 },
        }}
      />
    </div>
  );
}

const rowCode = `import { TableCanvas } from '@daisforge/ui';

const rows = [{ city: 'Москва', team: 'Север', salesPlan: 125, salesFact: 134,
  costPlan: 80, costFact: 69, clients: 310, visits: 1260, score: 91 }];`;

const flatCode = `${rowCode}
const dimensions = [{key:'city',name:'Город'}, {key:'team',name:'Команда'}];
const sales = [{key:'salesPlan',name:'План продаж'}, {key:'salesFact',name:'Факт продаж'}];
const costs = [{key:'costPlan',name:'План затрат'}, {key:'costFact',name:'Факт затрат'}];`;

const groupCode = `${flatCode}
const audience = [{key:'clients',name:'Клиенты'}, {key:'visits',name:'Визиты'}, {key:'score',name:'Оценка'}];
const groups = [
  {key:'region',name:'Подразделение',children:dimensions},
  {key:'money',name:'Финансы',children:[
    {key:'sales',name:'Продажи',children:sales},
    {key:'costs',name:'Затраты',children:costs},
  ]},
  {key:'audience',name:'Аудитория',children:audience},
];`;

const periodsCode = `import React, { useState } from 'react';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${rowCode}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const periods = [
  { year: '2024', quarter: 'I кв.', key: 'salesPlan' },
  { year: '2024', quarter: 'II кв.', key: 'salesFact' },
  { year: '2025', quarter: 'I кв.', key: 'costPlan' },
  { year: '2025', quarter: 'II кв.', key: 'costFact' },
];`;

const previewCode = `import { ModalDF } from '@daisforge/ui';
import { useState } from 'react';
import { Canvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
import { IconStar } from '@daisforge/ui/icons';
${flatCode}
const customColumns: ColumnOrColumnGroupConfig<(typeof rows)[number]>[] = [
  { key: 'audience', name: 'Аудитория', children: [
      { key: 'region', name: 'Команда', children: dimensions },
      { key: 'activity', name: 'Активность', children: [
        {key:'clients',name:'Клиенты',width:165},
        {key:'visits',name:'Визиты',width:165},
        {key:'score',name:'Оценка',width:160,renderHeaderCell:({theme})=>(
          <Canvas.Container direction="row" alignItems="center" gap={4}>
            <Canvas.Icon icon={<IconStar />} color={theme.accentColor} size={16} />
            <Canvas.Text font={theme.headerFontStyle}>Оценка</Canvas.Text>
          </Canvas.Container>
        )},
      ]},
  ]},
  {key:'sales',name:'Продажи',children:sales},
];
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'PreviewDemo')}`;

const columnsSource = `${flatCode}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: { enable: true, reorderingHeader: { enable: true } },
      }}
    />
  );
}`;

export const Columns: StoryObj = {
  ...storySourceDoc({ code: columnsSource, previewSource: 'hidden' }),
  name: 'Отдельные колонки',
  render: () => (
    <Demo
      columns={flat}
      config={{ enable: true }}
      hint="Потяните за иконку слева от названия. Синяя линия показывает место вставки. Отпустите кнопку для переноса или нажмите Esc для отмены."
    />
  ),
};

const groupsSource = `${groupCode}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: { preview: 'branch', dimming: 0.6 },
        },
      }}
    />
  );
}`;

type GroupArgs = Pick<
  HeaderDragConfig,
  'preview' | 'indicator' | 'previewScale' | 'dimming' | 'startDelayMs'
>;

export const Groups: StoryObj<GroupArgs> = {
  ...storySourceDoc({ code: groupsSource, previewSource: 'hidden' }),
  name: 'Группы и уровни шапки',
  args: {
    preview: 'branch',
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

const rulesSource = `${flatCode}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs]}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            disabledKeys: ['city'],
            rules: {team: {after: ['costFact'], before: ['salesPlan']}},
          },
        },
      }}
    />
  );
}`;

export const Rules: StoryObj = {
  ...storySourceDoc({ code: rulesSource, previewSource: 'hidden' }),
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

const scrollSource = `${flatCode}
const audience = [{ key: 'clients', name: 'Клиенты' }, { key: 'visits', name: 'Визиты' }, { key: 'score', name: 'Оценка' }];

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={[...dimensions, ...sales, ...costs, ...audience].map(c => ({ ...c, width: 160 }))}
      tableConfig={{
        containerStyle: { height: 360, width: '480px' },
        columnsControl: {
          enable: true,
          reorderingHeader: { autoScroll: true },
        },
      }}
    />
  );
}`;

export const Scroll: StoryObj = {
  ...storySourceDoc({ code: scrollSource, previewSource: 'hidden' }),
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
  const renderTable = (withModalButton: boolean) => (
    <TableCanvas
      rows={rows}
      columnConfig={customColumns}
      tableConfig={{
        columnsControl: {
          enable: true,
          hiding: false,
          pinning: false,
          reorderingAside: false,
          reorderingHeader: { enable: true },
        },
        fullScreenEnabled: true,
        controlBlock: withModalButton
          ? {
              rightSideInner: [
                {
                  text: 'Открыть в модальном окне',
                  onClick: () => setOpened(true),
                },
              ],
            }
          : undefined,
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
      {renderTable(modal)}
      {modal && (
        <ModalDF opened={opened} onClose={() => setOpened(false)}>
          <ModalDF.Main>
            <ModalDF.Header title="Показатели аудитории" />
            <ModalDF.Content>
              <div style={{ width: 'min(570px, 70vw)' }}>
                {renderTable(false)}
              </div>
            </ModalDF.Content>
          </ModalDF.Main>
        </ModalDF>
      )}
    </div>
  );
}

const fullPreviewSource = `${previewCode}
export function Example(){ return <PreviewDemo />; }`;

export const FullPreview: StoryObj = {
  ...storySourceDoc({ code: fullPreviewSource, previewSource: 'hidden' }),
  name: 'Широкая группа и свой заголовок',
  render: () => <PreviewDemo />,
};

const modalPreviewSource = `${previewCode}
export function Example(){ return <PreviewDemo modal />; }`;

export const ModalPreview: StoryObj = {
  ...storySourceDoc({ code: modalPreviewSource, previewSource: 'hidden' }),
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
          sidebarConfig: {
            defaultOpen: true,
            defaultTabs: [{ id: 'tableSettings', showInSidebar: false }],
          },
          columnsControl: {
            enable: true,
            applyMode: confirm ? 'confirm' : 'instant',
            reorderingHeader: {
              disabledKeys: ['city'],
              rules: { team: { before: ['salesPlan'], after: ['costFact'] } },
              onMove: ({ origin, nextOrder }) =>
                setLast(
                  `${origin === 'header' ? 'Шапка' : 'Панель'} · ${nextOrder.join(
                    ' → ',
                  )}`,
                ),
            },
          },
        }}
      />
    </div>
  );
}

const sidebarSource = `import { Button } from '@daisforge/ui';
import { useState } from 'react';
${groupCode}
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'SharedOrder')}
export function Example(){ return <SharedOrder />; }`;

export const Sidebar: StoryObj<{ confirm: boolean }> = {
  ...storySourceDoc({ code: sidebarSource, previewSource: 'hidden' }),
  name: 'Общий порядок с правой панелью',
  args: { confirm: false },
  play: async ({ canvasElement, viewMode }) => {
    if (viewMode !== 'story') return;
    const [target, source] = await waitFor(() => {
      const rows = canvasElement.querySelectorAll<HTMLElement>('.drag-item');
      if (!rows[0] || !rows[2]) throw new Error('Список столбцов не готов');
      return [rows[0], rows[2]] as const;
    });
    const dataTransfer = new DataTransfer();
    const top = target.getBoundingClientRect().top;
    try {
      fireEvent.dragStart(source, { dataTransfer });
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });
      fireEvent.dragOver(target, { dataTransfer });
      await waitFor(async () => {
        const line = getComputedStyle(target, '::after');
        await expect(line.height).toBe('2px');
        // Первая строка вплотную к краю скролла. Отрицательный top обрежет линию.
        await expect(parseFloat(line.top)).toBeGreaterThanOrEqual(0);
        await expect(target.getBoundingClientRect().top).toBe(top);
      });
    } finally {
      fireEvent.dragEnd(source, { dataTransfer });
    }
  },
  render: (args) => (
    <SharedOrder key={String(args.confirm)} confirm={args.confirm} />
  ),
};

const partialGroupSource = `${groupCode}

export function Example() {
  return (
    <TableCanvas
      rows={rows}
      columnConfig={groups}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            resolveDrag: source => source.key === 'sales'
              ? {leafKeys:['salesPlan']} : {},
            resolveTarget: ({item, candidate}) =>
              item.source.key === 'sales' && candidate?.header.key !== 'costs'
                ? null : candidate,
          },
        },
      }}
    />
  );
}`;

export const PartialGroup: StoryObj<{ selection: 'plan' | 'both' | 'edges' }> =
  {
    ...storySourceDoc({ code: partialGroupSource, previewSource: 'hidden' }),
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
              return { leafKeys: ['salesPlan'] };
            if (source.key === 'audience' && selection === 'edges')
              return { leafKeys: ['clients', 'score'] };
            return { leafKeys: source.leafKeys };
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
          : 'Берём всю ветвь. Вертикальная линия — перед группой, горизонтальная — внутрь.'}
      </p>
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          containerStyle: { height: 410 },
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
          columnsControl: {
            enable: true,
            reorderingHeader: {
              enable: !pending,
              canDrag: (key) => key === 'sales',
              resolveDrag: (source) =>
                headerOnly ? 'header' : { leafKeys: source.leafKeys },
              resolveTarget: ({ hit: { header: hover } }) => {
                if (!hover) return null;
                if (hover.key === 'audience' && place !== 'root')
                  // При подъёме из «Активности» опора сама содержит «Продажи».
                  // Это изменение дерева, обычная вставка в свой блок закрыта.
                  return {
                    kind: 'custom',
                    action: 'liftToRoot',
                    anchor: hover.key,
                    line: { edge: 'left', span: 'branch' },
                  };
                if (
                  (hover.key === 'activity' || hover.key === 'money') &&
                  hover.key !== place
                )
                  return { kind: 'header', header: hover, side: 'inside' };
                return null;
              },
              onDrop: ({ target }) => {
                if (target.kind === 'custom') {
                  if (target.action === 'liftToRoot') setPending('root');
                  return;
                }
                if (target.kind === 'outside') return;
                const key = target.header.key;
                if (key === 'activity' || key === 'money') setPending(key);
              },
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
const externalDropSource = `import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import { IconStar } from '@daisforge/ui/icons';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${groupCode}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
const salesBranch: Column = { key: 'sales', name: 'Продажи', children: sales };
const costBranch: Column = { key: 'costs', name: 'Затраты', children: costs };
type Destination = 'money' | 'root' | 'activity';
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'reportColumns')}
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'ReportDemo')}
export function Example(){ return <ReportDemo headerOnly={false} />; }`;

export const ExternalDrop: StoryObj<{ headerOnly: boolean }> = {
  ...storySourceDoc({ code: externalDropSource, previewSource: 'hidden' }),
  name: 'Смена уровня с подтверждением',
  args: { headerOnly: false },
  render: (args) => <ReportDemo headerOnly={args.headerOnly} />,
};

const tribeRows = rows.map((row, i) => ({
  ...row,
  city: `TRB-${i + 1}`,
  team: row.city,
}));

const linkedColumnsSource = `${flatCode}
const tribeRows = rows.map(row => ({ ...row, city: 'TRB-1', team: row.city }));

const columns = [
  { key: 'tribe', name: 'Трайб', children: [
    { key: 'city', name: 'Ключ' },
    { key: 'team', name: 'Текст' },
  ] },
  ...sales, ...costs,
];

export function Example() {
  return (
    <TableCanvas
      rows={tribeRows}
      columnConfig={columns}
      tableConfig={{
        containerStyle: { height: 360, width: '100%' },
        columnsControl: {
          enable: true,
          reorderingHeader: {
            linkedColumns: [['city','team'], ['salesPlan','salesFact']],
          },
        },
      }}
    />
  );
}`;

export const LinkedColumns: StoryObj = {
  ...storySourceDoc({ code: linkedColumnsSource, previewSource: 'hidden' }),
  name: 'Связанные колонки',
  render: () => (
    <Demo
      data={tribeRows}
      columns={[
        {
          key: 'tribe',
          name: 'Трайб',
          children: [
            { ...dimensions[0], key: 'city', name: 'Ключ' },
            { ...dimensions[1], key: 'team', name: 'Текст' },
          ],
        },
        ...sales,
        ...costs,
      ]}
      config={{
        linkedColumns: [
          ['city', 'team'],
          ['salesPlan', 'salesFact'],
        ],
      }}
      hint="Возьмите «Ключ», «Текст» или «Трайб». Они переместятся вместе. «План продаж» и «Факт продаж» тоже связаны, хотя общего заголовка у них нет. Попробуйте вставить «План затрат» между ними."
    />
  ),
};

const periods = [
  { year: '2024', quarter: 'I кв.', key: 'salesPlan' },
  { year: '2024', quarter: 'II кв.', key: 'salesFact' },
  { year: '2025', quarter: 'I кв.', key: 'costPlan' },
  { year: '2025', quarter: 'II кв.', key: 'costFact' },
];

function periodColumns(yearFirst: boolean) {
  const upper = yearFirst ? 'year' : 'quarter';
  const lower = yearFirst ? 'quarter' : 'year';
  const upperKeys = ['upper0', 'upper1'];
  const lowerKeys = periods.map((_, i) => `lower${i}`);
  const columns: Column[] = [
    {
      key: upper,
      name: yearFirst ? 'Год' : 'Квартал',
      children: [
        {
          key: lower,
          name: yearFirst ? 'Квартал' : 'Год',
          children: [{ key: 'city', name: 'Город', width: 200 }],
        },
      ],
    },
    ...Array.from(new Set(periods.map((p) => p[upper]))).map((name, i) => ({
      key: `upper${i}`,
      name,
      children: periods
        .filter((p) => p[upper] === name)
        .map((p, j) => ({
          key: `lower${2 * i + j}`,
          name: p[lower],
          children: [{ key: p.key, name: 'Выручка', width: 170 }],
        })),
    })),
  ];
  return {
    columns,
    levels: [
      { key: upper, values: upperKeys },
      { key: lower, values: lowerKeys },
    ],
  };
}

function LevelsDemo() {
  const [yearFirst, setYearFirst] = useState(true);
  const { columns, levels } = React.useMemo(
    () => periodColumns(yearFirst),
    [yearFirst],
  );
  return (
    <div style={{ margin: 16, font: '14px Arial, sans-serif' }}>
      <p>
        Потяните «Год» под «Квартал» или нижний уровень над верхним. Наводить
        можно и на значения справа. Полоса приглушается целиком, в превью
        остаётся только подпись.
      </p>
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          containerStyle: { height: 410 },
          columnsControl: {
            enable: true,
            hiding: false,
            pinning: false,
            reorderingAside: false,
            reorderingHeader: {
              canDrag: (key) => levels.some((level) => level.key === key),
              resolveDrag: (source) => {
                const level = levels.find((l) => l.key === source.key);
                if (!level) return null;
                return {
                  preview: 'header',
                  dimmed: [
                    {
                      from: source.key,
                      to: level.values.at(-1) ?? source.key,
                      scope: 'level',
                    },
                  ],
                };
              },
              resolveTarget: ({ hit: { header: hover }, item, pointer }) => {
                if (!hover) return null;
                const index = levels.findIndex(
                  (l) => l.key === hover.key || l.values.includes(hover.key),
                );
                const level = levels[index];
                if (!level || level.key === item.source.key) return null;
                const before = pointer.yRatio < 0.5;
                if (before !== (index === 0)) return null;
                return {
                  kind: 'custom',
                  action: before ? 'beforeLevel' : 'afterLevel',
                  anchor: level.key,
                  line: {
                    edge: before ? 'top' : 'bottom',
                    span: {
                      from: level.values[0] ?? level.key,
                      to: level.values.at(-1) ?? level.key,
                    },
                  },
                };
              },
              onDrop: ({ target }) => {
                if (target.kind === 'custom') setYearFirst((value) => !value);
              },
            },
          },
        }}
      />
    </div>
  );
}

const horizontalLevelsSource = `${periodsCode}
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'periodColumns')}
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'LevelsDemo')}
export default LevelsDemo;`;

export const HorizontalLevels: StoryObj = {
  ...storySourceDoc({ code: horizontalLevelsSource, previewSource: 'hidden' }),
  name: 'Горизонтальные связи и смена уровней',
  play: async ({ canvasElement, viewMode }) => {
    if (viewMode !== 'story') return;
    const canvas = await waitFor(() => {
      const el = canvasElement.querySelector<HTMLCanvasElement>(
        '[data-testid="data-grid-canvas"]',
      );
      if (!el || el.getBoundingClientRect().width < 1)
        throw new Error('Таблица не готова');
      return el;
    });
    const box = canvas.getBoundingClientRect();
    const pointer = {
      pointerType: 'mouse',
      pointerId: 1,
      button: 0,
      buttons: 1,
    };
    // Ручка верхнего ряда и нижняя половина второго ряда. На этом стенде
    // каждая строка шапки занимает 33 px, подпись уровня — 200 px.
    const from = { ...pointer, clientX: box.left + 27, clientY: box.top + 16 };
    const to = { ...pointer, clientX: box.left + 110, clientY: box.top + 59 };
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
    try {
      fireEvent.pointerDown(canvas, from);
      fireEvent.pointerMove(canvas, to);
      await waitFor(async () => {
        const rect = (name: string) =>
          canvasElement
            .querySelector(`[data-header-drag="${name}"]`)
            ?.getBoundingClientRect();
        await expect(rect('indicator')?.height).toBe(2);
        await expect(rect('source')?.height).toBe(33);
        await expect(rect('source')?.width).toBeGreaterThan(200);
        await expect(
          canvas.ownerDocument
            .querySelector('[data-header-drag="preview"]')
            ?.getBoundingClientRect().width,
        ).toBe(170);
      });
    } finally {
      fireEvent.keyDown(canvas, { key: 'Escape' });
      fireEvent.pointerUp(canvas, { ...to, buttons: 0 });
    }
    await expect(canvasElement.querySelector('[data-header-drag]')).toBeNull();
  },
  render: () => <LevelsDemo />,
};

const yearColumn = { key: 'score', name: 'Год', width: 160 };
const revenue = periods.map((p) => ({
  key: p.key,
  name: `${p.quarter} ${p.year}`,
  width: 155,
}));
const flatPeriods: Column[] = [yearColumn, ...revenue];
const groupedPeriods: Column[] = [
  { key: 'year', name: 'Год', children: revenue },
];
const annualRows = rows.map((row, i) => ({ ...row, score: 2024 + (i % 2) }));

function EdgeDemo() {
  const [grouped, setGrouped] = useState(false);
  return (
    <div style={{ margin: 16, font: '14px Arial, sans-serif' }}>
      <p>
        {grouped
          ? 'Чтобы вернуть «Год» в первый столбец, перетащите его к левому краю шапки.'
          : 'Потяните «Год» к верхнему краю шапки. Новый уровень появится только после отпускания.'}
      </p>
      <TableCanvas
        rows={annualRows}
        columnConfig={grouped ? groupedPeriods : flatPeriods}
        tableConfig={{
          containerStyle: { height: 410 },
          columnsControl: {
            enable: true,
            hiding: false,
            pinning: false,
            reorderingAside: false,
            reorderingHeader: {
              canDrag: (key) => key === (grouped ? 'year' : 'score'),
              preview: 'header',
              resolveTarget: ({ hit }) => {
                if (grouped && hit.edges.includes('left'))
                  return {
                    kind: 'custom',
                    action: 'flatten',
                    anchor: 'salesPlan',
                    line: { edge: 'left', span: 'cell' },
                  };
                if (!grouped && hit.edges.includes('top'))
                  return {
                    kind: 'custom',
                    action: 'createLevel',
                    line: { edge: 'top', span: 'table' },
                  };
                return null;
              },
              onDrop: ({ target }) => {
                if (target.kind === 'custom')
                  setGrouped(target.action === 'createLevel');
              },
            },
          },
        }}
      />
    </div>
  );
}

const emptyLevelSource = `${periodsCode}
const revenue = periods.map(p => ({key:p.key,name:p.quarter + ' ' + p.year,width:155}));
const flatPeriods:Column[] = [{key:'score',name:'Год',width:160},...revenue];
const groupedPeriods:Column[] = [{key:'year',name:'Год',children:revenue}];
const annualRows = rows.map(row=>({...row,score:2024}));
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'EdgeDemo')}
export default EdgeDemo;`;

export const EmptyLevel: StoryObj = {
  ...storySourceDoc({ code: emptyLevelSource, previewSource: 'hidden' }),
  name: 'Первый уровень у верхнего края',
  render: () => <EdgeDemo />,
};

function AttributeDemo({ hideGroup = false }: { hideGroup?: boolean } = {}) {
  const [place, setPlace] = useState<'inside' | 'after' | 'hidden'>('inside');
  const [message, setMessage] = useState(
    'Возьмите «Команду» и перенесите её к «Плану». Для возврата наведите на «Регион».',
  );
  const columns = React.useMemo<Column[]>(() => {
    const city = { key: 'city', name: 'Город', width: 180 };
    const team = { key: 'team', name: 'Команда', width: 180 };
    if (hideGroup && place === 'hidden')
      return [
        { key: 'salesPlan', name: 'План', width: 200 },
        { key: 'score', name: 'Оценка', width: 200 },
      ];
    return [
      {
        key: 'region',
        name: 'Регион',
        children: place === 'inside' ? [city, team] : [city],
      },
      { key: 'salesPlan', name: 'План', width: 200 },
      ...(place === 'after' ? [team] : []),
      { key: 'score', name: 'Оценка', width: 200 },
    ];
  }, [place, hideGroup]);
  return (
    <div style={{ margin: 16, font: '14px Arial, sans-serif' }}>
      {hideGroup ? (
        <p>
          Вынесите «Регион» за границу таблицы. В превью появятся глаз и счётчик
          двух колонок.
        </p>
      ) : (
        <p>
          Над «Оценкой» перенос запрещён. Потяните «Команду» за пределы таблицы,
          чтобы скрыть её. Для управления с клавиатуры нажмите Alt + M в
          таблице.
        </p>
      )}
      <p role="status">
        {hideGroup && place === 'inside'
          ? 'Ведите группу за ручку в верхнем ряду.'
          : message}
      </p>
      {place === 'hidden' && (
        <Button
          size="s"
          onClick={() => {
            setPlace('inside');
            setMessage(
              hideGroup
                ? '«Регион» возвращён.'
                : '«Команда» возвращена в «Регион».',
            );
          }}
        >
          {hideGroup ? 'Вернуть группу' : 'Вернуть колонку'}
        </Button>
      )}
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          containerStyle: { height: 410 },
          columnsControl: {
            enable: true,
            hiding: false,
            pinning: false,
            reorderingAside: false,
            reorderingHeader: {
              canDrag: (key) => key === (hideGroup ? 'region' : 'team'),
              resolveTarget: ({ hit }) => {
                const hover = hit.header;
                if (hit.kind === 'outside')
                  return {
                    kind: 'outside',
                    action: 'hide',
                    label: hideGroup ? 'Скрыть «Регион»' : 'Скрыть «Команду»',
                  };
                if (hideGroup) return null;
                if (hover?.key === 'score')
                  return {
                    kind: 'reject',
                    reason: 'К «Оценке» нельзя присоединять атрибуты.',
                  };
                if (place === 'inside' && hover?.key === 'salesPlan')
                  return {
                    kind: 'custom',
                    action: 'detach',
                    anchor: hover.key,
                    line: { edge: 'right', span: 'cell' },
                  };
                if (place === 'after' && hover?.key === 'region')
                  return { kind: 'header', header: hover, side: 'inside' };
                return null;
              },
              onReject: ({ reason }) => setMessage(reason),
              onDrop: ({ target }) => {
                if (target.kind === 'outside') {
                  setPlace('hidden');
                  setMessage(
                    hideGroup ? '«Регион» скрыт.' : '«Команда» скрыта.',
                  );
                } else if (target.kind === 'custom') {
                  setPlace('after');
                  setMessage(
                    '«Команда» теперь самостоятельная колонка. Перенесите её на «Регион».',
                  );
                } else {
                  setPlace('inside');
                  setMessage('«Команда» возвращена в «Регион».');
                }
              },
            },
          },
        }}
      />
    </div>
  );
}

const attributeCode = `import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import type { ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${rowCode}
type Column = ColumnOrColumnGroupConfig<(typeof rows)[number]>;
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'AttributeDemo')}
export default AttributeDemo;`;

export const Attribute: StoryObj<{ hideGroup: boolean }> = {
  args: { hideGroup: false },
  argTypes: { hideGroup: { name: 'Скрывать группу', control: 'boolean' } },
  ...storySourceDoc({ code: attributeCode, previewSource: 'hidden' }),
  name: 'Отделение, отказ и скрытие за краем',
  render: ({ hideGroup }) => (
    <AttributeDemo key={String(hideGroup)} hideGroup={hideGroup} />
  ),
};

const pivotCode = `import React, { useState } from 'react';
import { Button } from '@daisforge/ui';
import { TableCanvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/PivotDemo.tsx', 'PivotDemo')}
export function Example(){return <PivotDemo />;}`;

export const PivotReport: StoryObj = {
  ...storySourceDoc({ code: pivotCode, previewSource: 'hidden' }),
  name: 'Сводный отчёт с шестью рядами шапки',
  render: () => <PivotDemo />,
};

function StressDemo({
  count,
  enabled,
  singleGroup = false,
}: {
  count: number;
  enabled: boolean;
  singleGroup?: boolean;
}) {
  const size = Math.max(16, Math.min(10000, Math.floor(count)));
  const data = React.useMemo(() => {
    const columns: ColumnOrColumnGroupConfig<Record<string, number>>[] = [];
    const row: Record<string, number> = {};
    for (let i = 0; i < size; i++) {
      const key = `c${i}`;
      row[key] = i + 1;
      const leaf = { key, name: `Значение ${i + 1}`, width: 145 };
      if (singleGroup) {
        columns.push({ ...leaf, width: 150 });
        continue;
      }
      const children =
        i % 3 === 0
          ? [{ key: `nested${i}`, name: `Детали ${i + 1}`, children: [leaf] }]
          : [leaf];
      columns.push({ key: `group${i}`, name: `Группа ${i + 1}`, children });
    }
    return {
      columns: singleGroup
        ? [{ key: 'all', name: 'Показатели', children: columns }]
        : columns,
      rows: Array.from({ length: 40 }, (_, id) => ({ ...row, id })),
    };
  }, [size, singleGroup]);
  return (
    <div style={{ margin: 16, font: '14px Arial, sans-serif' }}>
      <p
        data-benchmark-size={size}
        data-benchmark-enabled={String(enabled)}
        data-benchmark-single={String(singleGroup)}
      >
        Колонок — {size}. Перенос {enabled ? 'включён' : 'выключен'}. Задайте
        число колонок в Controls.{' '}
        {singleGroup && 'Все колонки входят в группу «Показатели».'}
      </p>
      <TableCanvas
        rows={data.rows}
        columnConfig={data.columns}
        tableConfig={{
          containerStyle: { height: 500 },
          columnsControl: enabled
            ? {
                enable: true,
                hiding: false,
                pinning: false,
                reorderingAside: false,
                reorderingHeader: { enable: true },
              }
            : undefined,
        }}
      />
    </div>
  );
}

const stressCode = `import React from 'react';
import { TableCanvas, type ColumnOrColumnGroupConfig } from '@daisforge/ui/components/TableCanvas';
${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.HeaderDrag/TableCanvas.headerDrag.stories.tsx', 'StressDemo')}
export function Example(){return <StressDemo count={100} enabled />;}`;

export const Stress: StoryObj<{
  count: number;
  enabled: boolean;
  singleGroup: boolean;
}> = {
  ...storySourceDoc({ code: stressCode, previewSource: 'hidden' }),
  name: 'Широкая таблица и нагрузка',
  args: { count: 100, enabled: true, singleGroup: false },
  argTypes: {
    singleGroup: { name: 'Одна широкая группа', control: 'boolean' },
    count: { control: { type: 'number', min: 16, max: 10000, step: 100 } },
  },
  render: (args) => <StressDemo {...args} />,
};
