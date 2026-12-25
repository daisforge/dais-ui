import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { collectAtomHashedClasses } from './atoms.mjs';
import { latestRun, readRun, serialize } from './check.mjs';
import {
  countKnown,
  diffContracts,
  findProblems,
  signatureOf,
  updatedSnapshot,
} from './contract.mjs';
import { contractClasses, normalizeRecord } from './normalize.mjs';

const tmpDirs = [];
const makeDir = (files) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dom-contract-test-'));
  tmpDirs.push(root);
  Object.entries(files).forEach(([file, content]) => {
    const full = path.join(root, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(
      full,
      typeof content === 'string' ? content : JSON.stringify(content),
    );
  });
  return root;
};
afterEach(() => {
  tmpDirs
    .splice(0)
    .forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
});

const NO_ATOMS = new Set();
const classes = (className, atomHashed = NO_ATOMS) =>
  contractClasses(className, atomHashed);

describe('contractClasses: что остаётся от классов элемента', () => {
  it('оставляет нехешированные классы', () => {
    expect(classes('av-card-body av-card-status')).toEqual([
      'av-card-body',
      'av-card-status',
    ]);
    expect(classes('rdg-cell lvl-1-row Box-root')).toEqual([
      'rdg-cell',
      'lvl-1-row',
      'Box-root',
    ]);
  });

  it('убирает идентификатор sc-компонента и имя его правила', () => {
    expect(classes('sc-Nxspf dRvceR ext-container Box-root')).toEqual([
      'ext-container',
      'Box-root',
    ]);
    expect(
      classes(
        'Button-styles__ButtonText-sc-961ea4c5-0 jcdwdg sdds-core-text-node',
      ),
    ).toEqual(['sdds-core-text-node']);
    expect(classes('Spinner-sc-d47c168-0 hA-dgZQ')).toEqual([]);
  });

  it('у styled(StyledComponent) убирает оба идентификатора и оба имени', () => {
    expect(classes('sc-bdnylx sc-gtsrHT kDyOJD fZBMUJ counter')).toEqual([
      'counter',
    ]);
  });

  it('у sc-компонента внутри sc-компонента убирает обе группы', () => {
    expect(
      classes('sc-inner aBcDe sc-outer fGhIj myCustomClassForRoot'),
    ).toEqual(['myCustomClassForRoot']);
  });

  it('не принимает за имя правила sc класс, который стоит не сразу после идентификатора', () => {
    // `title` и `kDyOJD` по виду одинаковы: имя правила определяет место
    expect(classes('sc-Nxspf dRvceR title')).toEqual(['title']);
    expect(classes('title')).toEqual(['title']);
    expect(classes('title sc-Nxspf dRvceR')).toEqual(['title']);
  });

  it('оставляет после sc-идентификатора класс, который не похож на имя правила', () => {
    expect(classes('sc-Nxspf ext-container_1')).toEqual(['ext-container_1']);
  });

  it('убирает классы CSS-модулей ui-kit и атомов', () => {
    expect(classes('_root_19lnt_12 _is-open_1a2b3_4 layout')).toEqual([
      'layout',
    ]);
    expect(
      classes(
        'EmbeddedButton_module_root__987f9d6d EmbeddedButton_Size_m__f13b3050 _10lf5dp button-item',
      ),
    ).toEqual(['button-item']);
  });

  it('убирает классы linaria с версией пакета', () => {
    expect(
      classes('rdg-row rnvodz57-0-0-beta-43 r1upfr807-0-0-beta-43'),
    ).toEqual(['rdg-row']);
  });

  it('убирает хешированные классы атомов только по списку', () => {
    const atomHashed = new Set(['b1luzxyu', 'paletrs']);
    expect(classes('b1luzxyu paletrs stroked chip-item', atomHashed)).toEqual([
      'stroked',
      'chip-item',
    ]);
    // Без списка слово и хеш без цифр неразличимы — оба остаются
    expect(classes('paletrs stroked')).toEqual(['paletrs', 'stroked']);
  });

  it('убирает классы Storybook на body', () => {
    expect(classes('sb-show-main sb-main-padded js-focus-visible')).toEqual([
      'js-focus-visible',
    ]);
  });

  it('заменяет идентификатор useId и номер строки таблицы заглушкой', () => {
    expect(classes('draggable-handle--r30-')).toEqual([
      'draggable-handle--<id>-',
    ]);
    expect(classes('draggable-handle--r6c-')).toEqual([
      'draggable-handle--<id>-',
    ]);
    expect(classes('rdg-row row-idx-0 row-idx-199 lvl-1-row')).toEqual([
      'rdg-row',
      'row-idx-<n>',
      'row-idx-<n>',
      'lvl-1-row',
    ]);
  });

  it('убирает идентификатор sc с дефисом и не принимает длинный класс за имя правила', () => {
    expect(
      classes('sc-dOvA-dm bSfaJD rdg-container-all rows-view-container-all'),
    ).toEqual(['rdg-container-all', 'rows-view-container-all']);
    // sc-компонент с пустым CSS: имени правила нет
    expect(
      classes(
        'styled-components__Root-sc-f159a965-0 hDyisu sc-kFWlue dropdown-root',
      ),
    ).toEqual(['dropdown-root']);
  });

  it('убирает классы linaria из glide-data-grid, статические оставляет', () => {
    expect(
      classes('dvn-scroller gdg-table gdg-wmyidgi gdg-s1dgczr6 gdg-input'),
    ).toEqual(['dvn-scroller', 'gdg-table', 'gdg-input']);
  });
});

