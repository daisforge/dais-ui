import { getCustomScrollbar } from '@ui-kit/mixins';
import React, { type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { createGlobalStyle, ServerStyleSheet } from 'styled-components';
import { describe, expect, it } from 'vitest';

import {
  compatible_typo_theme,
  sdds_finai__dark,
  sdds_finai__light,
  sdds_finai_beta_core__dark,
  sdds_finai_beta_core__light,
  sdds_finai_high_contrast__dark,
  sdds_finai_high_contrast__light,
  standard_typo_theme,
} from '../themes';
import { testGlobalPopoverStylesMixin } from './DefaultGlobalStyle';
import {
  compatibleTypoCss,
  globalScrollbarCss,
  popoverCss,
  standardTypoCss,
} from './globalStyleCss';
import {
  generateNotificationViewStyles,
  notificationViewCss,
} from './notificationClassNames';

/*
 * Прежние глобальные стили собирал createGlobalStyle. Новая строка должна
 * дать тот же CSS после styled-components (stylis разворачивает вложенность и
 * сжимает пробелы одинаково для обеих версий) и уже быть плоской: браузер
 * читает её без stylis.
 */
const renderedCss = (Global: ComponentType) => {
  const sheet = new ServerStyleSheet();
  try {
    renderToString(sheet.collectStyles(<Global />));
    return sheet
      .getStyleTags()
      .replace(/<\/?style[^>]*>/g, '')
      .replace(/data-styled\.g\d+\[id="[^"]+"\]\{content:"[^"]*"\}/g, '')
      .replace(/\/\*!sc\*\//g, '')
      .trim();
  } finally {
    sheet.seal();
  }
};

const viaStyledComponents = (css: string) =>
  renderedCss(createGlobalStyle`${css}`);

/** Вложенное правило — `{` внутри блока, который не at-правило */
const nestedRules = (css: string) => {
  const stack: boolean[] = [];
  const nested: string[] = [];
  let start = 0;
  for (let i = 0; i < css.length; i += 1) {
    if (css[i] === '{') {
      const prelude = css.slice(start, i).trim();
      if (stack.length > 0 && !stack[stack.length - 1]) nested.push(prelude);
      stack.push(prelude.startsWith('@'));
      start = i + 1;
    } else if (css[i] === '}' || css[i] === ';') {
      if (css[i] === '}') stack.pop();
      start = i + 1;
    }
  }
  return nested;
};

const cases = [
  {
    name: 'типографика standard',
    before: createGlobalStyle(standard_typo_theme),
    after: standardTypoCss(),
  },
  {
    name: 'типографика compatible',
    before: createGlobalStyle(compatible_typo_theme),
    after: compatibleTypoCss(),
  },
  ...(['light', 'dark'] as const).map((theme) => ({
    name: `скроллбар ${theme}`,
    before: createGlobalStyle`
      * {
        ${() => getCustomScrollbar({ theme })}
      }
    `,
    after: globalScrollbarCss(theme),
  })),
  {
    name: 'виды уведомлений',
    before: createGlobalStyle`
      * {
        ${() => generateNotificationViewStyles()}
      }
    `,
    after: notificationViewCss('*'),
  },
  {
    name: 'поповер на всю ширину',
    before: createGlobalStyle`
      ${testGlobalPopoverStylesMixin}
    `,
    after: popoverCss,
  },
];

describe('плоский CSS глобальных стилей', () => {
  it.each(cases)(
    '$name: тот же CSS, что у createGlobalStyle',
    ({ before, after }) => {
      const expected = renderedCss(before);
      expect(expected.length).toBeGreaterThan(0);
      expect(viaStyledComponents(after)).toBe(expected);
    },
  );

  it.each(cases)('$name: без вложенных правил и &', ({ after }) => {
    expect(nestedRules(after)).toEqual([]);
    expect(after).not.toContain('&');
  });

  // Темы sdds вставляются как есть: в них только :root и @media
  it.each(
    Object.entries({
      sdds_finai__light,
      sdds_finai__dark,
      sdds_finai_high_contrast__light,
      sdds_finai_high_contrast__dark,
      sdds_finai_beta_core__light,
      sdds_finai_beta_core__dark,
    }).map(([name, theme]) => ({ name, theme })),
  )('$name: без вложенных правил', ({ theme }) => {
    const css = theme.join('');
    expect(nestedRules(css)).toEqual([]);
    expect(viaStyledComponents(css)).toBe(
      renderedCss(createGlobalStyle(theme)),
    );
  });
});
