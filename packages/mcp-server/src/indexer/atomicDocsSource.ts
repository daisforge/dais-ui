import fs from 'node:fs';
import path from 'node:path';

import { isRecord } from './vendorShared.js';

/** Вертикаль plasma, документацию которой забираем. */
const DOCS_LIB = 'sdds-finai';
/** Каталог доков внутри их монорепо. */
const DOCS_SUBPATH = `website/${DOCS_LIB}-docs`;
/**
 * Общий для всех вертикалей генератор MCP-данных. С `sdds-finai@0.371.0`
 * скрипт индекса лежит здесь, а не в каталоге сайта.
 */
const GENERATOR_SUBPATH = 'utils/mcp-data';

const LEGACY_SCRIPT = './scripts/generateIndex/index.mjs';
const SHARED_CLI = 'src/cli.ts';

/**
 * Пакеты, которые импортировал скрипт индекса, пока лежал в каталоге сайта:
 * своего `package.json` у него не было, брать список было неоткуда.
 */
const LEGACY_DEPS = [
  'gray-matter',
  'unified',
  'remark-parse',
  'remark-mdx',
  'unist-util-visit',
];

/** Всё, что забираем sparse-чекаутом; отсутствующий на теге каталог не мешает. */
export const SPARSE_PATHS = [DOCS_SUBPATH, GENERATOR_SUBPATH];

/** Как на конкретном чекауте запустить их генератор индекса. Пути абсолютные. */
export interface DocsSource {
  /** Рабочий каталог запуска. */
  cwd: string;
  /** Аргументы `node`. */
  args: string[];
  /** Что ставить через `npm install` в отдельный каталог. */
  deps: string[];
  /** Каталог, в который подкладывается `node_modules` с этими пакетами. */
  depsLinkDir: string;
  /** Каталоги, без которых генератор не стартует; создаём пустыми. */
  requiredDirs: string[];
  /** Куда генератор пишет результат. */
  indexPath: string;
  /** Чем собран индекс, для `provenance.json`. */
  generatedBy: string;
}

function sharedDeps(generatorDir: string): string[] | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(
      fs.readFileSync(path.join(generatorDir, 'package.json'), 'utf8'),
    );
  } catch {
    return undefined;
  }
  const deps = isRecord(parsed) ? parsed.dependencies : undefined;
  if (!isRecord(deps)) return undefined;
  const entries = Object.entries(deps);
  if (!entries.length || entries.some(([, v]) => typeof v !== 'string')) {
    return undefined;
  }
  return entries.map(([name, version]) => `${name}@${String(version)}`);
}

/**
 * Определяет раскладку их репозитория по чекауту. `undefined` — генератора нет
 * ни по одному из известных путей: раскладка снова изменилась.
 */
export function resolveDocsSource(repoDir: string): DocsSource | undefined {
  const docsDir = path.join(repoDir, DOCS_SUBPATH);
  const indexPath = path.join(docsDir, 'index.json');

  if (fs.existsSync(path.join(docsDir, LEGACY_SCRIPT))) {
    return {
      cwd: docsDir,
      args: [LEGACY_SCRIPT],
      deps: LEGACY_DEPS,
      depsLinkDir: docsDir,
      requiredDirs: [],
      indexPath,
      generatedBy: `${DOCS_SUBPATH}/${LEGACY_SCRIPT}`,
    };
  }

  const generatorDir = path.join(repoDir, GENERATOR_SUBPATH);
  if (!fs.existsSync(path.join(generatorDir, SHARED_CLI))) return undefined;
  const deps = sharedDeps(generatorDir);
  if (!deps || !fs.existsSync(path.join(docsDir, 'docs'))) return undefined;

  return {
    cwd: repoDir,
    args: [
      path.join(GENERATOR_SUBPATH, SHARED_CLI),
      'index',
      '--lib',
      DOCS_LIB,
    ],
    deps,
    depsLinkDir: generatorDir,
    // Общий генератор требует каталог docgen-данных, которые пишет сборка
    // докусауруса. С пустым каталогом он пропускает <PropsTable> и собирает
    // только текст — как прежний скрипт без сборки сайта.
    requiredDirs: [
      path.join(
        docsDir,
        '.docusaurus',
        'docusaurus-plugin-react-docgen-typescript',
        'default',
      ),
    ],
    indexPath,
    generatedBy: `${GENERATOR_SUBPATH}/${SHARED_CLI} index --lib ${DOCS_LIB}`,
  };
}
