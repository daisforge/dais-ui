import {
  TrendCard,
  type TrendForecastData,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';

// Строки таблицы: факт есть у прошедших месяцев, прогноз — у будущих.
const rows: {
  month: number;
  fact: number | null;
  plan: number;
  forecast: number | null;
}[] = [
  { month: 7, fact: 87, plan: 89, forecast: null },
  { month: 8, fact: 88, plan: 90, forecast: null },
  { month: 9, fact: 91, plan: 91, forecast: null },
  { month: 10, fact: null, plan: 92, forecast: 92 },
  { month: 11, fact: null, plan: 93, forecast: 94 },
  { month: 12, fact: null, plan: 94, forecast: 95 },
];

const data: TrendForecastData = {
  title: 'Доля обращений, решённых в срок',
  unit: '%',
  year: 2026,
  currentMonth: 9,
  forecastMode: 'provided',
  periods: rows.map((row) => ({
    month: row.month,
    actual: row.fact,
    plan: row.plan,
    forecast: row.forecast,
  })),
};

export default function Example() {
  return <TrendCard variant="forecast" size="m" data={data} />;
}
