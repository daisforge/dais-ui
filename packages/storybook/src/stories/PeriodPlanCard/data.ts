import type { PeriodPlanData } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';

type Scenario = 'sales' | 'support';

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

export const rangesByScenario = {
  sales: getDemoRanges('sales'),
  support: getDemoRanges('support'),
};
