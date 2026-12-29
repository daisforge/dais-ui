// Сравнение вычисленных стилей одной story в двух сборках Storybook: база
// (develop) и голова (ветка). Записи снимает раннер скриншотов
// (packages/storybook/test/screenshots/computedStyles.ts).
//
// Имена классов у сборок разные (sc и CSS-модули хешируют по-своему), поэтому
// элементы сопоставляются по месту в дереве, а не по классам. Несовпадение
// деревьев — отдельный вид расхождения: элемент добавлен, удалён, появилась
// или пропала обёртка.
//
// Одна изменённая декларация расходится по потомкам двумя путями, и оба здесь
// гасятся, чтобы в отчёте осталась причина:
// - наследуемое свойство (color, font-size) — расхождение потомка, равное
//   расхождению родителя, не записывается;
// - размеры и координаты — стиль элемента снят вычисленными значениями
//   (`width: auto`, а не пиксели), а положение сравнивается отдельно.

/**
 * Наследуемые свойства: расхождение, пришедшее от родителя, — не причина.
 * `user-select: auto` Chromium вычисляет по родителю, поэтому оно тоже здесь.
 */
export const INHERITED = new Set([
  'accent-color',
  'border-collapse',
  'border-spacing',
  'caption-side',
  'caret-color',
  'color',
  'color-interpolation',
  'color-interpolation-filters',
  'color-rendering',
  'color-scheme',
  'cursor',
  'direction',
  'dominant-baseline',
  'empty-cells',
  'fill',
  'fill-opacity',
  'fill-rule',
  'font-family',
  'font-feature-settings',
  'font-kerning',
  'font-optical-sizing',
  'font-palette',
  'font-size',
  'font-size-adjust',
  'font-stretch',
  'font-style',
  'font-synthesis-small-caps',
  'font-synthesis-style',
  'font-synthesis-weight',
  'font-variant-alternates',
  'font-variant-caps',
  'font-variant-east-asian',
  'font-variant-emoji',
  'font-variant-ligatures',
  'font-variant-numeric',
  'font-variant-position',
  'font-variation-settings',
  'font-weight',
  'hyphenate-character',
  'hyphenate-limit-chars',
  'hyphens',
  'image-orientation',
  'image-rendering',
  'letter-spacing',
  'line-break',
  'line-height',
  'list-style-image',
  'list-style-position',
  'list-style-type',
  'marker-end',
  'marker-mid',
  'marker-start',
  'math-depth',
  'math-shift',
  'math-style',
  'orphans',
  'overflow-wrap',
  'paint-order',
  'pointer-events',
  'quotes',
  'ruby-align',
  'ruby-position',
  'scrollbar-color',
  'shape-rendering',
  'speak',
  'stroke',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-opacity',
  'stroke-width',
  'tab-size',
  'text-align',
  'text-align-last',
  'text-anchor',
  'text-autospace',
  'text-box-edge',
  'text-decoration-skip-ink',
  'text-emphasis-color',
  'text-emphasis-position',
  'text-emphasis-style',
  'text-indent',
  'text-rendering',
  'text-shadow',
  'text-size-adjust',
  'text-spacing-trim',
  'text-transform',
  'text-underline-offset',
  'text-underline-position',
  'text-wrap-mode',
  'text-wrap-style',
  'user-select',
  'visibility',
  'white-space-collapse',
  'widows',
  'word-break',
  'word-spacing',
  'writing-mode',
  '-webkit-font-smoothing',
  '-webkit-line-break',
  '-webkit-locale',
  '-webkit-rtl-ordering',
  '-webkit-tap-highlight-color',
  '-webkit-text-fill-color',
  '-webkit-text-orientation',
  '-webkit-text-security',
  '-webkit-text-stroke-color',
  '-webkit-text-stroke-width',
  '-webkit-user-modify',
  '-webkit-writing-mode',
]);

/**
 * У псевдоэлемента значения сняты через getComputedStyle, а он отдаёт для этих
 * свойств использованные значения в пикселях: они меняются вслед за размерами
 * соседей. Их расхождения уходят в раздел геометрии, а не стиля.
 */
