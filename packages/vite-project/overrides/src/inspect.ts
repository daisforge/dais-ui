import type { OverrideCheck } from './kit';

/** Таблица стилей документа в порядке каскада */
export type SheetInfo = {
  /**
   * `sc` — тег styled-components, `static` — CSS-файл сборки (`<link>`),
   * `style` — прочие `<style>`, например глобальные темы библиотеки
   */
  kind: 'sc' | 'static' | 'style';
  /** Имя файла или атрибуты тега */
  label: string;
  rules: number;
};

/** Правило, которое задаёт замеряемое свойство элементу */
export type MatchedRule = {
  /** Номер таблицы в `sheets()` */
  sheet: number;
  /** Обёртки правила: `@media …`, `@supports …` */
  context: string;
  selector: string;
  /** Свойство, которым правило задаёт замеряемое: оно само или сокращение */
  property: string;
  value: string;
  important: boolean;
};

export type Measurement =
  { found: false } | { found: true; actual: string; matched: MatchedRule[] };

const rulesOf = (sheet: CSSStyleSheet): CSSRule[] => {
  try {
    return Array.from(sheet.cssRules);
  } catch {
    // таблица с другого origin: её правила недоступны
    return [];
  }
};

export const sheets = (): SheetInfo[] =>
  Array.from(document.styleSheets).map((sheet) => {
    const node = sheet.ownerNode;
    const rules = rulesOf(sheet).length;
    if (node instanceof HTMLLinkElement)
      return {
        kind: 'static',
        label: new URL(node.href).pathname.split('/').pop() ?? node.href,
        rules,
      };
    if (!(node instanceof HTMLStyleElement))
      return { kind: 'style', label: String(node), rules };
    const label = node
      .getAttributeNames()
      .map((name) => `${name}="${node.getAttribute(name)}"`)
      .join(' ');
    return {
      kind: node.hasAttribute('data-styled') ? 'sc' : 'style',
      label,
      rules,
    };
  });

/** Делит список селекторов по запятым верхнего уровня */
const splitSelectors = (selectorText: string): string[] => {
  const result: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of selectorText) {
    if (char === '(' || char === '[') depth += 1;
    if (char === ')' || char === ']') depth -= 1;
    if (char === ',' && depth === 0) {
      result.push(current.trim());
      current = '';
    } else current += char;
  }
  result.push(current.trim());
  return result;
};

const PSEUDO_ELEMENT = /::[a-z-]+(\([^)]*\))?$/i;

/**
 * Подходит ли селектор элементу. Для замера псевдоэлемента учитываются только
 * селекторы, которые им заканчиваются; состояния (`:hover`) проверяет сам
 * браузер — курсор к этому моменту уже наведён.
 */
const matches = (
  element: Element,
  selector: string,
  pseudo: string | undefined,
): boolean => {
  const own = selector.match(PSEUDO_ELEMENT)?.[0];
  if ((own ?? '') !== (pseudo ?? '')) return false;
  const base = own ? selector.slice(0, -own.length) || '*' : selector;
  try {
    return element.matches(base);
  } catch {
    return false;
  }
};

/**
 * Свойства, которыми правило может задать замеряемое: само свойство, его
 * логическая пара и сокращения (`padding-left` — `padding-inline-start`,
 * `padding-inline`, `padding`). Сокращение с `var()` CSSOM по длинным
 * свойствам не раскладывает, поэтому оно проверяется по своему имени.
 */
const sourcesOf = (property: string): string[] => {
  if (property.startsWith('--')) return [property];
  const logical = property
    .replace(/-left$/, '-inline-start')
    .replace(/-right$/, '-inline-end')
    .replace(/-top$/, '-block-start')
    .replace(/-bottom$/, '-block-end');
  const names = new Set<string>();
  [property, logical].forEach((name) => {
    for (let rest = name; rest; rest = rest.replace(/-?[^-]*$/, ''))
      names.add(rest);
  });
  return [...names];
};

/** Условие обёртки правила выполнено: `@media`, `@supports` */
const applies = (rule: CSSRule): boolean => {
  if (rule instanceof CSSMediaRule)
    return window.matchMedia(rule.conditionText).matches;
  if (rule instanceof CSSSupportsRule) return CSS.supports(rule.conditionText);
  return true;
};

const collect = (
  rules: CSSRule[],
  sheet: number,
  context: string,
  element: Element,
  check: OverrideCheck,
  result: MatchedRule[],
) => {
  rules.filter(applies).forEach((rule) => {
    if (rule instanceof CSSStyleRule) {
      const property = sourcesOf(check.property).find((name) =>
        rule.style.getPropertyValue(name),
      );
      if (property)
        splitSelectors(rule.selectorText)
          .filter((selector) => matches(element, selector, check.pseudo))
          .forEach((selector) =>
            result.push({
              sheet,
              context,
              selector,
              property,
              value: rule.style.getPropertyValue(property),
              important: rule.style.getPropertyPriority(property) !== '',
            }),
          );
    }
    if (rule instanceof CSSGroupingRule) {
      const prefix =
        rule instanceof CSSStyleRule
          ? ''
          : `${rule.cssText.slice(0, rule.cssText.indexOf('{')).trim()} `;
      collect(
        Array.from(rule.cssRules),
        sheet,
        context + prefix,
        element,
        check,
        result,
      );
    }
  });
};

/**
 * Вычисленное значение и правила, которые за него спорят, — то же, что
 * показывает панель Styles в DevTools. Нужны, чтобы красный замер объяснял
 * себя: видно, какое правило из какой таблицы победило.
 */
export const measure = (check: OverrideCheck): Measurement => {
  const element = document.querySelector(check.target);
  if (!element) return { found: false };
  const matched: MatchedRule[] = [];
  Array.from(document.styleSheets).forEach((sheet, index) =>
    collect(rulesOf(sheet), index, '', element, check, matched),
  );
  return {
    found: true,
    actual: getComputedStyle(element, check.pseudo)
      .getPropertyValue(check.property)
      .trim(),
    matched,
  };
};
