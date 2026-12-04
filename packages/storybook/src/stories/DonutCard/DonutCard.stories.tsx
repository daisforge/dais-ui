import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { ArgTypes, Meta, StoryContext, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import {
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';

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
} from './compositionData';
import {
  type CompositionExample,
  CompositionShowcase,
} from './CompositionShowcase';
import {
  compositionPlaygroundSource,
  compositionShowcaseSource,
} from './compositionSource';
import {
  LoadStatesExample,
  type LoadStatesExampleOptions,
} from './examples/LoadStates';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX из файла через ?raw.
import loadStatesCode from './examples/LoadStates.tsx?raw';

type StoryArgs = DonutCardProps & {
  scenario?: CompositionScenario;
  periodSelect?: boolean;
};

function getPlaygroundProps({
  scenario = 'expenses',
  periodSelect = true,
  size,
  layout,
  shareDigits,
  valueDigits,
  maxParts,
  cardRadius,
  accent,
  cardGlow,
}: StoryArgs) {
  return {
    scenario,
    periodSelect,
    props: {
      size,
      layout,
      shareDigits,
      valueDigits,
      maxParts,
      cardRadius,
      accent,
      cardGlow,
    },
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
    props: { size: 'm', layout: 'list', shareDigits: 1 },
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
  ...storySourceDoc({ code: sizesCode }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />,
};

const variantsCode = compositionShowcaseSource('DonutCard', variants);

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({ code: variantsCode }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />,
};

export const LoadStates: Story = {
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => (
    <LoadStatePreviews<LoadStatesExampleOptions>
      example={LoadStatesExample}
      controls={[
        previewSizes(['m', 's']),
        {
          label: 'Раскладка',
          options: [
            { label: 'Список категорий', props: { layout: 'list' } },
            { label: 'Проценты у дуг', props: { layout: 'caps' } },
          ],
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    if (process.env.STORYBOOK_SCREENSHOT_TEST !== '1') return;

    const canvas = within(canvasElement);
    const options = within(canvasElement.ownerDocument.body);
    const size = canvas.getByRole('combobox', { name: 'Размер карточки' });
    const layout = canvas.getByRole('combobox', { name: 'Раскладка' });

    size.focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('article')).toHaveStyle({ width: '250px' });

    await userEvent.click(layout);
    await userEvent.click(
      options.getByRole('treeitem', { name: 'Проценты у дуг' }),
    );
    await expect(layout).toHaveTextContent('Проценты у дуг');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Загрузка данных',
    );

    await userEvent.click(layout);
    await userEvent.click(
      options.getByRole('treeitem', { name: 'Список категорий' }),
    );
    await userEvent.click(size);
    await userEvent.click(options.getByRole('treeitem', { name: 'M' }));
  },
};
