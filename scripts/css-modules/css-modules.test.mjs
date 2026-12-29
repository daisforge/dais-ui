import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import {
  checkColorLiterals,
  checkTokens,
  exportedNames,
  findModules,
  renderTypes,
  run,
  SRC_DIR,
  tokenVarHints,
  typesFileOf,
} from './css-modules.mjs';

const SOURCES = {
  tokens: {
    surfaceSolidCard: 'var(--surface-solid-card, #060A0D)',
    spacing8x: 'var(--spacing-8x, 1rem)',
    bodyS: {
      fontFamily: 'var(--plasma-typo-body-s-font-family)',
      fontSize: 'var(--plasma-typo-body-s-font-size)',
    },
  },
  breakpoints: { m: 960, xl: 1920 },
};
const HINTS = tokenVarHints(SOURCES.tokens);
const check = (css) => checkTokens(css, SOURCES, HINTS);

const tmpDirs = [];
const makeRepo = (files) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'css-modules-test-'));
  tmpDirs.push(root);
  for (const [file, content] of Object.entries(files)) {
    const full = path.join(root, SRC_DIR, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
  return root;
};
afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('tokenVarHints', () => {
  it('подсказывает token() для переменной токена и typography для типографики', () => {
    expect(HINTS.get('--surface-solid-card')).toBe('token(surfaceSolidCard)');
    expect(HINTS.get('--plasma-typo-body-s-font-size')).toBe(
      'typography: token(bodyS)',
    );
    expect(HINTS.has('--unknown')).toBe(false);
  });
});

describe('exportedNames', () => {
  it('возвращает классы, id и @keyframes, но не глобальные классы', () => {
    const css = `
      @keyframes spin { from { opacity: 0; } }
      .root:global(.public) { animation: spin 1s; }
      #anchor { margin: 0; }
      .root { & .inner { padding: 0; } }
    `;
    expect(exportedNames(css)).toEqual(['anchor', 'inner', 'root', 'spin']);
  });

  it('не считает view-transition-name именем модуля — как Vite', () => {
    const css = '.root { view-transition-name: modal_root; }';
    expect(exportedNames(css)).toEqual(['root']);
  });

  it('разбирает token(), typography и breakP() до подстановки', () => {
    const css = `.root {
      color: token(surfaceSolidCard);
      typography: token(bodyS);
      max-width: calc(breakP(xl) - 32px);
    }`;
    expect(exportedNames(css)).toEqual(['root']);
  });

  it('разбирает breakP() и token() в параметрах @media и @container', () => {
    const css = `
      @media (max-width: breakP(m)) { .narrow { margin: 0; } }
      @media (min-width: calc(breakP(l) + 1px)) and (width < breakP(xl)) {
        .wide { margin: 0; }
      }
      @container (min-width: token(spacing8x)) { .inner { margin: 0; } }
    `;
    expect(exportedNames(css)).toEqual(['inner', 'narrow', 'wide']);
  });
});

describe('renderTypes', () => {
  it('пишет объект только для чтения и берёт в кавычки имена с дефисом', () => {
    expect(renderTypes(['root', 'is-open'], 'X.module.css')).toBe(
      '// Классы X.module.css. Файл пишет npm run css-modules:types — не правьте руками\n' +
        'declare const styles: {\n' +
        '  readonly root: string;\n' +
        "  readonly 'is-open': string;\n" +
        '};\n\nexport default styles;\n',
    );
  });
});

describe('checkTokens', () => {
  it('принимает token(), typography и breakP() с известными именами', () => {
    const css = `.a {
      background: token(surfaceSolidCard);
      margin: calc(100% - token(spacing8x));
      typography: token(bodyS);
      max-width: breakP(xl);
      @media (max-width: breakP(m)) { margin: 0; }
    }`;
    expect(check(css)).toEqual([]);
  });

  it('ловит неизвестные имена и не тот вид токена', () => {
    const css = `.a {
      color: token(surfaceSolidCrad);
      margin: token(bodyS);
      typography: token(spacing8x);
      max-width: breakP(xxxl);
    }
    @media (max-width: breakP(mobile)) {}`;
    expect(check(css)).toEqual([
      'строка 2: token(surfaceSolidCrad): такого токена нет в @ui-kit/tokens',
      'строка 3: token(bodyS): типографика, пишите typography: token(bodyS)',
      'строка 4: token(spacing8x) — не токен типографики',
      'строка 5: breakP(xxxl): такого брейкпоинта нет — m, xl',
      'строка 7: breakP(mobile): такого брейкпоинта нет — m, xl',
    ]);
  });

  it('не пускает переменные токенов, вписанные руками', () => {
    const css = `.a {
      background: var(--surface-solid-card, #060a0d);
      font-size: var(--plasma-typo-body-s-font-size);
    }`;
    expect(check(css)).toEqual([
      'строка 2: var(--surface-solid-card, #060a0d) — пишите token(surfaceSolidCard)',
      'строка 3: var(--plasma-typo-body-s-font-size) — пишите typography: token(bodyS)',
    ]);
  });

  it('не трогает свои переменные компонента и комментарии', () => {
    const css = `/* color: token(nope); var(--spacing-8x) */
      .a { max-height: var(--logger-max-height, none); }`;
    expect(check(css)).toEqual([]);
  });
});

describe('checkColorLiterals', () => {
  it('ловит hex и цветовые функции в значениях', () => {
    const css = `.a {
      color: #fff;
      background: rgba(0, 0, 0, 0.5);
    }`;
    expect(checkColorLiterals(css, HINTS)).toEqual([
      'строка 2: color — литерал цвета #fff, используйте токен из @ui-kit/tokens',
      'строка 3: background — литерал цвета rgba(, используйте токен из @ui-kit/tokens',
    ]);
  });

  it('не считает литералом token(), id в селекторе и комментарий', () => {
    const css = `/* color: #fff */
      #anchor:not(:has(.b)) { background: token(surfaceSolidCard); }`;
    expect(checkColorLiterals(css, HINTS)).toEqual([]);
  });

  it('не повторяет ошибку для переменной токена, вписанной руками', () => {
    const css = '.a { color: var(--surface-solid-card, #060a0d); }';
    expect(checkColorLiterals(css, HINTS)).toEqual([]);
  });

  it('ловит цвет в fallback своей переменной', () => {
    const css = '.a { color: var(--local-color, #ff0000); }';
    expect(checkColorLiterals(css, HINTS)).toHaveLength(1);
  });

  it('пропускает цвета после allow-color с причиной до пустой строки', () => {
    const css = `.a {
      /* allow-color: значения старой библиотеки
       * для CSS потребителя */
      --legacy-color: #ccc;
      --legacy-shadow: 0 0 1px rgba(0, 0, 0, 0.04);

      color: #fff;
    }
    .b { background: #000; }`;
    expect(checkColorLiterals(css, HINTS)).toEqual([
      'строка 7: color — литерал цвета #fff, используйте токен из @ui-kit/tokens',
      'строка 9: background — литерал цвета #000, используйте токен из @ui-kit/tokens',
    ]);
  });

  it('не пропускает цвета после allow-color без причины', () => {
    const css = `.a {
      /* allow-color: */
      color: #fff;
    }`;
    expect(checkColorLiterals(css, HINTS)).toHaveLength(1);
  });
});

describe('run', () => {
  const CSS = '.root { margin: token(spacing8x); }\n';
  const TYPES = path.join(SRC_DIR, 'components/A/A.module.d.css.ts');

  it('пишет недостающие типы, а с check только сообщает о них', () => {
    const root = makeRepo({ 'components/A/A.module.css': CSS });
    const cssFile = path.join(root, SRC_DIR, 'components/A/A.module.css');

    expect(
      run({ repoRoot: root, check: true, sources: SOURCES }).errors,
    ).toEqual([
      `${TYPES}: нет файла типов — выполните npm run css-modules:types`,
    ]);
    expect(fs.existsSync(typesFileOf(cssFile))).toBe(false);

    expect(run({ repoRoot: root, sources: SOURCES })).toEqual({
      errors: [],
      written: [TYPES],
    });
    expect(
      run({ repoRoot: root, check: true, sources: SOURCES }).errors,
    ).toEqual([]);
  });

  it('сообщает о типах, которые разошлись с CSS', () => {
    const root = makeRepo({
      'components/A/A.module.css': CSS,
      'components/A/A.module.d.css.ts': renderTypes(['old'], 'A.module.css'),
    });
    expect(
      run({ repoRoot: root, check: true, sources: SOURCES }).errors,
    ).toEqual([
      `${TYPES}: типы расходятся с CSS — выполните npm run css-modules:types`,
    ]);
  });

  it('пропускает сгенерированные модули', () => {
    const root = makeRepo({
      'components/A/colors.generated.module.css': '.dark { --c: #000; }',
    });
    expect(findModules(path.join(root, SRC_DIR))).toEqual([]);
    expect(
      run({ repoRoot: root, check: true, sources: SOURCES }).errors,
    ).toEqual([]);
  });

  it('добавляет к ошибкам токенов и цветов путь файла', () => {
    const root = makeRepo({
      'components/A/A.module.css':
        '.root { color: #fff; margin: token(nope); }\n',
      'components/A/A.module.d.css.ts': renderTypes(['root'], 'A.module.css'),
    });
    const file = path.join(SRC_DIR, 'components/A/A.module.css');
    expect(
      run({ repoRoot: root, check: true, sources: SOURCES }).errors,
    ).toEqual([
      `${file}, строка 1: token(nope): такого токена нет в @ui-kit/tokens`,
      `${file}, строка 1: color — литерал цвета #fff, используйте токен из @ui-kit/tokens`,
    ]);
  });
});
