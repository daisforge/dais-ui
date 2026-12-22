import {
  borderRadiusXxs,
  onDarkSurfaceSolidTertiary,
  onDarkSurfaceSolidTertiaryHover,
  surfaceSolidTertiary,
  surfaceSolidTertiaryHover,
} from '@ui-kit/tokens';

import { compatible_typo_theme, standard_typo_theme } from '../themes';
import { TOOLTIP_FULL_WIDTH_CLASS } from './tooltipClassNames';

/*
 * Плоские строки CSS для GlobalStyle и его соседей. Раньше те же правила
 * собирал createGlobalStyle; совпадение с прежним выводом сверяет
 * globalStyleCss.test.tsx, прогоняя обе версии через styled-components.
 */

/*
 * Разворачивает результат `css` из styled-components так же, как
 * createGlobalStyle: массивы — подряд, функции — вызов с пропсами, пустые
 * значения пропускаются. Объектов в типографике нет — их сверяет тест.
 */
const interpolationToCss = (value: unknown): string => {
  if (typeof value === 'string' || typeof value === 'number') return `${value}`;
  if (Array.isArray(value)) return value.map(interpolationToCss).join('');
  if (typeof value === 'function') return interpolationToCss(value({}));
  return '';
};

/** Индекс после `}`, закрывающей блок, который открыт перед `from` */
const blockEnd = (css: string, from: number) => {
  let depth = 1;
  let index = from;
  while (depth > 0 && index < css.length) {
    if (css[index] === '{') depth += 1;
    else if (css[index] === '}') depth -= 1;
    index += 1;
  }
  return index;
};

/*
 * Поднимает at-правила, вложенные в правило, наверх, как stylis:
 * `S { a; @media M { b } }` → `S { a } @media M { S { b } }`. Вложенных
 * правил с селекторами в наших строках нет — это сверяет тест.
 */
const hoistNestedAtRules = (css: string): string => {
  const rules: string[] = [];
  let index = 0;
  for (
    let open = css.indexOf('{');
    open !== -1;
    open = css.indexOf('{', index)
  ) {
    const selector = css.slice(index, open).trim();
    const end = blockEnd(css, open + 1);
    const body = css.slice(open + 1, end - 1);
    index = end;

    if (selector.startsWith('@')) {
      rules.push(`${selector} {${body}}`);
      continue;
    }

    const own: string[] = [];
    const hoisted: string[] = [];
    let cursor = 0;
    for (
      let inner = body.indexOf('{');
      inner !== -1;
      inner = body.indexOf('{', cursor)
    ) {
      const segment = body.slice(cursor, inner);
      const cut = Math.max(segment.lastIndexOf(';'), segment.lastIndexOf('}'));
      own.push(segment.slice(0, cut + 1));
      const innerEnd = blockEnd(body, inner + 1);
      hoisted.push(
        `${segment.slice(cut + 1).trim()} {\n${selector} {${body.slice(inner + 1, innerEnd - 1)}}\n}`,
      );
      cursor = innerEnd;
    }
    own.push(body.slice(cursor));
    rules.push(`${selector} {${own.join('')}}`, ...hoisted);
  }
  return rules.join('\n');
};

/*
 * Типографика plasma-typo — функция пропсов deviceScale и breakWord. Без
 * пропсов, как её вызывал createGlobalStyle, она даёт `:root` с вложенными
 * `@media` — их поднимает hoistNestedAtRules.
 */
export const standardTypoCss = (): string =>
  hoistNestedAtRules(interpolationToCss(standard_typo_theme({})));

/** Объект `{ ':root': { '--переменная': 'значение' } }` в текст CSS */
export const compatibleTypoCss = (): string =>
  Object.entries(compatible_typo_theme)
    .map(
      ([selector, declarations]) =>
        `${selector} {\n${Object.entries(declarations)
          .map(([property, value]) => `  ${property}: ${String(value)};`)
          .join('\n')}\n}`,
    )
    .join('\n');

/**
 * Скроллбар всех элементов — вывод `* { getCustomScrollbar({ theme }) }` с
 * параметрами по умолчанию. `*[class]` повторяет усиление специфичности
 * миксина.
 */
export const globalScrollbarCss = (theme: 'light' | 'dark'): string => {
  const thumb =
    theme === 'light' ? surfaceSolidTertiary : onDarkSurfaceSolidTertiary;
  const thumbHover =
    theme === 'light'
      ? surfaceSolidTertiaryHover
      : onDarkSurfaceSolidTertiaryHover;
  const borderRadius = `calc(${borderRadiusXxs}/1)`;

  return `
@supports (scrollbar-width: thin) and (not selector(::-webkit-scrollbar)) {
  * {
    scrollbar-width: thin;
    scrollbar-color: ${thumb} transparent;
  }
}

*[class]::-webkit-scrollbar,
*::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

*[class]::-webkit-scrollbar-track,
*::-webkit-scrollbar-track {
  background: transparent;
  border-radius: ${borderRadius};
  margin-block: 6px;
}

*[class]::-webkit-scrollbar-track:hover,
*::-webkit-scrollbar-track:hover {
  background: transparent;
  border-radius: ${borderRadius};
  margin-block: 6px;
}

*[class]::-webkit-scrollbar-thumb,
*::-webkit-scrollbar-thumb {
  background: ${thumb};
  transition: background 0.2s ease;
  background-clip: padding-box;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
}

*[class]::-webkit-scrollbar-thumb:hover,
*::-webkit-scrollbar-thumb:hover {
  transition: background 0.2s ease;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  background: ${thumbHover};
  background-clip: padding-box;
}
`;
};

// FIXME: ожидаем переработки компонента Tooltip от атомарной библиотеки:
// иначе до popover-wrapper не добраться
export const popoverCss = `
.popover-wrapper:has(> .${TOOLTIP_FULL_WIDTH_CLASS}) {
  width: 100%;
}
`;
