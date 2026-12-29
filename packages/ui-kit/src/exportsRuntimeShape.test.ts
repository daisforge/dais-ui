import fs from 'node:fs';
import path from 'node:path';

import { createElement, forwardRef, memo } from 'react';
import styled from 'styled-components';

import * as tableCanvasEntry from './components/TableCanvas';
import * as rootEntry from './index';

// Рантайм-форма публичных экспортов: чем экспорт является при выполнении —
// styled-компонент, forwardRef, функция, объект. Типы этого не показывают:
// экспорт может остаться `StyledComponent` в .d.ts и перестать им быть в
// рантайме. Тогда у потребителя `${Spinner} { … }` даёт мусорный селектор, а
// `Spinner.withComponent` — TypeError, и ни tsc, ни отчёт API этого не видят.
//
// Снимки лежат рядом с отчётами API: packages/ui-kit/api/*.runtime.json.
// Изменение формы видно в diff снимка. Обновить снимок после намеренного
// изменения — `npm run api:runtime:update`.
//
// runtime.known-diffs.json — известные расхождения со снимком, которые ещё не
// исправлены. Тест падает и на новом расхождении, и на записи, которая уже
// исправлена, но не удалена. Список только сокращается; когда он пуст, файл
// удаляется.

const API_DIR = path.resolve(import.meta.dirname, '../api');
const KNOWN_DIFFS_FILE = path.join(API_DIR, 'runtime.known-diffs.json');
const UPDATE = process.env['EXPORTS_SHAPE_UPDATE'] === '1';

/** Точки входа — те же, что у отчётов API, кроме icons: там только функции из plasma-icons. */
const ENTRIES: [name: string, exports: Record<string, unknown>][] = [
  ['index', rootEntry],
  ['components-TableCanvas', tableCanvasEntry],
];

/** Путь экспорта (`ModalDF.Header`) → вид. */
type Shape = Record<string, string>;
/** null — пути нет: в снимке или в рантайме. */
interface ShapeDiff {
  snapshot: string | null;
  actual: string | null;
}
type ShapeDiffs = Record<string, ShapeDiff>;

// Служебные поля React и styled-components — не compound-части.
const INTERNAL_KEYS = new Set([
  '$$typeof',
  'render',
  'type',
  'compare',
  'displayName',
  'defaultProps',
  'propTypes',
  'Provider',
  'Consumer',
  'attrs',
  'componentStyle',
  'foldedComponentIds',
  'shouldForwardProp',
  'styledComponentId',
  'target',
  'withComponent',
  'warnTooManyClasses',
]);

const REACT_KINDS: Record<string, string> = {
  forward_ref: 'forwardRef',
  // React 19 переименовал символ элемента
  'transitional.element': 'element',
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  (typeof value === 'object' && value !== null) || typeof value === 'function';

function kindOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    // Состав без длины: sc-миксин `css` — массив строк и функций, и его
    // превращение в строку или пустой массив видно, а правка CSS — нет.
    const items = new Set(
      value.map((item) => (Array.isArray(item) ? 'array' : kindOf(item))),
    );
    return `array<${[...items].sort().join('|')}>`;
  }
  if (!isRecord(value)) return typeof value;
  // Раньше $$typeof: styled-компонент — тоже forwardRef
  if (typeof value['styledComponentId'] === 'string') return 'styled';
  const reactType = value['$$typeof'];
  if (typeof reactType === 'symbol') {
    const name = (reactType.description ?? '').replace(/^react\./, '');
    if (name === 'memo') return `memo(${kindOf(value['type'])})`;
    return REACT_KINDS[name] ?? name;
  }
  if (typeof value === 'function')
    return /^class\b/.test(Function.prototype.toString.call(value))
      ? 'class'
      : 'function';
  const tag = Object.prototype.toString.call(value).slice(8, -1);
  if (tag !== 'Object') return tag.toLowerCase();
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null
    ? 'object'
    : 'instance';
}

/** Виды, у которых есть публичные поля: compound-части и ключи объектов. */
const hasMembers = (kind: string) =>
  kind === 'object' ||
  kind === 'function' ||
  kind === 'class' ||
  kind === 'forwardRef' ||
  kind === 'styled' ||
  kind.startsWith('memo(');

