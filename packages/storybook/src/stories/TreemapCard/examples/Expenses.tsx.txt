import { type CompositionCardData, TreemapCard } from '@daisforge/ui';

const data: CompositionCardData = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025 году',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
  ],
};

export function ExpensesExample() {
  return <TreemapCard data={data} periodLabel="за 2026 год" />;
}
