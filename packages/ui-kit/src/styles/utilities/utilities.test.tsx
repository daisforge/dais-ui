import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import { BlockGradientScrollMixin } from '@ui-kit/mixins/blockGradientScroll';
import {
  getCustomScrollbar,
  getDefaultScrollbar,
} from '@ui-kit/mixins/scrollbar';
import { tourPulseMixin } from '@ui-kit/mixins/tourPulse';
import * as uiTokens from '@ui-kit/tokens';
import { truncateTextCss, visuallyHiddenCss } from '@ui-kit/utils/styles';
import React from 'react';
import styled, {
  type DefaultTheme,
  type Interpolation,
  type ThemeProps,
} from 'styled-components';
import { afterEach, describe, expect, it } from 'vitest';

import { cls } from './classNames';
import { utilityClassNames } from './index';

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute('data-theme');
});

/** Правила: `<at-правило> | <селектор>` → свойство → значение */
type Rules = Record<string, Record<string, string>>;

/** Разделитель at-правила и селектора в ключе правила */
const CONTEXT_SEPARATOR = ' | ';

/**
 * Разница в пробелах и переносах между stylis, prettier и исходником не
 * важна. Пробел после `)` остаётся: он разделяет значения (`rgb(…) 0%`)
 */
const normalize = (value: string) =>
  value
    .replace(/\s+/g, ' ')
    .replace(/\s*([(,/:>])\s*/g, '$1')
    .replace(/\s+\)/g, ')')
    .trim();

/** Делит по запятым верхнего уровня — не внутри скобок */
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

/**
 * Плоский разбор CSS: вложенными бывают только at-правила. Одинаковые
 * селекторы сливаются, позднее объявление перекрывает раннее — как в каскаде
 * при равной специфичности.
 */
