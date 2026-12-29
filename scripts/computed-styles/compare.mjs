// Сравнение вычисленных стилей stories двух сборок Storybook: базы (develop)
// и головы (ветка). Инструмент на время миграции стилей: PNG не видит
// свойств, которые не рисуются в зафиксированном состоянии story, и не
// сравнивает stories с screenshot.skip.
//
//   npm run computed-styles:capture                     — прогон скриншотов со снятием стилей (Docker)
//   npm run computed-styles:compare -- <база> <голова>  — сравнить два прогона (каталоги …/run-1)
//
// Отчёт — artifacts/computed-styles/<время>/report.md и report.json:
// расхождения сведены по имени элемента (класс CSS-модуля в голове), одна
// строка на «свойство, было, стало» с числом stories. Список разобранных
// расхождений — known-diffs.json рядом со скриптом: строка, которой в нём
// нет, считается неразобранной, и сравнение завершается с кодом 1. Stories,
// состояние которых от прогона к прогону разное, — unstable.json: они не
// сравниваются, отчёт их называет.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

import { diffStory } from './diff.mjs';
import {
  createLabels,
  indexModuleSources,
  parseModuleClass,
  resolveModuleFiles,
} from './labels.mjs';
import { renderReport } from './report.mjs';
import { applyTriage } from './triage.mjs';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);

/** Каталоги исходников с CSS-модулями: по ним находится файл класса. */
const MODULE_SOURCES = ['packages/ui-kit/src', 'packages/storybook'];

const readJson = (file, fallback) =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback;

/**
 * Значение custom property хранится текстом, как написано: stylis
 * (styled-components) убирает пробелы после запятых, CSS-файл — нет.
 */
