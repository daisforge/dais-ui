import type { Row, Series } from '../lab/shared';
import { chartColors, dataPaint, type ThemeName } from '../lab/theme';
import { monthly } from '../lab/catalog';
import { demoFocus, type FocusData, type FocusLook } from '../lab/focus';

/*
 * Данные живых примеров страницы «Столбцы», как на странице вариантов столбцов в лаборатории графиков
 * (ветка chart-bars, коммит f0053b4: src/catalog.tsx, src/bars/main.tsx, src/bars/stacks.tsx). Числа вымышленные
 */

export type Kind = 'focus' | 'planFact' | 'rating' | 'stacked' | 'percent' | 'time';

export const kindLabels: Record<Kind, string> = {
  focus: 'Фокус',
  planFact: 'План и факт',
  rating: 'Рейтинг',
  stacked: 'Накопление',
  percent: '100%',
  time: 'Стопки по времени',
};

export const RUB = 'млн ₽';

/** Вид карточки «Фокус» по умолчанию: значения страницы вариантов столбцов (src/bars/main.tsx, initial).
 * Подпись плана над линией, выбор дизайнера 28.11 (в лаборатории по умолчанию плашка) */
export const focusLook = (theme: ThemeName): FocusLook => ({
  button: 'beside',
  plan: 'above',
  foot: 'progress',
  labels: false,
  current: 'bold',
  theme,
  bandFill: 64,
  radius: 8,
  muted: 0.28,
  glow: 0.35,
  table: true,
});

/** Месяцы с маленькой буквы, как в редполитике: «янв», «фев». В лаборатории пока с большой */
const lower = (rows: Row[]): Row[] =>
  rows.map((r) => (typeof r.month === 'string' ? { ...r, month: r.month.toLowerCase() } : r));

/** Фокус: продажи по месяцам, план 70, текущий ноябрь, у декабря факта ещё нет */
export const focusData: FocusData = {
  ...demoFocus,
  // План карточка берёт из поля plan, план по месяцам в строках ей не нужен
  rows: lower(demoFocus.rows.map(({ plan: _plan, ...row }) => row)),
  current: demoFocus.current?.toLowerCase(),
};

/** План и факт по месяцам */
export const planFactRows: Row[] = lower(monthly as Row[]);

export const planFactSeries = (theme: ThemeName): Series[] => {
  const c = chartColors(theme, true);
  return [
    { key: 'actual', label: 'Факт', color: c.actual },
    { key: 'plan', label: 'План', color: c.plan },
  ];
};

/** Рейтинг регионов: факт и план */
export const ratingRows: Row[] = [
  ['Центральный регион', 98, 90],
  ['Северо-Западный регион', 84, 80],
  ['Черноземный регион', 76, 78],
  ['Приволжский регион', 71, 66],
  ['Уральский регион', 69, 64],
  ['Южный регион', 64, 70],
  ['Сибирский регион', 58, 60],
  ['Северо-Кавказский регион', 55, 52],
  ['Байкальский регион', 41, 45],
  ['Дальневосточный регион', 37, 35],
].map(([unit, actual, plan]) => ({ unit, actual, plan }) as Row);

/** Те же регионы короткими названиями: для пары про длинные подписи */
export const ratingShortRows: Row[] = ratingRows.map((r) => ({
  ...r,
  unit: String(r.unit).replace(' регион', ''),
}));

/** Структура расходов по кварталам */
const structureParts = [
  { key: 'payroll', label: 'Оплата труда', token: 'data-blue' },
  { key: 'it', label: 'ИТ', token: 'data-orchid' },
  { key: 'rent', label: 'Аренда', token: 'data-arctic' },
  { key: 'marketing', label: 'Маркетинг', token: 'data-yellow' },
  { key: 'other', label: 'Прочее', token: 'data-gray' },
] as const;

