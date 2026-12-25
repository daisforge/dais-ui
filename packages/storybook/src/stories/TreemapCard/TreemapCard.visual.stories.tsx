/**
 * Визуальные тесты TreemapCard: выбранная плитка, подсказка «Прочего», фокус
 * с клавиатуры и краевые данные.
 *
 * Галереи показывают мозаику без выбора. Здесь закреплённая первая плитка
 * (приглушённые соседние и итог выбранной части), наведение на «Прочее»
 * (подсказка с составом), фокус плитки с клавиатуры (рамка и итог части),
 * мелкие плитки с долей без названия и в одну строку, дробные доли, одна
 * категория, длинные названия, единица «%», снижение итога, карточка без
 * действия.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type CompositionCardData,
  TreemapCard,
  type TreemapCardProps,
} from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { expenses, support } from '../DonutCard/compositionData';

const meta: Meta = {
  title: 'Charts/TreemapCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };

const single = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  items: [{ id: 'payroll', name: 'Оплата труда', value: 179 }],
} satisfies CompositionCardData;

const smallTiles = {
  title: 'Платежи по каналам',
  unit: 'тыс. шт.',
  previousTotal: 1100,
  comparisonLabel: 'к октябрю',
  items: [
    { id: 'app', name: 'Приложение', value: 640 },
    { id: 'web', name: 'Веб-кабинет', value: 190 },
    { id: 'atm', name: 'Банкоматы', value: 92 },
    { id: 'branch', name: 'Офисы', value: 41 },
    { id: 'phone', name: 'Телефон', value: 22 },
    { id: 'mail', name: 'Почта', value: 15 },
  ],
} satisfies CompositionCardData;

const longNames = {
  title: 'Доля решённых обращений по каналам обслуживания клиентов',
  unit: '%',
  items: [
    { id: 'chat', name: 'Чат с оператором поддержки', value: 46.5 },
    { id: 'phone', name: 'Телефонная линия для частных клиентов', value: 31.2 },
    { id: 'office', name: 'Отделения и офисы обслуживания', value: 14.8 },
    { id: 'mail', name: 'Электронная почта', value: 7.5 },
  ],
} satisfies CompositionCardData;

const hoverCard = 'Наведение на «Прочее»';
const keyboardCard = 'Фокус плитки с клавиатуры';

const cards: { label: string; props: TreemapCardProps }[] = [
  {
    label: keyboardCard,
    props: { data: support, periodLabel: 'Ноябрь', action },
  },
  {
    label: hoverCard,
    props: { data: expenses, periodLabel: '2026', action },
  },
  {
    label: 'Закреплена первая плитка',
    props: {
      data: expenses,
      periodLabel: '2026',
      initialSelection: 'first',
      action,
    },
  },
  {
    label: 'Мелкие плитки, дробные доли, итог снизился',
    props: {
      data: smallTiles,
      periodLabel: 'Ноябрь',
      maxParts: 6,
      shareDigits: 1,
      action,
    },
  },
  {
    label: 'Одна категория',
    props: { data: single, periodLabel: '2026', action },
  },
  {
    label: 'Длинные названия, проценты, без действия',
    props: {
      data: longNames,
      periodLabel: 'Первое полугодие 2026',
      titleLines: 1,
      valueDigits: 1,
      accent: 'arctic',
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
  name: 'Выбор плитки, подсказка, фокус и краевые данные',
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
          <TreemapCard {...props} />
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );

    // Фокус с клавиатуры на плитке «Телефон»: рамка и итог части справа.
    const keyboard = within(canvas.getByRole('region', { name: keyboardCard }));
    const phone = keyboard.getByRole('button', { name: /^Телефон,/ });
    await tabTo(phone);
    await expect(phone.matches(':focus-visible')).toBe(true);
    await waitFor(() => expect(keyboard.getByText(/от\sитога/)).toBeVisible());

    // Наведение на «Прочее»: подсказка с составом и приглушённые соседи.
    const hover = within(canvas.getByRole('region', { name: hoverCard }));
    const other = hover.getByRole('button', { name: /^Прочее,/ });
    await userEvent.hover(other);
    await waitFor(
      () =>
        expect(
          within(document.body).getByText(
            'Прочее: Обучение, Связь, Командировки',
          ),
        ).toBeVisible(),
      { timeout: 3000 },
    );
    await expect(phone).toHaveFocus();
  },
};
