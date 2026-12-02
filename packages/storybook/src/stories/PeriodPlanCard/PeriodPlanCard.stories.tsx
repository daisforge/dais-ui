import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
// eslint-disable-next-line import/no-extraneous-dependencies -- API превью входит в Storybook 8.
import { useArgs } from '@storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, waitFor, within } from '@storybook/test';
import {
  initialPeriodPlanAppearance,
  PeriodPlanCard,
  type PeriodPlanCardProps,
  type PeriodPlanData,
  type PeriodPlanSize,
  periodPlanSizes,
} from '@ui-kit/components/PeriodPlanCard';
import { type ReactNode, type RefObject, useId, useRef, useState } from 'react';

const meta: Meta<typeof PeriodPlanCard> = {
  title:
    'Графики/Аналитические шаблоны/Факт и план/Факт по периодам и общий план (PeriodPlanCard)',
  component: PeriodPlanCard,
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj<typeof PeriodPlanCard>;
type Scenario = 'sales' | 'support';
type Selection = { rangeValue: string; periodId?: string };
const longTitle = 'Продажи корпоративным клиентам по долгосрочным договорам';

function getDemoRanges(scenario: Scenario) {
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

const rangesByScenario = {
  sales: getDemoRanges('sales'),
  support: getDemoRanges('support'),
};

function PeriodReport({
  data,
  selectedPeriodId,
  report,
}: {
  data: PeriodPlanData;
  selectedPeriodId: string;
  report: RefObject<HTMLDialogElement>;
}) {
  const headingId = useId();
  const period = data.periods.find(({ id }) => id === selectedPeriodId);
  const number = new Intl.NumberFormat('ru-RU');
  return (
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
  );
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
  showAction = true,
  showRangeSelect = true,
}: Pick<PeriodPlanCardProps, 'cardRadius' | 'appearance'> & {
  scenario?: Scenario;
  size?: PeriodPlanSize;
  sizes?: readonly PeriodPlanSize[];
  title?: string;
  selection?: Selection;
  onSelectionChange?: (selection: Selection) => void;
  showAction?: boolean;
  showRangeSelect?: boolean;
}) {
  const ranges = rangesByScenario[scenario];
  const [localSelection, setLocalSelection] = useState(controlledSelection);
  const selection = controlledSelection ?? localSelection;
  const setSelection = onSelectionChange ?? setLocalSelection;
  const report = useRef<HTMLDialogElement>(null);
  const range =
    ranges.find(({ value }) => value === selection?.rangeValue) ?? ranges[0];
  const data = title ? { ...range.data, title } : range.data;
  const period =
    data.periods.find(({ id }) => id === selection?.periodId) ??
    data.periods.find(({ id }) => id === data.currentPeriodId);
  const selectedPeriodId = period?.id ?? data.currentPeriodId;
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
          headerSelect={
            showRangeSelect
              ? {
                  label:
                    scenario === 'sales' ? 'Год продаж' : 'Неделя обращений',
                  value: range.value,
                  options: ranges.map(({ label, value }) => ({ label, value })),
                  onChange: (rangeValue) => setSelection({ rangeValue }),
                }
              : undefined
          }
          action={
            showAction
              ? {
                  label: `Открыть отчёт «${data.title}»`,
                  onClick: () => report.current?.showModal(),
                }
              : undefined
          }
        />
      ))}
      {showAction && (
        <PeriodReport
          data={data}
          selectedPeriodId={selectedPeriodId}
          report={report}
        />
      )}
    </>
  );
}

function SizeExamples({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'start',
      }}
    >
      {children}
    </div>
  );
}

