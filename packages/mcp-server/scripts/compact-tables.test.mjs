import assert from 'node:assert/strict';
import { test } from 'node:test';

import { compactTables } from '../dist/tools/getChartGuide.js';

test('compactTables убирает выравнивание таблиц и не трогает текст', () => {
  const markdown = [
    '# Заголовок',
    '',
    'Текст  с двумя пробелами | и чертой.',
    '',
    '| Карточка     | Режим    |',
    '| ------------ | :------: |',
    '| TrendCard    | `pair`   |',
    '| KpiCard      | —        |',
  ].join('\n');

  assert.equal(
    compactTables(markdown),
    [
      '# Заголовок',
      '',
      'Текст  с двумя пробелами | и чертой.',
      '',
      '| Карточка | Режим |',
      '| --- | :---: |',
      '| TrendCard | `pair` |',
      '| KpiCard | — |',
    ].join('\n'),
  );
});
