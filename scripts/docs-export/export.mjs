// Собирает данные для трёх направлений и проверяет комплект перед заменой предыдущей выгрузки.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  collectStoryWarnings,
  parseDocument,
  publicApi,
  readDocuments,
  relativeStories,
} from './documents.mjs';
import { docPackage, prepareImports, readEntries } from './imports.mjs';
import { missingStories, resolveRoutes, storybookEntries } from './routes.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const uiPackage = docPackage(process.env);
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const json = (file) => JSON.parse(read(file));
const docs = path.join(root, 'packages/docs');
const config = json('generators/meta-info/config/meta-config.json');
const meta = json('_docs/meta/components-meta.json');
const kit = json('packages/ui-kit/package.json');
const vendor = json('packages/mcp-server/vendor/atomic-docs/provenance.json');
const atoms = json('packages/mcp-server/.probe/atomic-docs-index.json');
const { components, pages } = relativeStories(meta, config.storybookBaseUrl);
const api = publicApi(
  json('packages/mcp-server/data/component-index.json'),
  kit.version,
);
const design = readDocuments(docs, 'design', '.design.mdx');
const editorial = readDocuments(docs, 'editorial-policy', '.mdx');
const glossary = parseDocument(
  read('packages/docs/glossary.mdx'),
  'glossary.mdx',
);

if (
  !atoms.length ||
  atoms.length !== vendor.pages ||
  vendor.installedLibVersion !== kit.dependencies['@salutejs/sdds-finai']
) {
  throw new Error('Проверьте версию и полноту снимка документации атомов');
}
if (
  Object.keys(components).length !== config.components.length ||
  Object.keys(pages).length !== config.pages.length
) {
  throw new Error('Генератор meta пропустил компоненты или страницы');
}

const entries = storybookEntries(root);
const storybookRoutes = resolveRoutes(
  { components, pages },
  entries,
  config,
  root,
);
const skippedStories = [
  ...missingStories(components, entries, config, root),
  ...collectStoryWarnings(components),
];
if (skippedStories.length)
  console.warn('Пропущены примеры Storybook', skippedStories);
const files = prepareImports(
  {
    atoms,
    components: { components, pages, storybookRoutes },
    api,
    design,
    editorial,
    glossary,
  },
  uiPackage,
  readEntries(root),
);
const counts = {
  atoms: atoms.length,
  components: Object.keys(components).length,
  features: Object.values(components).reduce(
    (sum, item) => sum + Object.keys(item.features).length,
    0,
  ),
  pages: Object.keys(pages).length,
  api: Object.keys(api).length,
  design: design.length,
  editorial: editorial.length,
  glossary: 1,
};
const manifest = {
  formatVersion: 2,
  uiPackage,
  commit: execFileSync('git', ['rev-parse', 'HEAD'], {
    cwd: root,
    encoding: 'utf8',
  }).trim(),
  uiVersion: kit.version,
  plasmaVersion: vendor.installedLibVersion,
  counts,
  skippedStories,
  sha256: {},
};
const out = path.join(root, 'artifacts/docs-export');
fs.mkdirSync(path.dirname(out), { recursive: true });
const staging = fs.mkdtempSync(`${out}-`);
try {
  for (const [name, value] of Object.entries(files)) {
    const file = `${name}.json`;
    const text = `${JSON.stringify(value, null, 2)}\n`;
    if (
      text.includes(config.storybookBaseUrl) ||
      text.includes(JSON.stringify(root).slice(1, -1))
    ) {
      throw new Error(`${file} содержит адрес установки или локальный путь`);
    }
    fs.writeFileSync(path.join(staging, file), text);
    manifest.sha256[file] = createHash('sha256').update(text).digest('hex');
  }
  fs.writeFileSync(
    path.join(staging, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  // Предыдущая поставка остаётся доступной до успешной записи всех файлов.
  const backup = `${staging}.previous`;
  if (fs.existsSync(out)) fs.renameSync(out, backup);
  try {
    fs.renameSync(staging, out);
  } catch (error) {
    if (fs.existsSync(backup)) fs.renameSync(backup, out);
    throw error;
  }
  fs.rmSync(backup, { recursive: true, force: true });
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
console.log('Готово. Передайте папку целиком', out, counts);
