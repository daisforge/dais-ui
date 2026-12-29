import { preprocessCSS, resolveConfig } from 'vite';
import { describe, expect, it } from 'vitest';

import { postcssUiKitTokens, type Sources } from './postcss-ui-kit-tokens.ts';

const SOURCES: Sources = {
  tokens: {
    textPrimary: 'var(--text-primary, #F3F7FAF5)',
    spacing8x: 'var(--spacing-8x, 1rem)',
    bodyS: {
      fontFamily: 'var(--plasma-typo-body-s-font-family)',
      lineHeight: 'var(--plasma-typo-body-s-line-height)',
    },
    viewContainer: { dark: '--x: 1;', light: '--x: 2;' },
  },
  breakpoints: { m: 960, xl: 1920 },
};

// Тот же путь, что у сборки: конвейер CSS Vite с плагином в css.postcss
const transform = async (css: string, file = '/src/A.module.css') => {
  const config = await resolveConfig(
    {
      configFile: false,
      logLevel: 'silent',
      css: { postcss: { plugins: [postcssUiKitTokens(SOURCES)] } },
    },
    'build',
  );
  return preprocessCSS(css, file, config);
};

describe('postcssUiKitTokens', () => {
  it('подставляет токены, типографику и брейкпоинты в CSS-модуле', async () => {
    const { code, modules } = await transform(`.title {
  color: token(textPrimary);
  margin: calc(100% - token(spacing8x));
  typography: token(bodyS);
  max-width: calc(breakP(xl) - 32px);
}
@media (max-width: breakP(m)) {
  .title { margin: 0; }
}`);

    expect(code).toContain('color: var(--text-primary, #F3F7FAF5);');
    expect(code).toContain('margin: calc(100% - var(--spacing-8x, 1rem));');
    expect(code).toContain(
      'font-family: var(--plasma-typo-body-s-font-family);\n  line-height: var(--plasma-typo-body-s-line-height);',
    );
    expect(code).not.toContain('typography');
    expect(code).toContain('max-width: calc(1920px - 32px);');
    expect(code).toContain('@media (max-width: 960px)');
    expect(Object.keys(modules ?? {})).toEqual(['title']);
  });

  it('работает и в обычном CSS', async () => {
    const { code } = await transform(
      'a { color: token(textPrimary); }',
      '/a.css',
    );
    expect(code).toBe('a { color: var(--text-primary, #F3F7FAF5); }');
  });

  it.each([
    ['color: token(nope)', 'token(nope): такого токена нет в @ui-kit/tokens'],
    [
      'color: token(bodyS)',
      'token(bodyS): типографика, пишите typography: token(bodyS)',
    ],
    ['color: token(viewContainer)', 'token(viewContainer): токен не строка'],
    ['typography: token(spacing8x)', 'token(spacing8x) — не токен типографики'],
    [
      'typography: token(viewContainer)',
      'token(viewContainer) — не токен типографики',
    ],
    ['typography: bodyS', 'typography: ожидается token(<токен типографики>)'],
    ['max-width: breakP(xxl)', 'breakP(xxl): такого брейкпоинта нет — m, xl'],
  ])('ошибка сборки на «%s»', async (declaration, message) => {
    await expect(transform(`.a { ${declaration}; }`)).rejects.toThrow(message);
  });

  it('ошибка сборки на неизвестном брейкпоинте в @media', async () => {
    await expect(
      transform('@media (min-width: breakP(mobile)) { .a { margin: 0; } }'),
    ).rejects.toThrow('breakP(mobile): такого брейкпоинта нет');
  });
});
