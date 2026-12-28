// Разбор расхождений вычисленных стилей: каждой строке отчёта — вердикт из
// списка known-diffs.json. Строка без вердикта — неразобранная.
//
// Запись списка:
//   {
//     "ref": "D6",                 — находка справочника, «N4-3» или место в описании PR
//     "verdict": "known",          — known (уже в справочнике), finding (новая находка), intended (намеренное)
//     "title": "…",                — что это, одной строкой
//     "match": [{ "section": "style", "element": "…", "prop": "…" }]
//   }
// Правило `match` сравнивает названные поля строки: section (style, structure,
// geometry, rootVars), element, tag (тег элемента в голове; у структуры его
// нет), prop, from, to, kind, parent. Значение в косых чертах — регулярное
// выражение: "/^Collapse\\.module\\.css /".

/** Поля строки, по которым её можно узнать. */
const FIELDS = [
  'section',
  'element',
  'tag',
  'prop',
  'from',
  'to',
  'kind',
  'parent',
];

const matcher = (pattern) => {
  if (/^\/.*\/$/.test(pattern)) {
    const expression = new RegExp(pattern.slice(1, -1));
    return (value) => expression.test(value);
  }
  return (value) => value === pattern;
};

/**
 * Строки отчёта из итога compareRuns: по одной на расхождение любого вида.
 *
 * @param {object} result итог compareRuns
 * @returns {object[]}
 */
export function rowsOf(result) {
  const section = (name, map) =>
    [...map.values()].map((entry) => ({
      section: name,
      ...entry,
      stories: [...entry.stories].sort(),
      contexts: [...entry.contexts].sort(),
    }));
  return [
    ...section('structure', result.structure).map((row) => ({
      ...row,
      prop: row.kind,
      from: '',
      to: '',
    })),
    ...section('style', result.style),
    ...section('geometry', result.geometry),
    ...section('rootVars', result.rootVars).map((row) => ({
      ...row,
      element: 'html',
      prop: row.name,
    })),
  ];
}

/**
 * Присваивает строкам вердикты.
 *
 * @param {object} result итог compareRuns
 * @param {object[]} known записи known-diffs.json
 * @returns {object} итог с полями rows, unresolved и stale — записями списка,
 *   которым не соответствует ни одна строка
 */
export function applyTriage(result, known) {
  const entries = known.map((entry) => ({
    ...entry,
    used: 0,
    tests: entry.match.map((rule) =>
      FIELDS.filter((field) => field in rule).map((field) => [
        field,
        matcher(rule[field]),
      ]),
    ),
  }));
  const rows = rowsOf(result).map((row) => {
    const entry = entries.find((candidate) =>
      candidate.tests.some((tests) =>
        tests.every(([field, test]) => test(String(row[field] ?? ''))),
      ),
    );
    if (entry) entry.used += 1;
    return {
      ...row,
      verdict: entry?.verdict ?? 'unresolved',
      ref: entry?.ref ?? '',
      title: entry?.title ?? '',
    };
  });
  return {
    ...result,
    rows,
    unresolved: rows.filter((row) => row.verdict === 'unresolved').length,
    stale: entries
      .filter((entry) => !entry.used)
      .map(({ ref, title }) => ({ ref, title })),
  };
}
