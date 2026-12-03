import type {
  GapAreaData,
  PaceAreaData,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';

const financial = { year: 2026, currentMonth: 11, unit: 'млн ₽' };
const support = { year: 2027, currentMonth: 10, unit: 'шт.' };

const toPeriods = (values: readonly (number | null)[]) =>
  values.map((actual, index) => ({ month: index + 1, actual }));

const pace = { ...financial, title: 'Эффект к плану', annualPlan: 700 };
const gap = { ...financial, title: 'Продажи' };
const salesActual = [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84, null];
const salesPlan = [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80];
const salesPeriods = toPeriods(salesActual).map((period, index) => ({
  ...period,
  plan: salesPlan[index] ?? null,
}));

const supportActual = [
  110,
  136,
  97,
  128,
  140,
  112,
  0,
  124,
  105,
  108,
  null,
  null,
];
const supportPlan = [100, 110, 100, 110, 110, 110, 110, 0, 110, 120, 110, 110];
// В сводном отчёте итог сентября известен, в помесячной выгрузке пропущен.
const supportGapPeriods = toPeriods(supportActual).map((period, index) => ({
  ...period,
  actual: period.month === 9 ? null : period.actual,
  plan: supportPlan[index] ?? null,
}));

const budget = { ...financial, title: 'Расходы к лимиту' };
const budgetGapPeriods = (periods: PaceAreaData['periods']) =>
  periods.map((period) => ({ ...period, plan: 60 }));
const currentBudget = toPeriods([
  57.312,
  61.2,
  55.8,
  63.25,
  56.9,
  59.43,
  62.3,
  60.7,
  61.02,
  57.75,
  58.2,
  null,
]);
const previousBudget = toPeriods([
  58.54, 60.25, 60.2, 60.45, 59.9, 64.32, 63.06, 62.07, 60.92, 63.75, 60.22,
  59.4,
]);

export const areaDemoData = {
  ok: {
    pace: {
      ...pace,
      periods: toPeriods([64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null]),
    },
    gap: { ...gap, periods: salesPeriods },
  },
  lag: {
    pace: {
      ...pace,
      periods: toPeriods([58, 52, 50, 41, 44, 47, 42, 53, 60, 62, 63, null]),
    },
    gap: {
      ...gap,
      periods: salesPeriods.map(({ actual, ...period }) => ({
        ...period,
        actual: actual === null ? null : Math.round(actual * 0.9),
      })),
    },
  },
  support: {
    pace: {
      ...support,
      title: 'Темп поддержки',
      annualPlan: 1200,
      periods: toPeriods(supportActual),
    },
    gap: { ...support, title: 'Обращения', periods: supportGapPeriods },
  },
  budget: {
    pace: { ...budget, annualPlan: 720, periods: currentBudget },
    gap: { ...budget, periods: budgetGapPeriods(currentBudget) },
  },
} satisfies Record<string, { pace: PaceAreaData; gap: GapAreaData }>;

export type AreaScenario = keyof typeof areaDemoData;

export const areaPreviousData = {
  ok: {
    pace: {
      ...pace,
      year: 2025,
      currentMonth: 12,
      annualPlan: 650,
      periods: toPeriods([48, 51, 52, 48, 53, 50, 59, 54, 60, 67, 65, 72]),
    },
    gap: {
      ...gap,
      year: 2025,
      currentMonth: 12,
      periods: toPeriods([45, 50, 51, 56, 55, 60, 62, 66, 64, 71, 72, 76]).map(
        (period, index) => ({ ...period, plan: salesPlan[index] ?? null }),
      ),
    },
  },
  lag: {
    pace: {
      ...pace,
      year: 2025,
      currentMonth: 12,
      annualPlan: 650,
      periods: toPeriods([45, 42, 48, 43, 46, 45, 52, 55, 60, 57, 59, 63]),
    },
    gap: {
      ...gap,
      year: 2025,
      currentMonth: 12,
      periods: toPeriods([39, 43, 48, 49, 50, 52, 56, 58, 61, 58, 63, 66]).map(
        (period, index) => ({ ...period, plan: salesPlan[index] ?? null }),
      ),
    },
  },
  support: {
    pace: {
      ...support,
      title: 'Темп поддержки',
      year: 2026,
      currentMonth: 12,
      annualPlan: 1100,
      periods: toPeriods([
        81, 103, 91, 95, 98, 102, 120, 115, 99, 110, 117, 123,
      ]),
    },
    gap: {
      ...support,
      title: 'Обращения',
      year: 2026,
      currentMonth: 12,
      periods: toPeriods([
        81, 103, 91, 95, 98, 102, 120, 115, 99, 110, 117, 123,
      ]).map((period, index) => ({
        ...period,
        plan: supportPlan[index] ?? null,
      })),
    },
  },
  budget: {
    pace: {
      ...budget,
      year: 2025,
      currentMonth: 12,
      annualPlan: 720,
      periods: previousBudget,
    },
    gap: {
      ...budget,
      year: 2025,
      currentMonth: 12,
      periods: budgetGapPeriods(previousBudget),
    },
  },
} satisfies Record<AreaScenario, { pace: PaceAreaData; gap: GapAreaData }>;

export const areaScenarios = [
  ['ok', 'Финансы · опережение'],
  ['lag', 'Финансы · отставание'],
  ['support', 'Обращения поддержки'],
  ['budget', 'Расходы · верхний лимит'],
] as const satisfies readonly (readonly [AreaScenario, string])[];
