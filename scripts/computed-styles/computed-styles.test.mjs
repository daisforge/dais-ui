import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { comparableVar, compareRuns } from './compare.mjs';
import {
  alignChildren,
  BOX_SIZING_NO_RESET,
  comparable,
  diffStory,
  excludedProps,
  normalizeGradients,
} from './diff.mjs';
import {
  createLabels,
  indexModuleSources,
  moduleHash,
  parseModuleClass,
  resolveModuleFiles,
} from './labels.mjs';
import { mergeRows, renderReport } from './report.mjs';
import { applyTriage } from './triage.mjs';

const PROPS = [
  'display',
  'color',
  'padding-left',
  'padding-inline-start',
  'width',
  'animation-name',
  '-webkit-box-align',
  'text-decoration',
];
const INITIAL = {
  display: 'block',
  color: 'rgb(0, 0, 0)',
  'padding-left': '0px',
  'padding-inline-start': '0px',
  width: 'auto',
  'animation-name': 'none',
  '-webkit-box-align': 'stretch',
  'text-decoration': 'none',
};

/**
 * Запись story в формате раннера из дерева
 * `{ tag, class, style, pseudo, rect, attrs, children }`.
 */
function sample(tree, extra = {}) {
  const tables = { element: [], pseudo: [] };
  const elements = [];
  const put = (table, style) => {
    const values = PROPS.map((prop) => style?.[prop] ?? INITIAL[prop]);
    const packed = {};
    values.forEach((value, column) => {
      if (value !== INITIAL[PROPS[column]]) packed[column] = value;
    });
    tables[table].push(packed);
    return tables[table].length - 1;
  };
  const visit = (node, parent) => {
    const index = elements.length;
    elements.push({
      parent,
      tag: node.tag ?? 'div',
      class: node.class ?? '',
      ...(node.attrs ? { attrs: node.attrs } : {}),
      style: put('element', node.style),
      ...(node.pseudo
        ? {
            pseudo: Object.fromEntries(
              Object.entries(node.pseudo).map(([name, style]) => [
                name,
                put('pseudo', style),
              ]),
            ),
          }
        : {}),
      rect: node.rect ?? [0, 0, 100, 20],
    });
    (node.children ?? []).forEach((child) => visit(child, index));
  };
  visit(tree, -1);
  const table = (styles) => ({
    props: PROPS,
    defaults: PROPS.map((prop) => INITIAL[prop]),
    styles,
  });
  return {
    elements,
    element: table(tables.element),
    pseudo: table(tables.pseudo),
    keyframes: {},
    rootVars: {},
    boxSizing: elements.map(() => 'b').join(''),
    ...extra,
  };
}

const labels = createLabels(new Set(), new Map());
const diff = (base, head) =>
  diffStory(base, head, {
    baseStrong: labels.strong,
    headStrong: labels.strong,
  });
const rowsOf = (entries) =>
  entries.map(
    ({ pseudo, prop, from, to }) => `${pseudo}${prop}: ${from} → ${to}`,
  );

