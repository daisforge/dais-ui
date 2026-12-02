import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import {
  type AreaAppearance,
  AreaPlanCard,
  type AreaPlanCardProps,
  type AreaSize,
} from '@ui-kit/components/AreaPlanCard';
import { useRef } from 'react';

import { areaDemoData, type AreaScenario, areaScenarios } from './data';

const meta: Meta<typeof AreaPlanCard> = {
  title: 'Графики/Аналитические шаблоны/Факт и план/Области (AreaPlanCard)',
  component: AreaPlanCard,
  tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj<typeof AreaPlanCard>;

const sizes = ['s', 'm', 'l'] as const satisfies readonly AreaSize[];
const variants = ['pace', 'gap'] as const;
const months = Array.from({ length: 12 }, (_, index) => index + 1);
const monthFormat = new Intl.DateTimeFormat('ru', { month: 'long' });

type PlaygroundArgs = AreaAppearance & {
  scenario: AreaScenario;
  variant: AreaPlanCardProps['variant'];
  size: AreaSize;
  currentMonth: 'dataset' | number;
  cardRadius: number;
  wholeDeviation: boolean;
  motion: boolean;
  showAction: boolean;
};

const defaultArgs: PlaygroundArgs = {
  scenario: 'ok',
  variant: 'pace',
  size: 'm',
  currentMonth: 'dataset',
  cardRadius: 20,
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
  glow: 0.35,
  wholeDeviation: true,
  motion: true,
  showAction: true,
};

function getCardProps({
  scenario,
  variant,
  size,
  currentMonth,
  cardRadius,
  curve,
  stroke,
  fill,
  glow,
  wholeDeviation,
  motion,
}: PlaygroundArgs): AreaPlanCardProps {
  const sample = areaDemoData[scenario];
  const selectedData = sample[variant];
  const month =
    currentMonth === 'dataset' ? selectedData.currentMonth : currentMonth;
  const options = {
    size,
    cardRadius,
    appearance: { curve, stroke, fill, glow },
    motion,
  };
  return variant === 'pace'
    ? {
        ...options,
        variant,
        data: { ...sample.pace, currentMonth: month },
        wholeDeviation,
      }
    : { ...options, variant, data: { ...sample.gap, currentMonth: month } };
}

function AreaReportCard(props: AreaPlanCardProps) {
  const report = useRef<HTMLDialogElement>(null);
  const { data } = props;
  const { title, year, unit, periods, currentMonth } = data;
  const monthLabel = new Intl.DateTimeFormat('ru', { month: 'long' });

  return (
    <>
      <AreaPlanCard
        {...props}
        action={{
          label: `Открыть отчёт «${title}»`,
          onClick: () => report.current?.showModal(),
        }}
      />
      <dialog ref={report} aria-label={`Отчёт «${title}»`}>
        <h2>
          {title} · {year}
        </h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Месяц</th>
              <th scope="col">Факт, {unit}</th>
            </tr>
          </thead>
          <tbody>
            {periods.map(({ month, actual }) => (
              <tr key={month}>
                <th scope="row">
                  {monthLabel.format(new Date(year, month - 1, 1))}
                </th>
                <td>
                  {(month <= currentMonth ? actual : null) ?? 'Нет данных'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={() => report.current?.close()}>
          Закрыть отчёт
        </button>
      </dialog>
    </>
  );
}

// prettier-ignore
const reportSource = getFuncAsString(
  'packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx',
  'AreaReportCard'
);

function exampleSource(
  cards: readonly AreaPlanCardProps[],
  showAction: boolean,
) {
  const component = showAction ? 'AreaReportCard' : 'AreaPlanCard';
  return `import { AreaPlanCard, type AreaPlanCardProps } from '@daisforge/ui';${
    showAction ? `\nimport { useRef } from 'react';\n\n${reportSource}` : ''
  }

const cards: AreaPlanCardProps[] = ${JSON.stringify(cards, null, 2)};

export function AreaPlanExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {cards.map((props) => (
        <${component} key={props.variant + '-' + props.size + '-' + props.data.title} {...props} />
      ))}
    </div>
  );
}`;
}

const galleryStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 16,
  alignItems: 'start',
} as const;

const sizeCards = sizes.map((size) => getCardProps({ ...defaultArgs, size }));
const variantCards: AreaPlanCardProps[] = [
  {
    variant: 'pace',
    size: 's',
    data: {
      ...areaDemoData.lag.pace,
      title: 'Эффект от автоматизации корпоративных процессов к годовому плану',
    },
    wholeDeviation: true,
  },
  { variant: 'gap', size: 'm', data: areaDemoData.support.gap },
  {
    variant: 'pace',
    size: 'm',
    data: {
      ...areaDemoData.support.pace,
      periods: areaDemoData.support.pace.periods.map((period) =>
        period.month === 9 ? { ...period, actual: null } : period,
      ),
    },
  },
];

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Песочница',
  args: defaultArgs,
  argTypes: {
    variant: {
      name: 'Вид сравнения',
      options: variants,
      control: {
        type: 'inline-radio',
        labels: { pace: 'Темп', gap: 'По месяцам' },
      },
    },
    scenario: {
      name: 'Данные',
      options: areaScenarios.map(([id]) => id),
      control: { type: 'select', labels: Object.fromEntries(areaScenarios) },
    },
    size: { name: 'Размер', options: sizes, control: 'inline-radio' },
    currentMonth: {
      name: 'Текущий месяц',
      options: ['dataset', ...months],
      control: {
        type: 'select',
        labels: {
          ...Object.fromEntries(
            months.map((month) => [
              month,
              monthFormat.format(new Date(2026, month - 1, 1)),
            ]),
          ),
          dataset: 'Из набора данных',
        },
      },
    },
    cardRadius: {
      name: 'Скругление карточки, px',
      control: { type: 'range', min: 8, max: 28, step: 1 },
    },
    curve: {
      name: 'Форма линии',
      options: ['smooth', 'straight'],
      control: {
        type: 'inline-radio',
        labels: { smooth: 'Плавная', straight: 'Прямая' },
      },
    },
    stroke: {
      name: 'Толщина линии, px',
      control: { type: 'range', min: 1, max: 5, step: 1 },
    },
    fill: {
      name: 'Непрозрачность области',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    glow: {
      name: 'Свечение карточки',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    motion: { name: 'Анимация', control: 'boolean' },
    wholeDeviation: {
      name: 'Округлять отклонение до целого',
      if: { arg: 'variant', eq: 'pace' },
      control: 'boolean',
    },
    showAction: { name: 'Кнопка отчёта', control: 'boolean' },
  },
  parameters: {
    controls: { exclude: ['data', 'action', 'appearance'] },
    docs: {
      description: {
        story:
          'Сравните темп и помесячный разрыв на финансовых данных и обращениях поддержки.',
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: { args: PlaygroundArgs }) =>
          exampleSource([getCardProps(context.args)], context.args.showAction),
      },
    },
  },
  render: (args) => {
    const props = getCardProps(args);
    // У нового набора или текущего месяца стартовый выбор берётся из данных.
    const key = `${args.scenario}-${props.data.currentMonth}`;
    return args.showAction ? (
      <AreaReportCard key={key} {...props} />
    ) : (
      <AreaPlanCard key={key} {...props} />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('slider', { name: 'Месяц графика' }),
    ).toHaveAttribute('aria-valuetext', 'Ноябрь');
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  name: 'Размеры',
  ...storySourceDoc({ code: exampleSource(sizeCards, true) }),
  render: () => (
    <div style={galleryStyle}>
      {sizeCards.map((props) => (
        <AreaReportCard key={props.size} {...props} />
      ))}
    </div>
  ),
};

export const Variants: Story = {
  name: 'Варианты',
  ...storySourceDoc({ code: exampleSource(variantCards, true) }),
  render: () => (
    <div style={galleryStyle}>
      {variantCards.map((props) => (
        <AreaReportCard key={props.data.title} {...props} />
      ))}
    </div>
  ),
};
