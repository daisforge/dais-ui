import type { KpiCardProps } from '@ui-kit/components/Charts/ChartCards/KpiCard';

import { getKpiDemos } from '../../KpiCard/demo-data';

const rubles = 'млн ₽';
const months = [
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
];

const points = (values: readonly number[]) =>
  values.map((value, index) => ({ label: months[index] ?? '', value }));

const quarters = ['I кв.', 'II кв.', 'III кв.'];
const quarterPoints = (values: readonly number[]) =>
  values.map((value, index) => ({ label: quarters[index] ?? '', value }));

const people = {
  title: 'Численность',
  subtitle: 'Ноябрь 2026',
  value: 12115,
  unit: 'чел.',
  compare: { base: 12430, label: 'к плану' },
  better: 'up',
  series: points([
    11980, 12010, 12040, 12065, 12080, 12095, 12070, 12090, 12105, 12110, 12115,
  ]),
  accent: 'orchid',
} satisfies KpiCardProps;

const it = {
  title: 'Расходы на ИТ',
  subtitle: 'Ноябрь 2026',
  value: 12,
  unit: rubles,
  compare: { base: 13, label: 'к октябрю' },
  better: 'down',
  series: points([14, 13, 15, 14, 15, 14, 13, 14, 14, 13, 12]),
  accent: 'green',
} satisfies KpiCardProps;

const novemberExpenses = 57;
const progress = getKpiDemos('progress').original;
const budget = {
  title: 'Исполнение бюджета',
  subtitle: 'Январь–ноябрь 2026',
  value: 675,
  unit: rubles,
  plan: 744,
  expected: progress.expected,
  accent: 'blue',
} satisfies KpiCardProps;

export const kpiReports = {
  'kpi-people': {
    current: people,
    alternate: {
      ...people,
      subtitle: 'III квартал 2026',
      value: 12105,
      compare: { ...people.compare, base: 12400 },
      series: quarterPoints([12040, 12095, 12105]),
    },
  },
  'kpi-it': {
    current: it,
    alternate: {
      ...it,
      subtitle: 'III квартал 2026',
      value: 41,
      compare: { base: 43, label: 'ко II кварталу' },
      series: quarterPoints([42, 43, 41]),
    },
  },
  'kpi-budget': {
    current: budget,
    alternate: {
      ...budget,
      subtitle: 'Ноябрь 2026',
      value: novemberExpenses,
      plan: budget.plan / 12,
      expected: 25 / 30,
    },
  },
} satisfies Record<string, { current: KpiCardProps; alternate: KpiCardProps }>;

export const kpiBudgetPair = [
  {
    title: 'Бюджет на год',
    subtitle: 'План 2026',
    value: 744,
    unit: rubles,
    accent: 'malachite',
  },
  {
    title: 'Расходы, ноябрь',
    value: novemberExpenses,
    unit: rubles,
    compare: { base: 60, label: 'к октябрю' },
    better: 'down',
    accent: 'malachite',
  },
] satisfies [KpiCardProps, KpiCardProps];

export const kpiProgressPair = [
  { ...progress, subtitle: 'Заявка, план 2026', periodLabel: undefined },
  {
    title: 'Закрыто вакансий',
    subtitle: 'Январь–ноябрь 2026',
    value: 452,
    plan: 520,
    expected: progress.expected,
    accent: 'electric-blue',
  },
] satisfies [KpiCardProps, KpiCardProps];