describe('normalizeRecord', () => {
  const element = (className, data = [], count = 1) => ({
    class: className,
    data,
    count,
  });

  it('собирает сочетание имён каждого элемента: классы, затем data-атрибуты', () => {
    expect(
      normalizeRecord(
        {
          elements: [
            element('sc-Nxspf dRvceR ext-container Box-root', [
              'data-orientation',
              'data-opened',
            ]),
            element('av-card-body'),
          ],
        },
        NO_ATOMS,
      ),
    ).toEqual({
      'Box-root ext-container [data-opened] [data-orientation]': 1,
      'av-card-body': 1,
    });
  });

  it('складывает число элементов с одним сочетанием', () => {
    expect(
      normalizeRecord(
        {
          elements: [
            element('sc-Nxspf gXKHrI Box-root', [], 3),
            element('sc-Nxspf huHgle Box-root', [], 2),
            element('sc-Nxspf dRvceR ext-container Box-root'),
          ],
        },
        NO_ATOMS,
      ),
    ).toEqual({ 'Box-root': 5, 'Box-root ext-container': 1 });
  });

  it('элемент без нехешированных имён в контракт не попадает', () => {
    expect(
      normalizeRecord(
        { elements: [element('sc-Nxspf gXKHrI _root_19lnt_12', [], 4)] },
        NO_ATOMS,
      ),
    ).toEqual({});
  });

  it('оставляет элемент только с data-атрибутами', () => {
    expect(
      normalizeRecord(
        { elements: [element('_root_19lnt_12', ['data-theme'])] },
        NO_ATOMS,
      ),
    ).toEqual({ '[data-theme]': 1 });
  });
});