describe('сравнение значений', () => {
  it('имена @keyframes сравнивает по содержимому правил', () => {
    const base = { keyframes: { kDyOJD: '0% { opacity: 0; }' } };
    const head = { keyframes: { _fade_1abcd_3: '0% { opacity: 0; }' } };
    expect(comparable('animation-name', 'kDyOJD', base)).toBe(
      comparable('animation-name', '_fade_1abcd_3', head),
    );
    expect(
      comparable('animation-name', 'kDyOJD', {
        keyframes: { kDyOJD: '0% { opacity: 1; }' },
      }),
    ).not.toBe(comparable('animation-name', '_fade_1abcd_3', head));
    // Chromium отдаёт `scalex` из правила как `scaleX`.
    expect(
      comparable('animation-name', 'scaleX', {
        keyframes: { scalex: '0% { opacity: 0; }' },
      }),
    ).toBe(comparable('animation-name', '_fade_1abcd_3', head));
  });

  it('custom property сравнивает без учёта пробелов у запятых и скобок', () => {
    expect(comparableVar('rgba(0,0,0,.5)')).toBe(
      comparableVar('rgba( 0, 0, 0, .5 )'),
    );
    expect(comparableVar('1px solid')).not.toBe(comparableVar('1pxsolid'));
  });

  it('градиент сравнивает без позиций по умолчанию', () => {
    const written =
      'linear-gradient(90deg, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 40%, rgb(255, 255, 255) 100%)';
    expect(normalizeGradients(written)).toBe(
      'linear-gradient(90deg, rgb(0, 0, 0), rgba(0, 0, 0, 0.5) 40%, rgb(255, 255, 255))',
    );
    expect(comparable('background-image', written, {})).toBe(
      comparable(
        'background-image',
        'linear-gradient(90deg, rgb(0, 0, 0), rgba(0, 0, 0, 0.5) 40%, rgb(255, 255, 255))',
        {},
      ),
    );
    // Позиция центра и не крайние остановки — часть значения.
    const radial =
      'radial-gradient(circle at 50% 0%, rgb(0, 0, 0) 10%, rgb(255, 255, 255) 90%)';
    expect(normalizeGradients(radial)).toBe(radial);
    expect(
      normalizeGradients(
        'url("a.png"), linear-gradient(rgb(0, 0, 0) 0%, rgb(1, 1, 1) 100%), linear-gradient(rgb(0, 0, 0) 0%, rgb(1, 1, 1) 50%)',
      ),
    ).toBe(
      'url("a.png"), linear-gradient(rgb(0, 0, 0), rgb(1, 1, 1)), linear-gradient(rgb(0, 0, 0), rgb(1, 1, 1) 50%)',
    );
  });

  it('сдвиг, сокращённый минификатором, не считает расхождением', () => {
    const written = {
      keyframes: {
        fall: '0% { transform: translate3d(0px, 0px, 0px); } 100% { transform: translateX(100vw); }',
      },
    };
    const minified = {
      keyframes: {
        _fall_1abcd_3:
          '0% { transform: translateZ(0px); } 100% { transform: translate(100vw); }',
      },
    };
    expect(comparable('animation-name', 'fall', written)).toBe(
      comparable('animation-name', '_fall_1abcd_3', minified),
    );
    expect(comparable('transform', 'translateX(4px)', {})).toBe(
      comparable('transform', 'translate(4px)', {}),
    );
    expect(comparable('transform', 'translateZ(1px)', {})).not.toBe(
      comparable('transform', 'translate3d(0px, 0px, 0px)', {}),
    );
    expect(comparable('transform', 'translateY(4px)', {})).not.toBe(
      comparable('transform', 'translate(4px)', {}),
    );
    expect(comparable('transform', 'translate(0px, -50%)', {})).toBe(
      comparable('transform', 'translateY(-50%)', {}),
    );
    expect(comparable('transform', 'translate(4px, 0px)', {})).toBe(
      comparable('transform', 'translate(4px)', {}),
    );
  });

  it('идентификатор useId в url() не считает расхождением', () => {
    expect(comparable('clip-path', 'url("#clip-:rgv:")', {})).toBe(
      comparable('clip-path', 'url("#clip-:rjl:")', {}),
    );
    expect(comparable('clip-path', 'url("#clip-a")', {})).not.toBe(
      comparable('clip-path', 'url("#clip-b")', {}),
    );
  });

  it('называет исключённые свойства', () => {
    expect(excludedProps(PROPS)).toEqual({
      logical: ['padding-inline-start'],
      derived: ['text-decoration'],
      legacyBox: ['-webkit-box-align'],
    });
  });
});