function describeExports(entry: Record<string, unknown>): Shape {
  const shape: Shape = {};
  const visit = (name: string, value: unknown, ancestors: unknown[]) => {
    const kind = kindOf(value);
    shape[name] = kind;
    if (!isRecord(value) || !hasMembers(kind) || ancestors.includes(value))
      return;
    Object.keys(value).forEach((key) => {
      // У компонентов и функций поля с `_` — внутренние (`__linaria` у атомов
      // css-сборки sdds-finai). У объектов ключи — данные, берём все.
      if (kind !== 'object' && (INTERNAL_KEYS.has(key) || key.startsWith('_')))
        return;
      visit(`${name}.${key}`, value[key], [...ancestors, value]);
    });
  };
  Object.keys(entry).forEach((name) => visit(name, entry[name], []));
  return shape;
}

function diffShapes(snapshot: Shape, actual: Shape): ShapeDiffs {
  const diffs: ShapeDiffs = {};
  [...new Set([...Object.keys(snapshot), ...Object.keys(actual)])]
    .sort()
    .forEach((name) => {
      const before = snapshot[name] ?? null;
      const after = actual[name] ?? null;
      if (before !== after) diffs[name] = { snapshot: before, actual: after };
    });
  return diffs;
}

const formatDiff = (name: string, diff: ShapeDiff) =>
  `  ${name}: ${diff.snapshot ?? 'нет'} → ${diff.actual ?? 'нет'}`;

/** Сверяет фактические расхождения со списком известных. Пустой массив — всё сошлось. */
function findProblems(actual: ShapeDiffs, known: ShapeDiffs): string[] {
  const unexpected: string[] = [];
  const fixed: string[] = [];
  const changed: string[] = [];
  Object.entries(actual).forEach(([name, diff]) => {
    const expected = known[name];
    if (!expected) unexpected.push(formatDiff(name, diff));
    else if (
      expected.snapshot !== diff.snapshot ||
      expected.actual !== diff.actual
    )
      changed.push(
        `${formatDiff(name, diff)} (в списке: ${expected.snapshot ?? 'нет'} → ${expected.actual ?? 'нет'})`,
      );
  });
  Object.keys(known).forEach((name) => {
    if (!actual[name]) fixed.push(`  ${name}`);
  });
  const problems: string[] = [];
  if (unexpected.length)
    problems.push(
      'Рантайм-форма экспортов расходится со снимком (снимок → сейчас):',
      ...unexpected,
      'Намеренное изменение — обновите снимок: npm run api:runtime:update. Иначе это поломка потребителей: верните прежнюю форму.',
    );
  if (changed.length)
    problems.push(
      'Известное расхождение изменилось:',
      ...changed,
      'Верните форму из снимка; запись в runtime.known-diffs.json не правьте.',
    );
  if (fixed.length)
    problems.push(
      'Расхождение исправлено, но осталось в списке известных:',
      ...fixed,
      'Удалите эти записи из packages/ui-kit/api/runtime.known-diffs.json.',
    );
  return problems;
}

const readJson = <T>(file: string, fallback: T): T =>
  fs.existsSync(file)
    ? // as: содержимое файлов задаёт этот же тест, отдельной схемы у них нет
      (JSON.parse(fs.readFileSync(file, 'utf8')) as T)
    : fallback;

// По кодам символов, а не по локали: порядок в снимке не зависит от машины.
const byKey = ([a]: [string, unknown], [b]: [string, unknown]) => {
  if (a < b) return -1;
  return a > b ? 1 : 0;
};
const sortKeys = <T>(record: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(record).sort(byKey));

/**
 * Снимок описывает желаемую форму. Обновление переносит в него текущую, а у
 * известных расхождений оставляет прежнюю: иначе поломка стала бы нормой.
 */
function updatedSnapshot(actual: Shape, known: ShapeDiffs): Shape {
  const next = { ...actual };
  Object.entries(known).forEach(([name, diff]) => {
    if (diff.snapshot === null) delete next[name];
    else next[name] = diff.snapshot;
  });
  return sortKeys(next);
}

describe('рантайм-форма публичных экспортов', () => {
  const knownDiffs = readJson<Record<string, ShapeDiffs>>(KNOWN_DIFFS_FILE, {});

  it.each(ENTRIES)(
    '%s: совпадает со снимком, кроме известных расхождений',
    (entry, exports) => {
      const file = path.join(API_DIR, `${entry}.runtime.json`);
      const actual = describeExports(exports);
      const known = knownDiffs[entry] ?? {};
      if (UPDATE)
        fs.writeFileSync(
          file,
          `${JSON.stringify(updatedSnapshot(actual, known), null, 2)}\n`,
        );
      expect(
        fs.existsSync(file),
        `Нет снимка ${file}: npm run api:runtime:update`,
      ).toBe(true);
      const problems = findProblems(
        diffShapes(readJson<Shape>(file, {}), actual),
        known,
      );
      expect(problems.join('\n')).toBe('');
    },
  );

  it('в списке известных расхождений нет лишних точек входа', () => {
    expect(
      Object.keys(knownDiffs).filter(
        (entry) => !ENTRIES.some(([name]) => name === entry),
      ),
    ).toEqual([]);
  });
});

