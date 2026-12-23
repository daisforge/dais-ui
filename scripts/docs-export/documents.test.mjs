// Проверяет разбор документов и то, какие данные попадут в выгрузку.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import {
  collectStoryWarnings,
  parseDocument,
  publicApi,
  readDocuments,
  relativeStories,
} from './documents.mjs';

const sample = [
  '---',
  'id: demo',
  'title: "Пример: заголовок"',
  'type: atom',
  'version: 1.0',
  'lastUpdated: 2026-01-01',
  'status: Stable',
  'tags:',
  ' - tag',
  'related: []',
  'hasDesignDoc: true',
  'pixsoLink: "{{Pixso URL Demo}}"',
  '---',
  '',
  '# Demo',
  '---',
  '{{Название}}',
].join('\r\n');

test('сохраняет ключи, строки версии и даты, разбирает списки и флаги', () => {
  const doc = parseDocument(sample, 'demo.mdx');
  assert.equal(doc.title, 'Пример: заголовок');
  assert.equal(doc.version, '1.0');
  assert.equal(doc.lastUpdated, '2026-01-01');
  assert.equal(doc.hasDesignDoc, true);
  assert.deepEqual(doc.tags, ['tag']);
  assert.deepEqual(doc.related, []);
  assert.equal(doc.pixsoLink, '{{Pixso URL Demo}}');
  assert.equal(doc.content, '# Demo\n---\n{{Название}}');
  assert.throws(
    () => parseDocument(sample.replace('id: demo', ''), 'demo.mdx'),
    /id/,
  );
  assert.throws(
    () =>
      parseDocument(
        sample.replace('id: demo', 'id: demo\nid: bad'),
        'demo.mdx',
      ),
    /поле/,
  );
});

test('выбирает вложенные дизайн-документы, исключает парные MDX и ловит повторы', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'export-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, 'design/atoms/Demo');
  fs.mkdirSync(dir, { recursive: true });
  const read = () => readDocuments(root, 'design', '.design.mdx');
  fs.writeFileSync(path.join(dir, 'Demo.mdx'), sample);
  assert.throws(read, /Нет документов/);
  fs.writeFileSync(path.join(dir, 'Demo.design.mdx'), sample);
  assert.deepEqual(
    read().map((doc) => doc.source),
    ['design/atoms/Demo/Demo.design.mdx'],
  );
  fs.writeFileSync(path.join(dir, 'Other.design.mdx'), sample);
  assert.throws(read, /повтор id/);
});

test('отделяет адрес установки от пути, исключает служебные поля и проверяет версию API', () => {
  const base = 'https://example.invalid';
  const route = '/?path=/docs/demo%20page';
  const info = relativeStories(
    { components: { Demo: { storybookUrl: base + route } }, instructions: 'x' },
    base,
  );
  assert.deepEqual(info, { components: { Demo: { storybookUrl: route } } });
  assert.throws(() => publicApi({ libVersion: '1' }, '2'), /mcp:build-index/);
  const api = publicApi(
    { libVersion: '2', components: { Demo: { sourceFile: 'x', props: [] } } },
    '2',
  );
  assert.deepEqual(api.Demo.props, []);
  assert.ok(!('sourceFile' in api.Demo));
});

test('пропускает заглушки парсера и указывает, к какому примеру они относятся', () => {
  const ok = { exportName: 'Good', code: '<Demo />' };
  const bad = { exportName: 'Bad', code: '// [meta-info] Не найдена функция' };
  const item = {
    stories: [ok, bad],
    features: { Sorting: { stories: [{ exportName: 'Empty', code: null }] } },
  };
  assert.deepEqual(collectStoryWarnings({ Demo: item }), [
    'Demo/Bad',
    'Demo/Sorting/Empty',
  ]);
  assert.deepEqual(item.stories, [ok]);
  assert.deepEqual(item.features.Sorting.stories, []);
});

// У MDX с <Meta of={...} name="..."> адрес нельзя вывести из заголовка первой истории.
test('берёт адреса MDX из индекса сборки и сохраняет действующие ссылки', async () => {
  const { resolveRoutes } = await import('./routes.mjs');
  const root = path.resolve(import.meta.dirname, '../..');
  const config = JSON.parse(
    fs.readFileSync(
      path.join(root, 'generators/meta-info/config/meta-config.json'),
    ),
  );
  const docs = (id, file) => ({
    id,
    type: 'docs',
    importPath: `./${config.storiesBase}/${file}`,
  });
  const entries = [
    docs('table--backend', 'TableContract/Docs.backend.mdx'),
    docs('table--frontend', 'TableContract/Docs.frontend.mdx'),
    docs(
      'group--custom',
      'Table/Table.rowsGrouping/Table.rowsGrouping.simple.mdx',
    ),
    docs(
      'select--secondary',
      'Table/Table.selecting/Table.selectingRow.rowsGrouping.mdx',
    ),
    docs('select--simple', 'Table/Table.selecting/Table.selectingRow.mdx'),
    { type: 'story', id: 'group--demo', importPath: './demo.stories.tsx' },
  ];
  const bad = () => ({ storybookUrl: '/?path=/docs/wrong--docs' });
  const features = { rowsGrouping: bad(), selecting: bad() };
  const components = {
    TableContract: { ...bad(), features: {} },
    Table: { storybookUrl: null, features },
  };
  const pages = { intro: { storybookUrl: '/?path=/docs/table--backend' } };
  const routes = resolveRoutes({ components, pages }, entries, config, root);
  assert.ok(routes.includes('/story/group--demo'));
  assert.equal(
    components.TableContract.storybookUrl,
    '/?path=/docs/table--frontend',
  );
  assert.equal(components.Table.storybookUrl, null);
  assert.equal(
    features.rowsGrouping.storybookUrl,
    '/?path=/docs/group--custom',
  );
  assert.equal(features.selecting.storybookUrl, '/?path=/docs/select--simple');
  assert.equal(pages.intro.storybookUrl, '/?path=/docs/table--backend');
  // Совпадение ID с примером не делает его страницей документации.
  features.rowsGrouping.storybookUrl = '/?path=/docs/group--demo';
  assert.throws(
    () =>
      resolveRoutes(
        { components, pages },
        entries.filter((e) => e.id !== 'group--custom'),
        config,
        root,
      ),
    /Table\/rowsGrouping/,
  );
});

test('обнаруживает пропущенное объявление по индексу в пределах нужной функции', async () => {
  const { missingStories } = await import('./routes.mjs');
  const root = path.resolve(import.meta.dirname, '../..');
  const config = JSON.parse(
    fs.readFileSync(
      path.join(root, 'generators/meta-info/config/meta-config.json'),
    ),
  );
  const file = `./${config.storiesBase}/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx`;
  const entries = ['SimpleTable', 'MultipleFeaturesTable', 'ConfirmWide'].map(
    (exportName) => ({ type: 'story', importPath: file, exportName }),
  );
  const components = {
    TableCanvas: {
      stories: [{ exportName: 'SimpleTable' }],
      features: {
        RowsGrouping: { stories: [{ exportName: 'MultipleFeaturesTable' }] },
      },
    },
  };
  const check = () => missingStories(components, entries, config, root);
  assert.deepEqual(check(), ['TableCanvas/RowsGrouping/SimpleTable']);
  components.TableCanvas.features.RowsGrouping.stories.push({
    exportName: 'SimpleTable',
  });
  assert.deepEqual(check(), []);
});