describe('сопоставление детей', () => {
  const key = (tags) => (index) => ({ tag: tags[index], strong: tags[index] });

  it('одинаковые списки сопоставляет попарно', () => {
    const tags = ['div', 'span'];
    expect(alignChildren([0, 1], [0, 1], key(tags), key(tags))).toEqual({
      pairs: [
        [0, 0],
        [1, 1],
      ],
      removed: [],
      added: [],
    });
  });

  it('находит добавленный посередине элемент', () => {
    const base = ['div', 'p'];
    const head = ['div', 'span', 'p'];
    expect(alignChildren([0, 1], [0, 1, 2], key(base), key(head))).toEqual({
      pairs: [
        [0, 0],
        [1, 2],
      ],
      removed: [],
      added: [1],
    });
  });

  it('находит удалённый элемент', () => {
    const base = ['div', 'span', 'p'];
    const head = ['div', 'p'];
    expect(alignChildren([0, 1, 2], [0, 1], key(base), key(head))).toEqual({
      pairs: [
        [0, 0],
        [2, 1],
      ],
      removed: [1],
      added: [],
    });
  });

  it('элементы с разными классами, но одним тегом считает парой', () => {
    // В базе у div был класс Box-root, в голове его нет; p заменён на i.
    const base = [
      { tag: 'div', strong: 'div.Box-root' },
      { tag: 'p', strong: 'p' },
    ];
    const head = [
      { tag: 'div', strong: 'div' },
      { tag: 'i', strong: 'i' },
    ];
    expect(
      alignChildren(
        [0, 1],
        [0, 1],
        (index) => base[index],
        (index) => head[index],
      ),
    ).toEqual({ pairs: [[0, 0]], removed: [1], added: [1] });
  });
});

