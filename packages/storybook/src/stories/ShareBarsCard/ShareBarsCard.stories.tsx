import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { ArgTypes, Meta, StoryContext, StoryObj } from '@storybook/react';
import {
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';

import {
  LoadStatePreviews,
  previewSizes,
} from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  compositionArgTypes,
  type CompositionScenario,
  compositionScenarios,
  expenses,
  useCompositionPeriod,
} from '../DonutCard/compositionData';
import {
  type CompositionExample,
  CompositionShowcase,
} from '../DonutCard/CompositionShowcase';
import {
  compositionPlaygroundSource,
  compositionShowcaseSource,
} from '../DonutCard/compositionSource';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';

type StoryArgs = ShareBarsCardProps & {
  scenario?: CompositionScenario;
  periodSelect?: boolean;
  pinFirst?: boolean;
};

function getPlaygroundProps({
  scenario = 'expenses',
  periodSelect = true,
  pinFirst,
  size,
  shareDigits,
  valueDigits,
  maxParts,
  cardRadius,
  accent,
  cardGlow,
}: StoryArgs) {
  const initialSelection: ShareBarsCardProps['initialSelection'] = pinFirst
    ? 'first'
    : undefined;
  return {
    scenario,
    periodSelect,
    props: {
      size,
      shareDigits,
      valueDigits,
      maxParts,
      cardRadius,
      accent,
      cardGlow,
      initialSelection,
    },
  };
}

function ShareBarsPlayground(args: StoryArgs) {
  const { scenario, periodSelect, props } = getPlaygroundProps(args);
  const { data, periodLabel, headerSelect } = useCompositionPeriod(
    compositionScenarios[scenario],
    periodSelect,
  );
  return (
    <ShareBarsCard
      key={`${scenario}:${props.initialSelection ?? ''}`}
      {...props}
      data={{ ...data, period: periodLabel }}
      periodLabel={periodLabel}
      headerSelect={headerSelect}
      action={{ label: 'Подробнее', onClick: showTemplateAction }}
    />
  );
}

type Example = CompositionExample<
  Omit<ShareBarsCardProps, 'data' | 'periodLabel' | 'headerSelect' | 'action'>
>;

const sizes: readonly Example[] = [
  {
    label: 'S — 250 × 250 px',
    versions: compositionScenarios.expenses,
    props: { size: 's' },
  },
  {
    label: 'M — 510 × 250 px',
    versions: compositionScenarios.expenses,
    props: { size: 'm' },
  },
];

const variants: readonly Example[] = [
  {
    label: 'Начальный выбор первой категории',
    versions: compositionScenarios.expenses,
    props: { size: 's', initialSelection: 'first', maxParts: 4 },
  },
  {
    label: 'Сравнение с предыдущим периодом',
    versions: compositionScenarios.support,
    props: { size: 'm', shareDigits: 1 },
  },
  {
    label: 'Пустой набор данных',
    versions: [
      {
        id: '2026-12',
        label: 'Декабрь',
        data: { title: 'Обращения', unit: 'шт.', items: [] },
      },
    ],
    props: { size: 's' },
  },
];

const meta: Meta<StoryArgs> = {
  title:
    'Графики/Аналитические шаблоны/Состав целого/Полосы долей (ShareBarsCard)',
  component: ShareBarsCard,
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
};

export default meta;

type Story = StoryObj<StoryArgs>;

const playgroundArgTypes = {
  ...compositionArgTypes,
  pinFirst: {
    name: 'Закрепить первую категорию',
    control: 'boolean',
    description: 'Показывает initialSelection="first" при первом рендере.',
  },
} satisfies Partial<ArgTypes<StoryArgs>>;

export const Playground: Story = {
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
    size: 's',
    shareDigits: 0,
    maxParts: 5,
    cardRadius: 20,
    cardGlow: 0.35,
  },
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      disable: false,
      include: Object.values(playgroundArgTypes).map(({ name }) => name),
    },
    docs: {
      source: {
        type: 'dynamic',
        transform: (_source: string, { args }: StoryContext<StoryArgs>) => {
          const { scenario, periodSelect, props } = getPlaygroundProps(args);
          return compositionPlaygroundSource(
            'ShareBarsCard',
            scenario,
            periodSelect,
            props,
          );
        },
      },
    },
  },
  render: ShareBarsPlayground,
};

const sizesCode = compositionShowcaseSource('ShareBarsCard', sizes);

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({ code: sizesCode }),
  render: () => (
    <CompositionShowcase card={ShareBarsCard} examples={sizes} totalPeriod />
  ),
};

const variantsCode = compositionShowcaseSource('ShareBarsCard', variants);

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({ code: variantsCode }),
  render: () => (
    <CompositionShowcase card={ShareBarsCard} examples={variants} totalPeriod />
  ),
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => (
    <LoadStatePreviews<LoadStatesExampleOptions>
      example={LoadStatesExample}
      controls={[previewSizes(['m', 's'])]}
    />
  ),
};
