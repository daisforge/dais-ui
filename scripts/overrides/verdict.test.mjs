import { describe, expect, it } from 'vitest';

import {
  compareWithKnown,
  countPairs,
  preconditionProblems,
  redChecks,
  specificity,
  staleEntries,
  winnerIndex,
} from './verdict.mjs';

const sc = { kind: 'sc', label: 'data-styled="active"', rules: 12 };
const file = (label = 'case.css') => ({ kind: 'static', label, rules: 40 });
const theme = { kind: 'style', label: 'data-global-css="Theme"', rules: 3 };

const before = (overrides = {}) => ({
  order: 'before',
  facts: {
    atStart: { scRules: 0, staticSheets: 2 },
    beforeCase: { scRules: 1, staticSheets: 2 },
  },
  sheets: [file('atoms.css'), file(), sc],
  probe: 'sc',
  ...overrides,
});

const after = (overrides = {}) => ({
  order: 'after',
  facts: {
    atStart: { scRules: 0, staticSheets: 0 },
    beforeCase: { scRules: 1, staticSheets: 0 },
  },
  sheets: [sc, file('atoms.css'), file()],
  probe: 'static',
  ...overrides,
});

describe('preconditionProblems', () => {
  it('принимает прогон «CSS до sc»: файлы в <head> до тега, спор равных правил выигрывает sc', () => {
    expect(preconditionProblems(before())).toEqual([]);
  });

  it('принимает прогон «CSS после sc»: файлы приехали после тега, спор выигрывает файл', () => {
    expect(preconditionProblems(after())).toEqual([]);
  });

  it('не считает положение прочих <style>: тег тем библиотеки может стоять где угодно', () => {
    expect(
      preconditionProblems(before({ sheets: [file(), sc, theme] })),
    ).toEqual([]);
    expect(
      preconditionProblems(after({ sheets: [theme, sc, file()] })),
    ).toEqual([]);
  });

  it('отклоняет «CSS до sc», если файл стоит после тега sc', () => {
    expect(
      preconditionProblems(before({ sheets: [file(), sc, file('lazy.css')] })),
    ).toEqual(['CSS-файл lazy.css стоит после тега styled-components']);
  });

  it('отклоняет «CSS после sc», который на деле шёл в порядке «до»', () => {
    const problems = preconditionProblems(
      after({
        facts: {
          atStart: { scRules: 0, staticSheets: 1 },
          beforeCase: { scRules: 1, staticSheets: 1 },
        },
        sheets: [file(), sc],
        probe: 'sc',
      }),
    );
    expect(problems).toEqual([
      'CSS-файл был в документе до ленивой загрузки случая',
      'CSS-файл case.css стоит до тега styled-components',
      'проба порядка: победило «sc», а должен CSS-файл',
    ]);
  });

  it('отклоняет «CSS после sc», если часть CSS библиотеки осталась до тега', () => {
    expect(
      preconditionProblems(after({ sheets: [file('early.css'), sc, file()] })),
    ).toEqual(['CSS-файл early.css стоит до тега styled-components']);
  });

  it('отклоняет «CSS после sc», если оболочка не отрисовала sc до загрузки случая', () => {
    expect(
      preconditionProblems(
        after({
          facts: {
            atStart: { scRules: 0, staticSheets: 0 },
            beforeCase: { scRules: 0, staticSheets: 0 },
          },
        }),
      ),
    ).toEqual([
      'перед загрузкой случая в теге styled-components не было правил',
    ]);
  });

  it('отклоняет «CSS до sc», если CSS не было в документе до первого рендера', () => {
    expect(
      preconditionProblems(
        before({
          facts: {
            atStart: { scRules: 0, staticSheets: 0 },
            beforeCase: { scRules: 1, staticSheets: 0 },
          },
        }),
      ),
    ).toEqual(['до первого рендера в документе не было CSS-файлов']);
  });

  it('отклоняет прогон по одной пробе, даже когда теги стоят как надо', () => {
    expect(preconditionProblems(before({ probe: 'static' }))).toEqual([
      'проба порядка: победило «static», а должен styled-components',
    ]);
    expect(preconditionProblems(after({ probe: '' }))).toEqual([
      'проба порядка: победило «», а должен CSS-файл',
    ]);
  });

  it('отклоняет прогон без тега sc и без CSS-файлов: сравнивать нечего', () => {
    expect(preconditionProblems(before({ sheets: [file()] }))).toContain(
      'в документе нет тега styled-components с правилами',
    );
    expect(preconditionProblems(after({ sheets: [sc] }))).toContain(
      'в документе нет CSS-файла сборки',
    );
  });

  it('пустой тег sc и пустой файл не считает: правил в них нет', () => {
    expect(
      preconditionProblems(before({ sheets: [file(), { ...sc, rules: 0 }] })),
    ).toContain('в документе нет тега styled-components с правилами');
  });
});