describe('сравнение story', () => {
  it('одинаковые стили при разных хешированных классах — без расхождений', () => {
    const result = diff(
      sample({ class: 'sc-abc kDyOJD', children: [{ tag: 'span' }] }),
      sample({ class: '_root_1abcd_2', children: [{ tag: 'span' }] }),
    );
    expect(result.style).toEqual([]);
    expect(result.structure).toEqual([]);
    expect(result.geometry).toEqual([]);
    expect(result.pairs).toHaveLength(2);
  });

  it('называет изменённое свойство элемента', () => {
    const result = diff(
      sample({ children: [{ style: { 'padding-left': '8px' } }] }),
      sample({ children: [{ style: { 'padding-left': '12px' } }] }),
    );
    expect(rowsOf(result.style)).toEqual(['padding-left: 8px → 12px']);
    expect(result.style[0]).toMatchObject({ base: 1, head: 1 });
  });

  it('наследуемое свойство записывает у предка, а не у каждого потомка', () => {
    const tree = (color) => ({
      style: { color },
      children: [
        { style: { color }, children: [{ tag: 'span', style: { color } }] },
        { style: { color: 'rgb(1, 1, 1)' } },
      ],
    });
    const result = diff(
      sample(tree('rgb(0, 0, 255)')),
      sample(tree('rgb(255, 0, 0)')),
    );
    expect(rowsOf(result.style)).toEqual([
      'color: rgb(0, 0, 255) → rgb(255, 0, 0)',
    ]);
    expect(result.style[0].head).toBe(0);
    expect(result.inherited).toBe(2);
  });

  it('своё расхождение потомка в наследуемом свойстве записывает', () => {
    const result = diff(
      sample({
        style: { color: 'rgb(0, 0, 255)' },
        children: [{ style: { color: 'rgb(0, 0, 255)' } }],
      }),
      sample({
        style: { color: 'rgb(0, 0, 255)' },
        children: [{ style: { color: 'rgb(255, 0, 0)' } }],
      }),
    );
    expect(result.style.map((entry) => entry.head)).toEqual([1]);
  });

  it('не повторяет расхождение логическим псевдонимом и составным свойством', () => {
    const result = diff(
      sample({
        style: {
          'padding-left': '8px',
          'padding-inline-start': '8px',
          'text-decoration': 'underline',
        },
      }),
      sample({
        style: { 'padding-left': '0px', 'padding-inline-start': '0px' },
      }),
    );
    expect(rowsOf(result.style)).toEqual(['padding-left: 8px → 0px']);
  });

  it('префиксы старого флексбокса сравнивает только при display: -webkit-box', () => {
    const flex = diff(
      sample({ style: { '-webkit-box-align': 'center' } }),
      sample({ style: {} }),
    );
    expect(flex.style).toEqual([]);
    const clamp = diff(
      sample({
        style: { display: '-webkit-box', '-webkit-box-align': 'center' },
      }),
      sample({ style: { display: '-webkit-box' } }),
    );
    expect(rowsOf(clamp.style)).toEqual([
      '-webkit-box-align: center → stretch',
    ]);
  });

  it('видит появление и пропажу псевдоэлемента', () => {
    const result = diff(
      sample({ pseudo: { '::before': {} } }),
      sample({ pseudo: { '::after': {} } }),
    );
    expect(rowsOf(result.style)).toEqual([
      '::before(псевдоэлемент): есть → нет',
      '::after(псевдоэлемент): нет → есть',
    ]);
  });

  it('у псевдоэлемента размеры в пикселях относит к геометрии, остальное — к стилю', () => {
    const result = diff(
      sample({
        pseudo: { '::before': { width: '10px', color: 'rgb(1, 1, 1)' } },
      }),
      sample({
        pseudo: { '::before': { width: '12px', color: 'rgb(2, 2, 2)' } },
      }),
    );
    expect(rowsOf(result.style)).toEqual([
      '::beforecolor: rgb(1, 1, 1) → rgb(2, 2, 2)',
    ]);
    expect(rowsOf(result.geometry)).toEqual(['::beforewidth: 10px → 12px']);
  });

  it('сдвиг и размер элемента записывает в геометрию', () => {
    const result = diff(
      sample({ rect: [0, 0, 100, 20] }),
      sample({ rect: [0, 0, 100, 24] }),
    );
    expect(result.style).toEqual([]);
    expect(result.geometry).toHaveLength(1);
    expect(
      diff(
        sample({ rect: [0, 0, 100, 20] }),
        sample({ rect: [0, 0, 100.01, 20] }),
      ).geometry,
    ).toEqual([]);
  });

  it('добавленную обёртку называет и продолжает сравнивать её содержимое', () => {
    const content = (padding) => ({
      children: [
        { tag: 'span', style: { 'padding-left': padding } },
        { tag: 'p' },
      ],
    });
    const result = diff(
      sample({ children: [content('8px')] }),
      sample({ children: [{ children: [content('12px')] }] }),
    );
    expect(result.structure).toEqual([
      { kind: 'wrapper-added', head: 1, parentBase: 0, parentHead: 0 },
    ]);
    expect(rowsOf(result.style)).toEqual(['padding-left: 8px → 12px']);
  });

  it('удалённую обёртку называет', () => {
    const content = { children: [{ tag: 'span' }, { tag: 'p' }] };
    const result = diff(
      sample({ children: [{ children: [content] }] }),
      sample({ children: [content] }),
    );
    expect(result.structure).toEqual([
      { kind: 'wrapper-removed', base: 1, parentBase: 0, parentHead: 0 },
    ]);
    expect(result.style).toEqual([]);
  });

  it('удалённый и добавленный элементы называет, соседей сравнивает', () => {
    const result = diff(
      sample({
        children: [
          { tag: 'span' },
          { tag: 'i' },
          { tag: 'p', style: { width: '1px' } },
        ],
      }),
      sample({
        children: [
          { tag: 'span' },
          { tag: 'b' },
          { tag: 'p', style: { width: '2px' } },
        ],
      }),
    );
    expect(result.structure.map(({ kind }) => kind).sort()).toEqual([
      'added',
      'removed',
    ]);
    expect(rowsOf(result.style)).toEqual(['width: 1px → 2px']);
  });

  it('видит потерю border-box, скрытую сбросом Storybook', () => {
    const result = diff(
      sample({ children: [{}] }, { boxSizing: 'bb' }),
      sample({ children: [{}] }, { boxSizing: 'bc' }),
    );
    expect(rowsOf(result.style)).toEqual([
      `${BOX_SIZING_NO_RESET}: border-box → content-box`,
    ]);
  });

  it('пропускает свойства, исключённые вызывающим кодом', () => {
    const result = diffStory(
      sample({ style: { width: '1px' } }),
      sample({ style: { width: '2px' } }),
      {
        baseStrong: labels.strong,
        headStrong: labels.strong,
        ignore: (prop) => prop === 'width',
      },
    );
    expect(result.style).toEqual([]);
  });
});

