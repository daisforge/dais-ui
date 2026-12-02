import type {
  TrendCalendarData,
  TrendEndLabelsData,
  TrendForecastData,
  TrendPairData,
  TrendPairPoint,
} from '@ui-kit/components/TrendCard';

const NB = '\u00a0';

function walk(seed: number, start: number, volatility: number, drift: number) {
  let state = seed;
  let value = start;
  return Array.from({ length: 31 }, (_, index) => {
    if (index > 0) {
      state = (state * 16807) % 2147483647;
      value += (state / 2147483647 - 0.5) * volatility + drift;
    }
    return value;
  });
}

const retail = walk(32, 54, 2.6, -0.05);
const business = walk(28, 47, 2.3, 0.1);

export const trendSamples = {
  balances: {
    title: 'Остатки на счетах',
    shortTitle: 'Остатки',
    unit: 'млн ₽',
    series: [{ name: 'Розница' }, { name: 'Бизнес' }],
    points: retail.map<TrendPairPoint>((value, index) => ({
      id: `2026-10-${String(index + 1).padStart(2, '0')}`,
      label: `${index + 1}${NB}окт`,
      values: [value, business[index] ?? null],
    })),
  },
  support: {
    title: 'Входящие и обработанные обращения',
    shortTitle: 'Обращения поддержки',
    unit: 'шт.',
    series: [{ name: 'Входящие' }, { name: 'Обработанные' }],
    points: [
      { id: '2026-11-16', label: `16${NB}ноя`, values: [27, 0] },
      { id: '2026-11-17', label: `17${NB}ноя`, values: [33, 29] },
      { id: '2026-11-18', label: `18${NB}ноя`, values: [38, 30] },
      { id: '2026-11-19', label: `19${NB}ноя`, values: [31, null] },
      { id: '2026-11-20', label: `20${NB}ноя`, values: [34, 35] },
      { id: '2026-11-21', label: `21${NB}ноя`, values: [21, 23] },
      { id: '2026-11-22', label: `22${NB}ноя`, values: [18, 20] },
    ],
  },
} satisfies Record<string, TrendPairData>;

export const trendPairPeriodLabels = {
  balances: 'Октябрь',
  support: 'Ноябрь',
} satisfies Record<keyof typeof trendSamples, string>;

const externalEndLabelsData = {
  title: 'Обращения по неделям',
  shortTitle: 'Обращения',
  year: 2027,
  unit: 'шт.',
  periods: ['Нед. 1', 'Нед. 2', 'Нед. 3', 'Нед. 4', 'Нед. 5', 'Нед. 6'],
  series: [
    {
      id: 'help',
      label: 'Чат с оператором поддержки',
      values: [71, 74, 83, 91, 94, 101],
    },
    {
      id: 'phone',
      label: 'Телефонная линия поддержки',
      values: [84, 79, null, 86, 97, 99],
    },
    {
      id: 'office',
      label: 'Отделения для частных клиентов',
      values: [91, 95, 92, 96, 93, 98],
    },
    {
      id: 'business',
      label: 'Мобильный кабинет для бизнеса',
      values: [66, 78, 93, 88, 98, 100],
    },
  ],
  totalLabel: 'все каналы',
  shareLabel: 'всех обращений',
  comparisonLabel: 'к первой неделе',
} satisfies TrendEndLabelsData;

const operatingResult = {
  title: 'Операционный результат',
  shortTitle: 'Опер. результат',
  year: 2026,
  unit: 'млн ₽',
  label: 'Результат',
  months: [
    { month: 1, value: -20 },
    { month: 2, value: -26 },
    { month: 3, value: -14 },
    { month: 4, value: -18 },
    { month: 5, value: -28 },
    { month: 6, value: null },
    { month: 7, value: -24 },
    { month: 8, value: -8 },
    { month: 9, value: -12 },
    { month: 10, value: 4 },
    { month: 11, value: 10 },
  ],
} satisfies TrendCalendarData;

