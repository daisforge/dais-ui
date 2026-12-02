import type { CompositionCardData } from '@ui-kit/components/DonutCard';
import { useState } from 'react';

export const expenses = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  period: '2026',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
} satisfies CompositionCardData;

export const support = {
  title: 'Обращения по каналам',
  shortTitle: 'Обращения',
  period: 'Ноябрь',
  unit: 'шт.',
  previousTotal: 1100,
  comparisonLabel: 'к октябрю',
  items: [
    { id: 'chat', name: 'Чат', value: 540 },
    { id: 'phone', name: 'Телефон', value: 300 },
    { id: 'email', name: 'Почта', value: 180 },
    { id: 'portal', name: 'Портал', value: 120 },
    { id: 'office', name: 'Офис', value: 60 },
  ],
} satisfies CompositionCardData;

// В атласе известны итоги предыдущих периодов. Разбивка нужна для демонстрации селекта.
const previousExpenses = {
  title: expenses.title,
  shortTitle: expenses.shortTitle,
  unit: expenses.unit,
  period: '2025',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 164 },
    { id: 'it', name: 'ИТ', value: 83 },
    { id: 'rent', name: 'Аренда', value: 48 },
    { id: 'marketing', name: 'Маркетинг', value: 42 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
} satisfies CompositionCardData;

const previousSupport = {
  title: support.title,
  shortTitle: support.shortTitle,
  unit: support.unit,
  period: 'Октябрь',
  items: [
    { id: 'chat', name: 'Чат', value: 490 },
    { id: 'phone', name: 'Телефон', value: 280 },
    { id: 'email', name: 'Почта', value: 170 },
    { id: 'portal', name: 'Портал', value: 110 },
    { id: 'office', name: 'Офис', value: 50 },
  ],
} satisfies CompositionCardData;

const scenarios = {
  expenses: [expenses, previousExpenses],
  support: [support, previousSupport],
} as const;

export type CompositionScenario = keyof typeof scenarios;

export function useCompositionPeriod(scenario: CompositionScenario) {
  const [picked, setPicked] = useState<{
    scenario: CompositionScenario;
    period: string;
  }>();
  const versions = scenarios[scenario];
  const selected =
    picked?.scenario === scenario
      ? versions.find(({ period }) => period === picked.period)
      : undefined;
  const data = selected ?? versions[0];
  return {
    data,
    headerSelect: {
      label: 'Период',
      value: data.period,
      options: versions.map(({ period }) => ({ label: period, value: period })),
      onChange: (period: string) => setPicked({ scenario, period }),
    },
  };
}
