import { PeriodPlanCard, type PeriodPlanData } from '@daisforge/ui';

const data: PeriodPlanData = {
  title: 'Время обработки обращения',
  unit: 'мин',
  targetPerPeriod: 20,
  better: 'down',
  currentPeriodId: '2026-11-25',
  periods: [
    { id: '2026-11-23', label: 'пн', fullLabel: '23 ноября 2026', actual: 22 },
    { id: '2026-11-24', label: 'вт', fullLabel: '24 ноября 2026', actual: 18 },
    { id: '2026-11-25', label: 'ср', fullLabel: '25 ноября 2026', actual: 16 },
    {
      id: '2026-11-26',
      label: 'чт',
      fullLabel: '26 ноября 2026',
      actual: null,
    },
  ],
};

export function SupportReport() {
  return (
    <PeriodPlanCard
      data={data}
      periodLabel="23–29 ноября 2026"
      size="s"
      action={{
        label: 'Действие шаблона «Время обработки обращения»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}
    />
  );
}