async function checkSizeLayouts({
  canvasElement,
  title = 'Продажи',
}: {
  canvasElement: HTMLElement;
  title?: string;
}) {
  const cards = await within(canvasElement).findAllByRole('article', {
    name: title,
  });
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
      const heading = within(card).getByRole('heading').getBoundingClientRect();
      const select = within(card).getByRole('combobox').getBoundingClientRect();
      const header = card.querySelector('header')?.getBoundingClientRect();

      return {
        plot: (plot?.getBoundingClientRect().height ?? 0) > 64,
        bars: bars.length > 1,
        action: button.bottom <= bounds.bottom && button.right <= bounds.right,
        header:
          header != null &&
          Math.abs(select.top - header.top) < 2 &&
          Math.abs(select.right - header.right) < 2 &&
          heading.right <= select.left,
      };
    });
    await expect(layouts).toEqual(
      cards.map(() => ({ plot: true, bars: true, action: true, header: true })),
    );
  });
}

type PeriodArg = `period-${string}`;

type PlaygroundArgs = typeof initialPeriodPlanAppearance & {
  rangeValue: string;
  size: PeriodPlanSize;
  cardRadius: number;
  showAction: boolean;
  showRangeSelect: boolean;
} & Partial<Record<PeriodArg, string>> &
  Partial<PeriodPlanCardProps>;

function periodArg(rangeValue: string): PeriodArg {
  return `period-${rangeValue}`;
}

const demoRanges = [...rangesByScenario.sales, ...rangesByScenario.support];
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

const defaultArgs: PlaygroundArgs = {
  rangeValue: rangesByScenario.sales[0].value,
  size: 'm',
  ...defaultPeriods,
  cardRadius: 20,
  showAction: true,
  showRangeSelect: true,
  ...initialPeriodPlanAppearance,
};

function getScenario(rangeValue: string): Scenario {
  return rangesByScenario.support.some(({ value }) => value === rangeValue)
    ? 'support'
    : 'sales';
}

function getAppearance({ bandFill, radius, muted, labels }: PlaygroundArgs) {
  return { bandFill, radius, muted, labels };
}

// prettier-ignore
const reportSource = getFuncAsString(
  'packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx',
  'PeriodReport'
);

