// Чистая логика теста перекрытий (N3): предусловие прогона, специфичность
// правил для отчёта и сверка красных замеров со списком известных
// расхождений. Браузера здесь нет — его запускает check.mjs.

export const ORDERS = ['before', 'after'];

export const ORDER_TITLES = {
  before: 'CSS до sc',
  after: 'CSS после sc',
};

/**
 * Предусловие прогона: случай действительно шёл в заявленном порядке CSS.
 * Проверяется тремя независимыми способами: как страница загружалась (facts),
 * где CSS-файлы сборки стоят в документе относительно тега styled-components
 * (sheets) и кто выиграл спор равных правил (probe).
 *
 * @param {object} run
 * @param {'before' | 'after'} run.order
 * @param {{ atStart: { scRules: number, staticSheets: number }, beforeCase?: { scRules: number, staticSheets: number } }} run.facts
 * @param {{ kind: 'sc' | 'static' | 'style', label: string, rules: number }[]} run.sheets
 * @param {string} run.probe
 * @returns {string[]} нарушения; пустой список — предусловие выполнено
 */
export function preconditionProblems({ order, facts, sheets, probe }) {
  const problems = [];
  const indexesOf = (kind) =>
    sheets.flatMap((sheet, index) =>
      sheet.kind === kind && sheet.rules > 0 ? [index] : [],
    );
  const sc = indexesOf('sc');
  const files = indexesOf('static');
  if (!sc.length)
    problems.push('в документе нет тега styled-components с правилами');
  if (!files.length) problems.push('в документе нет CSS-файла сборки');
  if (!facts.beforeCase)
    problems.push('оболочка не записала состояние перед случаем');

  if (order === 'before') {
    if (facts.atStart.staticSheets === 0)
      problems.push('до первого рендера в документе не было CSS-файлов');
    if (facts.atStart.scRules > 0)
      problems.push('тег styled-components заполнен до первого рендера');
    files
      .filter((index) => sc.length && index > Math.min(...sc))
      .forEach((index) =>
        problems.push(
          `CSS-файл ${sheets[index].label} стоит после тега styled-components`,
        ),
      );
    if (probe !== 'sc')
      problems.push(
        `проба порядка: победило «${probe}», а должен styled-components`,
      );
  } else {
    if (facts.atStart.staticSheets > 0 || facts.beforeCase?.staticSheets > 0)
      problems.push('CSS-файл был в документе до ленивой загрузки случая');
    if (facts.beforeCase && facts.beforeCase.scRules === 0)
      problems.push(
        'перед загрузкой случая в теге styled-components не было правил',
      );
    files
      .filter((index) => sc.length && index < Math.max(...sc))
      .forEach((index) =>
        problems.push(
          `CSS-файл ${sheets[index].label} стоит до тега styled-components`,
        ),
      );
    if (probe !== 'static')
      problems.push(`проба порядка: победило «${probe}», а должен CSS-файл`);
  }
  return problems;
}

const LEGACY_PSEUDO_ELEMENTS = new Set([
  ':before',
  ':after',
  ':first-line',
  ':first-letter',
]);

const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

const maxOf = (list) =>
  list.reduce(
    (best, item) => (compare(item, best) > 0 ? item : best),
    [0, 0, 0],
  );

/** Делит текст по запятым верхнего уровня */
const splitTopLevel = (text) => {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const char of text) {
    if (char === '(' || char === '[') depth += 1;
    if (char === ')' || char === ']') depth -= 1;
    if (char === ',' && depth === 0) {
      parts.push(current);
      current = '';
    } else current += char;
  }
  parts.push(current);
  return parts;
};

/**
 * Специфичность одного селектора: [идентификаторы, классы, теги].
 * `:where()` даёт ноль, `:is()`, `:not()` и `:has()` — максимум по аргументам.
 */
