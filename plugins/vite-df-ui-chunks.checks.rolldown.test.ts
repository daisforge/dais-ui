import path from 'node:path';

// rolldown — зависимость vite. Тест намеренно берёт тот же Rolldown, которым
// собирается ui-kit, а не добавляет отдельную зависимость
// eslint-disable-next-line import-x/no-extraneous-dependencies
import { type Plugin, rolldown } from 'rolldown';
import { describe, expect, it } from 'vitest';

import {
  createCodeSplitting,
  PRESERVE_ENTRY_SIGNATURES,
} from './vite-df-ui-chunks';
import { checkChunkPurity, checkEntryCycles } from './vite-df-ui-chunks.checks';

/**
 * Проверка чистоты на настоящей сборке Rolldown с той же нарезкой, что у
 * плагина: chunk.modules и getModuleInfo().importers расходятся с итоговыми
 * импортами чанков (реэкспорты выпадают из chunk.modules, вырезанные импорты
 * остаются в importers), и поддельный бандл этого не воспроизводит.
 */

const SRC = '/repo/packages/ui-kit/src/';
const MANUAL_CHUNKS = [
  {
    chunkName: 'Popup',
    modulePaths: ['packages/ui-kit/src/components/Popup/'],
  },
];

const HELPER = `${SRC}components/Helper/helper.js`;
const POPUP = `${SRC}components/Popup/index.js`;
const POPUP_IMPL = `${SRC}components/Popup/Popup.js`;
const BUTTON = `${SRC}components/Button/index.js`;

const virtualFiles = (files: Record<string, string>): Plugin => ({
  name: 'virtual-files',
  resolveId(source, importer) {
    if (files[source] !== undefined) return source;
    if (importer && source.startsWith('.')) {
      return path.posix.resolve(path.posix.dirname(importer), source);
    }
    return null;
  },
  load(id) {
    return files[id] ?? null;
  },
});

/** Собирает модули в памяти и возвращает ошибки чистоты и сами чанки */
const build = async (files: Record<string, string>) => {
  let errors: string[] = [];
  let entryCycleErrors: string[] = [];
  const imports: Record<string, string[]> = {};
  const exports: Record<string, string[]> = {};
  const bundle = await rolldown({
    preserveEntrySignatures: PRESERVE_ENTRY_SIGNATURES,
    input: {
      'components/Button/index': BUTTON,
      'components/Popup/index': POPUP,
    },
    plugins: [
      virtualFiles(files),
      {
        name: 'check',
        generateBundle(_, output) {
          errors = checkChunkPurity({
            bundle: output,
            manualChunks: MANUAL_CHUNKS,
            getModuleInfo: (id) => this.getModuleInfo(id),
          });
          entryCycleErrors = checkEntryCycles({ bundle: output });
          Object.values(output).forEach((item) => {
            if (item.type === 'chunk') {
              imports[item.name] = item.imports;
              exports[item.name] = item.exports;
            }
          });
        },
      },
    ],
  });
  // Те же опции нарезки, что у плагина vite-df-ui-chunks
  await bundle.generate({
    format: 'es',
    codeSplitting: createCodeSplitting(MANUAL_CHUNKS),
  });
  await bundle.close();
  return { errors, entryCycleErrors, imports, exports };
};

// Helper без своего чанка нужен только ручному чанку Popup, поэтому лежит в нём.
// Как у компонентов ui-kit, index.js только реэкспортирует реализацию
const POPUP_USES_HELPER = {
  [POPUP]: `export { popup } from './Popup.js';`,
  [POPUP_IMPL]: `import { helper } from '../Helper/helper.js';
export const popup = () => helper('popup');`,
  [HELPER]: `export const helper = (name) => 'help ' + name;`,
};