describe('collectAtomHashedClasses', () => {
  it('хеш — класс css-сборки, которого нет в сборке на styled-components', () => {
    const nodeModules = makeDir({
      '@salutejs/plasma-new-hope/dist/css/es/Chip/Chip.css':
        '.b1luzxyu .chip-item{color:red}.b1luzxyu.stroked{}.paletrs{}.s1tjt6d5.closed{}.bbgtgm8.grid.elastic{}',
      '@salutejs/plasma-new-hope/dist/styled-components/es/Chip/Chip.js':
        "const classes = { stroked: 'stroked', closed: 'closed' }; cx({ elastic: hasMinWidth });",
      '@salutejs/sdds-finai/dist/css/es/Chip/Chip.config.css':
        '.d1ypmiwn{--x:1}.axaw5dt{}.dfsfao{}',
    });
    expect(collectAtomHashedClasses(nodeModules)).toEqual([
      'axaw5dt',
      'b1luzxyu',
      'bbgtgm8',
      'd1ypmiwn',
      'dfsfao',
      'paletrs',
      's1tjt6d5',
    ]);
  });

  it('берёт и хеш, который есть только в JS css-сборки: у блока без деклараций нет правила в CSS', () => {
    const nodeModules = makeDir({
      '@salutejs/plasma-new-hope/dist/css/es/Typography/base.js':
        'const base = "b10zzh0n"; const view = \'default\'; export { base };',
      '@salutejs/plasma-new-hope/dist/styled-components/es/Typography/base.js':
        "const view = 'default';",
    });
    expect(collectAtomHashedClasses(nodeModules)).toEqual(['b10zzh0n']);
  });

  it('без пакетов атомов список пуст', () => {
    expect(collectAtomHashedClasses(makeDir({}))).toEqual([]);
  });
});

describe('signatureOf', () => {
  it('сочетание не зависит от порядка и повторов имён', () => {
    expect(signatureOf(['b', 'a', 'b'], ['data-y', 'data-x'])).toBe(
      'a b [data-x] [data-y]',
    );
    expect(signatureOf([], [])).toBe('');
  });
});

describe('diffContracts', () => {
  it('сочетание пропало, если его имён нет вместе ни у одного элемента', () => {
    expect(
      diffContracts(
        { a: { 'Box-root ext-container': 1, x: 1 }, b: { x: 1 } },
        // Box-root остался в story на другом элементе — пропажу это не скрывает
        { a: { 'Box-root other': 1, 'ext-container': 1, x: 1 }, b: { x: 1 } },
      ),
    ).toEqual({
      missing: { 'Box-root ext-container': { a: { required: 1, found: 0 } } },
      added: { other: ['a'] },
    });
  });

  it('считает элементы: класс пропал у одного из одинаковых элементов', () => {
    expect(
      diffContracts(
        { a: { 'Box-root': 3, 'Box-root title': 1 } },
        { a: { 'Box-root': 1, 'Box-root title': 1 } },
      ),
    ).toEqual({
      missing: { 'Box-root': { a: { required: 3, found: 2 } } },
      added: {},
    });
  });

  it('лишние имена у элемента и лишние элементы сочетанию не мешают', () => {
    expect(
      diffContracts(
        { a: { 'Box-root ext-container': 1 } },
        { a: { 'Box-root ext-container [data-opened]': 2 } },
      ),
    ).toEqual({ missing: {}, added: { '[data-opened]': ['a'] } });
  });

  it('новое сочетание уже известных имён расхождением не считается', () => {
    expect(
      diffContracts(
        {
          a: { 'Box-root ext-container': 1, 'ext-container [data-opened]': 1 },
        },
        { a: { 'Box-root ext-container [data-opened]': 1 } },
      ),
    ).toEqual({ missing: {}, added: {} });
  });
});

