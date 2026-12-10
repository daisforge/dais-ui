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
 * рендер записывает ошибку.
 *
 * Флаг: --project <dir> — каталог проекта (по умолчанию packages/vite-project).
 */

const INDEX = 'packages/mcp-server/data/component-index.json';
const projectArg = process.argv.indexOf('--project');
const PROJECT = projectArg === -1 ? VITE_PROJECT : process.argv[projectArg + 1];
const OUT = path.join(PROJECT, 'src/generated/mcpUsages.tsx');

const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const components = Object.values(index.components).sort((a, b) =>
  a.name.localeCompare(b.name),
);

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

const usages = components.map(({ name, importPath, minimalUsage }) => {
  const ns = namespaceOf(importPath);
  return [
    '  {',
    `    name: ${JSON.stringify(name)},`,
    `    importPath: ${JSON.stringify(importPath)},`,
    '    render: () => {',
    `      const { ${name} } = ${ns};`,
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