export const comparableVar = (value) =>
  value
    .replace(/\s*([,()/])\s*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

/** Пометка расхождения, которое видно только при дополнительной ширине окна. */
export const widthSuffix = (width) => `(окно ${width}px)`;

/**
 * Записи стилей прогона.
 *
 * @param {string} run каталог прогона (…/run-1)
 * @returns {{ ids: string[], read: (id: string) => object, atomHashed: Set<string> }}
 */
export function openRun(run) {
  const folder = path.join(run, 'computed-styles');
  if (!fs.existsSync(folder))
    throw new Error(
      `В ${run} нет каталога computed-styles: нужен прогон npm run computed-styles:capture.`,
    );
  const ids = fs
    .readdirSync(folder)
    .filter((name) => name.endsWith('.json.gz'))
    .map((name) => name.slice(0, -'.json.gz'.length))
    .sort();
  return {
    ids,
    read: (id) =>
      JSON.parse(
        zlib.gunzipSync(fs.readFileSync(path.join(folder, `${id}.json.gz`))),
      ),
    atomHashed: new Set(
      readJson(path.join(run, 'dom-contract-atoms.json'), []),
    ),
  };
}

/**
 * Сравнивает два прогона.
 *
 * @param {ReturnType<typeof openRun>} base
 * @param {ReturnType<typeof openRun>} head
 * @param {{
 *   sources?: Map<string, string[]>,
 *   ignore?: (prop: string, pseudo: string) => boolean,
 *   unstable?: { story: string, widths?: number[], reason: string }[],
 * }} options `unstable` — записи unstable.json: story (или её снятия при
 *   названных ширинах окна), которые не сравниваются
 */
export function compareRuns(base, head, options = {}) {
  const headIds = new Set(head.ids);
  const baseIds = new Set(base.ids);
  const common = base.ids.filter((id) => headIds.has(id));

  // Файлы модулей находим по всем классам головы сразу: в одной story у файла
  // может встретиться один класс, и его мало, чтобы отличить файл от соседних.
  const moduleClasses = new Set();
  const headRecords = new Map();
  common.forEach((id) => {
    const record = head.read(id);
    headRecords.set(id, record);
    [record, ...Object.values(record.widths ?? {})].forEach(({ sample }) =>
      sample?.elements.forEach((element) =>
        element.class.split(' ').forEach((token) => {
          if (parseModuleClass(token)) moduleClasses.add(token);
        }),
      ),
    );
  });
  const moduleFiles = resolveModuleFiles(
    moduleClasses,
    options.sources ?? new Map(),
  );
  const baseLabels = createLabels(base.atomHashed, new Map());
  const headLabels = createLabels(head.atomHashed, moduleFiles);

  const result = {
    stories: common.length,
    onlyBase: base.ids.filter((id) => !headIds.has(id)),
    onlyHead: head.ids.filter((id) => !baseIds.has(id)),
    /** Stories, у которых стили снять не удалось или они не устоялись. */
    unverified: [],
    /** Исключённое по unstable.json: story целиком или при названных ширинах. */
    excluded: [],
    pairs: 0,
    inherited: 0,
    /** Расхождения стиля: одна запись на «элемент, свойство, было, стало». */
    style: new Map(),
    structure: new Map(),
    geometry: new Map(),
    rootVars: new Map(),
    moduleFiles,
  };
  const bump = (map, key, create, story, example, context) => {
    let entry = map.get(key);
    if (!entry) {
      entry = {
        ...create(),
        stories: new Set(),
        contexts: new Set(),
        count: 0,
        example,
      };
      map.set(key, entry);
    }
    entry.stories.add(story);
    if (context) entry.contexts.add(context);
    entry.count += 1;
    return entry;
  };

  /** Сравнение пары записей story: основной ширины или дополнительной. */
  const compareSamples = (id, skipped, baseSample, headSample, width, seen) => {
    const diff = diffStory(baseSample, headSample, {
      baseStrong: baseLabels.strong,
      headStrong: headLabels.strong,
      ignore: options.ignore,
    });
    const baseElements = baseSample.elements;
    const headElements = headSample.elements;
    const suffix = width ? ` ${widthSuffix(width)}` : '';
    const headName = (index) => headLabels.name(headElements, index);
    const headContext = (index) => headLabels.context(headElements, index);
    const example = (index) => ({
      story: id,
      selector: headLabels.selector(headElements, index),
    });
    // Расхождение, уже записанное при большей ширине, не повторяем: пометка
    // ширины означает «при основной ширине его нет, появляется начиная с этой».
    const fresh = (key) => {
      const known = seen.has(key);
      seen.add(key);
      return !width || !known;
    };
    if (!width) {
      result.pairs += diff.pairs.length;
      result.inherited += diff.inherited;
    }

    diff.style.forEach(({ head: index, pseudo, prop, from, to }) => {
      const element = `${headName(index)}${pseudo}`;
      if (!fresh(JSON.stringify(['style', element, prop, from, to]))) return;
      bump(
        result.style,
        JSON.stringify([element + suffix, prop, from, to]),
        () => ({
          element: element + suffix,
          tag: headElements[index].tag,
          prop,
          from,
          to,
          skippedOnly: true,
        }),
        id,
        example(index),
        headContext(index),
      ).skippedOnly &&= skipped;
    });

    // Геометрию сводим к верхним элементам: сдвиг родителя сдвигает потомков.
    const moved = new Set(
      diff.geometry.filter((entry) => !entry.pseudo).map((entry) => entry.head),
    );
    diff.geometry.forEach(({ head: index, pseudo, prop, from, to }) => {
      if (!pseudo && moved.has(headElements[index].parent)) return;
      const element = `${headName(index)}${pseudo}`;
      if (!fresh(JSON.stringify(['geometry', element, prop]))) return;
      bump(
        result.geometry,
        JSON.stringify([element + suffix, prop]),
        () => ({
          element: element + suffix,
          tag: headElements[index].tag,
          prop,
          from,
          to,
          skippedOnly: true,
        }),
        id,
        example(index),
        headContext(index),
      ).skippedOnly &&= skipped;
    });

    diff.structure.forEach((entry) => {
      const added = entry.kind === 'added' || entry.kind === 'wrapper-added';
      const element = added
        ? headName(entry.head)
        : baseLabels.name(baseElements, entry.base);
      const parent = entry.parentHead >= 0 ? headName(entry.parentHead) : '—';
      if (!fresh(JSON.stringify(['structure', entry.kind, element, parent])))
        return;
      bump(
        result.structure,
        JSON.stringify([entry.kind, element + suffix, parent]),
        () => ({
          kind: entry.kind,
          element: element + suffix,
          parent,
          skippedOnly: true,
        }),
        id,
        added
          ? example(entry.head)
          : {
              story: id,
              selector: `база: ${baseLabels.selector(baseElements, entry.base)}`,
            },
      ).skippedOnly &&= skipped;
    });

    const baseVars = baseSample.rootVars;
    const headVars = headSample.rootVars;
    new Set([...Object.keys(baseVars), ...Object.keys(headVars)]).forEach(
      (name) => {
        const from = baseVars[name] ?? '(нет)';
        const to = headVars[name] ?? '(нет)';
        if (comparableVar(from) === comparableVar(to)) return;
        if (!fresh(JSON.stringify(['rootVars', name, from, to]))) return;
        bump(
          result.rootVars,
          JSON.stringify([name + suffix, from, to]),
          () => ({ name: name + suffix, from, to }),
          id,
          { story: id, selector: 'html' },
        );
      },
    );
  };

  const unstable = new Map(
    (options.unstable ?? []).map((entry) => [entry.story, entry]),
  );
  common.forEach((id) => {
    const baseRecord = base.read(id);
    const headRecord = headRecords.get(id);
    headRecords.delete(id);
    const skip = unstable.get(id);
    if (skip)
      result.excluded.push({
        id,
        widths: skip.widths ?? [],
        reason: skip.reason,
      });
    if (skip && !skip.widths) return;
    const widths = [
      ...new Set([
        ...Object.keys(baseRecord.widths ?? {}),
        ...Object.keys(headRecord.widths ?? {}),
      ]),
    ]
      .filter((width) => !skip?.widths?.includes(Number(width)))
      .sort((a, b) => b - a);
    const sides = [
      ['база', baseRecord],
      ['голова', headRecord],
    ];
    const problems = sides
      .flatMap(([side, record]) => {
        if (!record.sample) return [`${side}: ${record.error ?? 'нет записи'}`];
        return [
          record.settled ? undefined : `${side}: стили не устоялись`,
          ...widths.map((width) => {
            const at = record.widths?.[width];
            if (!at) return `${side}: нет записи ${widthSuffix(width)}`;
            return at.settled
              ? undefined
              : `${side}: стили не устоялись ${widthSuffix(width)}`;
          }),
        ];
      })
      .filter(Boolean);
    if (problems.length)
      result.unverified.push({
        id,
        skipped: baseRecord.skipped,
        problems,
        // Без записи сравнивать нечего; неустоявшуюся story сравниваем, но
        // её расхождения могут быть шумом.
        compared: Boolean(baseRecord.sample && headRecord.sample),
      });
    if (!baseRecord.sample || !headRecord.sample) return;

    const seen = new Set();
    compareSamples(
      id,
      baseRecord.skipped,
      baseRecord.sample,
      headRecord.sample,
      0,
      seen,
    );
    widths.forEach((width) => {
      const baseAt = baseRecord.widths?.[width];
      const headAt = headRecord.widths?.[width];
      if (baseAt && headAt)
        compareSamples(
          id,
          baseRecord.skipped,
          baseAt.sample,
          headAt.sample,
          Number(width),
          seen,
        );
    });
  });
  return result;
}

function main(args) {
  const paths = args.filter((arg) => !arg.startsWith('--'));
  if (paths.length !== 2) {
    console.error(
      'Нужны два каталога прогонов: npm run computed-styles:compare -- <база> <голова>',
    );
    return 2;
  }
  const [baseRun, headRun] = paths.map((dir) => path.resolve(dir));
  const result = compareRuns(openRun(baseRun), openRun(headRun), {
    sources: indexModuleSources(root, MODULE_SOURCES),
    unstable: readJson(
      path.join(root, 'scripts/computed-styles/unstable.json'),
      [],
    ),
  });
  const known = args.includes('--no-known')
    ? []
    : readJson(path.join(root, 'scripts/computed-styles/known-diffs.json'), []);
  const triaged = applyTriage(result, known);
  const out = path.join(
    root,
    'artifacts/computed-styles',
    new Date().toISOString().replace(/[:.]/g, '-'),
  );
  fs.mkdirSync(out, { recursive: true });
  const { markdown, json, summary } = renderReport(triaged, {
    baseRun,
    headRun,
  });
  fs.writeFileSync(path.join(out, 'report.md'), markdown);
  fs.writeFileSync(
    path.join(out, 'report.json'),
    JSON.stringify(json, null, 1),
  );
  console.log(summary);
  console.log(`Отчёт: ${path.join(out, 'report.md')}`);
  return triaged.unresolved > 0 ? 1 : 0;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  process.exitCode = main(process.argv.slice(2));