describe('findProblems: сверка со списком известных расхождений', () => {
  // Числа снимка — сколько элементов несут все имена сочетания: Box-root
  // несут и свёртка, и заголовок, и два простых Box.
  const snapshot = {
    card: { 'av-card-body [data-size]': 1, chart: 1 },
    collapse: {
      'Box-root': 4,
      'Box-root ext-container': 1,
      'Box-root title': 1,
    },
  };
  const actualOf = {
    card: { 'av-card-body [data-size]': 1, chart: 1 },
    collapse: {
      'Box-root': 2,
      'Box-root ext-container': 1,
      'Box-root title': 1,
    },
  };
  const same = () => structuredClone(actualOf);
  // Свёртка потеряла Box-root: не хватает и сочетания, и одного Box-root
  const regressed = () => ({
    ...same(),
    collapse: { 'Box-root': 2, 'Box-root title': 1, 'ext-container': 1 },
  });
  const knownRegression = {
    'Box-root': { collapse: 1 },
    'Box-root ext-container': { collapse: 1 },
  };
  const check = (input) =>
    findProblems({ snapshot, known: {}, partial: false, ...input }).join('\n');

  it('совпадение со снимком без списка — проблем нет', () => {
    expect(check({ actual: same() })).toBe('');
  });

  it('сообщает о сочетании, имена которого разошлись по разным элементам', () => {
    const report = check({ actual: regressed() });
    expect(report).toContain('Пропали из DOM');
    expect(report).toContain(
      '  Box-root ext-container — stories: 1 (collapse: нужно 1, есть 0)',
    );
    expect(report).toContain(
      '  Box-root — stories: 1 (collapse: нужно 4, есть 3)',
    );
    expect(report).toContain(
      'все имена в story есть, но вместе — на меньшем числе элементов',
    );
  });

  it('сообщает о сочетании, имён которого в story не осталось', () => {
    const actual = same();
    actual.card = { chart: 1 };
    const report = check({ actual });
    expect(report).toContain(
      '  av-card-body [data-size] — stories: 1 (card: нужно 1, есть 0)',
    );
    expect(report).toContain('в story больше нет: av-card-body [data-size]');
  });

  it('сообщает о новом классе и data-атрибуте', () => {
    const actual = same();
    actual.collapse = {
      'Box-root': 2,
      'Box-root ext-container extra [data-x]': 1,
      'Box-root title': 1,
    };
    const report = check({ actual });
    expect(report).toContain('Появились в DOM');
    expect(report).toContain('  extra — stories: 1 (collapse)');
    expect(report).toContain('  [data-x] — stories: 1 (collapse)');
    expect(report).not.toContain('Пропали из DOM');
  });

  it('пропажа из списка известных — проблем нет', () => {
    expect(check({ actual: regressed(), known: knownRegression })).toBe('');
  });

  it('пропажа в story, которой нет в записи списка, — проблема', () => {
    const actual = regressed();
    actual.card = { chart: 1 };
    const report = check({
      actual,
      known: {
        ...knownRegression,
        'av-card-body [data-size]': { other: 1 },
      },
    });
    expect(report).toContain('  av-card-body [data-size] — stories: 1 (card');
    expect(report).not.toContain('Box-root ext-container — stories');
  });

  it('пропажа больше записанной в списке — проблема', () => {
    const actual = regressed();
    actual.collapse['Box-root'] = 1;
    const report = check({ actual, known: knownRegression });
    expect(report).toContain(
      '  Box-root — stories: 1 (collapse: нужно 4, есть 2, в списке известных −1)',
    );
    expect(report).not.toContain('Исправлено');
  });

  it('сообщает об исправленной записи, оставшейся в списке', () => {
    const report = check({ actual: same(), known: knownRegression });
    expect(report).toContain('Исправлено, но осталось в списке');
    expect(report).toContain(
      '  Box-root ext-container — stories: 1 (collapse: в списке −1, не хватает 0)',
    );
  });

  it('сообщает о записи, исправленной частично', () => {
    const report = check({
      actual: regressed(),
      known: { ...knownRegression, 'Box-root': { collapse: 2 } },
    });
    expect(report).toContain('Исправлено, но осталось в списке');
    expect(report).toContain(
      '  Box-root — stories: 1 (collapse: в списке −2, не хватает 1)',
    );
  });

  it('исправление с новыми именами элемента требует только убрать запись списка', () => {
    // Снимок после update на голове с пропажей: в нём и желаемое сочетание,
    // и то, что осталось от элемента
    const withRegression = updatedSnapshot({
      snapshot: {},
      actual: { collapse: { 'ext-container [data-opened]': 1, 'Box-root': 2 } },
      known: knownRegression,
      partial: false,
    });
    expect(withRegression).toEqual({
      collapse: {
        'Box-root': 3,
        'Box-root ext-container': 1,
        'ext-container [data-opened]': 1,
      },
    });
    expect(
      findProblems({
        snapshot: withRegression,
        actual: {
          collapse: {
            'Box-root ext-container [data-opened]': 1,
            'Box-root': 2,
          },
        },
        known: {},
        partial: false,
      }),
    ).toEqual([]);
  });

  it('запись списка, которой нет в снимке, — лишняя', () => {
    const report = check({
      actual: same(),
      known: { 'no-such-class': { collapse: 1 } },
    });
    expect(report).toContain('Исправлено, но осталось в списке');
    expect(report).toContain('  no-such-class — stories: 1 (collapse');
  });

  it('сообщает о новой story и о story, которой не было в полном прогоне', () => {
    const actual = { card: actualOf.card, fresh: { x: 1 } };
    const report = check({ actual });
    expect(report).toContain('Stories нет в снимке:\n  fresh');
    expect(report).toContain('их DOM не снимался:\n  collapse');
  });

  it('в адресном прогоне stories вне прогона не сверяются', () => {
    expect(
      check({
        actual: { card: actualOf.card },
        known: knownRegression,
        partial: true,
      }),
    ).toBe('');
  });

  it('story без снятого DOM — проблема, а не пропуск', () => {
    const report = check({
      actual: { card: actualOf.card },
      unverified: ['collapse'],
      known: knownRegression,
    });
    expect(report).toContain('DOM не снят');
    expect(report).toContain('  collapse');
    // Запись списка о ней не считается исправленной: про story ничего не известно
    expect(report).not.toContain('Исправлено');
  });

  it('запись списка о story, удалённой из полного прогона, — лишняя', () => {
    const report = findProblems({
      snapshot: { card: snapshot.card },
      actual: { card: actualOf.card },
      known: knownRegression,
      partial: false,
    }).join('\n');
    expect(report).toContain('Исправлено, но осталось в списке');
    expect(report).toContain('collapse: story нет в прогоне');
  });
});