describe('checkChunkPurity на сборке Rolldown', () => {
  it('находит чужой модуль, который импортируют из другого чанка', async () => {
    const { errors } = await build({
      ...POPUP_USES_HELPER,
      [BUTTON]: `import { helper } from '../Helper/helper.js';
export const button = () => helper('button');`,
    });

    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('components/Helper');
    expect(errors[0]).toContain('чужом чанке "Popup"');
    expect(errors[0]).toContain('components/Button/index');
  });

  it('находит импорт через реэкспорт, выпавший из chunk.modules', async () => {
    const { errors, imports } = await build({
      ...POPUP_USES_HELPER,
      [BUTTON]: `import { helper } from './reexports.js';
export const button = () => helper('button');`,
      [`${SRC}components/Button/reexports.js`]: `export { helper } from '../Helper/helper.js';`,
    });

    // Готовый Button действительно загружает Popup
    expect(imports['components/Button/index']).toEqual([
      expect.stringContaining('Popup'),
    ]);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('components/Button/index');
  });

  it('не сообщает о связи, которую Rolldown вырезал при tree shaking', async () => {
    const { errors, imports } = await build({
      ...POPUP_USES_HELPER,
      [BUTTON]: `import { helper } from '../Helper/helper.js';
function unused() {
  return helper('unused');
}
export const button = () => 'button';`,
    });

    // Импорт Helper остался в importers, но готовый Button ничего не грузит
    expect(imports['components/Button/index']).toEqual([]);
    expect(errors).toEqual([]);
  });

  // Проверка намеренно строгая: бандлер не сообщает, ради какого модуля чанк
  // загружается, поэтому импорт чужого модуля, используемый только в
  // мёртвом коде, считается связью, если чанк загружается по другой, живой
  // причине. Ошибка подсказывает удалить мёртвый код вместе с импортом
  it('строго сообщает о неиспользуемом импорте, даже если чанк загружается по живой связи', async () => {
    const CARRIER = `${SRC}components/Popup/carrier.js`;
    const { errors, imports } = await build({
      [POPUP]: `export { run } from './carrier.js';`,
      [CARRIER]: `import { privateValue } from '../Helper/helper.js';
export const run = () => privateValue;`,
      [HELPER]: `export const privateValue = 'private';`,
      [BUTTON]: `import { run } from '../Popup/carrier.js';
import { privateValue } from '../Helper/helper.js';
export const button = () => (false ? privateValue : run());`,
    });

    // Button загружает Popup ради run; privateValue в его коде нет
    expect(imports['components/Button/index']).toEqual([
      expect.stringContaining('Popup'),
    ]);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('components/Button/index');
    expect(errors[0]).toContain('удалите этот код вместе с импортом');
  });

  it('пропускает приватный хелпер, которого используют только внутри чанка', async () => {
    const { errors } = await build({
      ...POPUP_USES_HELPER,
      [BUTTON]: `export const button = () => 'button';`,
    });

    expect(errors).toEqual([]);
  });

  it('точка входа со своим ручным чанком экспортирует только свои имена', async () => {
    // Button берёт из чанка Popup внутреннее имя, которого нет в index.js.
    // Если бы index.js попал в группу Popup, Rolldown слил бы чанк с точкой
    // входа и экспортировал бы из неё internal под коротким служебным именем
    const { errors, exports } = await build({
      ...POPUP_USES_HELPER,
      [POPUP_IMPL]: `export const internal = 'internal';
export const popup = () => internal;`,
      [BUTTON]: `import { internal } from '../Popup/Popup.js';
export const button = () => internal;`,
    });

    expect(errors).toEqual([]);
    expect(exports['components/Popup/index']).toEqual(['popup']);
  });

  // Как TableGlide/lib/canvas/cells/iconSprites: модуль чанка берёт из index.js
  // экземпляр класса, который index.js создаёт при загрузке. Точка входа не
  // входит в ручной чанк, поэтому её код остаётся в её файле, и файлы
  // импортируют друг друга. В приложении index.js выполнялся раньше, чем
  // объявлен класс: «is not a constructor»
  const MANAGER = `${SRC}components/Popup/Manager.js`;
  const POPUP_USES_ENTRY = {
    [MANAGER]: `export class Manager {}`,
    [POPUP_IMPL]: `import { manager } from './index.js';
export const popup = () => manager;`,
    [BUTTON]: `import { popup } from '../Popup/Popup.js';
export const button = () => popup();`,
  };

  it('находит точку входа со своим кодом в цикле импортов с чанком', async () => {
    const { entryCycleErrors } = await build({
      ...POPUP_USES_ENTRY,
      [POPUP]: `import { Manager } from './Manager.js';
export const manager = new Manager();`,
    });

    expect(entryCycleErrors).toHaveLength(1);
    expect(entryCycleErrors[0]).toContain('components/Popup/index');
    expect(entryCycleErrors[0]).toContain('оставьте в index.ts');
  });

  it('пропускает точку входа, которая только реэкспортирует', async () => {
    const DEFAULT_MANAGER = `${SRC}components/Popup/defaultManager.js`;
    const { entryCycleErrors } = await build({
      ...POPUP_USES_ENTRY,
      [POPUP]: `export { manager } from './defaultManager.js';`,
      [DEFAULT_MANAGER]: `import { Manager } from './Manager.js';
export const manager = new Manager();`,
    });

    expect(entryCycleErrors).toEqual([]);
  });
});