describe('имена элементов', () => {
  const tmpDirs = [];
  afterEach(() => {
    tmpDirs
      .splice(0)
      .forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
  });
  const makeDir = (files) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'computed-styles-'));
    tmpDirs.push(root);
    Object.entries(files).forEach(([file, content]) => {
      fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
      fs.writeFileSync(path.join(root, file), content);
    });
    return root;
  };

  it('разбирает класс CSS-модуля', () => {
    expect(parseModuleClass('_chip_1x2ab_15')).toEqual({
      local: 'chip',
      hash: '1x2ab',
      line: 15,
    });
    expect(parseModuleClass('chip-item')).toBeUndefined();
    expect(parseModuleClass('sc-abcdef')).toBeUndefined();
  });

  it('находит файл модуля по классам и строкам', () => {
    const root = makeDir({
      'src/A/A.module.css': '.root {\n}\n\n.chip {\n}\n',
      'src/B/B.module.css': '.root {\n}\n.chip {\n}\n',
    });
    const sources = indexModuleSources(root, ['src']);
    // `.root` на первой строке есть в обоих файлах, `.chip` на четвёртой — в одном.
    const files = resolveModuleFiles(
      ['_root_aaaaa_1', '_chip_aaaaa_4', '_root_bbbbb_1'],
      sources,
    );
    expect(files.get('aaaaa')).toBe(path.join('src/A/A.module.css'));
    expect(files.has('bbbbb')).toBe(false);
  });

  it('находит файл модуля по хешу текста, когда класс и строка совпадают у нескольких', () => {
    const files = {
      'src/A/A.module.css': '.root {\n  color: red;\n}\n',
      'src/B/B.module.css': '.root {\n  color: blue;\n}\n',
    };
    const root = makeDir(files);
    const hash = moduleHash(files['src/B/B.module.css']);
    expect(hash).toMatch(/^[a-z0-9]{1,5}$/);
    expect(
      resolveModuleFiles(
        [`_root_${hash}_1`],
        indexModuleSources(root, ['src']),
      ).get(hash),
    ).toBe(path.join('src/B/B.module.css'));
    // string-hash: (5381 * 33) ^ 97, в системе счисления по основанию 36.
    expect(moduleHash('a')).toBe('3t1g');
  });

  it('имя — класс модуля, у атома — нехешированные классы, у безымянного — с предком', () => {
    const named = createLabels(
      new Set(['b1luzxyu']),
      new Map([['1x2ab', 'src/Chips/Chips.module.css']]),
    );
    const { elements } = sample({
      class: '_group_1x2ab_3',
      children: [
        {
          tag: 'button',
          class: 'b1luzxyu chip-item',
          attrs: { role: 'option' },
          children: [{ tag: 'span' }],
        },
        { class: '_chip_zzzzz_9 chip-item' },
      ],
    });
    expect(named.name(elements, 0)).toBe('Chips.module.css .group');
    expect(named.name(elements, 1)).toBe('button.chip-item[role=option]');
    expect(named.context(elements, 1)).toBe('Chips.module.css .group');
    expect(named.name(elements, 2)).toBe(
      'span ⊂ button.chip-item[role=option]',
    );
    expect(named.name(elements, 3)).toBe('module-zzzzz .chip');
    expect(named.selector(elements, 2)).toBe(
      'div > button:nth-child(1) > span:nth-child(1)',
    );
  });
});

