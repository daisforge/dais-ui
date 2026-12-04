import {
  chartCardAccentControl,
  chartCardGlowControl,
  chartCardValueDigitsControl,
} from '@df-storybook/utils/chartCardControls';
import type { ArgTypes } from '@storybook/react';
import type { CompositionCardData } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { useState } from 'react';

export const expenses = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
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
  items: [
    { id: 'chat', name: 'Чат', value: 490 },
    { id: 'phone', name: 'Телефон', value: 280 },
    { id: 'email', name: 'Почта', value: 170 },
    { id: 'portal', name: 'Портал', value: 110 },
    { id: 'office', name: 'Офис', value: 50 },
  ],
} satisfies CompositionCardData;

export const compositionScenarios = {
  expenses: [
    { id: '2026', label: '2026', data: expenses },
    { id: '2025', label: '2025', data: previousExpenses },
  ],
  support: [
    { id: '2026-11', label: 'Ноябрь', data: support },
    { id: '2026-10', label: 'Октябрь', data: previousSupport },
  ],
} as const;

export type CompositionScenario = keyof typeof compositionScenarios;
export type CompositionReport = {
  id: string;
  label: string;
  data: CompositionCardData;
};
export type CompositionPeriods = readonly [
  CompositionReport,
  ...CompositionReport[],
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
  shareDigits: {
    name: 'Точность долей',
    control: 'inline-radio',
    options: [0, 1],
    description: 'Число знаков после запятой у долей.',
  },
  valueDigits: chartCardValueDigitsControl,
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
  accent: chartCardAccentControl,
  cardGlow: chartCardGlowControl,
} satisfies Partial<ArgTypes>;

export function useCompositionPeriod(
  versions: CompositionPeriods,
  periodSelect = true,
) {
  const [picked, setPicked] = useState<{
    versions: CompositionPeriods;
    id: string;
  }>();
  const withSelect = periodSelect && versions.length > 1;
  const selected =
    withSelect && picked?.versions === versions
      ? versions.find(({ id }) => id === picked.id)
      : undefined;
  const { data, id, label: periodLabel } = selected ?? versions[0];
  return {
    data,
    periodLabel,
    headerSelect: withSelect
      ? {
          label: 'Период',
          value: id,
          options: versions.map(({ id: value, label }) => ({
            label,
            value,
          })),
          onChange: (nextId: string) => setPicked({ versions, id: nextId }),
        }
      : undefined,
  };
}
