/**
 * Визуальные тесты TrendCard: размеры M и L у вариантов, кроме пары рядов,
 * краевые данные и выбор периода.
 *
 * Галереи показывают пару рядов в S, M, L и остальные варианты только в S.
 * Здесь подписи у концов линий и прогноз в M и L, изменение и шкала в S и M,
 * пропуски, нули и отрицательные значения, пустой набор, карточка без
 * действия. Каждая story помещается в окно раннера 1440×900: снимок выше окна
 * прокручивается, и наведение уходит на другую карточку. Поэтому статичные
 * карточки разделены на `States` (S и M) и `LargeSizes` (L), а фокус с
 * клавиатуры и наведение вынесены в компактную `Interaction`.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  TrendCard,
  type TrendCardProps,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import {
  baselineChangeDatasets,
  endLabelsDatasets,
  forecastDatasets,
  rangeScaleDatasets,
  trendSamples,
} from './demo-data';

const meta: Meta = {
  title: 'Charts/TrendCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };

type Card = { label: string; props: TrendCardProps };

const cards: Card[] = [
  {
    label: 'Пара рядов M, пропуск и ноль',
    props: {
      variant: 'pair',
      size: 'm',
      data: trendSamples.support,
      better: 'up',
      action,
    },
  },
  {
    label: 'Изменение S, отрицательные значения',
    props: {
      variant: 'change',
      data: baselineChangeDatasets.operating,
      better: 'up',
      action,
    },
  },
  {
    label: 'Изменение S, текущий месяц без значения',
    props: {
      variant: 'change',
      data: baselineChangeDatasets.operating,
      currentMonth: 6,
      better: 'up',
      action,
    },
  },
  {
    label: 'Пара рядов S, пустой набор',
    props: {
      variant: 'pair',
      data: { ...trendSamples.balances, points: [] },
      periodLabel: 'Октябрь',
      action,
    },
  },
  {
    label: 'Подписи у концов линий M, длинные названия',
    props: {
      variant: 'ends',
      size: 'm',
      data: endLabelsDatasets.external,
      better: 'up',
      action,
    },
  },
  {
    label: 'Прогноз M, готовый прогноз и нулевой план',
    props: {
      variant: 'forecast',
      size: 'm',
      data: forecastDatasets.provided,
      better: 'down',
      action,
    },
  },
  {
    label: 'Шкала по данным S, проценты, без действия',
    props: {
      variant: 'scale',
      data: rangeScaleDatasets.resolutionRate,
      accent: 'orchid',
      valueDigits: 1,
    },
  },
  {
    label: 'Шкала по данным M',
    props: {
      variant: 'scale',
      size: 'm',
      data: rangeScaleDatasets.alternate,
      valueDigits: 1,
      action,
    },
  },
];

const largeCards: Card[] = [
  {
    label: 'Подписи у концов линий L',
    props: {
      variant: 'ends',
      size: 'l',
      data: endLabelsDatasets.original,
      better: 'up',
      action,
    },
  },
  {
    label: 'Прогноз L',
    props: {
      variant: 'forecast',
      size: 'l',
      data: forecastDatasets.original,
      better: 'up',
      action,
    },
  },
];

const keyboardCard = 'Пара рядов S, выбор с клавиатуры';
const hoverCard = 'Изменение от января M, наведение';

const interactionCards: Card[] = [
  {
    label: keyboardCard,
    props: {
      variant: 'pair',
      data: trendSamples.balances,
      periodLabel: 'Октябрь',
      better: 'up',
      action,
    },
  },
  {
    label: hoverCard,
    props: {
      variant: 'change',
      size: 'm',
      data: baselineChangeDatasets.alternate,
      better: 'up',
      action,
    },
  },
];

function Gallery({ items }: { items: Card[] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      {items.map(({ label, props }) => (
        <section key={label} aria-label={label}>
          {/* Подпись не шире карточки и в одну строку: высота рядов не
              зависит от текста, и story остаётся в пределах окна. */}
          <p
            style={{
              width: 0,
              minWidth: '100%',
              margin: '0 0 4px',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
            }}
          >
            {label}
          </p>
          <TrendCard {...props} />
        </section>
      ))}
    </div>
  );
}

async function tabTo(target: Element) {
  const { activeElement } = target.ownerDocument;
  if (activeElement instanceof HTMLElement) activeElement.blur();
  for (
    let step = 0;
    step < 60 && target.ownerDocument.activeElement !== target;
    step += 1
  ) {
    await userEvent.tab();
  }
  await expect(target.ownerDocument.activeElement).toBe(target);
}

export const States: Story = {
  name: 'Размеры S и M, краевые данные',
  // В галерее несколько графиков Recharts запускают JS-анимации одновременно,
  // и захват их не всегда завершает: снимаем в режиме уменьшенного движения.
  parameters: { screenshot: { reducedMotion: true } },
  render: () => <Gallery items={cards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );
  },
};

export const LargeSizes: Story = {
  name: 'Размер L',
  // В галерее несколько графиков Recharts запускают JS-анимации одновременно,
  // и захват их не всегда завершает: снимаем в режиме уменьшенного движения.
  parameters: { screenshot: { reducedMotion: true } },
  render: () => <Gallery items={largeCards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      largeCards.length,
    );
  },
};

export const Interaction: Story = {
  name: 'Фокус с клавиатуры и наведение',
  parameters: {
    screenshot: {
      keepState: true,
      // Графики Recharts в галерее анимируются одновременно, и захват с
      // наведением не всегда успевал стабилизироваться.
      reducedMotion: true,
    },
  },
  render: () => <Gallery items={interactionCards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      interactionCards.length,
    );

    // Фокус с клавиатуры: кольцо вокруг графика и выбор на три точки раньше.
    const pair = within(canvas.getByRole('region', { name: keyboardCard }));
    const pairSlider = await pair.findByRole('slider');
    const last = Number(pairSlider.getAttribute('aria-valuenow'));
    await tabTo(pairSlider);
    await expect(pairSlider.matches(':focus-visible')).toBe(true);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
    await waitFor(() =>
      expect(pairSlider).toHaveAttribute('aria-valuenow', String(last - 3)),
    );

    // Наведение: выбран пятый месяц вместо последнего.
    const change = within(canvas.getByRole('region', { name: hoverCard }));
    const changeSlider = await change.findByRole('slider');
    const hits = changeSlider.querySelectorAll('rect[fill="transparent"]');
    const may = hits[4];
    if (!may) throw new Error('Нет области наведения на пятый месяц');
    await userEvent.hover(may);
    await waitFor(() =>
      expect(changeSlider).toHaveAttribute('aria-valuenow', '5'),
    );
    await expect(pairSlider).toHaveFocus();
  },
};