const parseCss = (css: string): Rules => {
  const rules: Rules = {};
  const walk = (body: string, context: string) => {
    let position = 0;
    for (;;) {
      const open = body.indexOf('{', position);
      if (open === -1) return;
      let depth = 1;
      let close = open + 1;
      for (; depth > 0; close += 1) {
        if (body[close] === '{') depth += 1;
        else if (body[close] === '}') depth -= 1;
      }
      const prelude = body.slice(position, open).trim();
      const inner = body.slice(open + 1, close - 1);
      if (prelude.startsWith('@')) {
        walk(inner, normalize(prelude));
      } else {
        for (const selector of splitTopLevel(prelude, ',')) {
          const key = context
            ? `${context}${CONTEXT_SEPARATOR}${normalize(selector)}`
            : normalize(selector);
          const declarations = rules[key] ?? {};
          for (const declaration of splitTopLevel(inner, ';')) {
            const colon = declaration.indexOf(':');
            declarations[declaration.slice(0, colon).trim()] = normalize(
              declaration.slice(colon + 1),
            );
          }
          rules[key] = declarations;
        }
      }
      position = close;
    }
  };
  walk(css.replace(/\/\*[\s\S]*?\*\//g, ''), '');
  return rules;
};

/**
 * Подставляет в `var(--имя, запасное)` значение из `values` или запасное.
 * Так сравнивается класс с переменной, заданной на элементе, и миксин с
 * параметром
 */
const resolveVars = (
  value: string,
  prefix: string,
  values: Record<string, string>,
): string => {
  const start = value.indexOf(`var(${prefix}`);
  if (start === -1) return value;
  let depth = 0;
  let end = start + 'var'.length;
  for (; end < value.length; end += 1) {
    if (value[end] === '(') depth += 1;
    else if (value[end] === ')') {
      depth -= 1;
      if (depth === 0) break;
    }
  }
  const [name = '', ...fallback] = splitTopLevel(
    value.slice(start + 'var('.length, end),
    ',',
  );
  const resolved = values[name] ?? fallback.join(',');
  return resolveVars(
    value.slice(0, start) + resolved + value.slice(end + 1),
    prefix,
    values,
  );
};

const mapRules = (rules: Rules, map: (value: string) => string): Rules =>
  Object.fromEntries(
    Object.entries(rules).map(([key, declarations]) => [
      key,
      Object.fromEntries(
        Object.entries(declarations).map(([prop, value]) => [prop, map(value)]),
      ),
    ]),
  );

/** Правила @keyframes, на которые ссылаются animation и animation-name */
const withKeyframes = (selected: Rules, all: Rules): Rules => {
  const names = Object.values(selected).flatMap((declarations) =>
    [declarations['animation'], declarations['animation-name']]
      .filter((value) => value !== undefined)
      .map((value) => value.split(' ')[0] ?? ''),
  );
  const keyframes = Object.entries(all)
    .filter(([key]) =>
      names.some((name) =>
        key.startsWith(`@keyframes ${name}${CONTEXT_SEPARATOR}`),
      ),
    )
    .map(([key, declarations]) => [
      // Имена кадров у sc и CSS-модуля разные, сравнивается содержимое
      key.replace(/^@keyframes \S+/, '@keyframes KF'),
      declarations,
    ]);
  const renamed = mapRules(selected, (value) =>
    names.reduce((result, name) => result.split(name).join('KF'), value),
  );
  return { ...renamed, ...Object.fromEntries(keyframes) };
};

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

const VENDOR_RE = /^-(?:webkit|moz|ms)-/;

/** Разбивает условие @supports по `or` верхнего уровня */
const splitSupportsOr = (condition: string) => {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < condition.length; index += 1) {
    if (condition[index] === '(') depth += 1;
    else if (condition[index] === ')') depth -= 1;
    else if (depth === 0 && condition.startsWith('or(', index)) {
      parts.push(condition.slice(start, index));
      start = index + 'or'.length;
    }
  }
  parts.push(condition.slice(start));
  return parts.map((part) => part.trim());
};

/**
 * Убирает вендорные префиксы, которые stylis в styled-components добавляет
 * сам: свойство с префиксом рядом с тем же свойством без него и варианты
 * условия @supports с префиксом. Сборка CSS-модулей префиксы не добавляет.
 * Свойства, у которых нет версии без префикса (-webkit-line-clamp), остаются
 */
const withoutAutoprefix = (rules: Rules): Rules =>
  Object.fromEntries(
    Object.entries(rules).map(([key, declarations]) => [
      key.replace(/^@supports(.*?)(?= \| )/, (_match, condition: string) => {
        const plain = splitSupportsOr(condition).filter(
          (part) => !VENDOR_RE.test(part.slice(1)),
        );
        return `@supports${plain.join(' or')}`;
      }),
      Object.fromEntries(
        Object.entries(declarations).filter(
          ([prop]) =>
            !VENDOR_RE.test(prop) ||
            !(prop.replace(VENDOR_RE, '') in declarations),
        ),
      ),
    ]),
  );

/** Есть ли в селекторе класс name целиком, а не как начало другого имени */
const hasClass = (selector: string, name: string) =>
  new RegExp(`\\.${name}(?![\\w-])`).test(selector);

/**
 * Вывод миксина: правила сгенерированного класса sc, переименованного в
 * класс модуля, и его кадры
 */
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

  const all = parseCss(getInjectedCss());
  const own = Object.fromEntries(
    Object.entries(all)
      .filter(([key]) => key.includes(`.${scClass}`))
      .map(([key, declarations]) => [
        key.split(`.${scClass}`).join(`.${className}`),
        declarations,
      ]),
  );
  if (Object.keys(own).length === 0) throw new Error('Миксин не дал правил');
  return withKeyframes(withoutAutoprefix(own), all);
};

const tokenValues: Readonly<Record<string, unknown>> = uiTokens;

/** token(name) — так же, как подставляет плагин сборки */
const expandTokens = (css: string) =>
  css.replace(/token\((\w+)\)/g, (_call, name: string) => {
    const tokenValue = tokenValues[name];
    if (typeof tokenValue !== 'string') throw new Error(`Нет токена ${name}`);
    return tokenValue;
  });

// Импорт CSS-модуля в тестах подменён, поэтому исходник читается с диска
const moduleSource = readFileSync(
  join(import.meta.dirname, 'utilities.module.css'),
  'utf8',
);
const moduleRules = parseCss(
  expandTokens(moduleSource).replace(/:global\(([^()]*)\)/g, '$1'),
);

/** Префикс тёмных тем в правилах градиента */
const DARK_THEME_RE = /^:where\(:root\[data-theme='dark'\][^)]*\) /;

/**
 * Правила класса, которые действуют на элемент с `className` и модификаторами
 * `modifiers` (в теме `theme`), слитые в правила самого класса — как их
 * сложит каскад: модификаторы и тёмная тема идут в исходнике позже базы
 */
