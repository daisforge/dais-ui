import {
  PeriodPlanCard,
  type PeriodPlanData,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';

// Строки таблицы: факт по дням, у будущих дней факта нет.
const rows: { date: string; day: string; tickets: number | null }[] = [
  { date: '2026-11-23', day: 'пн', tickets: 46 },
  { date: '2026-11-24', day: 'вт', tickets: 58 },
  { date: '2026-11-25', day: 'ср', tickets: 51 },
  { date: '2026-11-26', day: 'чт', tickets: null },
];

const data: PeriodPlanData = {
  title: 'Обработано обращений',
  unit: 'шт.',
  targetPerPeriod: 50,
  currentPeriodId: '2026-11-25',
  periods: rows.map((row) => ({
    id: row.date,
    label: row.day,
    actual: row.tickets,
  })),
};

export default function Example() {
  return (
    <PeriodPlanCard
      size="m"
      data={data}
      better="up"
      periodLabel="23–29 ноября"
    />
  );
}
