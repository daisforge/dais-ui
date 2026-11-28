import type { Meta, StoryObj } from '@storybook/react';
import { DocPair } from '../../kit/DocPair';
import {
  ChartCell,
  ChartRow,
  ChartStage,
  ThemeBox,
  chartPageParameters,
  stageStoryParameters,
  rangeArg,
  segmentArg,
  selectArg,
  stageThemeArg,
  type StageTheme,
} from '../kit/ChartStage';
import { KpiCard, kpiUnits, type KpiAccent, type KpiCardProps, type KpiVariant } from '../lab/kpi';
import type { ThemeName } from '../lab/theme';
import { RUB, dataLabels, demos, kindLabels, withData, type DataMode, type Kind } from './demos';

/*
 * Живые примеры страницы «Карточка с числом». Данные и вид как в разделе «Карточки» лаборатории
 * графиков (ветка chart-cards, коммит e50f761): те же четыре примера, тот же набор на рабочем столе.
 * Данные примеров в demos.ts, числа вымышленные.
 */

const meta: Meta = {
  title: 'Графики/Карточка с числом',
  tags: ['!autodocs', '!dev'],
  parameters: chartPageParameters,
};

export default meta;

type Story = StoryObj;

const variantLabels: Record<KpiVariant, string> = {
  trend: 'Крупный тренд',
  compact: 'Компактная',
};

const accentLabels: Record<'auto' | KpiAccent, string> = {
  auto: 'Как в примере',
  blue: 'blue, синий',
  'electric-blue': 'electric-blue, электрик',
  malachite: 'malachite, малахит',
  arctic: 'arctic, арктика',
  green: 'green, зелёный',
  spring: 'spring, весенний',
  yellow: 'yellow, жёлтый',
  orange: 'orange, оранжевый',
  red: 'red, красный',
  pink: 'pink, розовый',
  fuchsia: 'fuchsia, фуксия',
  orchid: 'orchid, орхидея',
  gray: 'gray, серый',
};

type Tone = 'auto' | 'on' | 'off';

interface PlaygroundArgs {
  kind: Kind;
  data: DataMode;
  variant: KpiVariant;
  title: string;
  value?: number;
  accent: 'auto' | KpiAccent;
  toneColor: Tone;
  sparkShape: 'line' | 'dots' | 'columns';
  glow: number;
  buttonGlow: number;
  pointGlow: number;
  fill: number;
  radius: number;
  width: number;
  motion: boolean;
  theme: StageTheme;
}

function playgroundProps(a: PlaygroundArgs, theme: ThemeName): KpiCardProps {
  const d = withData(demos[a.kind], a.data);
  return {
    ...d,
    theme,
    variant: a.variant,
    title: a.title || d.title,
    value: a.data === 'none' ? null : (a.value ?? d.value),
    accent: a.accent === 'auto' ? d.accent : a.accent,
    toneColor: a.toneColor === 'auto' ? d.toneColor : a.toneColor === 'on',
    sparkShape: a.sparkShape,
    glow: a.glow,
    buttonGlow: a.buttonGlow,
    pointGlow: a.pointGlow,
    fill: a.fill,
    radius: a.radius,
    width: a.width,
    motion: a.motion,
  };
}

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Живая настройка',
  parameters: stageStoryParameters,
  args: {
    kind: 'spark',
    data: 'full',
    variant: 'trend',
    title: '',
    value: undefined,
    accent: 'auto',
    toneColor: 'auto',
    sparkShape: 'line',
    glow: 0.35,
    buttonGlow: 0.6,
    pointGlow: 0.15,
    fill: 0.15,
    radius: 20,
    width: 250,
    motion: false,
    theme: 'both',
  },
  argTypes: {
    kind: segmentArg('Наполнение', kindLabels, 'Пример данных: что внутри карточки решают поля plan, series и compare', 'Пример'),
    data: segmentArg('Данные', dataLabels, 'Сколько данных пришло: ряд за два месяца и план без темпа, только число или значения нет', 'Пример'),
    title: {
      name: 'title',
      description: 'Заголовок. Пусто: заголовок примера',
      control: 'text',
      table: { category: 'Пример' },
    },
    value: {
      name: 'value',
      description: 'Главное число. Пусто: число примера',
      control: 'number',
      table: { category: 'Пример' },
    },
    variant: segmentArg('variant', variantLabels, 'Вид карточки: крупный тренд в слот 250 на 250 px, компактная в полслота', 'Вид'),
    sparkShape: segmentArg(
      'sparkShape',
      { line: 'line, линия', dots: 'dots, точки', columns: 'columns, столбики' },
      'Спарклайн в компактной карточке. В крупной всегда линия с заливкой',
      'Вид',
    ),
    width: rangeArg('width', 250, 510, 10, 'Ширина карточки, px', 'Вид'),
    accent: selectArg('accent', accentLabels, 'Цвет карточки из группы data', 'Цвет'),
    toneColor: segmentArg<Tone>(
      'toneColor',
      { auto: 'Как в примере', on: 'Вкл', off: 'Выкл' },
      'Цвет линии, точек и кнопки по смыслу: хорошо зелёный, внимание оранжевый, плохо красный',
      'Цвет',
    ),
    glow: rangeArg('glow', 0, 1, 0.05, 'Свечение карточки, линии и точек', 'Стиль'),
    buttonGlow: rangeArg('buttonGlow', 0, 1, 0.05, 'Свечение под кнопкой крупной карточки', 'Стиль'),
    pointGlow: rangeArg('pointGlow', 0, 1, 0.05, 'Свечение последней точки спарклайна в крупной карточке', 'Стиль'),
    fill: rangeArg('fill', 0, 0.8, 0.05, 'Заливка под линией спарклайна', 'Стиль'),
    radius: rangeArg('radius', 8, 28, 4, 'Скругление карточки, px. Шкала SDDS: 8, 12, 16, 20, 24', 'Стиль'),
    motion: {
      name: 'motion',
      description: 'Анимация появления: число считает от нуля, спарклайн и полоска вырастают',
      control: 'boolean',
      table: { category: 'Стиль' },
    },
    theme: stageThemeArg,
  },
  render: (args) => (
    <ChartStage theme={args.theme}>
      {(theme) => <KpiCard key={JSON.stringify(args)} {...playgroundProps(args, theme)} />}
    </ChartStage>
  ),
};

