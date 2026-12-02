import type { ArgTypes } from '@storybook/react';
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

export const compositionScenarios = {
  expenses: [expenses, previousExpenses],
  support: [support, previousSupport],
} as const;

export type CompositionScenario = keyof typeof compositionScenarios;
export type CompositionPeriods = readonly [
  CompositionCardData & { period: string },
  ...(CompositionCardData & { period: string })[],
];

export const compositionArgTypes = {
  scenario: {
    name: 'Данные',
    options: ['expenses', 'support'],
    control: {
      type: 'select',
      labels: { expenses: 'Расходы', support: 'Обращения' },
    },
  },
  periodSelect: { name: 'Селект периода', control: 'boolean' },
  size: {
    name: 'Размер',
    control: { type: 'inline-radio', labels: { s: 'S', m: 'M' } },
    options: ['s', 'm'],
    description: 'S — 250 × 250 px, M — 510 × 250 px.',
  },
  digits: {
    name: 'Точность долей',
    control: 'inline-radio',
    options: [0, 1],
    description: 'Число знаков после запятой у долей.',
  },
  maxParts: {
    name: 'Предел категорий',
    control: { type: 'range', min: 2, max: 6, step: 1 },
    description: 'Предел числа категорий вместе с «Прочим».',
  },
  cardRadius: {
    name: 'Скругление карточки',
    control: { type: 'number', min: 0 },
    description: 'Скругление карточки в пикселях.',
  },
} satisfies Partial<ArgTypes>;

export function useCompositionPeriod(
  versions: CompositionPeriods,
  periodSelect = true,
) {
  const [picked, setPicked] = useState<{
    versions: CompositionPeriods;
    period: string;
  }>();
  const withSelect = periodSelect && versions.length > 1;
  const selected =
    withSelect && picked?.versions === versions
      ? versions.find(({ period }) => period === picked.period)
      : undefined;
  const data = selected ?? versions[0];
  return {
    data,
    headerSelect: withSelect
      ? {
          label: 'Период',
          value: data.period,
          options: versions.map(({ period }) => ({
            label: period,
            value: period,
          })),
          onChange: (period: string) => setPicked({ versions, period }),
        }
      : undefined,
  };
}