describe('updatedSnapshot', () => {
  const known = { 'Box-root ext-container': { collapse: 1 } };

  it('записывает, сколько элементов несут все имена сочетания', () => {
    expect(
      updatedSnapshot({
        snapshot: { gone: { x: 1 } },
        actual: {
          fresh: { 'Box-root': 2, 'Box-root title': 1, 'title [data-x]': 1 },
        },
        known: {},
        partial: false,
      }),
    ).toEqual({
      fresh: { 'Box-root': 3, 'Box-root title': 1, 'title [data-x]': 1 },
    });
  });

  it('не снижает требование к сочетанию из списка известных', () => {
    expect(
      updatedSnapshot({
        snapshot: { collapse: { 'Box-root ext-container': 2, old: 1 } },
        actual: { collapse: { 'ext-container [data-opened]': 2, a: 1 } },
        known,
        partial: false,
      }),
    ).toEqual({
      collapse: {
        'Box-root ext-container': 2,
        a: 1,
        'ext-container [data-opened]': 2,
      },
    });
  });

  it('без прежнего снимка прибавляет недостающие по списку элементы', () => {
    expect(
      updatedSnapshot({
        snapshot: {},
        actual: { collapse: { 'Box-root ext-container': 1 } },
        known,
        partial: false,
      }),
    ).toEqual({ collapse: { 'Box-root ext-container': 2 } });
  });

  it('обновление не прячет исправленную запись списка', () => {
    const actual = { collapse: { 'Box-root ext-container': 1 } };
    const snapshot = updatedSnapshot({
      snapshot: { collapse: { 'Box-root ext-container': 1 } },
      actual,
      known,
      partial: false,
    });
    expect(
      findProblems({ snapshot, actual, known, partial: false }).join('\n'),
    ).toContain('Исправлено, но осталось в списке');
  });

  it('адресный прогон обновляет только свои stories', () => {
    expect(
      updatedSnapshot({
        snapshot: {
          collapse: { 'Box-root ext-container': 1 },
          other: { x: 1 },
        },
        actual: { other: { 'x z': 1 } },
        known,
        partial: true,
      }),
    ).toEqual({
      collapse: { 'Box-root ext-container': 1 },
      other: { 'x z': 1 },
    });
  });

  it('после обновления расхождения равны списку известных', () => {
    const actual = { collapse: { 'ext-container': 1 } };
    const snapshot = updatedSnapshot({
      snapshot: {},
      actual,
      known,
      partial: false,
    });
    expect(findProblems({ snapshot, actual, known, partial: false })).toEqual(
      [],
    );
  });
});

