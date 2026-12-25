/**
 * Визуальные тесты ShareBarsCard: выбранная строка в M, «Прочее», краевые
 * данные, подсказка строки и фокус стрелки действия.
 *
 * Галереи показывают выбор только в S и M без выбора. Здесь закреплённая
 * строка M, «Прочее» в S и M, дробные доли, одна категория, длинные названия,
 * единица «%», снижение итога, шесть категорий, обрезка бейджа периода,
 * карточка без действия. `play` переводит фокус с клавиатуры на стрелку
 * действия первой карточки и наводит указатель на строку «Прочее» второй:
 * снимок показывает кольцо фокуса стрелки и подсказку с составом «Прочего».
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type CompositionCardData,
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { expenses, support } from '../DonutCard/compositionData';

const meta: Meta = {
  title: 'Charts/ShareBarsCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };
const focusAction = { label: 'Открыть отчёт по каналам', onClick: () => {} };

const longNames = {
  title: 'Доля решённых обращений по каналам',
  shortTitle: 'Решено по каналам',
  unit: '%',
  items: [
    { id: 'chat', name: 'Чат с оператором поддержки', value: 46.5 },
    { id: 'phone', name: 'Телефонная линия для частных клиентов', value: 31.2 },
    { id: 'office', name: 'Отделения и офисы обслуживания', value: 14.8 },
    { id: 'mail', name: 'Электронная почта', value: 7.5 },
  ],
} satisfies CompositionCardData;

const single = {
  title: 'Расходы',
  unit: 'млн ₽',
  items: [{ id: 'payroll', name: 'Оплата труда', value: 179 }],
} satisfies CompositionCardData;

const focusCard = 'M, первая строка закреплена, фокус стрелки';
const hoverCard = 'M, подсказка строки «Прочее», итог снизился';

const cards: { label: string; props: ShareBarsCardProps }[] = [
  {
    label: focusCard,
    props: {
      size: 'm',
      data: support,
      periodLabel: 'Ноябрь',
      initialSelection: 'first',
      action: focusAction,
    },
  },
  {
    label: hoverCard,
    props: {
      size: 'm',
      data: { ...expenses, previousTotal: 420 },
      periodLabel: '2026',
      action,
    },
  },
  {
    label: 'S, «Прочее», дробные доли, длинный бейдж',
    props: {
      data: expenses,
      periodLabel: 'Первое полугодие 2026',
      shareDigits: 1,
      action,
    },
  },
  {
    label: 'S, одна категория',
    props: { data: single, periodLabel: '2026', action },
  },
  {
    label: 'S, длинные названия, проценты',
    props: {
      data: longNames,
      periodLabel: 'Ноябрь',
      initialSelection: 'first',
      shareDigits: 1,
      valueDigits: 1,
      action,
    },
  },
  {
    label: 'M, шесть категорий, без действия',
    props: {
      size: 'm',
      data: expenses,
      periodLabel: '2026',
      maxParts: 6,
      accent: 'fuchsia',
    },
  },
];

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
  name: 'Выбор, «Прочее», краевые данные, подсказка и фокус',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      {cards.map(({ label, props }) => (
        <section key={label} aria-label={label}>
          <p style={{ margin: '0 0 4px' }}>{label}</p>
          <ShareBarsCard {...props} />
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );

    // Фокус с клавиатуры на стрелке действия.
    const arrow = canvas.getByRole('button', { name: focusAction.label });
    await tabTo(arrow);
    await expect(arrow.matches(':focus-visible')).toBe(true);

    // Подсказка строки «Прочее» в M.
    const hover = within(canvas.getByRole('region', { name: hoverCard }));
    const other = hover.getByRole('button', { name: /^Прочее/ });
    await userEvent.hover(other);
    await waitFor(
      () =>
        expect(
          within(document.body).getByText(/^Прочее: Обучение, Связь/),
        ).toBeVisible(),
      { timeout: 3000 },
    );
    await expect(arrow).toHaveFocus();
  },
};
