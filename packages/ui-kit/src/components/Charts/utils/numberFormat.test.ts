import { expect, it } from 'vitest';

import {
  formatNumber,
  formatSigned,
  withNonBreakingSpaces,
} from './numberFormat';

it('разбивает на разряды начиная с четырёх цифр при любой настройке точности', () => {
  expect(formatNumber(999)).toBe('999');
  expect(formatNumber(1000)).toBe('1\u00a0000');
  expect(formatNumber(9999.5, 2)).toBe('9\u00a0999,50');
  expect(formatSigned(1000)).toBe('+1\u00a0000');
  expect(formatSigned(-1000, 2)).toBe('-1\u00a0000,00');
});

it('показывает заданное число знаков с завершающими нулями и без отрицательного нуля', () => {
  expect(formatNumber(12.5)).toBe('12,5');
  expect(formatNumber(12.5, 3)).toBe('12,500');
  expect(formatSigned(0.125, 3)).toBe('+0,125');
  expect(formatSigned(-0.125, 3)).toBe('-0,125');
  expect(formatSigned(-0.004, 2)).toBe('0,00');
  expect(formatNumber(-0.004, 2)).toBe('0,00');
});

it('ограничивает точность и использует обычный формат для неконечных аргументов', () => {
  expect(formatNumber(12.5, -2)).toBe('13');
  expect(formatNumber(12.5, 2.7)).toBe('12,50');
  expect(formatSigned(1.25, 30)).toBe(`+1,25${'0'.repeat(18)}`);
  expect(formatNumber(12.5, Infinity)).toBe('12,5');
  expect(formatNumber(12.5, NaN)).toBe('12,5');
});

it('связывает соседние короткие слова и сохраняет границы слов и кавычки', () => {
  expect(withNonBreakingSpaces('И до мая («в плане»), слово пока здесь')).toBe(
    'И\u00a0до\u00a0мая («в\u00a0плане»), слово пока здесь',
  );
});
