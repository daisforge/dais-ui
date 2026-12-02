import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
// eslint-disable-next-line import/no-extraneous-dependencies -- API превью входит в Storybook 8.
import { useArgs, useEffect } from '@storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import {
  initialPeriodPlanAppearance,
  PeriodPlanCard,
  type PeriodPlanCardProps,
  type PeriodPlanData,
  type PeriodPlanSize,
  periodPlanSizes,
} from '@ui-kit/components/PeriodPlanCard';
import { type ReactNode, useId, useRef, useState } from 'react';

const meta: Meta<typeof PeriodPlanCard> = {
  title: 'Графики/Карточки/PeriodPlanCard',
  component: PeriodPlanCard,
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj<typeof PeriodPlanCard>;

function getDemoRanges(scenario: 'sales' | 'support') {
  function sales(
    year: number,
    plan: number,
    month: number,
    actuals: (number | null)[],
  ) {
    const labels = [
      'янв',
      'фев',
      'мар',
      'апр',
      'май',
      'июн',
      'июл',
      'авг',
      'сен',
      'окт',
      'ноя',
      'дек',
    ];
    const fullLabels = [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь',
    ];
    const id = (monthNumber: number) =>
      `${year}-${String(monthNumber).padStart(2, '0')}`;
    const label = String(year);
    const data: PeriodPlanData = {
      title: 'Продажи',
      periodLabel: label,
      unit: 'млн ₽',
      targetPerPeriod: plan,
      currentPeriodId: id(month),
      better: 'up',
      periods: labels.map((periodLabel, index) => ({
        id: id(index + 1),
        label: periodLabel,
        fullLabel: `${fullLabels[index] ?? periodLabel} ${year}`,
        actual: actuals[index] ?? null,
      })),
    };
    return { label, value: label, data };
  }

  function support(
    firstDay: number,
    plan: number,
    day: number,
    actuals: (number | null)[],
  ) {
    const weekdays = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
    const id = (dayNumber: number) => `2026-11-${dayNumber}`;
    const label = `${firstDay}–${firstDay + 6} нояб.`;
    const data: PeriodPlanData = {
      title: 'Обработано обращений',
      periodLabel: label,
      unit: 'шт.',
      targetPerPeriod: plan,
      currentPeriodId: id(day),
      better: 'up',
      periods: weekdays.map((periodLabel, index) => ({
        id: id(firstDay + index),
        label: periodLabel,
        fullLabel: `${firstDay + index} ноября 2026`,
        actual: actuals[index] ?? null,
      })),
    };
    return { label, value: id(firstDay), data };
  }

  if (scenario === 'support') {
    return [
      support(23, 120, 25, [110, 0, 108, null, null, null, null]),
      support(16, 105, 22, [92, 116, null, 104, 127, 81, 109]),
    ] as const;
  }

  return [
    sales(2026, 70, 11, [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null]),
    sales(2025, 65, 12, [42, 51, 47, 53, 61, 58, 64, 69, 73, 70, 66, 75]),
  ] as const;
}

function PeriodPlanExample({
  scenario = 'sales',
  size = 'm',
  sizes = [size],
  title,
  selection: controlledSelection,
  onSelectionChange,
  cardRadius,
  appearance,
}: Pick<PeriodPlanCardProps, 'cardRadius' | 'appearance'> & {
  scenario?: 'sales' | 'support';
  size?: PeriodPlanSize;
  sizes?: readonly PeriodPlanSize[];
  title?: string;
  selection?: { rangeValue: string; periodId?: string };
  onSelectionChange?: (selection: {
    rangeValue: string;
    periodId?: string;
  }) => void;
}) {
  const ranges = getDemoRanges(scenario);
  const [localSelection, setLocalSelection] = useState(controlledSelection);
  const selection = controlledSelection ?? localSelection;
  const setSelection = onSelectionChange ?? setLocalSelection;
  const headingId = useId();
  const report = useRef<HTMLDialogElement>(null);
  const range =
    ranges.find(({ value }) => value === selection?.rangeValue) ?? ranges[0];
  const data = title ? { ...range.data, title } : range.data;
  const period =
    data.periods.find(({ id }) => id === selection?.periodId) ??
    data.periods.find(({ id }) => id === data.currentPeriodId);
  const selectedPeriodId = period?.id ?? data.currentPeriodId;
  const number = new Intl.NumberFormat('ru-RU');

  return (
    <>
      {sizes.map((cardSize) => (
        <PeriodPlanCard
          key={cardSize}
          data={data}
          size={cardSize}
          cardRadius={cardRadius}
          appearance={appearance}
          selectedPeriodId={selectedPeriodId}
          onSelectedPeriodChange={(periodId) =>
            setSelection({ rangeValue: range.value, periodId })
          }
          headerSelect={{
            label: scenario === 'sales' ? 'Год продаж' : 'Неделя обращений',
            value: range.value,
            options: ranges.map(({ label, value }) => ({ label, value })),
            onChange: (rangeValue) => setSelection({ rangeValue }),
          }}
          action={{
            label: `Открыть отчёт «${data.title}»`,
            onClick: () => report.current?.showModal(),
          }}
        />
      ))}
      <dialog ref={report} aria-labelledby={headingId}>
        <h2 id={headingId}>{data.title}</h2>
        <p>{period?.fullLabel ?? period?.label ?? data.periodLabel}</p>
        <dl>
          <dt>Факт</dt>
          <dd>
            {period?.actual == null
              ? 'Данных нет'
              : `${number.format(period.actual)} ${data.unit}`}
          </dd>
          <dt>План</dt>
          <dd>{`${number.format(data.targetPerPeriod)} ${data.unit}`}</dd>
        </dl>
        <button type="button" onClick={() => report.current?.close()}>
          Закрыть отчёт
        </button>
      </dialog>
    </>
  );
}

function SizeExamples({
  title,
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'start',
      }}
    >
      {children ??
        periodPlanSizes.map((size) => (
          <PeriodPlanExample key={size} size={size} title={title} />
        ))}
    </div>
  );
}

