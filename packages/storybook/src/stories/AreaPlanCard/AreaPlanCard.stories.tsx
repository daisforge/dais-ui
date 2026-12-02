import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react';
import {
  AreaPlanCard,
  type AreaPlanCardProps,
} from '@ui-kit/components/AreaPlanCard';
import { useRef } from 'react';

import { areaDemoData, type AreaScenario, areaScenarios } from './data';

interface Args {
  scenario: AreaScenario;
}

const meta = {
  title: 'Графики/Карточки/AreaPlanCard',
  component: AreaPlanCard,
  tags: ['!autodocs'],
  args: { scenario: 'ok' },
  argTypes: {
    scenario: {
      name: 'Данные',
      options: areaScenarios.map(([id]) => id),
      control: { type: 'select', labels: Object.fromEntries(areaScenarios) },
    },
  },
} satisfies Meta<Args & AreaPlanCardProps>;

export default meta;
type Story = StoryObj<Args>;

function AreaSizes({
  scenario,
  variant,
}: Args & { variant: AreaPlanCardProps['variant'] }) {
  const sample = areaDemoData[scenario];
  const report = useRef<HTMLDialogElement>(null);
  const { title, year, unit, periods } = sample[variant];
  const action = {
    label: `Открыть отчёт «${title}»`,
    onClick: () => report.current?.showModal(),
  };
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
        alignItems: 'start',
      }}
    >
      {(['s', 'm', 'l'] as const).map((size) =>
        variant === 'pace' ? (
          <AreaPlanCard
            key={size}
            size={size}
            variant="pace"
            data={sample.pace}
            action={action}
            wholeDeviation={scenario !== 'support'}
          />
        ) : (
          <AreaPlanCard
            key={size}
            size={size}
            variant="gap"
            data={sample.gap}
            action={action}
          />
        ),
      )}
      <dialog ref={report} aria-label={`Отчёт «${title}»`}>
        <h2>
          {title} · {year}
        </h2>
        <table>
          <thead>
            <tr>
              <th>Месяц</th>
              <th>Факт, {unit}</th>
            </tr>
          </thead>
          <tbody>
            {periods.map(({ month, actual }) => (
              <tr key={month}>
                <th scope="row">
                  {new Intl.DateTimeFormat('ru', { month: 'long' }).format(
                    new Date(year, month - 1, 1),
                  )}
                </th>
                <td>{actual ?? 'Нет данных'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={() => report.current?.close()}>
          Закрыть отчёт
        </button>
      </dialog>
    </div>
  );
}

export const Pace: Story = {
  name: 'Отклонение от темпа',
  ...storySourceDoc({
    code: `import { AreaPlanCard } from '@daisforge/ui';

<AreaPlanCard variant="pace" size="m" data={{
  title: 'Эффект к плану', unit: 'млн ₽', year: 2026,
  currentMonth: 2, annualPlan: 700,
  periods: [{ month: 1, actual: 64 }, { month: 2, actual: 60 }],
}} />;`,
  }),
  render: (args) => <AreaSizes {...args} variant="pace" />,
};

export const Gap: Story = {
  name: 'Разрыв с планом по месяцам',
  ...storySourceDoc({
    code: `import { AreaPlanCard } from '@daisforge/ui';

<AreaPlanCard variant="gap" size="s" data={{
  title: 'Продажи', unit: 'млн ₽', year: 2026, currentMonth: 2,
  periods: [{ month: 1, actual: 52, plan: 55 }, { month: 2, actual: 58, plan: 55 }],
}} />;`,
  }),
  render: (args) => <AreaSizes {...args} variant="gap" />,
};
