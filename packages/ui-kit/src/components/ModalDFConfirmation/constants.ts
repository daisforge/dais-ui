import {
  textInfo,
  textNegative,
  textPositive,
  textWarning,
} from '@ui-kit/tokens';

/**
 * Цвет иконки по view. Ключи задают допустимые значения пропа view
 * (`keyof typeof iconColors` в публичном типе), а для каждого ключа в
 * ModalDFConfirmation.module.css есть класс-модификатор градиента — их
 * совпадение проверяет ModalDFConfirmation.test.tsx
 */
export const iconColors = {
  positive: textPositive,
  warning: textWarning,
  info: textInfo,
  negative: textNegative,
};