describe('countKnown', () => {
  it('считает сочетания, а не stories', () => {
    expect(
      countKnown({
        'Box-root ext-container': { a: 1, b: 2 },
        'av-card-body': { c: 1 },
      }),
    ).toBe(2);
    expect(countKnown({})).toBe(0);
  });
});

describe('чтение прогона', () => {
  const record = (id, extra = {}) => ({
    id,
    elements: [
      {
        class: 'sc-Nxspf dRvceR Box-root b1luzxyu',
        data: ['data-opened'],
        count: 2,
      },
    ],
    settled: true,
    ...extra,
  });

  it('нормализует записи, отделяет stories без снятого DOM и пропущенные', () => {
    const run = makeDir({
      'summary.json': {
        filter: '',
        records: [
          { id: 'ok', status: 'passed' },
          { id: 'failed', status: 'failed' },
          { id: 'unsettled', status: 'passed' },
          { id: 'error', status: 'passed' },
          { id: 'skipped', status: 'skipped' },
        ],
      },
      'dom-contract-atoms.json': ['b1luzxyu'],
      'dom-contract/ok.json': record('ok'),
      'dom-contract/unsettled.json': record('unsettled', { settled: false }),
      'dom-contract/error.json': { id: 'error', error: 'Target closed' },
    });
    expect(readRun(run)).toEqual({
      actual: { ok: { 'Box-root [data-opened]': 2 } },
      unverified: ['failed', 'unsettled', 'error'],
      skipped: ['skipped'],
      partial: false,
    });
  });

  it('берёт запись story, чей скриншот не совпал', () => {
    const run = makeDir({
      'summary.json': { filter: '', records: [{ id: 'a', status: 'failed' }] },
      'dom-contract/a.json': record('a'),
    });
    expect(readRun(run).actual).toEqual({
      a: { 'Box-root b1luzxyu [data-opened]': 2 },
    });
  });

  it('прогон с фильтром — адресный', () => {
    const run = makeDir({
      'summary.json': { filter: 'Collapse', records: [] },
    });
    expect(readRun(run).partial).toBe(true);
  });

  it('без summary.json прогон не читается', () => {
    expect(() => readRun(makeDir({}))).toThrow('summary.json');
  });

  it('latestRun берёт последний по времени прогон со снятым DOM', () => {
    const artifacts = makeDir({
      '2026-12-24T10-00-00-000Z-1/run-1/dom-contract/a.json': {},
      '2026-12-25T10-00-00-000Z-1/run-1/dom-contract/a.json': {},
      '2026-12-26T10-00-00-000Z-1/run-1/summary.json': {},
    });
    expect(latestRun(artifacts)).toBe(
      path.join(artifacts, '2026-12-25T10-00-00-000Z-1/run-1'),
    );
    expect(latestRun(path.join(artifacts, 'missing'))).toBeUndefined();
  });

  it('latestRun берёт сам каталог, если записи лежат прямо в нём', () => {
    const artifacts = makeDir({
      'dom-contract/a.json': {},
      'summary.json': {},
    });
    expect(latestRun(artifacts)).toBe(artifacts);
  });
});

describe('serialize', () => {
  it('пишет одно сочетание на строку и перевод строки в конце', () => {
    expect(serialize({ a: { 'x y': 2, z: 1 } })).toBe(
      '{\n  "a": {\n    "x y": 2,\n    "z": 1\n  }\n}\n',
    );
  });
});
