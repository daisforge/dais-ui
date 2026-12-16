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
  tokenVars,
  typesFileOf,
} from './css-modules.mjs';

const TOKENS = tokenVars({
  surfaceSolidCard: 'var(--surface-solid-card, #060A0D)',
  spacing8x: 'var(--spacing-8x, 1rem)',
  shadowUpSoftL:
    'var(--shadow-up-soft-l, 0rem -3.75rem 7rem -0.5rem #09090914)',
  bodyS: {
    fontFamily: 'var(--plasma-typo-body-s-font-family)',
    fontSize: 'var(--plasma-typo-body-s-font-size)',
  },
});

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

describe('tokenVars', () => {
  it('собирает переменные токенов с fallback, включая объекты типографики', () => {
    expect(TOKENS.get('--surface-solid-card')).toBe('#060A0D');
    expect(TOKENS.get('--plasma-typo-body-s-font-size')).toBeNull();
    expect(TOKENS.has('--unknown')).toBe(false);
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
  it('принимает fallback токена без учёта регистра и пробелов', () => {
    const css = `.a {
      background: var(--surface-solid-card, #060a0d);
      box-shadow: var(--shadow-up-soft-l,  0rem -3.75rem 7rem -0.5rem #09090914);
      font-size: var(--plasma-typo-body-s-font-size);
    }`;
    expect(checkTokens(css, TOKENS)).toEqual([]);
  });

  it('ловит fallback, который разошёлся с токеном', () => {
    const css = '.a {\n  margin: var(--spacing-8x, 2rem);\n}';
    expect(checkTokens(css, TOKENS)).toEqual([
      'строка 2: var(--spacing-8x, 2rem) — в токене var(--spacing-8x, 1rem)',
    ]);
  });

  it('ловит токен без fallback и лишний fallback', () => {
    const css = `.a {
      margin: var(--spacing-8x);
      font-size: var(--plasma-typo-body-s-font-size, 14px);
    }`;
    expect(checkTokens(css, TOKENS)).toEqual([
      'строка 2: var(--spacing-8x) — в токене var(--spacing-8x, 1rem)',
      'строка 3: var(--plasma-typo-body-s-font-size, 14px) — в токене var(--plasma-typo-body-s-font-size)',
    ]);
  });

  it('не проверяет свои переменные компонента и комментарии', () => {
    const css = `/* var(--spacing-8x, 2rem) */
      .a { max-height: var(--logger-max-height, none); }`;
    expect(checkTokens(css, TOKENS)).toEqual([]);
  });

  it('проверяет вызов, вложенный в fallback своей переменной', () => {
    const css = '.a { margin: var(--local, var(--spacing-8x, 3rem)); }';
    expect(checkTokens(css, TOKENS)).toHaveLength(1);
  });
});

describe('checkColorLiterals', () => {
  it('ловит hex и цветовые функции в значениях', () => {
    const css = `.a {
      color: #fff;
      background: rgba(0, 0, 0, 0.5);
    }`;
    expect(checkColorLiterals(css, TOKENS)).toEqual([
      'строка 2: color — литерал цвета #fff, используйте токен из @ui-kit/tokens',
      'строка 3: background — литерал цвета rgba(, используйте токен из @ui-kit/tokens',
    ]);
  });

  it('не считает литералом fallback токена, id в селекторе и комментарий', () => {
    const css = `/* color: #fff */
      #anchor:not(:has(.b)) { background: var(--surface-solid-card, #060a0d); }`;
    expect(checkColorLiterals(css, TOKENS)).toEqual([]);
  });

  it('ловит цвет в fallback своей переменной', () => {
    const css = '.a { color: var(--local-color, #ff0000); }';
    expect(checkColorLiterals(css, TOKENS)).toHaveLength(1);
  });
});

describe('run', () => {
  const CSS = '.root { margin: var(--spacing-8x, 1rem); }\n';

  it('пишет недостающие типы, а с check только сообщает о них', () => {
    const root = makeRepo({ 'components/A/A.module.css': CSS });
    const cssFile = path.join(root, SRC_DIR, 'components/A/A.module.css');

    expect(run({ repoRoot: root, check: true, tokens: TOKENS }).errors).toEqual(
      [
        `${path.join(SRC_DIR, 'components/A/A.module.d.css.ts')}: нет файла типов — выполните npm run css-modules:types`,
      ],
    );
    expect(fs.existsSync(typesFileOf(cssFile))).toBe(false);

    const written = run({ repoRoot: root, tokens: TOKENS });
    expect(written).toEqual({
      errors: [],
      written: [path.join(SRC_DIR, 'components/A/A.module.d.css.ts')],
    });
    expect(run({ repoRoot: root, check: true, tokens: TOKENS }).errors).toEqual(
      [],
    );
  });

  it('сообщает о типах, которые разошлись с CSS', () => {
    const root = makeRepo({
      'components/A/A.module.css': CSS,
      'components/A/A.module.d.css.ts': renderTypes(['old'], 'A.module.css'),
    });
    expect(run({ repoRoot: root, check: true, tokens: TOKENS }).errors).toEqual(
      [
        `${path.join(SRC_DIR, 'components/A/A.module.d.css.ts')}: типы расходятся с CSS — выполните npm run css-modules:types`,
      ],
    );
  });

  it('пропускает сгенерированные модули', () => {
    const root = makeRepo({
      'components/A/colors.generated.module.css': '.dark { --c: #000; }',
    });
    expect(findModules(path.join(root, SRC_DIR))).toEqual([]);
    expect(run({ repoRoot: root, check: true, tokens: TOKENS }).errors).toEqual(
      [],
    );
  });

  it('добавляет к ошибкам токенов и цветов путь файла', () => {
    const root = makeRepo({
      'components/A/A.module.css': '.root { color: #fff; }\n',
      'components/A/A.module.d.css.ts': renderTypes(['root'], 'A.module.css'),
    });
    expect(run({ repoRoot: root, check: true, tokens: TOKENS }).errors).toEqual(
      [
        `${path.join(SRC_DIR, 'components/A/A.module.css')}, строка 1: color — литерал цвета #fff, используйте токен из @ui-kit/tokens`,
      ],
    );
  });
});
