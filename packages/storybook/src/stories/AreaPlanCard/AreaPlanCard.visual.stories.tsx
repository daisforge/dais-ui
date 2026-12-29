/**
 * Визуальные тесты AreaPlanCard: оценки в M и L, пропуски, пустой график и
 * выбор месяца.
 *
 * Галереи показывают текущий месяц и, кроме S, только благоприятную оценку.
 * Здесь отставание от темпа в S и M, нейтральная и неблагоприятная оценка,
 * нулевой план и пропуски факта в L, пустой график в S и L, начало года,
 * карточка без действия. Каждая story помещается в окно раннера 1440×900:
 * снимок выше окна прокручивается, и наведение уходит на другую карточку.
 * Поэтому статичные карточки разделены на `States` (S и M) и `LargeSizes`
 * (L), а фокус с клавиатуры и наведение вынесены в компактную `Interaction`.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AreaPlanCard,
  type AreaPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { areaDemoData } from './data';

const meta: Meta = {
  title: 'Charts/AreaPlanCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };

const emptyGap = {
  ...areaDemoData.ok.gap,
  title: 'Продажи',
  periods: areaDemoData.ok.gap.periods.map((period) => ({
    ...period,
    actual: null,
    plan: null,
  })),
};

type Card = { label: string; props: AreaPlanCardProps };

const cards: Card[] = [
  {
    label: 'Темп плана M, отставание',
    props: {
      variant: 'pace',
      size: 'm',
      data: areaDemoData.lag.pace,
      better: 'up',
      action,
    },
  },
  {
    label: 'Факт и план M, без оценки',
    props: {
      variant: 'gap',
      size: 'm',
      data: areaDemoData.lag.gap,
      accent: 'fuchsia',
      action,
    },
  },
  {
    label: 'Темп плана S, отставание',
    props: {
      variant: 'pace',
      data: areaDemoData.lag.pace,
      better: 'up',
      action,
    },
  },
  {
    label: 'Факт и план S, перерасход, дробные значения',
    props: {
      variant: 'gap',
      data: areaDemoData.budget.gap,
      better: 'down',
      valueDigits: 1,
      action,
    },
  },
  {
    label: 'Темп плана S, целое отклонение, без действия',
    props: {
      variant: 'pace',
      data: areaDemoData.budget.pace,
      better: 'down',
      valueDigits: 2,
      wholeDeviation: true,
    },
  },
  {
    label: 'Темп плана S, январь',
    props: {
      variant: 'pace',
      data: { ...areaDemoData.ok.pace, currentMonth: 1 },
      better: 'up',
      action,
    },
  },
  {
    label: 'Факт и план S, нет данных',
    props: { variant: 'gap', data: emptyGap, action },
  },
];

const largeCards: Card[] = [
  {
    label: 'Факт и план L, нулевой план и пропуски',
    props: {
      variant: 'gap',
      size: 'l',
      data: areaDemoData.support.gap,
      better: 'up',
      action,
    },
  },
  {
    label: 'Факт и план L, нет данных',
    props: { variant: 'gap', size: 'l', data: emptyGap, action },
  },
];

const keyboardCard = 'Факт и план M, выбор с клавиатуры';
const hoverCard = 'Темп плана L, наведение на июнь';

const interactionCards: Card[] = [
  {
    label: keyboardCard,
    props: {
      variant: 'gap',
      size: 'm',
      data: areaDemoData.ok.gap,
      better: 'up',
      action,
    },
  },
  {
    label: hoverCard,
    props: {
      variant: 'pace',
      size: 'l',
      data: areaDemoData.ok.pace,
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
          <AreaPlanCard {...props} />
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
  name: 'Оценки и краевые данные в S и M',
  parameters: {
    screenshot: {
      // В галерее несколько графиков Recharts запускают JS-анимации
      // одновременно, и захват их не всегда завершает.
      reducedMotion: true,
      // Сглаживание верхнего края круглых кнопок-стрелок зависит от того, что
      // общая страница рисовала до этой story: после других stories края
      // расходятся на 22 px, на новой странице совпадают.
      freshPage: true,
    },
  },
  render: () => <Gallery items={cards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );
    await expect(
      canvas.getAllByText('Нет данных').length,
    ).toBeGreaterThanOrEqual(1);
  },
};

export const LargeSizes: Story = {
  name: 'Размер L: пропуски и нет данных',
  // В галерее несколько графиков Recharts запускают JS-анимации одновременно,
  // и захват их не всегда завершает: снимаем в режиме уменьшенного движения.
  parameters: { screenshot: { reducedMotion: true } },
  render: () => <Gallery items={largeCards} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      largeCards.length,
    );
    await expect(
      canvas.getAllByText('Нет данных').length,
    ).toBeGreaterThanOrEqual(1);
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

    // Фокус с клавиатуры: кольцо вокруг графика и сентябрь вместо ноября.
    const gap = within(canvas.getByRole('region', { name: keyboardCard }));
    const gapSlider = await gap.findByRole('slider', { name: 'Месяц графика' });
    await expect(gapSlider).toHaveAttribute('aria-valuenow', '11');
    await tabTo(gapSlider);
    await expect(gapSlider.matches(':focus-visible')).toBe(true);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await waitFor(() =>
      expect(gapSlider).toHaveAttribute('aria-valuenow', '9'),
    );

    // Наведение на июнь в L.
    const pace = within(canvas.getByRole('region', { name: hoverCard }));
    const paceSlider = await pace.findByRole('slider', {
      name: 'Месяц графика',
    });
    const june = paceSlider.querySelectorAll('.area-focus-hit')[5];
    if (!june) throw new Error('Нет области наведения на июнь');
    await userEvent.hover(june);
    await waitFor(() =>
      expect(paceSlider).toHaveAttribute('aria-valuenow', '6'),
    );
    await expect(gapSlider).toHaveFocus();
  },
};
