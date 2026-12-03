import { type CompositionCardData, DonutCard } from '@daisforge/ui';

const expenses: CompositionCardData = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  unit: 'млн ₽',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
};

export function Expenses() {
  return (
    <DonutCard
      data={expenses}
      periodLabel="2026"
      size="s"
      layout="list"
      maxParts={4}
      action={{
        label: 'Подробнее',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
    />
  );
}