export const structureRows: Row[] = [
  ['I кв.', 42, 18, 12, 9, 6],
  ['II кв.', 44, 21, 12, 14, 7],
  ['III кв.', 45, 24, 13, 8, 5],
  ['IV кв.', 48, 27, 13, 17, 9],
].map(([quarter, payroll, it, rent, marketing, other]) => ({ quarter, payroll, it, rent, marketing, other }) as Row);

export const structureSeries = (theme: ThemeName): Series[] =>
  structureParts.map((p) => ({ key: p.key, label: p.label, color: dataPaint(theme, p.token) }));

/** Стопка из восьми частей: для пары про число частей */
const manyParts = [
  ['payroll', 'Оплата труда', 'data-blue'],
  ['it', 'ИТ', 'data-orchid'],
  ['rent', 'Аренда', 'data-arctic'],
  ['marketing', 'Маркетинг', 'data-yellow'],
  ['travel', 'Командировки', 'data-electric-blue'],
  ['training', 'Обучение', 'data-malachite'],
  ['office', 'Офис', 'data-pink'],
  ['other', 'Прочее', 'data-gray'],
] as const;

export const manyRows: Row[] = structureRows.map((r, i) => ({
  ...r,
  marketing: [5, 8, 4, 9][i] ?? null,
  travel: [3, 4, 3, 5][i] ?? null,
  training: [2, 3, 2, 4][i] ?? null,
  office: [3, 3, 3, 3][i] ?? null,
}));

// Части сверх пяти берут токены data, которых нет в теме графиков лаборатории: цвет даёт тема SDDS сцены
export const manySeries = (): Series[] =>
  manyParts.map(([key, label, token]) => ({ key, label, color: `var(--${token})` }));

/** Стопки по времени: платежи по часам за сутки, сейчас 19:00, дальше пусто */
const timeParts = [
  { key: 'suppliers', label: 'Поставщикам', token: 'data-blue' },
  { key: 'taxes', label: 'Налоги', token: 'data-arctic' },
  { key: 'transfers', label: 'Переводы', token: 'data-yellow' },
  { key: 'other', label: 'Прочее', token: 'data-gray' },
] as const;

const hourly: Record<(typeof timeParts)[number]['key'], number[]> = {
  suppliers: [0, 0, 0, 0, 0, 0.1, 0.3, 0.7, 1.5, 2.6, 3.0, 3.1, 2.2, 1.9, 2.8, 3.4, 3.0, 2.3, 1.2, 0.6],
  taxes: [0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.9, 1.8, 1.2, 0.4, 0.3, 0.9, 2.1, 1.0, 0.4, 0.2, 0],
  transfers: [0, 0, 0, 0, 0, 0.2, 0.4, 0.6, 0.9, 1.3, 1.4, 2.0, 1.6, 1.3, 1.6, 1.4, 1.9, 1.7, 1.1, 0.8],
  other: [0.1, 0, 0, 0, 0.1, 0.1, 0.2, 0.3, 0.4, 0.6, 0.6, 1.1, 0.9, 0.7, 0.8, 0.9, 1.0, 0.8, 0.6, 0.4],
};

export const timeRows: Row[] = Array.from({ length: 24 }, (_, h) => {
  const row: Row = { at: `${h}:00` };
  for (const p of timeParts) row[p.key] = hourly[p.key][h] ?? null;
  return row;
});

/** Текущий час: 19:00, индекс в timeRows */
export const timeCurrent = 19;

export const timeSeries = (theme: ThemeName): Series[] =>
  timeParts.map((p) => ({ key: p.key, label: p.label, color: dataPaint(theme, p.token) }));

/** Пропуск в данных: в июне значения нет */
export const gapRows: Row[] = planFactRows.map((r) => (r.month === 'июн' ? { ...r, actual: null } : r));

/** Смешанные знаки: результат по месяцам с убытками */
export const mixedRows: Row[] = planFactRows.map((r, i) => ({
  ...r,
  actual: [38, -16, 42, 58, -14, 0, 68, -33, 76, -29, 84, 98][i] ?? null,
}));
