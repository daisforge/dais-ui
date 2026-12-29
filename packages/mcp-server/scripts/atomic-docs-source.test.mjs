import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import {
  resolveDocsSource,
  SPARSE_PATHS,
} from '../dist/indexer/atomicDocsSource.js';

function checkout(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'atomic-docs-source-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  Object.entries(files).forEach(([rel, text]) => {
    const abs = path.join(dir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, text);
  });
  return dir;
}

const sharedGenerator = (dependencies) => ({
  'utils/mcp-data/src/cli.ts': '',
  'utils/mcp-data/package.json': JSON.stringify({ dependencies }),
  'website/sdds-finai-docs/docs/intro.mdx': '',
});

test('sparse-чекаут забирает сайт документации и общий генератор', () => {
  assert.deepEqual(SPARSE_PATHS, ['website/sdds-finai-docs', 'utils/mcp-data']);
});

test('скрипт индекса в каталоге сайта запускается из него', (t) => {
  const repo = checkout(t, {
    'website/sdds-finai-docs/scripts/generateIndex/index.mjs': '',
  });
  const docs = path.join(repo, 'website/sdds-finai-docs');

  const source = resolveDocsSource(repo);

  assert.equal(source.cwd, docs);
  assert.deepEqual(source.args, ['./scripts/generateIndex/index.mjs']);
  assert.equal(source.depsLinkDir, docs);
  assert.deepEqual(source.requiredDirs, []);
  assert.equal(source.indexPath, path.join(docs, 'index.json'));
  assert.ok(source.deps.includes('gray-matter'));
});

test('общий генератор запускается из корня с пакетами из его package.json', (t) => {
  const repo = checkout(
    t,
    sharedGenerator({ 'gray-matter': '4.0.3', zod: '4.6.7' }),
  );
  const docs = path.join(repo, 'website/sdds-finai-docs');

  const source = resolveDocsSource(repo);

  assert.equal(source.cwd, repo);
  assert.deepEqual(source.args, [
    path.join('utils/mcp-data', 'src/cli.ts'),
    'index',
    '--lib',
    'sdds-finai',
  ]);
  assert.deepEqual(source.deps, ['gray-matter@4.0.3', 'zod@4.6.7']);
  assert.equal(source.depsLinkDir, path.join(repo, 'utils/mcp-data'));
  assert.equal(source.indexPath, path.join(docs, 'index.json'));
  assert.deepEqual(source.requiredDirs, [
    path.join(
      docs,
      '.docusaurus/docusaurus-plugin-react-docgen-typescript/default',
    ),
  ]);
});

test('скрипт в каталоге сайта важнее общего генератора', (t) => {
  const repo = checkout(t, {
    ...sharedGenerator({ zod: '4.6.7' }),
    'website/sdds-finai-docs/scripts/generateIndex/index.mjs': '',
  });

  assert.deepEqual(resolveDocsSource(repo).args, [
    './scripts/generateIndex/index.mjs',
  ]);
});

test('незнакомая раскладка не определяется', (t) => {
  assert.equal(
    resolveDocsSource(checkout(t, { 'README.md': '' })),
    undefined,
    'нет ни одного генератора',
  );
  assert.equal(
    resolveDocsSource(checkout(t, sharedGenerator({}))),
    undefined,
    'у общего генератора пустой список пакетов',
  );
  assert.equal(
    resolveDocsSource(checkout(t, sharedGenerator({ zod: 4 }))),
    undefined,
    'версия пакета не строка',
  );
  const noDocs = sharedGenerator({ zod: '4.6.7' });
  delete noDocs['website/sdds-finai-docs/docs/intro.mdx'];
  assert.equal(
    resolveDocsSource(checkout(t, noDocs)),
    undefined,
    'нет каталога страниц',
  );
});
