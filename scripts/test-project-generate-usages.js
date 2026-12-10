/* eslint-disable no-console */

import fs from 'fs';
import path from 'path';

import { VITE_PROJECT } from './test-project-constants.js';
import { defaultColor, greenColor } from './utils.js';

/**
 * Генерирует для vite-project список рендеров всех компонентов из индекса
 * MCP-сервера (packages/mcp-server/data/component-index.json): для каждого
 * компонента — его minimalUsage, JSX с заглушками обязательных пропсов.
 * Страница «Entry points» рендерит их по одному (scripts/test-project-browser-check.js).
 *
 * Компоненты берутся из импорта пространства имён, а не именованным импортом:
 * если в проверяемой версии пакета компонента нет, сборка не падает, а
 * рендер записывает ошибку. Другие теги примера (`SegmentProvider` вокруг
 * `SegmentItem`, иконки) ищутся в той же точке входа, затем в корне пакета и
 * в `@daisforge/ui/icons`.
 *
 * Внутренние компоненты (role: internal) пропускаются: MCP не предлагает их
 * для прямого использования, и вне родителя они не рендерятся.
 *
 * Флаг: --project <dir> — каталог проекта (по умолчанию packages/vite-project).
 */

const INDEX = 'packages/mcp-server/data/component-index.json';
const ROOT_IMPORT = '@daisforge/ui';
const ICONS_IMPORT = '@daisforge/ui/icons';
const projectArg = process.argv.indexOf('--project');
const PROJECT = projectArg === -1 ? VITE_PROJECT : process.argv[projectArg + 1];
const OUT = path.join(PROJECT, 'src/generated/mcpUsages.tsx');

const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const components = Object.values(index.components)
  .filter(({ role }) => role !== 'internal')
  .sort((a, b) => a.name.localeCompare(b.name));

const namespaces = new Map();
const namespaceOf = (importPath) => {
  if (!namespaces.has(importPath)) {
    namespaces.set(importPath, `ns${namespaces.size}`);
  }
  return namespaces.get(importPath);
};

const indent = (text, spaces) =>
  text
    .split('\n')
    .map((line) => `${' '.repeat(spaces)}${line}`)
    .join('\n');

const rootNs = namespaceOf(ROOT_IMPORT);
const iconsNs = namespaceOf(ICONS_IMPORT);

const usages = components.map(({ name, importPath, minimalUsage }) => {
  const ns = namespaceOf(importPath);
  const otherTags = new Set(
    [...minimalUsage.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map(([, tag]) => tag),
  );
  otherTags.delete(name);
  const sources = [...new Set([ns, rootNs, iconsNs])];
  const lookups = [...otherTags].map(
    (tag) =>
      `      const ${tag} = ${sources.map((source) => `${source}.${tag}`).join(' ?? ')};`,
  );
  return [
    '  {',
    `    name: ${JSON.stringify(name)},`,
    `    importPath: ${JSON.stringify(importPath)},`,
    '    render: () => {',
    `      const { ${name} } = ${ns};`,
    ...lookups,
    '      return (',
    indent(minimalUsage, 8),
    '      );',
    '    },',
    '  },',
  ].join('\n');
});

const source = `// Сгенерировано scripts/test-project-generate-usages.js из ${INDEX}
// (libVersion ${index.libVersion}). Не править руками: npm run vite-project:generate-usages.
//
// Заглушки пропсов из minimalUsage — эвристика по тексту типа и не всегда
// совпадают с типами пропсов, поэтому файл не проверяется TypeScript и ESLint.
// @ts-nocheck
/* eslint-disable */
${[...namespaces]
  .map(([importPath, ns]) => `import * as ${ns} from '${importPath}';`)
  .join('\n')}

export type McpUsage = {
  name: string;
  importPath: string;
  render: () => unknown;
};

export const mcpUsages: McpUsage[] = [
${usages.join('\n')}
];
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, source);
console.log(
  `${greenColor}Рендеры ${components.length} компонентов из MCP записаны в ${OUT}${defaultColor}`,
);