describe('описание формы экспортов', () => {
  const Plain = () => null;
  const Styled = styled.div``;
  const Forwarded = forwardRef<HTMLDivElement>(() => null);

  it('различает styled-компонент, forwardRef, memo, функцию и класс', () => {
    expect(
      describeExports({
        Styled,
        StyledWrapper: styled(Forwarded)``,
        Forwarded,
        Memoized: memo(Forwarded),
        Plain,
        Store: class Store {},
      }),
    ).toEqual({
      Styled: 'styled',
      StyledWrapper: 'styled',
      Forwarded: 'forwardRef',
      Memoized: 'memo(forwardRef)',
      Plain: 'function',
      Store: 'class',
    });
  });

  it('записывает compound-части и пропускает служебные поля', () => {
    const Compound = Object.assign(
      forwardRef<HTMLDivElement>(() => null),
      {
        Header: Styled,
        Footer: Plain,
        displayName: 'Compound',
        __linaria: { className: 'b1luzxyu' },
      },
    );
    expect(describeExports({ Compound })).toEqual({
      Compound: 'forwardRef',
      'Compound.Header': 'styled',
      'Compound.Footer': 'function',
    });
  });

  it('записывает ключи объектов, значения и состав массивов — видом', () => {
    expect(
      describeExports({
        cls: { root: 'modal_root', nested: { size: 4 } },
        mixin: ['color: red;', () => ''],
        empty: [],
        element: createElement('div'),
        nothing: undefined,
      }),
    ).toEqual({
      cls: 'object',
      'cls.root': 'string',
      'cls.nested': 'object',
      'cls.nested.size': 'number',
      mixin: 'array<function|string>',
      empty: 'array<>',
      element: 'element',
      nothing: 'undefined',
    });
  });

  it('не зацикливается на объекте, который ссылается на себя', () => {
    const loop: Record<string, unknown> = {};
    loop['self'] = loop;
    expect(describeExports({ loop })).toEqual({
      loop: 'object',
      'loop.self': 'object',
    });
  });
});

describe('сверка расхождений со списком известных', () => {
  const snapshot: Shape = { Spinner: 'styled', Box: 'styled', cls: 'object' };

  it('совпадение со снимком без списка — проблем нет', () => {
    expect(findProblems(diffShapes(snapshot, { ...snapshot }), {})).toEqual([]);
  });

  it('сообщает о расхождении, которого нет в списке', () => {
    const problems = findProblems(
      diffShapes(snapshot, { ...snapshot, Spinner: 'forwardRef' }),
      {},
    );
    expect(problems.join('\n')).toContain('Spinner: styled → forwardRef');
  });

  it('сообщает о пропавшем и о новом экспорте', () => {
    const problems = findProblems(
      diffShapes(snapshot, { Spinner: 'styled', Box: 'styled', New: 'string' }),
      {},
    ).join('\n');
    expect(problems).toContain('cls: object → нет');
    expect(problems).toContain('New: нет → string');
  });

  it('расхождение из списка — проблем нет', () => {
    expect(
      findProblems(
        diffShapes(snapshot, { ...snapshot, Spinner: 'forwardRef' }),
        { Spinner: { snapshot: 'styled', actual: 'forwardRef' } },
      ),
    ).toEqual([]);
  });

  it('сообщает об исправленной записи, оставшейся в списке', () => {
    const problems = findProblems(diffShapes(snapshot, { ...snapshot }), {
      Spinner: { snapshot: 'styled', actual: 'forwardRef' },
    });
    expect(problems.join('\n')).toContain('исправлено');
    expect(problems.join('\n')).toContain('Spinner');
  });

  it('сообщает, если известное расхождение стало другим', () => {
    const problems = findProblems(
      diffShapes(snapshot, { ...snapshot, Spinner: 'function' }),
      { Spinner: { snapshot: 'styled', actual: 'forwardRef' } },
    );
    expect(problems.join('\n')).toContain('Spinner: styled → function');
  });

  it('обновление снимка не принимает известные расхождения за норму', () => {
    expect(
      updatedSnapshot(
        { Spinner: 'forwardRef', Box: 'styled', Extra: 'string' },
        {
          Spinner: { snapshot: 'styled', actual: 'forwardRef' },
          Extra: { snapshot: null, actual: 'string' },
        },
      ),
    ).toEqual({ Box: 'styled', Spinner: 'styled' });
  });
});