function exampleSource(
  args: PlaygroundArgs,
  {
    sizes = [args.size],
    title,
    name = 'PeriodPlanExample',
    includePreamble = true,
  }: {
    sizes?: readonly PeriodPlanSize[];
    title?: string;
    name?: string;
    includePreamble?: boolean;
  } = {},
) {
  const { rangeValue, cardRadius, showAction, showRangeSelect } = args;
  const scenario = getScenario(rangeValue);
  const availableRanges = rangesByScenario[scenario];
  const range =
    availableRanges.find(({ value }) => value === rangeValue) ??
    availableRanges[0];
  const ranges = showRangeSelect ? availableRanges : [range];
  const selectedPeriodId =
    args[periodArg(range.value)] ?? range.data.currentPeriodId;
  const rangeLabel = scenario === 'sales' ? 'Год продаж' : 'Неделя обращений';
  const data = ranges.map((item) =>
    title ? { ...item, data: { ...item.data, title } } : item,
  );
  const props = `data={data}
        cardRadius={${cardRadius}}
        appearance={${JSON.stringify(getAppearance(args))}}
        selectedPeriodId={selectedPeriodId}
        onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${
          showRangeSelect
            ? `
        headerSelect={{
          label: ${JSON.stringify(rangeLabel)},
          value: range.value,
          options: ranges.map(({ label, value }) => ({ label, value })),
          onChange: (rangeValue) => setSelection({ rangeValue }),
        }}`
            : ''
        }${
    showAction
      ? `
        action={{
          label: 'Открыть отчёт «' + data.title + '»',
          onClick: () => report.current?.showModal(),
        }}`
      : ''
  }`;
  const cards =
    sizes.length === 1
      ? `<PeriodPlanCard size="${sizes[0]}" ${props} />`
      : `<div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(sizes)} as const).map((size) => (
        <PeriodPlanCard key={size} size={size} ${props} />
      ))}
    </div>`;

  const preamble = `import { PeriodPlanCard, type PeriodPlanData } from '@daisforge/ui';
import { ${
    showAction ? 'type RefObject, useId, useRef, ' : ''
  }useState } from 'react';

${showAction ? `${reportSource}\n\n` : ''}`;
  const rangesCode = JSON.stringify(data, null, 2).replace(/\n/g, '\n  ');
  return `${includePreamble ? preamble : ''}export function ${name}() {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${rangesCode};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(range.value)},
    periodId: ${JSON.stringify(selectedPeriodId)},
  });${showAction ? '\n  const report = useRef<HTMLDialogElement>(null);' : ''}
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <>
      ${cards}${
    showAction
      ? '\n      <PeriodReport data={data} selectedPeriodId={selectedPeriodId} report={report} />'
      : ''
  }
    </>
  );
}`;
}

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Песочница',
  parameters: {
    docs: {
      description: {
        story:
          'Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован.',
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: { args: PlaygroundArgs }) =>
          exampleSource(context.args),
      },
    },
  },
  args: defaultArgs,
  argTypes: {
    data: { table: { disable: true } },
    size: { name: 'Размер', options: periodPlanSizes, control: 'inline-radio' },
    headerSelect: { table: { disable: true } },
    action: { table: { disable: true } },
    appearance: { table: { disable: true } },
    selectedPeriodId: { table: { disable: true } },
    onSelectedPeriodChange: { table: { disable: true } },
    rangeValue: {
      name: 'Набор данных',
      options: demoRanges.map(({ value }) => value),
      control: {
        type: 'select',
        labels: Object.fromEntries(
          demoRanges.map(({ value, label, data }) => [
            value,
            `${data.title} · ${label}`,
          ]),
        ),
      },
    },
    ...periodControls,
    showAction: { name: 'Кнопка отчёта', control: 'boolean' },
    showRangeSelect: { name: 'Переключатель диапазона', control: 'boolean' },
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
    const [args, updateArgs] = useArgs<PlaygroundArgs>();
    const { rangeValue, cardRadius, size, showAction, showRangeSelect } = args;

    return (
      <PeriodPlanExample
        size={size}
        scenario={getScenario(rangeValue)}
        selection={{ rangeValue, periodId: args[periodArg(rangeValue)] }}
        onSelectionChange={({ rangeValue: nextRange, periodId }) =>
          updateArgs({
            rangeValue: nextRange,
            [periodArg(nextRange)]:
              periodId ?? defaultPeriods[periodArg(nextRange)],
          })
        }
        cardRadius={cardRadius}
        appearance={getAppearance(args)}
        showAction={showAction}
        showRangeSelect={showRangeSelect}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole('button', {
        name: /^Ноябрь 2026/,
        pressed: true,
      }),
    ).toHaveAccessibleName(/84/);
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(defaultArgs, { sizes: periodPlanSizes }),
  }),
  render: () => (
    <SizeExamples>
      <PeriodPlanExample sizes={periodPlanSizes} />
    </SizeExamples>
  ),
  play: checkSizeLayouts,
};

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({
    code: [
      exampleSource(defaultArgs, {
        sizes: periodPlanSizes,
        title: longTitle,
        name: 'LongTitleExample',
      }),
      exampleSource(
        {
          ...defaultArgs,
          size: 's',
          rangeValue: rangesByScenario.support[0].value,
        },
        {
          name: 'SupportExample',
          includePreamble: false,
        },
      ),
    ].join('\n\n'),
  }),
  render: () => (
    <SizeExamples>
      <PeriodPlanExample sizes={periodPlanSizes} title={longTitle} />
      <PeriodPlanExample scenario="support" size="s" />
    </SizeExamples>
  ),
  play: async ({ canvasElement }) => {
    await checkSizeLayouts({ canvasElement, title: longTitle });
    await expect(
      within(canvasElement).getByRole('article', {
        name: 'Обработано обращений',
      }),
    ).toBeVisible();
  },
};
