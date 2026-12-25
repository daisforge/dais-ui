import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import * as uiTokens from '@ui-kit/tokens';
import React from 'react';
import styled, {
  type DefaultTheme,
  type Interpolation,
  type ThemeProps,
} from 'styled-components';
import { afterEach, describe, expect, it } from 'vitest';

import { fullScreenStyles, scrollbarStyles } from './styles';
import { tableCanvasUtilityClassNames as cls } from './utilityClassNames';

afterEach(cleanup);

/** Правила: селектор → свойство → значение */
type Rules = Record<string, Record<string, string>>;

/**
 * Разница в пробелах и переносах между stylis, prettier и исходником не
 * важна. Пробел после `)` остаётся: он разделяет значения
 */
const normalize = (value: string) =>
  value
    .replace(/\s+/g, ' ')
    .replace(/\s*([(,/:>])\s*/g, '$1')
    .replace(/\s+\)/g, ')')
    .trim();

/** Делит по разделителю верхнего уровня — не внутри скобок */
const splitTopLevel = (text: string, separator: string) => {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
    else if (char === separator && depth === 0) {
      parts.push(text.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(text.slice(start));
  return parts.map((part) => part.trim()).filter(Boolean);
};

const VENDOR_RE = /^-(?:webkit|moz|ms)-/;

/**
 * Разбор самых вложенных блоков: правила классов в модуле контейнера плоские,
 * а вложенные правила контейнера отсеивает фильтр по классу. Свойство с
 * вендорным префиксом рядом с тем же свойством без него пропускается: такие
 * stylis в styled-components добавляет сам, а сборка CSS-модулей — нет
 */
const parseCss = (css: string): Rules => {
  const rules: Rules = {};
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, prelude = '', body = ''] of text.matchAll(
    /([^{}]+)\{([^{}]*)\}/g,
  )) {
    const declarations: Record<string, string> = {};
    for (const declaration of splitTopLevel(body, ';')) {
      const colon = declaration.indexOf(':');
      declarations[declaration.slice(0, colon).trim()] = normalize(
        declaration.slice(colon + 1),
      );
    }
    for (const prop of Object.keys(declarations)) {
      if (VENDOR_RE.test(prop) && prop.replace(VENDOR_RE, '') in declarations) {
        delete declarations[prop];
      }
    }
    for (const selector of splitTopLevel(prelude, ',')) {
      const key = normalize(selector);
      rules[key] = { ...rules[key], ...declarations };
    }
  }
  return rules;
};

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

/** Правила сгенерированного класса sc, переименованного в класс модуля */
const mixinRules = (
  mixin: Interpolation<ThemeProps<DefaultTheme>>,
  className: string,
) => {
  const Probe = styled.div`
    ${mixin}
  `;
  const { container } = render(<Probe />);
  const scClass = container.firstElementChild?.classList.item(1);
  if (!scClass) throw new Error('Нет класса styled-components');

  const rules = Object.fromEntries(
    Object.entries(parseCss(getInjectedCss()))
      .filter(([selector]) => selector.includes(`.${scClass}`))
      .map(([selector, declarations]) => [
        selector.split(`.${scClass}`).join(`.${className}`),
        declarations,
      ]),
  );
  if (Object.keys(rules).length === 0) throw new Error('Миксин не дал правил');
  return rules;
};

const tokenValues: Readonly<Record<string, unknown>> = uiTokens;

// Импорт CSS-модуля в тестах подменён, поэтому исходник читается с диска.
// token(name) раскрывается так же, как в плагине сборки
const moduleSource = readFileSync(
  join(import.meta.dirname, 'TableCanvasContainer.module.css'),
  'utf8',
);
const moduleRules = parseCss(
  moduleSource
    .replace(/token\((\w+)\)/g, (_call, name: string) => {
      const tokenValue = tokenValues[name];
      if (typeof tokenValue !== 'string') throw new Error(`Нет токена ${name}`);
      return tokenValue;
    })
    .replace(/:global\(([^()]*)\)/g, '$1'),
);

/** Правила модуля, в которых есть класс className */
const classRules = (className: string) =>
  Object.fromEntries(
    Object.entries(moduleRules).filter(([selector]) =>
      new RegExp(`\\.${className}(?![\\w-])`).test(selector),
    ),
  );

describe('tableCanvasUtilityClassNames', () => {
  it('каждый класс объявлен в TableCanvasContainer.module.css', () => {
    for (const name of Object.values(cls)) {
      expect(moduleSource).toContain(`.${name}`);
    }
  });

  it('scrollbar совпадает со scrollbarStyles', () => {
    expect(classRules(cls.scrollbar)).toEqual(
      mixinRules(scrollbarStyles, cls.scrollbar),
    );
  });

  it('fullScreen совпадает с fullScreenStyles', () => {
    expect(classRules(cls.fullScreen)).toEqual(
      mixinRules(fullScreenStyles, cls.fullScreen),
    );
  });
});