// Генератор метаданных читает вызовы getFuncAsString без завершающей запятой.
// prettier-ignore
const exampleCode = `import { PeriodPlanCard, periodPlanSizes, type PeriodPlanCardProps, type PeriodPlanData, type PeriodPlanSize } from '@daisforge/ui';
import { type ReactNode, useId, useRef, useState } from 'react';

${getFuncAsString(
  'packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx',
  'getDemoRanges'
)}

${getFuncAsString(
  'packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx',
  'PeriodPlanExample'
)}

${getFuncAsString(
  'packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx',
  'SizeExamples'
)}

// Продажи
<PeriodPlanExample />;

// Обращения поддержки
<PeriodPlanExample scenario="support" />;

// Одинаковые данные и общий выбор во всех размерах
<SizeExamples>
  <PeriodPlanExample sizes={periodPlanSizes} />
</SizeExamples>;

// Длинный заголовок
<SizeExamples title="Продажи корпоративным клиентам по долгосрочным договорам" />;
`;

export const Sales: Story = {
  name: 'Продажи по месяцам',
  ...storySourceDoc({ code: exampleCode }),
  render: () => <PeriodPlanExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      await canvas.findByRole('button', { name: /^Октябрь 2026/ }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Открыть отчёт «Продажи»' }),
    );
    const report = await canvas.findByRole('dialog', { name: 'Продажи' });
    await expect(within(report).getByText('Октябрь 2026')).toBeVisible();
    await userEvent.click(
      within(report).getByRole('button', { name: 'Закрыть отчёт' }),
    );

    await userEvent.click(canvas.getByRole('combobox'));
    await userEvent.click(await canvas.findByText('2025'));
    await expect(
      await canvas.findByRole('button', { name: /^Декабрь 2025/ }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole('combobox'));
    await userEvent.click(await canvas.findByText('2026'));
  },
};

export const Support: Story = {
  name: 'Обращения поддержки по дням',
  ...storySourceDoc({ code: exampleCode }),
  render: () => <PeriodPlanExample scenario="support" />,
};