const providedForecastData = {
  title: 'Обращения поддержки',
  year: 2027,
  unit: 'шт.',
  currentMonth: 8,
  forecastMode: 'provided',
  periods: [
    { month: 5, actual: 68, plan: 70 },
    { month: 6, actual: 74, plan: 72 },
    { month: 7, actual: 81, plan: 84 },
    { month: 8, actual: 92, plan: 90 },
    { month: 9, forecast: 97, plan: 95 },
    { month: 10, plan: 100 },
    { month: 11, forecast: 108, plan: 0 },
    { month: 12, forecast: 113, plan: 115 },
  ],
} satisfies TrendForecastData;

const responseTime = {
  title: 'Время ответа',
  year: 2026,
  unit: 'мс',
  label: 'Среднее время ответа',
  months: [
    { month: 1, value: 41.8 },
    { month: 2, value: 41.7 },
    { month: 3, value: 42.05 },
    { month: 4, value: 41.95 },
    { month: 5, value: 42.3 },
    { month: 6, value: null },
    { month: 7, value: 42.1 },
    { month: 8, value: 41.85 },
    { month: 9, value: 41.75 },
    { month: 10, value: 42.2 },
    { month: 11, value: 42.45 },
  ],
} satisfies TrendCalendarData;

const channelPeriods = [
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

export const endLabelsDatasets = {
  original: {
    title: 'Продажи по каналам',
    shortTitle: 'По каналам',
    year: 2026,
    unit: 'млн ₽',
    periods: channelPeriods,
    totalLabel: 'все каналы',
    shareLabel: 'всех продаж',
    comparisonLabel: 'с января',
    series: [
      {
        id: 'retail',
        label: 'Розница',
        values: [22, 24, 23, 26, 25, 28, 27, 26, 30, 31, 33],
      },
      {
        id: 'business',
        label: 'Бизнес',
        values: [14, 15, 15, 16, 17, 18, 17, 17, 19, 21, 22],
      },
      {
        id: 'online',
        label: 'Онлайн',
        values: [7, 9, 10, 11, 11, 13, 13, 14, 16, 17, 19],
      },
      {
        id: 'partners',
        label: 'Партнёры',
        values: [9, 10, 9, 10, 8, 11, 9, 7, 9, 10, 10],
      },
    ],
  },
  alternate: {
    title: 'Платежи по каналам',
    shortTitle: 'Платежи',
    year: 2026,
    unit: 'тыс. шт.',
    periods: channelPeriods,
    totalLabel: 'все каналы',
    shareLabel: 'всех платежей',
    comparisonLabel: 'с января',
    series: [
      {
        id: 'app',
        label: 'Приложение',
        values: [74, 81, 93, 91, 103, 116, 113, 127, 132, 145, 153],
      },
      {
        id: 'web',
        label: 'Веб',
        values: [62, 64, 59, 65, 66, 71, 68, 61, 64, 70, 72],
      },
      {
        id: 'atm',
        label: 'Банкоматы',
        values: [31, 29, 33, 38, 35, 33, 37, 36, 36, 39, 38],
      },
      {
        id: 'branch',
        label: 'Офисы',
        values: [35, 33, 36, 32, 29, 28, 29, 27, 26, 27, 26],
      },
    ],
  },
  external: externalEndLabelsData,
} satisfies Record<string, TrendEndLabelsData>;

type ThroughNovember = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

interface ForecastSample {
  unit: string;
  label: string;
  values: ThroughNovember;
  plan: [...ThroughNovember, number];
}

const forecastSamples = {
  original: {
    unit: 'млн ₽',
    label: 'Факт',
    values: [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84],
    plan: [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80],
  },
  alternate: {
    unit: 'тыс. чел.',
    label: 'Привлечено',
    values: [31, 33, 37, 39, 43, 44, 43, 45, 47, 45, 49],
    plan: [32, 34, 36, 39, 41, 43, 45, 46, 49, 51, 54, 57],
  },
} satisfies Record<string, ForecastSample>;

function forecastData(
  title: string,
  sample: ForecastSample,
): TrendForecastData {
  return {
    title,
    year: 2026,
    unit: sample.unit,
    currentMonth: 11,
    actualLabel: sample.label,
    periods: sample.plan.map((plan, index) => ({
      month: index + 1,
      actual: sample.values[index],
      plan,
    })),
  };
}

export const forecastDatasets = {
  original: forecastData('Продажи', forecastSamples.original),
  alternate: forecastData('Новые клиенты', forecastSamples.alternate),
  provided: providedForecastData,
};

const toMonths = (values: readonly number[]) =>
  values.map((value, index) => ({ month: index + 1, value }));

export const baselineChangeDatasets = {
  original: {
    title: 'Продажи',
    year: 2026,
    unit: forecastSamples.original.unit,
    label: forecastSamples.original.label,
    months: toMonths(forecastSamples.original.values),
  },
  alternate: {
    title: 'Объём переводов',
    year: 2026,
    unit: 'млрд ₽',
    label: 'Переводы',
    months: toMonths([39, 37, 38, 42, 44, 41, 43, 40, 38, 36, 37]),
  },
  operating: operatingResult,
} satisfies Record<string, TrendCalendarData>;

export const rangeScaleDatasets = {
  original: {
    title: 'Численность',
    year: 2026,
    unit: 'чел',
    label: 'Численность',
    months: toMonths([
      11980, 11995, 12010, 12002, 12030, 12045, 12060, 12041, 12070, 12095,
      12115,
    ]),
  },
  alternate: {
    title: 'Активные карты',
    year: 2026,
    unit: 'тыс. шт.',
    label: 'Активные карты',
    months: toMonths([
      794.8, 795.2, 794.1, 796, 795.7, 797.1, 796.8, 795.8, 794.7, 795.1, 796.4,
    ]),
  },
  responseTime,
} satisfies Record<string, TrendCalendarData>;

const previousForecastSamples = {
  original: {
    unit: forecastSamples.original.unit,
    label: forecastSamples.original.label,
    values: [47, 53, 51, 56, 59, 62, 60, 67, 68, 73, 78],
    plan: [50, 50, 55, 55, 60, 60, 60, 65, 65, 70, 70, 75],
  },
  alternate: {
    unit: forecastSamples.alternate.unit,
    label: forecastSamples.alternate.label,
    values: [28, 30, 34, 33, 37, 39, 38, 40, 42, 44, 46],
    plan: [28, 30, 32, 34, 36, 38, 39, 40, 42, 44, 46, 48],
  },
} satisfies Record<string, ForecastSample>;

export const previousForecastDatasets = {
  original: {
    ...forecastData('Продажи', previousForecastSamples.original),
    year: 2025,
  },
  alternate: {
    ...forecastData('Новые клиенты', previousForecastSamples.alternate),
    year: 2025,
  },
  provided: {
    ...providedForecastData,
    year: 2026,
    periods: [
      { month: 5, actual: 55, plan: 60 },
      { month: 6, actual: 63, plan: 63 },
      { month: 7, actual: 72, plan: 75 },
      { month: 8, actual: 77, plan: 81 },
      { month: 9, forecast: 84, plan: 88 },
      { month: 10, plan: 93 },
      { month: 11, forecast: 96, plan: 95 },
      { month: 12, forecast: 99, plan: 100 },
    ],
  },
} satisfies Record<keyof typeof forecastDatasets, TrendForecastData>;

export const previousBaselineChangeValues = {
  original: previousForecastSamples.original.values,
  alternate: [34, 35, 38, 39, 37, 34, 35, 38, 40, 42, 43],
  operating: [-25, -19, -23, -15, -12, null, -7, -9, -11, -2, 3],
} satisfies Record<
  keyof typeof baselineChangeDatasets,
  readonly (number | null)[]
>;

export const previousRangeScaleValues = {
  original: [
    11835, 11815, 11829, 11835, 11851, 11861, 11856, 11870, 11889, 11901, 11942,
  ],
  alternate: [
    789.3, 789.7, 790.2, 789.9, 791.1, 792.8, 793.4, 791.3, 792.2, 793.6, 794.1,
  ],
  responseTime: [
    42.1,
    42.07,
    42.25,
    42.18,
    42.27,
    null,
    41.98,
    42.05,
    42.26,
    42.34,
    42.31,
  ],
} satisfies Record<keyof typeof rangeScaleDatasets, readonly (number | null)[]>;
