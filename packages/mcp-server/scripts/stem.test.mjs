import assert from 'node:assert/strict';
import { test } from 'node:test';

import { stemRu } from '../dist/tools/stem.js';

test('stemRu отрезает окончание и не трогает короткие и нерусские слова', () => {
  const cases = [
    ['графиками', 'график'],
    ['диаграмме', 'диаграмм'],
    ['регионов', 'регион'],
    ['месяцам', 'месяц'],
    ['дата', 'дата'],
    ['LineChart', 'LineChart'],
  ];
  for (const [word, stem] of cases) assert.equal(stemRu(word), stem, word);
});
