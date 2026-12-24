import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
);

test('сохранённый индекс раскрывает ссылки на код примеров', () => {
  const owners = [
    ...Object.entries(index.components),
    ...index.features.map((feature) => [
      [feature.component, feature.feature].join('/'),
      { examples: feature.stories },
    ]),
  ];
  const unfinished = [];
  for (const [name, owner] of owners) {
    for (const example of owner.examples ?? []) {
      if (
        /\$\{\s*(?:getFuncAsString|getTypeAsString)\s*\(/u.test(example.code)
      ) {
        unfinished.push([name, example.exportName].join('/'));
      }
    }
  }
  assert.deepEqual(unfinished, [], 'Обновите индекс: npm run mcp:build-index');
});