const card = (theme: ThemeName, kind: Kind, variant: KpiVariant, data: DataMode = 'full') => (
  <KpiCard {...withData(demos[kind], data)} theme={theme} variant={variant} />
);

export const Desk: StoryObj<{ theme: StageTheme }> = {
  name: 'Набор на рабочем столе',
  parameters: stageStoryParameters,
  args: { theme: 'both' },
  argTypes: { theme: stageThemeArg },
  render: ({ theme }) => (
    <ChartStage theme={theme} stacked>
      {(t) => (
        <div className="charts-desk">
          <div className="charts-stack">
            {card(t, 'number', 'compact')}
            {card(t, 'delta', 'compact')}
          </div>
          {card(t, 'spark', 'trend')}
          {card(t, 'progress', 'trend')}
          <div className="charts-stack">
            {card(t, 'spark', 'compact')}
            {card(t, 'progress', 'compact')}
          </div>
        </div>
      )}
    </ChartStage>
  ),
};

const kindStory = (kind: Kind, data: DataMode = 'full'): Story => ({
  name: kindLabels[kind],
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage>
      {(t) => (
        <ChartRow>
          <ChartCell caption="Компактная">{card(t, kind, 'compact', data)}</ChartCell>
          <ChartCell caption="Крупный тренд">{card(t, kind, 'trend', data)}</ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
});

export const KindNumber = kindStory('number');
export const KindDelta = kindStory('delta');
export const KindSpark = kindStory('spark');
export const KindProgress = kindStory('progress');

export const FewData: Story = {
  name: 'Мало данных',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage>
      {(t) => (
        <ChartRow>
          <ChartCell caption="Ряд из двух точек">{card(t, 'spark', 'compact', 'few')}</ChartCell>
          <ChartCell caption="Ряд из двух точек">{card(t, 'spark', 'trend', 'few')}</ChartCell>
          <ChartCell caption="План без темпа">{card(t, 'progress', 'trend', 'few')}</ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
};

export const NoData: Story = {
  name: 'Нет данных',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage>
      {(t) => (
        <ChartRow>
          <ChartCell caption="Компактная">{card(t, 'spark', 'compact', 'none')}</ChartCell>
          <ChartCell caption="Крупный тренд">{card(t, 'spark', 'trend', 'none')}</ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
};

// Пары примеров к правилам с запретом: слева как надо, справа как нельзя. Светлая тема

const light = (props: Omit<KpiCardProps, 'theme'>) => (
  <ThemeBox>
    <KpiCard {...props} theme="light" />
  </ThemeBox>
);

export const PairBetter: Story = {
  name: 'Пара: смысл показателя',
  render: () => (
    <DocPair
      goodText="better по смыслу: у расходов down, снижение зелёным"
      badText="better наоборот: снижение расходов красным, как будто это плохо"
      good={light({ ...demos.spark, variant: 'compact', toneColor: false })}
      bad={light({ ...demos.spark, variant: 'compact', toneColor: false, better: 'up' })}
    />
  ),
};

export const PairMix: Story = {
  name: 'Пара: одно наполнение',
  render: () => (
    <DocPair
      goodText="plan без series и compare: полоска плана и процент плана"
      badText="plan вместе с series и compare: спарклайна нет, у стрелки нет процента"
      good={light({ ...demos.progress, variant: 'trend' })}
      bad={light({
        ...demos.progress,
        variant: 'trend',
        series: demos.spark.series,
        compare: { base: 600, label: 'к октябрю' },
        better: 'up',
      })}
    />
  ),
};

export const PairLongNumber: Story = {
  name: 'Пара: длинное число',
  render: () => (
    <DocPair
      goodText="Крупная сумма в млрд ₽: до четырёх цифр"
      badText="Шесть цифр в млн ₽: процент упирается в край карточки"
      good={light({
        ...demos.delta,
        variant: 'compact',
        value: 124.5,
        digits: 1,
        unit: kpiUnits.rubBln,
        compare: { base: 109.4, label: 'к БП 2026' },
      })}
      bad={light({
        ...demos.delta,
        variant: 'compact',
        value: 124500,
        unit: RUB,
        compare: { base: 109400, label: 'к БП 2026' },
      })}
    />
  ),
};
