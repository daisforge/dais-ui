import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { KpiCard, type KpiCardProps } from '@ui-kit/components/KpiCard';
import { useId, useRef } from 'react';

type KpiKind = 'number' | 'delta' | 'spark' | 'progress';

function getKpiDemos(kind: KpiKind) {
  const months = [
    'янв',
    'фев',
    'мар',
    'апр',
    'май',
    'июн',
    'июл',
    'авг',
    'сен',
    'окт',
    'ноя',
  ];
  const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52];
  const supportRequests = [78, 82, 81, 87, 85, 89, 87, 91, 94, 89, 96];

  // Демонстрация рассчитывает темп на дату отчёта, чтобы он не менялся день ото дня.
  const reportDate = Date.parse('2026-11-25');
  const kpiLinearPace = (start: string, end: string) =>
    (reportDate - Date.parse(start)) / (Date.parse(end) - Date.parse(start));

  // Родственные показатели используют одно семейство цветов. Расходы окрашиваются по смыслу изменения.
  const original: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Плановая численность',
      subtitle: 'на 01.01.2027',
      value: 1318,
      unit: 'ПШЕ',
      note: '14 подразделений',
      accent: 'orchid',
      period: 'Месяц',
    },
    delta: {
      title: 'Финансовый эффект',
      subtitle: 'Заявка, план 2026',
      value: 740,
      unit: 'млн ₽',
      compare: { base: 650, label: 'к БП 2026' },
      better: 'up',
      accent: 'blue',
      period: 'Месяц',
    },
    spark: {
      title: 'Расходы на ИТ',
      subtitle: 'Ноябрь 2026',
      value: 52,
      unit: 'млн ₽',
      compare: { base: 55, label: 'к октябрю' },
      better: 'down',
      series: expenses.map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: 'Месяц',
    },
    progress: {
      title: 'Подтверждённый эффект',
      subtitle: 'Заявка, план 2026',
      value: 650,
      unit: 'млн ₽',
      plan: 700,
      expected: kpiLinearPace('2026-01-01', '2026-12-31'),
      accent: 'electric-blue',
      period: 'Месяц',
    },
  };

  const alternate: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Доля автоответов',
      subtitle: 'Ноябрь 2026',
      value: 78.4,
      unit: '%',
      digits: 1,
      note: 'По обращениям в поддержку',
      accent: 'orchid',
      period: 'Месяц',
    },
    delta: {
      title: 'Доступность сервисов',
      subtitle: 'Ноябрь 2026',
      value: 99.3,
      unit: '%',
      digits: 1,
      compare: { base: 99.8, label: 'к октябрю' },
      better: 'up',
      accent: 'blue',
      period: 'Месяц',
    },
    spark: {
      title: 'Заявки в поддержку',
      subtitle: 'Ноябрь 2026',
      value: 96,
      unit: 'шт.',
      compare: { base: 89, label: 'к октябрю' },
      better: 'down',
      series: supportRequests.map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: 'Месяц',
    },
    progress: {
      title: 'Обновление терминалов',
      subtitle: 'План на IV квартал',
      value: 164,
      plan: 400,
      expected: kpiLinearPace('2026-10-01', '2026-12-31'),
      accent: 'electric-blue',
      period: 'Квартал',
    },
  };
  return { original: original[kind], alternate: alternate[kind] };
}

type KpiStoryArgs = Pick<
  KpiCardProps,
  'cardRadius' | 'glow' | 'pointGlow' | 'fill' | 'noChart' | 'sparkShape'
> & {
  dataset?: 'original' | 'alternate';
  showExpected?: boolean;
};

