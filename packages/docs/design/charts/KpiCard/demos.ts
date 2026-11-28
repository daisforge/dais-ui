import { kpiLinearPace, kpiUnits, type KpiCardProps } from '../lab/kpi';

/*
 * Данные живых примеров карточки с числом, как в разделе «Карточки» лаборатории графиков
 * (ветка chart-cards, коммит e50f761). Числа вымышленные. Берут страница карточки и страница-вход
 */

export type Kind = 'number' | 'delta' | 'spark' | 'progress';
export type Demo = Omit<KpiCardProps, 'theme' | 'variant'>;

export const RUB = kpiUnits.rubMln;
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52];
// Темп считаем на постоянную дату, чтобы пример не менялся день ото дня. Конец года первым днём следующего
const demoToday = new Date('2026-11-25');

export const demos: Record<Kind, Demo> = {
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
    unit: RUB,
    compare: { base: 650, label: 'к БП 2026' },
    better: 'up',
    accent: 'blue',
    period: 'Месяц',
  },
  spark: {
    title: 'Расходы на ИТ',
    subtitle: 'Ноябрь 2026',
    value: 52,
    unit: RUB,
    compare: { base: 55, label: 'к октябрю' },
    better: 'down',
    series: months.map((label, i) => ({ label, value: expenses[i] })),
    accent: 'malachite',
    toneColor: true,
    period: 'Месяц',
  },
  progress: {
    title: 'Подтверждённый эффект',
    subtitle: 'Заявка, план 2026',
    value: 650,
    unit: RUB,
    plan: 700,
    expected: kpiLinearPace('2026-01-01', '2027-01-01', demoToday),
    accent: 'electric-blue',
    period: 'Месяц',
  },
};

export const kindLabels: Record<Kind, string> = {
  number: 'Число',
  delta: 'Число и разница',
  spark: 'Число и спарклайн',
  progress: 'Число и полоска плана',
};

// Сколько данных пришло. Мало: ряд за два последних месяца и план без темпа.
// Только число: ни ряда, ни сравнения, ни плана. Нет данных: значения нет совсем
export type DataMode = 'full' | 'few' | 'number' | 'none';
export const dataLabels: Record<DataMode, string> = {
  full: 'Полные',
  few: 'Мало',
  number: 'Только число',
  none: 'Нет данных',
};
export function withData(d: Demo, mode: DataMode): Demo {
  if (mode === 'few') return { ...d, series: d.series?.slice(-2), expected: undefined };
  if (mode === 'number')
    return { ...d, series: undefined, compare: undefined, better: undefined, plan: undefined, expected: undefined };
  if (mode === 'none') return { ...d, value: null };
  return d;
}

