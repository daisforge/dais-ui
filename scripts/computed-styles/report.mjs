// Отчёт сравнения вычисленных стилей: Markdown для чтения и JSON для разбора.

const VERDICTS = [
  ['unresolved', 'Не разобрано'],
  ['finding', 'Новые находки'],
  ['known', 'Уже в справочнике'],
  ['intended', 'Намеренные изменения'],
];

const SECTIONS = {
  structure: 'структура',
  style: 'стиль',
  geometry: 'геометрия',
  rootVars: 'переменные :root',
};

const KINDS = {
  added: 'элемент добавлен',
  removed: 'элемент удалён',
  'wrapper-added': 'обёртка добавлена',
  'wrapper-removed': 'обёртка удалена',
};

const cell = (value) =>
  String(value).replaceAll('|', '\\|').replaceAll('\n', ' ') || '—';
const code = (value) => (value === '' ? '—' : `\`${cell(value)}\``);
const cut = (value, length = 90) =>
  value.length > length ? `${value.slice(0, length)}…` : value;

/**
 * Строки с одним исходом («было → стало» в тех же stories) — одной строкой
 * таблицы: четыре угла `border-radius` читаются как одно расхождение.
 */
export function mergeRows(rows) {
  const merged = new Map();
  rows.forEach((row) => {
    const key = JSON.stringify([
      row.section,
      row.kind ?? '',
      row.parent ?? '',
      row.from,
      row.to,
      row.stories,
    ]);
    const known = merged.get(key);
    if (known) known.props.push(row.prop);
    else merged.set(key, { ...row, props: [row.prop] });
  });
  return [...merged.values()].sort(
    (a, b) => b.stories.length - a.stories.length,
  );
}