export const USED_VALUE_PROPS = new Set([
  'width',
  'height',
  'inline-size',
  'block-size',
  'top',
  'right',
  'bottom',
  'left',
  'inset-block-start',
  'inset-block-end',
  'inset-inline-start',
  'inset-inline-end',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'margin-block-start',
  'margin-block-end',
  'margin-inline-start',
  'margin-inline-end',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'padding-block-start',
  'padding-block-end',
  'padding-inline-start',
  'padding-inline-end',
  'transform-origin',
  'perspective-origin',
  'grid-template-columns',
  'grid-template-rows',
]);

/**
 * Логические псевдонимы физических свойств (`inline-size` — это `width`):
 * браузер отдаёт оба имени, и каждое расхождение записалось бы дважды.
 * `writing-mode` и `direction`, от которых зависит соответствие, сравниваются.
 */
const LOGICAL_ALIAS =
  /(^|-)(block|inline)(-|$)|^(border|corner)-(start|end)-(start|end)-/;

/**
 * Составные и производные свойства: их части сравниваются отдельно.
 * `-webkit-text-decorations-in-effect` собирает подчёркивания всех предков и
 * повторял бы расхождение `text-decoration-line` у каждого потомка.
 */
const DERIVED = new Set([
  'text-decoration',
  'font-variant',
  'contain-intrinsic-size',
  '-webkit-border-image',
  '-webkit-mask-box-image',
  '-webkit-text-decorations-in-effect',
]);

/**
 * Свойства флексбокса 2009 года. stylis (styled-components) дописывает их к
 * `align-items`, `justify-content`, `flex` и `order` как вендорные префиксы,
 * CSS-модули — нет. Действуют они только при `display: -webkit-box`, поэтому
 * сравниваются только у таких элементов (обрезка текста по числу строк).
 */
const LEGACY_BOX = new Set([
  '-webkit-box-align',
  '-webkit-box-pack',
  '-webkit-box-flex',
  '-webkit-box-ordinal-group',
  '-webkit-box-orient',
  '-webkit-box-direction',
]);
const isLegacyBox = (display) =>
  display === '-webkit-box' || display === '-webkit-inline-box';

/**
 * Свойства, исключённые из сравнения, — для отчёта и документации.
 *
 * @param {string[]} props имена свойств записи
 */
export const excludedProps = (props) => ({
  logical: props.filter((prop) => LOGICAL_ALIAS.test(prop)),
  derived: props.filter((prop) => DERIVED.has(prop)),
  legacyBox: props.filter((prop) => LEGACY_BOX.has(prop)),
});

/** Строка отчёта о box-sizing без сброса Storybook. */
export const BOX_SIZING_NO_RESET = 'box-sizing (без сброса Storybook)';

/** Допуск сравнения координат: значения записаны с шагом 0,01px. */
const RECT_TOLERANCE = 0.011;

/**
 * Запись story, подготовленная к сравнению.
 *
 * @param {object} sample поле `sample` записи раннера
 */
export function prepareSample(sample) {
  const children = sample.elements.map(() => []);
  sample.elements.forEach((element, index) => {
    if (element.parent >= 0) children[element.parent].push(index);
  });
  const fullStyles = { element: new Map(), pseudo: new Map() };
  /** Стиль целиком: частые значения плюс отличия. */
  const styleOf = (table, index) => {
    const cache = fullStyles[table];
    let full = cache.get(index);
    if (!full) {
      full = [...sample[table].defaults];
      Object.entries(sample[table].styles[index]).forEach(([column, value]) => {
        full[Number(column)] = value;
      });
      cache.set(index, full);
    }
    return full;
  };
  return { ...sample, children, styleOf };
}

const COLOR_STOP = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/;

/** Делит аргументы функции по запятым верхнего уровня. */
const splitArgs = (text) => {
  const args = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') depth -= 1;
    else if (text[i] === ',' && depth === 0) {
      args.push(text.slice(from, i).trim());
      from = i + 1;
    }
  }
  args.push(text.slice(from).trim());
  return args;
};

/**
 * Градиент без позиций по умолчанию: `0%` у первой остановки и `100%` у
 * последней. Минификатор CSS сборки их убирает, stylis оставляет, а браузер
 * отдаёт значение как написано.
 */
