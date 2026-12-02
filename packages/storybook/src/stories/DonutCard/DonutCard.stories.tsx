import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { ArgTypes, Meta, StoryContext, StoryObj } from '@storybook/react';
import { DonutCard, type DonutCardProps } from '@ui-kit/components/DonutCard';

import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  compositionArgTypes,
  type CompositionScenario,
  compositionScenarios,
  expenses,
  useCompositionPeriod,
} from './compositionData';
import {
  type CompositionExample,
  CompositionShowcase,
} from './CompositionShowcase';
import {
  compositionPlaygroundSource,
  compositionShowcaseSource,
} from './compositionSource';

type StoryArgs = DonutCardProps & {
  scenario?: CompositionScenario;
  periodSelect?: boolean;
};

function getPlaygroundProps({
  scenario = 'expenses',
  periodSelect = true,
  size,
  layout,
  digits,
  maxParts,
  cardRadius,
}: StoryArgs) {
  return {
    scenario,
    periodSelect,
    props: { size, layout, digits, maxParts, cardRadius },
  };
}

function DonutPlayground(args: StoryArgs) {
  const { scenario, periodSelect, props } = getPlaygroundProps(args);
  const periodProps = useCompositionPeriod(
    compositionScenarios[scenario],
    periodSelect,
  );
  return (
    <DonutCard
      {...props}
      {...periodProps}
      action={{ label: 'Подробнее', onClick: showTemplateAction }}
    />
  );
}

type Example = CompositionExample<
  Omit<DonutCardProps, 'data' | 'periodLabel' | 'headerSelect' | 'action'>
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
    label: 'Список категорий в S',
    versions: compositionScenarios.expenses,
    props: { size: 's', layout: 'list', maxParts: 4 },
  },
  {
    label: 'Список категорий со значениями в M',
    versions: compositionScenarios.support,
    props: { size: 'm', layout: 'list', digits: 1 },
  },
  {
    label: 'Пустой набор данных',
    versions: [
      {
        id: '2027',
        label: '2027',
        data: { title: 'Расходы', unit: 'млн ₽', items: [] },
      },
    ],
    props: { size: 's' },
  },
];

const meta: Meta<StoryArgs> = {
  title: 'Графики/Аналитические шаблоны/Состав целого/Кольцо (DonutCard)',
  component: DonutCard,
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
};

export default meta;

type Story = StoryObj<StoryArgs>;

const playgroundArgTypes = {
  ...compositionArgTypes,
  layout: {
    name: 'Раскладка',
    control: {
      type: 'inline-radio',
      labels: { caps: 'Проценты у дуг', list: 'Список категорий' },
    },
    options: ['caps', 'list'],
    description: 'Проценты у дуг или список категорий.',
  },
} satisfies Partial<ArgTypes<StoryArgs>>;

export const Playground: Story = {
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    size: 's',
    layout: 'caps',
    digits: 0,
    maxParts: 5,
    cardRadius: 20,
  },
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      disable: false,
      include: Object.values(playgroundArgTypes).map(({ name }) => name),
    },
    docs: {
      canvas: { sourceState: 'shown' },
      source: {
        type: 'dynamic',
        transform: (_source: string, { args }: StoryContext<StoryArgs>) => {
          const { scenario, periodSelect, props } = getPlaygroundProps(args);
          return compositionPlaygroundSource(
            'DonutCard',
            scenario,
            periodSelect,
            props,
          );
        },
      },
    },
  },
  render: DonutPlayground,
};

const sizesCode = compositionShowcaseSource('DonutCard', sizes);

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({ code: sizesCode, previewSource: 'shown' }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />,
};

const variantsCode = compositionShowcaseSource('DonutCard', variants);

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({ code: variantsCode, previewSource: 'shown' }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />,
};