/** Строки одного элемента — таблицей. */
function elementTable(element, rows) {
  const stories = new Set(rows.flatMap((row) => row.stories));
  const contexts = [...new Set(rows.flatMap((row) => row.contexts))];
  const merged = mergeRows(rows);
  const [{ example }] = merged;
  const lines = [
    `#### \`${element}\` — stories: ${stories.size}${rows.every((row) => row.skippedOnly) ? ', только с screenshot.skip' : ''}`,
    '',
    ...(contexts.length
      ? [
          `Внутри: ${contexts
            .slice(0, 8)
            .map((context) => `\`${cell(context)}\``)
            .join(
              ', ',
            )}${contexts.length > 8 ? ` и ещё ${contexts.length - 8}` : ''}.`,
          '',
        ]
      : []),
    `Пример: ${cell(example.story)}, \`${cell(example.selector)}\`.`,
    '',
    '| Вид | Свойство | База | Голова | Stories | Элементов | Story для примера |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  ];
  merged.forEach((row) => {
    const what =
      row.section === 'structure'
        ? `${KINDS[row.kind]} в \`${cell(row.parent)}\``
        : row.props.map(code).join(', ');
    lines.push(
      `| ${SECTIONS[row.section]} | ${what} | ${code(cut(row.from ?? ''))} | ${code(cut(row.to ?? ''))} | ${row.stories.length} | ${row.count} | ${cell(row.example.story)} |`,
    );
  });
  return lines.join('\n');
}

/**
 * @param {object} triaged итог applyTriage
 * @param {{ baseRun: string, headRun: string }} runs каталоги прогонов
 * @returns {{ markdown: string, json: object, summary: string }}
 */
export function renderReport(triaged, runs) {
  const { rows } = triaged;
  const count = (verdict) =>
    rows.filter((row) => row.verdict === verdict).length;
  const elementsOf = (list) => new Set(list.map((row) => row.element)).size;
  const compared = triaged.unverified.filter((story) => story.compared);
  const missing = triaged.unverified.filter((story) => !story.compared);

  const summaryLines = [
    `Stories в обоих прогонах: ${triaged.stories}; только в базе: ${triaged.onlyBase.length}; только в голове: ${triaged.onlyHead.length}.`,
    `Сопоставлено элементов: ${triaged.pairs}. Расхождений наследуемых свойств, сведённых к предку: ${triaged.inherited}.`,
    `Без сравнения (стили не сняты): ${missing.length}; сравнены, но стили не устоялись: ${compared.length}; исключены как нестабильные: ${triaged.excluded.length}.`,
    `Строк отчёта («элемент, свойство, было, стало»): ${rows.length}, элементов: ${elementsOf(rows)}.`,
    ...VERDICTS.map(
      ([verdict, title]) =>
        `${title}: ${count(verdict)} строк, элементов: ${elementsOf(rows.filter((row) => row.verdict === verdict))}.`,
    ),
    ...(triaged.stale.length
      ? [
          `Записи списка без расхождений (исправлено или устарело): ${triaged.stale.map((entry) => entry.ref).join(', ')}.`,
        ]
      : []),
  ];

  const parts = [
    '# Сравнение вычисленных стилей',
    '',
    `- база: \`${runs.baseRun}\``,
    `- голова: \`${runs.headRun}\``,
    '',
    ...summaryLines.map((line) => `- ${line}`),
  ];
  // Сводка по записям списка: по строке на находку или намеренное изменение.
  const byEntry = new Map();
  rows.forEach((row) => {
    const key = JSON.stringify([row.verdict, row.ref, row.title]);
    byEntry.set(key, [...(byEntry.get(key) ?? []), row]);
  });
  if (rows.length)
    parts.push(
      '',
      '| Вердикт | Запись | Строк | Элементов | Stories |',
      '| --- | --- | --- | --- | --- |',
      ...VERDICTS.flatMap(([verdict, title]) =>
        [...byEntry]
          .filter(([key]) => JSON.parse(key)[0] === verdict)
          .map(
            ([, list]) =>
              `| ${title} | ${list[0].ref ? `${cell(list[0].ref)}. ${cell(list[0].title)}` : '—'} | ${list.length} | ${elementsOf(list)} | ${new Set(list.flatMap((row) => row.stories)).size} |`,
          ),
      ),
    );
  VERDICTS.forEach(([verdict, title]) => {
    const list = rows.filter((row) => row.verdict === verdict);
    if (!list.length) return;
    parts.push('', `## ${title}`);
    // Внутри вердикта — по записи списка, внутри записи — по элементу.
    const byRef = new Map();
    list.forEach((row) => {
      const key = row.ref ? `${row.ref}. ${row.title}` : '';
      byRef.set(key, [...(byRef.get(key) ?? []), row]);
    });
    [...byRef].forEach(([ref, refRows]) => {
      if (ref) parts.push('', `### ${ref}`);
      const byElement = new Map();
      refRows.forEach((row) => {
        byElement.set(row.element, [
          ...(byElement.get(row.element) ?? []),
          row,
        ]);
      });
      const storiesOf = (elementRows) =>
        new Set(elementRows.flatMap((row) => row.stories)).size;
      [...byElement]
        .sort(([, a], [, b]) => storiesOf(b) - storiesOf(a))
        .forEach(([element, elementRows]) => {
          parts.push('', elementTable(element, elementRows));
        });
    });
  });
  if (triaged.unverified.length) {
    parts.push('', '## Stories с оговорками', '');
    triaged.unverified.forEach((story) => {
      parts.push(
        `- ${story.id}${story.skipped ? ' (screenshot.skip)' : ''}: ${story.problems.join('; ')}${story.compared ? '' : ' — не сравнивалась'}`,
      );
    });
  }
  if (triaged.excluded.length)
    parts.push(
      '',
      '## Исключено из сравнения',
      '',
      ...triaged.excluded.map(
        (story) =>
          `- ${story.id}${story.widths.length ? ` при ширине окна ${story.widths.join(' и ')}px` : ''}: ${story.reason}`,
      ),
    );
  if (triaged.onlyBase.length)
    parts.push(
      '',
      '## Stories только в базе',
      '',
      ...triaged.onlyBase.map((id) => `- ${id}`),
    );
  if (triaged.onlyHead.length)
    parts.push(
      '',
      '## Stories только в голове',
      '',
      ...triaged.onlyHead.map((id) => `- ${id}`),
    );

  return {
    markdown: `${parts.join('\n')}\n`,
    json: {
      ...runs,
      stories: triaged.stories,
      pairs: triaged.pairs,
      inherited: triaged.inherited,
      onlyBase: triaged.onlyBase,
      onlyHead: triaged.onlyHead,
      unverified: triaged.unverified,
      excluded: triaged.excluded,
      stale: triaged.stale,
      moduleFiles: Object.fromEntries(triaged.moduleFiles),
      rows,
    },
    summary: summaryLines.join('\n'),
  };
}