export function normalizeGradients(value) {
  let out = '';
  let at = 0;
  for (;;) {
    const start = value.indexOf('-gradient(', at);
    if (start < 0) break;
    const open = start + '-gradient('.length;
    let depth = 1;
    let end = open;
    for (; end < value.length && depth > 0; end += 1) {
      if (value[end] === '(') depth += 1;
      else if (value[end] === ')') depth -= 1;
    }
    if (depth > 0) break;
    const args = splitArgs(normalizeGradients(value.slice(open, end - 1)));
    const first = args.findIndex((arg) => COLOR_STOP.test(arg));
    if (first >= 0) {
      const last = args.length - 1;
      args[first] = args[first].replace(/\) 0%$/, ')');
      if (last > first && COLOR_STOP.test(args[last]))
        args[last] = args[last].replace(/\) 100%$/, ')');
    }
    out += `${value.slice(at, open)}${args.join(', ')})`;
    at = end;
  }
  return out + value.slice(at);
}

/**
 * Сдвиг в одной записи: минификатор CSS сборки заменяет функцию более короткой
 * с тем же действием (`translate3d(0, 0, 0)` → `translateZ(0)`,
 * `translateX(a)` → `translate(a)`, `translate(0, b)` → `translateY(b)`), а
 * браузер отдаёт её как написано. Аргументы с `calc()` не трогаем.
 */
export const normalizeTransforms = (value) =>
  value
    .replace(/\btranslateZ\(0(px)?\)/g, 'translate3d(0px, 0px, 0px)')
    .replace(/\btranslateX\(([^(),]+)\)/g, 'translate($1, 0px)')
    .replace(/\btranslateY\(([^(),]+)\)/g, 'translate(0px, $1)')
    .replace(/\btranslate\(([^(),]+)\)/g, 'translate($1, 0px)');

/**
 * Значение свойства в виде, пригодном для сравнения сборок:
 * - имя @keyframes у sc и CSS-модулей разное — сравнивается содержимое
 *   правил;
 * - идентификатор React `useId` в `url(#…)` зависит от числа компонентов,
 *   отрисованных раньше;
 * - градиент — без позиций по умолчанию;
 * - сдвиг в `transform` и в кадрах @keyframes — в одной записи.
 */
export function comparable(prop, value, sample) {
  if (prop === 'animation-name' && value !== 'none') {
    // Без учёта регистра: Chromium отдаёт имя, совпавшее с ключевым словом CSS,
    // в его написании (`scalex` из правила становится `scaleX`).
    const frames = new Map(
      Object.entries(sample.keyframes).map(([name, rules]) => [
        name.toLowerCase(),
        rules,
      ]),
    );
    return value
      .split(', ')
      .map((name) =>
        frames.has(name.toLowerCase())
          ? `@keyframes{${normalizeTransforms(frames.get(name.toLowerCase()))}}`
          : name,
      )
      .join(', ');
  }
  let result = value;
  if (result.includes('url(')) result = result.replace(/:r[0-9a-z]+:/g, ':r:');
  if (result.includes('-gradient(')) result = normalizeGradients(result);
  if (prop === 'transform') result = normalizeTransforms(result);
  return result;
}

/**
 * Сопоставляет детей двух сопоставленных элементов.
 *
 * Совпали число и теги — попарно. Иначе — наибольшая общая
 * подпоследовательность по сильному ключу (тег, нехешированные классы, роль),
 * а между её опорами — по порядку среди одинаковых тегов.
 *
 * @param {number[]} baseKids индексы детей в базе
 * @param {number[]} headKids индексы детей в голове
 * @param {(index: number) => { tag: string, strong: string }} baseKey
 * @param {(index: number) => { tag: string, strong: string }} headKey
 * @returns {{ pairs: [number, number][], removed: number[], added: number[] }}
 */
