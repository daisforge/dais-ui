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
