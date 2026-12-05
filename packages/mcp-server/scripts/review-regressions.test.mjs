import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

import { buildUsageExamples } from '../dist/indexer/collectUsageExamples.js';
import { REPO_ROOT } from '../dist/indexer/tsProject.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
);

test('в индексе заголовок KpiCard необязателен, как в публичном контракте', () => {
  const { props } = getComponentProps(index, { name: 'KpiCard' });
  assert.equal(props.find(({ name }) => name === 'title')?.required, false);
  assert.equal(props.find(({ name }) => name === 'className')?.required, false);
});

test('пути найденных примеров записаны с прямыми слешами', () => {
  const examples = buildUsageExamples(['Button']).get('Button');
  assert.ok(examples?.length);
  for (const example of examples) {
    assert.match(example.sourceFile, /^(packages|apps)\//);
    assert.doesNotMatch(example.sourceFile, /\\/);
    assert.ok(fs.existsSync(`${REPO_ROOT}/${example.sourceFile}`));
  }
});
