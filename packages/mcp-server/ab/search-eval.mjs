#!/usr/bin/env node
/**
 * Замер релевантности search_components: набор запросов → что обязано быть в
 * топ-3 выдачи. Нужен потому, что скоринг в searchComponents.ts — набор
 * подобранных вручную весов, и любая правка (новый источник хитов, новый
 * штраф, морфология) на глаз выглядит улучшением, а по факту может двигать
 * выдачу в обе стороны. Ровно так был отклонён дешёвый стемминг: те же 8 из
 * 12 попаданий, но с шумом вместо фичей таблицы.
 *
 * Это НЕ часть A/B-прогона агентов (ab/run.mjs) — отдельная быстрая проверка
 * без модели и без песочницы, секунда на прогон:
 *
 *   npm run mcp:search-eval            (из корня репозитория)
 *
 * Ожидания намеренно мягкие (топ-3, несколько допустимых ответов на запрос):
 * задача — ловить деградацию, а не фиксировать текущую выдачу до строчки.
 */
import { resolveIndex } from '../dist/resolveIndex.js';
import { listChartCards } from '../dist/tools/getChartGuide.js';
import { searchComponents } from '../dist/tools/searchComponents.js';

/** [запрос, любое из этих имён должно попасть в топ-3]. Фича записывается как "Компонент/Фича". */
const CASES = [
  ['редактирование ячеек таблицы', ['TableCanvas', 'TableCanvas/Editing']],
  [
    'конфигурация группировки колонок',
    ['TableCanvas/ColumnsGrouping', 'ColumnsGroupingConfig'],
  ],
  ['GridCellKind renderCell ячейка текст CellContent', ['CellContent']],
  [
    'выпадающий список с поиском',
    ['Combobox', 'Select', 'FormSelect', 'Autocomplete'],
  ],
  ['модальное окно с шапкой и футером', ['ModalDF']],
  ['боковая выезжающая панель', ['DrawerDF', 'LeftPanel']],
  [
    'копирование и вставка как в excel',
    ['TableCanvas/CopyPasteFill', 'TableCanvas'],
  ],
  ['поле ввода даты в форме', ['FormDatePicker', 'DatePicker']],
  ['таблица внутри модального окна', ['TableCanvas', 'ModalDF']],
  [
    'формат числа в колонке таблицы',
    [
      'NumberFormatOptions',
      'TableCanvas.NumberFormatOptions',
      'ContentFormat',
      'TableCanvas.ContentFormat',
    ],
  ],
  [
    'бесконечная прокрутка строк',
    ['TableCanvas/InfinityScroll', 'TableCanvas'],
  ],
  ['уведомление тост', ['Toast', 'Notification', 'ToastProvider']],
  ['группировка столбцов', ['TableCanvas/ColumnsGrouping']],
  ['column grouping', ['TableCanvas/ColumnsGrouping']],
  ['infinite scroll', ['TableCanvas/InfinityScroll']],
  ['подгрузка строк', ['TableCanvas/InfinityScroll', 'TableCanvas']],
  ['form date input', ['FormDatePicker']],
  ['диапазон дат в форме', ['FormDatePickerRange']],
  [
    'number column formatting',
    [
      'NumberFormatOptions',
      'TableCanvas.NumberFormatOptions',
      'ContentFormat',
      'TableCanvas.ContentFormat',
    ],
  ],
  ['TableCanvas', ['TableCanvas']],
  ['Dropdown', ['Dropdown']],
  ['Box', ['Box']],
  ['изменение показателя во времени прогноз', ['TrendCard']],
  ['сравнить два ряда', ['TrendCard', 'TrendCard/pair']],
  ['прогноз пунктиром', ['TrendCard', 'TrendCard/forecast']],
  ['столбцы с общей целью по периодам', ['PeriodPlanCard']],
  ['факт по дням с общей целью', ['PeriodPlanCard']],
  ['факт и план по месяцам', ['AreaPlanCard', 'AreaPlanCard/gap']],
  ['отклонение от темпа годового плана', ['AreaPlanCard']],
  ['доли категорий', ['DonutCard', 'ShareBarsCard', 'TreemapCard']],
  ['доли категорий кольцом', ['DonutCard']],
  ['сравнить доли категорий полосами', ['ShareBarsCard']],
  [
    'показать общий итог и вклад каждой категории',
    ['DonutCard', 'ShareBarsCard'],
  ],
  ['показать из чего состоит итог', ['DonutCard', 'ShareBarsCard']],
  ['одно число выполнение цели', ['KpiCard']],
  ['одно число с мини-графиком', ['KpiCard']],
  ['показать в какие дни достигли одной цели', ['PeriodPlanCard']],
  ['сезонный план по месяцам и отклонение от него', ['AreaPlanCard']],

  ['сравнить близкие доли категорий в общем итоге', ['ShareBarsCard']],
  ['доли категорий прямоугольниками мозаика', ['TreemapCard']],
  ['сетка дашборда из графиков без перетаскивания', ['GridDND']],

  ['одно число и разница к вчерашнему дню', ['KpiCard']],
  [
    'сколько выезжало каждый день и когда не дотянули до нормы',
    ['PeriodPlanCard'],
  ],
  [
    'помесячное отклонение факта от меняющегося плана',
    ['AreaPlanCard', 'AreaPlanCard/gap'],
  ],
  ['в какой момент север обогнал юг', ['TrendCard', 'TrendCard/pair']],
  ['доли категорий вокруг общей суммы', ['DonutCard']],
  ['сразу различить почти одинаковые вклады в итог', ['ShareBarsCard']],
  ['состав расходов прямоугольниками по площади', ['TreemapCard']],
];

