import { AreaPlanCard, type PaceAreaData } from '@daisforge/ui';
import { useState } from 'react';

const current: PaceAreaData = {
  title: 'Эффект к плану',
  unit: 'млн ₽',
  year: 2026,
  currentMonth: 4,
  annualPlan: 700,
  periods: [
    { month: 1, actual: 64 },
    { month: 2, actual: 60 },
    { month: 3, actual: 55 },
    { month: 4, actual: 47 },
  ],
};

const previous: PaceAreaData = {
  ...current,
  year: 2025,
  annualPlan: 650,
  periods: [
    { month: 1, actual: 48 },
    { month: 2, actual: 51 },
    { month: 3, actual: 52 },
    { month: 4, actual: 48 },
  ],
};

export function FinanceReport() {
  const [year, setYear] = useState('2026');
  const data = year === '2026' ? current : previous;

  return (
    <AreaPlanCard
      variant="pace"
      data={data}
      size="m"
      wholeDeviation
      headerSelect={{
        label: 'Год отчёта',
        value: year,
        options: [
          { value: '2026', label: '2026' },
          { value: '2025', label: '2025' },
        ],
        onChange: setYear,
      }}
      action={{
        label: 'Действие шаблона «Эффект к плану»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
    />
  );
}