const classRules = (
  className: string,
  { modifiers = [], dark = false }: { modifiers?: string[]; dark?: boolean },
) => {
  const allModifiers = Object.values(cls).filter((name) =>
    name.startsWith(`${className}--`),
  );
  const merged: Rules = {};
  for (const [key, declarations] of Object.entries(moduleRules)) {
    const [selector = '', context] = key.split(CONTEXT_SEPARATOR).reverse();
    if (!hasClass(selector, className)) continue;
    if (DARK_THEME_RE.test(selector) && !dark) continue;
    const used = allModifiers.filter((name) => hasClass(selector, name));
    if (used.some((name) => !modifiers.includes(name))) continue;

    const base = used
      .reduce((result, name) => result.split(`.${name}`).join(''), selector)
      .replace(DARK_THEME_RE, '');
    const baseKey = context ? `${context}${CONTEXT_SEPARATOR}${base}` : base;
    merged[baseKey] = { ...merged[baseKey], ...declarations };
  }
  if (Object.keys(merged).length === 0) {
    throw new Error(`Нет правил класса ${className}`);
  }
  return withKeyframes(merged, moduleRules);
};

/** Подставляет переменные класса: заданные значения или запасные */
const withVars = (
  rules: Rules,
  prefix: string,
  values: Record<string, string> = {},
) => mapRules(rules, (value) => resolveVars(value, prefix, values));

describe('utilityClassNames', () => {
  it('совпадает со списком классов и не теряет объект CSS-модуля', () => {
    expect(utilityClassNames).toEqual(cls);
  });

  it('каждый класс объявлен в utilities.module.css', () => {
    for (const name of Object.values(cls)) {
      expect(moduleSource).toContain(`.${name}`);
    }
  });
});

describe('класс scrollbar совпадает с getCustomScrollbar', () => {
  const prefix = '--df-scrollbar-';

  it('без параметров — как getDefaultScrollbar() и getCustomScrollbar()', () => {
    const expected = classRules(cls.scrollbar, {});
    expect(withVars(expected, prefix)).toEqual(
      mixinRules(getDefaultScrollbar(), cls.scrollbar),
    );
    expect(withVars(expected, prefix)).toEqual(
      mixinRules(getCustomScrollbar(), cls.scrollbar),
    );
  });

  it('модификатор scrollbarDark — как theme: dark', () => {
    expect(
      withVars(
        classRules(cls.scrollbar, { modifiers: [cls.scrollbarDark] }),
        prefix,
      ),
    ).toEqual(mixinRules(getCustomScrollbar({ theme: 'dark' }), cls.scrollbar));
  });

  it('переменные --df-scrollbar-* — как параметры миксина', () => {
    expect(
      withVars(classRules(cls.scrollbar, {}), prefix, {
        '--df-scrollbar-width': '6px',
        '--df-scrollbar-height': '7px',
        '--df-scrollbar-border-radius': '3px',
        '--df-scrollbar-firefox-width': 'auto',
        '--df-scrollbar-thumb-color': 'red',
        '--df-scrollbar-thumb-color-hover': 'blue',
        '--df-scrollbar-track-color': 'green',
        '--df-scrollbar-track-color-hover': 'black',
      }),
    ).toEqual(
      mixinRules(
        getCustomScrollbar({
          width: '6px',
          height: '7px',
          borderRadius: '3px',
          isThin: false,
          thumbColor: 'red',
          thumbColorHover: 'blue',
          trackColor: 'green',
          trackColorHover: 'black',
        }),
        cls.scrollbar,
      ),
    );
  });
});

describe('класс blockGradientScroll совпадает с BlockGradientScrollMixin', () => {
  const prefix = '--block-gradient-';

  /**
   * Миксин задаёт анимации fill-mode both, класс — нет (последний кадр
   * совпадает с базовым стилем, см. utilities.module.css). Других различий нет
   */
  const withoutFillMode = (rules: Rules) =>
    mapRules(rules, (value) => value.replace(/^KF linear both$/, 'KF linear'));

  const mixin = (...args: Parameters<typeof BlockGradientScrollMixin>) =>
    withVars(
      withoutFillMode(
        mixinRules(BlockGradientScrollMixin(...args), cls.blockGradientScroll),
      ),
      prefix,
    );

  it.each([
    ['white', false],
    ['gray', false],
    ['white', true],
    ['gray', true],
  ] as const)('variant %s, тёмная тема: %s', (variant, dark) => {
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    const modifiers = variant === 'gray' ? [cls.blockGradientScrollGray] : [];

    expect(
      withVars(
        classRules(cls.blockGradientScroll, { modifiers, dark }),
        prefix,
      ),
    ).toEqual(mixin({ variant }));
  });

  it('переменные --block-gradient-* — как padding миксина', () => {
    expect(
      withVars(classRules(cls.blockGradientScroll, {}), prefix, {
        '--block-gradient-top': '1px',
        '--block-gradient-right': '2px',
        '--block-gradient-bottom': '3px',
        '--block-gradient-left': '4px',
      }),
    ).toEqual(mixin({ padding: { top: 1, right: 2, bottom: 3, left: 4 } }));
  });
});

