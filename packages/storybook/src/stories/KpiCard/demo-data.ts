import type { KpiCardProps } from '@ui-kit/components/KpiCard';

export type KpiKind = 'number' | 'delta' | 'spark' | 'progress';

export function getKpiDemos(kind: KpiKind) {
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
  const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52];
  const supportRequests = [78, 82, 81, 87, 85, 89, 87, 91, 94, 89, 96];

  // Демонстрация рассчитывает темп на дату отчёта, чтобы он не менялся день ото дня.
  const reportDate = Date.parse('2026-11-25');
  const kpiLinearPace = (start: string, end: string) =>
    (reportDate - Date.parse(start)) / (Date.parse(end) - Date.parse(start));

  // Родственные показатели используют одно семейство цветов. Расходы окрашиваются по смыслу изменения.
  const original: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Плановая численность',
      subtitle: 'на 01.01.2027',
      value: 1318,
      unit: 'ПШЕ',
      note: '14 подразделений',
      accent: 'orchid',
      period: 'Месяц',
    },
    delta: {
      title: 'Финансовый эффект',
      subtitle: 'Заявка, план 2026',
      value: 740,
      unit: 'млн ₽',
      compare: { base: 650, label: 'к БП 2026' },
      better: 'up',
      accent: 'blue',
      period: 'Месяц',
    },
    spark: {
      title: 'Расходы на ИТ',
      subtitle: 'Ноябрь 2026',
      value: 52,
      unit: 'млн ₽',
      compare: { base: 55, label: 'к октябрю' },
      better: 'down',
      series: expenses.map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: 'Месяц',
    },
    progress: {
      title: 'Подтверждённый эффект',
      subtitle: 'Заявка, план 2026',
      value: 650,
      unit: 'млн ₽',
      plan: 700,
      expected: kpiLinearPace('2026-01-01', '2026-12-31'),
      accent: 'electric-blue',
      period: 'Месяц',
    },
  };

  const alternate: Record<KpiKind, KpiCardProps> = {
    number: {
      title: 'Доля автоответов',
      subtitle: 'Ноябрь 2026',
      value: 78.4,
      unit: '%',
      digits: 1,
      note: 'По обращениям в поддержку',
      accent: 'orchid',
      period: 'Месяц',
    },
    delta: {
      title: 'Доступность сервисов',
      subtitle: 'Ноябрь 2026',
      value: 99.3,
      unit: '%',
      digits: 1,
      compare: { base: 99.8, label: 'к октябрю' },
      better: 'up',
      accent: 'blue',
      period: 'Месяц',
    },
    spark: {
      title: 'Заявки в поддержку',
      subtitle: 'Ноябрь 2026',
      value: 96,
      unit: 'шт.',
      compare: { base: 89, label: 'к октябрю' },
      better: 'down',
      series: supportRequests.map((value, index) => ({
        label: months[index] ?? '',
        value,
      })),
      accent: 'malachite',
      toneColor: true,
      period: 'Месяц',
    },
    progress: {
      title: 'Обновление терминалов',
      subtitle: 'План на IV квартал',
      value: 164,
      plan: 400,
      expected: kpiLinearPace('2026-10-01', '2026-12-31'),
      accent: 'electric-blue',
      period: 'Квартал',
    },
  };
  return { original: original[kind], alternate: alternate[kind] };
}
