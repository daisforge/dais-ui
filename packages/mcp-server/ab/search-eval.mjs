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
  ['сравнить два ряда во времени', ['TrendCard', 'TrendCard/pair']],
  ['прогноз пунктиром', ['TrendCard', 'TrendCard/forecast']],
  ['столбцы с общей целью по периодам', ['PeriodPlanCard']],
  ['факт по дням с общей целью', ['PeriodPlanCard']],
  ['факт столбцами и переменный план линией', ['ComposedChart']],
  ['отклонение от темпа годового плана', ['AreaPlanCard']],
  ['доли категорий кольцом', ['DonutCard']],
  ['сравнить доли категорий полосами', ['ShareBarsCard']],
  [
    'показать общий итог и вклад каждой категории',
    ['DonutCard', 'ShareBarsCard'],
  ],
  ['показать из чего состоит итог', ['DonutCard', 'ShareBarsCard']],
  ['одно число выполнение цели', ['KpiCard']],
  ['показать в какие дни достигли одной цели', ['PeriodPlanCard']],
  ['сезонный план по месяцам и отклонение от него', ['AreaPlanCard']],
  ['дневной факт и отдельный план на каждый день', ['ComposedChart']],
  ['сравнить близкие доли категорий в общем итоге', ['ShareBarsCard']],
  ['доли категорий прямоугольниками мозаика', ['TreemapCard']],
  ['сетка дашборда из графиков без перетаскивания', ['GridDND']],
];

// Для точных названий типов графика первым должен быть профильный компонент.
const TOP_HIT_CASES = [
  ['столбчатый график', 'BarChart'],
  ['гистограмма', 'BarChart'],
  ['круговой график', 'PieChart'],
  ['точечный график', 'ScatterChart'],
  ['sparkline', 'KpiCard'],
];

const label = (r) =>
  r.kind === 'feature' ? `${r.component}/${r.feature}` : r.name;

const { index } = resolveIndex();

let hits = 0;
const misses = [];

for (const [query, expected] of CASES) {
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

if (misses.length > 0) {
  console.log(`\nпромахи:\n    ${misses.join('\n    ')}`);
}

if (misses.length > 0) process.exitCode = 1;
