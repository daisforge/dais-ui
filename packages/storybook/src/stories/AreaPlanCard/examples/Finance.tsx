import { AreaPlanCard, type PaceAreaData } from '@daisforge/ui';

const data: PaceAreaData = {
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

export function FinanceReport() {
  return <AreaPlanCard variant="pace" data={data} size="m" wholeDeviation />;
}
