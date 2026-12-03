import { expect, it } from 'vitest';

import { formatKpiDifference, formatKpiNumber } from './format';

it('разбивает значения KPI на разряды с valueDigits и без него', () => {
  expect(formatKpiNumber(1000)).toBe('1\u00a0000');
  expect(formatKpiNumber(9999, 1)).toBe('9\u00a0999,0');
  expect(formatKpiNumber(1000.5, 0, 2)).toBe('1\u00a0000,50');
  expect(formatKpiDifference(-1000, 1)).toBe('-1\u00a0000,0');
  expect(formatKpiDifference(1000, 1, 2)).toBe('+1\u00a0000,00');
});
