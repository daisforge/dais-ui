import type { SIZE } from '../../styles';

/**
 * Минимальная высота пункта списка по размеру строк, px. Повторена в
 * combobox.module.css (min-height у .listItem): в TS нужна для минимальной
 * высоты панели со слотами.
 */
export const LIST_ITEM_MIN_HEIGHT: Record<SIZE, number> = {
  small: 24,
  medium: 40,
  big: 48,
};

/** Высота списка вариантов по умолчанию ($maxHeight у TableFilterSelectList). */
export const LIST_DEFAULT_MAX_HEIGHT = '360px';
