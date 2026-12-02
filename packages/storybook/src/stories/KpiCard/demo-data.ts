import type { KpiCardProps } from '@ui-kit/components/KpiCard';

export type KpiKind = 'number' | 'delta' | 'spark' | 'progress';
export const kpiPeriods = {
  '2026-11': 'Ноябрь',
  '2026-10': 'Октябрь',
};
export type KpiDemoPeriod = keyof typeof kpiPeriods;

export function getKpiDemos(kind: KpiKind, period: KpiDemoPeriod = '2026-11') {
  const months = [
    'янв',
    'фев',
    'мар',
    'апр',
    'май',
    'июн',
    'июл',
    'авг',
    'сен',
    'окт',
    'ноя',
  ];
  const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52] as const;
  const supportRequests = [78, 82, 81, 87, 85, 89, 87, 91, 94, 89, 96] as const;

  // Демонстрация рассчитывает темп на дату отчёта, чтобы он не менялся день ото дня.
  const reportDate = Date.parse(`${period}-25`);
  const kpiLinearPace = (start: string, end: string) =>
    (reportDate - Date.parse(start)) / (Date.parse(end) - Date.parse(start));
  const november = period === '2026-11';
  const lastMonth = november ? 10 : 9;
  const baseMonth = november ? 9 : 8;
  const periodLabel = kpiPeriods[period];
  const previousMonth = november ? 'к октябрю' : 'к сентябрю';
  const periodSubtitle = `${periodLabel} 2026`;

  // Родственные показатели используют одно семейство цветов. Расходы окрашиваются по смыслу изменения.
  const original: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Плановая численность',
      subtitle: `План на 01.01.2027 · ${periodLabel}`,
      value: november ? 1318 : 1296,
      unit: 'ПШЕ',
      note: '14 подразделений',
      accent: 'orchid',
      period: periodLabel,
    },
    delta: {
      title: 'Финансовый эффект',
      subtitle: periodSubtitle,
      value: november ? 740 : 710,
      unit: 'млн ₽',
      compare: { base: 650, label: 'к БП 2026' },
      better: 'up',
      accent: 'blue',
      period: periodLabel,
    },
    spark: {
      title: 'Расходы на ИТ',
      subtitle: periodSubtitle,
      value: expenses[lastMonth],
      unit: 'млн ₽',
      compare: { base: expenses[baseMonth], label: previousMonth },
      better: 'down',
      series: expenses.slice(0, lastMonth + 1).map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: periodLabel,
    },
    progress: {
      title: 'Подтверждённый эффект',
      subtitle: periodSubtitle,
      value: november ? 650 : 566,
      unit: 'млн ₽',
      plan: 700,
      expected: kpiLinearPace('2026-01-01', '2026-12-31'),
      accent: 'electric-blue',
      period: periodLabel,
    },
  };

  const alternate: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Доля автоответов',
      subtitle: periodSubtitle,
      value: november ? 78.4 : 76.2,
      unit: '%',
      digits: 1,
      note: 'По обращениям в поддержку',
      accent: 'orchid',
      period: periodLabel,
    },
    delta: {
      title: 'Доступность сервисов',
      subtitle: periodSubtitle,
      value: november ? 99.3 : 99.8,
      unit: '%',
      digits: 1,
      compare: { base: november ? 99.8 : 99.6, label: previousMonth },
      better: 'up',
      accent: 'blue',
      period: periodLabel,
    },
    spark: {
      title: 'Заявки в поддержку',
      subtitle: periodSubtitle,
      value: supportRequests[lastMonth],
      unit: 'шт.',
      compare: { base: supportRequests[baseMonth], label: previousMonth },
      better: 'down',
      series: supportRequests.slice(0, lastMonth + 1).map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: periodLabel,
    },
    progress: {
      title: 'Обновление терминалов',
      subtitle: `План на IV квартал · ${periodLabel}`,
      value: november ? 164 : 82,
      plan: 400,
      expected: kpiLinearPace('2026-10-01', '2026-12-31'),
      accent: 'electric-blue',
      period: periodLabel,
    },
  };
  return { original: original[kind], alternate: alternate[kind] };
}
