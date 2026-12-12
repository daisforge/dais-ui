import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import {
  buildOutput,
  check,
  diffOutput,
  DIST_ALIAS,
  findBrokenImports,
  MANIFEST_NAME,
  mdxSupportFiles,
  OUT_DIR,
  PACKAGE_NAME,
  parseArgs,
  pinReadmeBadges,
  SB_UTILS_NAME,
  STORY_MODULE,
  SyncError,
  transformModule,
  writeOutput,
} from './sync.mjs';

const tmpDirs = [];
const makeTmp = () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sdds-stories-test-'));
  tmpDirs.push(dir);
  return dir;
};
const writeFiles = (dir, files) => {
  for (const [file, content] of Object.entries(files)) {
    const full = path.join(dir, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
};

afterEach(() => {
  while (tmpDirs.length > 0) {
    fs.rmSync(tmpDirs.pop(), { recursive: true, force: true });
  }
});

/** Установленный пакет: что экспортирует и какие модули есть в dist. */
const makePkg = ({
  publicExports = ['Button', 'Counter', 'ButtonProps', 'Toast', 'Popover'],
  betaExports = ['Popover'],
  dist = [
    'components/Button/Button.config',
    'components/Toast/Toast',
    'components/Divider/Divider.config.draft',
  ],
} = {}) => ({
  publicExports: new Set(publicExports),
  betaExports: new Set(betaExports),
  distHas: (module) => dist.includes(module),
});

/** Исходники Plasma: какие файлы существуют в пакете. */
const makeSource = (files) => ({ exists: (p) => files.includes(p) });

const STORY = 'src/components/Button/Button.stories.tsx';
const SOURCE_FILES = [
  'src/components/Button/Button.ts',
  'src/components/Button/index.ts',
  'src/components/Counter/Counter.ts',
  'src/components/Toast/Toast.tsx',
  'src/components/_beta/Popover/Popover.ts',
  'src/components/Tokens/Colors/Colors.styles.ts',
  'src/helpers/index.ts',
];

const transform = (text, { file = STORY, isStory = false, pkg } = {}) =>
  transformModule({
    file,
    text,
    isStory,
    context: { source: makeSource(SOURCE_FILES), pkg: pkg ?? makePkg() },
  });

describe('transformModule: импорты', () => {
  it('переписывает импорт компонента на npm-пакет', () => {
    const result = transform(
      `import { Counter } from '../Counter/Counter';\nimport { Button } from './Button';\nimport { Button as B } from '.';\n`,
    );

    expect(result.errors).toEqual([]);
    expect(result.text).toBe(
      `import { Counter } from '${PACKAGE_NAME}';\nimport { Button } from '${PACKAGE_NAME}';\nimport { Button as B } from '${PACKAGE_NAME}';\n`,
    );
  });

  it('сохраняет модификаторы type', () => {
    const result = transform(
      `import type { ButtonProps } from './Button';\nimport { Button, type ButtonProps as P } from './Button';\n`,
    );

    expect(result.text).toBe(
      `import type { ButtonProps } from '${PACKAGE_NAME}';\nimport { Button, type ButtonProps as P } from '${PACKAGE_NAME}';\n`,
    );
  });

  it('имя вне публичных экспортов берёт из dist, остальные — из пакета', () => {
    const result = transform(
      `import { ToastController, Toast } from '../Toast/Toast';\n`,
    );

    expect(result.errors).toEqual([]);
    expect(result.text).toBe(
      `import { Toast } from '${PACKAGE_NAME}';\nimport { ToastController } from '${DIST_ALIAS}/components/Toast/Toast';\n`,
    );
  });

  it('сообщает об имени, которого нет ни в экспортах, ни в dist', () => {
    const result = transform(`import { Secret } from '../Counter/Counter';\n`);

    expect(result.errors).toEqual([
      `${STORY} → '../Counter/Counter': нет в экспортах ${PACKAGE_NAME} и в dist пакета: Secret`,
    ]);
  });

  it('переписывает конфиг на алиас dist', () => {
    const result = transform(
      `import { config } from './Button.config';\nimport { config as draft } from '../Divider/Divider.config.draft';\n`,
    );

    expect(result.text).toBe(
      `import { config } from '${DIST_ALIAS}/components/Button/Button.config';\nimport { config as draft } from '${DIST_ALIAS}/components/Divider/Divider.config.draft';\n`,
    );
  });

  it('сообщает о конфиге, которого нет в dist', () => {
    const result = transform(`import { config } from './Chip.config';\n`);

    expect(result.errors).toEqual([
      `${STORY} → './Chip.config': конфига нет в dist установленного пакета`,
    ]);
  });

  it('компонент из _beta импортирует из точки входа beta', () => {
    const result = transform(
      `import { Popover } from './Popover';\nimport { Button } from '../../Button';\n`,
      { file: 'src/components/_beta/Popover/Popover.stories.tsx' },
    );

    expect(result.errors).toEqual([]);
    expect(result.text).toBe(
      `import { Popover } from '${PACKAGE_NAME}/beta';\nimport { Button } from '${PACKAGE_NAME}';\n`,
    );
  });

  it('вспомогательные файлы не трогает и возвращает для копирования', () => {
    const text = `import { Wrapper } from '../Tokens/Colors/Colors.styles';\nimport { disableProps } from '../../helpers';\n`;
    const result = transform(text);

    expect(result.errors).toEqual([]);
    expect(result.text).toBe(text);
    expect(result.supportFiles).toEqual([
      'src/components/Tokens/Colors/Colors.styles.ts',
      'src/helpers/index.ts',
    ]);
  });

  it('таблицу тем Plasma заменяет нашим модулем и не копирует', () => {
    const result = transform(
      `import { getTheme } from '../../../../.storybook/themes';\n`,
      { file: 'src/components/Tokens/Colors/Colors.stories.tsx' },
    );

    expect(result.errors).toEqual([]);
    expect(result.text).toBe(
      `import { getTheme } from '../../../../${STORY_MODULE}';\n`,
    );
    expect(result.supportFiles).toEqual([]);
  });

  it('внешние импорты оставляет как есть', () => {
    const text = `import React from 'react';\nimport { getButtonStories } from '@salutejs/plasma-sb-utils';\n`;

    expect(transform(text).text).toBe(text);
  });

  it.each([
    [`import Button from './Button';\n`, 'ожидался импорт вида { A, B }'],
    [`import * as B from './Button';\n`, 'ожидался импорт вида { A, B }'],
    [`import './Button';\n`, 'ожидался импорт вида { A, B }'],
    [
      `export { Button } from './Button';\n`,
      'реэкспорт по относительному пути',
    ],
    [`const b = import('./Button');\n`, 'динамический импорт'],
    [
      `import { x } from '../../utils/x';\n`,
      'неизвестный вид относительного импорта',
    ],
    [`import { x } from '../../../../outside';\n`, 'выходит за пределы пакета'],
  ])('не пропускает молча: %s', (text, reason) => {
    const { errors } = transform(text);

    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain(reason);
  });
});

describe('transformModule: meta и stories', () => {
  // Button.stories.tsx лежит в src/components/Button — на 4 уровня глубже папки назначения
  const MODULE_IMPORT = `import { sddsDecorators, sddsParameters } from '../../../${STORY_MODULE}';\n`;

  it('добавляет теги, параметры и декораторы в конец meta, после spread', () => {
    const result = transform(
      `const meta: Meta = {\n    ...META,\n    title: 'Data Entry/Button',\n};\n\nexport default meta;\n\nexport { Default, WithValue };\nexport const Extra = {};\n`,
      { isStory: true },
    );

    expect(result.errors).toEqual([]);
    expect(result.text).toContain(
      `    ...META,\n    title: 'Data Entry/Button',\n    tags: ['!autodocs', '!test'],\n    parameters: sddsParameters((META).parameters),\n    decorators: sddsDecorators((META).decorators),\n};`,
    );
    expect(result.text.startsWith(MODULE_IMPORT)).toBe(true);
    expect(result.title).toBe('Data Entry/Button');
    expect(result.stories).toEqual(['Default', 'WithValue', 'Extra']);
  });

  it('наследует параметры и декораторы из spread с приведением типа', () => {
    const result = transform(
      `export default { ...(META as any), title: 'A/B' };\n`,
      { isStory: true },
    );

    expect(result.text).toContain(
      `parameters: sddsParameters(((META as any)).parameters),`,
    );
    expect(result.text).toContain(
      `decorators: sddsDecorators(((META as any)).decorators),`,
    );
  });

  it('без spread вызывает функции без аргументов и ставит недостающую запятую', () => {
    const result = transform(
      `export default {\n    title: 'Overlay/Overlay'\n} as Meta;\n`,
      { isStory: true },
    );

    expect(result.text).toBe(
      `${MODULE_IMPORT}export default {\n    title: 'Overlay/Overlay',\n    tags: ['!autodocs', '!test'],\n    parameters: sddsParameters(),\n    decorators: sddsDecorators(),\n} as Meta;\n`,
    );
  });

  it('оборачивает параметры и декораторы, уже заданные в meta', () => {
    const result = transform(
      `const meta = {\n    title: 'Overlay/Modal',\n    decorators: [InSpacingDecorator],\n    parameters: { docs: { story: { inline: false } } },\n};\nexport default meta;\n`,
      { isStory: true },
    );

    expect(result.text).toBe(
      `${MODULE_IMPORT}const meta = {\n    title: 'Overlay/Modal',\n    decorators: sddsDecorators([InSpacingDecorator]),\n    parameters: sddsParameters({ docs: { story: { inline: false } } }),\n    tags: ['!autodocs', '!test'],\n};\nexport default meta;\n`,
    );
  });

  it('дописывает теги к существующим', () => {
    const result = transform(
      `const meta = { title: 'A/B', tags: ['beta'] } satisfies Meta;\nexport default meta;\n`,
      { isStory: true },
    );

    expect(result.text).toContain(`tags: ['beta', '!autodocs', '!test']`);
  });

  it('сообщает, если meta не найден или у него нет title', () => {
    expect(
      transform(`export default createMeta();\n`, { isStory: true }).errors,
    ).toEqual([
      `${STORY}: не найден объект meta (export default { … } или переменная с объектом)`,
    ]);
    expect(
      transform(`export default { component: Button };\n`, { isStory: true })
        .errors,
    ).toEqual([`${STORY}: у meta нет строкового title`]);
  });

  it('у вспомогательного файла meta не ищет', () => {
    const result = transform(`export const x = 1;\n`, {
      file: 'src/helpers/index.ts',
    });

    expect(result.errors).toEqual([]);
    expect(result.title).toBeNull();
  });
});

describe('mdxSupportFiles', () => {
  it('находит файлы рядом, включая импорт с ?raw', () => {
    expect(
      mdxSupportFiles(
        'README.mdx',
        `import { Meta } from "@storybook/addon-docs/blocks";\nimport ReadmeMd from './README.md?raw';\n`,
      ),
    ).toEqual({ files: ['README.md'], errors: [] });
  });

  it('сообщает о неизвестном файле', () => {
    const { errors } = mdxSupportFiles(
      'README.mdx',
      `import X from './other.md';\n`,
    );

    expect(errors).toEqual([
      `README.mdx → './other.md': импорт не из SUPPORT_FILES`,
    ]);
  });
});

describe('pinReadmeBadges', () => {
  const readme = [
    '# SDDS',
    '',
    '[![license](https://img.shields.io/github/license/salute-developers/plasma)](https://github.com/salute-developers/plasma/blob/master/LICENSE.txt)',
    `[![npm version](https://img.shields.io/npm/v/${PACKAGE_NAME}.svg)](https://www.npmjs.com/package/${PACKAGE_NAME})`,
    '[![typescript](https://img.shields.io/github/package-json/dependency-version/salute-developers/plasma/dev/typescript)](https://www.typescriptlang.org/)',
    '',
    'Текст.',
    '',
  ].join('\n');

  it('закрепляет значок версии на установленной и убирает значки ветки Plasma', () => {
    expect(pinReadmeBadges(readme, '0.369.0')).toBe(
      [
        '# SDDS',
        '',
        '[![license](https://img.shields.io/github/license/salute-developers/plasma)](https://github.com/salute-developers/plasma/blob/master/LICENSE.txt)',
        `[![npm version](https://img.shields.io/badge/npm-v0.369.0-orange)](https://www.npmjs.com/package/${PACKAGE_NAME}/v/0.369.0)`,
        '',
        'Текст.',
        '',
      ].join('\n'),
    );
  });

  it('удваивает дефис версии в адресе значка', () => {
    expect(pinReadmeBadges(readme, '0.370.0-canary.1')).toContain(
      'badge/npm-v0.370.0--canary.1-orange)',
    );
  });

  it('не меняет README без значков', () => {
    expect(pinReadmeBadges('# SDDS\n', '0.369.0')).toBe('# SDDS\n');
  });
});

describe('buildOutput', () => {
  const makeSourceDir = (extra = {}) => {
    const dir = makeTmp();
    writeFiles(dir, {
      'src/components/Button/Button.ts': '',
      'src/components/Button/Button.component-test.tsx': 'not a story',
      'src/components/Button/Button.stories.tsx': `import { Button } from './Button';\nimport { Wrapper } from './Button.styles';\n\nexport default { title: 'Data Entry/Button' };\nexport const Default = {};\nexport const Second = {};\n`,
      'src/components/Button/Button.styles.ts': `import { Counter } from '../Counter/Counter';\nexport const Wrapper = Counter;\n`,
      'src/components/Counter/Counter.ts': '',
      'README.mdx': `import ReadmeMd from './README.md?raw';\n\n<Meta title="About" />\n`,
      'README.md': '# SDDS\n',
      'LICENSE.txt': 'MIT',
      '.storybook/public/images/a.jpg': 'jpg',
      '.storybook/public/images/logo.png': 'png',
      ...extra,
    });
    return dir;
  };

  it('собирает stories, их вспомогательные файлы, About, лицензию и картинки', () => {
    const output = buildOutput({ sourceDir: makeSourceDir(), pkg: makePkg() });

    expect(output.errors).toEqual([]);
    expect([...output.files.keys()].sort()).toEqual([
      '.storybook/public/images/a.jpg',
      'LICENSE.txt',
      'README.md',
      'README.mdx',
      'src/components/Button/Button.stories.tsx',
      'src/components/Button/Button.styles.ts',
    ]);
    expect(output.titles).toEqual(['Data Entry/Button']);
    expect(output.storyCount).toBe(2);
  });

  it('помечает файлы как сгенерированные и переписывает импорты вспомогательных', () => {
    const { files } = buildOutput({
      sourceDir: makeSourceDir(),
      pkg: makePkg(),
    });

    expect(files.get('src/components/Button/Button.stories.tsx')).toMatch(
      /^\/\/ Сгенерировано из репозитория Plasma, вручную не править/,
    );
    expect(files.get('src/components/Button/Button.styles.ts')).toContain(
      `import { Counter } from '${PACKAGE_NAME}';`,
    );
    expect(files.get('README.mdx')).toMatch(/^\{\/\* Сгенерировано/);
    expect(files.get('README.md')).toBe('# SDDS\n');
  });

  it('закрепляет значок версии в README на версии установленного пакета', () => {
    const sourceDir = makeSourceDir({
      'README.md': `[![npm version](https://img.shields.io/npm/v/${PACKAGE_NAME}.svg)](https://www.npmjs.com/package/${PACKAGE_NAME})\n`,
    });

    const { files } = buildOutput({
      sourceDir,
      pkg: { ...makePkg(), version: '0.369.0' },
    });

    expect(files.get('README.md')).toContain('badge/npm-v0.369.0-orange');
  });

  it('возвращает ошибки всех файлов сразу', () => {
    const sourceDir = makeSourceDir({
      'src/components/Chip/Chip.stories.tsx': `import { x } from '../../utils/x';\nexport default { title: 'A/Chip' };\n`,
      'src/components/Cell/Cell.stories.tsx': `import { config } from './Cell.config';\nexport default { title: 'A/Cell' };\n`,
    });

    const { errors } = buildOutput({ sourceDir, pkg: makePkg() });

    expect(errors).toHaveLength(2);
    expect(errors.join('\n')).toContain('Chip.stories.tsx');
    expect(errors.join('\n')).toContain('Cell.stories.tsx');
  });
});

describe('writeOutput и diffOutput', () => {
  const manifest = (files, extra = {}) => ({
    version: '1.0.0',
    titles: ['A/Button'],
    files,
    ...extra,
  });

  it('удалённые в источнике файлы исчезают', () => {
    const outDir = path.join(makeTmp(), 'out');
    writeOutput(
      {
        files: new Map([
          ['src/A.stories.tsx', 'a'],
          ['src/B.stories.tsx', 'b'],
        ]),
        manifest: manifest(['src/A.stories.tsx', 'src/B.stories.tsx']),
      },
      outDir,
    );

    writeOutput(
      {
        files: new Map([['src/A.stories.tsx', 'a2']]),
        manifest: manifest(['src/A.stories.tsx']),
      },
      outDir,
    );

    expect(fs.existsSync(path.join(outDir, 'src/B.stories.tsx'))).toBe(false);
    expect(
      fs.readFileSync(path.join(outDir, 'src/A.stories.tsx'), 'utf8'),
    ).toBe('a2');
    expect(
      JSON.parse(fs.readFileSync(path.join(outDir, MANIFEST_NAME), 'utf8'))
        .files,
    ).toEqual(['src/A.stories.tsx']);
  });

  it('удаляет посторонние файлы и опустевшие папки', () => {
    const outDir = path.join(makeTmp(), 'out');
    writeOutput(
      {
        files: new Map([['src/Old/Old.stories.tsx', 'old']]),
        manifest: manifest(['src/Old/Old.stories.tsx']),
      },
      outDir,
    );
    writeFiles(outDir, { 'src/manual.tsx': 'правка руками' });

    writeOutput(
      {
        files: new Map([['src/New/New.stories.tsx', 'new']]),
        manifest: manifest(['src/New/New.stories.tsx']),
      },
      outDir,
    );

    expect(fs.readdirSync(path.join(outDir, 'src'))).toEqual(['New']);
  });

  it('не переписывает файлы без изменений', () => {
    const outDir = path.join(makeTmp(), 'out');
    const output = {
      files: new Map([['src/A.stories.tsx', 'a']]),
      manifest: manifest(['src/A.stories.tsx']),
    };
    writeOutput(output, outDir);
    const past = new Date('2020-01-01T00:00:00Z');
    for (const file of ['src/A.stories.tsx', MANIFEST_NAME]) {
      fs.utimesSync(path.join(outDir, file), past, past);
    }

    writeOutput(output, outDir);

    for (const file of ['src/A.stories.tsx', MANIFEST_NAME]) {
      expect(fs.statSync(path.join(outDir, file)).mtime).toEqual(past);
    }
  });

  it('не трогает папку без манифеста', () => {
    const outDir = makeTmp();
    writeFiles(outDir, { 'important.txt': 'keep' });

    expect(() =>
      writeOutput({ files: new Map(), manifest: manifest([]) }, outDir),
    ).toThrow(SyncError);
    expect(fs.existsSync(path.join(outDir, 'important.txt'))).toBe(true);
  });

  it('показывает добавленные, изменённые и удалённые файлы и разделы', () => {
    const outDir = path.join(makeTmp(), 'out');
    writeOutput(
      {
        files: new Map([
          ['same.tsx', 'same'],
          ['changed.tsx', 'old'],
          ['removed.tsx', 'x'],
        ]),
        manifest: manifest(['same.tsx', 'changed.tsx', 'removed.tsx'], {
          titles: ['A/Old', 'A/Same'],
        }),
      },
      outDir,
    );

    const diff = diffOutput(
      {
        files: new Map([
          ['same.tsx', 'same'],
          ['changed.tsx', 'new'],
          ['added.tsx', 'y'],
        ]),
        titles: ['A/New', 'A/Same'],
      },
      outDir,
    );

    expect(diff).toEqual({
      previousVersion: '1.0.0',
      added: ['added.tsx'],
      changed: ['changed.tsx'],
      removed: ['removed.tsx'],
      addedTitles: ['A/New'],
      removedTitles: ['A/Old'],
    });
  });
});

describe('check', () => {
  const makeRepo = ({ version = '1.2.0', sbUtils = '0.5.0' } = {}) => {
    const repoRoot = makeTmp();
    writeFiles(repoRoot, {
      [`node_modules/${PACKAGE_NAME}/package.json`]: JSON.stringify({
        version,
      }),
      [`node_modules/${SB_UTILS_NAME}/package.json`]: JSON.stringify({
        version: sbUtils,
      }),
      [path.join(OUT_DIR, 'src/A.stories.tsx')]: 'a',
      [path.join(OUT_DIR, MANIFEST_NAME)]: JSON.stringify({
        version: '1.2.0',
        sbUtils: '0.5.0',
        files: ['src/A.stories.tsx'],
      }),
    });
    return repoRoot;
  };

  it('проходит, когда версии совпадают и файлы на месте', () => {
    expect(check({ repoRoot: makeRepo() }).version).toBe('1.2.0');
  });

  it('падает, если sdds-finai обновили без синхронизации', () => {
    expect(() => check({ repoRoot: makeRepo({ version: '1.3.0' }) })).toThrow(
      `stories перенесены из ${PACKAGE_NAME}@1.2.0, а установлен 1.3.0`,
    );
  });

  it('падает, если версия sb-utils не та', () => {
    expect(() => check({ repoRoot: makeRepo({ sbUtils: '0.6.0' }) })).toThrow(
      `stories рассчитаны на ${SB_UTILS_NAME}@0.5.0, а установлен 0.6.0`,
    );
  });

  it('падает, если файл из манифеста удалён', () => {
    const repoRoot = makeRepo();
    fs.rmSync(path.join(repoRoot, OUT_DIR, 'src/A.stories.tsx'));

    expect(() => check({ repoRoot })).toThrow('нет файлов из манифеста');
  });

  it('падает, если stories ещё не переносили', () => {
    const repoRoot = makeTmp();

    expect(() => check({ repoRoot })).toThrow(SyncError);
  });
});

describe('findBrokenImports', () => {
  const makeRepo = () => {
    const repoRoot = makeTmp();
    writeFiles(repoRoot, {
      [`node_modules/${PACKAGE_NAME}/package.json`]: JSON.stringify({
        name: PACKAGE_NAME,
        types: './types/index.d.ts',
      }),
      [`node_modules/${PACKAGE_NAME}/types/index.d.ts`]: `export declare const Button: unknown;\nexport type ButtonProps = { size: string };\n`,
      [`node_modules/${PACKAGE_NAME}/types/components/Button/Button.config.d.ts`]: `export declare const config: { size: string };\n`,
    });
    return repoRoot;
  };
  const run = (repoRoot, text) =>
    findBrokenImports({
      files: new Map([
        ['src/components/Button/Button.stories.tsx', text],
        ['README.md', '# не TS — не проверяется'],
      ]),
      outDir: path.join(repoRoot, OUT_DIR),
      repoRoot,
    });

  it('пропускает импорты, которые находят модуль и экспорт', () => {
    const repoRoot = makeRepo();

    expect(
      run(
        repoRoot,
        `import { Button, type ButtonProps } from '${PACKAGE_NAME}';\nimport { config } from '${DIST_ALIAS}/components/Button/Button.config';\n`,
      ),
    ).toEqual([]);
  });

  it('находит отсутствующий экспорт пакета и модуля из dist', () => {
    const repoRoot = makeRepo();

    expect(
      run(
        repoRoot,
        `import { Button, Removed } from '${PACKAGE_NAME}';\nimport { draft } from '${DIST_ALIAS}/components/Button/Button.config';\n`,
      ),
    ).toEqual([
      `src/components/Button/Button.stories.tsx → '${PACKAGE_NAME}': нет экспорта Removed`,
      `src/components/Button/Button.stories.tsx → '${DIST_ALIAS}/components/Button/Button.config': нет экспорта draft`,
    ]);
  });

  it('находит модуль, которого нет', () => {
    const repoRoot = makeRepo();

    expect(run(repoRoot, `import { x } from 'not-installed';\n`)).toEqual([
      `src/components/Button/Button.stories.tsx → 'not-installed': модуль не найден`,
    ]);
  });
});

describe('parseArgs', () => {
  it('разбирает флаги', () => {
    expect(parseArgs([])).toEqual({
      check: false,
      dryRun: false,
      version: undefined,
    });
    expect(parseArgs(['--dry-run', '--version', '0.370.0'])).toEqual({
      check: false,
      dryRun: true,
      version: '0.370.0',
    });
  });

  it.each([[['--unknown']], [['--version']], [['--check', '--dry-run']]])(
    'отклоняет %j',
    (argv) => {
      expect(() => parseArgs(argv)).toThrow(SyncError);
    },
  );
});
