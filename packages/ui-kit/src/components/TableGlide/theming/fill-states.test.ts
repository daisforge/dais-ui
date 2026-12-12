import { describe, expect, it } from 'vitest';

import { getCellFillStates, toHexColor } from './fill-states';
import {
  TABLE_COLOR_THEMES,
  TABLE_STATE_COLORS,
} from './table-colors.generated';

/**
 * Проверяет, что копия формулы в fill-states.ts считает так же, как формула
 * дизайнера в генераторе: из исходного цвета токена должны получиться ровно
 * те цвета, что лежат в палитре (table-colors.generated.ts).
 * Исходные цвета токенов взяты из generators/table-token-states
 * (code/table-token-sources.ts).
 */

// Токен → исходный цвет по темам и ключи палитры, где лежат его состояния
// (часть токенов: статусные заливки и фон отмеченной строки)
const SOURCES = {
  surfaceTransparentPositive: {
    keys: {
      rest: 'bgCellPositive',
      hover: 'bgCellPositiveHovered',
      hover2: 'bgCellPositiveRowActiveHovered',
      active: 'bgCellPositiveActive',
      hoverActive: 'bgCellPositiveActiveHovered',
    },
    values: {
      light: '#1A9E321F',
      dark: '#1A9E3233',
      betaCoreLight: '#21A0381F',
      betaCoreDark: '#21A03833',
      highContrastLight: '#29983E3E',
      highContrastDark: '#16A14140',
    },
  },
  surfaceNegativeMinor: {
    keys: {
      rest: 'bgCellNegative',
      hover: 'bgCellNegativeHovered',
      hover2: 'bgCellNegativeRowActiveHovered',
      active: 'bgCellNegativeActive',
      hoverActive: 'bgCellNegativeActiveHovered',
    },
    values: {
      light: '#FFE0E3',
      dark: '#4A0D13',
      betaCoreLight: '#FEDFDE',
      betaCoreDark: '#480B11',
      highContrastLight: '#F8C0BF',
      highContrastDark: '#560C14',
    },
  },
  surfaceAccentMinor: {
    keys: {
      rest: 'selectionCheckboxBg',
      hover: 'bgSelectedRowHovered',
      hover2: 'bgSelectedRowActiveHovered',
      active: 'selectionActiveCheckboxBg',
      hoverActive: 'selectionActiveCheckboxHoveredBg',
    },
    values: {
      light: '#ECF6FCFF',
      dark: '#071A26FF',
      betaCoreLight: '#EFF8FF',
      betaCoreDark: '#0C1A24',
      highContrastLight: '#E0F1FE',
      highContrastDark: '#0D1E2B',
    },
  },
} as const;

const STATE_NAMES = ['rest', 'hover', 'hover2', 'active', 'hoverActive'] as const;

describe('fill-states: эквивалентность рантайм-формулы и генератора', () => {
  for (const [token, { keys, values }] of Object.entries(SOURCES)) {
    for (const [theme, sourceHex] of Object.entries(values)) {
      it(`${token} в ${theme}: все пять состояний совпадают с палитрой`, () => {
        const states = getCellFillStates(
          sourceHex,
          theme as keyof typeof TABLE_STATE_COLORS.bgCell,
        );
        for (const state of STATE_NAMES) {
          const paletteKey = keys[state];
          const expected =
            TABLE_STATE_COLORS[paletteKey][
              theme as keyof typeof TABLE_STATE_COLORS.bgCell
            ];
          expect(states?.[state], `${paletteKey}.${theme}`).toBe(expected);
        }
      });
    }
  }

  it('кэширует результат по hex и теме (возвращает тот же объект)', () => {
    const a = getCellFillStates('#ABCDEF', 'light');
    const b = getCellFillStates('#ABCDEF', 'light');
    expect(a).toBe(b);
    const c = getCellFillStates('#ABCDEF', 'dark');
    expect(c).not.toBe(a);
  });

  it('для неподдерживаемой записи null, и он тоже запоминается', () => {
    expect(getCellFillStates('var(--x)', 'light')).toBeNull();
    expect(getCellFillStates('hsl(0, 100%, 50%)', 'dark')).toBeNull();
    const a = getCellFillStates('rgba(1, 2, 3, 0.5)', 'light');
    expect(getCellFillStates('rgba(1, 2, 3, 0.5)', 'light')).toBe(a);
  });

  it('белый в светлых темах берёт направление у серого темы, как фон ячейки в палитре', () => {
    for (const theme of [
      'light',
      'betaCoreLight',
      'highContrastLight',
    ] as const) {
      expect(getCellFillStates('#FFFFFF', theme)?.hover, theme).toBe(
        TABLE_STATE_COLORS.bgRowHovered[theme],
      );
    }
  });

  it('покрывает все шесть тем без исключений', () => {
    for (const theme of TABLE_COLOR_THEMES) {
      const states = getCellFillStates('#FF0000', theme);
      expect(states?.rest).toMatch(/^#[0-9A-F]{6}$/);
    }
  });
});

describe('toHexColor: запись цвета потребителя', () => {
  it('rgba() и rgb() переводятся в #RRGGBBAA', () => {
    expect(toHexColor('rgba(255, 100, 100, 0.15)')).toBe('#FF646426');
    expect(toHexColor('rgb(0, 128, 255)')).toBe('#0080FFFF');
    expect(toHexColor('rgb(0 128 255 / 50%)')).toBe('#0080FF80');
    expect(toHexColor('rgba(100%, 0%, 0%, 1)')).toBe('#FF0000FF');
  });

  it('короткий #RGBA раскрывается, остальные записи не меняются', () => {
    expect(toHexColor('#abcd')).toBe('#AABBCCDD');
    expect(toHexColor('#ABC')).toBe('#ABC');
    expect(toHexColor('#AABBCC')).toBe('#AABBCC');
    expect(toHexColor('var(--surface)')).toBe('var(--surface)');
  });

  it('rgba() даёт те же состояния, что и тот же цвет в hex', () => {
    for (const theme of TABLE_COLOR_THEMES) {
      expect(getCellFillStates('rgba(255, 100, 100, 0.15)', theme)).toEqual(
        getCellFillStates('#FF646426', theme),
      );
    }
  });

  it('у полупрозрачного цвета есть hover и цвет выделения', () => {
    const states = getCellFillStates('rgba(100, 255, 100, 0.15)', 'dark');
    expect(states?.rest).toMatch(/^#[0-9A-F]{6}$/);
    expect(states?.hover).toMatch(/^#[0-9A-F]{6}$/);
    expect(states?.active).toMatch(/^#[0-9A-F]{6}$/);
  });
});
