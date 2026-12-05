import type { TrendForecastData, TrendForecastPeriod } from '../types';

interface ForecastRow {
  month: number;
  fact: number | null;
  plan: number | null;
  fc: number | null;
}

const monthCount = 12;
const trendMonths = 6;

function finiteValue(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function projectTrend(rows: ForecastRow[], currentMonth: number): void {
  const currentFact = rows[currentMonth - 1]?.fact ?? null;
  if (currentFact === null || currentMonth === monthCount) return;

  const recent = rows
    .slice(Math.max(0, currentMonth - trendMonths), currentMonth)
    .flatMap(({ month, fact }) => (fact === null ? [] : [{ month, fact }]));
  if (recent.length < 2) return;

  const meanMonth =
    recent.reduce((sum, { month }) => sum + month, 0) / recent.length;
  const meanFact =
    recent.reduce((sum, { fact }) => sum + fact, 0) / recent.length;
  const variance = recent.reduce(
    (sum, { month }) => sum + (month - meanMonth) ** 2,
    0,
  );
  const covariance = recent.reduce(
    (sum, { month, fact }) => sum + (month - meanMonth) * (fact - meanFact),
    0,
  );
  const slope = covariance / variance;
  const wholeUnits = recent.every(({ fact }) => Number.isInteger(fact));

  for (const row of rows.slice(currentMonth)) {
    const projection = currentFact + slope * (row.month - currentMonth);
    row.fc = finiteValue(wholeUnits ? Math.round(projection) : projection);
  }
}

export function buildForecastRows(data: TrendForecastData): ForecastRow[] {
  const periods = new Map<number, TrendForecastPeriod>(
    data.periods.map((period) => [period.month, period]),
  );
  const rows = Array.from({ length: monthCount }, (_, index) => {
    const month = index + 1;
    const period = periods.get(month);
    const fact =
      month <= data.currentMonth ? finiteValue(period?.actual) : null;
    const plan = finiteValue(period?.plan);
    const forecast =
      data.forecastMode === 'provided' && month > data.currentMonth
        ? finiteValue(period?.forecast)
        : null;

    return {
      month,
      fact,
      plan,
      fc: month === data.currentMonth ? fact : forecast,
    };
  });

  if (data.forecastMode !== 'provided') projectTrend(rows, data.currentMonth);
  return rows;
}

export function getYearEndForecast(
  rows: readonly ForecastRow[],
  currentMonth: number,
) {
  const december = rows[rows.length - 1];
  return december && december.month > currentMonth ? december.fc : null;
}
