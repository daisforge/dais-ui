import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { ArgTypes, Meta, StoryContext, StoryObj } from '@storybook/react';
import {
  TreemapCard,
  type TreemapCardProps,
} from '@ui-kit/components/Charts/ChartCards/TreemapCard';

import { LoadStatePreviews } from '../ChartCards/LoadStatePreviews';
import { loadStatesSourceDoc } from '../ChartCards/loadStatesSourceDoc';
import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  compositionArgTypes,
  type CompositionScenario,
  compositionScenarios,
  expenses,
  useCompositionPeriod,
} from '../DonutCard/compositionData';
import { compositionPlaygroundSource } from '../DonutCard/compositionSource';
// eslint-disable-next-line import/extensions -- Vite читает текст примера через ?raw.
import expensesCode from './examples/Expenses.tsx.txt?raw';
import { LoadStatesExample } from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';

type StoryArgs = TreemapCardProps & {
  scenario?: CompositionScenario;
  periodSelect?: boolean;
  pinFirst?: boolean;
};

function getPlaygroundProps({
  scenario = 'expenses',
  periodSelect = true,
  shareDigits,
  valueDigits,
  maxParts,
  pinFirst,
  cardRadius,
  accent,
  cardGlow,
}: StoryArgs) {
  const initialSelection: TreemapCardProps['initialSelection'] = pinFirst
    ? 'first'
    : undefined;
  return {
    scenario,
    periodSelect,
    props: {
      shareDigits,
      valueDigits,
      maxParts,
      initialSelection,
      cardRadius,
      accent,
      cardGlow,
    },
  };
}

function TreemapPlayground(args: StoryArgs) {
  const { scenario, periodSelect, props } = getPlaygroundProps(args);
  const periodProps = useCompositionPeriod(
    compositionScenarios[scenario],
    periodSelect,
  );
  return (
    <TreemapCard
      key={`${scenario}:${props.initialSelection ?? ''}`}
      {...props}
      {...periodProps}
      action={{ label: 'Подробнее', onClick: showTemplateAction }}
    />
  );
}

const meta: Meta<StoryArgs> = {
  title: 'Графики/Аналитические шаблоны/Состав целого/Мозаика (TreemapCard)',
  component: TreemapCard,
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
};

export default meta;

type Story = StoryObj<StoryArgs>;

const playgroundArgTypes = {
  scenario: compositionArgTypes.scenario,
  periodSelect: compositionArgTypes.periodSelect,
  shareDigits: compositionArgTypes.shareDigits,
  valueDigits: compositionArgTypes.valueDigits,
  maxParts: compositionArgTypes.maxParts,
  cardRadius: compositionArgTypes.cardRadius,
  accent: compositionArgTypes.accent,
  cardGlow: compositionArgTypes.cardGlow,
  pinFirst: {
    name: 'Закрепить первую категорию',
    description: 'Показывает initialSelection="first" при первом рендере.',
    control: 'boolean',
  },
} satisfies Partial<ArgTypes<StoryArgs>>;

export const Playground: Story = {
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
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
            'TreemapCard',
            scenario,
            periodSelect,
            props,
          );
        },
      },
    },
  },
  render: TreemapPlayground,
};

export const Expenses: Story = {
  name: 'Структура расходов',
  ...storySourceDoc({ code: expensesCode, type: 'code' }),
  render: () => (
    <TreemapCard
      data={{
        title: expenses.title,
        unit: expenses.unit,
        previousTotal: expenses.previousTotal,
        comparisonLabel: 'к 2025 году',
        items: expenses.items.filter(({ id }) => id !== 'travel'),
      }}
      periodLabel="за 2026 год"
    />
  ),
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews example={LoadStatesExample} controls={[]} />,
};