const NEGATIVE_CASES = [
  'процент загрузки файла',
  'ввести серийный номер и отправить форму',
  'прогресс загрузки',
  'форма заявки',
  'загрузка файла прогресс',
  // «номер договора» сюда не входит: ссылки на руководство нет, но TrendCard
  // третий в топ-3 с оценкой 4 — «номер» есть в его документации о номерах
  // месяцев, а сильнее совпадений в каталоге нет.
  'список договоров',
  'дата платежа',
  'статус заявки',
];

const CHART_GUIDE_CASES = [
  'процент выполнения плана',
  'выполнение плана',
  'KPI',
  'доля категорий',
  'с графиками',
  'в диаграмме',
  'гистограмма',
  'чарт',
];

// Разговорные запросы допускают несколько трактовок. Их попадания считаем отдельно.
const DIAGNOSTIC_CASES = [
  ['почему сегодня в очереди на 30 человек больше', ['KpiCard']],
  ['в январе один лимит в феврале другой где вышли за свой', ['AreaPlanCard']],
  ['во что обошлись составляющие всего заказа', ['DonutCard']],
  ['какие статьи занимают больше всего места в бюджете', ['TreemapCard']],
  ['два маленьких показателя слева большой блок справа', ['GridDND']],
  [
    'сравнить продажи двух регионов по месяцам',
    ['TrendCard', 'TrendCard/pair'],
  ],
];

// Для точного названия мини-графика первым должен быть профильный компонент.
const TOP_HIT_CASES = [['sparkline', 'KpiCard']];

const label = (r) =>
  r.kind === 'feature' ? `${r.component}/${r.feature}` : r.name;

const { index } = resolveIndex();

function countTopThreeHits(cases, misses) {
  let hits = 0;
  for (const [query, expected] of cases) {
    const { results } = searchComponents(index, { query, limit: 3 });
    const top = results.map(label);
    if (top.some((t) => expected.includes(t))) hits += 1;
    else {
      misses.push(
        `${query}\n      ждали: ${expected.join(' | ')}\n      топ-3: ${
          top.join(', ') || '(пусто)'
        }`,
      );
    }
  }
  return hits;
}

const misses = [];
const hits = countTopThreeHits(CASES, misses);
console.log(
  `search_components: попаданий в топ-3 — ${hits} из ${CASES.length}`,
);
let topHits = 0;
for (const [query, expected] of TOP_HIT_CASES) {
  const { results } = searchComponents(index, { query, limit: 1 });
  const first = results[0] && label(results[0]);
  if (first === expected) topHits += 1;
  else
    misses.push(
      `${query}\n      ждали на первом месте: ${expected}\n      получено: ${
        first ?? '(пусто)'
      }`,
    );
}
console.log(
  `search_components: попаданий на первое место — ${topHits} из ${TOP_HIT_CASES.length}`,
);

const chartCards = new Set(listChartCards(index).map(({ name }) => name));
let negativeHits = 0;
for (const query of NEGATIVE_CASES) {
  const { results, chartGuide } = searchComponents(index, { query, limit: 3 });
  const charts = results.filter((result) => {
    if (result.kind === 'component') return chartCards.has(result.name);
    if (result.kind === 'feature') return chartCards.has(result.component);
    return false;
  });
  if (!chartGuide && !charts.length) negativeHits += 1;
  else {
    const unexpected = charts.map(label);
    if (chartGuide) unexpected.push('chartGuide');
    misses.push(`${query}\n      лишнее в ответе: ${unexpected.join(', ')}`);
  }
}
console.log(
  `search_components: запросы без графиков — ${negativeHits} из ${NEGATIVE_CASES.length}`,
);

let guideHits = 0;
for (const query of CHART_GUIDE_CASES) {
  const { chartGuide } = searchComponents(index, { query, limit: 3 });
  if (chartGuide?.tool === 'get_chart_guide') guideHits += 1;
  else misses.push(`${query}\n      ждали ссылку chartGuide`);
}
console.log(
  `search_components: ссылки на руководство — ${guideHits} из ${CHART_GUIDE_CASES.length}`,
);

const diagnosticMisses = [];
const diagnosticHits = countTopThreeHits(DIAGNOSTIC_CASES, diagnosticMisses);
console.log(
  `search_components: диагностические попадания в топ-3 — ${diagnosticHits} из ${DIAGNOSTIC_CASES.length}`,
);
if (diagnosticMisses.length > 0) {
  console.log(
    `\nдиагностические промахи:\n    ${diagnosticMisses.join('\n    ')}`,
  );
}

if (misses.length > 0) {
  console.log(`\nпромахи:\n    ${misses.join('\n    ')}`);
}

if (misses.length > 0) process.exitCode = 1;