describe('сравнение прогонов', () => {
  const run = (stories) => ({
    ids: Object.keys(stories).sort(),
    read: (id) => stories[id],
    atomHashed: new Set(),
  });
  const story = (tree, extra = {}) => ({
    skipped: false,
    settled: true,
    sample: sample(tree),
    ...extra,
  });
  const chip = (radius) => ({
    children: [{ class: 'chip-item', style: { width: radius } }],
  });

  it('одно расхождение в нескольких stories — одна строка с их числом', () => {
    const result = compareRuns(
      run({
        a: story(chip('6px')),
        b: story(chip('6px')),
        c: story(chip('6px')),
      }),
      run({
        a: story(chip('12px')),
        b: story(chip('12px')),
        c: story(chip('6px')),
      }),
    );
    expect(result.stories).toBe(3);
    const rows = [...result.style.values()];
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      element: 'div.chip-item',
      prop: 'width',
      from: '6px',
      to: '12px',
      count: 2,
    });
    expect([...rows[0].stories]).toEqual(['a', 'b']);
  });

  it('одинаковые прогоны дают ноль', () => {
    const stories = { a: story(chip('6px')) };
    const result = compareRuns(run(stories), run(stories));
    expect(applyTriage(result, []).rows).toEqual([]);
  });

  it('называет stories одной стороны, без записи и с неустоявшимися стилями', () => {
    const result = compareRuns(
      run({
        gone: story(chip('1px')),
        broken: { skipped: false, error: 'boom' },
        moving: story(chip('1px'), { settled: false, skipped: true }),
      }),
      run({
        added: story(chip('1px')),
        broken: story(chip('1px')),
        moving: story(chip('1px')),
      }),
    );
    expect(result.onlyBase).toEqual(['gone']);
    expect(result.onlyHead).toEqual(['added']);
    expect(result.unverified).toEqual([
      {
        id: 'broken',
        skipped: false,
        problems: ['база: boom'],
        compared: false,
      },
      {
        id: 'moving',
        skipped: true,
        problems: ['база: стили не устоялись'],
        compared: true,
      },
    ]);
  });

  it('при другой ширине окна записывает только то, чего нет при основной', () => {
    const at = (main, narrow) =>
      story(chip(main), {
        widths: {
          800: { settled: true, attempts: 2, sample: sample(chip(narrow)) },
        },
      });
    const result = compareRuns(
      run({ same: at('6px', '6px'), narrow: at('1px', '2px') }),
      run({ same: at('12px', '12px'), narrow: at('1px', '4px') }),
    );
    expect(
      [...result.style.values()].map(({ element, from, to, stories }) => [
        element,
        from,
        to,
        [...stories],
      ]),
    ).toEqual([
      ['div.chip-item (окно 800px)', '2px', '4px', ['narrow']],
      ['div.chip-item', '6px', '12px', ['same']],
    ]);
    expect(result.unverified).toEqual([]);
  });

  it('называет ширину, при которой стили не сняты или не устоялись', () => {
    const wide = { settled: false, attempts: 8, sample: sample(chip('1px')) };
    const result = compareRuns(
      run({ a: story(chip('1px'), { widths: { 800: wide } }) }),
      run({ a: story(chip('1px')) }),
    );
    expect(result.unverified[0].problems).toEqual([
      'база: стили не устоялись (окно 800px)',
      'голова: нет записи (окно 800px)',
    ]);
  });

  it('нестабильную story не сравнивает: целиком или при названной ширине', () => {
    const at = (main, narrow) =>
      story(chip(main), {
        widths: {
          800: { settled: true, attempts: 2, sample: sample(chip(narrow)) },
        },
      });
    const result = compareRuns(
      run({ whole: at('1px', '1px'), narrow: at('1px', '1px') }),
      run({ whole: at('2px', '2px'), narrow: at('3px', '4px') }),
      {
        unstable: [
          { story: 'whole', reason: 'данные приходят не всегда' },
          { story: 'narrow', widths: [800], reason: 'вкладки мигают' },
        ],
      },
    );
    expect(
      [...result.style.values()].map(({ element, to }) => [element, to]),
    ).toEqual([['div.chip-item', '3px']]);
    expect(result.excluded).toEqual([
      { id: 'narrow', widths: [800], reason: 'вкладки мигают' },
      { id: 'whole', widths: [], reason: 'данные приходят не всегда' },
    ]);
    const { markdown } = renderReport(applyTriage(result, []), {
      baseRun: 'base',
      headRun: 'head',
    });
    expect(markdown).toContain(
      '- narrow при ширине окна 800px: вкладки мигают',
    );
  });

  it('сравнивает переменные :root', () => {
    const withVars = (vars) => {
      const record = story(chip('1px'));
      record.sample.rootVars = vars;
      return record;
    };
    const result = compareRuns(
      run({ a: withVars({ '--a': 'red', '--b': 'x,y', '--gone': '1' }) }),
      run({ a: withVars({ '--a': 'blue', '--b': 'x, y' }) }),
    );
    expect(
      [...result.rootVars.values()].map(({ name, from, to }) => [
        name,
        from,
        to,
      ]),
    ).toEqual([
      ['--a', 'red', 'blue'],
      ['--gone', '1', '(нет)'],
    ]);
  });
});