describe('specificity', () => {
  it.each([
    ['.a', [0, 1, 0]],
    ['.a.a', [0, 2, 0]],
    ['.sc-x .TourWidget__header', [0, 2, 0]],
    ['div.tabs', [0, 1, 1]],
    ['#id .a > span', [1, 1, 1]],
    ['.root:where([data-orientation="vertical"]) .header.header', [0, 3, 0]],
    ['.card[data-slot="m"]', [0, 2, 0]],
    ['.button:hover', [0, 2, 0]],
    ['.a:not(.b, #c)', [1, 1, 0]],
    ['.a:is(.b.c, .d)', [0, 3, 0]],
    ['[class]::-webkit-scrollbar', [0, 1, 1]],
    ['.x::-webkit-scrollbar', [0, 1, 1]],
    ['::-webkit-scrollbar', [0, 0, 1]],
    ['*', [0, 0, 0]],
    [':root', [0, 1, 0]],
    ['.a:nth-child(2n + 1)', [0, 2, 0]],
    ['a::before', [0, 0, 2]],
    ['a:after', [0, 0, 2]],
    ['.x\\:y', [0, 1, 0]],
  ])('%s', (selector, expected) => {
    expect(specificity(selector)).toEqual(expected);
  });
});

describe('winnerIndex', () => {
  const rule = (selector, important = false) => ({ selector, important });

  it('при равном весе побеждает правило, стоящее в документе позже', () => {
    expect(winnerIndex([rule('.a.a'), rule('.b.b')])).toBe(1);
  });

  it('больший вес побеждает независимо от порядка', () => {
    expect(winnerIndex([rule('.a.a'), rule('.b')])).toBe(0);
  });

  it('!important сильнее веса', () => {
    expect(winnerIndex([rule('.a', true), rule('.b.b.b')])).toBe(0);
  });

  it('без правил победителя нет', () => {
    expect(winnerIndex([])).toBe(-1);
  });
});

const run = (caseId, order, checks) => ({
  caseId,
  order,
  checks: Object.entries(checks).map(([name, ok]) => ({ name, ok })),
});

describe('redChecks', () => {
  it('собирает красные замеры по случаям и порядкам, зелёные пары не попадают', () => {
    const red = redChecks([
      run('modal', 'before', { 'max-width': true }),
      run('modal', 'after', { 'max-width': false }),
      run('tour', 'before', { top: false, left: false }),
      run('tour', 'after', { top: false, left: true }),
      run('green', 'before', { width: true }),
    ]);
    expect(red).toEqual({
      modal: { after: ['max-width'] },
      tour: { before: ['top', 'left'], after: ['top'] },
    });
    expect(countPairs(red)).toBe(3);
  });
});

describe('compareWithKnown', () => {
  const known = {
    modal: { after: ['max-width'] },
    tour: { before: ['top'], after: ['top'] },
  };

  it('факт равен списку — расхождений нет', () => {
    expect(compareWithKnown({ actual: known, known })).toEqual({
      unexpected: [],
      fixed: [],
    });
  });

  it('новый красный порядок уже известного случая — расхождение', () => {
    const actual = {
      ...known,
      modal: { before: ['max-width'], after: ['max-width'] },
    };
    expect(compareWithKnown({ actual, known }).unexpected).toEqual([
      { caseId: 'modal', order: 'before', name: 'max-width' },
    ]);
  });

  it('новый красный замер в уже красной паре — расхождение', () => {
    const actual = {
      ...known,
      tour: { before: ['top', 'left'], after: ['top'] },
    };
    expect(compareWithKnown({ actual, known }).unexpected).toEqual([
      { caseId: 'tour', order: 'before', name: 'left' },
    ]);
  });

  it('красный случай, которого нет в списке, — расхождение', () => {
    const actual = { ...known, widget: { before: ['padding'] } };
    expect(compareWithKnown({ actual, known }).unexpected).toEqual([
      { caseId: 'widget', order: 'before', name: 'padding' },
    ]);
  });

  it('запись, которая позеленела, должна уйти из списка', () => {
    const actual = { tour: { before: ['top'] } };
    expect(compareWithKnown({ actual, known })).toEqual({
      unexpected: [],
      fixed: [
        { caseId: 'modal', order: 'after', name: 'max-width' },
        { caseId: 'tour', order: 'after', name: 'top' },
      ],
    });
  });

  it('в адресном прогоне записи других случаев не считаются исправленными', () => {
    expect(
      compareWithKnown({
        actual: { modal: { after: ['max-width'] } },
        known,
        ranCases: ['modal'],
      }),
    ).toEqual({ unexpected: [], fixed: [] });
  });

  it('пустой список: любой красный замер — расхождение', () => {
    expect(
      compareWithKnown({
        actual: { modal: { after: ['max-width'] } },
        known: {},
      }).unexpected,
    ).toHaveLength(1);
  });
});

describe('staleEntries', () => {
  const catalog = { modal: ['max-width'], tour: ['top', 'left'] };

  it('находит записи о несуществующих случае, порядке и замере', () => {
    expect(
      staleEntries(
        {
          modal: { after: ['max-width'], sideways: ['max-width'] },
          tour: { before: ['bottom'] },
          gone: { before: ['width'] },
        },
        catalog,
      ),
    ).toEqual([
      { caseId: 'modal', order: 'sideways', name: 'max-width' },
      { caseId: 'tour', order: 'before', name: 'bottom' },
      { caseId: 'gone', order: 'before', name: 'width' },
    ]);
  });

  it('записи о существующих замерах не трогает', () => {
    expect(
      staleEntries({ tour: { before: ['top'], after: ['left'] } }, catalog),
    ).toEqual([]);
  });
});