async function checkSizeLayouts({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) {
  const cards = await within(canvasElement).findAllByRole('article');
  await expect(cards).toHaveLength(periodPlanSizes.length);
  await waitFor(async () => {
    const layouts = cards.map((card) => {
      const plot = card.querySelector('.recharts-surface');
      const bars = card.querySelectorAll('.recharts-bar-rectangle path');
      const action = within(card).getByRole('button', {
        name: /Открыть отчёт/,
      });
      const bounds = card.getBoundingClientRect();
      const button = action.getBoundingClientRect();

      return {
        plot: (plot?.getBoundingClientRect().height ?? 0) > 64,
        bars: bars.length > 1,
        action: button.bottom <= bounds.bottom && button.right <= bounds.right,
      };
    });
    await expect(layouts).toEqual(
      cards.map(() => ({ plot: true, bars: true, action: true })),
    );
  });
}

type PeriodArg = `period-${string}`;

type SizesArgs = typeof initialPeriodPlanAppearance & {
  scenario: 'sales' | 'support';
  rangeValue: string;
  cardRadius: number;
} & Partial<Record<PeriodArg, string>> &
  Partial<PeriodPlanCardProps>;

function periodArg(rangeValue: string): PeriodArg {
  return `period-${rangeValue}`;
}

const demoRanges = [...getDemoRanges('sales'), ...getDemoRanges('support')];
const defaultPeriods = Object.fromEntries(
  demoRanges.map(({ value, data }) => [periodArg(value), data.currentPeriodId]),
);

// В Controls список вариантов статичен. Для каждого диапазона показываем его селект.
const periodControls = Object.fromEntries(
  demoRanges.map(({ value, data }) => [
    periodArg(value),
    {
      name: 'Выбранный период',
      if: { arg: 'rangeValue', eq: value },
      options: data.periods.map(({ id }) => id),
      control: {
        type: 'select',
        labels: Object.fromEntries(
          data.periods.map(({ id, fullLabel, label }) => [
            id,
            fullLabel ?? label,
          ]),
        ),
      },
    },
  ]),
);

export const Sizes: StoryObj<SizesArgs> = {
  name: 'Размеры S, M и L',
  ...storySourceDoc({ code: exampleCode }),
  args: {
    scenario: 'sales',
    rangeValue: getDemoRanges('sales')[0].value,
    ...defaultPeriods,
    cardRadius: 20,
    ...initialPeriodPlanAppearance,
  },
  argTypes: {
    rangeValue: { table: { disable: true } },
    data: { table: { disable: true } },
    size: { table: { disable: true } },
    headerSelect: { table: { disable: true } },
    action: { table: { disable: true } },
    appearance: { table: { disable: true } },
    selectedPeriodId: { table: { disable: true } },
    onSelectedPeriodChange: { table: { disable: true } },
    scenario: {
      name: 'Данные',
      options: ['sales', 'support'],
      control: {
        type: 'inline-radio',
        labels: { sales: 'Продажи', support: 'Обращения поддержки' },
      },
    },
    ...periodControls,
    cardRadius: {
      name: 'Скругление карточки, px',
      control: { type: 'range', min: 8, max: 28, step: 1 },
    },
    bandFill: {
      name: 'Ширина столбцов, %',
      control: { type: 'range', min: 30, max: 90, step: 2 },
    },
    radius: {
      name: 'Скругление столбцов, px',
      control: { type: 'range', min: 0, max: 12, step: 4 },
    },
    muted: {
      name: 'Непрозрачность остальных столбцов',
      control: { type: 'range', min: 0.1, max: 0.6, step: 0.02 },
    },
    labels: { name: 'Значения над столбцами', control: 'boolean' },
  },
  render: function Render() {
    const [args, updateArgs] = useArgs<SizesArgs>();
    const {
      scenario,
      rangeValue,
      cardRadius,
      bandFill,
      radius,
      muted,
      labels,
    } = args;
    const ranges = getDemoRanges(scenario);
    const value =
      ranges.find((range) => range.value === rangeValue)?.value ??
      ranges[0].value;

    useEffect(() => {
      if (value !== rangeValue)
        updateArgs({ ...defaultPeriods, rangeValue: value });
    }, [rangeValue, updateArgs, value]);

    return (
      <SizeExamples>
        <PeriodPlanExample
          sizes={periodPlanSizes}
          scenario={scenario}
          selection={{ rangeValue: value, periodId: args[periodArg(value)] }}
          onSelectionChange={({ rangeValue: nextRange, periodId }) => {
            if (nextRange !== value) {
              updateArgs({ ...defaultPeriods, rangeValue: nextRange });
            } else if (periodId !== undefined) {
              updateArgs({ [periodArg(value)]: periodId });
            }
          }}
          cardRadius={cardRadius}
          appearance={{ bandFill, radius, muted, labels }}
        />
      </SizeExamples>
    );
  },
  play: checkSizeLayouts,
};

export const LongTitle: Story = {
  name: 'Длинный заголовок',
  ...storySourceDoc({ code: exampleCode }),
  render: () => (
    <SizeExamples title="Продажи корпоративным клиентам по долгосрочным договорам" />
  ),
  play: checkSizeLayouts,
};