describe('разбор по списку', () => {
  const result = () => {
    const run = (radius) => ({
      ids: ['a'],
      read: () => ({
        skipped: false,
        settled: true,
        sample: sample({
          children: [
            { class: 'chip-item', style: { width: radius, color: radius } },
          ],
        }),
      }),
      atomHashed: new Set(),
    });
    return compareRuns(run('1px'), run('2px'));
  };

  it('строка без записи — неразобранная', () => {
    const triaged = applyTriage(result(), []);
    expect(triaged.unresolved).toBe(2);
    expect(triaged.rows.every((row) => row.verdict === 'unresolved')).toBe(
      true,
    );
  });

  it('запись узнаёт строку по названным полям, в том числе по выражению', () => {
    const triaged = applyTriage(result(), [
      {
        ref: 'I1',
        verdict: 'known',
        title: 'чипы',
        match: [{ section: 'style', element: '/chip-item$/', prop: 'width' }],
      },
      {
        ref: 'N4-1',
        verdict: 'finding',
        title: 'цвет',
        match: [{ element: 'div.chip-item', prop: 'color', from: '1px' }],
      },
      {
        ref: 'D6',
        verdict: 'known',
        title: 'нет такого',
        match: [{ element: 'div.other' }],
      },
    ]);
    expect(triaged.unresolved).toBe(0);
    expect(
      triaged.rows.map(({ prop, verdict, ref }) => [prop, verdict, ref]),
    ).toEqual([
      ['color', 'finding', 'N4-1'],
      ['width', 'known', 'I1'],
    ]);
    expect(triaged.stale).toEqual([{ ref: 'D6', title: 'нет такого' }]);
  });

  it('отчёт сводит строки с одним исходом и называет вердикты', () => {
    const triaged = applyTriage(result(), [
      {
        ref: 'I1',
        verdict: 'known',
        title: 'чипы',
        match: [{ element: 'div.chip-item', prop: 'width' }],
      },
    ]);
    expect(mergeRows(triaged.rows)).toHaveLength(1);
    const { markdown, summary, json } = renderReport(triaged, {
      baseRun: 'base',
      headRun: 'head',
    });
    expect(summary).toContain('Не разобрано: 1 строк');
    expect(summary).toContain('Уже в справочнике: 1 строк');
    expect(markdown).toContain('### I1. чипы');
    expect(markdown).toContain('| Не разобрано | — | 1 | 1 | 1 |');
    expect(markdown).toContain('| Уже в справочнике | I1. чипы | 1 | 1 | 1 |');
    expect(markdown).toContain(
      '| стиль | `color` | `1px` | `2px` | 1 | 1 | a |',
    );
    expect(json.rows).toHaveLength(2);
  });
});