describe('класс tourPulse совпадает с tourPulseMixin', () => {
  const prefix = '--df-tour-pulse-';

  it('без параметров', () => {
    // Цвет по умолчанию в миксине вписан руками — та же переменная токена,
    // но с другим запасным значением. Класс берёт токен целиком
    const handWritten = normalize(
      'var(--on-light-outline-accent-minor, rgb(82, 186, 255))',
    );
    expect(uiTokens.onLightOutlineAccentMinor).toMatch(
      /^var\(--on-light-outline-accent-minor,/,
    );

    expect(withVars(classRules(cls.tourPulse, {}), prefix)).toEqual(
      mapRules(mixinRules(tourPulseMixin(), cls.tourPulse), (value) =>
        value === handWritten
          ? normalize(uiTokens.onLightOutlineAccentMinor)
          : value,
      ),
    );
  });

  it('переменные --df-tour-pulse-* — как параметры миксина', () => {
    expect(
      withVars(classRules(cls.tourPulse, {}), prefix, {
        '--df-tour-pulse-background-color': 'white',
        '--df-tour-pulse-border-color': 'red',
        '--df-tour-pulse-border-color-fade': 'pink',
        '--df-tour-pulse-shadow-color': 'blue',
        '--df-tour-pulse-shadow-color-fade': 'navy',
        '--df-tour-pulse-inset': '-8px',
        '--df-tour-pulse-border-radius': '4px',
        '--df-tour-pulse-duration': '2s',
        '--df-tour-pulse-timing-function': 'linear',
        '--df-tour-pulse-iteration-count': '3',
      }),
    ).toEqual(
      mixinRules(
        tourPulseMixin({
          backgroundColor: 'white',
          borderColor: 'red',
          borderColorFade: 'pink',
          shadowColor: 'blue',
          shadowColorFade: 'navy',
          inset: '-8px',
          borderRadius: '4px',
          duration: '2s',
          timingFunction: 'linear',
          iterationCount: 3,
        }),
        cls.tourPulse,
      ),
    );
  });

  it('pointerEventsNone: false — переменная --df-tour-pulse-pointer-events', () => {
    // Миксин без pointerEventsNone не задаёт pointer-events — остаётся auto
    expect(
      mixinRules(tourPulseMixin({ pointerEventsNone: false }), cls.tourPulse)[
        `.${cls.tourPulse}`
      ],
    ).not.toHaveProperty('pointer-events');
    expect(
      withVars(classRules(cls.tourPulse, {}), prefix, {
        '--df-tour-pulse-pointer-events': 'auto',
      })[`.${cls.tourPulse}`],
    ).toHaveProperty('pointer-events', 'auto');
  });
});

describe('классы truncateText совпадают с truncateTextCss', () => {
  it('одна строка', () => {
    expect(classRules(cls.truncateText, {})).toEqual(
      mixinRules(truncateTextCss(), cls.truncateText),
    );
  });

  it.each([
    [2, {}],
    [3, { '--df-truncate-text-lines': '3' }],
  ])('%i строки', (lines, values) => {
    expect(
      withVars(
        classRules(cls.truncateTextLines, {}),
        '--df-truncate-text-',
        values,
      ),
    ).toEqual(mixinRules(truncateTextCss({ lines }), cls.truncateTextLines));
  });
});

describe('класс visuallyHidden совпадает с visuallyHiddenCss', () => {
  it('те же объявления', () => {
    expect(classRules(cls.visuallyHidden, {})).toEqual(
      mixinRules(visuallyHiddenCss, cls.visuallyHidden),
    );
  });
});
