import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Flow } from '@ui-kit/components/Flow';
import { PageAlert, type PageAlertProps } from '@ui-kit/components/PageAlert';
import newYearImage1920 from '@ui-kit/images/page-alert/new-year-1920.webp';

import {
  largerArt,
  nearestArt,
  NewYearBanner,
  smallerArt,
} from './NewYearVariants';
// eslint-disable-next-line import/extensions -- Vite читает исходный TSX через ?raw.
import variantsCode from './NewYearVariants.tsx?raw';
import { PageFrame } from './PageFrame';
import { VariantsComparison as Comparison } from './VariantsComparison';

/* hasClose — свойство из Figma: в коде кнопку показывает переданный onClose. */
type PageAlertStoryArgs = PageAlertProps & { hasClose: boolean };

const meta: Meta<PageAlertStoryArgs> = {
  title: 'Локальные компоненты/PageAlert',
  tags: ['!autodocs'],
  component: PageAlert,
};

export default meta;

type Story = StoryObj<PageAlertStoryArgs>;

const preCode = `
import { PageAlert } from '@daisforge/ui';

`;

export const Default: Story = {
  name: 'PageAlert',
  ...storySourceDoc({ previewSource: 'shown', preCode }),
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom', 'newYear'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    hasClose: {
      name: 'hasClose',
      description: 'Показать кнопку закрытия — в коде передайте `onClose`',
      control: 'boolean',
    },
    image: {
      description: 'Фон для `view="custom"`',
      options: ['none', 'newYear'],
      mapping: { none: undefined, newYear: newYearImage1920 },
      control: {
        type: 'select',
        labels: { none: 'Нет', newYear: 'Новый год' },
      },
    },
    onClose: { control: false },
  },
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    hasClose: true,
    image: 'none',
    onClose: fn(),
  },
  render: ({ hasClose, onClose, ...args }: PageAlertStoryArgs) => (
    <PageAlert {...args} onClose={hasClose ? onClose : undefined} />
  ),
};

export const Views: Story = {
  name: 'Все view',
  ...storySourceDoc({ previewSource: 'shown', preCode, type: 'code' }),
  render: () => (
    <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert
        view="info"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="positive"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="negative"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="warning"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
      <PageAlert
        view="newYear"
        title="Alert Title"
        description="Alert Description"
        onClose={() => {}}
      />
    </Flow>
  ),
};

const fullscreen = { layout: 'fullscreen' } as const;

export const NewYear: Story = {
  name: 'NewYear на странице',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({ preCode, type: 'code' }, 'lastLevel'),
      canvas: { sourceState: 'shown' },
      description: {
        story:
          'Готовый новогодний баннер: `view="newYear"`. Иллюстрация в сетке PageLayout, дальше — заливка. Сейчас работает как вариант 3.',
      },
    },
  },
  render: () => (
    <PageFrame
      alert={
        <PageAlert
          view="newYear"
          title="Команда FinAI поздравляет вас с Новым годом!"
          onClose={() => {}}
        />
      }
    />
  ),
};

const variantSource = {
  docs: {
    source: storySourceDoc(
      {
        type: 'code',
        code: variantsCode.replace(
          /'@ui-kit\/components\/PageAlert'/,
          "'@daisforge/ui'",
        ),
      },
      'lastLevel',
    ),
    canvas: { sourceState: 'shown' },
  },
};

export const VariantLarger: Story = {
  name: 'Вариант 1. Картинка на размер больше, края обрезаны',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story:
          'До 1280px — картинка 1280, с 1281px — картинка 1920. Внутри диапазона края обрезаются маской: на 1281px — до 320px с каждой стороны.',
      },
    },
  },
  render: () => <PageFrame alert={<NewYearBanner image={largerArt} />} />,
};

export const VariantSmaller: Story = {
  name: 'Вариант 2. Картинка на размер меньше, по бокам заливка',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story:
          'До 1919px — картинка 1280 целиком, с 1920px — картинка 1920. Ничего не обрезается (кроме экранов уже 1280px), но по бокам до 320px заливки.',
      },
    },
  },
  render: () => <PageFrame alert={<NewYearBanner image={smallerArt} />} />,
};

export const VariantNearest: Story = {
  name: 'Вариант 3. Ближайшая картинка, переключение на 1600px',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story:
          'До 1599px — картинка 1280 с заливкой по бокам, с 1600px — картинка 1920 с обрезкой краёв. Потери — не больше 160px с каждой стороны. Так сейчас работает `view="newYear"`.',
      },
    },
  },
  render: () => <PageFrame alert={<NewYearBanner image={nearestArt} />} />,
};

export const VariantsComparison: Story = {
  name: 'Сравнение вариантов на 1300, 1600 и 1900 px',
  parameters: {
    ...fullscreen,
    screenshot: {
      skip: true,
      skipReason:
        'Сравнение собрано из iframe других stories: их PNG уже снимаются отдельно',
    },
    docs: {
      description: {
        story:
          'Каждый вариант открыт в iframe фиксированной ширины, поэтому разницу видно на любом мониторе. Кадр уменьшается под ширину страницы.',
      },
    },
  },
  render: () => <Comparison widths={[1300, 1600, 1900]} />,
};
