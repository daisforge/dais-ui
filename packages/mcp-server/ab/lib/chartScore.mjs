import { dashboardFixtureIds, gridItemsOf } from './chartFixtures.mjs';

/**
 * Размер карточки без пропа size. Совпадает с @default в типах карточек;
 * если библиотека сменит значение по умолчанию, проверка сетки начнёт
 * ошибаться — поэтому значения собраны здесь, а не размазаны по коду.
 */
const DEFAULT_CARD_SIZE = {
  TrendCard: 's',
  PeriodPlanCard: 's',
  AreaPlanCard: 's',
  KpiCard: 's',
  DonutCard: 's',
  ShareBarsCard: 's',
  TreemapCard: 'm',
};

/** Слот сетки под размер карточки: две KPI-карточки xs занимают один слот s. */
const SLOT_OF_SIZE = { xs: 's', s: 's', m: 'm', l: 'l' };

/** Открывающий JSX-тег карточки целиком, до `/>` или `>` в конце строки. */
function cardTags(code, card) {
  const tags = [];
  const re = new RegExp(`<${card}\\b`, 'g');
  for (const m of code.matchAll(re)) {
    const rest = code.slice(m.index);
    const end = rest.search(/\/>|>\s*\n/);
    tags.push(end === -1 ? rest.slice(0, 2000) : rest.slice(0, end + 2));
  }
  return tags;
}

/** Значение строкового пропа: `size="m"`, `size={'m'}` или `size: 'm'`. */
function literalProp(text, prop) {
  const m = new RegExp(
    `\\b${prop}\\s*(?:=\\s*\\{?\\s*|:\\s*)['"]([\\w-]+)['"]`,
  ).exec(text);
  return m ? m[1] : undefined;
}

const normalizeNumbers = (code) => code.replace(/(\d)_(?=\d)/g, '$1');

/**
 * Метрики задачи на графики по тексту ответа. Проверки текстовые: они
 * отвечают на вопросы «та ли карточка», «тот ли режим», «попали ли числа из
 * таблицы», «совпал ли слот сетки с размером», а не на вопрос «компилируется
 * ли» — его закрывает tsc.
 */
export function scoreChart(code, chart) {
  const used = chart.cards.filter((card) => cardTags(code, card).length > 0);
  const card = used[0];
  const tags = card ? cardTags(code, card) : [];

  let modeOk = null;
  if (chart.mode) {
    modeOk = tags.some(
      (tag) => literalProp(tag, chart.mode.prop) === chart.mode.value,
    );
    // Режим мог прийти объектом пропсов: <TrendCard {...props} />.
    if (!modeOk && card) {
      modeOk = literalProp(code, chart.mode.prop) === chart.mode.value;
    }
  }

  const text = normalizeNumbers(code);
  const valuesFound = chart.values.filter((alternatives) =>
    alternatives.some((alt) =>
      new RegExp(`(?<![\\d.])(?:${alt})(?!\\d)`).test(text),
    ),
  ).length;

  const sizes = tags.map(
    (tag) => literalProp(tag, 'size') ?? DEFAULT_CARD_SIZE[card],
  );
  const slots = new Set(sizes.map((s) => SLOT_OF_SIZE[s]).filter(Boolean));
  const fixtureIds = dashboardFixtureIds();
  const newItems = gridItemsOf(code).filter((i) => !fixtureIds.has(i.id));
  const gridOk = card ? newItems.some((item) => slots.has(item.type)) : false;

  return {
    card: card ?? null,
    cardOk: Boolean(card),
    modeOk,
    valuesFound,
    valuesTotal: chart.values.length,
    valuesOk: valuesFound === chart.values.length,
    cardSizes: sizes,
    newGridItems: newItems,
    gridOk,
  };
}
