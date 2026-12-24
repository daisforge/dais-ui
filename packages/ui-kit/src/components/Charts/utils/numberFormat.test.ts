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
  expect(formatSigned(-1000, 2)).toBe('\u22121\u00a0000,00');
});

it('ставит знак минус, а не дефис, перед отрицательным числом', () => {
  expect(formatNumber(-9)).toBe('\u22129');
  expect(formatNumber(-3.25, 1)).toBe('\u22123,3');
  expect(formatSigned(-12)).toBe('\u221212');
  expect(formatSigned(-0.5, 2)).toBe('\u22120,50');
  expect(formatNumber(-1200)).toBe('\u22121\u00a0200');
});

it('показывает заданное число знаков с завершающими нулями и без отрицательного нуля', () => {
  expect(formatNumber(12.5)).toBe('12,5');
  expect(formatNumber(12.5, 3)).toBe('12,500');
  expect(formatSigned(0.125, 3)).toBe('+0,125');
  expect(formatSigned(-0.125, 3)).toBe('\u22120,125');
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

it('не оставляет короткий предлог, единицу и число в конце фразы на отдельной строке', () => {
  expect(withNonBreakingSpaces('Численность к плану')).toBe(
    'Численность к\u00a0плану',
  );
  expect(withNonBreakingSpaces('+24 млн ₽ к 2025 году')).toBe(
    '+24\u00a0млн\u00a0₽ к\u00a02025\u00a0году',
  );
  expect(withNonBreakingSpaces('−12 шт. к БП 2026')).toBe(
    '−12\u00a0шт. к\u00a0БП\u00a02026',
  );
  expect(withNonBreakingSpaces('Доля решений в срок')).toBe(
    'Доля решений в\u00a0срок',
  );
});