export function alignChildren(baseKids, headKids, baseKey, headKey) {
  const b = baseKids.map(baseKey);
  const h = headKids.map(headKey);
  if (b.length === h.length && b.every((key, i) => key.tag === h[i].tag))
    return {
      pairs: baseKids.map((kid, i) => [kid, headKids[i]]),
      removed: [],
      added: [],
    };
  const pairs = [];
  const removed = [];
  const added = [];
  // Между опорами: одинаковые теги по порядку, остальное — добавлено и удалено.
  const fillGap = (bFrom, bTo, hFrom, hTo) => {
    const waiting = new Map();
    for (let j = hFrom; j < hTo; j += 1) {
      const list = waiting.get(h[j].tag) ?? [];
      list.push(j);
      waiting.set(h[j].tag, list);
    }
    const taken = new Set();
    for (let i = bFrom; i < bTo; i += 1) {
      const j = waiting.get(b[i].tag)?.shift();
      if (j === undefined) removed.push(baseKids[i]);
      else {
        pairs.push([baseKids[i], headKids[j]]);
        taken.add(j);
      }
    }
    for (let j = hFrom; j < hTo; j += 1)
      if (!taken.has(j)) added.push(headKids[j]);
  };
  // Очень длинные списки сопоставляем без таблицы: она квадратичная.
  if (b.length * h.length > 4_000_000) {
    fillGap(0, b.length, 0, h.length);
    return { pairs, removed, added };
  }
  const width = h.length + 1;
  const table = new Uint16Array((b.length + 1) * width);
  for (let i = b.length - 1; i >= 0; i -= 1)
    for (let j = h.length - 1; j >= 0; j -= 1)
      table[i * width + j] =
        b[i].strong === h[j].strong
          ? table[(i + 1) * width + j + 1] + 1
          : Math.max(table[(i + 1) * width + j], table[i * width + j + 1]);
  let i = 0;
  let j = 0;
  let gapB = 0;
  let gapH = 0;
  while (i < b.length && j < h.length) {
    if (b[i].strong === h[j].strong) {
      fillGap(gapB, i, gapH, j);
      pairs.push([baseKids[i], headKids[j]]);
      i += 1;
      j += 1;
      gapB = i;
      gapH = j;
    } else if (table[(i + 1) * width + j] >= table[i * width + j + 1]) i += 1;
    else j += 1;
  }
  fillGap(gapB, b.length, gapH, h.length);
  return { pairs, removed, added };
}

/**
 * Сравнивает story в двух сборках.
 *
 * @param {object} baseSample запись базы (`sample`)
 * @param {object} headSample запись головы (`sample`)
 * @param {{
 *   baseStrong: (element: object) => string,
 *   headStrong: (element: object) => string,
 *   ignore?: (prop: string, pseudo: string) => boolean,
 * }} options сильные ключи элементов и исключённые из сравнения свойства
 * @returns {{
 *   pairs: [number, number][],
 *   style: { base: number, head: number, pseudo: string, prop: string, from: string, to: string }[],
 *   geometry: { base: number, head: number, pseudo: string, prop: string, from: string, to: string }[],
 *   structure: { kind: 'added' | 'removed' | 'wrapper-added' | 'wrapper-removed', base?: number, head?: number, parentBase: number, parentHead: number }[],
 *   inherited: number,
 * }}
 */