export function specificity(selector) {
  const result = [0, 0, 0];
  let index = 0;
  const readName = () => {
    const [name] = selector
      .slice(index)
      .match(/^(?:\\.|[\w-]|\P{ASCII})+/u) ?? [''];
    index += name.length;
    return name;
  };
  const readParens = () => {
    if (selector[index] !== '(') return undefined;
    let depth = 0;
    const start = index + 1;
    for (; index < selector.length; index += 1) {
      if (selector[index] === '(') depth += 1;
      if (selector[index] === ')') depth -= 1;
      if (depth === 0) break;
    }
    index += 1;
    return selector.slice(start, index - 1);
  };
  while (index < selector.length) {
    const char = selector[index];
    if (char === '#') {
      index += 1;
      readName();
      result[0] += 1;
    } else if (char === '.') {
      index += 1;
      readName();
      result[1] += 1;
    } else if (char === '[') {
      index = selector.indexOf(']', index) + 1 || selector.length;
      result[1] += 1;
    } else if (char === ':') {
      const double = selector[index + 1] === ':';
      index += double ? 2 : 1;
      const name = `:${readName().toLowerCase()}`;
      const args = readParens();
      if (double || LEGACY_PSEUDO_ELEMENTS.has(name)) result[2] += 1;
      else if (name === ':where') {
        // :where() не добавляет веса
      } else if ([':is', ':not', ':has', ':matches'].includes(name)) {
        const inner = maxOf(splitTopLevel(args ?? '').map(specificity));
        inner.forEach((value, position) => {
          result[position] += value;
        });
      } else result[1] += 1;
    } else if (/[\w\\-]|\P{ASCII}/u.test(char)) {
      readName();
      result[2] += 1;
    } else index += 1; // пробелы, комбинаторы, `*`, `&`
  }
  return result;
}

/**
 * Номер правила, которое побеждает в каскаде: `!important`, затем
 * специфичность, затем положение в документе. Правила приходят в порядке
 * документа. Слои и инлайн-стили не учитываются: это подсказка для отчёта, а
 * вердикт выносится по вычисленному значению.
 */
export function winnerIndex(matched) {
  let winner = -1;
  matched.forEach((rule, index) => {
    if (winner === -1) {
      winner = index;
      return;
    }
    const best = matched[winner];
    const diff =
      Number(rule.important) - Number(best.important) ||
      compare(specificity(rule.selector), specificity(best.selector));
    if (diff >= 0) winner = index;
  });
  return winner;
}

/**
 * Красные замеры прогонов в форме списка известных расхождений:
 * `{ [случай]: { [порядок]: [имена замеров] } }`.
 *
 * @param {{ caseId: string, order: string, checks: { name: string, ok: boolean }[] }[]} runs
 */
export function redChecks(runs) {
  const red = {};
  runs.forEach(({ caseId, order, checks }) => {
    const failed = checks.filter(({ ok }) => !ok).map(({ name }) => name);
    if (!failed.length) return;
    red[caseId] ??= {};
    red[caseId][order] = failed;
  });
  return red;
}

/** Пары «случай, порядок» списка — единица метрики M3 */
export const countPairs = (list) =>
  Object.values(list).reduce(
    (sum, orders) => sum + Object.keys(orders).length,
    0,
  );

const flatten = (list) =>
  Object.entries(list).flatMap(([caseId, orders]) =>
    Object.entries(orders).flatMap(([order, names]) =>
      names.map((name) => ({ caseId, order, name })),
    ),
  );

const keyOf = ({ caseId, order, name }) => `${caseId}\n${order}\n${name}`;

/**
 * Сверяет красные замеры со списком известных расхождений. Список должен
 * совпасть с фактом в обе стороны: новое расхождение — регрессия, а запись,
 * которая позеленела, обязана уйти из списка, иначе она прикроет следующую
 * поломку того же замера.
 *
 * @param {object} args
 * @param {Record<string, Record<string, string[]>>} args.actual красные замеры прогона
 * @param {Record<string, Record<string, string[]>>} args.known список известных расхождений
 * @param {string[]} [args.ranCases] случаи, которые прогонялись; без него — все
 * @returns {{ unexpected: object[], fixed: object[] }}
 */
export function compareWithKnown({ actual, known, ranCases }) {
  const ran = ranCases && new Set(ranCases);
  const actualKeys = new Set(flatten(actual).map(keyOf));
  const knownKeys = new Set(flatten(known).map(keyOf));
  return {
    unexpected: flatten(actual).filter((item) => !knownKeys.has(keyOf(item))),
    fixed: flatten(known).filter(
      (item) => !actualKeys.has(keyOf(item)) && (!ran || ran.has(item.caseId)),
    ),
  };
}

/**
 * Записи списка, которые не относятся ни к одному существующему случаю,
 * порядку или замеру: опечатка либо случай переименован или удалён.
 *
 * @param {Record<string, Record<string, string[]>>} known
 * @param {Record<string, string[]>} catalog имена замеров по случаям
 */
export function staleEntries(known, catalog) {
  return flatten(known).filter(
    ({ caseId, order, name }) =>
      !ORDERS.includes(order) || !catalog[caseId]?.includes(name),
  );
}
