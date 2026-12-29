/**
 * Визуальные тесты PeriodPlanCard: выбранный прошлый или будущий период,
 * подписи значений, краевые данные, подсказка над столбцом и фокус
 * с клавиатуры.
 *
 * Галереи показывают только текущий период и благоприятную или
 * неблагоприятную оценку. Здесь выбранный не текущий период с кнопкой
 * «к текущему» во всех размерах, будущий период без факта, подписи над и под
 * столбцами, отрицательные значения при нулевом плане, нейтральная оценка,
 * пустой набор, карточка без действия. `play` наводит указатель на столбец
 * августа (подсказка над столбцом) и переводит фокус с клавиатуры на график
 * первой карточки со сдвигом на месяц назад (рамка фокуса и плашка значения).
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  PeriodPlanCard,
  type PeriodPlanCardProps,
  type PeriodPlanData,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Charts/PeriodPlanCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };
// Без задержки и плавного появления подсказка видна сразу после наведения.
const tooltip = { showDelay: 0, animated: false };

const months = [
  ['янв', 'Январь'],
  ['фев', 'Февраль'],
  ['мар', 'Март'],
  ['апр', 'Апрель'],
  ['май', 'Май'],
  ['июн', 'Июнь'],
  ['июл', 'Июль'],
  ['авг', 'Август'],
  ['сен', 'Сентябрь'],
  ['окт', 'Октябрь'],
  ['ноя', 'Ноябрь'],
  ['дек', 'Декабрь'],
] as const;

function monthly(
  title: string,
  unit: string,
  targetPerPeriod: number,
  actuals: readonly (number | null)[],
): PeriodPlanData {
  return {
    title,
    unit,
    targetPerPeriod,
    currentPeriodId: '2026-11',
    periods: months.map(([label, fullLabel], index) => ({
      id: `2026-${String(index + 1).padStart(2, '0')}`,
      label,
      fullLabel: `${fullLabel} 2026`,
      actual: actuals[index] ?? null,
    })),
  };
}

const sales = monthly('Продажи корпоративным клиентам', 'млн ₽', 70, [
  38,
  46,
  42,
  58,
  54,
  71,
  68,
  83,
  76,
  89,
  84,
  null,
]);
const result = monthly('Операционный результат', 'млн ₽', 0, [
  -12,
  -8,
  4,
  -3,
  6,
  11,
  -5,
  9,
  14,
  -2,
  7,
  null,
]);
const support: PeriodPlanData = {
  title: 'Обработано обращений',
  unit: 'шт.',
  targetPerPeriod: 120,
  currentPeriodId: '2026-11-25',
  periods: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map((label, index) => ({
    id: `2026-11-${23 + index}`,
    label,
    fullLabel: `${23 + index} ноября 2026`,
    actual: [110, 0, 108, null, null, null, null][index] ?? null,
  })),
};

const keyboardCard = 'S, фокус с клавиатуры';
const hoverCard = 'M, подсказка над столбцом';

const cards: { label: string; props: PeriodPlanCardProps }[] = [
  {
    label: keyboardCard,
    props: { data: sales, better: 'up', tooltip, action },
  },
  {
    label: 'S, выбран август',
    props: {
      data: sales,
      better: 'up',
      selectedPeriodId: '2026-08',
      action,
    },
  },
  {
    label: 'S, выбран будущий декабрь',
    props: {
      data: sales,
      better: 'up',
      selectedPeriodId: '2026-12',
      action,
    },
  },
  {
    label: 'S, без оценки и без действия',
    props: { data: support, accent: 'orchid' },
  },
  {
    label: 'S, нет данных',
    props: { data: { ...sales, periods: [] }, action },
  },
  {
    label: hoverCard,
    props: { data: sales, size: 'm', better: 'up', tooltip, action },
  },
  {
    label: 'M, выбран март, подписи значений',
    props: {
      data: sales,
      size: 'm',
      better: 'up',
      selectedPeriodId: '2026-03',
      appearance: { labels: true },
      action,
    },
  },
  {
    label: 'M, нулевой план и отрицательные значения',
    props: {
      data: result,
      size: 'm',
      better: 'up',
      appearance: { labels: true },
      action,
    },
  },
  {
    label: 'L, выбран март',
    props: {
      data: sales,
      size: 'l',
      better: 'up',
      selectedPeriodId: '2026-03',
      action,
    },
  },
  {
    label: 'L, выбран будущий декабрь, рост во вред',
    props: {
      data: sales,
      size: 'l',
      better: 'down',
      selectedPeriodId: '2026-12',
      appearance: { labels: true },
      action,
    },
  },
];

// Скрытые подсказки других столбцов остаются в DOM внутри [hidden].
function visibleTexts(container: HTMLElement, text: RegExp) {
  return within(container)
    .queryAllByText(text)
    .filter((element) => element.closest('[hidden]') === null);
}

async function tabTo(isTarget: (element: Element | null) => boolean) {
  const { activeElement } = document;
  if (activeElement instanceof HTMLElement) activeElement.blur();
  for (let step = 0; step < 60 && !isTarget(document.activeElement); step += 1)
    await userEvent.tab();
  await expect(isTarget(document.activeElement)).toBe(true);
}

export const States: Story = {
  name: 'Выбор периода, подписи, подсказка и фокус',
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
          <PeriodPlanCard {...props} />
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );
    await expect(
      canvas.getAllByRole('button', { name: /к\sтекущему/ }),
    ).toHaveLength(5);

    // Фокус с клавиатуры на текущем ноябре, затем стрелка влево к октябрю.
    const keyboard = canvas.getByRole('region', { name: keyboardCard });
    await tabTo(
      (element) =>
        element !== null &&
        keyboard.contains(element) &&
        element.getAttribute('aria-pressed') === 'true',
    );
    await userEvent.keyboard('{ArrowLeft}');
    const october = await within(keyboard).findByRole('button', {
      name: /^Октябрь\s2026\s·\sФакт/,
      pressed: true,
    });
    await waitFor(() => expect(october).toHaveFocus());
    await expect(october.matches(':focus-visible')).toBe(true);
    const [readout] = visibleTexts(keyboard, /^Октябрь\s2026\s·\sФакт/);
    await expect(readout).toBeVisible();

    // Наведение на столбец августа в M.
    const hover = canvas.getByRole('region', { name: hoverCard });
    const getBar = () => {
      const bar = hover.querySelectorAll('path.recharts-rectangle')[7]
        ?.parentElement;
      if (!bar) throw new Error('Нет столбца августа');
      const { x, y, width, height } = bar.getBoundingClientRect();
      return {
        bar,
        point: { clientX: x + width / 2, clientY: y + height / 2 },
      };
    };
    // Подсказку открывает Floating UI по mouseenter на якоре столбца. После
    // pointerover столбец становится наведённым и Recharts заменяет его узел,
    // поэтому userEvent.hover попадает в старый узел и подсказка не
    // открывается. mouseenter отправляется в новый узел после перерисовки.
    const first = getBar();
    fireEvent.pointerOver(first.bar, first.point);
    await new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });
    await waitFor(() => {
      const { bar, point } = getBar();
      fireEvent.mouseEnter(bar, point);
      return expect(bar).toHaveAttribute('aria-expanded', 'true');
    });
    await waitFor(() =>
      expect(
        visibleTexts(document.body, /^Август\s2026\s·\sФакт/),
      ).toHaveLength(1),
    );
    await expect(october).toHaveFocus();
  },
};