export function diffStory(baseSample, headSample, options) {
  const base = prepareSample(baseSample);
  const head = prepareSample(headSample);
  const ignore = options.ignore ?? (() => false);
  const result = {
    pairs: [],
    style: [],
    geometry: [],
    structure: [],
    inherited: 0,
  };
  if (!base.elements.length || !head.elements.length) return result;

  const baseKey = (index) => ({
    tag: base.elements[index].tag,
    strong: options.baseStrong(base.elements[index]),
  });
  const headKey = (index) => ({
    tag: head.elements[index].tag,
    strong: options.headStrong(head.elements[index]),
  });
  const sameTags = (b, h) =>
    base.children[b].length === head.children[h].length &&
    base.children[b].every(
      (kid, i) =>
        base.elements[kid].tag === head.elements[head.children[h][i]].tag,
    );

  // Расхождения пары стилей одинаковы у всех элементов с этими стилями.
  const styleDiffCache = new Map();
  const styleDiff = (table, bStyle, hStyle) => {
    const cacheKey = `${table}:${bStyle}:${hStyle}`;
    let diffs = styleDiffCache.get(cacheKey);
    if (!diffs) {
      diffs = [];
      const bValues = base.styleOf(table, bStyle);
      const hValues = head.styleOf(table, hStyle);
      const hColumn = new Map(
        head[table].props.map((prop, column) => [prop, column]),
      );
      const legacyBox =
        isLegacyBox(bValues[base[table].props.indexOf('display')]) ||
        isLegacyBox(hValues[hColumn.get('display')]);
      base[table].props.forEach((prop, column) => {
        if (LOGICAL_ALIAS.test(prop) || DERIVED.has(prop)) return;
        if (LEGACY_BOX.has(prop) && !legacyBox) return;
        const from = bValues[column];
        const to = hValues[hColumn.get(prop)];
        if (
          from !== to &&
          comparable(prop, from, base) !== comparable(prop, to ?? '', head)
        )
          diffs.push({ prop, from, to: to ?? '(нет свойства)' });
      });
      styleDiffCache.set(cacheKey, diffs);
    }
    return diffs;
  };

  const record = (b, h, pseudo, diffs, parentInherited) => {
    const inherited = new Set();
    diffs.forEach(({ prop, from, to }) => {
      if (ignore(prop, pseudo)) return;
      const key = `${prop}\u0001${from}\u0001${to}`;
      if (INHERITED.has(prop)) {
        inherited.add(key);
        if (parentInherited.has(key)) {
          result.inherited += 1;
          return;
        }
      }
      const entry = { base: b, head: h, pseudo, prop, from, to };
      if (pseudo && USED_VALUE_PROPS.has(prop)) result.geometry.push(entry);
      else result.style.push(entry);
    });
    return inherited;
  };

  const visit = (bIndex, hIndex, parentInherited, parentB, parentH) => {
    let b = bIndex;
    let h = hIndex;
    // Обёртка: у одной стороны единственный ребёнок с тем же тегом, и его дети
    // совпадают с детьми другой стороны.
    if (!sameTags(b, h)) {
      const [onlyHead] = head.children[h];
      const [onlyBase] = base.children[b];
      if (
        head.children[h].length === 1 &&
        head.elements[onlyHead].tag === base.elements[b].tag &&
        sameTags(b, onlyHead)
      ) {
        result.structure.push({
          kind: 'wrapper-added',
          head: h,
          parentBase: parentB,
          parentHead: parentH,
        });
        h = onlyHead;
      } else if (
        base.children[b].length === 1 &&
        base.elements[onlyBase].tag === head.elements[h].tag &&
        sameTags(onlyBase, h)
      ) {
        result.structure.push({
          kind: 'wrapper-removed',
          base: b,
          parentBase: parentB,
          parentHead: parentH,
        });
        b = onlyBase;
      }
    }
    result.pairs.push([b, h]);
    const bElement = base.elements[b];
    const hElement = head.elements[h];
    const inherited = record(
      b,
      h,
      '',
      styleDiff('element', bElement.style, hElement.style),
      parentInherited,
    );
    const bPseudo = bElement.pseudo ?? {};
    const hPseudo = hElement.pseudo ?? {};
    new Set([...Object.keys(bPseudo), ...Object.keys(hPseudo)]).forEach(
      (pseudo) => {
        if (pseudo in bPseudo && pseudo in hPseudo)
          record(
            b,
            h,
            pseudo,
            styleDiff('pseudo', bPseudo[pseudo], hPseudo[pseudo]),
            inherited,
          );
        else if (!ignore('content', pseudo))
          result.style.push({
            base: b,
            head: h,
            pseudo,
            prop: '(псевдоэлемент)',
            from: pseudo in bPseudo ? 'есть' : 'нет',
            to: pseudo in hPseudo ? 'есть' : 'нет',
          });
      },
    );
    const bBox = base.boxSizing?.[b];
    const hBox = head.boxSizing?.[h];
    if (bBox && hBox && bBox !== hBox && !ignore(BOX_SIZING_NO_RESET, ''))
      result.style.push({
        base: b,
        head: h,
        pseudo: '',
        prop: BOX_SIZING_NO_RESET,
        from: bBox === 'b' ? 'border-box' : 'content-box',
        to: hBox === 'b' ? 'border-box' : 'content-box',
      });
    if (
      bElement.rect.some(
        (value, i) => Math.abs(value - hElement.rect[i]) > RECT_TOLERANCE,
      )
    )
      result.geometry.push({
        base: b,
        head: h,
        pseudo: '',
        prop: '(x, y, ширина, высота)',
        from: bElement.rect.join(', '),
        to: hElement.rect.join(', '),
      });
    const aligned = alignChildren(
      base.children[b],
      head.children[h],
      baseKey,
      headKey,
    );
    aligned.removed.forEach((kid) =>
      result.structure.push({
        kind: 'removed',
        base: kid,
        parentBase: b,
        parentHead: h,
      }),
    );
    aligned.added.forEach((kid) =>
      result.structure.push({
        kind: 'added',
        head: kid,
        parentBase: b,
        parentHead: h,
      }),
    );
    aligned.pairs.forEach(([bKid, hKid]) => visit(bKid, hKid, inherited, b, h));
  };
  visit(0, 0, new Set(), -1, -1);
  return result;
}