const meta: Meta<KpiStoryArgs & KpiCardProps> = {
  title: 'Графики/Карточки/KpiCard',
  component: KpiCard,
  tags: ['!autodocs'],
  parameters: {
    controls: {
      include: [
        'dataset',
        'cardRadius',
        'glow',
        'noChart',
        'sparkShape',
        'fill',
        'pointGlow',
        'showExpected',
      ],
    },
  },
  args: {
    dataset: 'original',
    cardRadius: 20,
    glow: 0.35,
  },
  argTypes: {
    cardRadius: {
      name: 'Скругление карточки, px',
      control: { type: 'range', min: 8, max: 28, step: 1 },
    },
    glow: {
      name: 'Свечение',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
  },
};

export default meta;

type Story = StoryObj<KpiStoryArgs>;

function StoryCards({
  kind,
  dataset = 'original',
  showExpected = true,
  ...appearance
}: KpiStoryArgs & { kind: KpiKind }) {
  const { expected, ...demo } = getKpiDemos(kind)[dataset];
  const report = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onOpen = () => report.current?.showModal();
  const props = {
    ...demo,
    ...appearance,
    expected: showExpected ? expected : undefined,
    onOpen,
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'start',
        }}
      >
        <KpiCard {...props} size="xs" />
        <KpiCard {...props} size="s" />
      </div>
      <dialog ref={report} aria-labelledby={titleId}>
        <h2 id={titleId}>{demo.title}</h2>
        <p>{demo.subtitle}</p>
        <p>
          {demo.value} {demo.unit}
        </p>
        <button type="button" onClick={() => report.current?.close()}>
          Закрыть отчёт
        </button>
      </dialog>
    </>
  );
}

// Генератор метаданных читает вызовы getFuncAsString без завершающей запятой.
// prettier-ignore
const exampleCode = `import { KpiCard, type KpiCardProps } from '@daisforge/ui';
import { useId, useRef } from 'react';

type KpiKind = 'number' | 'delta' | 'spark' | 'progress';
type KpiStoryArgs = Pick<KpiCardProps, 'cardRadius' | 'glow' | 'pointGlow' | 'fill' | 'noChart' | 'sparkShape'> & {
  dataset?: 'original' | 'alternate';
  showExpected?: boolean;
};

${getFuncAsString(
  'packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx',
  'getKpiDemos'
)}

${getFuncAsString(
  'packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx',
  'StoryCards'
)}

<StoryCards kind="number" dataset="original" />;
<StoryCards kind="delta" dataset="original" noChart="bars" />;
<StoryCards kind="spark" dataset="original" sparkShape="line" />;
<StoryCards kind="progress" dataset="original" showExpected />;
`;

function datasetOptions(kind: KpiKind) {
  const { original, alternate } = getKpiDemos(kind);

  return {
    name: 'Данные',
    options: ['original', 'alternate'],
    control: {
      type: 'inline-radio',
      labels: { original: original.title, alternate: alternate.title },
    },
  } as const;
}

export const Number: Story = {
  name: 'Одно число',
  ...storySourceDoc({ code: exampleCode }),
  args: { noChart: 'plain' },
  argTypes: {
    dataset: datasetOptions('number'),
    noChart: {
      name: 'Число в S',
      options: ['plain', 'big'],
      control: {
        type: 'inline-radio',
        labels: { plain: 'Обычное', big: 'Крупное' },
      },
    },
  },
  render: (args) => <StoryCards {...args} kind="number" />,
};

export const Delta: Story = {
  name: 'Изменение показателя',
  ...storySourceDoc({ code: exampleCode }),
  args: { noChart: 'plain' },
  argTypes: {
    dataset: datasetOptions('delta'),
    noChart: {
      name: 'Сравнение в S',
      options: ['plain', 'bars', 'delta'],
      control: {
        type: 'inline-radio',
        labels: {
          plain: 'Изменение в подписи',
          bars: 'Было и стало',
          delta: 'Изменение крупно',
        },
      },
    },
  },
  render: (args) => <StoryCards {...args} kind="delta" />,
};

export const Spark: Story = {
  name: 'Показатель с мини-графиком',
  ...storySourceDoc({ code: exampleCode }),
  args: { fill: 0.15, pointGlow: 0.15, sparkShape: 'line' },
  argTypes: {
    dataset: datasetOptions('spark'),
    sparkShape: {
      name: 'Мини-график в XS',
      options: ['line', 'dots', 'columns'],
      control: {
        type: 'inline-radio',
        labels: { line: 'Линия', dots: 'Точки', columns: 'Столбики' },
      },
    },
    fill: {
      name: 'Заливка под линией',
      control: { type: 'range', min: 0, max: 0.8, step: 0.05 },
    },
    pointGlow: {
      name: 'Свечение точки в S',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
  },
  render: (args) => <StoryCards {...args} kind="spark" />,
};

export const Progress: Story = {
  name: 'Выполнение плана',
  ...storySourceDoc({ code: exampleCode }),
  args: { showExpected: true },
  argTypes: {
    dataset: datasetOptions('progress'),
    showExpected: { name: 'Отметка планового темпа', control: 'boolean' },
  },
  render: (args) => <StoryCards {...args} kind="progress" />,
};
