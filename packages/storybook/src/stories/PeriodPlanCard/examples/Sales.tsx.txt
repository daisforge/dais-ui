import { PeriodPlanCard, type PeriodPlanData } from '@daisforge/ui';
import { useState } from 'react';

const data: PeriodPlanData = {
  title: 'Продажи',
  unit: 'млн ₽',
  targetPerPeriod: 70,
  better: 'up',
  currentPeriodId: '2026-11',
  periods: [
    { id: '2026-10', label: 'окт', fullLabel: 'Октябрь 2026', actual: 89 },
    { id: '2026-11', label: 'ноя', fullLabel: 'Ноябрь 2026', actual: 84 },
    { id: '2026-12', label: 'дек', fullLabel: 'Декабрь 2026', actual: null },
  ],
};

export function SalesReport() {
  const [selectedPeriodId, setSelectedPeriodId] = useState(
    data.currentPeriodId,
  );
  return (
    <PeriodPlanCard
      data={data}
      periodLabel="IV квартал 2026"
      size="m"
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={setSelectedPeriodId}
      action={{
        label: 'Действие шаблона «Продажи»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
    />
  );
}
