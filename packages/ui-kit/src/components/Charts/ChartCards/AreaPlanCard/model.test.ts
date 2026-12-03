import { describe, expect, it } from 'vitest';

import { buildGapRows, buildPaceRows } from './model';

const base = { title: 'Обращения', unit: 'шт.', year: 2026, currentMonth: 3 };

describe('Месячный план областей', () => {
  it('прерывает накопленный факт с первого пропуска', () => {
    const rows = buildPaceRows({
      ...base,
      annualPlan: 120,
      periods: [
        { month: 1, actual: 0 },
        { month: 3, actual: 12 },
      ],
    });
    expect(rows).toHaveLength(12);
    expect(rows[0]?.gap).toBe(-10);
    expect(rows[2]?.actual).toBe(12);
    expect(rows[2]?.cumulative).toBeNull();
  });

  it('сохраняет абсолютную разницу при нулевом плане и скрывает будущий факт', () => {
    const rows = buildGapRows({
      ...base,
      periods: [
        { month: 2, actual: 3, plan: 0 },
        { month: 5, actual: 8, plan: 5 },
      ],
    });
    expect(rows[1]).toMatchObject({ delta: 3, percent: null });
    expect(rows[4]).toMatchObject({ actual: null, plan: 5, delta: null });
  });
});
