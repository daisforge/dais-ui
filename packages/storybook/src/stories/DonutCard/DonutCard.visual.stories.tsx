/**
 * Визуальные тесты DonutCard: выбранная часть, кнопки частей с клавиатуры
 * и краевые данные.
 *
 * Галереи показывают кольцо без выбора. Здесь закреплённая щелчком часть
 * в M (подпись в центре, подложка пункта легенды, приглушённые дуги),
 * пузырёк выбранной доли и кнопка части, которая появляется при фокусе
 * с клавиатуры в S, «Прочее», дробные доли, одна категория, мелкие доли без
 * подписей, список с суммами в процентах, обрезка бейджа периода, карточка
 * без действия.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type CompositionCardData,
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { expenses, support } from './compositionData';

const meta: Meta = {
  title: 'Charts/DonutCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };

const single = {
  title: 'Расходы',
  unit: 'млн ₽',
  items: [{ id: 'payroll', name: 'Оплата труда', value: 179 }],
} satisfies CompositionCardData;

const smallShares = {
  title: 'Платежи по каналам',
  shortTitle: 'Платежи',
  unit: 'тыс. шт.',
  items: [
    { id: 'app', name: 'Приложение', value: 600 },
    { id: 'web', name: 'Веб', value: 200 },
    { id: 'atm', name: 'Банкоматы', value: 100 },
    { id: 'branch', name: 'Офисы', value: 50 },
    { id: 'phone', name: 'Телефон', value: 30 },
    { id: 'mail', name: 'Почта', value: 20 },
  ],
} satisfies CompositionCardData;

const percentList = {
  title: 'Доля решённых обращений по каналам',
  unit: '%',
  items: [
    { id: 'chat', name: 'Чат с оператором поддержки', value: 46.5 },
    { id: 'phone', name: 'Телефонная линия для частных клиентов', value: 31.2 },
    { id: 'office', name: 'Отделения и офисы обслуживания', value: 14.8 },
    { id: 'mail', name: 'Электронная почта', value: 7.5 },
  ],
} satisfies CompositionCardData;

const keyboardCard = 'S, проценты у дуг, фокус с клавиатуры';
const pinnedCard = 'M, проценты у дуг, закреплена часть';

const cards: { label: string; props: DonutCardProps }[] = [
  {
    label: keyboardCard,
    props: { data: expenses, periodLabel: '2026', action },
  },
  {
    label: pinnedCard,
    props: { size: 'm', data: support, periodLabel: 'Ноябрь', action },
  },
  {
    label: 'S, список, «Прочее», дробные доли, длинный бейдж',
    props: {
      data: expenses,
      layout: 'list',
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
    label: 'S, мелкие доли без подписей',
    props: { data: smallShares, periodLabel: 'Ноябрь', maxParts: 6, action },
  },
  {
    label: 'S, без действия',
    props: { data: support, periodLabel: 'Ноябрь', accent: 'electric-blue' },
  },
  {
    label: 'M, список с суммами в процентах',
    props: {
      size: 'm',
      data: percentList,
      layout: 'list',
      periodLabel: 'Ноябрь',
      shareDigits: 1,
      valueDigits: 1,
      action,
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
  name: 'Выбор части, фокус и краевые данные',
  parameters: { screenshot: { keepState: true } },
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
          <DonutCard {...props} />
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );

    // Щелчок закрепляет «Телефон» в M: подпись в центре и подложка пункта.
    const pinned = within(canvas.getByRole('region', { name: pinnedCard }));
    const phone = pinned.getByRole('button', { name: /^Телефон,/ });
    await userEvent.click(phone);
    await waitFor(() => expect(phone).toHaveAttribute('aria-pressed', 'true'));

    // Фокус с клавиатуры на первой части в S: кнопка части и пузырёк у дуги.
    const keyboard = canvas.getByRole('region', { name: keyboardCard });
    const payroll = within(keyboard).getByRole('button', {
      name: /^Оплата труда,/,
    });
    await tabTo(payroll);
    await expect(payroll.matches(':focus-visible')).toBe(true);
    // Подписи у дуг и пузырёк Recharts рисует после анимации появления кольца.
    await waitFor(
      () => expect(keyboard.querySelector('rect[rx="8"]')).not.toBeNull(),
      { timeout: 3000 },
    );
    await expect(phone).toHaveAttribute('aria-pressed', 'true');
  },
};
